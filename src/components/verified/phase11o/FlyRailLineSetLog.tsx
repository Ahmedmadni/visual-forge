import { useState } from "react";

const initial = [
  { line: "LS-07", use: "جسر القلعة", load: "320 كغ", trim: "7.4 م", checked: false },
  { line: "LS-12", use: "ستارة منتصف", load: "110 كغ", trim: "5.8 م", checked: true },
  { line: "LS-18", use: "ثريا المشهد", load: "86 كغ", trim: "6.2 م", checked: false },
];

export function FlyRailLineSetLog() {
  const [rows, setRows] = useState(initial);
  const inspect = (line: string) =>
    setRows((items) =>
      items.map((item) => (item.line === line ? { ...item, checked: !item.checked } : item)),
    );
  return (
    <section
      data-fabrik-preview="verified:live-theatre-operations:fly-rail-line-set-log"
      dir="rtl"
      aria-label="سجل خطوط الرفع"
      className="w-full overflow-hidden rounded-2xl border-4 border-slate-950 bg-slate-100 text-slate-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3 bg-yellow-300 p-4">
        <div>
          <p className="font-mono text-xs">FLY RAIL · PRE-SHOW INSPECTION</p>
          <h2 className="text-2xl font-black">سجل خطوط الرفع</h2>
        </div>
        <span className="rounded border-2 border-black bg-white px-4 py-2 font-bold">
          القفل: مفتاح محلي
        </span>
      </header>
      <div className="overflow-x-auto">
        <table className="min-w-[620px] w-full text-sm">
          <thead className="bg-slate-950 text-white">
            <tr>
              <th className="p-3 text-right">الخط</th>
              <th className="text-right">الاستخدام</th>
              <th>الحمل</th>
              <th>الارتفاع</th>
              <th>فحص + قفل</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.line} className="border-b-2 border-slate-300">
                <td className="p-3 font-mono font-bold">{row.line}</td>
                <td>{row.use}</td>
                <td className="text-center">{row.load}</td>
                <td className="text-center">{row.trim}</td>
                <td className="p-2 text-center">
                  <button
                    type="button"
                    onClick={() => inspect(row.line)}
                    aria-pressed={row.checked}
                    className={`min-h-11 rounded-lg px-4 font-bold focus-visible:outline focus-visible:outline-4 focus-visible:outline-blue-500 ${row.checked ? "bg-emerald-700 text-white" : "bg-red-100 text-red-900"}`}
                  >
                    {row.checked ? "مفحوص ومقفل" : "يتطلب فحصًا"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <output aria-live="polite" className="block bg-white p-3 font-bold">
        {rows.every((row) => row.checked)
          ? "كل الخطوط الثلاثة مفحوصة ومقفلة."
          : `${rows.filter((row) => !row.checked).length} خطوط غير جاهزة للحركة.`}
      </output>
    </section>
  );
}
