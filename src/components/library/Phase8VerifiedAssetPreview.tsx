import { useId, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { PHASE_8_BLUEPRINT_BY_PREVIEW, type Phase8Blueprint } from "@/data/verified-assets-phase8";
import { cn } from "@/lib/utils";

const primary =
  "focus-ring min-h-11 rounded-lg bg-primary px-3 py-2 text-[10px] font-semibold text-primary-foreground motion-reduce:transition-none";
const control = "focus-ring min-h-11 rounded-lg border border-border px-2 py-2 text-[9px]";

export function Phase8VerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const item = PHASE_8_BLUEPRINT_BY_PREVIEW[asset.preview];
  const id = useId();
  const [active, setActive] = useState(false);
  const [selection, setSelection] = useState(0);
  const [amount, setAmount] = useState(58);
  const [note, setNote] = useState("");
  const [events, setEvents] = useState(["Source verified", "Control checked", "Owner pending"]);
  if (!item) return null;
  const props = {
    item,
    id,
    active,
    selection,
    amount,
    note,
    events,
    setActive,
    setSelection,
    setAmount,
    setNote,
    setEvents,
  };
  return (
    <div
      data-verified-preview={asset.preview}
      className="grid h-full w-full place-items-center overflow-auto p-3 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
      style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
    >
      <div className="w-full max-w-[460px]" dir="auto">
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
      <section className="rounded-2xl border border-blue-200 bg-slate-50 p-2 text-slate-950">
        <header className="mb-2 flex justify-between border-b-2 border-blue-700 p-2 font-mono text-[8px]">
          <strong>TREASURY LEDGER · الخزينة</strong>
          <span>VALUE DATE 19 SEP</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[5rem_1fr]">
          <aside className="rounded-xl bg-blue-950 p-2 text-[8px] text-white">
            CASH
            <br />
            DEBT
            <br />
            FX
            <br />
            RISK
          </aside>
          <main className="rounded-xl bg-white p-3 shadow-sm">{children}</main>
        </div>
      </section>
    );
  if (family === 1)
    return (
      <section className="rounded-2xl border border-fuchsia-200 bg-fuchsia-50 p-2 text-slate-950">
        <header className="mb-2 flex items-center justify-between rounded-xl bg-white p-2 text-[8px]">
          <strong>PHARMACY · الصيدلية</strong>
          <span>RX 8841</span>
        </header>
        <main className="rounded-xl border-s-4 border-fuchsia-600 bg-white p-3">{children}</main>
        <footer className="mt-2 flex justify-between text-[8px]">
          <span>Clinical ✓</span>
          <span>Product ○</span>
          <span>Accuracy ○</span>
        </footer>
      </section>
    );
  if (family === 2)
    return (
      <section className="rounded-2xl border border-cyan-600 bg-slate-950 p-2 text-cyan-50">
        <header className="mb-2 flex justify-between font-mono text-[8px] text-cyan-300">
          <strong>WATER SCADA · تحكم المياه</strong>
          <span>FLOW 42.8 ML/d</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[1fr_5rem]">
          <main className="rounded-xl border border-cyan-900 bg-slate-900 p-3">{children}</main>
          <aside className="grid grid-cols-3 gap-1 sm:grid-cols-1">
            {["7.2 pH", "0.4 NTU", "82%"].map((x) => (
              <strong key={x} className="rounded border border-cyan-800 p-2 text-center text-[8px]">
                {x}
              </strong>
            ))}
          </aside>
        </div>
      </section>
    );
  if (family === 3)
    return (
      <section className="overflow-hidden rounded-2xl border border-sky-300 bg-sky-100 text-slate-950">
        <header className="flex justify-between bg-sky-700 p-2 text-[8px] text-white">
          <strong>AQUACULTURE · الاستزراع السمكي</strong>
          <span>POND 03 · 06:40</span>
        </header>
        <div className="bg-[radial-gradient(circle_at_20%_20%,#bae6fd_2px,transparent_3px)] bg-[size:20px_20px] p-2">
          <main className="rounded-xl bg-white/95 p-3">{children}</main>
        </div>
      </section>
    );
  if (family === 4)
    return (
      <section className="grid gap-2 rounded-2xl border border-lime-800 bg-lime-950 p-2 text-lime-50 sm:grid-cols-[6rem_1fr]">
        <aside className="rounded-xl bg-[linear-gradient(135deg,#365314_25%,#3f6212_25%,#3f6212_50%,#365314_50%,#365314_75%,#3f6212_75%)] bg-[size:18px_18px] p-2 text-[8px]">
          <strong>FOREST UNIT 7</strong>
          <div className="mt-4">
            RIDGE ▲<br />
            CREEK ≋<br />
            ROAD ━
          </div>
        </aside>
        <main className="rounded-xl bg-white p-3 text-slate-950">{children}</main>
      </section>
    );
  if (family === 5)
    return (
      <section className="rounded-2xl border border-indigo-200 bg-white p-2 text-slate-950">
        <header className="mb-2 grid grid-cols-4 gap-px overflow-hidden rounded-lg bg-indigo-200 text-center text-[8px]">
          {["LOT W42", "ETCH E2", "Q 18m", "YIELD 96.2"].map((x) => (
            <span key={x} className="bg-indigo-50 p-2">
              {x}
            </span>
          ))}
        </header>
        <main className="rounded-xl border border-indigo-100 bg-[linear-gradient(#eef2ff_1px,transparent_1px),linear-gradient(90deg,#eef2ff_1px,transparent_1px)] bg-[size:12px_12px] p-3">
          {children}
        </main>
      </section>
    );
  if (family === 6)
    return (
      <section className="rounded-2xl border-2 border-orange-500 bg-white p-2 text-slate-950">
        <header className="mb-2 flex justify-between bg-orange-100 p-2 font-mono text-[8px]">
          <strong>PROCESS UNIT P-204</strong>
          <span>LIVE · مستقر</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[1fr_5rem]">
          <main className="rounded-xl border border-orange-200 p-3">{children}</main>
          <aside className="rounded-xl bg-slate-950 p-2 text-[8px] text-orange-300">
            T 82°C
            <br />P 4.1b
            <br />F 18m³
          </aside>
        </div>
      </section>
    );
  if (family === 7)
    return (
      <section className="rounded-2xl border border-rose-200 bg-rose-50 p-2 text-slate-950">
        <header className="mb-2 flex justify-between rounded-lg bg-rose-900 p-2 text-[8px] text-white">
          <strong>HOTEL OPERATIONS · تشغيل الفندق</strong>
          <span>OCC 87%</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[4rem_1fr]">
          <aside className="grid grid-cols-2 gap-1">
            {[401, 402, 403, 404, 405, 406].map((x) => (
              <span key={x} className="grid min-h-8 place-items-center rounded bg-white text-[7px]">
                {x}
              </span>
            ))}
          </aside>
          <main className="rounded-xl bg-white p-3">{children}</main>
        </div>
      </section>
    );
  if (family === 8)
    return (
      <section className="overflow-hidden rounded-2xl border border-red-300 bg-amber-50 text-slate-950">
        <header className="flex justify-between bg-red-600 p-2 text-[8px] text-white">
          <strong>POSTAL HUB · مركز البريد</strong>
          <span>LANE 08</span>
        </header>
        <div className="border-b-4 border-dashed border-red-300 p-2">
          <main className="rounded-xl bg-white p-3">{children}</main>
        </div>
      </section>
    );
  return (
    <section className="rounded-2xl border border-violet-500 bg-black p-2 text-violet-50">
      <header className="mb-2 flex justify-between font-mono text-[8px]">
        <strong>MISSION OPS // SAT-18</strong>
        <span>AOS 04:12</span>
      </header>
      <div className="relative overflow-hidden rounded-xl border border-violet-900 bg-[radial-gradient(circle_at_70%_20%,#c4b5fd_1px,transparent_2px)] bg-[size:24px_24px] p-3">
        <span className="absolute end-3 top-3 size-8 rounded-full border border-violet-400" />
        <main className="relative rounded-xl bg-slate-950/90 p-3">{children}</main>
      </div>
    </section>
  );
}

