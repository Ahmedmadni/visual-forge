import { useState } from "react";
const stocks = [
  { name: "مصقول", gsm: 130, opacity: 91 },
  { name: "غير مصقول", gsm: 120, opacity: 94 },
  { name: "معاد التدوير", gsm: 110, opacity: 88 },
];
export function PaperStockPressSheet() {
  const [selected, setSelected] = useState(1);
  const stock = stocks[selected]!;
  return (
    <section
      data-fabrik-preview="verified:publishing-print-production:paper-stock-press-sheet"
      dir="rtl"
      aria-label="ورقة اختيار خامة الطباعة"
      className="rounded-3xl border-2 border-orange-900 bg-orange-50 p-5 text-orange-950 motion-reduce:transition-none"
    >
      <header>
        <p className="font-mono text-xs">TITLE 882 · RUN 5,000</p>
        <h2 className="text-3xl font-black">الخامة تغيّر اللون والوزن</h2>
      </header>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {stocks.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={`min-h-28 rounded-2xl border-2 p-4 text-right focus-visible:ring-4 focus-visible:ring-orange-400 ${selected === index ? "border-orange-900 bg-white shadow-lg" : "border-orange-200"}`}
          >
            <b>{item.name}</b>
            <span className="mt-2 block">
              {item.gsm} gsm · عتامة {item.opacity}%
            </span>
          </button>
        ))}
      </div>
      <output aria-live="polite" className="mt-4 block rounded-xl bg-orange-900 p-3 text-white">
        المحدد: {stock.name} · وزن النسخة التقديري {Math.round(stock.gsm * 0.84)} غ
      </output>
    </section>
  );
}
