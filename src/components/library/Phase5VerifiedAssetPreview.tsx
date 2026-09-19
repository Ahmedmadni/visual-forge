import { Fragment, useId, useState } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { PHASE_5_BLUEPRINT_BY_PREVIEW } from "@/data/verified-assets-phase5";
import { cn } from "@/lib/utils";

const actionClass =
  "focus-ring min-h-11 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors motion-reduce:transition-none";

export function Phase5VerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const blueprint = PHASE_5_BLUEPRINT_BY_PREVIEW[asset.preview];
  const id = useId();
  const [active, setActive] = useState(false);
  const [choice, setChoice] = useState(0);
  const [progress, setProgress] = useState(42);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState(["Evidence", "Owner", "Deadline"]);

  if (!blueprint) return null;

  return (
    <div
      data-verified-preview={asset.preview}
      className="grid h-full w-full place-items-center overflow-auto p-3 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
      style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
    >
      <div className="w-full max-w-[440px]" dir="auto">
        <Frame family={blueprint.layoutFamily} title={blueprint.name}>
          <Scenario
            action={blueprint.action}
            active={active}
            activeText={blueprint.active}
            choice={choice}
            id={id}
            idleText={blueprint.idle}
            items={items}
            name={blueprint.name}
            progress={progress}
            query={query}
            setActive={setActive}
            setChoice={setChoice}
            setItems={setItems}
            setProgress={setProgress}
            setQuery={setQuery}
            variant={blueprint.variant}
          />
        </Frame>
      </div>
    </div>
  );
}

