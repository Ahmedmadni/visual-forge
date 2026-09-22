import { useState } from "react";

const stages = [
  { id: "bias", label: "طرح الانحياز", artifact: "bias_master.fit" },
  { id: "flat", label: "تصحيح الحقل", artifact: "flat_r.fit" },
  { id: "wave", label: "معايرة الطول الموجي", artifact: "arc_solution.json" },
  { id: "extract", label: "استخراج الطيف", artifact: "target_042.spec" },
];

export function SpectralReductionPipeline() {
  const [completed, setCompleted] = useState<string[]>(["bias"]);
  const [selected, setSelected] = useState("flat");
  const stage = stages.find((item) => item.id === selected)!;
  const run = () => {
    const index = stages.findIndex((item) => item.id === selected);
    if (index > 0 && !completed.includes(stages[index - 1]!.id)) return;
    setCompleted((current) => (current.includes(selected) ? current : [...current, selected]));
  };

  return (
    <section
      data-fabrik-preview="verified:astronomy-observatory-operations:spectral-reduction-pipeline"
      dir="rtl"
      aria-label="خط اختزال الطيف"
      className="w-full rounded-2xl bg-[#111418] p-4 text-slate-100 motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-col gap-3 border-b border-violet-400/40 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold text-violet-300">مختبر البيانات / ملفات تجريبية محلية</p>
          <h2 className="mt-1 text-2xl font-black">خط اختزال الطيف</h2>
          <p className="mt-1 text-sm text-slate-400">
            مرّر التعريض الخام عبر أربع تحويلات قابلة للتتبع.
          </p>
        </div>
        <code className="rounded-lg bg-black px-3 py-2 text-xs text-lime-300">
          raw_target_042.fit
        </code>
      </header>
      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <ol className="grid gap-3 sm:grid-cols-2">
          {stages.map((item, index) => {
            const done = completed.includes(item.id);
            const ready = index === 0 || completed.includes(stages[index - 1]!.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setSelected(item.id)}
                  aria-current={selected === item.id ? "step" : undefined}
                  className={`min-h-24 w-full rounded-xl border p-4 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${selected === item.id ? "border-violet-300 bg-violet-300/10" : "border-white/15"}`}
                >
                  <span className="flex items-center justify-between">
                    <strong>
                      {index + 1}. {item.label}
                    </strong>
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${done ? "bg-lime-300 text-slate-950" : ready ? "bg-amber-300 text-slate-950" : "bg-slate-700"}`}
                    >
                      {done ? "مكتمل" : ready ? "جاهز" : "ينتظر"}
                    </span>
                  </span>
                  <code className="mt-3 block text-xs text-slate-400">
                    {done ? item.artifact : "لم يُنتج ملف بعد"}
                  </code>
                </button>
              </li>
            );
          })}
        </ol>
        <aside className="rounded-xl bg-violet-950/50 p-5">
          <p className="text-xs text-violet-300">المرحلة المحددة</p>
          <h3 className="mt-1 text-xl font-black">{stage.label}</h3>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt>مدخلات</dt>
              <dd>{selected === "bias" ? "20 إطارًا" : "ناتج السابقة"}</dd>
            </div>
            <div className="flex justify-between">
              <dt>صيغة الخرج</dt>
              <dd>FITS / JSON</dd>
            </div>
            <div className="flex justify-between">
              <dt>الكتابة</dt>
              <dd>محلية فقط</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={run}
            className="mt-6 min-h-11 w-full rounded-lg bg-violet-300 px-4 font-black text-violet-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            تشغيل المرحلة
          </button>
          <output aria-live="polite" className="mt-3 block min-h-10 text-sm text-violet-200">
            {completed.includes(selected)
              ? `تم إنتاج ${stage.artifact}.`
              : "لم تُشغّل هذه المرحلة بعد."}
          </output>
        </aside>
      </div>
    </section>
  );
}
