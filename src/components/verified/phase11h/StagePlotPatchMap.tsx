import { useState } from "react";

const elements = [
  { id: "vox", label: "غناء", x: 52, y: 26, input: "IN-01", power: "P-A" },
  { id: "keys", label: "مفاتيح", x: 24, y: 54, input: "DI-03/04", power: "P-B" },
  { id: "drums", label: "طبول", x: 74, y: 58, input: "IN-09–16", power: "P-C" },
];

export function StagePlotPatchMap() {
  const [selected, setSelected] = useState(elements[0]!.id);
  const [assignments, setAssignments] = useState(
    Object.fromEntries(elements.map((item) => [item.id, item.power])),
  );
  const active = elements.find((item) => item.id === selected)!;
  return (
    <section
      data-fabrik-preview="verified:live-event-production-operations:stage-plot-patch-map"
      dir="rtl"
      aria-label="مخطط المنصة والتوصيلات"
      className="grid w-full overflow-hidden rounded-2xl border-2 border-indigo-900 bg-indigo-50 text-indigo-950 motion-reduce:[&_*]:transition-none lg:grid-cols-[1fr_16rem]"
    >
      <div className="p-4">
        <header className="mb-3 flex items-center justify-between">
          <div>
            <p className="font-mono text-xs text-indigo-600">STAGE · 12×8M</p>
            <h2 className="text-2xl font-black">خريطة المنصة</h2>
          </div>
          <span className="rounded-full bg-indigo-950 px-3 py-2 text-xs text-white">
            ممر طوارئ 1.2م
          </span>
        </header>
        <div className="relative aspect-[16/8] overflow-hidden rounded-xl border-2 border-indigo-300 bg-white [background-image:linear-gradient(#c7d2fe_1px,transparent_1px),linear-gradient(90deg,#c7d2fe_1px,transparent_1px)] [background-size:24px_24px]">
          <div className="absolute inset-x-0 bottom-2 mx-auto w-3/4 border-b-8 border-rose-400 text-center text-xs text-rose-700">
            حافة المنصة
          </div>
          {elements.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected === item.id}
              onClick={() => setSelected(item.id)}
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
              className="absolute min-h-11 min-w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-indigo-950 bg-amber-300 px-3 text-xs font-black shadow-md focus-visible:ring-4 focus-visible:ring-rose-400"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <aside className="border-t-2 border-indigo-900 bg-indigo-950 p-4 text-white lg:border-r-2 lg:border-t-0">
        <p className="text-xs text-indigo-200">العنصر المحدد</p>
        <h3 className="mb-4 text-xl font-bold">{active.label}</h3>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-indigo-300">مدخل الصوت</dt>
            <dd className="font-mono">{active.input}</dd>
          </div>
          <div>
            <dt className="text-indigo-300">نقطة الطاقة</dt>
            <dd>{assignments[active.id]}</dd>
          </div>
        </dl>
        <label className="mt-5 block text-sm">
          إعادة تعيين الطاقة
          <select
            value={assignments[active.id]}
            onChange={(event) =>
              setAssignments((current) => ({ ...current, [active.id]: event.target.value }))
            }
            className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-indigo-950 focus-visible:ring-4 focus-visible:ring-amber-300"
          >
            <option>P-A</option>
            <option>P-B</option>
            <option>P-C</option>
          </select>
        </label>
        <output
          aria-live="polite"
          className="mt-4 block rounded-lg border border-indigo-500 p-3 text-xs"
        >
          {active.label}: {active.input} · {assignments[active.id]} — مسودة محلية
        </output>
      </aside>
    </section>
  );
}
