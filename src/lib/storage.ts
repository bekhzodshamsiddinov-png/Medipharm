/** Safe localStorage helpers — never throw in SSR or private-mode browsers. */

export function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson<T>(key: string, value: T): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function appendToList<T>(key: string, item: T, max = 200): boolean {
  const list = readJson<T[]>(key, []);
  list.unshift(item);
  return writeJson(key, list.slice(0, max));
}
