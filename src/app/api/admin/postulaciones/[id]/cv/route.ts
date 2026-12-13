import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/auth";
import { obtenerPostulacion } from "@/lib/postulaciones/store";
import { crearUrlDescargaCv } from "@/lib/postulaciones/storage";

export const dynamic = "force-dynamic";

type DownloadRouteProps = {
  params: Promise<{ id: string }>;
};

const uuidPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export async function GET(_request: Request, { params }: DownloadRouteProps) {
  await requireAdmin();

  const { id } = await params;
  if (!uuidPattern.test(id)) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  const postulacion = await obtenerPostulacion(id);
  if (!postulacion) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  const signedUrl = await crearUrlDescargaCv(postulacion.cvPath);
  const response = NextResponse.redirect(signedUrl, 303);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
