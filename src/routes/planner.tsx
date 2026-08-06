import { createFileRoute } from "@tanstack/react-router";

import { ToolPage } from "@/components/tool-page";
import { getTool } from "@/lib/tools";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "AI Task Planner — AI Workplace Assistant" },
      {
        name: "description",
        content:
          "Turn your workload into a realistic daily or weekly schedule with prioritised tasks and time-management guidance.",
      },
      { property: "og:title", content: "AI Task Planner" },
      {
        property: "og:description",
        content: "A realistic schedule and prioritised task list from your to-do dump.",
      },
    ],
  }),
  component: () => <ToolPage tool={getTool("planner")} />,
});
