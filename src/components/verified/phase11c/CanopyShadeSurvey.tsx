import { useState } from "react";

const levels = [0, 25, 50, 75, 100] as const;
const initial = [25, 50, 75, 50, 0, 25, 75, 100, 25, 50, 50, 75, 0, 25, 50, 75];
const cellStyle = (value: number) =>
  value >= 75
    ? "bg-emerald-800 text-white"
    : value >= 50
      ? "bg-emerald-500 text-white"
      : value >= 25
        ? "bg-lime-300 text-emerald-950"
        : "bg-stone-100 text-stone-700";

export function CanopyShadeSurvey() {
  const [cells, setCells] = useState(initial);
  const [brush, setBrush] = useState<number>(50);
  const [notice, setNotice] = useState(
    "اختر نسبة ظل ثم حدّث مربعات القطاع؛ البيانات محلية توضيحية.",
  );
  const average = Math.round(cells.reduce((sum, value) => sum + value, 0) / cells.length);
  const low = cells.filter((value) => value < 25).length;
  const rowAverages = Array.from({ length: 4 }, (_, row) =>
    Math.round(cells.slice(row * 4, row * 4 + 4).reduce((sum, value) => sum + value, 0) / 4),
  );

  return (
    <section
      data-fabrik-preview="verified:botanical-garden-operations:canopy-shade-survey"
      dir="rtl"
      aria-label="مسح ظل الغطاء الشجري"
      className="w-full rounded-2xl bg-[#eaf1e4] p-4 text-[#173c2b] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-emerald-900/30 pb-4">
        <div>
          <p className="text-xs font-bold tracking-[0.17em] text-emerald-800">
            مسح القطاع / شبكة تدريبية ٤ × ٤
          </p>
          <h2 className="mt-2 text-2xl font-black">خريطة ظل المظلة النباتية</h2>
          <p className="mt-1 text-sm">
            لوّن كل مربع بحسب تقدير تغطية الظل، ثم راجع المناطق المكشوفة.
          </p>
        </div>
        <p className="rounded-xl bg-emerald-950 px-5 py-3 text-center text-white">
          <span className="block text-xs">متوسط القطاع</span>
          <strong className="text-3xl tabular-nums">{average}٪</strong>
        </p>
      </header>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="rounded-2xl border-2 border-emerald-900 bg-white p-4">
          <div className="mb-3 flex justify-between text-xs font-bold">
            <span>شمال القطاع</span>
            <span>٤ أعمدة × ٤ صفوف</span>
          </div>
          <div className="grid grid-cols-4 gap-2" role="group" aria-label="مربعات تقدير الظل">
            {cells.map((value, index) => {
              const row = Math.floor(index / 4) + 1;
              const column = (index % 4) + 1;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    setCells((current) =>
                      current.map((item, itemIndex) => (itemIndex === index ? brush : item)),
                    );
                    setNotice(`مربع الصف ${row}، العمود ${column}: ظل ${brush}٪.`);
                  }}
                  aria-label={`الصف ${row}، العمود ${column}، ظل ${value} بالمئة. اضغط لتطبيق ${brush} بالمئة`}
                  className={`min-h-16 rounded-lg border-2 border-emerald-950/15 text-sm font-bold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-600 ${cellStyle(value)}`}
                >
                  {value}٪
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex justify-between border-t border-emerald-100 pt-3 text-xs">
            <span>غرب</span>
            <span>جنوب القطاع</span>
            <span>شرق</span>
          </div>
        </div>

        <aside className="rounded-2xl bg-[#183e30] p-4 text-white">
          <h3 className="text-lg font-bold">فرشاة التقدير</h3>
          <p className="mt-1 text-xs text-emerald-100">اختر قيمة ثم اضغط مربعًا في الخريطة.</p>
          <div className="mt-4 grid grid-cols-5 gap-1">
            {levels.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setBrush(value)}
                aria-pressed={brush === value}
                className={`min-h-11 rounded-md text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${brush === value ? "bg-orange-300 text-emerald-950" : "border border-white/50 text-white"}`}
              >
                {value}
              </button>
            ))}
          </div>
          <h4 className="mt-6 border-t border-white/20 pt-4 font-bold">متوسط الصفوف</h4>
          <ol className="mt-2 space-y-2">
            {rowAverages.map((value, index) => (
              <li
                key={index}
                className="flex items-center justify-between rounded-lg bg-white/10 px-3 py-2 text-sm"
              >
                <span>صف {index + 1}</span>
                <strong>{value}٪</strong>
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-lg bg-orange-100 p-3 text-sm text-emerald-950">
            {low
              ? `${low} مربعات بلا ظل كافٍ في هذا المثال.`
              : "لا توجد مربعات بأقل من ٢٥٪ ظل في هذا المثال."}
          </p>
        </aside>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-semibold">
        {notice}
      </output>
    </section>
  );
}
