import { useServerFn } from "@tanstack/react-start";
import { Check, Copy, Eraser, Loader2, RotateCcw, Sparkles, Trash2, Wand2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { ResponsibleAiNotice } from "@/components/responsible-ai-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { generateToolOutput } from "@/lib/ai.functions";
import type { ToolId, ToolMeta } from "@/lib/tools";

type Section = { heading: string; content: string };

const accentRing: Record<NonNullable<ToolMeta["accent"]>, string> = {
  plum: "bg-plum/15 text-plum",
  coral: "bg-coral/15 text-coral",
  turquoise: "bg-turquoise/15 text-turquoise",
  mango: "bg-mango/20 text-mango",
};

function parseSections(text: string): Section[] {
  const parts = text.split(/^##\s+/m).filter((p) => p.trim().length > 0);
  if (parts.length === 0) return [];
  const sections = parts.map((part) => {
    const [first, ...rest] = part.split("\n");
    return { heading: (first ?? "").trim(), content: rest.join("\n").trim() };
  });
  const usable = sections.filter((s) => s.heading && s.content);
  return usable.length > 0 ? usable : [{ heading: "Result", content: text.trim() }];
}

function AutoTextarea(props: React.ComponentProps<typeof Textarea>) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [props.value]);
  return <Textarea ref={ref} {...props} />;
}

