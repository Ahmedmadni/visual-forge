import { useId, useState } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { PHASE_2_BLUEPRINT_BY_PREVIEW } from "@/data/verified-assets-phase2";
import { VERIFIED_PREVIEW_REGISTRY } from "@/data/verified-preview-registry";
import { cn } from "@/lib/utils";

type Props = { asset: VerifiedLibraryAsset; scale?: number };

export function Phase2VerifiedAssetPreview({ asset, scale = 1 }: Props) {
  const entry = VERIFIED_PREVIEW_REGISTRY[asset.preview];
  const blueprint = PHASE_2_BLUEPRINT_BY_PREVIEW[asset.preview];
  const inputId = useId();
  const [active, setActive] = useState(false);
  const [value, setValue] = useState(1);
  const [query, setQuery] = useState("");

  if (!entry || !blueprint) return null;

  const contract = asset.verification;
  const action = blueprint.action;
  const status = active ? blueprint.active : blueprint.idle;

  return (
    <div
      data-verified-preview={asset.preview}
      className="grid h-full w-full place-items-center overflow-hidden p-3 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
      style={{ transform: `scale(${scale})` }}
    >
      <section
        aria-labelledby={`${inputId}-title`}
        className="w-full max-w-[280px] rounded-xl border border-border bg-surface p-3 shadow-sm"
      >
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 id={`${inputId}-title`} className="truncate text-xs font-semibold">
              {asset.name}
            </h3>
            <p className="mt-0.5 line-clamp-1 text-[10px] text-muted-foreground">
              {contract.functionalSpec}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-primary/10 px-2 py-1 font-mono text-[9px] text-primary">
            {entry.variant + 1}/10
          </span>
        </div>

        <Scenario
          action={action}
          active={active}
          inputId={inputId}
          query={query}
          setActive={setActive}
          setQuery={setQuery}
          setValue={setValue}
          status={status}
          value={value}
          variant={entry.variant}
        />
      </section>
    </div>
  );
}

type ScenarioProps = {
  action: string;
  active: boolean;
  inputId: string;
  query: string;
  setActive: (active: boolean) => void;
  setQuery: (query: string) => void;
  setValue: (value: number) => void;
  status: string;
  value: number;
  variant: number;
};

const actionClass =
  "focus-ring min-h-11 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors motion-reduce:transition-none";

function LiveStatus({ children }: { children: React.ReactNode }) {
  return (
    <output aria-live="polite" className="font-mono text-[10px] text-muted-foreground">
      {children}
    </output>
  );
}

