import { useState } from "react";

const lanes = ["غير مصنف", "لغوي", "واجهة", "وظيفي"];

export function LocalizationBugTriage() {
  const [lane, setLane] = useState(0);
  return (
    <section
      data-fabrik-preview="verified:translation-localization-operations:localization-bug-triage"
      dir="rtl"
      aria-label="فرز أخطاء التوطين"
      className="rounded-3xl border-4 border-indigo-950 bg-indigo-50 p-5 text-indigo-950 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs">LOC-284 · ANDROID 6.4.0</p>
          <h2 className="text-3xl font-black">من يملك العطل؟</h2>
        </div>
        <span className="rounded-full bg-red-200 px-4 py-2 font-bold text-red-900">
          يمنع الإصدار
        </span>
      </header>
      <article className="my-5 grid gap-4 rounded-2xl bg-white p-4 md:grid-cols-[.7fr_1.3fr]">
        <div className="grid min-h-36 place-items-center rounded-xl bg-indigo-900 p-4 text-center text-white">
          <span>
            لقطة AR-SA
            <br />
            <strong className="text-xl">زر «متابعة» مقطوع</strong>
          </span>
        </div>
        <div>
          <p>
            <strong>المسار:</strong> التسجيل ← الهاتف ← التأكيد
          </p>
          <p className="mt-2">
            <strong>المفتاح:</strong> onboarding.continue
          </p>
          <p className="mt-2">
            <strong>الدليل:</strong> يظهر عند عرض 320px فقط
          </p>
        </div>
      </article>
      <div className="grid gap-2 sm:grid-cols-4" role="group" aria-label="مسار الملكية">
        {lanes.map((item, index) => (
          <button
            key={item}
            type="button"
            aria-pressed={lane === index}
            onClick={() => setLane(index)}
            className={`min-h-12 rounded-xl border-2 border-indigo-950 px-3 font-bold focus-visible:ring-4 focus-visible:ring-indigo-400 ${lane === index ? "bg-indigo-950 text-white" : "bg-white"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <output aria-live="polite" className="mt-4 block font-bold">
        التوجيه المحلي: {lanes[lane]} · السبب:{" "}
        {lane === 1 ? "النص" : "يحتاج مالك المسار إلى التحقق"}.
      </output>
    </section>
  );
}