export function ToolPage({ tool }: { tool: ToolMeta }) {
  const toolId = tool.id as ToolId;
  const run = useServerFn(generateToolOutput);
  const fields = tool.fields;
  const primaryFieldId = fields?.find((f) => f.primary)?.id ?? fields?.[0]?.id;

  const [input, setInput] = useState("");
  const [fieldValues, setFieldValues] = useState<Record<string, string>>(() =>
    Object.fromEntries((fields ?? []).map((f) => [f.id, ""])),
  );
  const [options, setOptions] = useState<Record<string, string>>(() =>
    Object.fromEntries((tool.options ?? []).map((o) => [o.id, o.defaultValue])),
  );
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const lastRequest = useRef<{ input: string; options: Record<string, string> } | null>(null);

  const composedInput = useMemo(() => {
    if (!fields) return input;
    return fields
      .filter((f) => (fieldValues[f.id] ?? "").trim().length > 0)
      .map((f) => `${f.id}:\n${(fieldValues[f.id] ?? "").trim()}`)
      .join("\n\n");
  }, [fields, fieldValues, input]);

  const plainText = useMemo(
    () => sections.map((s) => `${s.heading}\n${s.content}`).join("\n\n"),
    [sections],
  );


  const generate = useCallback(
    async (payload: { input: string; options: Record<string, string> }) => {
      if (!payload.input.trim()) {
        toast.error("Add some input first so the assistant knows what to work with.");
        return;
      }
      setLoading(true);
      lastRequest.current = payload;
      try {
        const result = await run({
          data: { tool: toolId, input: payload.input.trim(), options: payload.options },
        });
        if (!result.ok) {
          toast.error(result.error);
          return;
        }
        setSections(parseSections(result.text));
      } catch {
        toast.error("Something went wrong reaching the assistant. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [run, toolId],
  );

  const copyAll = async () => {
    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Your browser blocked clipboard access.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-2xl ${accentRing[tool.accent]}`}
          >
            <tool.icon className="size-5" />
          </span>
          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold sm:text-2xl">{tool.name}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{tool.tagline}</p>
          </div>
        </div>
        <Badge variant="secondary" className="shrink-0 rounded-full">
          Guest access
        </Badge>
      </header>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {/* Input */}
        <section className="glass-panel rounded-3xl p-5 sm:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Input
          </h2>
          <p className="mt-2 text-sm leading-relaxed">{tool.instructions}</p>

          {tool.examples && (
            <div className="mt-4 flex flex-wrap gap-2">
              {tool.examples.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() =>
                    primaryFieldId
                      ? setFieldValues((prev) => ({ ...prev, [primaryFieldId]: example }))
                      : setInput(example)
                  }
                  className="rounded-full border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:bg-accent hover:text-accent-foreground"
                >
                  {example}
                </button>
              ))}
            </div>
          )}

          {fields ? (
            <div className="mt-4 space-y-4">
              {fields.map((field) => (
                <div key={field.id}>
                  <Label className="text-xs text-muted-foreground">{field.label}</Label>
                  {field.type === "input" ? (
                    <Input
                      value={fieldValues[field.id] ?? ""}
                      onChange={(e) =>
                        setFieldValues((prev) => ({ ...prev, [field.id]: e.target.value }))
                      }
                      placeholder={field.placeholder}
                      className="mt-1.5 rounded-2xl bg-card text-sm"
                    />
                  ) : (
                    <Textarea
                      value={fieldValues[field.id] ?? ""}
                      onChange={(e) =>
                        setFieldValues((prev) => ({ ...prev, [field.id]: e.target.value }))
                      }
                      placeholder={field.placeholder}
                      className="mt-1.5 min-h-28 resize-y rounded-2xl bg-card text-sm"
                    />
                  )}
                  {field.hint && (
                    <p className="mt-1.5 text-xs text-muted-foreground">{field.hint}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={tool.placeholder}
              className="mt-4 min-h-44 resize-y rounded-2xl bg-card text-sm sm:min-h-56"
            />
          )}

          {tool.options && tool.options.length > 0 && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {tool.options.map((option) => (
                <div key={option.id} className="min-w-0">
                  <Label className="text-xs text-muted-foreground">{option.label}</Label>
                  <Select
                    value={options[option.id] ?? option.defaultValue}
                    onValueChange={(value) =>
                      setOptions((prev) => ({ ...prev, [option.id]: value }))
                    }
                  >
                    <SelectTrigger className="mt-1.5 w-full rounded-xl bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {option.values.map((v) => (
                        <SelectItem key={v.value} value={v.value}>
                          {v.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          )}

          <Button
            size="lg"
            className="mt-5 w-full rounded-2xl"
            disabled={loading}
            onClick={() => void generate({ input: composedInput, options })}
          >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Generating…
              </>
            ) : (
              <>
                <Wand2 className="size-4" /> Generate
              </>
            )}
          </Button>
        </section>

        {/* Output */}
        <section className="glass-panel flex min-h-80 flex-col rounded-3xl p-5 sm:p-6">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <h2 className="truncate text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Output
            </h2>
            <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                disabled={sections.length === 0}
                onClick={() => void copyAll()}
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                <span className="hidden sm:inline">Copy</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                disabled={sections.length === 0 || loading}
                onClick={() => setSections([])}
              >
                <Eraser className="size-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                disabled={loading || !lastRequest.current}
                onClick={() => lastRequest.current && void generate(lastRequest.current)}
              >
                <RotateCcw className="size-3.5" />
                <span className="hidden sm:inline">Regenerate</span>
              </Button>
            </div>
          </div>

          {loading && sections.length === 0 ? (
            <div className="mt-4 flex flex-1 flex-col justify-center gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-2">
                  <div className="h-3 w-28 animate-pulse rounded-full bg-muted" />
                  <div className="h-16 animate-pulse rounded-2xl bg-muted" />
                </div>
              ))}
            </div>
          ) : sections.length === 0 ? (
            <div className="mt-4 flex flex-1 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed p-8 text-center">
              <span className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                <Sparkles className="size-5" />
              </span>
              <p className="text-sm font-medium">Your AI result will appear here</p>
              <p className="max-w-xs text-xs text-muted-foreground">
                Everything is editable once generated
                {tool.sections ? `: ${tool.sections.join(", ")}.` : "."}
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {sections.map((section, index) => (
                <div key={`section-${index}`}>
                  <div className="flex items-center gap-2">
                    <Input
                      value={section.heading}
                      aria-label={`Section title ${index + 1}`}
                      onChange={(e) =>
                        setSections((prev) =>
                          prev.map((s, i) => (i === index ? { ...s, heading: e.target.value } : s)),
                        )
                      }
                      className="h-8 flex-1 border-transparent bg-transparent px-1 text-xs font-bold uppercase tracking-wide text-primary shadow-none focus-visible:border-input focus-visible:bg-card"
                    />
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Delete section ${section.heading || index + 1}`}
                      className="shrink-0 rounded-full text-muted-foreground hover:text-destructive"
                      onClick={() => setSections((prev) => prev.filter((_, i) => i !== index))}
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                  <AutoTextarea
                    value={section.content}
                    aria-label={`${section.heading} content`}
                    onChange={(e) =>
                      setSections((prev) =>
                        prev.map((s, i) => (i === index ? { ...s, content: e.target.value } : s)),
                      )
                    }
                    className="mt-1.5 min-h-24 resize-none overflow-hidden rounded-2xl bg-card font-sans text-sm leading-relaxed transition-colors hover:border-primary/40"
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <ResponsibleAiNotice className="mt-6" />
    </div>
  );
}