function Frame({
  family,
  title,
  children,
}: {
  family: number;
  title: string;
  children: React.ReactNode;
}) {
  if (family === 0)
    return (
      <section className="overflow-hidden rounded-2xl border border-border bg-surface">
        <header className="flex items-center justify-between border-b border-border bg-emerald-50 p-2 text-[9px] text-emerald-950 dark:bg-emerald-950 dark:text-emerald-100">
          <strong>Property portfolio · محفظة العقارات</strong>
          <span>Map + evidence</span>
        </header>
        <div className="grid sm:grid-cols-[1fr_7.5rem]">
          <main className="p-3">{children}</main>
          <aside
            aria-label="Property context"
            className="grid grid-cols-3 gap-1 border-s border-border p-2 sm:grid-cols-1"
          >
            {["Location", "Terms", "Condition"].map((item) => (
              <span key={item} className="rounded-lg bg-surface-muted p-2 text-[8px]">
                {item}
              </span>
            ))}
          </aside>
        </div>
      </section>
    );
  if (family === 1)
    return (
      <section className="rounded-2xl bg-slate-950 p-2 text-white">
        <header className="mb-2 flex items-center justify-between rounded-xl bg-orange-500 p-2 text-[9px] text-slate-950">
          <strong>Service pass · أمر الخدمة</strong>
          <span>Live kitchen</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[6rem_1fr_5rem]">
          <aside className="rounded-xl border border-slate-800 p-2 text-[8px] text-slate-300">
            Queue
            <br />
            Tables
            <br />
            Stations
          </aside>
          <main className="rounded-xl bg-white p-3 text-slate-950">{children}</main>
          <aside className="rounded-xl border border-slate-800 p-2 text-[8px] text-amber-300">
            Allergy
            <br />
            Capacity
            <br />
            Timing
          </aside>
        </div>
      </section>
    );
  if (family === 2)
    return (
      <section className="grid gap-2 rounded-2xl border border-violet-200 bg-violet-50 p-2 text-violet-950 dark:border-violet-900 dark:bg-violet-950 dark:text-violet-50 sm:grid-cols-[8rem_1fr]">
        <aside className="rounded-xl bg-white/70 p-2 text-[8px] dark:bg-black/20">
          <strong>Impact fund · صندوق الأثر</strong>
          <div className="mt-2 space-y-1">
            <div>People</div>
            <div>Purpose</div>
            <div>Evidence</div>
            <div>Stewardship</div>
          </div>
        </aside>
        <main className="rounded-xl border border-violet-200 bg-white p-3 text-slate-950 dark:border-violet-800 dark:bg-slate-950 dark:text-white">
          {children}
        </main>
      </section>
    );
  if (family === 3)
    return (
      <section className="overflow-hidden rounded-2xl border border-blue-200 bg-surface">
        <header className="grid grid-cols-[auto_1fr_auto] items-center gap-2 border-b border-blue-200 p-2 text-[9px]">
          <span className="grid size-6 place-items-center rounded-full bg-blue-600 text-white">
            i
          </span>
          <strong className="truncate">Claim evidence room · ملف المطالبة</strong>
          <span className="rounded-full bg-blue-50 px-2 py-1 text-blue-700">Protected</span>
        </header>
        <div className="grid sm:grid-cols-[1fr_9rem]">
          <main className="p-3">{children}</main>
          <aside className="border-s border-blue-100 bg-blue-50/60 p-2 text-[8px] text-blue-950">
            Coverage
            <br />
            Incident
            <br />
            Payments
            <br />
            Recovery
          </aside>
        </div>
      </section>
    );
  if (family === 4)
    return (
      <section className="rounded-2xl border border-border bg-stone-100 p-2 text-stone-950 dark:bg-stone-900 dark:text-stone-50">
        <div className="mb-2 grid grid-cols-5 gap-1" aria-label="Production line">
          {["Input", "Cell 1", "Cell 2", "QC", "Release"].map((item, index) => (
            <span
              key={item}
              className={cn(
                "rounded-md p-1.5 text-center text-[8px]",
                index === 3 ? "bg-amber-400 text-stone-950" : "bg-white dark:bg-stone-800",
              )}
            >
              {item}
            </span>
          ))}
        </div>
        <main className="rounded-xl bg-white p-3 text-stone-950 dark:bg-stone-950 dark:text-white">
          {children}
        </main>
      </section>
    );
  if (family === 5)
    return (
      <section className="grid gap-2 sm:grid-cols-[6.5rem_1fr]">
        <nav
          aria-label="Sourcing stages"
          className="rounded-2xl border border-border bg-surface p-2 text-[8px]"
        >
          <strong>Source · توريد</strong>
          {["Need", "Market", "Bids", "Award"].map((item, index) => (
            <div
              key={item}
              className={cn(
                "mt-1 rounded-lg p-2",
                index === 2 ? "bg-primary text-primary-foreground" : "bg-surface-muted",
              )}
            >
              {index + 1}. {item}
            </div>
          ))}
        </nav>
        <main className="rounded-2xl border border-border bg-surface p-3">{children}</main>
      </section>
    );
  if (family === 6)
    return (
      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 font-mono text-slate-100">
        <header className="flex items-center justify-between border-b border-slate-800 p-2 text-[8px] text-cyan-300">
          <strong>identity://control-plane</strong>
          <span>هوية آمنة</span>
        </header>
        <div className="grid sm:grid-cols-[1fr_7rem]">
          <main className="p-3 font-sans">{children}</main>
          <aside className="border-s border-slate-800 p-2 text-[8px] text-slate-400">
            principal
            <br />
            entitlement
            <br />
            policy
            <br />
            audit
          </aside>
        </div>
      </section>
    );
  if (family === 7)
    return (
      <section className="mx-auto max-w-[300px] rounded-[2rem] border-4 border-foreground bg-surface p-2 shadow-xl">
        <header className="mb-2 flex items-center justify-between rounded-[1.25rem] bg-gradient-to-r from-fuchsia-500 to-orange-400 p-2 text-[8px] text-white">
          <strong>Community space</strong>
          <span>المجتمع</span>
        </header>
        <main className="min-h-[220px] rounded-[1.25rem] bg-surface-muted p-3">{children}</main>
        <nav aria-label="Community navigation" className="mt-2 flex justify-around text-[8px]">
          <span>Feed</span>
          <span>Groups</span>
          <span>Me</span>
        </nav>
      </section>
    );
  if (family === 8)
    return (
      <section className="overflow-hidden rounded-2xl border border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-50">
        <header className="flex items-end justify-between gap-2 border-b border-rose-200 p-3 dark:border-rose-900">
          <div>
            <span className="text-[8px] uppercase tracking-[.2em]">Creator studio</span>
            <h3 className="text-xs font-black">{title}</h3>
          </div>
          <span className="text-lg">✦</span>
        </header>
        <main className="p-3">{children}</main>
      </section>
    );
  return (
    <section className="rounded-2xl border border-border bg-surface p-2">
      <header className="mb-2 grid grid-cols-[1fr_auto] gap-2 rounded-xl bg-surface-muted p-2 text-[8px]">
        <strong>Reporting workpaper · ورقة المراجعة</strong>
        <span className="font-mono">FY26 / Q3</span>
      </header>
      <div className="grid gap-2 sm:grid-cols-[1fr_6rem]">
        <main className="rounded-xl border border-border p-3">{children}</main>
        <aside className="space-y-1 text-[8px]">
          {["Source ✓", "Owner ✓", "Review ○"].map((item) => (
            <div key={item} className="rounded-lg bg-surface-muted p-2">
              {item}
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}

type ScenarioProps = {
  action: string;
  active: boolean;
  activeText: string;
  choice: number;
  id: string;
  idleText: string;
  items: string[];
  name: string;
  progress: number;
  query: string;
  variant: number;
  setActive: (value: boolean) => void;
  setChoice: (value: number) => void;
  setItems: (value: string[]) => void;
  setProgress: (value: number) => void;
  setQuery: (value: string) => void;
};

function Status({
  active,
  activeText,
  idleText,
}: Pick<ScenarioProps, "active" | "activeText" | "idleText">) {
  return (
    <output aria-live="polite" className="block text-[9px] text-muted-foreground">
      {active ? activeText : idleText}
    </output>
  );
}

function Scenario(props: ScenarioProps) {
  const {
    action,
    active,
    activeText,
    choice,
    id,
    idleText,
    items,
    name,
    progress,
    query,
    variant,
    setActive,
    setChoice,
    setItems,
    setProgress,
    setQuery,
  } = props;
  if (variant === 0)
    return (
      <div className="space-y-2">
        <label htmlFor={`${id}-search`} className="text-[9px] font-medium">
          {name}
        </label>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <input
            id={`${id}-search`}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="focus-ring min-h-11 rounded-lg border border-border bg-background px-3 text-xs"
            placeholder="Search constraints"
          />
          <button type="button" className={actionClass} onClick={() => setActive(true)}>
            {action}
          </button>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {["Scope", "Rules", "Results"].map((item) => (
            <span key={item} className="rounded-lg border border-border p-2 text-center text-[8px]">
              {item}
            </span>
          ))}
        </div>
        <Status {...props} />
      </div>
    );
  if (variant === 1)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <div role="radiogroup" aria-label="Comparison priority" className="grid grid-cols-3 gap-1">
          {["Cost", "Quality", "Time"].map((item, index) => (
            <button
              key={item}
              type="button"
              role="radio"
              aria-checked={choice === index}
              onClick={() => setChoice(index)}
              className={cn(
                "focus-ring min-h-11 rounded-lg border p-2 text-[9px]",
                choice === index && "border-primary bg-primary/10",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <button type="button" className={actionClass} onClick={() => setActive(true)}>
          {action}
        </button>
        <Status {...props} />
      </div>
    );
  if (variant === 2)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <ol className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-1">
          {items.map((item, index) => (
            <Fragment key={item}>
              <time className="rounded bg-surface-muted p-2 text-[8px]">{9 + index}:00</time>
              <li className="rounded border border-border p-2 text-[9px]">{item}</li>
            </Fragment>
          ))}
        </ol>
        <button
          type="button"
          className={actionClass}
          onClick={() => {
            setItems([...items].reverse());
            setActive(true);
          }}
        >
          {action}
        </button>
        <Status {...props} />
      </div>
    );
  if (variant === 3)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <fieldset className="grid grid-cols-2 gap-1">
          <legend className="sr-only">Evidence checklist</legend>
          {items.map((item, index) => (
            <label
              key={item}
              className="flex min-h-11 items-center gap-2 rounded-lg border border-border p-2 text-[9px]"
            >
              <input type="checkbox" defaultChecked={index === 0} />
              {item}
            </label>
          ))}
        </fieldset>
        <button type="button" className={actionClass} onClick={() => setActive(true)}>
          {action}
        </button>
        <Status {...props} />
      </div>
    );
  if (variant === 4)
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold">{name}</h3>
          <strong className="font-mono text-xs">{progress}%</strong>
        </div>
        <input
          aria-label="Readiness"
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={(event) => setProgress(Number(event.target.value))}
          className="min-h-11 w-full accent-primary"
        />
        <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
          <div
            className="h-full bg-primary transition-[width] motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
        <button
          type="button"
          className={actionClass}
          onClick={() => {
            setProgress(Math.min(100, progress + 18));
            setActive(true);
          }}
        >
          {action}
        </button>
        <Status {...props} />
      </div>
    );
  if (variant === 5)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <div className="grid grid-cols-3 gap-1" aria-label="Decision lanes">
          {["Queued", "Review", "Ready"].map((item, index) => (
            <button
              key={item}
              type="button"
              aria-pressed={choice === index}
              onClick={() => setChoice(index)}
              className={cn(
                "focus-ring min-h-11 rounded-lg border p-2 text-[8px]",
                choice === index && "bg-primary text-primary-foreground",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <button type="button" className={actionClass} onClick={() => setActive(true)}>
          {action}
        </button>
        <Status {...props} />
      </div>
    );
  if (variant === 6)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <div className="overflow-hidden rounded-lg border border-border text-[8px]">
          <div className="grid grid-cols-3 bg-surface-muted p-2 font-semibold">
            <span>Record</span>
            <span>Evidence</span>
            <span>Owner</span>
          </div>
          {items.map((item, index) => (
            <div key={item} className="grid grid-cols-3 border-t border-border p-2">
              <span>{item}</span>
              <span>{active || index === 0 ? "Linked" : "Missing"}</span>
              <span>{index % 2 ? "Team" : "Lead"}</span>
            </div>
          ))}
        </div>
        <button type="button" className={actionClass} onClick={() => setActive(true)}>
          {action}
        </button>
        <Status {...props} />
      </div>
    );
  if (variant === 7)
    return (
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xs font-semibold">{name}</h3>
          <button
            type="button"
            role="switch"
            aria-checked={active}
            aria-label={action}
            onClick={() => setActive(!active)}
            className={cn(
              "focus-ring min-h-11 min-w-20 rounded-full px-3 text-[9px] text-white",
              active ? "bg-emerald-600" : "bg-slate-500",
            )}
          >
            {active ? "Active" : "Review"}
          </button>
        </div>
        <dl className="grid grid-cols-2 gap-1 text-[8px]">
          <div className="rounded-lg bg-surface-muted p-2">
            <dt>Before</dt>
            <dd>{idleText}</dd>
          </div>
          <div className="rounded-lg bg-surface-muted p-2">
            <dt>After</dt>
            <dd>{activeText}</dd>
          </div>
        </dl>
        <Status {...props} />
      </div>
    );
  if (variant === 8)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{name}</h3>
        <ol className="flex items-center gap-1" aria-label="Resolution path">
          {["Intake", "Assess", "Decide", "Notify"].map((item, index) => (
            <Fragment key={item}>
              <li
                aria-current={active && index === 3 ? "step" : undefined}
                className={cn(
                  "rounded-lg border p-2 text-[8px]",
                  active && index < 4 && "border-primary bg-primary/10",
                )}
              >
                {item}
              </li>
              {index < 3 && <span aria-hidden="true">→</span>}
            </Fragment>
          ))}
        </ol>
        <button type="button" className={actionClass} onClick={() => setActive(true)}>
          {action}
        </button>
        <Status {...props} />
      </div>
    );
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold">{name}</h3>
      <div
        role="tablist"
        aria-label="Workspace views"
        className="grid grid-cols-3 rounded-lg bg-surface-muted p-1"
      >
        {["Summary", "Exceptions", "Audit"].map((item, index) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={choice === index}
            onClick={() => setChoice(index)}
            className={cn(
              "focus-ring min-h-11 rounded-md px-2 text-[8px]",
              choice === index && "bg-surface shadow-sm",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="rounded-lg border border-border p-2 text-[9px]">
        {choice === 0
          ? idleText
          : choice === 1
            ? "2 exceptions require an owner."
            : "Every change retains its source reference."}
      </div>
      <button type="button" className={actionClass} onClick={() => setActive(true)}>
        {action}
      </button>
      <Status {...props} />
    </div>
  );
}
