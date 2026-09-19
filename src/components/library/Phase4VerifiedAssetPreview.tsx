import { Fragment, useId, useState } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { PHASE_4_BLUEPRINT_BY_PREVIEW } from "@/data/verified-assets-phase4";
import { cn } from "@/lib/utils";

const buttonClass =
  "focus-ring min-h-11 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors motion-reduce:transition-none";

export function Phase4VerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const blueprint = PHASE_4_BLUEPRINT_BY_PREVIEW[asset.preview];
  const id = useId();
  const [active, setActive] = useState(false);
  const [choice, setChoice] = useState("A");
  const [amount, setAmount] = useState(50);
  const [step, setStep] = useState(0);
  const [text, setText] = useState("");
  const [rows, setRows] = useState(["Primary", "Secondary", "Fallback"]);

  if (!blueprint) return null;

  const scenario = (
    <Scenario
      action={blueprint.action}
      active={active}
      activeText={blueprint.active}
      amount={amount}
      choice={choice}
      id={id}
      idleText={blueprint.idle}
      name={blueprint.name}
      rows={rows}
      setActive={setActive}
      setAmount={setAmount}
      setChoice={setChoice}
      setRows={setRows}
      setStep={setStep}
      setText={setText}
      step={step}
      text={text}
      variant={blueprint.variant}
    />
  );

  return (
    <div
      data-verified-preview={asset.preview}
      className="grid h-full w-full place-items-center overflow-auto p-3 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
      style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
    >
      <div className="w-full max-w-[420px]">
        <Frame family={blueprint.layoutFamily}>{scenario}</Frame>
      </div>
    </div>
  );
}

function Frame({ family, children }: { family: number; children: React.ReactNode }) {
  if (family === 0) {
    return (
      <div className="grid gap-2 sm:grid-cols-[7rem_1fr]">
        <aside className="rounded-xl border border-border bg-surface-muted p-2 text-[9px]">
          <strong>Seller desk</strong>
          <div className="mt-2 space-y-1 text-muted-foreground">
            <div>Readiness</div>
            <div>Catalog</div>
            <div>Operations</div>
          </div>
        </aside>
        <main className="rounded-xl border border-border bg-surface p-3">{children}</main>
      </div>
    );
  }
  if (family === 1) {
    return (
      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-1">
          {["Pipeline", "Coverage", "Timing"].map((item) => (
            <div key={item} className="rounded-lg border border-border p-2 text-center text-[9px]">
              {item}
            </div>
          ))}
        </div>
        <div className="grid gap-2 sm:grid-cols-[1.4fr_.8fr]">
          <main className="rounded-xl border border-border bg-surface p-3">{children}</main>
          <aside className="rounded-xl bg-foreground p-3 text-[9px] text-background">
            CRM context
          </aside>
        </div>
      </div>
    );
  }
  if (family === 2) {
    return (
      <div className="grid gap-2 sm:grid-cols-[1fr_8rem]">
        <main className="rounded-xl border border-border bg-surface p-3">{children}</main>
        <aside className="space-y-1.5">
          {["Milestone", "Owner", "Risk"].map((item) => (
            <div key={item} className="rounded-lg border border-border p-2 text-[9px]">
              {item}
            </div>
          ))}
        </aside>
      </div>
    );
  }
  if (family === 3) {
    return (
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <header className="flex items-center justify-between border-b border-border p-2 text-[9px]">
          <strong>Communication studio</strong>
          <span className="text-muted-foreground">Preview-safe</span>
        </header>
        <div className="grid sm:grid-cols-[8rem_1fr]">
          <aside className="border-e border-border bg-surface-muted p-2 text-[9px]">
            Audience · Content · Delivery
          </aside>
          <main className="p-3">{children}</main>
        </div>
      </div>
    );
  }
  if (family === 4) {
    return (
      <div className="grid gap-2 sm:grid-cols-[7rem_1fr]">
        <nav
          aria-label="Knowledge space"
          className="rounded-xl border border-border bg-surface-muted p-2 text-[9px]"
        >
          <strong>Library</strong>
          <div className="mt-2 space-y-1 text-muted-foreground">
            <div>Policies</div>
            <div>Guides</div>
            <div>Evidence</div>
          </div>
        </nav>
        <article className="rounded-xl border border-border bg-surface p-3">{children}</article>
      </div>
    );
  }
  if (family === 5) {
    return (
      <div className="rounded-xl border border-border bg-surface">
        <div className="grid grid-cols-4 border-b border-border text-center text-[9px]">
          {["09:00", "11:00", "14:00", "17:00"].map((time) => (
            <span key={time} className="p-1.5">
              {time}
            </span>
          ))}
        </div>
        <div className="p-3">{children}</div>
      </div>
    );
  }
  if (family === 6) {
    return (
      <div className="space-y-2">
        <div className="flex gap-1 overflow-x-auto">
          {["Plan", "Usage", "Benefits"].map((item) => (
            <span key={item} className="rounded-full border border-border px-2 py-1 text-[9px]">
              {item}
            </span>
          ))}
        </div>
        <section className="rounded-xl border border-border bg-surface p-3">{children}</section>
      </div>
    );
  }
  if (family === 7) {
    return (
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-white">
        <header className="border-b border-slate-800 px-3 py-2 font-mono text-[9px] text-emerald-300">
          admin://operations
        </header>
        <div className="grid sm:grid-cols-[1fr_7rem]">
          <main className="p-3">{children}</main>
          <aside className="border-s border-slate-800 p-2 font-mono text-[8px] text-slate-400">
            audit stream
            <br />
            policy checks
            <br />
            safe actions
          </aside>
        </div>
      </div>
    );
  }
  if (family === 8) {
    return (
      <div className="mx-auto max-w-[230px] rounded-[1.6rem] border-[5px] border-foreground bg-surface p-2 shadow-lg">
        <div className="mx-auto mb-2 h-1 w-12 rounded-full bg-border" />
        <main className="min-h-[210px] rounded-[1rem] bg-surface-muted p-2">{children}</main>
        <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-border" />
      </div>
    );
  }
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1 text-[8px] text-muted-foreground">
        <span className="rounded border border-border px-1.5 py-1">Trigger</span>
        <span>→</span>
        <span className="rounded border border-border px-1.5 py-1">Rules</span>
        <span>→</span>
        <span className="rounded border border-border px-1.5 py-1">Actions</span>
      </div>
      <section className="rounded-xl border border-violet-200 bg-violet-50/40 p-3 text-slate-950 dark:border-violet-900 dark:bg-violet-950/30 dark:text-white">
        {children}
      </section>
    </div>
  );
}

