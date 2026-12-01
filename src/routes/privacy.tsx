import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Politika privatnosti | DOT Concept Bar" }] }),
  component: () => <LegalPage page="privacy" />,
});
