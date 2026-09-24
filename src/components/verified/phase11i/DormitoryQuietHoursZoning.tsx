import { useState } from "react";

export function DormitoryQuietHoursZoning() {
  const [hour, setHour] = useState(22);
  const conflict = hour < 23;
  return (
    <section
      data-fabrik-preview="verified:emergency-shelter-operations:dormitory-quiet-hours-zoning"
      dir="rtl"
      aria-label="تخطيط مناطق ساعات الهدوء"
      className="rounded-3xl bg-slate-950 p-5 text-white motion-reduce:transition-none"
    >
      <nav className="flex flex-wrap items-center justify-between gap-3" aria-label="ملخص الخطة">
        <span className="rounded-full bg-violet-400 px-4 py-2 font-black text-slate-950">
          ليلة 04
        </span>
        <h2 className="text-2xl font-black">حدود الهدوء في العنابر</h2>
      </nav>
      <div className="mt-5 grid gap-4 lg:grid-cols-[15rem_1fr]">
        <form
          className="rounded-2xl bg-white p-4 text-slate-950"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="quiet-hour" className="font-bold">
            بدء إطفاء الإضاءة: {hour}:00
          </label>
          <input
            id="quiet-hour"
            type="range"
            min="20"
            max="24"
            value={hour}
            onChange={(event) => setHour(Number(event.target.value))}
            className="mt-4 min-h-11 w-full accent-violet-600 focus-visible:ring-4 focus-visible:ring-violet-500"
          />
          <output
            aria-live="polite"
            className={`mt-4 block rounded-xl p-3 text-sm ${conflict ? "bg-amber-100 text-amber-950" : "bg-emerald-100 text-emerald-950"}`}
          >
            {conflict ? "تعارض مع نافذة وصول متأخر حتى 23:00." : "لا تعارضات في الخطة المحلية."}
          </output>
        </form>
        <div className="grid min-h-56 grid-cols-4 overflow-hidden rounded-2xl border border-slate-600">
          <div className="bg-cyan-300 p-3 text-cyan-950">
            <b>طبي</b>
            <small className="block">مراقبة ليلية</small>
          </div>
          <div className="col-span-2 bg-violet-300 p-3 text-violet-950">
            <b>عائلات</b>
            <small className="block">هدوء {hour}:00</small>
          </div>
          <div className="bg-fuchsia-300 p-3 text-fuchsia-950">
            <b>وصول متأخر</b>
            <small className="block">حتى 23:00</small>
          </div>
          <div className="col-span-4 flex items-center justify-center border-t border-slate-600 bg-slate-900 p-3">
            مسار دورية مضاء · 1.5 م
          </div>
        </div>
      </div>
    </section>
  );
}
