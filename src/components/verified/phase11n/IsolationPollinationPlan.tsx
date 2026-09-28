import { useState } from "react";

const sectors = ["شمال", "شرق", "جنوب", "غرب"];

export function IsolationPollinationPlan() {
  const [sector, setSector] = useState("شمال");
  return (
    <section
      data-fabrik-preview="verified:seed-breeding-production:isolation-pollination-plan"
      dir="rtl"
      aria-label="خطة العزل والتلقيح"
      className="rounded-3xl border-2 border-sky-900 bg-sky-50 p-5 text-sky-950 motion-reduce:transition-none"
    >
      <header>
        <p className="font-mono text-xs text-sky-700">BLOCK P-18 · WIND NW 11 KM/H</p>
        <h2 className="text-3xl font-black">نافذة التلقيح داخل حزام العزل</h2>
      </header>
      <div className="mt-5 grid items-center gap-5 md:grid-cols-[1fr_auto]">
        <div className="grid grid-cols-2 gap-3" role="group" aria-label="قطاعات حزام العزل">
          {sectors.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSector(item)}
              aria-pressed={sector === item}
              className={`min-h-16 rounded-full border-2 px-4 font-bold focus-visible:ring-4 focus-visible:ring-cyan-400 ${sector === item ? "border-sky-950 bg-sky-950 text-white" : "border-sky-300 bg-white"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="relative mx-auto flex size-48 items-center justify-center rounded-full border-[18px] border-cyan-300 bg-white shadow-inner">
          <div className="flex size-24 items-center justify-center rounded-full bg-amber-300 text-center font-black">
            الأبوين
            <br />
            P18 × L4
          </div>
          <span className="absolute -top-3 rounded-full bg-sky-950 px-3 py-1 text-xs text-white">
            600 م عزل
          </span>
        </div>
      </div>
      <output aria-live="polite" className="mt-5 block rounded-2xl bg-cyan-100 p-4 font-bold">
        القطاع المحدد: {sector} · فحص نباتات خارج النوع الساعة 06:30 قبل إطلاق حبوب اللقاح.
      </output>
    </section>
  );
}