type Props = {
  item: Phase8Blueprint;
  id: string;
  active: boolean;
  selection: number;
  amount: number;
  note: string;
  events: string[];
  setActive: Dispatch<SetStateAction<boolean>>;
  setSelection: Dispatch<SetStateAction<number>>;
  setAmount: Dispatch<SetStateAction<number>>;
  setNote: Dispatch<SetStateAction<string>>;
  setEvents: Dispatch<SetStateAction<string[]>>;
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

function Scenario(props: Props) {
  const {
    item,
    id,
    active,
    selection,
    amount,
    note,
    events,
    setActive,
    setSelection,
    setAmount,
    setNote,
    setEvents,
  } = props;
  if (item.variant === 0)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="grid grid-cols-3 gap-1">
          {[38, 54, 72].map((x, i) => (
            <button
              key={x}
              aria-pressed={selection === i}
              onClick={() => setSelection(i)}
              className={cn(
                control,
                "flex flex-col justify-end",
                selection === i && "border-primary bg-primary/10",
              )}
            >
              <span className="w-full bg-primary/20" style={{ height: `${x / 3}px` }} />
              <strong>{x}</strong>
              <span>{["Now", "Later", "Range"][i]}</span>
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
        <div className="flex gap-1 overflow-x-auto">
          {["Received", "Checked", "Prepared", "Released"].map((x, i) => (
            <button
              key={x}
              aria-current={selection === i ? "step" : undefined}
              onClick={() => setSelection(i)}
              className={cn(
                control,
                "min-w-20",
                i <= selection && "bg-primary text-primary-foreground",
              )}
            >
              {i + 1}
              <span className="block">{x}</span>
            </button>
          ))}
        </div>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 2)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <dl className="rounded-xl border border-border text-[9px]">
          {events.map((x, i) => (
            <div
              key={x}
              className="grid grid-cols-[1fr_auto] border-b border-border p-2 last:border-0"
            >
              <dt>{x}</dt>
              <dd>{i === selection ? "OPEN" : "OK"}</dd>
            </div>
          ))}
        </dl>
        <button
          className={primary}
          onClick={() => {
            setEvents([...events, "Verified event"]);
            setActive(true);
          }}
        >
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 3)
    return (
      <div className="space-y-2">
        <div className="flex justify-between">
          <h3 className="text-xs font-semibold">{item.name}</h3>
          <strong>{amount}</strong>
        </div>
        <input
          aria-label="Operating threshold"
          type="range"
          min="0"
          max="100"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="min-h-11 w-full accent-primary"
        />
        <div className="flex justify-between text-[8px]">
          <span>Minimum 25</span>
          <span>Target 60</span>
          <span>Limit 90</span>
        </div>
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
        <div className="grid grid-cols-2 gap-2">
          {["Current plan", "Alternative"].map((x, i) => (
            <button
              key={x}
              aria-pressed={selection === i}
              onClick={() => setSelection(i)}
              className={cn(
                control,
                "text-start",
                selection === i && "border-primary bg-primary/10",
              )}
            >
              <strong>{x}</strong>
              <span className="mt-2 block">{i === 0 ? item.idle : item.active}</span>
            </button>
          ))}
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
        <div className="grid grid-cols-[5rem_1fr] items-center gap-3">
          <button
            aria-label="Advance completion"
            onClick={() => setAmount((n) => Math.min(100, n + 10))}
            className="focus-ring grid size-20 place-items-center rounded-full border-8 border-primary/30 text-lg font-bold"
          >
            {amount}%
          </button>
          <ul className="text-[8px]">
            <li>Evidence {amount > 30 ? "✓" : "○"}</li>
            <li>Review {amount > 60 ? "✓" : "○"}</li>
            <li>Release {amount === 100 ? "✓" : "○"}</li>
          </ul>
        </div>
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
        <fieldset className="grid grid-cols-2 gap-1">
          <legend className="sr-only">Required controls</legend>
          {["Identity", "Boundary", "Condition", "Handover"].map((x, i) => (
            <label
              key={x}
              className={cn(
                control,
                "flex items-center gap-2",
                i <= selection && "border-emerald-500 bg-emerald-50 text-slate-950",
              )}
            >
              <input type="checkbox" checked={i <= selection} onChange={() => setSelection(i)} />
              {x}
            </label>
          ))}
        </fieldset>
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
        <ol className="relative border-s-2 border-primary/30 ps-3">
          {events.map((x, i) => (
            <li key={x} className="mb-2 text-[9px]">
              <button
                onClick={() => setSelection(i)}
                className={cn(
                  "focus-ring min-h-9 rounded px-2 text-start",
                  selection === i && "bg-primary text-primary-foreground",
                )}
              >
                <time className="me-2 font-mono">{9 + i}:00</time>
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
  if (item.variant === 8)
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold">{item.name}</h3>
          <button
            role="switch"
            aria-checked={active}
            onClick={() => setActive(!active)}
            className={cn(control, active && "bg-amber-500 text-slate-950")}
          >
            {active ? "Exceptions" : "All"}
          </button>
        </div>
        <label htmlFor={id} className="sr-only">
          Exception note
        </label>
        <textarea
          id={id}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Record exception evidence"
          className="focus-ring min-h-20 w-full rounded-lg border border-border bg-background p-2 text-[9px]"
        />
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
      <div className="grid grid-cols-3 gap-1">
        {["Operator", "Reviewer", "Authority"].map((x, i) => (
          <button
            key={x}
            type="button"
            aria-pressed={selection >= i}
            onClick={() => setSelection(i)}
            className={cn(control, selection >= i && "border-violet-500 bg-violet-950 text-white")}
          >
            {selection >= i ? "✓" : "○"}
            <span className="block">{x}</span>
          </button>
        ))}
      </div>
      <label htmlFor={id} className="sr-only">
        Approval note
      </label>
      <input
        id={id}
        required
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Add approval note"
        className="focus-ring min-h-11 w-full rounded-lg border border-border bg-background px-3 text-[9px]"
      />
      <button type="submit" className={primary}>
        {item.action}
      </button>
      <Status item={item} active={active} />
    </form>
  );
}
