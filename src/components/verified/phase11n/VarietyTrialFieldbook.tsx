import { useState } from "react";

const plots = [
  { id: "A1", variety: "سنبلة 14", height: 92, lodging: "سليم" },
  { id: "A2", variety: "وادي 7", height: 86, lodging: "خفيف" },
  { id: "B1", variety: "نجد 3", height: 101, lodging: "سليم" },
  { id: "B2", variety: "شروق 9", height: 78, lodging: "متوسط" },
];

export function VarietyTrialFieldbook() {
  const [selected, setSelected] = useState(0);
  const plot = plots[selected]!;
  return (
    <section
      data-fabrik-preview="verified:seed-breeding-production:variety-trial-fieldbook"
      dir="rtl"
      aria-label="دفتر تجربة الأصناف"
      className="rounded-[2rem] bg-lime-950 p-5 text-lime-50 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-lime-700 pb-4">
        <div>
          <p className="font-mono text-xs text-lime-300">TRIAL W-26 · REPLICATION 2</p>
          <h2 className="text-3xl font-black">كل قطعة تحتفظ بسياقها الحقلي</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-full bg-lime-300 px-4 py-2 font-bold text-lime-950"
        >
          القطعة {plot.id}
        </output>
      </header>
      <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1.2fr]">
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="قطع التجربة">
          {plots.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
              className={`min-h-20 rounded-2xl border-2 p-3 text-right focus-visible:ring-4 focus-visible:ring-lime-300 ${selected === index ? "border-lime-300 bg-lime-300 text-lime-950" : "border-lime-700"}`}
            >
              <span className="block font-mono text-xs">{item.id}</span>
              <strong>{item.variety}</strong>
            </button>
          ))}
        </div>
        <article className="rounded-2xl bg-lime-50 p-5 text-lime-950">
          <p className="text-sm font-bold text-lime-700">ملاحظة اليوم 48 بعد الزراعة</p>
          <dl className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <dt className="text-xs">ارتفاع النبات</dt>
              <dd className="text-2xl font-black">{plot.height} سم</dd>
            </div>
            <div>
              <dt className="text-xs">الرقاد</dt>
              <dd className="text-2xl font-black">{plot.lodging}</dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-lime-200 pt-3 text-sm">
            موعد التسنبل، شدة المرض، الصور، والحصاد تبقى مرتبطة بالقطعة لا بالصنف فقط.
          </p>
        </article>
      </div>
    </section>
  );
}
