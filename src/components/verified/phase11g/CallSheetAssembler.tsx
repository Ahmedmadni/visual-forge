import { useState } from "react";

type Block = { id: string; time: string; title: string; place: string };
const initial: Block[] = [
  { id: "B1", time: "06:30", title: "تجهيز الشارع", place: "السوق القديم" },
  { id: "B2", time: "08:10", title: "مشاهد 21–23", place: "المقهى" },
  { id: "B3", time: "13:00", title: "استراحة الطعام", place: "قاعدة الوحدة" },
];

export function CallSheetAssembler() {
  const [blocks, setBlocks] = useState(initial);
  const [ack, setAck] = useState<string[]>(["التصوير"]);
  const move = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= blocks.length) return;
    setBlocks((current) => {
      const next = [...current];
      [next[index], next[target]] = [next[target]!, next[index]!];
      return next;
    });
  };
  return (
    <section
      data-fabrik-preview="verified:film-production-operations:call-sheet-assembler"
      dir="rtl"
      aria-label="منشئ ورقة نداء"
      className="w-full rounded-2xl bg-slate-950 p-4 text-slate-100 motion-reduce:[&_*]:transition-none"
    >
      <header className="grid gap-3 border-b border-slate-700 pb-4 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xs font-bold text-cyan-300">CALL SHEET · DAY 06</p>
          <h2 className="text-2xl font-bold">يوم تصوير السوق</h2>
          <p className="text-sm text-slate-300">الأربعاء 23 سبتمبر · شروق 05:51</p>
        </div>
        <div className="rounded-xl bg-cyan-300 p-3 text-center text-slate-950">
          <strong className="block text-xl">06:00</strong>
          <span className="text-xs">نداء الطاقم العام</span>
        </div>
      </header>
      <ol className="mt-4 space-y-2">
        {blocks.map((block, index) => (
          <li
            key={block.id}
            className="grid gap-2 rounded-xl border border-slate-700 bg-slate-900 p-3 sm:grid-cols-[4rem_1fr_auto]"
          >
            <time className="font-mono text-cyan-300">{block.time}</time>
            <div>
              <strong>
                {index + 1}. {block.title}
              </strong>
              <p className="text-xs text-slate-400">{block.place}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label={`رفع ${block.title}`}
                disabled={index === 0}
                onClick={() => move(index, -1)}
                className="min-h-11 min-w-11 rounded-lg border border-slate-600 disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`خفض ${block.title}`}
                disabled={index === blocks.length - 1}
                onClick={() => move(index, 1)}
                className="min-h-11 min-w-11 rounded-lg border border-slate-600 disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                ↓
              </button>
            </div>
          </li>
        ))}
      </ol>
      <fieldset className="mt-4 flex flex-wrap gap-2">
        <legend className="mb-2 w-full text-sm font-bold">إقرارات محلية — لا رسائل مرسلة</legend>
        {["الإخراج", "التصوير", "الصوت"].map((team) => (
          <label
            key={team}
            className="flex min-h-11 items-center gap-2 rounded-lg bg-slate-800 px-3"
          >
            <input
              type="checkbox"
              checked={ack.includes(team)}
              onChange={() =>
                setAck((current) =>
                  current.includes(team)
                    ? current.filter((item) => item !== team)
                    : [...current, team],
                )
              }
            />
            {team}
          </label>
        ))}
      </fieldset>
      <output aria-live="polite" className="mt-3 block text-sm text-cyan-200">
        ترتيب اليوم: {blocks.map((item) => item.id).join(" ← ")} · {ack.length} إقرار محلي.
      </output>
    </section>
  );
}
