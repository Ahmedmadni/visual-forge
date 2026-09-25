import { useState } from "react";

export function WashTestShrinkageLog() {
  const [cycle, setCycle] = useState(1);
  const length = [100, 97.8, 97.1][cycle]!;
  const width = [80, 78.9, 78.6][cycle]!;
  return (
    <section
      data-fabrik-preview="verified:fashion-garment-production:wash-test-shrinkage-log"
      dir="rtl"
      aria-label="سجل انكماش اختبار الغسيل"
      className="rounded-3xl bg-cyan-950 p-5 text-cyan-50 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-cyan-300">LAB WASH · 40°C · LOT K12</p>
          <h2 className="text-3xl font-black">المقاس بعد الماء</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-2xl bg-cyan-200 px-4 py-2 font-mono font-black text-cyan-950"
        >
          طول {(length - 100).toFixed(1)}% · عرض {(((width - 80) / 80) * 100).toFixed(1)}%
        </output>
      </header>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {["قبل الغسيل", "الدورة 1", "الدورة 3"].map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={cycle === index}
            onClick={() => setCycle(index)}
            className={`min-h-16 rounded-2xl border-2 px-4 font-bold focus-visible:ring-4 focus-visible:ring-cyan-300 ${cycle === index ? "border-cyan-200 bg-cyan-200 text-cyan-950" : "border-cyan-700"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-cyan-900 p-4">
          <dt>طول العلامة</dt>
          <dd className="text-3xl font-black">{length} سم</dd>
        </div>
        <div className="rounded-2xl bg-cyan-900 p-4">
          <dt>عرض العلامة</dt>
          <dd className="text-3xl font-black">{width} سم</dd>
        </div>
      </dl>
    </section>
  );
}
