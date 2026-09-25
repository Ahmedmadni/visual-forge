import { useState } from "react";
const stages = ["طي الملازم", "تجميع", "خياطة", "لصق الغلاف", "قص ثلاثي"];
export function BinderyFinishingRoute() {
  const [stage, setStage] = useState(1);
  return (
    <section
      data-fabrik-preview="verified:publishing-print-production:bindery-finishing-route"
      dir="rtl"
      aria-label="مسار تشطيب التجليد"
      className="rounded-3xl bg-teal-950 p-5 text-teal-50 motion-reduce:transition-none"
    >
      <header>
        <p className="font-mono text-xs text-teal-300">BATCH B-17 · 5,000 COPIES</p>
        <h2 className="text-3xl font-black">تتبّع النسخة بين آلات التجليد</h2>
      </header>
      <ol className="mt-5 grid gap-2 md:grid-cols-5">
        {stages.map((name, index) => (
          <li key={name}>
            <button
              type="button"
              aria-current={stage === index ? "step" : undefined}
              onClick={() => setStage(index)}
              className={`min-h-20 w-full rounded-2xl border px-3 font-bold focus-visible:ring-4 focus-visible:ring-teal-200 ${stage >= index ? "border-teal-200 bg-teal-200 text-teal-950" : "border-teal-700"}`}
            >
              {index + 1}
              <span className="block text-sm">{name}</span>
            </button>
          </li>
        ))}
      </ol>
      <output aria-live="polite" className="mt-4 block">
        المحطة الحالية: {stages[stage]} · عينة الجودة كل 250 نسخة.
      </output>
    </section>
  );
}
