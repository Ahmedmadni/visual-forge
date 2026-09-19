import { useId, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { PHASE_9_BLUEPRINT_BY_PREVIEW, type Phase9Blueprint } from "@/data/verified-assets-phase9";
import { cn } from "@/lib/utils";

const primary =
  "focus-ring min-h-11 rounded-lg bg-primary px-3 py-2 text-[10px] font-semibold text-primary-foreground motion-reduce:transition-none";
const control =
  "focus-ring min-h-11 rounded-lg border border-border bg-background px-2 py-2 text-[9px]";

export function Phase9VerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const item = PHASE_9_BLUEPRINT_BY_PREVIEW[asset.preview];
  const id = useId();
  const [active, setActive] = useState(false);
  const [selection, setSelection] = useState(0);
  const [amount, setAmount] = useState(42);
  const [note, setNote] = useState("");
  const [checks, setChecks] = useState([true, false, false, false]);
  if (!item) return null;
  const props = {
    item,
    id,
    active,
    selection,
    amount,
    note,
    checks,
    setActive,
    setSelection,
    setAmount,
    setNote,
    setChecks,
  };
  return (
    <div
      data-verified-preview={asset.preview}
      className="grid h-full w-full place-items-center overflow-auto p-3 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
      style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
    >
      <div className="w-full max-w-[470px]" dir="auto">
        <Frame family={item.layoutFamily}>
          <Scenario {...props} />
        </Frame>
      </div>
    </div>
  );
}

