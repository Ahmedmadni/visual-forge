import { useState } from "react";

const gates = [
  { id: "destination", label: "وجهة آمنة مؤكدة", essential: true },
  { id: "transport", label: "وسيلة نقل ملائمة", essential: true },
  { id: "belongings", label: "الأمتعة والأدوية", essential: true },
  { id: "referral", label: "إحالة المتابعة", essential: false },
];

export function DemobilizationExitChecklist() {
  const [complete, setComplete] = useState(["destination"]);
  const missing = gates.filter((gate) => gate.essential && !complete.includes(gate.id));
  return (
    <section
      data-fabrik-preview="verified:emergency-shelter-operations:demobilization-exit-checklist"
      dir="rtl"
      aria-label="قائمة مغادرة المأوى"
      className="rounded-3xl bg-stone-100 p-5 text-stone-950 ring-2 ring-stone-900 motion-reduce:ring-offset-0"
    >
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs">EXIT PATH · HOUSEHOLD H-19</p>
          <h2 className="text-3xl font-black">مغادرة بانتقال آمن</h2>
        </div>
        <div className="rounded-2xl bg-stone-900 p-4 text-center text-white">
          <strong className="text-3xl">{complete.length}/4</strong>
          <span className="block text-xs">بوابات مكتملة</span>
        </div>
      </header>
      <progress max={gates.length} value={complete.length} className="my-5 h-4 w-full">
        {complete.length}
      </progress>
      <ul className="grid gap-3 sm:grid-cols-2">
        {gates.map((gate) => {
          const done = complete.includes(gate.id);
          return (
            <li key={gate.id} className="rounded-2xl border-2 border-stone-800 bg-white p-3">
              <button
                type="button"
                aria-pressed={done}
                onClick={() =>
                  setComplete((current) =>
                    done ? current.filter((item) => item !== gate.id) : [...current, gate.id],
                  )
                }
                className="min-h-11 w-full text-right font-black focus-visible:ring-4 focus-visible:ring-amber-500"
              >
                <span className="ml-2">{done ? "✓" : "○"}</span>
                {gate.label}
                {gate.essential && <small className="mr-2 text-red-700">أساسي</small>}
              </button>
            </li>
          );
        })}
      </ul>
      <footer className="mt-5 grid gap-3 border-t-2 border-stone-800 pt-4 md:grid-cols-[1fr_auto]">
        <output aria-live="polite" className="font-bold">
          {missing.length
            ? `لا يمكن التأكيد: ${missing.map((item) => item.label).join("، ")}.`
            : "اكتملت الضروريات؛ المغادرة المحلية جاهزة للتأكيد."}
        </output>
        <button
          type="button"
          disabled={missing.length > 0}
          className="min-h-11 rounded-xl bg-amber-400 px-6 font-black focus-visible:ring-4 focus-visible:ring-stone-900 disabled:opacity-40"
        >
          تأكيد المغادرة
        </button>
      </footer>
    </section>
  );
}
