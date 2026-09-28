import { useState } from "react";

const generations = ["F2", "F3", "F4", "F5", "F6"];

export function BreederGenerationAdvance() {
  const [stage, setStage] = useState(2);
  return (
    <section
      data-fabrik-preview="verified:seed-breeding-production:breeder-generation-advance"
      dir="rtl"
      aria-label="تقدم أجيال التربية"
      className="rounded-[2.5rem] bg-indigo-100 p-5 text-indigo-950 motion-reduce:transition-none"
    >
      <header>
        <p className="font-mono text-xs text-indigo-600">PEDIGREE N14 × D8 · FAMILY 042</p>
        <h2 className="text-3xl font-black">قرار التقدم يحفظ نسب العائلة</h2>
      </header>
      <ol className="mt-6 grid grid-cols-5 gap-2" aria-label="أجيال الانتخاب">
        {generations.map((generation, index) => (
          <li key={generation} className="relative">
            <button
              type="button"
              onClick={() => setStage(index)}
              aria-current={stage === index ? "step" : undefined}
              className={`min-h-16 w-full rounded-2xl border-2 font-black focus-visible:ring-4 focus-visible:ring-indigo-500 ${index <= stage ? "border-indigo-950 bg-indigo-950 text-white" : "border-indigo-300 bg-white"}`}
            >
              {generation}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-5 rounded-3xl bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <strong className="text-2xl">
            {generations[stage]} · سطر {42 + stage}
          </strong>
          <span className="rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-800">
            انتخاب داخلي
          </span>
        </div>
        <p className="mt-3">
          احتفظ بـ {18 - stage * 2} عائلة من أصل 36 بناءً على التبكير، المقاومة، ثبات السنبلة، ووزن
          الألف حبة.
        </p>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm font-bold">
        الجيل النشط {generations[stage]}؛ بذور كل عائلة تبقى منفصلة حتى قرار الخلط.
      </output>
    </section>
  );
}
