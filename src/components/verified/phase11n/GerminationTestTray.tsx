import { useState } from "react";

export function GerminationTestTray() {
  const [normal, setNormal] = useState(78);
  const abnormal = 9;
  const dead = 100 - normal - abnormal;
  return (
    <section
      data-fabrik-preview="verified:seed-breeding-production:germination-test-tray"
      dir="rtl"
      aria-label="صينية اختبار الإنبات"
      className="rounded-3xl bg-stone-900 p-5 text-stone-50 motion-reduce:transition-none"
    >
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-amber-300">LOT 26-041 · DAY 7/7</p>
          <h2 className="text-3xl font-black">عدّ البادرات دون فقد موضعها</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-xl bg-amber-300 px-5 py-3 text-2xl font-black text-stone-950"
        >
          {normal}% طبيعي
        </output>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <div
          className="grid grid-cols-10 gap-1 rounded-2xl bg-stone-700 p-3"
          aria-label="مئة موضع بذرة"
        >
          {Array.from({ length: 100 }, (_, index) => (
            <span
              key={index}
              className={`aspect-square rounded-full ${index < normal ? "bg-emerald-400" : index < normal + abnormal ? "bg-amber-400" : "bg-stone-400"}`}
            />
          ))}
        </div>
        <div className="grid gap-2">
          <button
            type="button"
            onClick={() => setNormal((value) => Math.min(91, value + 1))}
            className="min-h-14 rounded-2xl bg-emerald-400 px-4 font-bold text-emerald-950 focus-visible:ring-4 focus-visible:ring-white"
          >
            + بادرة طبيعية
          </button>
          <button
            type="button"
            onClick={() => setNormal((value) => Math.max(0, value - 1))}
            className="min-h-14 rounded-2xl border border-stone-500 px-4 font-bold focus-visible:ring-4 focus-visible:ring-amber-300"
          >
            تصحيح العدّ −1
          </button>
          <dl className="grid grid-cols-2 gap-2 rounded-2xl bg-stone-800 p-4 text-center">
            <div>
              <dt className="text-xs">غير طبيعية</dt>
              <dd className="text-2xl font-black">{abnormal}</dd>
            </div>
            <div>
              <dt className="text-xs">ميتة</dt>
              <dd className="text-2xl font-black">{dead}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
