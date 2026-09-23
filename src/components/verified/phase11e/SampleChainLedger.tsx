import { useState } from "react";
const steps = [
  { place: "المربع B4", by: "سارة", time: "09:20" },
  { place: "وحدة الغسل", by: "خالد", time: "10:05" },
];
export function SampleChainLedger() {
  const [entries, setEntries] = useState(steps);
  const [place, setPlace] = useState("مختبر الموقع");
  return (
    <section
      data-fabrik-preview="verified:archaeology-field-operations:sample-chain-ledger"
      dir="rtl"
      aria-label="سلسلة حيازة عينة"
      className="w-full rounded-2xl bg-[#f4f7fb] p-4 text-slate-900 motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="grid gap-3 border-b-2 border-blue-900 pb-4 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xs font-black text-blue-700">العينة S-009 / سجل تدريبي</p>
          <h2 className="mt-1 text-2xl font-black">سلسلة الحيازة</h2>
          <p className="mt-1 text-sm">أضف انتقالًا متسلسلًا دون تعديل السجلات السابقة.</p>
        </div>
        <code className="self-end rounded-lg bg-blue-950 px-4 py-2 text-blue-100">SEAL · 8F2C</code>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_18rem]">
        <ol className="relative space-y-4 border-r-4 border-blue-300 pr-6">
          {entries.map((entry, index) => (
            <li
              key={`${entry.time}-${index}`}
              className="relative rounded-xl border border-blue-200 bg-white p-4"
            >
              <span className="absolute -right-[2.1rem] top-5 grid size-8 place-items-center rounded-full bg-blue-800 text-sm font-black text-white">
                {index + 1}
              </span>
              <strong>{entry.place}</strong>
              <p className="mt-1 text-sm text-slate-600">
                استلمها {entry.by} · {entry.time}
              </p>
            </li>
          ))}
        </ol>
        <aside className="rounded-xl bg-blue-950 p-5 text-white">
          <label className="block text-sm font-bold">
            الموقع التالي
            <select
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              className="mt-2 min-h-11 w-full rounded-lg bg-white px-3 text-slate-950"
            >
              <option>مختبر الموقع</option>
              <option>مخزن اللقى</option>
              <option>مختبر الجامعة</option>
            </select>
          </label>
          <button
            type="button"
            onClick={() =>
              setEntries((current) => [...current, { place, by: "المشرف المناوب", time: "الآن" }])
            }
            className="mt-5 min-h-11 w-full rounded-lg bg-blue-300 font-black text-blue-950"
          >
            إضافة انتقال
          </button>
          <output aria-live="polite" className="mt-4 block min-h-12 text-sm text-blue-200">
            آخر حيازة: {entries.at(-1)!.place}، بإجمالي {entries.length} محطات.
          </output>
        </aside>
      </div>
    </section>
  );
}