type ScenarioProps = {
  action: string;
  active: boolean;
  activeText: string;
  amount: number;
  choice: string;
  id: string;
  idleText: string;
  name: string;
  rows: string[];
  setActive: (value: boolean) => void;
  setAmount: (value: number) => void;
  setChoice: (value: string) => void;
  setRows: (value: string[]) => void;
  setStep: (value: number) => void;
  setText: (value: string) => void;
  step: number;
  text: string;
  variant: number;
};

function Status({ children }: { children: React.ReactNode }) {
  return (
    <output aria-live="polite" className="text-[9px] text-muted-foreground">
      {children}
    </output>
  );
}

function Scenario(props: ScenarioProps) {
  const {
    action,
    active,
    activeText,
    amount,
    choice,
    id,
    idleText,
    name,
    rows,
    setActive,
    setAmount,
    setChoice,
    setRows,
    setStep,
    setText,
    step,
    text,
    variant,
  } = props;

  if (variant === 0)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <ul className="grid grid-cols-2 gap-1">
          {["Identity", "Policy", "Payment", "Content"].map((entry, index) => (
            <li key={entry} className="rounded-lg border border-border p-2 text-[9px]">
              <span className="me-1 font-mono text-muted-foreground">{index + 1}</span>
              {entry}
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setActive(true)} className={buttonClass}>
          {action}
        </button>
        <Status>{active ? activeText : idleText}</Status>
      </div>
    );

  if (variant === 1)
    return (
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-xs font-semibold">{name}</h3>
            <Status>{idleText}</Status>
          </div>
          <span className="rounded-full bg-primary/10 px-2 py-1 text-[8px] text-primary">
            {active ? "Updated" : "Review"}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1">
          {["A", "B"].map((entry) => (
            <button
              key={entry}
              type="button"
              aria-pressed={choice === entry}
              onClick={() => setChoice(entry)}
              className={cn(
                "focus-ring min-h-11 rounded-lg border border-border text-[9px]",
                choice === entry && "border-primary bg-primary/10",
              )}
            >
              Option {entry}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setActive(true)} className={buttonClass}>
          {action}
        </button>
        <Status>{active ? activeText : idleText}</Status>
      </div>
    );

  if (variant === 2)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="grid grid-cols-3 bg-surface-muted p-1.5 text-[8px] font-medium">
            <span>Source</span>
            <span>Rule</span>
            <span>Target</span>
          </div>
          {rows.map((row, index) => (
            <div key={row} className="grid grid-cols-3 border-t border-border p-1.5 text-[8px]">
              <span>{row}</span>
              <span>{index % 2 ? "Normalize" : "Direct"}</span>
              <span>{index % 2 ? "Mapped" : "Ready"}</span>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setRows([...rows].reverse());
            setActive(true);
          }}
          className={buttonClass}
        >
          {action}
        </button>
        <Status>{active ? activeText : idleText}</Status>
      </div>
    );

  if (variant === 3)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <ol className="space-y-1">
          {["Queued", "In review", "Resolved"].map((entry, index) => (
            <li key={entry} className="flex items-center gap-2 text-[9px]">
              <span
                className={cn(
                  "size-2 rounded-full",
                  active && index < 2 ? "bg-emerald-500" : "bg-border",
                )}
              />
              <span>{entry}</span>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setActive(true)} className={buttonClass}>
          {action}
        </button>
        <Status>{active ? activeText : idleText}</Status>
      </div>
    );

  if (variant === 4)
    return (
      <div className="space-y-2">
        <div className="flex justify-between gap-2">
          <h3 className="text-xs font-semibold">{name}</h3>
          <strong className="text-xs">{amount}%</strong>
        </div>
        <input
          aria-label={name}
          type="range"
          min={0}
          max={100}
          value={amount}
          onChange={(event) => setAmount(Number(event.target.value))}
          className="min-h-11 w-full accent-primary"
        />
        <div className="grid grid-cols-4 gap-1">
          {[25, 50, 75, 100].map((mark) => (
            <button
              key={mark}
              type="button"
              onClick={() => setAmount(mark)}
              className="focus-ring min-h-11 rounded-md border border-border text-[8px]"
            >
              {mark}%
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setActive(true)} className={buttonClass}>
          {action}
        </button>
        <Status>{active ? activeText : idleText}</Status>
      </div>
    );

  if (variant === 5)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <div className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-1">
          {["Created", "Reviewed", "Approved", "Published"].map((entry, index) => (
            <Fragment key={entry}>
              <span
                className={cn(
                  "mt-4 size-2.5 rounded-full",
                  index <= step ? "bg-primary" : "bg-border",
                )}
              />
              <button
                type="button"
                onClick={() => setStep(index)}
                className="focus-ring min-h-11 text-start text-[9px]"
              >
                {entry}
              </button>
            </Fragment>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setStep(3);
            setActive(true);
          }}
          className={buttonClass}
        >
          {action}
        </button>
        <Status>{active ? activeText : idleText}</Status>
      </div>
    );

  if (variant === 6)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <div
          role="tablist"
          aria-label={name}
          className="grid grid-cols-3 rounded-lg bg-surface-muted p-1"
        >
          {["Summary", "Details", "Evidence"].map((tab, index) => (
            <button
              key={tab}
              role="tab"
              aria-selected={step === index}
              onClick={() => setStep(index)}
              className={cn(
                "focus-ring min-h-11 rounded-md px-1 text-[8px]",
                step === index && "bg-surface shadow-sm",
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-border p-2 text-[9px]">
          {step === 0
            ? idleText
            : step === 1
              ? activeText
              : "Evidence linked to the current record."}
        </div>
        <button type="button" onClick={() => setActive(true)} className={buttonClass}>
          {action}
        </button>
        <output aria-live="polite" className="sr-only">
          {active ? activeText : idleText}
        </output>
      </div>
    );

  if (variant === 7)
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold">{name}</h3>
          <button
            type="button"
            role="switch"
            aria-checked={active}
            onClick={() => setActive(!active)}
            className={cn(
              "focus-ring min-h-11 min-w-20 rounded-full px-2 text-[8px] text-white",
              active ? "bg-emerald-600" : "bg-slate-500",
            )}
          >
            {active ? "Enabled" : "Disabled"}
          </button>
        </div>
        <div className="grid grid-cols-2 gap-1">
          {["Scope", "Owner", "Policy", "Audit"].map((entry) => (
            <div key={entry} className="rounded-lg border border-border p-2 text-[8px]">
              {entry}
            </div>
          ))}
        </div>
        <button type="button" onClick={() => setActive(true)} className={buttonClass}>
          {action}
        </button>
        <Status>{active ? activeText : idleText}</Status>
      </div>
    );

  if (variant === 8)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <label htmlFor={id} className="text-[9px] font-medium">
          Context
        </label>
        <textarea
          id={id}
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="focus-ring min-h-20 w-full rounded-lg border border-border bg-background p-2 text-[9px]"
          placeholder={idleText}
        />
        <div className="flex flex-wrap gap-1">
          {["Save", "Review", "Share"].map((entry) => (
            <span key={entry} className="rounded-full bg-surface-muted px-2 py-1 text-[8px]">
              {entry}
            </span>
          ))}
        </div>
        <button type="button" onClick={() => setActive(true)} className={buttonClass}>
          {action}
        </button>
        <Status>{active ? activeText : idleText}</Status>
      </div>
    );

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold">{name}</h3>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1 text-[8px]">
        <div className="rounded-lg border border-border p-2">Input</div>
        <span>→</span>
        <div
          className={cn(
            "rounded-lg border p-2",
            active ? "border-emerald-300 bg-emerald-50 text-slate-950" : "border-border",
          )}
        >
          {active ? "Validated" : "Pending"}
        </div>
      </div>
      <button type="button" onClick={() => setActive(true)} className={buttonClass}>
        {action}
      </button>
      <Status>{active ? activeText : idleText}</Status>
    </div>
  );
}
