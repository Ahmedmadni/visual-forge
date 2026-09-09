import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import type { CanonicalValues, AssetImplementation, PromptTemplate } from "@/domain/catalog/types";
import { resolvePrompt } from "@/domain/catalog/prompt-resolver";
import { Icon } from "@/lib/icon";
import { cn } from "@/lib/utils";

export function CatalogCodePanel({
  implementations,
  prompts,
  values,
}: {
  implementations: AssetImplementation[];
  prompts: PromptTemplate[];
  values: CanonicalValues;
}) {
  const [implementationId, setImplementationId] = useState(implementations[0]?.id ?? "");
  const active = implementations.find((item) => item.id === implementationId) ?? implementations[0];
  const availablePrompts = useMemo(
    () => (active ? prompts.filter((prompt) => prompt.targetId === active.target.id) : []),
    [active, prompts],
  );
  const [promptId, setPromptId] = useState("");
  useEffect(() => setPromptId(availablePrompts[0]?.id ?? ""), [implementationId, availablePrompts]);
  const prompt = availablePrompts.find((item) => item.id === promptId) ?? availablePrompts[0];
  const resolution = prompt
    ? resolvePrompt(prompt.templateText, prompt.requiredPlaceholders, values)
    : null;
  if (!active)
    return (
      <section className="rounded-lg border border-dashed border-border bg-surface p-4 text-[13px] text-muted-foreground">
        No published implementation is available.
      </section>
    );
  const copy = async (text: string, label: string) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      toast.error("Clipboard is unavailable — select the text manually");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied to clipboard`);
    } catch {
      toast.error("Copy failed — select the text manually");
    }
  };
  return (
    <section className="overflow-hidden rounded-lg border border-border bg-surface">
      <header className="flex flex-wrap items-center gap-1 border-b border-border bg-chrome/25 px-2 py-1.5">
        {implementations.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setImplementationId(item.id)}
            aria-pressed={item.id === active.id}
            className={cn(
              "focus-ring rounded-md px-2.5 py-1.5 text-[12.5px]",
              item.id === active.id
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-surface-muted",
            )}
          >
            {item.target.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => void copy(active.sourceCode, "Code")}
          className="focus-ring ml-auto flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 text-[12px]"
        >
          <Icon name="Copy" className="size-3.5" />
          Copy Code
        </button>
      </header>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-1.5">
        <span className="label-mono">
          {active.filenameHint ?? active.target.language} · {active.title}
        </span>
        {active.frameworkVersionConstraint && (
          <span className="label-mono">{active.frameworkVersionConstraint}</span>
        )}
      </div>
      {active.installInstructions && (
        <p className="border-b border-border px-4 py-2 font-mono text-[11px] text-muted-foreground">
          {active.installInstructions}
        </p>
      )}
      <pre className="max-h-[460px] overflow-auto bg-background p-4 font-mono text-[12px] leading-relaxed">
        <code>{active.sourceCode}</code>
      </pre>
      {active.usageExample && (
        <details className="border-t border-border px-4 py-3 text-[12px]">
          <summary className="cursor-pointer label-mono">Usage example</summary>
          <pre className="mt-2 overflow-auto font-mono">
            <code>{active.usageExample}</code>
          </pre>
        </details>
      )}
      {availablePrompts.length > 0 && (
        <div className="border-t border-border">
          <div className="flex flex-wrap items-center gap-1 bg-chrome/25 px-2 py-1.5">
            <span className="label-mono mr-2">Agent</span>
            {availablePrompts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPromptId(item.id)}
                className={cn(
                  "focus-ring rounded px-2 py-1 text-[12px]",
                  item.id === prompt?.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground",
                )}
              >
                {item.agent.name}
              </button>
            ))}
            <button
              type="button"
              disabled={!resolution?.isValid}
              onClick={() => resolution?.isValid && void copy(resolution.resolvedText, "Prompt")}
              className="focus-ring ml-auto flex items-center gap-1 rounded border border-border px-2 py-1 text-[12px] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Icon name="Copy" className="size-3" />
              Copy Prompt
            </button>
          </div>
          {resolution && !resolution.isValid && (
            <p
              role="alert"
              className="border-t border-border px-4 py-2 text-[12px] text-destructive"
            >
              Required values missing: {resolution.missingRequiredPlaceholders.join(", ")}
            </p>
          )}
          <pre className="max-h-72 overflow-auto border-t border-border bg-background p-4 whitespace-pre-wrap font-mono text-[12px]">
            <code>{resolution?.resolvedText}</code>
          </pre>
        </div>
      )}
      {prompts.length > 0 && availablePrompts.length === 0 && (
        <p className="border-t border-border px-4 py-3 text-[12px] text-muted-foreground">
          No published prompt is available for this implementation target.
        </p>
      )}
    </section>
  );
}
