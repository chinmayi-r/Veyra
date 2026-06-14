/** Small, dependency-free helpers shared across the app. */

/** Generate a short unique id. Good enough for demo client-side entities. */
export function uid(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

/** Promise that resolves after `ms` — used to simulate AI latency. */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Current time as an ISO string. Wrapped so it's easy to mock/freeze later. */
export function now(): string {
  return new Date().toISOString();
}

/**
 * Conditionally join class names. Falsy values are dropped. Keeps JSX tidy
 * without pulling in a dependency.
 */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
