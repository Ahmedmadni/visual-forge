import { useState } from "react";

const traps = [
  { id: "P1", zone: "مدخل", count: 0 },
  { id: "P2", zone: "خلف الفاترينة", count: 3 },
  { id: "P3", zone: "مخزن مؤقت", count: 1 },
  { id: "P4", zone: "مخرج", count: 0 },
];

export function IpmTrapInspectionMap() {
  const [selected, setSelected] = useState(1);
  const [counts, setCounts] = useState(traps.map((trap) => trap.count));
  const record = () =>
    setCounts((current) => current.map((count, index) => (index === selected ? count + 1 : count)));
  return (
    <figure
      data-fabrik-preview="verified:museum-exhibition-logistics:ipm-trap-inspection-map"
      dir="rtl"
      aria-label="خريطة مصائد إدارة الآفات"
      className="rounded-[2rem] bg-lime-100 p-5 text-lime-950 ring-2 ring-lime-800 motion-reduce:transition-none"
    >
      <figcaption>
        <p className="font-mono text-xs">IPM · GALLERY EAST</p>
        <h2 className="text-2xl font-black">فحص المصائد بالموقع</h2>
      </figcaption>
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_15rem]">
        <div className="grid min-h-64 grid-cols-2 gap-px overflow-hidden rounded-2xl bg-lime-900 p-px">
          {traps.map((trap, index) => (
            <button
              key={trap.id}
              type="button"
              onClick={() => setSelected(index)}
              className={`min-h-24 p-4 text-right focus-visible:ring-4 focus-visible:ring-yellow-400 ${selected === index ? "bg-yellow-200" : "bg-white"}`}
            >
              <b className="text-xl">{trap.id}</b>
              <span className="block">{trap.zone}</span>
              <small>{counts[index]} دليل</small>
            </button>
          ))}
        </div>
        <aside className="rounded-2xl bg-lime-900 p-4 text-white">
          <span>المصيدة المختارة</span>
          <strong className="block text-5xl">{traps[selected]!.id}</strong>
          <p className="mt-2">{traps[selected]!.zone}</p>
          <button
            type="button"
            onClick={record}
            className="mt-5 min-h-11 w-full rounded-xl bg-yellow-300 px-3 font-black text-lime-950 focus-visible:ring-4 focus-visible:ring-white"
          >
            تسجيل دليل واحد
          </button>
        </aside>
      </div>
      <output aria-live="polite" className="mt-3 block font-bold">
        {counts[selected]} أدلة في {traps[selected]!.id}؛ العتبة المحلية 4.
      </output>
    </figure>
  );
}
