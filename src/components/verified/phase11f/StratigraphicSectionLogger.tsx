import { useState } from "react";

type Bed = { id: number; thickness: number; lithology: string; contact: string };
const initial: Bed[] = [
  { id: 1, thickness: 120, lithology: "حجر رملي دقيق", contact: "حاد" },
  { id: 2, thickness: 70, lithology: "طفل صفائحي", contact: "تدريجي" },
];

export function StratigraphicSectionLogger() {
  const [beds, setBeds] = useState(initial);
  const [thickness, setThickness] = useState(50);
  const [lithology, setLithology] = useState("حجر جيري");
  const [contact, setContact] = useState("حاد");
  const [notice, setNotice] = useState("المقطع الميداني مثال محلي قابل للتعديل.");
  const total = beds.reduce((sum, bed) => sum + bed.thickness, 0);
  return (
    <section
      data-fabrik-preview="verified:geology-field-operations:stratigraphic-section-logger"
      dir="rtl"
      aria-label="سجل مقطع طبقي مقاس"
      className="w-full rounded-2xl border border-stone-300 bg-[#f8f3e8] p-4 text-stone-900 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-stone-400 pb-3">
        <div>
          <p className="font-mono text-xs text-stone-600">SECTION GS-14 / FIELD LOG</p>
          <h2 className="text-xl font-bold">بناء المقطع الطبقي</h2>
        </div>
        <strong className="rounded-lg bg-stone-800 px-3 py-2 text-white">
          السمك الكلي {total} سم
        </strong>
      </header>
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_13rem]">
        <div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (
                !lithology.trim() ||
                !Number.isInteger(thickness) ||
                thickness < 1 ||
                thickness > 1000
              ) {
                setNotice("أدخل صخرًا وسمكًا صحيحًا بين 1 و1000 سم.");
                return;
              }
              const id = Math.max(0, ...beds.map((bed) => bed.id)) + 1;
              setBeds((current) => [
                ...current,
                { id, thickness, lithology: lithology.trim(), contact },
              ]);
              setNotice(`أضيف السرير ${id} بسمك ${thickness} سم.`);
            }}
            className="grid gap-2 rounded-xl bg-white p-3 sm:grid-cols-[1fr_8rem_8rem_auto]"
          >
            <label className="text-xs">
              الصخر
              <input
                value={lithology}
                onChange={(event) => setLithology(event.target.value)}
                className="mt-1 min-h-11 w-full rounded-lg border border-stone-300 px-3 focus-visible:ring-2 focus-visible:ring-stone-700"
              />
            </label>
            <label className="text-xs">
              السمك سم
              <input
                type="number"
                min="1"
                max="1000"
                value={thickness}
                onChange={(event) => setThickness(Number(event.target.value))}
                className="mt-1 min-h-11 w-full rounded-lg border border-stone-300 px-3 focus-visible:ring-2 focus-visible:ring-stone-700"
              />
            </label>
            <label className="text-xs">
              الحد
              <select
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                className="mt-1 min-h-11 w-full rounded-lg border border-stone-300 px-2 focus-visible:ring-2 focus-visible:ring-stone-700"
              >
                <option>حاد</option>
                <option>تدريجي</option>
                <option>متعرّج</option>
              </select>
            </label>
            <button
              type="submit"
              className="min-h-11 self-end rounded-lg bg-stone-800 px-4 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950"
            >
              إضافة سرير
            </button>
          </form>
          <ol className="mt-3 space-y-2">
            {beds.map((bed, index) => (
              <li
                key={bed.id}
                className="grid grid-cols-[3rem_1fr_auto] items-center gap-2 rounded-lg border border-stone-300 bg-white p-2"
              >
                <span className="grid size-10 place-items-center rounded bg-stone-700 font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <strong className="block text-sm">{bed.lithology}</strong>
                  <small>
                    {bed.thickness} سم · حد {bed.contact} · المنسوب الأعلى{" "}
                    {beds.slice(0, index + 1).reduce((sum, item) => sum + item.thickness, 0)} سم
                  </small>
                </div>
                <button
                  type="button"
                  aria-label={`حذف السرير ${index + 1}`}
                  onClick={() => {
                    setBeds((current) => current.filter((item) => item.id !== bed.id));
                    setNotice(`حُذف السرير ${index + 1} وأعيد حساب المقطع.`);
                  }}
                  className="min-h-11 rounded-lg border border-stone-400 px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-700"
                >
                  حذف
                </button>
              </li>
            ))}
          </ol>
        </div>
        <aside
          className="flex min-h-64 flex-col-reverse overflow-hidden rounded-xl border border-stone-500 bg-white p-2"
          aria-label="عمود طبقي مبسط"
        >
          {beds.map((bed, index) => (
            <div
              key={bed.id}
              className={`grid place-items-center border-t border-stone-700 px-1 text-center text-[10px] ${index % 3 === 0 ? "bg-amber-200" : index % 3 === 1 ? "bg-slate-300" : "bg-orange-200"}`}
              style={{ minHeight: `${Math.max(30, bed.thickness / 2)}px` }}
            >
              {bed.lithology}
            </div>
          ))}
        </aside>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm">
        {notice}
      </output>
    </section>
  );
}
