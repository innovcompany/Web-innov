import { MAX_CV_SIZE } from "./constantes.ts";

export type CvValidado = {
  file: File;
  fileName: string;
  extension: "pdf" | "docx";
  contentType: string;
};

export async function validarCv(
  value: FormDataEntryValue | null,
): Promise<CvValidado | null> {
  if (typeof File === "undefined" || !(value instanceof File)) return null;
  if (value.size === 0 || value.size > MAX_CV_SIZE) return null;

  const fileName = value.name
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/[\\/]/g, "_")
    .trim()
    .slice(0, 180);
  const lowerName = fileName.toLowerCase();
  const extension = lowerName.endsWith(".pdf")
    ? "pdf"
    : lowerName.endsWith(".docx")
      ? "docx"
      : null;

  if (!extension) return null;

  const header = new Uint8Array(await value.slice(0, 8).arrayBuffer());
  const contentType =
    extension === "pdf"
      ? "application/pdf"
      : "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  const declaredType = value.type.toLowerCase();
  const validDeclaredType =
    !declaredType ||
    declaredType === "application/octet-stream" ||
    declaredType === contentType ||
    (extension === "docx" && declaredType === "application/zip");

  if (!validDeclaredType) return null;

  const validSignature =
    extension === "pdf"
      ? new TextDecoder().decode(header.slice(0, 5)) === "%PDF-"
      : header[0] === 0x50 &&
        header[1] === 0x4b &&
        header[2] === 0x03 &&
        header[3] === 0x04;

  if (!validSignature) return null;

  return { file: value, fileName, extension, contentType };
}
