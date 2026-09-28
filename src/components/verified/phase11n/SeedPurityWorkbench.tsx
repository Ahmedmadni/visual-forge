import { useState } from "react";

const fractions = [
  { name: "بذور نقية", grams: 118.4, color: "bg-violet-600 text-white" },
  { name: "بذور محصول آخر", grams: 0.8, color: "bg-amber-200" },
  { name: "مادة خاملة", grams: 0.6, color: "bg-stone-200" },
];

export function SeedPurityWorkbench() {
  const [active, setActive] = useState(0);
  return (
    <section
      data-fabrik-preview="verified:seed-breeding-production:seed-purity-workbench"
      dir="rtl"
      aria-label="منضدة نقاوة البذور"
      className="rounded-none border-y-8 border-violet-950 bg-white p-5 text-violet-950 motion-reduce:transition-none"
    >
      <header className="grid gap-2 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-xs">WORK SAMPLE 120.0 G · ANALYST 07</p>
          <h2 className="text-3xl font-black">افصل كل جزء ثم راجع الميزان</h2>
        </div>
        <span className="self-center border-2 border-violet-950 px-4 py-2 font-bold">
          الفرق: 0.2 غ
        </span>
      </header>
      <div className="mt-5 grid gap-3 md:grid-cols-3" role="group" aria-label="أجزاء عينة النقاوة">
        {fractions.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setActive(index)}
            aria-pressed={active === index}
            className={`min-h-24 border-2 border-violet-950 p-4 text-right focus-visible:ring-4 focus-visible:ring-fuchsia-400 ${active === index ? item.color : "bg-white"}`}
          >
            <span className="block text-sm">{item.name}</span>
            <strong className="text-3xl">{item.grams} غ</strong>
          </button>
        ))}
      </div>
      <output
        aria-live="polite"
        className="mt-4 grid grid-cols-[auto_1fr] items-center gap-4 bg-violet-100 p-4"
      >
        <span className="text-4xl font-black">
          {((fractions[active]!.grams / 120) * 100).toFixed(1)}%
        </span>
        <span>
          الجزء النشط: {fractions[active]!.name} · سجل الأنواع الأخرى بالاسم والعدد قبل اعتماد
          الشهادة.
        </span>
      </output>
    </section>
  );
}
