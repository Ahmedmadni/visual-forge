import { useMemo, useState } from "react";

const crates = [
  { id: "CR-17", room: 20.4, transit: 14.1, hours: 18 },
  { id: "CR-23", room: 20.1, transit: 18.8, hours: 6 },
  { id: "CR-31", room: 19.9, transit: 11.7, hours: 24 },
];

export function IncomingCrateAcclimation() {
  const [selected, setSelected] = useState(0);
  const crate = crates[selected]!;
  const delta = useMemo(() => Math.abs(crate.room - crate.transit).toFixed(1), [crate]);
  return (
    <section
      data-fabrik-preview="verified:museum-exhibition-logistics:incoming-crate-acclimation"
      dir="rtl"
      aria-label="خطة تأقلم صناديق الأعمال"
      className="rounded-3xl border border-cyan-300 bg-cyan-950 p-5 text-cyan-50 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-cyan-300">RECEIVING · CLIMATE HOLD</p>
          <h2 className="text-3xl font-black">تأقلم قبل الفتح</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-xl bg-cyan-200 px-4 py-2 font-bold text-cyan-950"
        >
          {crate.id}: فرق {delta}° · انتظار {crate.hours} س
        </output>
      </header>
      <nav className="my-5 flex gap-2 overflow-x-auto" aria-label="اختيار الصندوق">
        {crates.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={`min-h-11 min-w-28 rounded-full border px-4 font-bold focus-visible:ring-4 focus-visible:ring-cyan-300 ${selected === index ? "bg-white text-cyan-950" : "border-cyan-600"}`}
          >
            {item.id}
          </button>
        ))}
      </nav>
      <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr]">
        <article className="rounded-2xl bg-cyan-900 p-4">
          <span>قراءة النقل</span>
          <strong className="block text-4xl">{crate.transit}°</strong>
          <small>مسجل البيانات داخل الصندوق</small>
        </article>
        <div aria-hidden="true" className="grid place-items-center text-3xl">
          ←
        </div>
        <article className="rounded-2xl bg-cyan-100 p-4 text-cyan-950">
          <span>قاعة التأقلم</span>
          <strong className="block text-4xl">{crate.room}°</strong>
          <small>قراءة محلية · RH 49%</small>
        </article>
      </div>
      <footer className="mt-4 border-t border-cyan-700 pt-3 text-sm">
        الختم سليم · شاهد الفتح مطلوب · لا فتح قبل انتهاء النافذة
      </footer>
    </section>
  );
}
