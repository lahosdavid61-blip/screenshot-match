import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Uslovi korišćenja | DOT Concept Bar" }] }),
  component: () => <LegalPage page="terms" />,
});
