export function path(route: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const normalizedRoute = route.startsWith('/') ? route : `/${route}`;
  return `${base}${normalizedRoute}`;
}
