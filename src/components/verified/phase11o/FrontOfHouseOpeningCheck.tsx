import { useState } from "react";

const zones = [
  { id: "doors", name: "الأبواب والماسحات", detail: "4 مداخل · 6 ماسحات" },
  { id: "ushers", name: "توزيع المرشدين", detail: "12 موقعًا" },
  { id: "access", name: "المسار الميسر", detail: "مصعد + مقعدان" },
  { id: "late", name: "خطة الدخول المتأخر", detail: "بعد الإشارة LX-3" },
];

export function FrontOfHouseOpeningCheck() {
  const [ready, setReady] = useState<string[]>(["ushers"]);
  const toggle = (id: string) =>
    setReady((items) =>
      items.includes(id) ? items.filter((item) => item !== id) : [...items, id],
    );
  const canOpen = zones.every((zone) => ready.includes(zone.id));
  return (
    <section
      data-fabrik-preview="verified:live-theatre-operations:front-of-house-opening-check"
      dir="rtl"
      aria-label="فحص فتح الصالة"
      className="w-full overflow-hidden rounded-3xl border border-sky-300 bg-sky-50 text-sky-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="grid bg-sky-900 p-5 text-white sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xs text-sky-300">HOUSE OPEN · 18:30</p>
          <h2 className="text-2xl font-black">بوابة جاهزية الجمهور</h2>
        </div>
        <div
          className={`mt-2 rounded-2xl px-5 py-3 text-center sm:mt-0 ${canOpen ? "bg-emerald-300 text-emerald-950" : "bg-amber-300 text-black"}`}
        >
          <strong>{canOpen ? "افتح الأبواب" : "انتظار"}</strong>
          <span className="block text-xs">{ready.length}/4 مناطق</span>
        </div>
      </header>
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        {zones.map((zone) => (
          <button
            key={zone.id}
            type="button"
            onClick={() => toggle(zone.id)}
            aria-pressed={ready.includes(zone.id)}
            className={`min-h-20 rounded-2xl border-2 p-3 text-right focus-visible:outline focus-visible:outline-4 focus-visible:outline-sky-700 ${ready.includes(zone.id) ? "border-emerald-600 bg-emerald-100" : "border-sky-300 bg-white"}`}
          >
            <span className="float-left text-xl">{ready.includes(zone.id) ? "✓" : "○"}</span>
            <strong>{zone.name}</strong>
            <small className="block">{zone.detail}</small>
          </button>
        ))}
      </div>
      <div className="mx-4 mb-4 rounded-xl border border-sky-300 bg-white p-3 text-sm">
        <b>إشعار الجمهور:</b> مؤثر ضوئي متقطع في الفصل الثاني · لا دخان.
      </div>
      <output aria-live="polite" className="block bg-sky-900 p-3 font-bold text-white">
        {canOpen
          ? "المسار الميسر وبقية مناطق الصالة جاهزة للفتح."
          : `تبقى ${zones.length - ready.length} تأكيدات؛ لن تُفتح الصالة.`}
      </output>
    </section>
  );
}
