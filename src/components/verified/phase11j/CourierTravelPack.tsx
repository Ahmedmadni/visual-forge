import { useState } from "react";

const documents = [
  { id: "authority", label: "تفويض التعامل", critical: true },
  { id: "itinerary", label: "خط السير والحجز", critical: false },
  { id: "customs", label: "نسخة أوراق الجمارك", critical: false },
  { id: "contacts", label: "جهات طوارئ المرسل والمستقبل", critical: true },
];

export function CourierTravelPack() {
  const [checked, setChecked] = useState<string[]>([]);
  const criticalReady = documents
    .filter((item) => item.critical)
    .every((item) => checked.includes(item.id));
  const toggle = (id: string) =>
    setChecked((value) =>
      value.includes(id) ? value.filter((item) => item !== id) : [...value, id],
    );
  return (
    <section
      data-fabrik-preview="verified:museum-exhibition-logistics:courier-travel-pack"
      dir="rtl"
      aria-label="حزمة سفر مندوب الإعارة"
      className="rounded-3xl bg-indigo-950 p-5 text-indigo-50 motion-reduce:transition-none"
    >
      <header className="grid gap-3 border-b border-indigo-700 pb-4 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-xs text-indigo-300">COURIER PACK · LHR → RUH</p>
          <h2 className="text-3xl font-black">ملف السفر المحمول</h2>
        </div>
        <div className="rounded-2xl bg-indigo-800 px-4 py-2">
          <span className="block text-xs">موعد فحص الحالة</span>
          <strong>26 سبتمبر · 09:30</strong>
        </div>
      </header>
      <fieldset className="my-5 grid gap-3 sm:grid-cols-2">
        <legend className="sr-only">مستندات الحزمة</legend>
        {documents.map((document) => (
          <label
            key={document.id}
            className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border border-indigo-600 bg-indigo-900 p-3 focus-within:ring-4 focus-within:ring-indigo-300"
          >
            <input
              type="checkbox"
              checked={checked.includes(document.id)}
              onChange={() => toggle(document.id)}
              className="h-6 w-6 accent-amber-300"
            />
            <span>
              <strong className="block">{document.label}</strong>
              {document.critical && <small className="text-amber-300">ضروري للإفراج</small>}
            </span>
          </label>
        ))}
      </fieldset>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 text-indigo-950">
        <output aria-live="polite" className="font-bold">
          {criticalReady
            ? "اكتملت سلطة المندوب وخطة التواصل."
            : "الحزمة محجوبة حتى اكتمال الوثائق الحرجة."}
        </output>
        <button
          type="button"
          disabled={!criticalReady}
          className="min-h-12 rounded-xl bg-amber-300 px-5 font-black focus-visible:ring-4 focus-visible:ring-indigo-500 disabled:bg-slate-300"
        >
          إفراج محلي للحزمة
        </button>
      </div>
    </section>
  );
}
