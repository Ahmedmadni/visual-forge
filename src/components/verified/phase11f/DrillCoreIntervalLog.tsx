import { useState } from "react";

type Interval = { id: number; from: number; to: number; lithology: string; recovery: number };
const initial: Interval[] = [
  { id: 1, from: 0, to: 8.5, lithology: "جرانيت متجوى", recovery: 88 },
  { id: 2, from: 8.5, to: 16, lithology: "جرانيت سليم", recovery: 96 },
];

export function DrillCoreIntervalLog() {
  const [intervals, setIntervals] = useState(initial);
  const [from, setFrom] = useState(16);
  const [to, setTo] = useState(22);
  const [lithology, setLithology] = useState("عِرق كوارتز");
  const [recovery, setRecovery] = useState(92);
  const [notice, setNotice] = useState("اللباب مسجل بصورة متصلة حتى عمق 16.0 م.");
  const end = intervals.at(-1)?.to ?? 0;
  return (
    <section
      data-fabrik-preview="verified:geology-field-operations:drill-core-interval-log"
      dir="rtl"
      aria-label="سجل فترات لباب الحفر"
      className="w-full rounded-2xl border border-slate-300 bg-[#f3f5f7] p-4 text-slate-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4 flex flex-wrap justify-between gap-3 border-b border-slate-400 pb-3">
        <div>
          <p className="font-mono text-xs text-slate-600">BOREHOLE BH-07 / CORE BOX 01</p>
          <h2 className="text-xl font-bold">سجل فترات اللباب</h2>
        </div>
        <div className="text-left">
          <strong className="block text-2xl">{end.toFixed(1)} م</strong>
          <small>آخر عمق مسجل</small>
        </div>
      </header>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (from !== end) {
            setNotice(`تبدأ الفترة التالية عند ${end.toFixed(1)} م لتجنب فجوة أو تداخل.`);
            return;
          }
          if (!(to > from) || recovery < 0 || recovery > 100 || !lithology.trim()) {
            setNotice("راجع عمق النهاية والصخر والاسترداد 0–100٪.");
            return;
          }
          const id = Math.max(0, ...intervals.map((item) => item.id)) + 1;
          setIntervals((items) => [
            ...items,
            { id, from, to, lithology: lithology.trim(), recovery },
          ]);
          setFrom(to);
          setTo(Number((to + 5).toFixed(1)));
          setNotice(`أضيفت الفترة ${from.toFixed(1)}–${to.toFixed(1)} م دون فجوة.`);
        }}
        className="grid gap-2 rounded-xl border border-slate-300 bg-white p-3 sm:grid-cols-[6rem_6rem_1fr_7rem_auto]"
      >
        <label className="text-xs">
          من م
          <input
            type="number"
            step="0.1"
            value={from}
            onChange={(event) => setFrom(Number(event.target.value))}
            className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 px-2 focus-visible:ring-2 focus-visible:ring-slate-700"
          />
        </label>
        <label className="text-xs">
          إلى م
          <input
            type="number"
            step="0.1"
            value={to}
            onChange={(event) => setTo(Number(event.target.value))}
            className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 px-2 focus-visible:ring-2 focus-visible:ring-slate-700"
          />
        </label>
        <label className="text-xs">
          الوصف الصخري
          <input
            value={lithology}
            onChange={(event) => setLithology(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 px-2 focus-visible:ring-2 focus-visible:ring-slate-700"
          />
        </label>
        <label className="text-xs">
          الاسترداد ٪
          <input
            type="number"
            min="0"
            max="100"
            value={recovery}
            onChange={(event) => setRecovery(Number(event.target.value))}
            className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 px-2 focus-visible:ring-2 focus-visible:ring-slate-700"
          />
        </label>
        <button
          type="submit"
          className="min-h-11 self-end rounded-lg bg-slate-800 px-4 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950"
        >
          إضافة
        </button>
      </form>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] text-right text-sm">
          <thead>
            <tr className="bg-slate-800 text-white">
              <th className="p-2">الفترة</th>
              <th>الطول</th>
              <th>الوصف</th>
              <th>الاسترداد</th>
              <th>تمثيل الصندوق</th>
            </tr>
          </thead>
          <tbody>
            {intervals.map((interval) => (
              <tr key={interval.id} className="border-b border-slate-300 bg-white">
                <td className="p-2 font-mono">
                  {interval.from.toFixed(1)}–{interval.to.toFixed(1)} م
                </td>
                <td>{(interval.to - interval.from).toFixed(1)} م</td>
                <td>{interval.lithology}</td>
                <td>
                  <span
                    className={`rounded px-2 py-1 text-xs ${interval.recovery >= 90 ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}
                  >
                    {interval.recovery}٪
                  </span>
                </td>
                <td>
                  <div className="h-4 rounded bg-slate-200">
                    <span
                      className="block h-full rounded bg-slate-700"
                      style={{ width: `${interval.recovery}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm">
        {notice}
      </output>
    </section>
  );
}
