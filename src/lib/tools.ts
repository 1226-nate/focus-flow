import {
  Mail,
  NotebookPen,
  CalendarCheck,
  Telescope,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";

export type ToolId = "email" | "meeting-notes" | "planner" | "research";

export type ToolOption = {
  id: string;
  label: string;
  values: { value: string; label: string }[];
  defaultValue: string;
};

export type ToolField = {
  id: string;
  label: string;
  placeholder?: string;
  type: "input" | "textarea";
  /** The field example chips fill, and the one required before generating. */
  primary?: boolean;
  hint?: string;
};

export type ToolMeta = {
  id: ToolId | "chat";
  path: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  accent: "plum" | "coral" | "turquoise" | "mango";
  instructions?: string;
  placeholder?: string;
  examples?: string[];
  fields?: ToolField[];
  options?: ToolOption[];
  sections?: string[];
};

export const TOOLS: ToolMeta[] = [
  {
    id: "email",
    path: "/email",
    name: "Smart Email Generator",
    tagline: "Write, rewrite and polish professional email in seconds",
    description:
      "Turn a one-line instruction into a complete, well-structured professional email with the tone you need.",
    icon: Mail,
    accent: "plum",
    instructions:
      "Describe the email you need — who it is for, what it should achieve and any details to include. You can also paste an existing draft to rewrite or improve.",
    placeholder:
      "e.g. Email my manager requesting Friday off for a family commitment, offering to hand over my open tasks.",
    examples: [
      "Ask a client for feedback on the proposal sent last week",
      "Politely decline a meeting invitation and suggest an alternative",
      "Follow up on an unanswered invoice, keeping the relationship warm",
      "Introduce a new team member to a partner organisation",
    ],
    fields: [
      {
        id: "Recipient",
        label: "Recipient",
        type: "input",
        placeholder: "e.g. Sarah Chen, Head of Marketing at Northwind",
      },
      {
        id: "Subject",
        label: "Subject (optional)",
        type: "input",
        placeholder: "Leave blank and the assistant will write one",
      },
      {
        id: "Email purpose",
        label: "Email purpose",
        type: "textarea",
        primary: true,
        placeholder:
          "e.g. Request Friday off for a family commitment and offer to hand over my open tasks.",
      },
      {
        id: "Key points",
        label: "Key points to include",
        type: "textarea",
        placeholder: "One point per line — dates, numbers, attachments, next steps…",
      },
    ],
    options: [
      {
        id: "tone",
        label: "Tone",
        defaultValue: "Professional",
        values: [
          "Professional",
          "Formal",
          "Friendly",
          "Persuasive",
          "Executive",
          "Confident",
        ].map((t) => ({ value: t, label: t })),
      },
      {
        id: "mode",
        label: "Mode",
        defaultValue: "Generate email",
        values: [
          "Generate email",
          "Rewrite email",
          "Improve grammar & professionalism",
          "Subject lines only",
        ].map((t) => ({ value: t, label: t })),
      },
    ],
    sections: ["Subject", "Greeting", "Email Body", "Closing", "Signature"],
  },
  {
    id: "meeting-notes",
    path: "/meeting-notes",
    name: "Meeting Notes Summarizer",
    tagline: "Turn messy notes into decisions and action items",
    description:
      "Paste raw meeting notes or a transcript and get a crisp executive summary with owners, deadlines and next steps.",
    icon: NotebookPen,
    accent: "turquoise",
    instructions:
      "Paste your meeting notes, transcript or bullet points below. Include names and dates where you have them so owners and deadlines are accurate.",
    placeholder:
      "e.g. Weekly product sync — Ana raised the onboarding drop-off, Sam to ship the new empty state by Thursday, budget for research approved...",
    examples: [
      "Summarise a client kickoff call with next steps",
      "Extract action items from a sprint planning session",
      "Turn a board meeting transcript into an executive brief",
    ],
    options: [
      {
        id: "detail",
        label: "Detail level",
        defaultValue: "Balanced",
        values: ["Concise", "Balanced", "Detailed"].map((t) => ({ value: t, label: t })),
      },
    ],
    sections: [
      "Executive Summary",
      "Key Discussion Points",
      "Decisions Made",
      "Action Items",
      "Responsible Stakeholders",
      "Deadlines",
      "Next Steps",
    ],
  },
  {
    id: "planner",
    path: "/planner",
    name: "AI Task Planner",
    tagline: "Organise your workload with an intelligent schedule",
    description:
      "Drop in everything on your plate and get a realistic schedule, prioritised tasks and time-management guidance.",
    icon: CalendarCheck,
    accent: "coral",
    instructions:
      "List everything you need to get done, plus any fixed commitments, working hours or deadlines. The planner will sequence it for you.",
    placeholder:
      "e.g. Finish Q3 report (due Friday), 2 client calls, review 4 pull requests, gym 3x, prep Monday presentation, inbox backlog...",
    examples: [
      "Plan a heavy week with three deadlines and daily standups",
      "Balance study, part-time work and job applications",
      "Structure a focused deep-work day around two meetings",
    ],
    options: [
      {
        id: "horizon",
        label: "Plan for",
        defaultValue: "Daily schedule",
        values: ["Daily schedule", "Weekly schedule"].map((t) => ({ value: t, label: t })),
      },
      {
        id: "style",
        label: "Working style",
        defaultValue: "Balanced",
        values: ["Deep focus", "Balanced", "Meeting heavy"].map((t) => ({ value: t, label: t })),
      },
    ],
    sections: [
      "Schedule",
      "High Priority Tasks",
      "Medium Priority Tasks",
      "Low Priority Tasks",
      "Productivity Tips",
      "Time Management Suggestions",
    ],
  },
  {
    id: "research",
    path: "/research",
    name: "AI Research Assistant",
    tagline: "Understand any topic or article quickly",
    description:
      "Paste an article or name a topic and get the essentials: findings, insights, recommendations and an action plan.",
    icon: Telescope,
    accent: "mango",
    instructions:
      "Name a topic, paste an article, or drop in a website URL — you can combine all three.",
    placeholder:
      "e.g. Explain hybrid work policy trends for mid-size tech companies in 2026 — or paste an article here.",
    examples: [
      "Summarise the key arguments in this article",
      "Explain retrieval-augmented generation for a non-technical audience",
      "Compare project management methodologies for a small remote team",
    ],
    fields: [
      {
        id: "Topic",
        label: "Topic",
        type: "input",
        primary: true,
        placeholder: "e.g. Hybrid work policy trends for mid-size tech companies",
      },
      {
        id: "Website URL",
        label: "Website URL (optional)",
        type: "input",
        placeholder: "https://example.com/article",
        hint: "The assistant can't browse the web — paste the text below for the most accurate analysis.",
      },
      {
        id: "Pasted article",
        label: "Paste article or notes (optional)",
        type: "textarea",
        placeholder: "Paste the full article, report or notes here…",
      },
    ],
    options: [
      {
        id: "depth",
        label: "Depth",
        defaultValue: "Standard",
        values: ["Quick brief", "Standard", "In-depth"].map((t) => ({ value: t, label: t })),
      },
    ],
    sections: [
      "Summary",
      "Key Findings",
      "Important Insights",
      "Recommendations",
      "Suggested Action Plan",
    ],
  },
  {
    id: "chat",
    path: "/chat",
    name: "AI Chatbot",
    tagline: "Your always-on workplace assistant",
    description:
      "Ask anything about productivity, professional writing, brainstorming, time management or research.",
    icon: MessagesSquare,
    accent: "plum",
  },
];

export const AI_TOOLS = TOOLS.filter((t) => t.id !== "chat");

export function getTool(id: ToolId) {
  const tool = TOOLS.find((t) => t.id === id);
  if (!tool) throw new Error(`Unknown tool: ${id}`);
  return tool;
}

export const RESPONSIBLE_AI_NOTICE =
  "Responsible AI Notice: AI-generated content is intended to assist users with workplace productivity and decision-making. Users should review, verify, and edit all generated content before using it in professional, academic, legal, or business contexts. The platform promotes responsible AI through transparency, privacy, fairness, security, and human oversight.";
