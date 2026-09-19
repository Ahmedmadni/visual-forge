import { useId, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { PHASE_7_BLUEPRINT_BY_PREVIEW, type Phase7Blueprint } from "@/data/verified-assets-phase7";
import { cn } from "@/lib/utils";

const actionClass =
  "focus-ring min-h-11 rounded-lg bg-primary px-3 py-2 text-[10px] font-semibold text-primary-foreground motion-reduce:transition-none";
const choiceClass = "focus-ring min-h-11 rounded-lg border border-border px-2 py-2 text-[9px]";

export function Phase7VerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const item = PHASE_7_BLUEPRINT_BY_PREVIEW[asset.preview];
  const inputId = useId();
  const [active, setActive] = useState(false);
  const [selection, setSelection] = useState(0);
  const [amount, setAmount] = useState(42);
  const [note, setNote] = useState("");
  const [rows, setRows] = useState(["Evidence received", "Owner assigned", "Review pending"]);
  if (!item) return null;
  const state = {
    item,
    inputId,
    active,
    selection,
    amount,
    note,
    rows,
    setActive,
    setSelection,
    setAmount,
    setNote,
    setRows,
  };
  return (
    <div
      data-verified-preview={asset.preview}
      className="grid h-full w-full place-items-center overflow-auto p-3 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
      style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
    >
      <div className="w-full max-w-[460px]" dir="auto">
        <Frame family={item.layoutFamily}>
          <Scenario {...state} />
        </Frame>
      </div>
    </div>
  );
}

function Frame({ family, children }: { family: number; children: React.ReactNode }) {
  if (family === 0)
    return (
      <section className="overflow-hidden rounded-2xl border border-blue-300 bg-blue-950 text-white">
        <header className="flex justify-between bg-blue-900 p-2 text-[8px]">
          <strong>PORT CONTROL · عمليات الميناء</strong>
          <span>VHF 12 · TIDE +1.8</span>
        </header>
        <div className="grid gap-2 p-2 sm:grid-cols-[6rem_1fr]">
          <aside className="rounded-xl border border-blue-700 bg-[linear-gradient(135deg,#1e3a8a_25%,transparent_25%)_0_0/16px_16px] p-2 text-[8px]">
            BERTH 04
            <br />
            YARD C<br />
            GATE EAST
          </aside>
          <main className="rounded-xl bg-white p-3 text-slate-950">{children}</main>
        </div>
      </section>
    );
  if (family === 1)
    return (
      <section className="rounded-2xl border-2 border-amber-500 bg-zinc-950 p-2 text-amber-50">
        <header className="mb-2 grid grid-cols-3 gap-1 text-center text-[8px]">
          <strong>SHIFT B</strong>
          <span>ORE 4,280 t</span>
          <span>SAFE 06:42</span>
        </header>
        <main className="rounded-xl border border-amber-700 bg-zinc-900 p-3">{children}</main>
        <footer className="mt-2 flex justify-between text-[8px] text-amber-300">
          <span>FACE N7</span>
          <span>HAUL 3</span>
          <span>PLANT READY</span>
        </footer>
      </section>
    );
  if (family === 2)
    return (
      <section className="rounded-2xl border border-violet-300 bg-violet-50 p-2 text-slate-950 dark:bg-violet-950 dark:text-white">
        <header className="mb-2 flex justify-between rounded-lg bg-violet-700 p-2 text-[8px] text-white">
          <strong>NETWORK NOC · مركز الشبكة</strong>
          <span>99.982% UP</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[1fr_5rem]">
          <main className="rounded-xl bg-white p-3 dark:bg-slate-950">{children}</main>
          <aside className="grid grid-cols-3 gap-1 sm:grid-cols-1">
            {["CORE", "EDGE", "ACCESS"].map((x, i) => (
              <span
                key={x}
                className={cn(
                  "rounded-lg border p-2 text-center text-[8px]",
                  i === 1 ? "border-amber-500" : "border-emerald-500",
                )}
              >
                {x}
              </span>
            ))}
          </aside>
        </div>
      </section>
    );
  if (family === 3)
    return (
      <section className="rounded-2xl border border-indigo-200 bg-white p-2 text-slate-950">
        <header className="mb-2 flex items-center gap-2 border-b border-indigo-100 p-2 text-[8px]">
          <strong className="rounded bg-indigo-700 px-2 py-1 text-white">ACADEMIC OFFICE</strong>
          <span>2026/27</span>
          <span className="ms-auto">ملف الطالب</span>
        </header>
        <main className="bg-[linear-gradient(#e0e7ff_1px,transparent_1px)] bg-[size:100%_18px] p-3">
          {children}
        </main>
      </section>
    );
  if (family === 4)
    return (
      <section className="grid gap-2 rounded-2xl bg-stone-950 p-2 text-stone-50 sm:grid-cols-[5rem_1fr]">
        <aside className="rounded-xl border border-stone-700 p-2 text-[8px]">
          <strong>GALLERY 02</strong>
          <div className="mt-4 size-10 border border-amber-300 p-1">
            OBJECT
            <br />
            A-188
          </div>
        </aside>
        <main className="rounded-xl bg-stone-50 p-3 text-stone-950">{children}</main>
      </section>
    );
  if (family === 5)
    return (
      <section className="overflow-hidden rounded-2xl border border-emerald-700 bg-emerald-950 text-white">
        <header className="grid grid-cols-[1fr_auto_1fr] items-center bg-black p-2 text-center text-[8px]">
          <span>HOME 18</span>
          <strong className="rounded bg-red-600 px-2 py-1">Q3 · 04:18</strong>
          <span>AWAY 17</span>
        </header>
        <main className="p-3">{children}</main>
      </section>
    );
  if (family === 6)
    return (
      <section className="rounded-2xl border border-teal-200 bg-teal-50 p-2 text-teal-950">
        <header className="mb-2 flex justify-between rounded-xl bg-white p-2 text-[8px]">
          <strong>ANIMAL CARE · رعاية الحيوان</strong>
          <span>PATIENT A-72</span>
        </header>
        <main className="rounded-xl border border-teal-200 bg-white p-3">{children}</main>
        <footer className="mt-2 text-[8px]">Observe · Treat · Reassess · Document</footer>
      </section>
    );
  if (family === 7)
    return (
      <section className="rounded-2xl border border-orange-300 bg-orange-50 p-2 text-slate-950">
        <header className="mb-2 flex justify-between rounded-lg bg-orange-500 p-2 text-[8px] font-semibold">
          <span>WORK ORDER #1842</span>
          <span>14:10–14:40</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[1fr_5rem]">
          <main className="rounded-xl bg-white p-3">{children}</main>
          <aside className="rounded-xl border border-dashed border-orange-400 p-2 text-[8px]">
            VAN 12
            <br />
            TECH AM
            <br />
            PARTS 8/9
          </aside>
        </div>
      </section>
    );
  if (family === 8)
    return (
      <section className="rounded-2xl border border-green-300 bg-green-950 p-2 text-green-50">
        <header className="mb-2 flex justify-between p-2 text-[8px]">
          <strong>◌ CIRCULAR FLOW · التدفق الدائري</strong>
          <span>DIVERSION 74%</span>
        </header>
        <main className="rounded-[1.25rem_0.4rem_1.25rem_0.4rem] bg-white p-3 text-slate-950">
          {children}
        </main>
      </section>
    );
  return (
    <section className="rounded-2xl border-2 border-orange-600 bg-slate-950 p-2 text-white">
      <header className="mb-2 flex items-center justify-between bg-orange-600 p-2 text-[8px]">
        <strong>RESILIENCE COORDINATION</strong>
        <span>OP 06 · 18:20</span>
      </header>
      <div className="grid gap-2 sm:grid-cols-[1fr_6rem]">
        <main className="rounded-xl bg-slate-900 p-3">{children}</main>
        <aside className="rounded-xl border border-slate-700 p-2 text-[8px]">
          PEOPLE 84
          <br />
          SITES 12
          <br />
          TASKS 27
        </aside>
      </div>
    </section>
  );
}

