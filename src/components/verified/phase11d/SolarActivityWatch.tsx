import { useMemo, useState } from "react";

const cells = Array.from({ length: 16 }, (_, index) => index);

export function SolarActivityWatch() {
  const [active, setActive] = useState<number[]>([2, 6, 11]);
  const [polarity, setPolarity] = useState<"mixed" | "simple">("mixed");
  const risk = useMemo(
    () =>
      active.length >= 5 && polarity === "mixed" ? "مرتفع" : active.length >= 3 ? "متوسط" : "منخفض",
    [active, polarity],
  );
  const toggle = (cell: number) =>
    setActive((current) =>
      current.includes(cell) ? current.filter((item) => item !== cell) : [...current, cell],
    );

  return (
    <section
      data-fabrik-preview="verified:astronomy-observatory-operations:solar-activity-watch"
      dir="rtl"
      aria-label="مراقبة النشاط الشمسي"
      className="w-full rounded-2xl bg-[#fff1cf] p-4 text-[#3b1e10] motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-col gap-3 border-b-4 border-orange-600 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black text-orange-700">مناوبة الشمس / مثال رصد محلي</p>
          <h2 className="mt-1 text-2xl font-black">لوحة مناطق النشاط</h2>
          <p className="mt-1 text-sm">لوّن الخلايا ذات البقع ثم صنّف قطبية المنطقة.</p>
        </div>
        <div className="rounded-xl bg-orange-600 px-5 py-3 text-center text-white">
          <span className="block text-xs">خطر التوهج</span>
          <strong className="text-2xl">{risk}</strong>
        </div>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(17rem,0.8fr)_minmax(0,1.2fr)]">
        <div
          className="mx-auto aspect-square w-full max-w-sm rounded-full border-[14px] border-orange-400 bg-yellow-300 p-10 shadow-inner"
          aria-label="قرص شمسي مقسم إلى 16 خلية"
        >
          <div className="grid size-full grid-cols-4 gap-2">
            {cells.map((cell) => (
              <button
                key={cell}
                type="button"
                onClick={() => toggle(cell)}
                aria-pressed={active.includes(cell)}
                aria-label={`الخلية ${cell + 1}`}
                className={`min-h-11 rounded-full border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 ${active.includes(cell) ? "border-red-900 bg-red-700" : "border-amber-500 bg-yellow-100/70"}`}
              />
            ))}
          </div>
        </div>
        <aside className="rounded-2xl border-2 border-orange-600 bg-white/70 p-5">
          <h3 className="text-lg font-black">تصنيف المنطقة</h3>
          <p className="mt-1 text-sm">{active.length} خلايا نشطة في الرسم المحلي.</p>
          <fieldset className="mt-5">
            <legend className="text-sm font-bold">بنية القطبية</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <label
                className={`flex min-h-14 items-center gap-2 rounded-xl border-2 p-3 ${polarity === "simple" ? "border-orange-600" : "border-stone-300"}`}
              >
                <input
                  type="radio"
                  name="polarity"
                  checked={polarity === "simple"}
                  onChange={() => setPolarity("simple")}
                  className="size-5 accent-orange-600"
                />
                بسيطة / مستقرة
              </label>
              <label
                className={`flex min-h-14 items-center gap-2 rounded-xl border-2 p-3 ${polarity === "mixed" ? "border-orange-600" : "border-stone-300"}`}
              >
                <input
                  type="radio"
                  name="polarity"
                  checked={polarity === "mixed"}
                  onChange={() => setPolarity("mixed")}
                  className="size-5 accent-orange-600"
                />
                مختلطة / معقدة
              </label>
            </div>
          </fieldset>
          <output
            aria-live="polite"
            className="mt-5 block rounded-xl bg-[#3b1e10] p-4 text-sm font-bold text-white"
          >
            التقدير التدريبي: خطر {risk}. لا يصدر هذا المثال نشرة طقس فضائي عامة.
          </output>
        </aside>
      </div>
    </section>
  );
}
