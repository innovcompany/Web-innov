import { randomUUID } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";

function loadEnvFile() {
  if (!existsSync(".env.local")) return;

  const content = readFileSync(".env.local", "utf8");

  for (const line of content.split(/\r?\n/u)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf("=");
    if (separator <= 0) continue;

    const key = trimmed.slice(0, separator).trim();
    if (!key || process.env[key] !== undefined) continue;

    let value = trimmed.slice(separator + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    process.env[key] = value;
  }
}

loadEnvFile();

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function getConfig() {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !key) {
    throw new Error(
      "Faltan SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY para la prueba.",
    );
  }

  return { url: url.replace(/\/+$/, ""), key };
}

async function rpc(config, functionName, params) {
  const response = await fetch(
    `${config.url}/rest/v1/rpc/${functionName}`,
    {
      method: "POST",
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(params),
      cache: "no-store",
    },
  );

  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  return { ok: response.ok, status: response.status, body };
}

function testId() {
  return `INN-TEST-${randomUUID().replaceAll("-", "").toUpperCase()}`;
}

async function main() {
  if (process.env.SUPABASE_TEST_MODE !== "1") {
    console.log(
      "Prueba Supabase omitida. Definir SUPABASE_TEST_MODE=1 y SUPABASE_TEST_CLEANUP=1 para ejecutar.",
    );
    return;
  }

  if (process.env.SUPABASE_TEST_CLEANUP !== "1") {
    throw new Error(
      "La prueba requiere SUPABASE_TEST_CLEANUP=1 para eliminar el registro de prueba.",
    );
  }

  const config = getConfig();
  const id = testId();
  const idempotencyKey = `test-${randomUUID()}`;
  const consentimiento = {
    aceptado: true,
    aceptadoEn: new Date().toISOString(),
    versionPolitica: "2026-12",
    referenciaPolitica: "/privacidad",
  };
  const atribucion = {
    paginaEntrada: "/contacto",
    urlOrigen: "https://example.com/entrada",
    utmSource: "test",
    utmMedium: "local",
    utmCampaign: "sprint04",
    canalContacto: "formulario",
  };

  let createdId = null;

  try {
    const created = await rpc(config, "crear_consulta", {
      p_id: id,
      p_nombre: "Prueba PostgreSQL",
      p_email: "prueba@example.com",
      p_whatsapp: null,
      p_empresa: "INNOV Test",
      p_servicio: "desarrollo-web",
      p_mensaje: "Mensaje de prueba para validar PostgreSQL.",
      p_estado: "nueva",
      p_idempotency_key: idempotencyKey,
      p_consentimiento: consentimiento,
      p_atribucion: atribucion,
      p_meta: { userAgent: "supabase-test" },
    });

    assert(created.ok, `crear_consulta respondió ${created.status}`);
    assert(created.body?.id === id, "crear_consulta no devolvió el ID esperado");
    assert(
      created.body?.consentimiento?.versionPolitica === "2026-12",
      "El consentimiento no se devolvió correctamente",
    );
    assert(
      created.body?.atribucion?.utmSource === "test",
      "La atribución no se devolvió correctamente",
    );
    createdId = created.body.id;

    const duplicate = await rpc(config, "crear_consulta", {
      p_id: testId(),
      p_nombre: "Nombre distinto",
      p_email: "otro@example.com",
      p_whatsapp: null,
      p_empresa: null,
      p_servicio: "otro",
      p_mensaje: "Otro mensaje de prueba para idempotencia.",
      p_estado: "nueva",
      p_idempotency_key: idempotencyKey,
      p_consentimiento: consentimiento,
      p_atribucion: null,
      p_meta: {},
    });

    assert(duplicate.ok, `La duplicación respondió ${duplicate.status}`);
    assert(
      duplicate.body?.id === createdId,
      "La clave de idempotencia no devolvió la consulta existente",
    );

    const fetched = await rpc(config, "obtener_consulta", { p_id: createdId });
    assert(fetched.ok, `obtener_consulta respondió ${fetched.status}`);
    assert(fetched.body?.id === createdId, "No se pudo recuperar la consulta");

    const listed = await rpc(config, "listar_consultas", {
      p_estado: null,
      p_q: "Prueba PostgreSQL",
    });
    assert(listed.ok, `listar_consultas respondió ${listed.status}`);
    assert(
      Array.isArray(listed.body) &&
        listed.body.some((consulta) => consulta.id === createdId),
      "La consulta creada no apareció en la búsqueda",
    );

    const counted = await rpc(config, "contar_por_estado", {});
    assert(counted.ok, `contar_por_estado respondió ${counted.status}`);
    assert(
      typeof counted.body?.nueva === "number" &&
        typeof counted.body?.["en-proceso"] === "number" &&
        typeof counted.body?.finalizada === "number",
      "Los conteos por estado no tienen el formato esperado",
    );

    const updated = await rpc(config, "actualizar_estado", {
      p_id: createdId,
      p_estado: "en-proceso",
    });
    assert(updated.ok, `actualizar_estado respondió ${updated.status}`);
    assert(
      updated.body?.estado === "en-proceso",
      "El estado no se actualizó correctamente",
    );

    const invalidId = testId();
    const invalidConsent = await rpc(config, "crear_consulta", {
      p_id: invalidId,
      p_nombre: "Prueba inválida",
      p_email: "prueba@example.com",
      p_whatsapp: null,
      p_empresa: null,
      p_servicio: "desarrollo-web",
      p_mensaje: "Mensaje inválido para probar transacción.",
      p_estado: "nueva",
      p_idempotency_key: `invalid-${randomUUID()}`,
      p_consentimiento: { ...consentimiento, aceptado: false },
      p_atribucion: null,
      p_meta: {},
    });

    assert(!invalidConsent.ok, "El consentimiento inválido fue aceptado");

    const invalidLookup = await rpc(config, "obtener_consulta", {
      p_id: invalidId,
    });
    assert(
      invalidLookup.ok && invalidLookup.body === null,
      "La operación inválida dejó una consulta parcial",
    );

    const deleted = await rpc(config, "eliminar_consulta", {
      p_id: createdId,
    });
    assert(deleted.ok, `eliminar_consulta respondió ${deleted.status}`);
    assert(deleted.body === true, "eliminar_consulta no confirmó la eliminación");

    const deletedLookup = await rpc(config, "obtener_consulta", {
      p_id: createdId,
    });
    assert(
      deletedLookup.ok && deletedLookup.body === null,
      "La consulta eliminada sigue disponible",
    );
    createdId = null;

    console.log("Prueba Supabase completada.");
  } finally {
    if (createdId) {
      await rpc(config, "eliminar_consulta", { p_id: createdId });
    }
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : "Error desconocido");
  process.exitCode = 1;
});
