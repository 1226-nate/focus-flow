import { createFileRoute } from "@tanstack/react-router";

import { ToolPage } from "@/components/tool-page";
import { getTool } from "@/lib/tools";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "AI Research Assistant — AI Workplace Assistant" },
      {
        name: "description",
        content:
          "Understand any topic or article fast: summary, key findings, insights, recommendations and an action plan.",
      },
      { property: "og:title", content: "AI Research Assistant" },
      {
        property: "og:description",
        content: "Summaries, findings, insights and a practical action plan.",
      },
    ],
  }),
  component: () => <ToolPage tool={getTool("research")} />,
});
