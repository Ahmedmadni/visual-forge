import { Fragment, useId, useState } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { PHASE_6_BLUEPRINT_BY_PREVIEW } from "@/data/verified-assets-phase6";
import { cn } from "@/lib/utils";

const primary =
  "focus-ring min-h-11 rounded-lg bg-primary px-3 py-2 text-[10px] font-semibold text-primary-foreground motion-reduce:transition-none";

export function Phase6VerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const item = PHASE_6_BLUEPRINT_BY_PREVIEW[asset.preview];
  const id = useId();
  const [active, setActive] = useState(false);
  const [selection, setSelection] = useState(0);
  const [amount, setAmount] = useState(60);
  const [note, setNote] = useState("");
  const [rows, setRows] = useState(["Primary", "Evidence", "Review"]);
  if (!item) return null;
  return (
    <div
      data-verified-preview={asset.preview}
      className="grid h-full w-full place-items-center overflow-auto p-3 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
      style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
    >
      <div className="w-full max-w-[450px]" dir="auto">
        <Frame family={item.layoutFamily}>
          <Scenario
            item={item}
            id={id}
            active={active}
            selection={selection}
            amount={amount}
            note={note}
            rows={rows}
            setActive={setActive}
            setSelection={setSelection}
            setAmount={setAmount}
            setNote={setNote}
            setRows={setRows}
          />
        </Frame>
      </div>
    </div>
  );
}

