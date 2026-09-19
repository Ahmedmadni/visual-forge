import { useId, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import {
  PHASE_10_BLUEPRINT_BY_PREVIEW,
  type Phase10Blueprint,
} from "@/data/verified-assets-phase10";
import { cn } from "@/lib/utils";

const primary =
  "focus-ring min-h-11 rounded-lg bg-primary px-3 py-2 text-[10px] font-semibold text-primary-foreground motion-reduce:transition-none";
const control =
  "focus-ring min-h-11 rounded-lg border border-border bg-background px-2 py-2 text-[9px]";

export function Phase10VerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const item = PHASE_10_BLUEPRINT_BY_PREVIEW[asset.preview];
  const id = useId();
  const [active, setActive] = useState(false);
  const [selection, setSelection] = useState(0);
  const [amount, setAmount] = useState(63);
  const [note, setNote] = useState("");
  const [rows, setRows] = useState(["Queued", "Review", "Ready"]);
  if (!item) return null;
  return (
    <div
      data-verified-preview={asset.preview}
      className="grid h-full w-full place-items-center overflow-auto p-3 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
      style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
    >
      <div className="w-full max-w-[470px]" dir="auto">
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
      <section className="rounded-2xl border border-cyan-200 bg-white p-2 text-slate-950">
        <header className="mb-2 flex items-center justify-between rounded-xl bg-cyan-700 p-2 text-[8px] text-white">
          <strong>DENTAL CLINIC · عيادة الأسنان</strong>
          <span>CHAIR 04</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[4rem_1fr]">
          <aside className="grid grid-cols-2 gap-1">
            {["UR", "UL", "LR", "LL"].map((x) => (
              <span
                key={x}
                className="grid size-7 place-items-center rounded-full border border-cyan-400 bg-cyan-50 text-[7px]"
              >
                {x}
              </span>
            ))}
          </aside>
          <main className="rounded-xl border border-cyan-100 p-3">{children}</main>
        </div>
      </section>
    );
  if (family === 1)
    return (
      <section className="rounded-2xl border border-blue-500 bg-slate-950 p-2 text-blue-50">
        <header className="mb-2 grid grid-cols-4 gap-px bg-blue-800 text-center text-[7px]">
          {["ACCESSION", "ANALYZE", "VALIDATE", "RELEASE"].map((x) => (
            <span key={x} className="p-2">
              {x}
            </span>
          ))}
        </header>
        <main className="rounded-xl bg-white p-3 text-slate-950">{children}</main>
      </section>
    );
  if (family === 2)
    return (
      <section className="overflow-hidden rounded-2xl border border-red-300 bg-red-50 text-slate-950">
        <header className="flex justify-between bg-red-700 p-2 text-[8px] text-white">
          <strong>TRANSFUSION · نقل الدم</strong>
          <span>TRACE 2-ID</span>
        </header>
        <div className="grid gap-2 p-2 sm:grid-cols-[1fr_4rem]">
          <main className="rounded-xl bg-white p-3">{children}</main>
          <aside className="rounded-xl bg-red-100 p-2 text-center text-[8px]">
            <strong>O+</strong>
            <br />
            <br />
            A−
            <br />
            <br />
            B+
          </aside>
        </div>
      </section>
    );
  if (family === 3)
    return (
      <section className="rounded-2xl border-2 border-emerald-400 bg-emerald-950 p-2 text-white">
        <header className="mb-2 flex justify-between p-2 font-mono text-[8px]">
          <strong>AMBULANCE 41 · إسعاف</strong>
          <span>STATUS 1</span>
        </header>
        <div className="relative rounded-xl bg-emerald-900 p-3">
          <span className="absolute end-3 top-3 size-3 animate-pulse rounded-full bg-emerald-300 motion-reduce:animate-none" />
          <main>{children}</main>
        </div>
      </section>
    );
  if (family === 4)
    return (
      <section className="rounded-2xl border border-orange-500 bg-zinc-950 p-2 text-orange-50">
        <header className="mb-2 flex justify-between bg-orange-600 p-2 text-[8px] text-black">
          <strong>FIRE COMMAND · قيادة الحريق</strong>
          <span>SECTOR B</span>
        </header>
        <div className="grid gap-2 sm:grid-cols-[4rem_1fr]">
          <aside className="bg-[repeating-linear-gradient(135deg,#f97316_0,#f97316_3px,transparent_3px,transparent_7px)] opacity-60" />
          <main className="rounded-xl bg-zinc-900 p-3">{children}</main>
        </div>
      </section>
    );
  if (family === 5)
    return (
      <section className="rounded-2xl border border-violet-500 bg-black p-2 text-violet-50">
        <header className="mb-2 flex items-center gap-2 border-b border-violet-800 p-2 text-[8px]">
          <span className="size-2 animate-pulse rounded-full bg-violet-400 motion-reduce:animate-none" />
          <strong>EMERGENCY DISPATCH</strong>
          <span className="ms-auto">112 · LIVE</span>
        </header>
        <main className="rounded-xl border border-violet-900 p-3">{children}</main>
      </section>
    );
  if (family === 6)
    return (
      <section className="rounded-2xl border border-teal-300 bg-teal-50 p-2 text-slate-950">
        <header className="mb-2 grid grid-cols-[auto_1fr_auto] gap-2 p-2 text-[8px]">
          <strong>PUBLIC HEALTH · الصحة العامة</strong>
          <span className="border-b border-dashed border-teal-500" />
          <span>WEEK 38</span>
        </header>
        <main className="rounded-xl bg-white p-3 shadow-sm">{children}</main>
      </section>
    );
  if (family === 7)
    return (
      <section className="rounded-2xl border border-sky-400 bg-gradient-to-b from-sky-950 to-slate-950 p-2 text-sky-50">
        <header className="mb-2 flex justify-between p-2 font-mono text-[8px]">
          <strong>WEATHER DESK · الطقس</strong>
          <span>1008 hPa ↓</span>
        </header>
        <div className="rounded-xl bg-[linear-gradient(115deg,transparent_45%,#38bdf8_46%,transparent_48%)] p-3">
          <main className="rounded-xl bg-slate-950/90 p-3">{children}</main>
        </div>
      </section>
    );
  if (family === 8)
    return (
      <section className="rounded-2xl border border-lime-700 bg-stone-50 p-2 text-slate-950">
        <header className="mb-2 flex justify-between border-b-2 border-lime-800 p-2 font-mono text-[8px]">
          <strong>SURVEY GRID · المساحة</strong>
          <span>N 24° E 46°</span>
        </header>
        <div className="grid bg-[linear-gradient(#d9f99d_1px,transparent_1px),linear-gradient(90deg,#d9f99d_1px,transparent_1px)] bg-[size:16px_16px] p-2 sm:grid-cols-[1fr_3rem]">
          <main className="bg-white/95 p-3">{children}</main>
          <aside className="grid place-items-center text-[8px] font-bold">
            N<br />↑
          </aside>
        </div>
      </section>
    );
  return (
    <section className="rounded-2xl border border-cyan-600 bg-slate-950 p-2 text-cyan-50">
      <header className="mb-2 flex justify-between p-2 font-mono text-[8px]">
        <strong>OCEAN LAB // المحيط</strong>
        <span>DEPTH 1240m</span>
      </header>
      <div className="rounded-xl bg-gradient-to-b from-cyan-900 via-blue-950 to-black p-3">
        <main className="rounded-xl border border-cyan-900 bg-black/60 p-3">{children}</main>
      </div>
    </section>
  );
}

