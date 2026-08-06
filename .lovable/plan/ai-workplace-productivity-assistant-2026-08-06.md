# AI Workplace Productivity Assistant

A frontend-first, guest-access AI workspace with five AI tools, a SaaS dashboard, collapsible sidebar, and a premium plum/coral/turquoise design system. No database, no auth, no saved history — everything lives in the current browser session only.

## Design system

- Palette: Digital Plum #6D28D9 (primary), Coral Bloom #FF6B6B, Turquoise Wave #14B8A6, accents Golden Mango / Peach Glow / Mint Breeze, backgrounds Soft Ivory / Cloud White / Frost Surface, text Midnight Ink / Slate Mist. All defined as oklch semantic tokens in `src/styles.css` with a matching dark theme.
- Type: a distinctive display + text pairing loaded via `<link>` in the root route (not Inter/Poppins defaults).
- Rounded cards, soft layered shadows, subtle glass panels, gradient accents, generous spacing, smooth transitions.

## Layout

- Root shell: collapsible shadcn sidebar (Dashboard, Smart Email Generator, Meeting Notes Summarizer, AI Task Planner, AI Research Assistant, AI Chatbot, Help, About) + top bar with search, notifications popover, light/dark toggle, and a "Guest" indicator chip.
- Fully responsive: sidebar collapses to icons on laptop and to an off-canvas drawer on mobile, touch-friendly controls throughout.

## Pages

- `/` Dashboard — welcome hero, tool overview cards, quick actions, daily focus panel, productivity tips. No analytics, history, or stats.
- `/email` Smart Email Generator — instruction input, tone selector (Professional, Formal, Friendly, Persuasive, Executive, Confident), modes: generate / rewrite / improve / subject-only. Output rendered as Subject, Greeting, Body, Closing, Signature.
- `/meeting-notes` — paste notes, output Executive Summary, Key Points, Decisions, Action Items, Stakeholders, Deadlines, Next Steps.
- `/planner` — task dump + daily/weekly mode, output schedule plus High/Medium/Low priority groups, productivity and time-management tips.
- `/research` — topic or article text, output Summary, Key Findings, Insights, Recommendations, Action Plan.
- `/chat` — streaming workplace chatbot with markdown rendering, session-only messages.
- `/help` and `/about` — static content pages.

Every tool page shares one layout: instructions, example prompt chips, smart placeholder, Generate button; output panel that is editable, with Copy / Clear / Regenerate. No Save, Export, or History. The Responsible AI notice appears on every tool page.

## AI wiring

- Lovable AI powers all five tools through server routes/server functions — the API key stays server-side; nothing is persisted.
- Structured tools (email, notes, planner, research) return typed sections so the UI renders real cards, not one text blob; the chatbot streams token-by-token.
- Each tool has its own tuned system prompt. Errors (rate limit, credits exhausted) surface as clear in-app messages.

## Technical notes

- TanStack Start file routes under `src/routes`, `/api/chat` server route for the streaming chatbot, `createServerFn` for one-shot tool generations.
- Chat UI built from AI Elements primitives; other UI from shadcn components restyled to the palette.
- Session-only state via React state — no localStorage persistence of generated content, no Cloud/database enabled.
- Per-route `head()` metadata with unique titles and descriptions.
