import { useState } from "react";

const points = [
  { name: "محيط الصدر", spec: 104, actual: 105 },
  { name: "طول الظهر", spec: 72, actual: 72 },
  { name: "فتحة الكم", spec: 24, actual: 23 },
];

export function TechPackMeasurementReview() {
  const [selected, setSelected] = useState(0);
  const point = points[selected]!;
  return (
    <section
      data-fabrik-preview="verified:fashion-garment-production:tech-pack-measurement-review"
      dir="rtl"
      aria-label="مراجعة قياسات الملف التقني"
      className="rounded-3xl border-2 border-indigo-950 bg-indigo-50 p-5 text-indigo-950 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs">STYLE JKT-204 · SAMPLE 02</p>
          <h2 className="text-3xl font-black">القياس قبل اعتماد العينة</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-xl bg-indigo-950 px-4 py-2 font-bold text-white"
        >
          {point.name}: {point.actual - point.spec > 0 ? "+" : ""}
          {point.actual - point.spec} سم
        </output>
      </header>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {points.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={`min-h-24 rounded-2xl border-2 p-4 text-right focus-visible:ring-4 focus-visible:ring-indigo-400 ${selected === index ? "border-indigo-950 bg-white" : "border-indigo-200"}`}
          >
            <span className="block font-bold">{item.name}</span>
            <span className="mt-2 block text-sm">
              المطلوب {item.spec} · الفعلي {item.actual}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm">سماحية العينة ±1 سم · نقطة القياس موثقة في الصفحة 7 من الملف.</p>
    </section>
  );
}
