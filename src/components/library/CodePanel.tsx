import { useState } from "react";
import { toast } from "sonner";
import type { CodeSample } from "@/data/types";
import { Icon } from "@/lib/icon";
import { cn } from "@/lib/utils";

export function CodePanel({ samples }: { samples: CodeSample[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = samples[activeIndex] ?? samples[0];

  if (!active) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(active.code);
      toast.success(`${active.label} copied to clipboard`);
    } catch {
      toast.error("Copy failed — select the code manually");
    }
  };

  return (
    <section className="min-w-0 max-w-full overflow-hidden rounded-lg border border-border bg-surface">
      <header className="flex flex-wrap items-center gap-1 border-b border-border bg-chrome/25 px-2 py-1.5">
        {samples.map((sample, index) => (
          <button
            key={sample.label}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-pressed={index === activeIndex}
            className={cn(
              "focus-ring min-h-11 rounded-md px-2.5 py-1.5 text-[12.5px] transition-colors",
              index === activeIndex
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
            )}
          >
            {sample.label}
          </button>
        ))}

        <button
          type="button"
          aria-label="Copy code"
          onClick={() => void copy()}
          className="focus-ring ml-auto flex min-h-11 items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <Icon name="Copy" className="size-3.5" />
          Copy
        </button>
      </header>

      <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
        <span className="label-mono">{active.language}</span>
        <span className="label-mono">{active.code.split("\n").length} lines</span>
      </div>

      <pre className="max-h-[460px] max-w-full overflow-auto bg-background p-4 font-mono text-[12px] leading-relaxed">
        <code>{active.code}</code>
      </pre>
    </section>
  );
}