function Frame({ family, children }: { family: number; children: React.ReactNode }) {
  if (family === 0)
    return (
      <section className="overflow-hidden rounded-2xl border border-amber-500 bg-slate-950 text-amber-100">
        <header className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-amber-500/50 p-2 font-mono text-[8px]">
          <strong>RAIL CTRL · تحكم القطارات</strong>
          <span className="h-px bg-amber-500/40" />
          <time>14:32:08</time>
        </header>
        <div className="grid gap-2 p-2 sm:grid-cols-[5rem_1fr]">
          <nav className="grid content-start gap-1 text-[8px]">
            {["LINE A", "LINE C", "DEPOT", "EVENTS"].map((x, i) => (
              <span
                key={x}
                className={cn("rounded p-2", i === 1 ? "bg-amber-400 text-black" : "bg-slate-900")}
              >
                {x}
              </span>
            ))}
          </nav>
          <main className="rounded-xl bg-slate-900 p-3">{children}</main>
        </div>
      </section>
    );
  if (family === 1)
    return (
      <section className="rounded-2xl border border-sky-200 bg-[#f7fbff] p-2 text-slate-950">
        <header className="mb-2 flex items-end justify-between border-b-4 border-double border-sky-900 p-2">
          <div>
            <span className="text-[7px] uppercase tracking-[.25em]">Lending record</span>
            <strong className="block text-[10px]">MORTGAGE FILE · الرهن</strong>
          </div>
          <span className="rounded-full border border-sky-900 px-2 py-1 text-[7px]">
            CASE M-281
          </span>
        </header>
        <main className="relative rounded border border-sky-200 bg-white p-3 before:absolute before:inset-y-0 before:start-5 before:border-s before:border-red-200">
          {children}
        </main>
      </section>
    );
  if (family === 2)
    return (
      <section className="rounded-2xl border border-emerald-300 bg-emerald-950 p-2 text-emerald-50">
        <header className="mb-2 grid grid-cols-3 gap-1 text-center text-[7px]">
          <span className="rounded bg-emerald-900 p-2">PROTOCOL 08</span>
          <span className="rounded bg-emerald-900 p-2">SITE 114</span>
          <span className="rounded bg-emerald-400 p-2 text-emerald-950">GCP LIVE</span>
        </header>
        <main className="rounded-xl border border-emerald-700 bg-slate-950 p-3">{children}</main>
      </section>
    );
  if (family === 3)
    return (
      <section className="rounded-2xl border-2 border-red-600 bg-amber-50 p-2 text-slate-950">
        <header className="mb-2 flex items-center gap-2 bg-red-600 p-2 text-[8px] text-white">
          <span className="grid size-7 place-items-center rounded-full bg-white font-bold text-red-600">
            CCP
          </span>
          <strong>FOOD SAFETY LINE 3</strong>
          <span className="ms-auto">SHIFT B</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[1fr_4rem]">
          <main className="rounded-xl bg-white p-3">{children}</main>
          <aside className="grid grid-cols-3 gap-1 sm:grid-cols-1">
            {["72°C", "4°C", "6.8pH"].map((x) => (
              <span
                key={x}
                className="grid min-h-9 place-items-center rounded bg-amber-200 text-[7px] font-bold"
              >
                {x}
              </span>
            ))}
          </aside>
        </div>
      </section>
    );
  if (family === 4)
    return (
      <section className="rounded-2xl border border-violet-300 bg-white p-2 text-slate-950">
        <header className="mb-2 flex justify-between border-b border-dashed border-violet-400 p-2 text-[8px]">
          <strong>OFFICIAL ELECTION WORKSPACE</strong>
          <span>الدائرة 04</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[3.5rem_1fr]">
          <aside className="space-y-1">
            {[1, 2, 3, 4].map((x) => (
              <span
                key={x}
                className="grid size-8 place-items-center rounded-full border-2 border-violet-500 text-[8px]"
              >
                {x}
              </span>
            ))}
          </aside>
          <main className="rounded-xl bg-violet-50 p-3">{children}</main>
        </div>
      </section>
    );
  if (family === 5)
    return (
      <section className="overflow-hidden rounded-2xl border border-rose-950 bg-stone-100 text-slate-950">
        <header className="flex justify-between bg-rose-950 p-2 text-[8px] text-white">
          <strong>COURT DOCKET · سجل المحكمة</strong>
          <span>ROOM 6 · OPEN</span>
        </header>
        <div className="grid bg-[linear-gradient(#e7e5e4_1px,transparent_1px)] bg-[size:100%_18px] p-2 sm:grid-cols-[4rem_1fr]">
          <aside className="border-e border-rose-300 p-2 font-serif text-[8px]">
            FILE
            <br />
            ORDER
            <br />
            EXHIBIT
            <br />
            SEAL
          </aside>
          <main className="bg-white/95 p-3 shadow-sm">{children}</main>
        </div>
      </section>
    );
  if (family === 6)
    return (
      <section className="rounded-[1.5rem] border border-cyan-200 bg-gradient-to-br from-cyan-50 via-yellow-50 to-pink-50 p-2 text-slate-950">
        <header className="mb-2 flex items-center justify-between p-2 text-[8px]">
          <strong className="rounded-full bg-cyan-600 px-3 py-2 text-white">
            CHILDCARE · رعاية الطفل
          </strong>
          <span>ROOM SUNBEAM ☀</span>
        </header>
        <main className="rounded-[1.25rem] border-2 border-dashed border-cyan-300 bg-white/90 p-3">
          {children}
        </main>
      </section>
    );
  if (family === 7)
    return (
      <section className="rounded-2xl border border-teal-200 bg-teal-50 p-2 text-slate-950">
        <header className="mb-2 flex justify-between rounded-xl bg-teal-800 p-2 text-[8px] text-white">
          <strong>COMMUNITY CARE · الرعاية المجتمعية</strong>
          <span>PERSON FIRST</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[1fr_4.5rem]">
          <main className="rounded-xl bg-white p-3 shadow-sm">{children}</main>
          <aside className="rounded-xl border border-teal-200 bg-white p-2 text-[7px]">
            CHOICE ✓<br />
            <br />
            SAFETY ✓<br />
            <br />
            VOICE ✓
          </aside>
        </div>
      </section>
    );
  if (family === 8)
    return (
      <section className="rounded-2xl border border-lime-500 bg-slate-950 p-2 text-lime-50">
        <header className="mb-2 flex justify-between p-2 font-mono text-[8px]">
          <strong>RENEWABLE OPS // الشبكة</strong>
          <span>48.2 MW ↗</span>
        </header>
        <div className="relative overflow-hidden rounded-xl border border-lime-800 bg-[radial-gradient(circle_at_85%_10%,#a3e635_0,#a3e635_2px,transparent_3px)] bg-[size:20px_20px] p-3">
          <main className="rounded-xl bg-slate-950/90 p-3">{children}</main>
        </div>
      </section>
    );
  return (
    <section className="rounded-2xl border border-orange-400 bg-zinc-900 p-2 text-orange-50">
      <header className="mb-2 grid grid-cols-4 gap-px bg-orange-500 text-center text-[7px] text-black">
        {["DOCK 12", "AISLE F", "WAVE 31", "CUT 16:00"].map((x) => (
          <span key={x} className="bg-orange-200 p-2">
            {x}
          </span>
        ))}
      </header>
      <div className="grid gap-2 sm:grid-cols-[4rem_1fr]">
        <aside className="bg-[repeating-linear-gradient(90deg,#fb923c_0,#fb923c_2px,transparent_2px,transparent_5px)] opacity-60" />
        <main className="rounded-xl bg-zinc-950 p-3">{children}</main>
      </div>
    </section>
  );
}

