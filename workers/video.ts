/**
 * Los assets estáticos de Workers responden 200 aunque se pida un rango, y
 * Safari/iOS no reproduce video sin respuestas 206. Acá se recorta el asset
 * en streaming, sin cargarlo entero en memoria.
 */

type ByteRange = { start: number; end: number };

/** `null`: cabecera no soportada (se responde completo). */
export function parseRange(
  header: string,
  size: number,
): ByteRange | "unsatisfiable" | null {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) return null;
  const [, from = "", to = ""] = match;
  if (!from && !to) return null;

  const start = from ? Number(from) : Math.max(size - Number(to), 0);
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  return start <= end && start < size ? { start, end } : "unsatisfiable";
}

function sliceStream(
  source: ReadableStream<Uint8Array>,
  { start, end }: ByteRange,
): ReadableStream<Uint8Array> {
  const reader = source.getReader();
  let offset = 0;

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      while (offset <= end) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunkStart = offset;
        offset += value.byteLength;
        if (offset <= start) continue;
        controller.enqueue(
          value.subarray(Math.max(start - chunkStart, 0), end + 1 - chunkStart),
        );
        if (offset > end) break;
        return;
      }
      controller.close();
      await reader.cancel();
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
}

/**
 * El binding de assets no informa Content-Length: se mide una vez por versión
 * del archivo (ETag) y se recuerda mientras viva la instancia.
 */
const sizes = new Map<string, number>();

async function measure(stream: ReadableStream<Uint8Array>): Promise<number> {
  const reader = stream.getReader();
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return size;
    size += value.byteLength;
  }
}

export async function serveVideo(
  request: Request,
  assets: { fetch(request: Request): Promise<Response> },
): Promise<Response> {
  let response = await assets.fetch(request);
  if (response.status !== 200 || !response.body) return response;

  const headers = new Headers(response.headers);
  headers.set("Accept-Ranges", "bytes");

  const rangeHeader = request.method === "GET" ? request.headers.get("Range") : null;
  if (!rangeHeader) return new Response(response.body, { status: 200, headers });

  const etag = response.headers.get("ETag") ?? "";
  const key = `${new URL(request.url).pathname} ${etag}`;
  let size = sizes.get(key);
  if (size === undefined) {
    size = await measure(response.body);
    if (etag) sizes.set(key, size);
    response = await assets.fetch(request);
    if (response.status !== 200 || !response.body) return response;
  }

  const range = parseRange(rangeHeader, size);
  if (!range) return new Response(response.body, { status: 200, headers });

  if (range === "unsatisfiable") {
    await response.body!.cancel();
    headers.set("Content-Range", `bytes */${size}`);
    headers.delete("Content-Length");
    return new Response(null, { status: 416, headers });
  }

  const length = range.end - range.start + 1;
  headers.set("Content-Range", `bytes ${range.start}-${range.end}/${size}`);
  headers.set("Content-Length", String(length));
  // FixedLengthStream hace que Workers envíe Content-Length en vez de chunked.
  const body = sliceStream(response.body!, range).pipeThrough(
    new FixedLengthStream(length),
  );
  return new Response(body, { status: 206, headers });
}
