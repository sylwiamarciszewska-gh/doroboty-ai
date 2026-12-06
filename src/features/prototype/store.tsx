import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePostHog } from "@posthog/react";
import { recordDiagnostic } from "./diagnostics";
import { currentPerson, initialState, transition, type Action, type State } from "./model";
import { holdEditingLock, LOCKED_MESSAGE } from "./editing-lock";
import { parseState, readState, saveState, STORAGE_KEY, type StoragePort } from "./storage";
function browserStorage(): StoragePort | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
function useStore() {
  const posthog = usePostHog();
  const [loaded] = useState(() => readState(browserStorage()));
  const [state, setState] = useState(loaded.state);
  const [issue, setIssue] = useState(loaded.issue);
  const [error, setError] = useState("");
  const [blocked, setBlocked] = useState(loaded.blocked);
  const latest = useRef(state);
  const snapshot = useRef(loaded.snapshot);
  const canWrite = useRef(false);
  const identifiedPersonId = useRef<string | null>(null);
  const [editingIssue, setEditingIssue] = useState("");

  useEffect(() => {
    const person = currentPerson(state);
    if (!person) {
      identifiedPersonId.current = null;
      return;
    }
    if (!posthog || identifiedPersonId.current === person.id) return;

    posthog.identify(person.id, { name: person.name, role: person.role });
    identifiedPersonId.current = person.id;
  }, [posthog, state]);

  useEffect(() => {
    if (loaded.issue) recordDiagnostic("storage-read");
    const release = holdEditingLock((ready) => {
      canWrite.current = ready;
      setEditingIssue(ready ? "" : LOCKED_MESSAGE);
      if (!ready) recordDiagnostic("tab-lock");
    });
    return () => {
      canWrite.current = false;
      release();
    };
  }, [loaded.issue]);

  function commit(next: State, replace = false) {
    if (!canWrite.current) {
      setError(LOCKED_MESSAGE);
      return false;
    }

    let storage = browserStorage();
    try {
      // Check for a newer save made by a client that did not take the lock.
      if (storage && storage.getItem(STORAGE_KEY) !== snapshot.current) {
        recordDiagnostic("stale-tab");
        setError(
          "Zapis zmienił się poza tą kartą. Nie nadpisano go. Wyeksportuj dane w ustawieniach, jeśli chcesz zachować stan tej karty, a następnie odśwież stronę.",
        );
        return false;
      }
    } catch {
      // Keep the in-memory workflow if the browser denies access to storage.
      storage = null;
    }

    latest.current = next;
    setState(next);
    setError("");
    if (blocked && !replace) return true;
    try {
      snapshot.current = saveState(storage, next);
      setIssue("");
      if (replace) setBlocked(false);
    } catch (e) {
      recordDiagnostic("storage-write");
      setIssue((e as Error).message);
    }
    return true;
  }
  function run(action: Action) {
    try {
      const previousPerson = currentPerson(latest.current);
      const succeeded = commit(transition(latest.current, action));

      if (succeeded && action.type === "select_person") {
        const nextPerson = action.id
          ? latest.current.people.find((person) => person.id === action.id)
          : undefined;
        if (previousPerson && previousPerson.id !== nextPerson?.id) {
          posthog?.reset();
          identifiedPersonId.current = null;
        }
        if (nextPerson && posthog) {
          posthog.identify(nextPerson.id, { name: nextPerson.name, role: nextPerson.role });
          identifiedPersonId.current = nextPerson.id;
        }
      }

      return succeeded;
    } catch (e) {
      setError(
        e instanceof Error && e.name !== "ZodError"
          ? e.message
          : "Sprawdź poprawność i długość wprowadzonych danych.",
      );
      return false;
    }
  }
  function importState(raw: string) {
    try {
      const previousPerson = currentPerson(latest.current);
      const next = parseState(raw);
      const succeeded = commit(next, true);
      if (!succeeded) return false;

      const nextPerson = currentPerson(next);
      if (previousPerson && previousPerson.id !== nextPerson?.id) {
        posthog?.reset();
        identifiedPersonId.current = null;
      }
      if (nextPerson && posthog) {
        posthog.identify(nextPerson.id, { name: nextPerson.name, role: nextPerson.role });
        identifiedPersonId.current = nextPerson.id;
      }
      return true;
    } catch (e) {
      recordDiagnostic("invalid-import");
      setError((e as Error).message);
      return false;
    }
  }
  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);
  return {
    state,
    issue: editingIssue || issue,
    error,
    blocked,
    original: loaded.original,
    run,
    importState,
    clearError: () => setError(""),
    reset: () => {
      const hadActivePerson = Boolean(currentPerson(latest.current));
      const succeeded = commit(initialState(), true);
      if (succeeded && hadActivePerson) {
        posthog?.reset();
        identifiedPersonId.current = null;
      }
      return succeeded;
    },
  };
}
type Store = ReturnType<typeof useStore>;
const Context = createContext<Store | null>(null);
export function PrototypeProvider({ children }: { children: ReactNode }) {
  const store = useStore();
  return <Context.Provider value={store}>{children}</Context.Provider>;
}
export function usePrototype() {
  const store = useContext(Context);
  if (!store) throw new Error("PrototypeProvider is required");
  return store;
}
