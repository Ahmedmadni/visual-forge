import { useMemo, useState } from "react";

const objects = [
  {
    id: "A-14",
    title: "مخطوط على رق",
    risk: { water: 5, fire: 3, smoke: 4 },
    zone: "A",
    accessible: true,
  },
  {
    id: "B-08",
    title: "منسوج صبغي",
    risk: { water: 4, fire: 5, smoke: 3 },
    zone: "B",
    accessible: true,
  },
  {
    id: "C-21",
    title: "لوح زيتي",
    risk: { water: 2, fire: 4, smoke: 5 },
    zone: "C",
    accessible: false,
  },
];
type Incident = keyof (typeof objects)[number]["risk"];

export function EmergencySalvagePriorityMap() {
  const [incident, setIncident] = useState<Incident>("water");
  const ranked = useMemo(
    () => [...objects].sort((a, b) => b.risk[incident] - a.risk[incident]),
    [incident],
  );
  return (
    <section
      data-fabrik-preview="verified:museum-exhibition-logistics:emergency-salvage-priority-map"
      dir="rtl"
      aria-label="أولوية إنقاذ مقتنيات المعرض"
      className="overflow-hidden rounded-3xl bg-slate-100 text-slate-950 motion-reduce:transition-none"
    >
      <header className="bg-red-700 p-5 text-white">
        <p className="font-mono text-xs">SALVAGE MAP · LIFE SAFETY FIRST</p>
        <h2 className="text-3xl font-black">ترتيب الإنقاذ حسب الحادث</h2>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="نوع الحادث">
          {(
            [
              ["water", "مياه"],
              ["fire", "حريق"],
              ["smoke", "دخان"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={incident === key}
              onClick={() => setIncident(key)}
              className={`min-h-11 rounded-full px-5 font-bold focus-visible:ring-4 focus-visible:ring-white ${incident === key ? "bg-white text-red-800" : "border border-red-200"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      <div className="grid gap-3 p-5 md:grid-cols-3">
        {ranked.map((object, index) => (
          <article
            key={object.id}
            className={`relative rounded-2xl border-2 p-4 ${object.accessible ? "border-slate-300 bg-white" : "border-dashed border-red-500 bg-red-50"}`}
          >
            <span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-slate-950 font-black text-white">
              {index + 1}
            </span>
            <p className="text-xs font-bold text-slate-500">
              ZONE {object.zone} · {object.id}
            </p>
            <h3 className="mt-3 text-lg font-black">{object.title}</h3>
            <p className="mt-4 text-sm">معدات: صندوق إنقاذ + لوح دعم</p>
            {!object.accessible && (
              <strong className="mt-3 block text-red-700">مستبعد: المنطقة غير آمنة</strong>
            )}
          </article>
        ))}
      </div>
      <output aria-live="polite" className="block px-5 pb-5 text-sm font-bold">
        أعيد ترتيب القائمة محليًا لحادث{" "}
        {incident === "water" ? "المياه" : incident === "fire" ? "الحريق" : "الدخان"}؛ لا يُنشئ هذا
        أمر استجابة.
      </output>
    </section>
  );
}
