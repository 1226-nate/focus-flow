import { createFileRoute } from "@tanstack/react-router";

import { ToolPage } from "@/components/tool-page";
import { getTool } from "@/lib/tools";

export const Route = createFileRoute("/meeting-notes")({
  head: () => ({
    meta: [
      { title: "Meeting Notes Summarizer — AI Workplace Assistant" },
      {
        name: "description",
        content:
          "Turn raw meeting notes into an executive summary with decisions, action items, owners and deadlines.",
      },
      { property: "og:title", content: "Meeting Notes Summarizer" },
      {
        property: "og:description",
        content: "Decisions, action items, owners and deadlines from messy notes.",
      },
    ],
  }),
  component: () => <ToolPage tool={getTool("meeting-notes")} />,
});
