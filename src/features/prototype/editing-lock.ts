const EDITING_LOCK = "doroboty.prototype.writer.v1";

export const LOCKED_MESSAGE =
  "Ta karta nie zapisuje zmian. Jeśli prototyp jest otwarty w innej karcie, zamknij ją i odśwież tę stronę. Jeśli to jedyna karta, użyj aktualnej przeglądarki i adresu HTTPS. Dane możesz wyeksportować w ustawieniach.";

export function holdEditingLock(onReady: (ready: boolean) => void) {
  const locks = navigator.locks;
  if (!locks) {
    onReady(false);
    return () => {};
  }

  let cancelled = false;
  let release: (() => void) | undefined;
  // StrictMode can dispose the effect before the browser grants the lock.
  queueMicrotask(() => {
    if (cancelled) return;
    void locks
      .request(EDITING_LOCK, { ifAvailable: true }, async (lock) => {
        if (cancelled) return;
        if (!lock) {
          onReady(false);
          return;
        }
        await new Promise<void>((resolve) => {
          release = resolve;
          onReady(true);
        });
      })
      .catch(() => {
        if (!cancelled) onReady(false);
      });
  });
  return () => {
    cancelled = true;
    release?.();
  };
}
