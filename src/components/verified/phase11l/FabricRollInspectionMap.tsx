import { useState } from "react";

export function FabricRollInspectionMap() {
  const [marked, setMarked] = useState<number[]>([2]);
  const toggle = (yard: number) =>
    setMarked((current) =>
      current.includes(yard) ? current.filter((item) => item !== yard) : [...current, yard],
    );
  return (
    <section
      data-fabrik-preview="verified:fashion-garment-production:fabric-roll-inspection-map"
      dir="rtl"
      aria-label="خريطة فحص لفة القماش"
      className="rounded-3xl bg-amber-950 p-5 text-amber-50 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-amber-300">ROLL F-88 · 40 M · LOT 17</p>
          <h2 className="text-3xl font-black">الأربعة أمتار تكشف العيب</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-full bg-amber-300 px-4 py-2 font-black text-amber-950"
        >
          {marked.length * 4} نقاط عيب
        </output>
      </header>
      <div className="mt-5 grid grid-cols-5 gap-2" aria-label="مقاطع اللفة">
        {Array.from({ length: 10 }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`مقطع ${index + 1}`}
            aria-pressed={marked.includes(index)}
            onClick={() => toggle(index)}
            className={`min-h-16 rounded-lg border-2 font-mono focus-visible:ring-4 focus-visible:ring-amber-200 ${marked.includes(index) ? "border-red-300 bg-red-800" : "border-amber-700 bg-amber-900"}`}
          >
            {index * 4}–{index * 4 + 4}م
          </button>
        ))}
      </div>
      <footer className="mt-4 flex justify-between text-sm">
        <span>نظام النقاط: 4-point</span>
        <span>قرار القص: {marked.length > 3 ? "حجز" : "مسموح بشروط"}</span>
      </footer>
    </section>
  );
}
