import { useId, useState } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { PHASE_3_BLUEPRINT_BY_PREVIEW } from "@/data/verified-assets-phase3";
import { VERIFIED_PREVIEW_REGISTRY } from "@/data/verified-preview-registry";
import { cn } from "@/lib/utils";

const controlClass =
  "focus-ring min-h-11 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors motion-reduce:transition-none";

export function Phase3VerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const blueprint = PHASE_3_BLUEPRINT_BY_PREVIEW[asset.preview];
  const registryEntry = VERIFIED_PREVIEW_REGISTRY[asset.preview];
  const id = useId();
  const [active, setActive] = useState(false);
  const [value, setValue] = useState(1);
  const [text, setText] = useState("");

  if (!blueprint || !registryEntry) return null;

  return (
    <div
      data-verified-preview={asset.preview}
      className="grid h-full w-full place-items-center overflow-hidden p-3 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
      style={{ transform: `scale(${scale})` }}
    >
      <section
        aria-labelledby={`${id}-title`}
        className="w-full max-w-[280px] rounded-xl border border-border bg-surface p-3 shadow-sm"
      >
        <header className="mb-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 id={`${id}-title`} className="truncate text-xs font-semibold">
              {asset.name}
            </h3>
            <p className="mt-0.5 line-clamp-1 text-[10px] text-muted-foreground">
              {blueprint.spec}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-primary/10 px-2 py-1 font-mono text-[9px] text-primary">
            {registryEntry.variant + 1}/10
          </span>
        </header>
        <Scenario
          action={blueprint.action}
          active={active}
          id={id}
          setActive={setActive}
          setText={setText}
          setValue={setValue}
          status={active ? blueprint.active : blueprint.idle}
          text={text}
          value={value}
          variant={registryEntry.variant}
        />
      </section>
    </div>
  );
}

type ScenarioProps = {
  action: string;
  active: boolean;
  id: string;
  setActive: (value: boolean) => void;
  setText: (value: string) => void;
  setValue: (value: number) => void;
  status: string;
  text: string;
  value: number;
  variant: number;
};

function Status({ children }: { children: React.ReactNode }) {
  return (
    <output aria-live="polite" className="font-mono text-[10px] text-muted-foreground">
      {children}
    </output>
  );
}

function Scenario({
  action,
  active,
  id,
  setActive,
  setText,
  setValue,
  status,
  text,
  value,
  variant,
}: ScenarioProps) {
  if (variant === 0) {
    return (
      <div className="space-y-2">
        <button
          type="button"
          aria-expanded={active}
          aria-controls={`${id}-panel`}
          onClick={() => setActive(!active)}
          className={cn(controlClass, "w-full text-start")}
        >
          {action}
        </button>
        <div
          id={`${id}-panel`}
          hidden={!active}
          className="rounded-lg border border-border p-2 text-[10px]"
        >
          {status}
        </div>
        <Status>{status}</Status>
      </div>
    );
  }
  if (variant === 1) {
    return (
      <form
        className="space-y-2"
        onSubmit={(event) => {
          event.preventDefault();
          setActive(true);
        }}
      >
        <label htmlFor={id} className="text-[10px] font-medium">
          Required value
        </label>
        <input
          id={id}
          required
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="focus-ring min-h-11 w-full rounded-lg border border-border bg-background px-3 text-xs"
        />
        <button type="submit" onClick={() => setActive(Boolean(text))} className={controlClass}>
          {action}
        </button>
        <Status>{status}</Status>
      </form>
    );
  }
  if (variant === 2) {
    return (
      <fieldset>
        <legend className="mb-2 text-[10px] font-medium">Choose a route</legend>
        <div className="grid grid-cols-2 gap-2">
          {["Standard", "Priority"].map((option, index) => (
            <button
              key={option}
              type="button"
              aria-pressed={value === index}
              onClick={() => {
                setValue(index);
                setActive(true);
              }}
              className="focus-ring min-h-11 rounded-lg border border-border p-2 text-xs"
            >
              {option}
            </button>
          ))}
        </div>
        <div className="mt-2">
          <Status>{status}</Status>
        </div>
      </fieldset>
    );
  }
  if (variant === 3) {
    return (
      <div className="space-y-2">
        <div
          role="alert"
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-[10px]"
        >
          {status}
        </div>
        <button type="button" onClick={() => setActive(true)} className={controlClass}>
          {action}
        </button>
      </div>
    );
  }
  if (variant === 4) {
    const progress = active ? 100 : 38;
    return (
      <div className="space-y-2">
        <div
          role="progressbar"
          aria-label="Workflow progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-2 overflow-hidden rounded-full bg-surface-muted"
        >
          <div
            className="h-full bg-primary transition-[width] motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
        <button type="button" onClick={() => setActive(true)} className={controlClass}>
          {action}
        </button>
        <Status>{status}</Status>
      </div>
    );
  }
  if (variant === 5) {
    return (
      <div className="grid grid-cols-[1fr_auto] items-center gap-3">
        <Status>{status}</Status>
        <button
          type="button"
          aria-pressed={active}
          onClick={() => setActive(!active)}
          className={controlClass}
        >
          {active ? "Confirmed ✓" : action}
        </button>
      </div>
    );
  }
  if (variant === 6) {
    return (
      <div className="space-y-2">
        <label htmlFor={`${id}-range`} className="flex justify-between text-[10px]">
          <span>Level</span>
          <strong>{value * 10}%</strong>
        </label>
        <input
          id={`${id}-range`}
          type="range"
          min={1}
          max={10}
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
          className="min-h-11 w-full accent-primary"
        />
        <button type="button" onClick={() => setActive(true)} className={controlClass}>
          {action}
        </button>
        <Status>{status}</Status>
      </div>
    );
  }
  if (variant === 7) {
    return (
      <div className="flex items-center justify-between gap-3">
        <Status>{status}</Status>
        <button
          type="button"
          role="switch"
          aria-checked={active}
          aria-label={action}
          onClick={() => setActive(!active)}
          className={cn(
            "focus-ring flex h-11 w-16 items-center rounded-full p-1",
            active ? "bg-primary" : "bg-surface-muted",
          )}
        >
          <span
            className={cn(
              "size-8 rounded-full bg-white shadow transition-transform motion-reduce:transition-none",
              active && "translate-x-6 rtl:-translate-x-6",
            )}
          />
        </button>
      </div>
    );
  }
  if (variant === 8) {
    const items = active ? ["Priority", "Review", "Complete"] : ["Review", "Complete", "Priority"];
    return (
      <div className="space-y-2">
        <ol aria-label="Ordered workflow" className="grid grid-cols-3 gap-1">
          {items.map((item, index) => (
            <li key={item} className="rounded-lg border border-border p-2 text-center text-[10px]">
              <span className="block font-mono text-muted-foreground">{index + 1}</span>
              {item}
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setActive(true)} className={controlClass}>
          {action}
        </button>
        <Status>{status}</Status>
      </div>
    );
  }
  const step = active ? 3 : value;
  return (
    <div className="space-y-2">
      <ol aria-label="Workflow steps" className="flex gap-1">
        {[1, 2, 3].map((item) => (
          <li
            key={item}
            aria-current={step === item ? "step" : undefined}
            className={cn(
              "grid size-9 place-items-center rounded-full border text-[10px]",
              item <= step && "border-primary bg-primary text-primary-foreground",
            )}
          >
            {item}
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => (step < 2 ? setValue(step + 1) : setActive(true))}
        className={controlClass}
      >
        {step < 2 ? "Next" : action}
      </button>
      <Status>{status}</Status>
    </div>
  );
}