type Props = {
  item: Phase9Blueprint;
  id: string;
  active: boolean;
  selection: number;
  amount: number;
  note: string;
  checks: boolean[];
  setActive: Dispatch<SetStateAction<boolean>>;
  setSelection: Dispatch<SetStateAction<number>>;
  setAmount: Dispatch<SetStateAction<number>>;
  setNote: Dispatch<SetStateAction<string>>;
  setChecks: Dispatch<SetStateAction<boolean[]>>;
};
function Status({ item, active }: Pick<Props, "item" | "active">) {
  return (
    <output
      aria-live="polite"
      className="block rounded-lg bg-surface-muted p-2 text-[9px] text-foreground"
    >
      {active ? item.active : item.idle}
    </output>
  );
}

function Scenario(p: Props) {
  const {
    item,
    id,
    active,
    selection,
    amount,
    note,
    checks,
    setActive,
    setSelection,
    setAmount,
    setNote,
    setChecks,
  } = p;
  if (item.variant === 0)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div role="radiogroup" aria-label="Operating path" className="grid grid-cols-3 gap-1">
          {["Primary", "Relief", "Hold"].map((x, i) => (
            <button
              role="radio"
              aria-checked={selection === i}
              key={x}
              onClick={() => setSelection(i)}
              className={cn(control, selection === i && "border-primary bg-primary/10")}
            >
              <span className="block font-mono">0{i + 1}</span>
              {x}
            </button>
          ))}
        </div>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 1)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <fieldset className="space-y-1">
          <legend className="sr-only">Evidence review</legend>
          {["Source", "Authority", "Timing", "Receipt"].map((x, i) => (
            <label key={x} className={cn(control, "flex items-center justify-between")}>
              <span>{x}</span>
              <input
                type="checkbox"
                checked={checks[i]}
                onChange={() => setChecks((v) => v.map((c, n) => (n === i ? !c : c)))}
              />
            </label>
          ))}
        </fieldset>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 2)
    return (
      <div className="space-y-2">
        <div className="flex justify-between">
          <h3 className="text-xs font-semibold">{item.name}</h3>
          <strong>{amount}%</strong>
        </div>
        <div className="grid grid-cols-4 gap-1">
          {[25, 50, 75, 100].map((x) => (
            <button
              aria-label={`Set completion ${x}%`}
              key={x}
              onClick={() => setAmount(x)}
              className={cn(control, amount >= x && "bg-primary text-primary-foreground")}
            >
              {x}
            </button>
          ))}
        </div>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 3)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <ol className="grid grid-cols-4 gap-1">
          {["Receive", "Verify", "Control", "Release"].map((x, i) => (
            <li key={x}>
              <button
                aria-current={selection === i ? "step" : undefined}
                onClick={() => setSelection(i)}
                className={cn(control, "w-full", selection === i && "border-primary bg-primary/10")}
              >
                <span className="block text-base">{i + 1}</span>
                {x}
              </button>
            </li>
          ))}
        </ol>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 4)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="grid grid-cols-[1fr_4rem] gap-2">
          <div className="grid grid-cols-2 gap-1">
            {["A1", "A2", "B1", "B2"].map((x, i) => (
              <button
                aria-pressed={selection === i}
                key={x}
                onClick={() => setSelection(i)}
                className={cn(control, selection === i && "ring-2 ring-primary")}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="grid place-items-center rounded-full border-4 border-primary/30 text-xs font-bold">
            {selection + 1}/4
          </div>
        </div>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 5)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="flex min-h-11 overflow-hidden rounded-lg border border-border">
          {["OPEN", "REVIEW", "ORDER"].map((x, i) => (
            <button
              key={x}
              aria-pressed={selection === i}
              onClick={() => setSelection(i)}
              className={cn(
                "focus-ring flex-1 text-[8px]",
                selection === i && "bg-primary text-primary-foreground",
              )}
            >
              {x}
            </button>
          ))}
        </div>
        <label htmlFor={id} className="sr-only">
          Decision note
        </label>
        <input
          id={id}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Record decision evidence"
          className={control + " w-full"}
        />
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 6)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="grid grid-cols-2 gap-1">
          {["Morning", "Midday", "Afternoon", "Handover"].map((x, i) => (
            <button
              key={x}
              aria-pressed={checks[i]}
              onClick={() => setChecks((v) => v.map((c, n) => (n === i ? !c : c)))}
              className={cn(
                control,
                "text-start",
                checks[i] && "border-emerald-500 bg-emerald-50 text-slate-950",
              )}
            >
              <time className="me-2 font-mono">{8 + i * 3}:00</time>
              {x}
            </button>
          ))}
        </div>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 7)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <input
          aria-label="Priority threshold"
          type="range"
          min="0"
          max="100"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="min-h-11 w-full accent-primary"
        />
        <div className="flex justify-between text-[8px]">
          <span>Routine</span>
          <strong>{amount}</strong>
          <span>Immediate</span>
        </div>
        <button className={primary} onClick={() => setActive(true)}>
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
          <button
            role="switch"
            aria-checked={active}
            onClick={() => setActive(!active)}
            className={cn(control, active && "bg-lime-400 text-black")}
          >
            {active ? "Live" : "Plan"}
          </button>
        </div>
        <div className="flex h-20 items-end gap-1" aria-label="Interval profile">
          {[34, 58, 42, 76, 64, 88].map((x, i) => (
            <button
              aria-label={`Interval ${i + 1}: ${x}`}
              key={i}
              onClick={() => setSelection(i)}
              className={cn(
                "focus-ring min-h-11 flex-1 bg-primary/30",
                selection === i && "bg-primary",
              )}
              style={{ height: `${x}%` }}
            />
          ))}
        </div>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  return (
    <form
      className="space-y-2"
      onSubmit={(e) => {
        e.preventDefault();
        setActive(true);
      }}
    >
      <h3 className="text-xs font-semibold">{item.name}</h3>
      <label htmlFor={id} className="text-[8px]">
        Scan or enter reference
      </label>
      <input
        id={id}
        required
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Reference ID"
        className={control + " w-full"}
      />
      <div className="flex items-center justify-between rounded-lg border border-border p-1">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setAmount((n) => Math.max(0, n - 1))}
          className={control}
        >
          −
        </button>
        <strong>{amount}</strong>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setAmount((n) => n + 1)}
          className={control}
        >
          +
        </button>
      </div>
      <button type="submit" className={primary}>
        {item.action}
      </button>
      <Status item={item} active={active} />
    </form>
  );
}
