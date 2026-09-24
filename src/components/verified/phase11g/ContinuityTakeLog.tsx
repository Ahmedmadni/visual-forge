import { useState } from "react";

const takes = [
  {
    id: 3,
    prop: "الكوب في اليد اليمنى",
    wardrobe: "الوشاح مغلق",
    direction: "نظر يسار",
    note: "توقف قبل السطر",
  },
  {
    id: 4,
    prop: "الكوب على الطاولة",
    wardrobe: "الوشاح مفتوح",
    direction: "نظر يسار",
    note: "الإيقاع مكتمل",
  },
  {
    id: 5,
    prop: "الكوب في اليد اليمنى",
    wardrobe: "الوشاح مغلق",
    direction: "نظر يمين",
    note: "صوت عابر",
  },
];

export function ContinuityTakeLog() {
  const [preferred, setPreferred] = useState(4);
  const [handoff, setHandoff] = useState(false);
  const selected = takes.find((take) => take.id === preferred)!;
  return (
    <section
      data-fabrik-preview="verified:film-production-operations:continuity-take-log"
      dir="rtl"
      aria-label="سجل استمرارية اللقطات"
      className="w-full rounded-2xl border border-rose-300 bg-[#fff7f8] p-4 text-rose-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="border-b border-rose-300 pb-3">
        <p className="text-xs font-black text-rose-600">CONTINUITY · SCENE 21C</p>
        <h2 className="text-2xl font-bold">مرجع الاستمرارية بين اللقطات</h2>
      </header>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-[680px] w-full border-separate border-spacing-y-2 text-sm">
          <thead>
            <tr>
              <th>المفضل</th>
              <th>اللقطة</th>
              <th>الإكسسوار</th>
              <th>الملابس</th>
              <th>اتجاه النظر</th>
              <th>ملاحظة</th>
            </tr>
          </thead>
          <tbody>
            {takes.map((take) => (
              <tr key={take.id} className={preferred === take.id ? "bg-rose-200" : "bg-white"}>
                <td className="rounded-r-xl p-3 text-center">
                  <input
                    aria-label={`اختيار اللقطة ${take.id} مرجعًا`}
                    type="radio"
                    name="preferred-take"
                    checked={preferred === take.id}
                    onChange={() => {
                      setPreferred(take.id);
                      setHandoff(false);
                    }}
                    className="size-5 accent-rose-700"
                  />
                </td>
                <th>Take {take.id}</th>
                <td>{take.prop}</td>
                <td>{take.wardrobe}</td>
                <td>{take.direction}</td>
                <td className="rounded-l-xl p-3">{take.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <aside className="mt-4 grid gap-3 rounded-xl bg-rose-950 p-4 text-rose-50 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xs text-rose-200">المرجع المثبت</p>
          <strong>
            اللقطة {selected.id}: {selected.prop}
          </strong>
          <p className="mt-1 text-sm">
            {selected.wardrobe} · {selected.direction}
          </p>
        </div>
        <button
          type="button"
          aria-pressed={handoff}
          onClick={() => setHandoff((current) => !current)}
          className="min-h-11 rounded-lg border border-rose-300 px-4 focus-visible:ring-2 focus-visible:ring-white"
        >
          {handoff ? "إلغاء تجهيز التسليم" : "تجهيز تسليم المونتاج"}
        </button>
      </aside>
      <output aria-live="polite" className="mt-3 block text-sm">
        اللقطة {preferred} هي مرجع الاستمرارية{handoff ? "؛ جُهز ملخص محلي للتسليم." : "."}
      </output>
    </section>
  );
}
