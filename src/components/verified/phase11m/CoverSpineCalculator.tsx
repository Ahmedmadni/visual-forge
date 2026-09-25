import { useState } from "react";

export function CoverSpineCalculator() {
  const [pages, setPages] = useState(320);
  const spine = ((pages / 2) * 0.1).toFixed(1);
  return (
    <section
      data-fabrik-preview="verified:publishing-print-production:cover-spine-calculator"
      dir="rtl"
      aria-label="حاسبة كعب الغلاف"
      className="rounded-3xl border-4 border-black bg-yellow-300 p-5 text-black motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs">PAPER 80 GSM · 0.10 MM/SHEET</p>
          <h2 className="text-3xl font-black">الكعب محسوب قبل رسم الغلاف</h2>
        </div>
        <output
          aria-live="polite"
          className="border-4 border-black bg-white px-5 py-2 text-2xl font-black"
        >
          {spine} مم
        </output>
      </header>
      <label className="mt-5 block font-bold">
        عدد الصفحات: {pages}
        <input
          type="range"
          min="96"
          max="640"
          step="16"
          value={pages}
          onChange={(event) => setPages(Number(event.target.value))}
          className="mt-3 min-h-11 w-full accent-black focus-visible:ring-4 focus-visible:ring-fuchsia-500"
        />
      </label>
      <div className="mt-5 grid grid-cols-[1fr_auto_1fr] border-4 border-black bg-white text-center font-bold">
        <span className="p-6">
          الغلاف الخلفي
          <br />
          152 مم
        </span>
        <span
          className="bg-fuchsia-400 px-3 py-6"
          style={{ minWidth: `${Math.max(28, Number(spine) * 2)}px` }}
        >
          كعب
        </span>
        <span className="p-6">
          الغلاف الأمامي
          <br />
          152 مم
        </span>
      </div>
    </section>
  );
}
