import { useMemo, useState } from "react";

const spaces = [
  { name: "الغرفة 12", features: ["دخول مستوٍ", "شحن", "هدوء"] },
  { name: "الجناح ب", features: ["دخول مستوٍ", "حيوان خدمة"] },
  { name: "الخيمة 7", features: ["هدوء", "حيوان خدمة"] },
];

export function AccessibleAccommodationMatch() {
  const [need, setNeed] = useState("دخول مستوٍ");
  const matches = useMemo(() => spaces.filter((space) => space.features.includes(need)), [need]);
  return (
    <article
      data-fabrik-preview="verified:emergency-shelter-operations:accessible-accommodation-match"
      dir="rtl"
      aria-label="مطابقة تسهيلات الوصول"
      className="rounded-[2rem] border border-teal-300 bg-teal-50 p-5 text-teal-950 motion-reduce:transform-none"
    >
      <hgroup>
        <p className="font-mono text-xs text-teal-700">ACCESS MATCH · EXPLAINED</p>
        <h2 className="text-2xl font-black">مكان يلائم الاحتياج</h2>
        <p>كل استبعاد ظاهر، ولا توجد مطابقة صامتة.</p>
      </hgroup>
      <fieldset className="mt-5">
        <legend className="mb-2 font-bold">اختر الاحتياج الأساسي</legend>
        <div className="flex flex-wrap gap-2">
          {["دخول مستوٍ", "شحن", "هدوء", "حيوان خدمة"].map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={need === item}
              onClick={() => setNeed(item)}
              className={`min-h-11 rounded-full border px-4 font-bold focus-visible:ring-4 focus-visible:ring-teal-500 ${need === item ? "bg-teal-900 text-white" : "bg-white"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>
      <section className="mt-5 grid gap-3 md:grid-cols-3" aria-label="نتائج المطابقة">
        {spaces.map((space) => {
          const valid = space.features.includes(need);
          return (
            <figure
              key={space.name}
              className={`rounded-2xl border-2 p-4 ${valid ? "border-teal-700 bg-white" : "border-dashed border-slate-300 opacity-70"}`}
            >
              <figcaption className="font-black">{space.name}</figcaption>
              <ul className="mt-2 text-sm">
                {space.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs font-bold">
                {valid ? "متوافق للمراجعة" : `مستبعد: لا يوفر ${need}`}
              </p>
            </figure>
          );
        })}
      </section>
      <output aria-live="polite" className="mt-4 block border-t border-teal-300 pt-3 font-bold">
        {matches.length} مساحة متوافقة مع «{need}».
      </output>
    </article>
  );
}
