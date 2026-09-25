import { useState } from "react";

const layouts = [
  { name: "اتجاه واحد", yield: 78 },
  { name: "زوجي", yield: 84 },
  { name: "مختلط", yield: 81 },
];
export function MarkerNestingYieldPlanner() {
  const [layout, setLayout] = useState(1);
  return (
    <section
      data-fabrik-preview="verified:fashion-garment-production:marker-nesting-yield-planner"
      dir="rtl"
      aria-label="مخطط تعشيق الباترون"
      className="rounded-3xl border-4 border-black bg-lime-300 p-5 text-black motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs">MARKER 19-A · WIDTH 150 CM</p>
          <h2 className="text-3xl font-black">كل سنتيمتر له ثمن</h2>
        </div>
        <output
          aria-live="polite"
          className="border-4 border-black bg-white px-5 py-2 text-2xl font-black"
        >
          كفاءة {layouts[layout]!.yield}%
        </output>
      </header>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {layouts.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={layout === index}
            onClick={() => setLayout(index)}
            className={`min-h-20 border-4 border-black px-4 font-bold shadow-[5px_5px_0_#000] focus-visible:ring-4 ${layout === index ? "bg-fuchsia-400" : "bg-white"}`}
          >
            {item.name}
            <span className="block font-mono">{item.yield}%</span>
          </button>
        ))}
      </div>
      <div
        className="mt-6 flex h-20 items-center gap-2 overflow-hidden border-4 border-black bg-white p-2"
        aria-label="تصور قطع الباترون"
      >
        {["أمام", "خلف", "كم", "ياقة", "جيب"].map((part) => (
          <span
            key={part}
            className="flex h-12 flex-1 items-center justify-center rounded-[50%] border-2 border-black text-xs font-bold"
          >
            {part}
          </span>
        ))}
      </div>
    </section>
  );
}
