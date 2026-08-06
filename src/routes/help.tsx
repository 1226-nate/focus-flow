import { createFileRoute, Link } from "@tanstack/react-router";

import { ResponsibleAiNotice } from "@/components/responsible-ai-notice";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TOOLS } from "@/lib/tools";

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "Help — AI Workplace Productivity Assistant" },
      {
        name: "description",
        content:
          "How to use each AI tool, what happens to your data, and tips for getting better results.",
      },
      { property: "og:title", content: "Help & guidance" },
      {
        property: "og:description",
        content: "Guides, prompting tips and privacy answers for the AI workspace.",
      },
    ],
  }),
  component: HelpPage,
});

const faqs = [
  {
    q: "Do I need an account?",
    a: "No. Every tool is open to guests. There is no registration, login, profile or subscription anywhere in the product.",
  },
  {
    q: "Is my content saved anywhere?",
    a: "No. There is no database and no history. Everything you type or generate lives in this browser tab for the current session and disappears when you refresh or close it.",
  },
  {
    q: "How do I get better results?",
    a: "Be specific about audience, goal and constraints. Include names, dates and numbers where they matter, and use the tone or depth options to steer the style.",
  },
  {
    q: "Can I edit the AI output?",
    a: "Yes — every generated section is directly editable. You can also copy the full result, clear it, or regenerate with the same input.",
  },
  {
    q: "How accurate is the assistant?",
    a: "It is a strong drafting partner, not a source of truth. Always review and verify facts, figures, names and commitments before sending anything onward.",
  },
];

function HelpPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Help & guidance</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Short answers to the things people ask most, plus what each tool is best at.
      </p>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">What each tool does</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {TOOLS.map((tool) => (
            <Link
              key={tool.id}
              to={tool.path}
              className="glass-panel rounded-2xl p-4 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center gap-2">
                <tool.icon className="size-4 shrink-0 text-primary" />
                <h3 className="min-w-0 truncate text-sm font-semibold">{tool.name}</h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Frequently asked</h2>
        <Accordion type="single" collapsible className="mt-2">
          {faqs.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q}>
              <AccordionTrigger className="text-left text-sm">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <ResponsibleAiNotice className="mt-8" />
    </div>
  );
}
