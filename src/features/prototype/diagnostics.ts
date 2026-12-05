export type DiagnosticCode =
  | "storage-write"
  | "storage-read"
  | "invalid-import"
  | "stale-tab"
  | "tab-lock"
  | "runtime-error"
  | "unhandled-rejection";

const events: { code: DiagnosticCode; at: string }[] = [];
export function recordDiagnostic(code: DiagnosticCode) {
  events.push({ code, at: new Date().toISOString() });
  if (events.length > 30) events.shift();
}
export function diagnosticReport() {
  const asset = document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src;
  return {
    format: 1,
    build: asset?.match(/index-[\w-]+\.js/)?.[0] ?? "dev",
    generatedAt: new Date().toISOString(),
    events: events.map((event) => ({ ...event })),
  };
}
