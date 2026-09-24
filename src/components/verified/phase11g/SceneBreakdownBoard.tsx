import { useState } from "react";

const departments = ["طاقم التمثيل", "الإكسسوار", "الملابس", "المركبات", "المؤثرات"];
const scenes = [
  { id: "12A", heading: "داخلي · شقة ليلى · ليل", page: "18⅜" },
  { id: "12B", heading: "خارجي · السطح · ليل", page: "19⅛" },
  { id: "13", heading: "داخلي · المصعد · فجر", page: "20" },
];

export function SceneBreakdownBoard() {
  const [scene, setScene] = useState("12A");
  const [reviewed, setReviewed] = useState<string[]>(["طاقم التمثيل", "الإكسسوار"]);
  const toggle = (name: string) =>
    setReviewed((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );
  return (
    <section
      data-fabrik-preview="verified:film-production-operations:scene-breakdown-board"
      dir="rtl"
      aria-label="لوحة تفكيك المشاهد"
      className="w-full rounded-2xl border border-amber-300 bg-[#fffaf0] p-4 text-stone-900 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-stone-900 pb-3">
        <div>
          <p className="text-xs font-black text-amber-700">SCRIPT / BREAKDOWN</p>
          <h2 className="text-2xl font-black">تفكيك عناصر المشهد</h2>
        </div>
        <strong className="rounded-lg bg-stone-900 px-3 py-2 text-sm text-white">
          {reviewed.length} / {departments.length} مراجعة
        </strong>
      </header>
      <div className="mt-4 grid gap-4 lg:grid-cols-[13rem_1fr]">
        <nav aria-label="المشاهد" className="space-y-2">
          {scenes.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={scene === item.id}
              onClick={() => setScene(item.id)}
              className={`min-h-14 w-full rounded-xl border p-3 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${scene === item.id ? "border-stone-900 bg-amber-200" : "border-amber-200 bg-white"}`}
            >
              <span className="block font-black">مشهد {item.id}</span>
              <small>
                {item.heading} · ص {item.page}
              </small>
            </button>
          ))}
        </nav>
        <div className="rounded-xl border border-amber-200 bg-white p-4">
          <p className="text-sm text-stone-600">المشهد {scene} · النص المرجعي محفوظ دون تعديل</p>
          <p className="mt-3 rounded-lg bg-stone-100 p-3 text-sm leading-7">
            تدخل ليلى وهي تحمل الحقيبة الحمراء. ينطفئ المصباح، ثم يظهر ضوء سيارة من النافذة.
          </p>
          <fieldset className="mt-4 grid gap-2 sm:grid-cols-2">
            <legend className="mb-2 font-bold">أقسام جرى استخراجها</legend>
            {departments.map((name) => (
              <label
                key={name}
                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 ${reviewed.includes(name) ? "border-amber-600 bg-amber-50" : "border-stone-200"}`}
              >
                <input
                  type="checkbox"
                  checked={reviewed.includes(name)}
                  onChange={() => toggle(name)}
                  className="size-5 accent-amber-700"
                />
                <span>{name}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-bold">
        المشهد {scene}: تمت مراجعة {reviewed.length} أقسام محليًا.
      </output>
    </section>
  );
}
