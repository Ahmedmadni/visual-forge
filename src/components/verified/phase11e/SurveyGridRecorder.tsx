import { useMemo, useState } from "react";

const cells = Array.from({ length: 25 }, (_, index) => ({
  id: `${String.fromCharCode(65 + Math.floor(index / 5))}${(index % 5) + 1}`,
  count: index % 7 === 0 ? 2 : index % 4 === 0 ? 1 : 0,
}));

export function SurveyGridRecorder() {
  const [counts, setCounts] = useState(
    Object.fromEntries(cells.map((cell) => [cell.id, cell.count])),
  );
  const [selected, setSelected] = useState("A1");
  const total = useMemo(
    () => Object.values(counts).reduce((sum, value) => sum + value, 0),
    [counts],
  );
  const adjust = (delta: number) =>
    setCounts((current) => ({
      ...current,
      [selected]: Math.max(0, (current[selected] ?? 0) + delta),
    }));
  return (
    <section
      data-fabrik-preview="verified:archaeology-field-operations:survey-grid-recorder"
      dir="rtl"
      aria-label="مسجل شبكة مسح أثري"
      className="w-full rounded-2xl bg-[#eef4e8] p-4 text-[#18321f] motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-col gap-3 border-b-2 border-green-900 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black text-green-800">مسح سطحي / بيانات تدريبية</p>
          <h2 className="mt-1 text-2xl font-black">شبكة كثافة اللقى</h2>
          <p className="mt-1 text-sm">اختر مربعًا وسجّل عدد اللقى المرئية فيه.</p>
        </div>
        <div className="rounded-xl bg-green-900 px-5 py-3 text-center text-white">
          <span className="block text-xs">إجمالي الشبكة</span>
          <strong className="text-2xl">{total}</strong>
        </div>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(18rem,1fr)_16rem]">
        <div
          className="grid aspect-square max-w-lg grid-cols-5 gap-2"
          role="grid"
          aria-label="شبكة مسح من خمسة في خمسة"
        >
          {cells.map((cell) => {
            const value = counts[cell.id] ?? 0;
            return (
              <button
                key={cell.id}
                type="button"
                role="gridcell"
                aria-selected={selected === cell.id}
                onClick={() => setSelected(cell.id)}
                className={`min-h-11 rounded-lg border-2 font-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-950 ${selected === cell.id ? "border-green-950 bg-amber-300" : value >= 2 ? "border-green-700 bg-green-700 text-white" : value === 1 ? "border-green-500 bg-green-200" : "border-green-300 bg-white"}`}
              >
                <span className="block text-xs">{cell.id}</span>
                <span>{value}</span>
              </button>
            );
          })}
        </div>
        <aside className="rounded-xl border-2 border-green-800 bg-white p-5">
          <p className="text-xs text-green-700">المربع المحدد</p>
          <h3 className="mt-1 text-3xl font-black">{selected}</h3>
          <p className="mt-3 text-sm">
            اللقى المرئية: <strong>{counts[selected]}</strong>
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => adjust(-1)}
              className="min-h-12 rounded-lg border-2 border-green-800 text-xl font-black"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => adjust(1)}
              className="min-h-12 rounded-lg bg-green-800 text-xl font-black text-white"
            >
              ＋
            </button>
          </div>
          <output aria-live="polite" className="mt-4 block min-h-12 text-sm font-bold">
            حُدّث {selected} محليًا إلى {counts[selected]} لقى.
          </output>
        </aside>
      </div>
    </section>
  );
}
