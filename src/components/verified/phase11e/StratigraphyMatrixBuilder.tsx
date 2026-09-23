import { useMemo, useState } from "react";

const contexts = ["001 ردم سطحي", "014 جدار", "022 أرضية", "031 حفرة"];

export function StratigraphyMatrixBuilder() {
  const [links, setLinks] = useState<[number, number][]>([
    [0, 1],
    [1, 2],
  ]);
  const [upper, setUpper] = useState(0);
  const [lower, setLower] = useState(1);
  const invalid = upper === lower || links.some(([a, b]) => a === upper && b === lower);
  const levels = useMemo(
    () => contexts.map((_, index) => links.filter(([, b]) => b === index).length),
    [links],
  );
  const add = () => {
    if (!invalid) setLinks((current) => [...current, [upper, lower]]);
  };
  return (
    <section
      data-fabrik-preview="verified:archaeology-field-operations:stratigraphy-matrix-builder"
      dir="rtl"
      aria-label="منشئ مصفوفة طبقية"
      className="w-full rounded-3xl bg-[#15251f] p-4 text-white motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="border-b border-emerald-300/40 pb-4">
        <p className="text-xs font-bold text-emerald-300">علاقات هاريس / مثال محلي</p>
        <h2 className="mt-1 text-2xl font-black">مصفوفة التعاقب الطبقي</h2>
        <p className="mt-1 text-sm text-emerald-100">
          اربط السياق الأعلى بالسياق الذي يسبقه زمنيًا.
        </p>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="rounded-2xl bg-white/5 p-4">
          <ol className="space-y-3">
            {contexts.map((context, index) => (
              <li
                key={context}
                className="grid grid-cols-[3rem_1fr] items-center gap-3"
                style={{ marginInlineStart: `${levels[index]! * 8}%` }}
              >
                <span className="grid size-11 place-items-center rounded-full bg-emerald-300 font-black text-emerald-950">
                  {index + 1}
                </span>
                <div className="rounded-xl border border-white/20 bg-[#20382f] p-3">
                  <strong>{context}</strong>
                  <small className="mt-1 block text-emerald-200">
                    {links.filter(([, b]) => b === index).length} علاقات أعلى منه
                  </small>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside className="rounded-2xl bg-emerald-50 p-5 text-emerald-950">
          <h3 className="font-black">إضافة علاقة</h3>
          <label className="mt-4 block text-sm font-bold">
            الأعلى
            <select
              value={upper}
              onChange={(e) => setUpper(Number(e.target.value))}
              className="mt-2 min-h-11 w-full rounded-lg border px-3"
            >
              {contexts.map((item, index) => (
                <option key={item} value={index}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="mt-3 block text-sm font-bold">
            الأقدم
            <select
              value={lower}
              onChange={(e) => setLower(Number(e.target.value))}
              className="mt-2 min-h-11 w-full rounded-lg border px-3"
            >
              {contexts.map((item, index) => (
                <option key={item} value={index}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            disabled={invalid}
            onClick={add}
            className="mt-5 min-h-11 w-full rounded-lg bg-emerald-800 px-4 font-black text-white disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-950"
          >
            إضافة للمصفوفة
          </button>
          <output aria-live="polite" className="mt-3 block min-h-10 text-sm font-bold">
            {invalid
              ? "اختر علاقة جديدة بين سياقين مختلفين."
              : `جاهز لربط ${contexts[upper]} فوق ${contexts[lower]}.`}
          </output>
        </aside>
      </div>
    </section>
  );
}
