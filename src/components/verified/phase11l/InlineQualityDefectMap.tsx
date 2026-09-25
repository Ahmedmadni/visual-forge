import { useState } from "react";

const zones = ["ياقة", "كتف", "كم", "جسم", "حافة"];
export function InlineQualityDefectMap() {
  const [zone, setZone] = useState("كم");
  const [resolved, setResolved] = useState(false);
  return (
    <section
      data-fabrik-preview="verified:fashion-garment-production:inline-quality-defect-map"
      dir="rtl"
      aria-label="خريطة عيوب الجودة أثناء الخياطة"
      className="rounded-3xl border-2 border-rose-900 bg-rose-50 p-5 text-rose-950 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs">INLINE QC · HOUR 06</p>
          <h2 className="text-3xl font-black">ضع العيب على القطعة</h2>
        </div>
        <output
          aria-live="polite"
          className={`rounded-xl px-4 py-2 font-bold ${resolved ? "bg-emerald-700 text-white" : "bg-rose-900 text-white"}`}
        >
          {resolved ? `أُغلق عيب ${zone}` : `عيب مفتوح: ${zone}`}
        </output>
      </header>
      <div className="mt-5 grid grid-cols-5 gap-2">
        {zones.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={zone === item}
            onClick={() => {
              setZone(item);
              setResolved(false);
            }}
            className={`min-h-20 rounded-[45%] border-2 text-sm font-bold focus-visible:ring-4 focus-visible:ring-rose-300 ${zone === item ? "border-rose-900 bg-rose-300" : "border-rose-200 bg-white"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4">
        <span>تخطّي غرزة · ماكينة 14 · قطعة 083</span>
        <button
          type="button"
          onClick={() => setResolved(true)}
          className="min-h-11 rounded-xl bg-rose-900 px-5 font-bold text-white focus-visible:ring-4 focus-visible:ring-rose-300"
        >
          تأكيد إعادة العمل
        </button>
      </div>
    </section>
  );
}
