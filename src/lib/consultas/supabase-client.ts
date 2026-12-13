import "server-only";

type SupabaseConfig = {
  url: string;
  serviceRoleKey: string;
};

export type SupabaseEnvironment = {
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  SUPABASE_TIMEOUT_MS?: string;
};

export class SupabaseConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseConfigError";
  }
}

export class SupabaseApiError extends Error {
  constructor(
    readonly operation: string,
    readonly status?: number,
  ) {
    super(
      status
        ? `Supabase rechazó ${operation} (${status}).`
        : `No se pudo conectar con Supabase (${operation}).`,
    );
    this.name = "SupabaseApiError";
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

function getConfig(environment: SupabaseEnvironment = process.env): SupabaseConfig {
  const rawUrl = environment.SUPABASE_URL?.trim();
  const serviceRoleKey = environment.SUPABASE_SERVICE_ROLE_KEY?.trim();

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

export function getSupabaseConfig(
  environment: SupabaseEnvironment = process.env,
): SupabaseConfig {
  return getConfig(environment);
}

function getTimeoutMs(environment: SupabaseEnvironment = process.env): number {
  const value = Number(environment.SUPABASE_TIMEOUT_MS ?? "10000");
  return Number.isFinite(value) && value > 0 ? value : 10000;
}

export async function supabaseApiRequest(
  path: string,
  init: RequestInit,
  options: {
    operation: string;
    environment?: SupabaseEnvironment;
    timeoutMs?: number;
  },
): Promise<Response> {
  const environment = options.environment ?? process.env;
  const config = getConfig(environment);
  const url = new URL(path, config.url);

  if (!path.startsWith("/") || path.startsWith("//") || url.origin !== config.url) {
    throw new SupabaseConfigError("La ruta de Supabase no es válida.");
  }

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    options.timeoutMs ?? getTimeoutMs(environment),
  );
  const headers = new Headers(init.headers);
  headers.set("apikey", config.serviceRoleKey);
  headers.set("Authorization", `Bearer ${config.serviceRoleKey}`);

  try {
    const response = await fetch(url, {
      ...init,
      headers,
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new SupabaseApiError(options.operation, response.status);
    }

    return response;
  } catch (error) {
    if (error instanceof SupabaseApiError || error instanceof SupabaseConfigError) {
      throw error;
    }
    throw new SupabaseApiError(options.operation);
  } finally {
    clearTimeout(timeout);
  }
}

export async function supabaseRpc<T>(
  functionName: string,
  params: Record<string, unknown>,
  environment: SupabaseEnvironment = process.env,
): Promise<T> {
  const config = getConfig(environment);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), getTimeoutMs(environment));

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
