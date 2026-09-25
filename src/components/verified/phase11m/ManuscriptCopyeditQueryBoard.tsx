import { useState } from "react";

const queries = [
  "توحيد كتابة اسم الشخصية",
  "توثيق اقتباس الفصل الثالث",
  "حذف تكرار الفقرة الافتتاحية",
];
export function ManuscriptCopyeditQueryBoard() {
  const [resolved, setResolved] = useState<number[]>([]);
  const toggle = (index: number) =>
    setResolved((items) =>
      items.includes(index) ? items.filter((item) => item !== index) : [...items, index],
    );
  return (
    <section
      data-fabrik-preview="verified:publishing-print-production:manuscript-copyedit-query-board"
      dir="rtl"
      aria-label="لوحة استفسارات تحرير المخطوط"
      className="rounded-3xl border-2 border-violet-950 bg-violet-50 p-5 text-violet-950 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs">MS-204 · COPYEDIT ROUND 2</p>
          <h2 className="text-3xl font-black">كل سؤال مربوط بالسطر</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-xl bg-violet-950 px-4 py-2 font-bold text-white"
        >
          أُغلق {resolved.length} من 3
        </output>
      </header>
      <div className="mt-5 space-y-3">
        {queries.map((query, index) => (
          <button
            key={query}
            type="button"
            aria-pressed={resolved.includes(index)}
            onClick={() => toggle(index)}
            className={`grid min-h-16 w-full grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl border-2 p-3 text-right focus-visible:ring-4 focus-visible:ring-violet-400 ${resolved.includes(index) ? "border-emerald-700 bg-white" : "border-violet-200"}`}
          >
            <span className="font-mono">Q{index + 12}</span>
            <span>{query}</span>
            <b>{resolved.includes(index) ? "محسوم" : "بانتظار المؤلف"}</b>
          </button>
        ))}
      </div>
    </section>
  );
}
