import { useState } from "react";

const checks = ["الكمية والكراتين", "القياسات الحرجة", "المظهر والتشطيب", "الملصق والتعبئة"];
export function ShipmentAqlRelease() {
  const [passed, setPassed] = useState<boolean[]>([true, true, false, false]);
  const toggle = (index: number) =>
    setPassed((current) => current.map((value, item) => (item === index ? !value : value)));
  const ready = passed.every(Boolean);
  return (
    <section
      data-fabrik-preview="verified:fashion-garment-production:shipment-aql-release"
      dir="rtl"
      aria-label="إفراج شحنة وفق فحص AQL"
      className="rounded-3xl border-4 border-emerald-950 bg-emerald-50 p-5 text-emerald-950 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs">PO 88014 · 1,250 PCS · AQL 2.5</p>
          <h2 className="text-3xl font-black">لا يغادر الكرتون قبل العينة</h2>
        </div>
        <output
          aria-live="polite"
          className={`rounded-xl px-4 py-2 font-black ${ready ? "bg-emerald-700 text-white" : "bg-yellow-300"}`}
        >
          {ready ? "جاهزة للإفراج" : `معلّقة · ${passed.filter(Boolean).length}/4`}
        </output>
      </header>
      <fieldset className="mt-5 grid gap-3 md:grid-cols-2">
        <legend className="sr-only">بنود الإفراج</legend>
        {checks.map((check, index) => (
          <label
            key={check}
            className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 font-bold ${passed[index] ? "border-emerald-700 bg-white" : "border-yellow-500 bg-yellow-50"}`}
          >
            <input
              type="checkbox"
              checked={passed[index]}
              onChange={() => toggle(index)}
              className="size-6 accent-emerald-700 focus-visible:ring-4 focus-visible:ring-emerald-400"
            />
            {check}
          </label>
        ))}
      </fieldset>
      <footer className="mt-5 grid grid-cols-3 gap-2 text-center text-sm">
        <span className="rounded-xl bg-white p-3">عينة 80</span>
        <span className="rounded-xl bg-white p-3">قبول 5</span>
        <span className="rounded-xl bg-white p-3">رفض 6</span>
      </footer>
    </section>
  );
}
