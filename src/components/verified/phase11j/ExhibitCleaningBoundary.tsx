import { useMemo, useState } from "react";

const surfaces = [
  { name: "زجاج الواجهة", distance: "0 سم", approved: ["قطعة ألياف", "ماء منزوع الأملاح"] },
  { name: "قاعدة العرض", distance: "15 سم", approved: ["فرشاة ناعمة"] },
  { name: "أرضية حول العمل", distance: "60 سم", approved: ["ممسحة جافة"] },
];
const materials = ["قطعة ألياف", "ماء منزوع الأملاح", "فرشاة ناعمة", "ممسحة جافة", "منظف تجاري"];

export function ExhibitCleaningBoundary() {
  const [surface, setSurface] = useState(0);
  const [material, setMaterial] = useState(materials[0]!);
  const rule = surfaces[surface]!;
  const allowed = useMemo(() => rule.approved.includes(material), [material, rule]);
  return (
    <section
      data-fabrik-preview="verified:museum-exhibition-logistics:exhibit-cleaning-boundary"
      dir="rtl"
      aria-label="حدود تنظيف المعرض"
      className="rounded-3xl border-4 border-lime-950 bg-lime-50 p-5 text-lime-950 motion-reduce:transition-none"
    >
      <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
        <aside>
          <p className="text-xs font-black uppercase">CLEANING BOUNDARY</p>
          <h2 className="mb-4 text-3xl font-black">ماذا يمكن تنظيفه؟</h2>
          <div className="space-y-2">
            {surfaces.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={surface === index}
                onClick={() => setSurface(index)}
                className={`min-h-12 w-full rounded-xl border-2 px-4 text-right font-bold focus-visible:ring-4 focus-visible:ring-lime-500 ${surface === index ? "bg-lime-950 text-white" : "bg-white"}`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </aside>
        <article className="rounded-[2rem] bg-white p-5 shadow-[8px_8px_0_#1a2e05]">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-black">{rule.name}</h3>
            <span className="rounded-full bg-lime-200 px-3 py-1 text-sm font-bold">
              ابتعاد {rule.distance}
            </span>
          </div>
          <label className="mt-5 block font-bold" htmlFor="cleaning-material">
            مادة أو أداة التنظيف
          </label>
          <select
            id="cleaning-material"
            value={material}
            onChange={(event) => setMaterial(event.target.value)}
            className="mt-2 min-h-12 w-full rounded-xl border-2 border-lime-950 bg-white px-3 focus-visible:ring-4 focus-visible:ring-lime-500"
          >
            {materials.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <output
            aria-live="polite"
            className={`mt-4 block rounded-xl p-4 font-black ${allowed ? "bg-emerald-100 text-emerald-900" : "bg-red-100 text-red-900"}`}
          >
            {allowed
              ? `مسموح: ${material} ضمن هذه الحدود.`
              : `محظور: ${material}؛ اطلب مراجعة المرمم.`}
          </output>
          <p className="mt-3 text-sm">منطقة المرمم فقط: سطح العمل، الملصقات، وأجزاء التثبيت.</p>
        </article>
      </div>
    </section>
  );
}