function Frame({ family, children }: { family: number; children: React.ReactNode }) {
  if (family === 0)
    return (
      <section className="rounded-2xl border border-sky-200 bg-sky-50 p-2 text-sky-950 dark:bg-sky-950 dark:text-sky-50">
        <header className="mb-2 flex items-center justify-between rounded-xl bg-white p-2 text-[8px] dark:bg-slate-950">
          <strong>PUBLIC SERVICE · خدمة عامة</strong>
          <span>Case CIV-204</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[1fr_7rem]">
          <main className="rounded-xl bg-white p-3 text-slate-950 dark:bg-slate-950 dark:text-white">
            {children}
          </main>
          <aside className="rounded-xl border border-sky-200 p-2 text-[8px]">
            Resident
            <br />
            Agency
            <br />
            Decision
            <br />
            Appeal
          </aside>
        </div>
      </section>
    );
  if (family === 1)
    return (
      <section className="overflow-hidden rounded-2xl border border-lime-800 bg-lime-950 text-lime-50">
        <header className="grid grid-cols-4 border-b border-lime-800 text-center text-[8px]">
          {["22°C", "NW 8", "48% soil", "6 mm"].map((x) => (
            <span key={x} className="p-2">
              {x}
            </span>
          ))}
        </header>
        <div className="grid sm:grid-cols-[6rem_1fr]">
          <aside className="bg-[linear-gradient(90deg,#365314_50%,#3f6212_50%)] bg-[length:16px_16px] p-2 text-[8px]">
            FIELD 07
            <br />
            المزرعة
          </aside>
          <main className="bg-white p-3 text-slate-950">{children}</main>
        </div>
      </section>
    );
  if (family === 2)
    return (
      <section className="rounded-2xl border border-cyan-700 bg-slate-950 p-2 text-cyan-50">
        <header className="mb-2 flex items-center justify-between font-mono text-[8px] text-cyan-300">
          <strong>GRID CONTROL</strong>
          <span>LIVE · مستقر</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[1fr_6rem]">
          <main className="rounded-xl border border-slate-700 bg-slate-900 p-3">{children}</main>
          <aside className="grid grid-cols-3 gap-1 sm:grid-cols-1">
            {["96%", "13.8kV", "84MW"].map((x) => (
              <strong
                key={x}
                className="rounded-lg border border-slate-700 p-2 text-center text-[8px]"
              >
                {x}
              </strong>
            ))}
          </aside>
        </div>
      </section>
    );
  if (family === 3)
    return (
      <section className="rounded-2xl bg-blue-950 p-2 text-blue-50">
        <div className="mb-2 flex gap-1 overflow-hidden font-mono text-[8px] text-blue-200">
          <span>A-204</span>
          <span>•</span>
          <span>REV C</span>
          <span className="ms-auto">SITE · موقع</span>
        </div>
        <main className="rounded-xl bg-[linear-gradient(#1e3a8a_1px,transparent_1px),linear-gradient(90deg,#1e3a8a_1px,transparent_1px)] bg-[size:12px_12px] p-3">
          <div className="rounded-lg bg-white p-3 text-slate-950">{children}</div>
        </main>
      </section>
    );
  if (family === 4)
    return (
      <section className="grid gap-2 rounded-2xl border border-border bg-surface p-2 sm:grid-cols-[8rem_1fr]">
        <aside className="relative min-h-28 overflow-hidden rounded-xl bg-slate-200 p-2 text-[8px] text-slate-700">
          <span className="absolute left-6 top-8 rounded-full bg-primary p-1 text-white">V18</span>
          <span className="absolute bottom-6 right-5 rounded-full bg-amber-500 p-1">V12</span>
          <strong>Fleet map · الأسطول</strong>
        </aside>
        <main className="rounded-xl border border-border p-3">{children}</main>
      </section>
    );
  if (family === 5)
    return (
      <section className="overflow-hidden rounded-2xl border border-indigo-200 bg-white text-slate-950">
        <header className="flex items-center gap-2 bg-indigo-700 p-2 text-[8px] text-white">
          <strong>FLIGHT 880</strong>
          <span>Gate 18</span>
          <span className="ms-auto">STD 18:40</span>
        </header>
        <div className="flex items-center justify-between border-b border-indigo-100 p-2 text-[8px]">
          {["ON", "CLEAN", "LOAD", "BOARD", "OFF"].map((x, i) => (
            <Fragment key={x}>
              <span>{x}</span>
              {i < 4 && <span>—</span>}
            </Fragment>
          ))}
        </div>
        <main className="p-3">{children}</main>
      </section>
    );
  if (family === 6)
    return (
      <section className="grid gap-2 rounded-2xl border border-border bg-surface p-2 sm:grid-cols-[6rem_1fr_5rem]">
        <aside className="rounded-xl bg-red-600 p-2 text-[8px] text-white">
          <strong>NEWS DESK</strong>
          <div className="mt-2">
            Assignments
            <br />
            Live
            <br />
            Archive
          </div>
        </aside>
        <main className="rounded-xl border border-border p-3">{children}</main>
        <aside className="rounded-xl bg-surface-muted p-2 text-[8px]">
          VERIFY
          <br />
          LEGAL
          <br />
          PUBLISH
        </aside>
      </section>
    );
  if (family === 7)
    return (
      <section className="rounded-2xl border border-fuchsia-700 bg-black p-2 text-fuchsia-50 shadow-[0_0_18px_rgba(217,70,239,.22)]">
        <header className="mb-2 flex items-center justify-between rounded-lg border border-fuchsia-800 p-2 font-mono text-[8px]">
          <strong>LIVE OPS // SEASON 12</strong>
          <span>● ONLINE</span>
        </header>
        <main className="rounded-xl bg-gradient-to-br from-slate-950 to-violet-950 p-3">
          {children}
        </main>
      </section>
    );
  if (family === 8)
    return (
      <section className="overflow-hidden rounded-2xl border border-teal-200 bg-white text-slate-950">
        <header className="grid grid-cols-[1fr_auto] border-b border-teal-200 p-2 text-[8px]">
          <strong>LAB NOTEBOOK · سجل المختبر</strong>
          <span>ELN-448</span>
        </header>
        <div className="grid sm:grid-cols-[1fr_7rem]">
          <main className="p-3">{children}</main>
          <aside className="border-s border-teal-100 bg-teal-50 p-2 text-[8px]">
            Protocol v3
            <br />
            Instrument ✓<br />
            Lot QA-7
            <br />
            Witness ○
          </aside>
        </div>
      </section>
    );
  return (
    <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-2 text-emerald-950 dark:bg-emerald-950 dark:text-emerald-50">
      <header className="mb-2 flex items-center justify-between text-[8px]">
        <strong>IMPACT LEDGER · سجل الأثر</strong>
        <span>FY26</span>
      </header>
      <main className="rounded-xl bg-white p-3 text-slate-950 dark:bg-slate-950 dark:text-white">
        {children}
      </main>
      <footer className="mt-2 grid grid-cols-3 gap-1 text-center text-[8px]">
        <span>Source ✓</span>
        <span>Factor ✓</span>
        <span>Assurance ○</span>
      </footer>
    </section>
  );
}

