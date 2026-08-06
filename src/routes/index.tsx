import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock3, Lightbulb, Sparkles, Target, Zap } from "lucide-react";

import { ResponsibleAiNotice } from "@/components/responsible-ai-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TOOLS, AI_TOOLS } from "@/lib/tools";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — AI Workplace Productivity Assistant" },
      {
        name: "description",
        content:
          "One AI workspace for professional email, meeting summaries, task planning, research and workplace chat. No sign-up, no saved data.",
      },
      { property: "og:title", content: "AI Workplace Productivity Assistant" },
      {
        property: "og:description",
        content:
          "Five AI tools for professionals, students and remote teams — open instantly as a guest.",
      },
    ],
  }),
  component: Dashboard,
});

const accentBg: Record<string, string> = {
  plum: "bg-plum/15 text-plum",
  coral: "bg-coral/15 text-coral",
  turquoise: "bg-turquoise/15 text-turquoise",
  mango: "bg-mango/20 text-mango",
};

const tips = [
  "Batch shallow work — email, approvals, admin — into one 30-minute block instead of scattering it.",
  "Write the meeting decision before the meeting ends. Ambiguity is what creates follow-up meetings.",
  "Protect one 90-minute deep-work block a day and defend it like a client call.",
  "Before adding a task, ask what it replaces. Capacity is finite; priority is a choice.",
];

const focusSteps = [
  { label: "Clear the inbox", detail: "Draft the three replies you have been avoiding" },
  { label: "One deep block", detail: "90 minutes on the work that actually moves things" },
  { label: "Close the loop", detail: "Summarise today's decisions and set tomorrow's top task" },
];

function Dashboard() {
  const tip = tips[new Date().getDay() % tips.length];
  const chat = TOOLS.find((t) => t.id === "chat")!;

  return (
    <div className="min-h-full aurora-bg">
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        {/* Hero */}
        <section className="glass-panel overflow-hidden rounded-3xl p-6 sm:p-10">
          <Badge variant="secondary" className="rounded-full">
            <Sparkles className="size-3" /> Guest access · nothing stored
          </Badge>
          <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
            Your <span className="text-gradient">AI productivity assistant</span> for the whole
            working day
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Draft the email, summarise the meeting, plan the week, understand the topic and ask
            anything — all in one calm workspace, available instantly without an account.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-2xl">
              <Link to="/email">
                Start with email <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-2xl bg-card">
              <Link to="/chat">Ask the assistant</Link>
            </Button>
          </div>
        </section>

        {/* Tools */}
        <section className="mt-8">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <h2 className="truncate text-lg font-bold">AI tools</h2>
            <span className="shrink-0 text-xs text-muted-foreground">5 available</span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {TOOLS.map((tool) => (
              <Link
                key={tool.id}
                to={tool.path}
                className="group glass-panel flex flex-col rounded-3xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
              >
                <span
                  className={`grid size-11 place-items-center rounded-2xl ${accentBg[tool.accent]}`}
                >
                  <tool.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{tool.name}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {tool.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Open tool
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick actions + focus */}
        <section className="mt-8 grid gap-4 lg:grid-cols-3">
          <div className="glass-panel rounded-3xl p-5 lg:col-span-2">
            <div className="flex items-center gap-2">
              <Zap className="size-4 text-coral" />
              <h2 className="text-base font-semibold">Quick actions</h2>
            </div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {AI_TOOLS.map((tool) => (
                <Button
                  key={tool.id}
                  asChild
                  variant="outline"
                  className="h-auto justify-start gap-3 rounded-2xl bg-card px-4 py-3 text-left"
                >
                  <Link to={tool.path}>
                    <tool.icon className="size-4 shrink-0 text-primary" />
                    <span className="min-w-0 truncate text-sm font-medium">{tool.tagline}</span>
                  </Link>
                </Button>
              ))}
              <Button
                asChild
                variant="outline"
                className="h-auto justify-start gap-3 rounded-2xl bg-card px-4 py-3 text-left sm:col-span-2"
              >
                <Link to={chat.path}>
                  <chat.icon className="size-4 shrink-0 text-primary" />
                  <span className="min-w-0 truncate text-sm font-medium">{chat.tagline}</span>
                </Link>
              </Button>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-5">
            <div className="flex items-center gap-2">
              <Target className="size-4 text-turquoise" />
              <h2 className="text-base font-semibold">Daily focus</h2>
            </div>
            <ol className="mt-4 space-y-3">
              {focusSteps.map((step, i) => (
                <li key={step.label} className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{step.label}</span>
                    <span className="block text-xs text-muted-foreground">{step.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Tip */}
        <section className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="glass-panel rounded-3xl p-5">
            <div className="flex items-center gap-2">
              <Lightbulb className="size-4 text-mango" />
              <h2 className="text-base font-semibold">Productivity tip</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tip}</p>
          </div>
          <div className="glass-panel rounded-3xl p-5">
            <div className="flex items-center gap-2">
              <Clock3 className="size-4 text-plum" />
              <h2 className="text-base font-semibold">How it works</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Pick a tool, describe what you need, and edit the result in place. There is no
              account, no history and no database — refresh the page and the session starts clean.
            </p>
          </div>
        </section>

        <ResponsibleAiNotice className="mt-6" />
      </div>
    </div>
  );
}
