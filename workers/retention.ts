type WorkerEnv = {
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
};

type ExpiredPostulacion = {
  id: string;
  cvPath: string;
};

function isExpiredPostulacion(value: unknown): value is ExpiredPostulacion {
  if (
    typeof value !== "object" ||
    value === null ||
    !("id" in value) ||
    !("cvPath" in value)
  ) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    typeof value.cvPath === "string" &&
    /^[0-9a-f-]{36}\.(pdf|docx)$/.test(value.cvPath)
  );
}

function makeSupabaseUrl(path: string, env: WorkerEnv): URL {
  const baseUrl = new URL(env.SUPABASE_URL);
  if (
    baseUrl.protocol !== "https:" ||
    baseUrl.username ||
    baseUrl.password ||
    baseUrl.pathname !== "/" ||
    baseUrl.search ||
    baseUrl.hash
  ) {
    throw new Error("SUPABASE_URL no es válida.");
  }

  return new URL(path, baseUrl);
}

async function rpc(
  env: WorkerEnv,
  functionName: string,
  params: Record<string, unknown>,
): Promise<unknown> {
  const response = await fetch(makeSupabaseUrl(`/rest/v1/rpc/${functionName}`, env), {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(params),
    });

  if (!response.ok) {
    throw new Error(`Supabase rechazó ${functionName} (${response.status}).`);
  }

  const result: unknown = await response.json();
  return result;
}

async function eliminarArchivo(env: WorkerEnv, path: string): Promise<void> {
  const response = await fetch(
    makeSupabaseUrl("/storage/v1/object/postulaciones-cv", env),
    {
      method: "DELETE",
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prefixes: [path] }),
    },
  );

  if (!response.ok) {
    throw new Error(`Supabase Storage rechazó la eliminación (${response.status}).`);
  }
}

export async function purgeExpiredPostulaciones(env: WorkerEnv): Promise<void> {
  const expired = await rpc(env, "listar_postulaciones_vencidas", {
    p_limit: 100,
  });

  if (!Array.isArray(expired) || !expired.every(isExpiredPostulacion)) {
    throw new Error("Supabase devolvió postulaciones vencidas inválidas.");
  }

  let failures = 0;

  for (const application of expired) {
    try {
      await eliminarArchivo(env, application.cvPath);
      const deletedPath = await rpc(env, "eliminar_postulacion", {
        p_id: application.id,
      });

      if (
        deletedPath !== null &&
        (typeof deletedPath !== "string" || deletedPath !== application.cvPath)
      ) {
        throw new Error("La ruta del CV vencido no coincide.");
      }
    } catch (error) {
      console.error(
        `[postulaciones:retencion] No se pudo eliminar una postulación vencida (${application.id}).`,
        error,
      );
      failures += 1;
    }
  }

  if (failures > 0) {
    throw new Error(`Falló la eliminación de ${failures} postulación(es) vencida(s).`);
  }
}
