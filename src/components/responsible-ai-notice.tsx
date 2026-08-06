import { ShieldCheck } from "lucide-react";

import { RESPONSIBLE_AI_NOTICE } from "@/lib/tools";

export function ResponsibleAiNotice({ className = "" }: { className?: string }) {
  return (
    <aside
      className={`flex gap-3 rounded-2xl border border-turquoise/30 bg-turquoise/10 p-4 ${className}`}
    >
      <ShieldCheck className="mt-0.5 size-4 shrink-0 text-turquoise" />
      <p className="min-w-0 text-xs leading-relaxed text-muted-foreground">
        {RESPONSIBLE_AI_NOTICE}
      </p>
    </aside>
  );
}
