import { useState } from "react";

const cues = [
  { code: "LX-01", name: "إضاءة الافتتاح", team: "إضاءة" },
  { code: "PB-02", name: "مقطع البداية", team: "تشغيل" },
  { code: "ST-03", name: "دخول المؤدي", team: "مسرح" },
  { code: "LX-04", name: "تعتيم الانتقال", team: "إضاءة" },
] as const;

export function LiveCueSequencer() {
  const [position, setPosition] = useState(0);
  const [notice, setNotice] = useState("بروفة محلية؛ الإشارات لا تتحكم بمعدات العرض.");
  const current = cues[position];
  return (
    <section
      data-fabrik-preview="verified:audio-production-operations:live-cue-sequencer"
      dir="rtl"
      aria-label="تسلسل إشارات العرض"
      className="w-full overflow-hidden rounded-2xl border border-red-500 bg-[#160e12] text-white motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-center justify-between gap-2 bg-red-700 px-4 py-3">
        <div>
          <p className="font-mono text-xs">SHOW CONTROL / بروفة</p>
          <h2 className="text-xl font-bold">تسلسل إشارات العرض</h2>
        </div>
        <span className="font-mono text-sm">
          {position} / {cues.length} مكتملة
        </span>
      </header>
      <div className="grid gap-3 p-4 lg:grid-cols-[1fr_1fr_1fr]">
        <div className="rounded-lg border border-red-900 p-3">
          <h3 className="text-xs text-red-300">المنجزة</h3>
          <ol className="mt-2 space-y-1">
            {cues.slice(0, position).map((cue) => (
              <li key={cue.code} className="rounded bg-white/10 p-2 text-xs">
                ✓ {cue.code} · {cue.name}
              </li>
            ))}
          </ol>
          {position === 0 && <p className="mt-3 text-sm text-slate-400">لا إشارات منجزة.</p>}
        </div>
        <div className="rounded-lg border-2 border-red-400 bg-red-950 p-4">
          <h3 className="text-xs text-red-200">الإشارة الحالية</h3>
          {current ? (
            <>
              <strong className="mt-4 block font-mono text-2xl">{current.code}</strong>
              <p className="mt-1 text-lg font-bold">{current.name}</p>
              <span className="text-xs text-red-200">الفريق: {current.team}</span>
            </>
          ) : (
            <p className="mt-5 font-bold">انتهى التسلسل</p>
          )}
          <button
            type="button"
            disabled={!current}
            onClick={() => {
              setPosition((value) => value + 1);
              setNotice(
                `اكتملت ${current?.name}؛ الإشارة التالية ${cues[position + 1]?.name ?? "نهاية البروفة"}.`,
              );
            }}
            className="mt-5 min-h-11 w-full rounded-lg bg-white px-3 font-bold text-red-950 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
          >
            تنفيذ الإشارة التالية
          </button>
        </div>
        <div className="rounded-lg border border-red-900 p-3">
          <h3 className="text-xs text-red-300">القادمة</h3>
          <ul className="mt-2 space-y-1">
            {cues.slice(position + 1).map((cue) => (
              <li key={cue.code} className="border-b border-red-900 py-2 text-xs">
                {cue.code} · {cue.name}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setPosition(0);
              setNotice("أُعيدت البروفة إلى البداية.");
            }}
            className="mt-4 min-h-11 w-full rounded-lg border border-red-400 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
          >
            إعادة البروفة
          </button>
        </div>
      </div>
      <output aria-live="polite" className="block border-t border-red-900 p-3 text-sm">
        {notice}
      </output>
    </section>
  );
}
