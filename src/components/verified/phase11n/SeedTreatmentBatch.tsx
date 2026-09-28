import { useState } from "react";

export function SeedTreatmentBatch() {
  const [dose, setDose] = useState(240);
  const [released, setReleased] = useState(false);
  return (
    <section
      data-fabrik-preview="verified:seed-breeding-production:seed-treatment-batch"
      dir="rtl"
      aria-label="دفعة معاملة البذور"
      className="rounded-3xl bg-orange-500 p-5 text-orange-950 motion-reduce:transition-none"
    >
      <div className="grid gap-5 md:grid-cols-[1fr_220px]">
        <div>
          <p className="font-mono text-xs">TREATER T-04 · LOT S26091 · 8,000 KG</p>
          <h2 className="text-3xl font-black">الجرعة مرتبطة بوزن الدفعة والمعايرة</h2>
          <label className="mt-6 block rounded-2xl bg-orange-100 p-4 font-bold">
            جرعة المستحضر: {dose} مل/100 كغ
            <input
              type="range"
              min="180"
              max="300"
              step="10"
              value={dose}
              onChange={(event) => {
                setDose(Number(event.target.value));
                setReleased(false);
              }}
              className="mt-3 min-h-11 w-full accent-orange-950 focus-visible:ring-4 focus-visible:ring-white"
            />
          </label>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <span className="rounded-xl bg-white p-3">
              <b className="block text-xl">{((dose * 80) / 1000).toFixed(1)} ل</b>إجمالي
            </span>
            <span className="rounded-xl bg-white p-3">
              <b className="block text-xl">98%</b>تغطية
            </span>
            <span className="rounded-xl bg-white p-3">
              <b className="block text-xl">12 د</b>تجفيف
            </span>
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-3xl bg-orange-950 p-5 text-orange-50">
          <div>
            <p className="text-xs text-orange-300">تحقق قبل الإفراج</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>✓ رقم التشغيلة</li>
              <li>✓ معايرة المضخة</li>
              <li>✓ لون التغطية</li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() => setReleased((value) => !value)}
            aria-pressed={released}
            className="mt-5 min-h-14 rounded-2xl bg-orange-200 px-4 font-black text-orange-950 focus-visible:ring-4 focus-visible:ring-white"
          >
            {released ? "ألغِ الإفراج" : "أفرج عن الدفعة"}
          </button>
        </div>
      </div>
      <output aria-live="polite" className="mt-4 block font-bold">
        {released ? `مفرج عنها بجرعة ${dose} مل/100 كغ` : "الدفعة محجوزة حتى اعتماد المشغل"}
      </output>
    </section>
  );
}
