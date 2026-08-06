import { createFileRoute } from "@tanstack/react-router";

import { ToolPage } from "@/components/tool-page";
import { getTool } from "@/lib/tools";

export const Route = createFileRoute("/email")({
  head: () => ({
    meta: [
      { title: "Smart Email Generator — AI Workplace Assistant" },
      {
        name: "description",
        content:
          "Generate, rewrite and polish professional emails in six tones, with subject, greeting, body, closing and signature.",
      },
      { property: "og:title", content: "Smart Email Generator" },
      {
        property: "og:description",
        content: "Turn a one-line instruction into a complete professional email.",
      },
    ],
  }),
  component: () => <ToolPage tool={getTool("email")} />,
});
