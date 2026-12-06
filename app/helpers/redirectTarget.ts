/**
 * Turns a `?redirect=` value into a same-site path that is safe to navigate to
 * after login. Anything that could leave the site (absolute URLs to other
 * hosts, protocol-relative `//evil.com`, `javascript:`) falls back to "/".
 */
export function safeRedirectPath(value: string | string[] | null | undefined, fallback = "/"): string {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return fallback;

  // Must be a root-relative path, not "//host" or "/\host" (browsers treat both as another origin).
  if (!raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/\\")) return fallback;

  // Never send people back to the auth pages themselves.
  if (/^\/(login|signup)(\/|\?|$)/.test(raw)) return fallback;

  return raw;
}

/** The login URL that brings the visitor back to `path` once they have signed in. */
export function loginUrlFor(path: string): string {
  return `/login?redirect=${encodeURIComponent(path)}`;
}
