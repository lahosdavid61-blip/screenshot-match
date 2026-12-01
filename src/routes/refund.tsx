import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/refund")({
  head: () => ({ meta: [{ title: "Reklamacije i povraćaj novca | DOT Concept Bar" }] }),
  component: () => <LegalPage page="refund" />,
});