type ScenarioProps = {
  item: Phase7Blueprint;
  inputId: string;
  active: boolean;
  selection: number;
  amount: number;
  note: string;
  rows: string[];
  setActive: Dispatch<SetStateAction<boolean>>;
  setSelection: Dispatch<SetStateAction<number>>;
  setAmount: Dispatch<SetStateAction<number>>;
  setNote: Dispatch<SetStateAction<string>>;
  setRows: Dispatch<SetStateAction<string[]>>;
};

function Status({ item, active }: Pick<ScenarioProps, "item" | "active">) {
  return (
    <output aria-live="polite" className="block rounded-lg bg-surface-muted p-2 text-[9px]">
      {active ? item.active : item.idle}
    </output>
  );
}

function Scenario(props: ScenarioProps) {
  const {
    item,
    inputId,
    active,
    selection,
    amount,
    note,
    rows,
    setActive,
    setSelection,
    setAmount,
    setNote,
    setRows,
  } = props;
  if (item.variant === 0)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        {["Constraints", "Resources", "Authorization"].map((x, i) => (
          <button
            key={x}
            type="button"
            aria-pressed={selection >= i}
            onClick={() => setSelection(i)}
            className={cn(choiceClass, "me-1", selection >= i && "border-primary bg-primary/10")}
          >
            {i + 1}. {x}
          </button>
        ))}
        <button className={actionClass} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 1)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="grid grid-cols-4 gap-1">
          {Array.from({ length: 8 }, (_, i) => (
            <button
              key={i}
              aria-label={`Capacity cell ${i + 1}`}
              aria-pressed={selection === i}
              onClick={() => setSelection(i)}
              className={cn(
                "focus-ring min-h-11 rounded border text-[8px]",
                i === selection
                  ? "bg-primary text-primary-foreground"
                  : i % 3 === 0
                    ? "bg-amber-100 text-slate-950"
                    : "bg-surface-muted",
              )}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <button className={actionClass} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 2)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="relative grid grid-cols-3 gap-3 rounded-xl border border-dashed border-border p-3">
          {["Source", "Decision", "Outcome"].map((x, i) => (
            <button
              key={x}
              aria-pressed={selection === i}
              onClick={() => setSelection(i)}
              className={cn(choiceClass, selection === i && "border-primary bg-primary/10")}
            >
              {x}
              <span className="block text-[7px]">node {i + 1}</span>
            </button>
          ))}
        </div>
        <button className={actionClass} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 3)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <ul className="divide-y rounded-xl border border-border">
          {rows.map((x, i) => (
            <li key={x} className="flex min-h-11 items-center justify-between px-2 text-[9px]">
              <span>{x}</span>
              <button
                aria-label={`Select ${x}`}
                onClick={() => setSelection(i)}
                className={cn(
                  "focus-ring min-h-9 rounded px-2",
                  selection === i ? "bg-primary text-primary-foreground" : "bg-surface-muted",
                )}
              >
                {selection === i ? "Selected" : "Review"}
              </button>
            </li>
          ))}
        </ul>
        <button className={actionClass} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 4)
    return (
      <form
        className="space-y-2"
        onSubmit={(e) => {
          e.preventDefault();
          setActive(true);
        }}
      >
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div role="tablist" aria-label="Evidence view" className="grid grid-cols-3 gap-1">
          {["Record", "Evidence", "Decision"].map((x, i) => (
            <button
              key={x}
              type="button"
              role="tab"
              aria-selected={selection === i}
              onClick={() => setSelection(i)}
              className={cn(choiceClass, selection === i && "bg-primary text-primary-foreground")}
            >
              {x}
            </button>
          ))}
        </div>
        <label htmlFor={inputId} className="sr-only">
          Review note
        </label>
        <input
          id={inputId}
          required
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add review evidence"
          className="focus-ring min-h-11 w-full rounded-lg border border-border bg-background px-3 text-[9px]"
        />
        <button type="submit" className={actionClass}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </form>
    );
  if (item.variant === 5)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="grid grid-cols-2 gap-2">
          {["Primary", "Counterpart"].map((x, i) => (
            <section key={x} className="rounded-xl border border-border p-2 text-center">
              <span className="text-[8px]">{x}</span>
              <strong className="block text-lg">{i === 0 ? amount : 100 - amount}</strong>
              <button
                aria-label={`Add to ${x}`}
                onClick={() =>
                  setAmount((n) => (i === 0 ? Math.min(100, n + 1) : Math.max(0, n - 1)))
                }
                className={choiceClass}
              >
                +1
              </button>
            </section>
          ))}
        </div>
        <button className={actionClass} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 6)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <fieldset>
          <legend className="sr-only">Priority level</legend>
          <div className="grid grid-cols-3 gap-1">
            {["Routine", "Prompt", "Immediate"].map((x, i) => (
              <label
                key={x}
                className={cn(
                  choiceClass,
                  "grid cursor-pointer place-items-center",
                  selection === i && "border-primary bg-primary/10",
                )}
              >
                <input
                  className="sr-only"
                  type="radio"
                  name={inputId}
                  checked={selection === i}
                  onChange={() => setSelection(i)}
                />
                {x}
              </label>
            ))}
          </div>
        </fieldset>
        <button className={actionClass} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 7)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <ol className="space-y-1">
          {rows.map((x, i) => (
            <li key={x}>
              <button
                onClick={() => setSelection(i)}
                className={cn(
                  "focus-ring flex min-h-11 w-full items-center gap-2 rounded-lg border px-2 text-[9px]",
                  i <= selection && "border-emerald-500 bg-emerald-50 text-slate-950",
                )}
              >
                <span className="grid size-5 place-items-center rounded-full border">
                  {i <= selection ? "✓" : i + 1}
                </span>
                {x}
              </button>
            </li>
          ))}
        </ol>
        <button className={actionClass} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 8)
    return (
      <div className="space-y-2">
        <div className="flex justify-between">
          <h3 className="text-xs font-semibold">{item.name}</h3>
          <strong>{amount}%</strong>
        </div>
        <input
          aria-label="Operational proportion"
          type="range"
          min="0"
          max="100"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="min-h-11 w-full accent-primary"
        />
        <div className="grid grid-cols-3 gap-1 text-center text-[8px]">
          {["Input", "Recovered", "Residue"].map((x, i) => (
            <span key={x} className="rounded-lg bg-surface-muted p-2">
              {x}
              <strong className="block">{i === 1 ? amount : i === 2 ? 100 - amount : 100}</strong>
            </span>
          ))}
        </div>
        <button className={actionClass} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold">{item.name}</h3>
      <ol className="border-s-2 border-orange-500 ps-3">
        {rows.map((x, i) => (
          <li key={`${x}-${i}`} className="mb-1 text-[9px]">
            <time className="me-2 font-mono">
              {18 + i}:0{i}
            </time>
            {x}
          </li>
        ))}
      </ol>
      <button
        className={actionClass}
        onClick={() => {
          setRows([item.active, ...rows]);
          setActive(true);
        }}
      >
        {item.action}
      </button>
      <Status item={item} active={active} />
    </div>
  );
}
