export function normalizeBasePath(value: string | undefined): string {
  const path = value?.replace(/^\/+|\/+$/g, "") ?? "";
  return path ? `/${path}` : "";
}

export const BASE_PATH = normalizeBasePath(process.env.ARMADA_BASE_PATH);

export function withBasePath(pathname: string): string {
  return `${BASE_PATH}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}
