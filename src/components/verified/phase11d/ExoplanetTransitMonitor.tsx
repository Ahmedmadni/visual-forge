import { useState } from "react";

const samples = [98, 96, 91, 84, 78, 76, 80, 87, 94, 98];
const labels = [
  "20:10",
  "20:22",
  "20:34",
  "20:46",
  "20:58",
  "21:10",
  "21:22",
  "21:34",
  "21:46",
  "21:58",
];

export function ExoplanetTransitMonitor() {
  const [cursor, setCursor] = useState(4);
  const [contacts, setContacts] = useState<number[]>([2, 7]);
  const toggleContact = () =>
    setContacts((current) =>
      current.includes(cursor)
        ? current.filter((item) => item !== cursor)
        : [...current, cursor].sort((a, b) => a - b),
    );
  const points = samples.map((value, index) => `${index * 52 + 18},${125 - value}`).join(" ");

  return (
    <section
      data-fabrik-preview="verified:astronomy-observatory-operations:exoplanet-transit-monitor"
      dir="rtl"
      aria-label="مراقبة عبور كوكب خارجي"
      className="w-full rounded-3xl bg-[#071b33] p-4 text-white motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="text-xs font-bold text-cyan-300">منحنى ضوئي / بيانات تدريبية</p>
          <h2 className="mt-1 text-2xl font-black">عبور الكوكب K-19b</h2>
          <p className="mt-1 text-sm text-blue-200">
            عيّن نقطتي الدخول والخروج على الانخفاض الضوئي.
          </p>
        </div>
        <div className="rounded-xl border border-cyan-300/40 p-3 text-center">
          <span className="block text-xs">العمق المرصود</span>
          <strong className="text-2xl">24‰</strong>
        </div>
      </header>
      <div className="mt-5 overflow-x-auto rounded-2xl bg-white p-4 text-slate-950">
        <svg
          viewBox="0 0 510 145"
          role="img"
          aria-label="منحنى ضوئي ينخفض أثناء عبور الكوكب"
          className="min-w-[34rem] w-full"
        >
          <path d="M18 20 V125 H500" fill="none" stroke="#94a3b8" strokeWidth="2" />
          <polyline
            points={points}
            fill="none"
            stroke="#0891b2"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {samples.map((value, index) => (
            <circle
              key={index}
              cx={index * 52 + 18}
              cy={125 - value}
              r={cursor === index ? 8 : 5}
              fill={contacts.includes(index) ? "#f97316" : "#0e7490"}
            />
          ))}
        </svg>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <label className="block text-sm font-bold">
          نقطة الفحص: {labels[cursor]} · سطوع نسبي {samples[cursor]}%
          <input
            type="range"
            min="0"
            max={samples.length - 1}
            value={cursor}
            onChange={(event) => setCursor(Number(event.target.value))}
            className="mt-2 h-11 w-full accent-cyan-300"
          />
        </label>
        <button
          type="button"
          onClick={toggleContact}
          aria-pressed={contacts.includes(cursor)}
          className="min-h-11 rounded-xl bg-orange-400 px-4 font-black text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {contacts.includes(cursor) ? "إلغاء علامة التماس" : "تعيين كنقطة تماس"}
        </button>
      </div>
      <output aria-live="polite" className="mt-3 block min-h-6 text-sm text-cyan-200">
        علامات التماس المحلية: {contacts.map((index) => labels[index]).join("، ") || "لا توجد"}.
      </output>
    </section>
  );
}
