import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PostHogErrorBoundary, PostHogProvider } from "@posthog/react";
import posthog from "posthog-js";
import { App } from "./features/prototype/app";
import "./app/globals.css";
import { PrototypeErrorBoundary } from "./features/prototype/error-boundary";
import { recordDiagnostic } from "./features/prototype/diagnostics";

const posthogToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();

if (posthogToken) {
  posthog.init(posthogToken, {
    api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
    defaults: "2026-08-30",
    logs: {
      serviceName: "doroboty-ai-web",
      environment: import.meta.env.MODE,
    },
  });
} else if (import.meta.env.DEV) {
  console.error(
    "VITE_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
  );
}

window.addEventListener("error", () => recordDiagnostic("runtime-error"));
window.addEventListener("unhandledrejection", () => recordDiagnostic("unhandled-rejection"));
createRoot(document.getElementById("root")!, {
  onCaughtError: () => recordDiagnostic("runtime-error"),
  onUncaughtError: () => recordDiagnostic("runtime-error"),
}).render(
  <StrictMode>
    {posthogToken ? (
      <PostHogProvider client={posthog}>
        <PostHogErrorBoundary>
          <PrototypeErrorBoundary>
            <App />
          </PrototypeErrorBoundary>
        </PostHogErrorBoundary>
      </PostHogProvider>
    ) : (
      <PrototypeErrorBoundary>
        <App />
      </PrototypeErrorBoundary>
    )}
  </StrictMode>,
);
