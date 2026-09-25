import { useState } from "react";

const stations = [
  { name: "تركيب الكم", min: 4.8 },
  { name: "إغلاق الجانب", min: 3.1 },
  { name: "تثبيت الياقة", min: 5.4 },
];
export function SewingLineBalanceBoard() {
  const [operators, setOperators] = useState([2, 1, 2]);
  const adjust = (index: number) =>
    setOperators((current) =>
      current.map((value, item) => (item === index ? (value === 3 ? 1 : value + 1) : value)),
    );
  return (
    <section
      data-fabrik-preview="verified:fashion-garment-production:sewing-line-balance-board"
      dir="rtl"
      aria-label="لوحة موازنة خط الخياطة"
      className="rounded-3xl border border-teal-200 bg-white p-5 text-teal-950 shadow-xl motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-600">
            LINE 4 · TARGET 52 / H
          </p>
          <h2 className="text-3xl font-black">الاختناق ظاهر قبل التكدس</h2>
        </div>
        <output aria-live="polite" className="rounded-2xl bg-teal-950 px-4 py-2 text-white">
          إجمالي المشغلين {operators.reduce((a, b) => a + b, 0)}
        </output>
      </header>
      <div className="mt-5 space-y-3">
        {stations.map((station, index) => {
          const load = Math.round((station.min * 10) / operators[index]!);
          return (
            <button
              key={station.name}
              type="button"
              onClick={() => adjust(index)}
              className="grid min-h-16 w-full grid-cols-[1fr_auto] items-center gap-4 rounded-2xl bg-teal-50 p-3 text-right focus-visible:ring-4 focus-visible:ring-teal-400"
            >
              <span>
                <b>{station.name}</b>
                <span className="block text-sm">زمن قياسي {station.min} د · اضغط لتوزيع مشغل</span>
              </span>
              <span
                className={`rounded-xl px-3 py-2 font-mono font-bold ${load > 24 ? "bg-orange-200" : "bg-emerald-200"}`}
              >
                {operators[index]} / حمل {load}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