type Props = {
  item: NonNullable<ReturnType<typeof getItem>>;
  id: string;
  active: boolean;
  selection: number;
  amount: number;
  note: string;
  rows: string[];
  setActive: (x: boolean) => void;
  setSelection: (x: number) => void;
  setAmount: (x: number) => void;
  setNote: (x: string) => void;
  setRows: (x: string[]) => void;
};
function getItem() {
  return Object.values(PHASE_6_BLUEPRINT_BY_PREVIEW)[0];
}
function Status({ item, active }: Pick<Props, "item" | "active">) {
  return (
    <output aria-live="polite" className="block text-[9px] opacity-75">
      {active ? item.active : item.idle}
    </output>
  );
}

function Scenario(props: Props) {
  const {
    item,
    id,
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
      <form
        className="space-y-2"
        onSubmit={(e) => {
          e.preventDefault();
          setActive(true);
        }}
      >
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="grid grid-cols-3 gap-1">
          {["Identity", "Scope", "Evidence"].map((x, i) => (
            <button
              key={x}
              type="button"
              onClick={() => setSelection(i)}
              className={cn(
                "focus-ring min-h-11 rounded-lg p-2 text-center text-[8px]",
                i <= selection ? "bg-primary text-primary-foreground" : "bg-surface-muted",
              )}
            >
              {x}
            </button>
          ))}
        </div>
        <label htmlFor={id} className="sr-only">
          Application note
        </label>
        <input
          id={id}
          required
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add required context"
          className="focus-ring min-h-11 w-full rounded-lg border border-border bg-background px-3 text-[10px]"
        />
        <button className={primary} type="submit">
          {item.action}
        </button>
        <Status {...props} />
      </form>
    );
  if (item.variant === 1)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        {["Rule source", "Current facts", "Result explanation"].map((x, i) => (
          <button
            key={x}
            type="button"
            aria-expanded={selection === i}
            onClick={() => setSelection(i)}
            className="focus-ring flex min-h-11 w-full items-center justify-between rounded-lg border border-border px-3 text-[9px]"
          >
            <span>{x}</span>
            <span>{selection === i ? "−" : "+"}</span>
          </button>
        ))}
        <div className="rounded-lg bg-surface-muted p-2 text-[9px]">
          {selection === 2 ? item.active : item.idle}
        </div>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status {...props} />
      </div>
    );
  if (item.variant === 2)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="grid grid-cols-3 gap-1">
          {["North", "Central", "South"].map((x, i) => (
            <button
              key={x}
              aria-pressed={selection === i}
              onClick={() => setSelection(i)}
              className={cn(
                "focus-ring min-h-11 rounded-lg border p-2 text-[8px]",
                selection === i && "border-primary bg-primary/10",
              )}
            >
              ⌖ {x}
            </button>
          ))}
        </div>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status {...props} />
      </div>
    );
  if (item.variant === 3)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <ol className="border-s-2 border-primary/30 ps-3">
          {rows.map((x, i) => (
            <li key={x} className="relative mb-2 text-[9px]">
              <span className="absolute -start-[17px] top-1 size-2 rounded-full bg-primary" />
              {i + 1}. {x}
            </li>
          ))}
        </ol>
        <button
          className={primary}
          onClick={() => {
            setRows([...rows, "Issued"]);
            setActive(true);
          }}
        >
          {item.action}
        </button>
        <Status {...props} />
      </div>
    );
  if (item.variant === 4)
    return (
      <div className="space-y-2">
        <div className="flex justify-between">
          <h3 className="text-xs font-semibold">{item.name}</h3>
          <strong className="text-xs">{amount}%</strong>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {rows.map((x, i) => (
            <button
              key={x}
              onClick={() => setSelection(i)}
              className={cn(
                "focus-ring min-h-11 rounded-lg border p-2 text-[8px]",
                selection === i && "bg-primary text-primary-foreground",
              )}
            >
              {x}
            </button>
          ))}
        </div>
        <input
          aria-label="Readiness"
          type="range"
          min="0"
          max="100"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="min-h-11 w-full accent-primary"
        />
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status {...props} />
      </div>
    );
  if (item.variant === 5)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="h-3 overflow-hidden rounded-full bg-surface-muted">
          <div
            className="h-full bg-primary transition-[width] motion-reduce:transition-none"
            style={{ width: `${amount}%` }}
          />
        </div>
        <div className="flex justify-between text-[8px]">
          <span>Allocated {amount}</span>
          <span>Available {100 - amount}</span>
        </div>
        <button
          className={primary}
          onClick={() => {
            setAmount(Math.min(100, amount + 10));
            setActive(true);
          }}
        >
          {item.action}
        </button>
        <Status {...props} />
      </div>
    );
  if (item.variant === 6)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="grid grid-cols-2 gap-2 text-[8px]">
          <article className="rounded-lg border border-border p-2">
            <strong>Current</strong>
            <p>{item.idle}</p>
          </article>
          <article className="rounded-lg border border-primary bg-primary/5 p-2">
            <strong>Proposed</strong>
            <p>{item.active}</p>
          </article>
        </div>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status {...props} />
      </div>
    );
  if (item.variant === 7)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {["08:00", "11:30", "15:00"].map((x, i) => (
            <button
              key={x}
              aria-pressed={selection === i}
              onClick={() => setSelection(i)}
              className={cn(
                "focus-ring min-h-11 min-w-20 rounded-lg border p-2 text-[8px]",
                selection === i && "border-primary bg-primary/10",
              )}
            >
              {x}
              <span className="block">{i === 1 ? "Best fit" : "Available"}</span>
            </button>
          ))}
        </div>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status {...props} />
      </div>
    );
  if (item.variant === 8)
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold">{item.name}</h3>
          <button
            role="switch"
            aria-checked={active}
            aria-label="Show urgent only"
            onClick={() => setActive(!active)}
            className={cn(
              "focus-ring min-h-11 rounded-full px-3 text-[8px] text-white",
              active ? "bg-red-600" : "bg-slate-500",
            )}
          >
            {active ? "Urgent" : "All"}
          </button>
        </div>
        <ul className="space-y-1">
          {rows.map((x, i) => (
            <li
              key={x}
              className="flex justify-between rounded-lg border border-border p-2 text-[8px]"
            >
              <span>{x}</span>
              <span>{i === 0 ? "P1" : `P${i + 2}`}</span>
            </li>
          ))}
        </ul>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status {...props} />
      </div>
    );
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold">{item.name}</h3>
      <div
        role="tablist"
        aria-label="Notice language"
        className="grid grid-cols-3 rounded-lg bg-surface-muted p-1"
      >
        {["EN", "العربية", "Accessible"].map((x, i) => (
          <button
            key={x}
            role="tab"
            aria-selected={selection === i}
            onClick={() => setSelection(i)}
            className={cn(
              "focus-ring min-h-11 rounded-md text-[8px]",
              selection === i && "bg-surface shadow",
            )}
          >
            {x}
          </button>
        ))}
      </div>
      <textarea
        aria-label="Localized content"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="focus-ring min-h-20 w-full rounded-lg border border-border bg-background p-2 text-[9px]"
      />
      <button className={primary} onClick={() => setActive(true)}>
        {item.action}
      </button>
      <Status {...props} />
    </div>
  );
}
