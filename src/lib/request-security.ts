import { site } from "@/content/site";

export function getClientIp(headers: Headers): string | null {
  return (
    headers.get("cf-connecting-ip")?.trim() ||
    headers.get("x-real-ip")?.trim() ||
    null
  );
}

export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const originHost = new URL(origin).host;
    const requestHost = request.headers.get("host");
    const siteHost = new URL(site.url).host;

    return originHost === requestHost || originHost === siteHost;
  } catch {
    return false;
  }
}