function Scenario(props: ScenarioProps) {
  const { action, active, inputId, query, setActive, setQuery, setValue, status, value, variant } =
    props;

  if (variant === 0) {
    return (
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-medium">Current selection</div>
          <LiveStatus>{value} selected</LiveStatus>
        </div>
        <div className="flex items-center rounded-lg border border-border">
          <button
            type="button"
            aria-label="Decrease selection"
            className="focus-ring size-11 rounded-s-lg"
            onClick={() => setValue(Math.max(0, value - 1))}
          >
            −
          </button>
          <span className="w-8 text-center font-mono text-xs">{value}</span>
          <button
            type="button"
            aria-label="Increase selection"
            className="focus-ring size-11 rounded-e-lg bg-primary text-primary-foreground"
            onClick={() => setValue(value + 1)}
          >
            +
          </button>
        </div>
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
        <label htmlFor={inputId} className="text-[10px] font-medium text-muted-foreground">
          Value to validate
        </label>
        <div className="flex gap-2">
          <input
            id={inputId}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Enter a value"
            className="focus-ring min-h-11 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-xs"
          />
          <button className={actionClass} type="submit">
            {action}
          </button>
        </div>
        <LiveStatus>{active ? `${query || "Value"} accepted` : status}</LiveStatus>
      </form>
    );
  }

  if (variant === 2) {
    return (
      <fieldset>
        <legend className="mb-2 text-[10px] font-medium text-muted-foreground">Choose one</legend>
        <div className="grid grid-cols-2 gap-2">
          {["Standard", "Priority"].map((option, index) => (
            <label
              key={option}
              className={cn(
                "flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border p-2 text-xs",
                value === index ? "border-primary bg-primary/10" : "border-border",
              )}
            >
              <input
                type="radio"
                name={inputId}
                checked={value === index}
                onChange={() => setValue(index)}
              />
              {option}
            </label>
          ))}
        </div>
        <div className="mt-2">
          <LiveStatus>{value === 0 ? "Standard selected" : "Priority selected"}</LiveStatus>
        </div>
      </fieldset>
    );
  }

  if (variant === 3) {
    return (
      <div className="space-y-2">
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-[10px]">
          {active ? "Suggested value accepted" : "A safer normalized value is available"}
        </div>
        <button type="button" className={actionClass} onClick={() => setActive(true)}>
          {action}
        </button>
        <LiveStatus>{active ? "Suggestion applied" : status}</LiveStatus>
      </div>
    );
  }

  if (variant === 4) {
    const progress = active ? 76 : 32;
    return (
      <div className="space-y-2">
        <div
          role="progressbar"
          aria-label="Task progress"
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
        <div className="flex items-center justify-between gap-2">
          <LiveStatus>{active ? "76% · stage advanced" : "32% · ready"}</LiveStatus>
          <button type="button" className={actionClass} onClick={() => setActive(true)}>
            {action}
          </button>
        </div>
      </div>
    );
  }

  if (variant === 5) {
    return (
      <div className="grid grid-cols-[1fr_auto] items-center gap-3">
        <div>
          <div className="text-xs font-medium">Review required</div>
          <LiveStatus>{active ? "Decision confirmed" : status}</LiveStatus>
        </div>
        <button
          type="button"
          aria-pressed={active}
          className={actionClass}
          onClick={() => setActive(!active)}
        >
          {active ? "Confirmed ✓" : action}
        </button>
      </div>
    );
  }

  if (variant === 6) {
    return (
      <div className="space-y-2">
        <div className="flex items-end justify-between">
          <span className="text-[10px] text-muted-foreground">Available capacity</span>
          <strong className="font-mono text-sm">{active ? "42%" : "68%"}</strong>
        </div>
        <div className="h-2 rounded-full bg-surface-muted">
          <div className={cn("h-full rounded-full bg-primary", active ? "w-[42%]" : "w-[68%]")} />
        </div>
        <button type="button" className={actionClass} onClick={() => setActive(true)}>
          {action}
        </button>
        <LiveStatus>{active ? "Capacity updated" : status}</LiveStatus>
      </div>
    );
  }

  if (variant === 7) {
    return (
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-medium">Preference</div>
          <LiveStatus>{active ? "Enabled" : "Disabled"}</LiveStatus>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={active}
          aria-label={action}
          onClick={() => setActive(!active)}
          className={cn(
            "focus-ring flex h-11 w-16 items-center rounded-full p-1 transition-colors motion-reduce:transition-none",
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
    const items = active
      ? ["Priority", "Primary", "Optional"]
      : ["Primary", "Optional", "Priority"];
    return (
      <div className="space-y-2">
        <ol className="grid grid-cols-3 gap-1" aria-label="Ordered items">
          {items.map((item, index) => (
            <li key={item} className="rounded-lg border border-border p-2 text-center text-[10px]">
              <span className="block font-mono text-muted-foreground">{index + 1}</span>
              {item}
            </li>
          ))}
        </ol>
        <button type="button" className={actionClass} onClick={() => setActive(true)}>
          {action}
        </button>
        <LiveStatus>{active ? "Order optimized" : status}</LiveStatus>
      </div>
    );
  }

  const step = active ? 3 : value;
  return (
    <div className="space-y-2">
      <ol className="flex gap-1" aria-label="Workflow progress">
        {[1, 2, 3].map((item) => (
          <li
            key={item}
            aria-current={step === item ? "step" : undefined}
            className={cn(
              "grid size-8 place-items-center rounded-full border font-mono text-[10px]",
              item <= step ? "border-primary bg-primary text-primary-foreground" : "border-border",
            )}
          >
            {item}
          </li>
        ))}
      </ol>
      <div className="flex items-center justify-between gap-2">
        <LiveStatus>{active ? "Workflow complete" : `Step ${step} of 3`}</LiveStatus>
        <button
          type="button"
          className={actionClass}
          onClick={() => (step < 2 ? setValue(step + 1) : setActive(true))}
        >
          {step < 2 ? "Next" : action}
        </button>
      </div>
    </div>
  );
}
