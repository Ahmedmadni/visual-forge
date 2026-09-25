import { useState } from "react";

const lots = [
  { id: "BTN-31", delta: 0.7, color: "bg-sky-700" },
  { id: "ZIP-08", delta: 1.4, color: "bg-sky-600" },
  { id: "LBL-22", delta: 0.4, color: "bg-sky-800" },
];
export function TrimColorApprovalDesk() {
  const [approved, setApproved] = useState<string[]>([]);
  const toggle = (id: string) =>
    setApproved((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  return (
    <section
      data-fabrik-preview="verified:fashion-garment-production:trim-color-approval-desk"
      dir="rtl"
      aria-label="منضدة اعتماد لون الإكسسوارات"
      className="rounded-3xl bg-sky-100 p-5 text-slate-950 motion-reduce:transition-none"
    >
      <header>
        <p className="font-mono text-xs text-sky-800">STANDARD: PANTONE 19-4052 TCX</p>
        <h2 className="text-3xl font-black">الزر والسحاب تحت ضوء واحد</h2>
      </header>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {lots.map((lot) => (
          <article key={lot.id} className="rounded-3xl bg-white p-4 shadow-sm">
            <div className={`h-20 rounded-2xl ${lot.color}`} aria-label={`عينة اللون ${lot.id}`} />
            <div className="mt-3 flex justify-between">
              <b className="font-mono">{lot.id}</b>
              <span>ΔE {lot.delta}</span>
            </div>
            <button
              type="button"
              aria-pressed={approved.includes(lot.id)}
              onClick={() => toggle(lot.id)}
              className={`mt-3 min-h-11 w-full rounded-xl font-bold focus-visible:ring-4 focus-visible:ring-sky-400 ${approved.includes(lot.id) ? "bg-emerald-700 text-white" : "bg-slate-950 text-white"}`}
            >
              {approved.includes(lot.id) ? "معتمد" : "اعتماد الدفعة"}
            </button>
          </article>
        ))}
      </div>
      <output aria-live="polite" className="mt-4 block text-sm">
        تم اعتماد {approved.length} من 3 · ضوء D65 · خلفية رمادية محايدة.
      </output>
    </section>
  );
}
