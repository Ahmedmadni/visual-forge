import { useState } from "react";

const steps = [
  { id: "dark", label: "إطار مظلم", detail: "إغلاق المصراع · 180 ثانية" },
  { id: "bias", label: "إطار انحياز", detail: "أقصر تعريض · 20 لقطة" },
  { id: "flat", label: "حقل مسطح", detail: "قبة مضاءة · 8 لقطات" },
  { id: "arc", label: "مصباح طيفي", detail: "نيون + أرجون · لقطة مرجعية" },
];

export function InstrumentCalibrationSequence() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [note, setNote] = useState("ابدأ بالإطار المظلم؛ المراحل التالية مقفلة بالتتابع.");

  const complete = (id: string, index: number) => {
    const previousReady = index === 0 || completed.includes(steps[index - 1]!.id);
    if (!previousReady) {
      setNote(`أكمل «${steps[index - 1]!.label}» أولًا.`);
      return;
    }
    setCompleted((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
    setNote(`حُدّثت حالة «${steps[index]!.label}» في سجل التدريب المحلي.`);
  };

  return (
    <section
      data-fabrik-preview="verified:astronomy-observatory-operations:instrument-calibration-sequence"
      dir="rtl"
      aria-label="تسلسل معايرة الجهاز"
      className="w-full rounded-[2rem] bg-[#edf7ff] p-4 text-slate-950 motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-col gap-4 rounded-2xl bg-blue-950 p-5 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold text-sky-300">مطياف S-4 / جلسة تدريبية</p>
          <h2 className="mt-1 text-2xl font-black">بوابة معايرة ما قبل الرصد</h2>
          <p className="mt-1 text-sm text-blue-100">نفّذ السلسلة بالترتيب قبل فتح طابور الأهداف.</p>
        </div>
        <div
          className="relative size-24 rounded-full bg-white/10 p-2"
          aria-label={`${completed.length} من ${steps.length} مكتملة`}
        >
          <div className="grid size-full place-items-center rounded-full border-8 border-sky-300 text-xl font-black">
            {completed.length}/{steps.length}
          </div>
        </div>
      </header>

      <ol className="mt-6 grid gap-3 md:grid-cols-4">
        {steps.map((step, index) => {
          const done = completed.includes(step.id);
          const unlocked = index === 0 || completed.includes(steps[index - 1]!.id);
          return (
            <li key={step.id} className="relative">
              <button
                type="button"
                onClick={() => complete(step.id, index)}
                aria-pressed={done}
                aria-describedby={`cal-${step.id}`}
                className={`min-h-36 w-full rounded-2xl border-2 p-4 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-950 ${done ? "border-emerald-600 bg-emerald-50" : unlocked ? "border-sky-400 bg-white" : "border-slate-300 bg-slate-100 text-slate-500"}`}
              >
                <span
                  className={`grid size-10 place-items-center rounded-full text-lg font-black ${done ? "bg-emerald-600 text-white" : "bg-blue-950 text-white"}`}
                >
                  {done ? "✓" : index + 1}
                </span>
                <strong className="mt-4 block">{step.label}</strong>
                <small id={`cal-${step.id}`} className="mt-1 block">
                  {step.detail}
                </small>
                {!unlocked && (
                  <span className="mt-2 block text-xs font-bold">مقفلة حتى اكتمال السابقة</span>
                )}
              </button>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -left-3 top-1/2 hidden text-sky-700 md:block"
                >
                  ←
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <output
        aria-live="polite"
        className="mt-5 block min-h-6 rounded-xl border border-sky-300 bg-white p-3 text-sm font-semibold text-blue-900"
      >
        {note}
      </output>
    </section>
  );
}
