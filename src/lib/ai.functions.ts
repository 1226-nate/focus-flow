import { createServerFn } from "@tanstack/react-start";
import { streamText } from "ai";
import { z } from "zod";

const InputSchema = z.object({
  tool: z.enum(["email", "meeting-notes", "planner", "research"]),
  input: z.string().min(1).max(20000),
  options: z.record(z.string()).default({}),
});

export const generateToolOutput = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => InputSchema.parse(data))
  .handler(async ({ data }) => {
    const key = process.env["LOVABLE_API_KEY"];
    if (!key) {
      return { ok: false as const, error: "AI is not configured for this environment." };
    }

    const { createLovableAiGatewayProvider, AI_MODEL } = await import("./ai-gateway.server");
    const { buildToolPrompt } = await import("./ai-prompts.server");

    const { system, prompt } = buildToolPrompt(data.tool, data.input, data.options);
    const gateway = createLovableAiGatewayProvider(key);

    try {
      const result = streamText({
        model: gateway(AI_MODEL),
        system,
        prompt,
        temperature: 0.6,
      });
      const text = await result.text;
      return { ok: true as const, text };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (message.includes("429")) {
        return {
          ok: false as const,
          error: "Too many requests right now. Please wait a moment and try again.",
        };
      }
      if (message.includes("402")) {
        return {
          ok: false as const,
          error: "AI credits have run out for this workspace. Please add credits to continue.",
        };
      }
      console.error("generateToolOutput failed", message);
      return {
        ok: false as const,
        error: "The assistant couldn't complete that request. Please try again.",
      };
    }
  });
