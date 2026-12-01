import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/cookies")({
  head: () => ({ meta: [{ title: "Politika kolačića | DOT Concept Bar" }] }),
  component: () => <LegalPage page="cookies" />,
});
