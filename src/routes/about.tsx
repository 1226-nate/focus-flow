import { createFileRoute } from "@tanstack/react-router";
import { EyeOff, Gauge, Scale, ShieldCheck, Users } from "lucide-react";

import logo from "@/assets/logo.png";
import { ResponsibleAiNotice } from "@/components/responsible-ai-notice";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AI Workplace Productivity Assistant" },
      {
        name: "description",
        content:
          "Why this AI workspace exists, who it is for, and the responsible AI principles behind it.",
      },
      { property: "og:title", content: "About the AI Workplace Assistant" },
      {
        property: "og:description",
        content: "A guest-access AI workspace built around privacy and human oversight.",
      },
    ],
  }),
  component: AboutPage,
});

const principles = [
  {
    icon: EyeOff,
    title: "Privacy by default",
    body: "No accounts, no profiles, no database. Content exists only in your current browser session.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency",
    body: "Every tool states clearly that its output is AI-generated and should be reviewed before use.",
  },
  {
    icon: Scale,
    title: "Fairness",
    body: "Prompts are designed to produce respectful, inclusive, professional language by default.",
  },
  {
    icon: Users,
    title: "Human oversight",
    body: "Output is always editable. The assistant drafts; you decide what gets sent.",
  },
  {
    icon: Gauge,
    title: "Practical usefulness",
    body: "Tools are tuned for real workplace tasks rather than novelty — clarity over cleverness.",
  },
];

function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <div className="flex items-center gap-3">
        <img
          src={logo}
          alt="AI Workplace Productivity Assistant logo"
          width={48}
          height={48}
          className="size-12"
        />
        <h1 className="min-w-0 text-2xl font-bold sm:text-3xl">
          About the AI Workplace Productivity Assistant
        </h1>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
        This platform brings five focused AI tools into a single calm workspace: a smart email
        generator, a meeting notes summarizer, a task planner, a research assistant and a workplace
        chatbot. It is built for professionals, students, entrepreneurs, freelancers and remote
        teams who want to spend less time on repetitive writing and organising, and more time on
        work that matters.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        It is deliberately lightweight. There is no sign-up, no subscription and no stored data —
        you arrive, use any tool immediately as a guest, and leave nothing behind.
      </p>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Principles</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="glass-panel rounded-2xl p-4">
              <p.icon className="size-4 text-primary" />
              <h3 className="mt-2 text-sm font-semibold">{p.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <ResponsibleAiNotice className="mt-8" />
    </div>
  );
}
