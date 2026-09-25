import { useState } from "react";
export function PrintSignatureImpositionMap() {
  const [folded, setFolded] = useState(false);
  const pages = [16, 1, 2, 15, 14, 3, 4, 13];
  return (
    <section
      data-fabrik-preview="verified:publishing-print-production:print-signature-imposition-map"
      dir="rtl"
      aria-label="خريطة فرض ملازم الطباعة"
      className="rounded-3xl bg-blue-950 p-5 text-blue-50 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-blue-300">SIGNATURE A · 16PP · SHEETWISE</p>
          <h2 className="text-3xl font-black">الصفحات لا تُطبع بترتيب القراءة</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-xl bg-blue-200 px-4 py-2 font-bold text-blue-950"
        >
          {folded ? "محاكاة الطي" : "وجه اللوح"}
        </output>
      </header>
      <div
        className={`mt-5 grid gap-2 transition-transform motion-reduce:transition-none ${folded ? "grid-cols-2" : "grid-cols-4"}`}
      >
        {pages.map((page, index) => (
          <div
            key={index}
            className="flex min-h-20 items-center justify-center rounded-xl border border-blue-500 bg-white text-2xl font-black text-blue-950"
          >
            {page}
          </div>
        ))}
      </div>
      <button
        type="button"
        aria-pressed={folded}
        onClick={() => setFolded((value) => !value)}
        className="mt-4 min-h-11 rounded-xl bg-blue-200 px-5 font-bold text-blue-950 focus-visible:ring-4 focus-visible:ring-white"
      >
        {folded ? "فرد الملزمة" : "محاكاة الطي"}
      </button>
    </section>
  );
}
