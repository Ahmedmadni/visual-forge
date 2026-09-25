import { useState } from "react";

const bundles = ["B-041", "B-042", "B-043", "B-044"];
export function CuttingBundleTracker() {
  const [stage, setStage] = useState(1);
  return (
    <section
      data-fabrik-preview="verified:fashion-garment-production:cutting-bundle-tracker"
      dir="rtl"
      aria-label="تتبع رزم القص"
      className="rounded-3xl bg-slate-950 p-5 text-white motion-reduce:transition-none"
    >
      <header>
        <p className="font-mono text-xs text-cyan-300">CUT ORDER 771 · NAVY / M</p>
        <h2 className="text-3xl font-black">لا تفقد الرزمة بين الطاولات</h2>
      </header>
      <ol className="mt-5 grid gap-3 md:grid-cols-4">
        {["مقصوص", "مرقّم", "مجمّع", "مسلّم للخياطة"].map((name, index) => (
          <li key={name}>
            <button
              type="button"
              aria-current={stage === index ? "step" : undefined}
              onClick={() => setStage(index)}
              className={`min-h-20 w-full rounded-2xl border px-3 font-bold focus-visible:ring-4 focus-visible:ring-cyan-300 ${stage >= index ? "border-cyan-300 bg-cyan-300 text-slate-950" : "border-slate-600"}`}
            >
              {index + 1}. {name}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-4">
        {bundles.map((bundle, index) => (
          <article key={bundle} className="rounded-xl bg-slate-800 p-3">
            <b className="font-mono">{bundle}</b>
            <span className="block text-sm text-slate-300">12 قطعة · طبقة {index + 3}</span>
          </article>
        ))}
      </div>
      <output aria-live="polite" className="mt-4 block text-cyan-200">
        الحالة الحالية: {["مقصوص", "مرقّم", "مجمّع", "مسلّم للخياطة"][stage]}
      </output>
    </section>
  );
}
