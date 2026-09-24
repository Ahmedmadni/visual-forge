import { useState } from "react";

const steps = [
  { time: "00:00", label: "خروج من يسار الخشبة", team: "دليل المسار" },
  { time: "00:18", label: "خلع المعطف والقفازات", team: "ريم" },
  { time: "00:42", label: "ارتداء الرداء والحزام", team: "ريم · سارة" },
  { time: "01:10", label: "فحص الميكروفون والحذاء", team: "أحمد" },
  { time: "01:28", label: "استعداد عند المدخل ب", team: "دليل المسار" },
];

export function CostumeQuickChangeTrack() {
  const [active, setActive] = useState(0);
  return (
    <section
      data-fabrik-preview="verified:live-theatre-operations:costume-quick-change-track"
      dir="rtl"
      aria-label="مسار التبديل السريع للأزياء"
      className="w-full rounded-3xl bg-amber-50 p-4 text-stone-900 ring-2 ring-stone-900 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-fuchsia-700">QUICK CHANGE · QC-03</p>
          <h2 className="text-2xl font-black">من القبطان إلى الحارس</h2>
        </div>
        <div className="rounded-full bg-fuchsia-700 px-5 py-3 text-xl font-black text-white">
          01:40 حد أقصى
        </div>
      </header>
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_180px]">
        <ol className="relative space-y-2 border-r-4 border-fuchsia-300 pr-5">
          {steps.map((step, index) => (
            <li
              key={step.time}
              className={`rounded-xl p-3 ${index === active ? "bg-fuchsia-700 text-white" : index < active ? "bg-emerald-100" : "bg-white"}`}
            >
              <button
                type="button"
                onClick={() => setActive(index)}
                className="min-h-11 w-full text-right focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-400"
              >
                <span className="font-mono">{step.time}</span>
                <strong className="mr-4">{step.label}</strong>
                <small className="block">{step.team}</small>
              </button>
            </li>
          ))}
        </ol>
        <aside className="rounded-2xl bg-stone-900 p-4 text-white">
          <span className="text-xs text-amber-300">الخطوة الحالية</span>
          <strong className="mt-2 block text-5xl">{active + 1}</strong>
          <p className="mt-4">الكشك 2</p>
          <p>مدخل ب</p>
          <button
            type="button"
            onClick={() => setActive((value) => Math.min(value + 1, steps.length - 1))}
            className="mt-5 min-h-11 w-full rounded-lg bg-amber-300 font-bold text-black focus-visible:outline focus-visible:outline-4 focus-visible:outline-white"
          >
            الخطوة التالية
          </button>
        </aside>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm font-bold">
        الخطوة {active + 1}: {steps[active]!.label} — المسؤول {steps[active]!.team}.
      </output>
    </section>
  );
}
