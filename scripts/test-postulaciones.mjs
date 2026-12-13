import assert from "node:assert/strict";
import test from "node:test";

import { MAX_CV_SIZE } from "../src/lib/postulaciones/constantes.ts";
import { validarCv } from "../src/lib/postulaciones/cv.ts";

test("accepts a PDF with a matching signature and content type", async () => {
  const file = new File(["%PDF-1.7\nsample"], "cv.pdf", {
    type: "application/pdf",
  });

  const result = await validarCv(file);

  assert.equal(result?.extension, "pdf");
  assert.equal(result?.contentType, "application/pdf");
});

test("accepts a DOCX container and normalizes its MIME type", async () => {
  const file = new File(
    [new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x00])],
    "cv.docx",
    { type: "application/zip" },
  );

  const result = await validarCv(file);

  assert.equal(result?.extension, "docx");
  assert.equal(
    result?.contentType,
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  );
});

test("rejects unsupported, oversized, and mismatched files", async () => {
  const legacyDocument = new File(["%PDF-1.7"], "cv.doc", {
    type: "application/pdf",
  });
  const invalidPdf = new File(["not a PDF"], "cv.pdf", {
    type: "application/pdf",
  });
  const mismatchedPdf = new File(["%PDF-1.7"], "cv.pdf", {
    type: "text/plain",
  });
  const oversizedPdf = new File(
    [new Uint8Array(MAX_CV_SIZE + 1)],
    "cv.pdf",
    { type: "application/pdf" },
  );

  assert.equal(await validarCv(legacyDocument), null);
  assert.equal(await validarCv(invalidPdf), null);
  assert.equal(await validarCv(mismatchedPdf), null);
  assert.equal(await validarCv(oversizedPdf), null);
  assert.equal(await validarCv(null), null);
});
