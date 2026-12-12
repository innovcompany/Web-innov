import "server-only";

type SupabaseConfig = {
  url: string;
  serviceRoleKey: string;
};

export class SupabaseConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseConfigError";
  }
}

export class SupabaseRpcError extends Error {
  constructor(
    readonly functionName: string,
    readonly status?: number,
  ) {
    super(
      status
        ? `Supabase rechazó ${functionName} (${status}).`
        : `No se pudo conectar con Supabase (${functionName}).`,
    );
    this.name = "SupabaseRpcError";
  }
}

function getConfig(): SupabaseConfig {
  const rawUrl = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!rawUrl || !serviceRoleKey) {
    throw new SupabaseConfigError(
      "SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY no están configuradas.",
    );
  }

  try {
    const url = new URL(rawUrl);
    if (
      (url.protocol !== "http:" && url.protocol !== "https:") ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    ) {
      throw new SupabaseConfigError("SUPABASE_URL no es válida.");
    }

    return { url: url.origin, serviceRoleKey };
  } catch (error) {
    if (error instanceof SupabaseConfigError) throw error;
    throw new SupabaseConfigError("SUPABASE_URL no es válida.");
  }
}

function getTimeoutMs(): number {
  const value = Number(process.env.SUPABASE_TIMEOUT_MS ?? "10000");
  return Number.isFinite(value) && value > 0 ? value : 10000;
}

export async function supabaseRpc<T>(
  functionName: string,
  params: Record<string, unknown>,
): Promise<T> {
  const config = getConfig();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), getTimeoutMs());

  try {
    const response = await fetch(
      `${config.url}/rest/v1/rpc/${functionName}`,
      {
        method: "POST",
        headers: {
          apikey: config.serviceRoleKey,
          Authorization: `Bearer ${config.serviceRoleKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(params),
        cache: "no-store",
        signal: controller.signal,
      },
    );

    let body: unknown = null;
    try {
      body = await response.json();
    } catch {
      body = null;
    }

    if (!response.ok) {
      throw new SupabaseRpcError(functionName, response.status);
    }

    return body as T;
  } catch (error) {
    if (error instanceof SupabaseRpcError) throw error;
    throw new SupabaseRpcError(functionName);
  } finally {
    clearTimeout(timeout);
  }
}
