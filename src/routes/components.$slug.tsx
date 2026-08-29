import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/components/$slug")({
  component: () => null,
});
