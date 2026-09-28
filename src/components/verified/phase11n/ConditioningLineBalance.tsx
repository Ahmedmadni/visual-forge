import { useState } from "react";

const stations = [
  { name: "منظف أولي", throughput: 12, loss: 1.8 },
  { name: "غرابيل", throughput: 9, loss: 3.1 },
  { name: "طاولة جاذبية", throughput: 7, loss: 1.2 },
  { name: "فرز لوني", throughput: 6, loss: 0.6 },
];

export function ConditioningLineBalance() {
  const [active, setActive] = useState(1);
  return (
    <section
      data-fabrik-preview="verified:seed-breeding-production:conditioning-line-balance"
      dir="rtl"
      aria-label="موازنة خط تنقية البذور"
      className="rounded-3xl bg-slate-950 p-5 text-slate-50 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-cyan-300">LINE C · INPUT 10.2 T/H</p>
          <h2 className="text-3xl font-black">عنق الزجاجة يظهر قبل امتلاء القادوس</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-xl border border-cyan-400 px-4 py-2 font-bold text-cyan-200"
        >
          {stations[active]!.name}
        </output>
      </header>
      <div
        className="mt-6 flex min-w-[680px] items-stretch gap-2 overflow-x-auto pb-2"
        role="group"
        aria-label="محطات خط التنقية"
      >
        {stations.map((station, index) => (
          <button
            key={station.name}
            type="button"
            onClick={() => setActive(index)}
            aria-pressed={active === index}
            className={`min-h-32 min-w-36 flex-1 rounded-2xl border p-4 text-right focus-visible:ring-4 focus-visible:ring-cyan-300 ${active === index ? "border-cyan-300 bg-cyan-300 text-slate-950" : "border-slate-600 bg-slate-900"}`}
          >
            <span className="block text-xs">0{index + 1}</span>
            <strong className="mt-2 block">{station.name}</strong>
            <span className="mt-4 block text-2xl font-black">{station.throughput} طن/س</span>
            <span className="text-xs">فاقد {station.loss}%</span>
          </button>
        ))}
      </div>
      <p className="mt-3 rounded-xl bg-slate-900 p-3 text-sm">
        خفض التغذية إلى {stations[active]!.throughput} طن/س قبل المحطة النشطة؛ عينة الجودة التالية
        بعد 15 دقيقة.
      </p>
    </section>
  );
}
