import assert from "node:assert/strict";
import test from "node:test";

import { enviarAvisoResend } from "../src/lib/email/resend.ts";

const configuration = {
  apiKey: "test-api-key",
  recipient: "alerts@example.com",
  sender: "INNOV <notify@innov.example>",
  siteUrl: "https://innov.example",
};

async function withMockedFetch(mock, run) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = mock;

  try {
    await run();
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("sends a minimal idempotent notification for a saved contact inquiry", async () => {
  let request;
  await withMockedFetch(
    async (url, options) => {
      request = { url, options };
      return new Response(null, { status: 202 });
    },
    async () => {
      await enviarAvisoResend(
        {
          kind: "consulta",
          id: "consulta-123",
          nombre: "Ada Lovelace",
          email: "ada@example.com",
          servicio: "Sistemas a medida",
        },
        configuration,
      );
    },
  );

  assert.equal(request.url, "https://api.resend.com/emails");
  assert.equal(request.options.headers.Authorization, "Bearer test-api-key");
  assert.equal(
    request.options.headers["Idempotency-Key"],
    "innov-notification/consulta/consulta-123",
  );

  const body = JSON.parse(request.options.body);
  assert.deepEqual(body.to, ["alerts@example.com"]);
  assert.equal(body.from, "INNOV <notify@innov.example>");
  assert.equal(body.subject, "[INNOV] Nueva consulta desde el sitio");
  assert.equal("attachments" in body, false);
  assert.match(
    body.text,
    /https:\/\/innov\.example\/admin\/consultas\/consulta-123/,
  );
  assert.doesNotMatch(body.text, /CV|mensaje completo/);
});

test("does not call Resend when notification configuration is incomplete", async () => {
  let called = false;
  await withMockedFetch(
    async () => {
      called = true;
      return new Response(null, { status: 202 });
    },
    async () => {
      await assert.rejects(
        enviarAvisoResend(
          {
            kind: "postulacion",
            id: "postulacion-123",
            nombre: "Grace Hopper",
            email: "grace@example.com",
            area: "Ingeniería",
          },
          { ...configuration, apiKey: "" },
        ),
        /RESEND_API_KEY/,
      );
    },
  );

  assert.equal(called, false);
});

test("sends a postulation link without including the CV", async () => {
  let requestBody;
  await withMockedFetch(
    async (_url, options) => {
      requestBody = JSON.parse(options.body);
      return new Response(null, { status: 202 });
    },
    async () => {
      await enviarAvisoResend(
        {
          kind: "postulacion",
          id: "application-456",
          nombre: "Grace Hopper",
          email: "grace@example.com",
          area: "Ingeniería",
        },
        configuration,
      );
    },
  );

  assert.equal(requestBody.subject, "[INNOV] Nueva postulación desde el sitio");
  assert.match(
    requestBody.text,
    /https:\/\/innov\.example\/admin\/postulaciones\/application-456/,
  );
  assert.doesNotMatch(requestBody.text, /CV|currículum|adjunto/i);
});

test("reports provider rejection without exposing credentials", async () => {
  await withMockedFetch(
    async () => new Response(null, { status: 422 }),
    async () => {
      await assert.rejects(
        enviarAvisoResend(
          {
            kind: "postulacion",
            id: "postulacion-123",
            nombre: "Grace Hopper",
            email: "grace@example.com",
            area: "Ingeniería",
          },
          configuration,
        ),
        /HTTP 422/,
      );
    },
  );
});