type Props = {
  item: Phase10Blueprint;
  id: string;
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
    rows,
    setActive,
    setSelection,
    setAmount,
    setNote,
    setRows,
  } = p;
  if (item.variant === 0)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="grid grid-cols-2 gap-1">
          {["Immediate", "Urgent", "Soon", "Routine"].map((x, i) => (
            <button
              key={x}
              aria-pressed={selection === i}
              onClick={() => setSelection(i)}
              className={cn(control, selection === i && "border-primary bg-primary/10")}
            >
              <strong className="block">0{i + 1}</strong>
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
        <ul className="space-y-1">
          {rows.map((x, i) => (
            <li
              key={`${x}-${i}`}
              className="grid grid-cols-[1fr_auto] items-center rounded-lg border border-border p-2 text-[9px]"
            >
              <span>{x}</span>
              <button
                aria-label={`Advance ${x}`}
                onClick={() => setSelection(i)}
                className={cn(
                  "focus-ring min-h-11 rounded px-3",
                  selection === i && "bg-primary text-primary-foreground",
                )}
              >
                →
              </button>
            </li>
          ))}
        </ul>
        <button
          className={primary}
          onClick={() => {
            setRows([...rows, "Verified"]);
            setActive(true);
          }}
        >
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
          <strong>{amount}</strong>
        </div>
        <div role="listbox" aria-label="Available records" className="space-y-1">
          {["Unit 204", "Unit 391", "Unit 448"].map((x, i) => (
            <button
              role="option"
              aria-selected={selection === i}
              key={x}
              onClick={() => setSelection(i)}
              className={cn(
                control,
                "flex w-full justify-between",
                selection === i && "border-primary",
              )}
            >
              <span>{x}</span>
              <span>{["Ready", "Held", "Review"][i]}</span>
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
        <div className="grid grid-cols-3 gap-1 text-center">
          {[
            ["HR", "88"],
            ["SpO₂", "96"],
            ["RR", "18"],
          ].map(([x, y]) => (
            <div key={x} className="rounded-lg border border-border p-2 text-[8px]">
              <span>{x}</span>
              <strong className="block text-sm">{y}</strong>
            </div>
          ))}
        </div>
        <input
          aria-label="Clinical priority"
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
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 4)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="grid grid-cols-3 gap-1">
          {["Alpha", "Bravo", "Charlie", "Water", "Rescue", "Relief"].map((x, i) => (
            <button
              key={x}
              aria-pressed={selection === i}
              onClick={() => setSelection(i)}
              className={cn(control, selection === i && "bg-orange-500 text-black")}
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
  if (item.variant === 5)
    return (
      <form
        className="space-y-2"
        onSubmit={(e) => {
          e.preventDefault();
          setActive(true);
        }}
      >
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <label htmlFor={id} className="sr-only">
          Live dispatch note
        </label>
        <textarea
          id={id}
          required
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Capture verified update"
          className="focus-ring min-h-20 w-full rounded-lg border border-border bg-background p-2 text-[9px]"
        />
        <div className="flex min-h-11 gap-1">
          {["Police", "Fire", "Medical"].map((x, i) => (
            <button
              type="button"
              key={x}
              aria-pressed={selection === i}
              onClick={() => setSelection(i)}
              className={cn(
                control,
                "flex-1",
                selection === i && "bg-primary text-primary-foreground",
              )}
            >
              {x}
            </button>
          ))}
        </div>
        <button type="submit" onClick={() => setSelection(1)} className={primary}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </form>
    );
  if (item.variant === 6)
    return (
      <div className="space-y-2">
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <ol className="flex items-start justify-between">
          {["Detect", "Verify", "Notify", "Control"].map((x, i) => (
            <li key={x} className="flex flex-1 flex-col items-center text-[8px]">
              <button
                aria-label={x}
                onClick={() => setSelection(i)}
                className={cn(
                  "focus-ring grid size-11 place-items-center rounded-full border",
                  i <= selection && "bg-teal-600 text-white",
                )}
              >
                {i + 1}
              </button>
              <span>{x}</span>
            </li>
          ))}
        </ol>
        <button className={primary} onClick={() => setActive(true)}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </div>
    );
  if (item.variant === 7)
    return (
      <div className="space-y-2">
        <div className="flex justify-between">
          <h3 className="text-xs font-semibold">{item.name}</h3>
          <button
            role="switch"
            aria-checked={active}
            onClick={() => setActive(!active)}
            className={cn(control, active && "bg-sky-500 text-black")}
          >
            {active ? "Observed" : "Guidance"}
          </button>
        </div>
        <div className="flex h-20 items-end gap-1">
          {[30, 65, 48, 82, 54].map((x, i) => (
            <button
              aria-label={`Forecast period ${i + 1}`}
              key={i}
              onClick={() => setSelection(i)}
              className={cn(
                "focus-ring min-h-11 flex-1 bg-sky-300/40",
                selection === i && "bg-sky-400",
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
  if (item.variant === 8)
    return (
      <form
        className="space-y-2"
        onSubmit={(e) => {
          e.preventDefault();
          setActive(true);
        }}
      >
        <h3 className="text-xs font-semibold">{item.name}</h3>
        <div className="grid grid-cols-2 gap-1">
          <label className="text-[8px]">
            Northing
            <input
              required
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              type="number"
              className={control + " mt-1 w-full"}
            />
          </label>
          <label className="text-[8px]">
            Evidence
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={control + " mt-1 w-full"}
            />
          </label>
        </div>
        <button type="submit" className={primary}>
          {item.action}
        </button>
        <Status item={item} active={active} />
      </form>
    );
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold">{item.name}</h3>
      <div className="grid grid-cols-[3rem_1fr] gap-2">
        <div
          aria-label="Depth profile"
          className="h-24 rounded-full bg-gradient-to-b from-cyan-300 via-blue-600 to-black"
        />
        <div className="space-y-1">
          {["Surface", "Midwater", "Seafloor"].map((x, i) => (
            <button
              key={x}
              aria-pressed={selection === i}
              onClick={() => setSelection(i)}
              className={cn(control, "w-full text-start", selection === i && "border-cyan-400")}
            >
              {x}
              <span className="float-end">{i * 620}m</span>
            </button>
          ))}
        </div>
      </div>
      <button className={primary} onClick={() => setActive(true)}>
        {item.action}
      </button>
      <Status item={item} active={active} />
    </div>
  );
}
