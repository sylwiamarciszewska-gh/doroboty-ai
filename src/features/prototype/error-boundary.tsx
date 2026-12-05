import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { diagnosticReport, recordDiagnostic } from "./diagnostics";

export class PrototypeErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    recordDiagnostic("runtime-error");
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="prototype-section max-w-4xl">
        <h1>Nie udało się wyświetlić strony</h1>
        <p role="alert">
          Twój zapis w przeglądarce nie został zresetowany. Odśwież stronę. Jeśli problem wróci,
          zachowaj raport techniczny i zgłoś błąd.
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          <Button onClick={() => window.location.reload()}>Odśwież stronę</Button>
          <Button
            variant="outline"
            onClick={() => {
              const blob = new Blob([JSON.stringify(diagnosticReport(), null, 2)], {
                type: "application/json",
              });
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = url;
              link.download = "doroboty-diagnostyka.json";
              link.click();
              setTimeout(() => URL.revokeObjectURL(url), 1000);
            }}
          >
            Pobierz raport techniczny
          </Button>
          <a
            className="underline"
            href="https://github.com/sylwiamarciszewska-gh/doroboty-ai-demo/issues/new?template=bug.yml"
            target="_blank"
            rel="noreferrer"
          >
            Zgłoś problem na GitHubie
          </a>
        </div>
      </main>
    );
  }
}
