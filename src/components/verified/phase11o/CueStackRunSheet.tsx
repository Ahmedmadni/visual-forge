import { useState } from "react";

const cues = [
  { code: "LX-42", dept: "إضاءة", label: "غروب الساحة" },
  { code: "SND-18", dept: "صوت", label: "دقات البرج" },
  { code: "FLY-7", dept: "رفع", label: "نزول الجسر" },
  { code: "VID-12", dept: "فيديو", label: "خريطة المدينة" },
];

export function CueStackRunSheet() {
  const [index, setIndex] = useState(0);
  const [standby, setStandby] = useState(false);
  const current = cues[index]!;
  return (
    <section
      data-fabrik-preview="verified:live-theatre-operations:cue-stack-run-sheet"
      dir="rtl"
      aria-label="ورقة تشغيل الإشارات"
      className="w-full overflow-hidden rounded-xl border-4 border-black bg-zinc-950 text-white motion-reduce:[&_*]:transition-none"
    >
      <header className="flex items-center justify-between border-b-4 border-lime-300 p-4">
        <div>
          <p className="font-mono text-xs text-lime-300">SHOW CONTROL · ACT II</p>
          <h2 className="text-2xl font-black">تتابع الإشارات الحي</h2>
        </div>
        <strong className="text-3xl text-lime-300">
          {index + 1}/{cues.length}
        </strong>
      </header>
      <div className="grid md:grid-cols-[1fr_240px]">
        <ol className="divide-y divide-zinc-700 p-4">
          {cues.map((cue, cueIndex) => (
            <li
              key={cue.code}
              className={`grid grid-cols-[72px_1fr_auto] items-center gap-3 p-3 ${cueIndex === index ? "bg-lime-300 text-black" : cueIndex < index ? "text-zinc-500" : ""}`}
            >
              <strong className="font-mono">{cue.code}</strong>
              <span>
                <b className="block">{cue.label}</b>
                <small>{cue.dept}</small>
              </span>
              <span>
                {cueIndex < index
                  ? "تم"
                  : cueIndex === index
                    ? standby
                      ? "STANDBY"
                      : "التالي"
                    : "معلّق"}
              </span>
            </li>
          ))}
        </ol>
        <aside className="flex flex-col gap-3 border-r border-zinc-700 p-4">
          <p className="text-sm text-zinc-400">الإشارة الحالية</p>
          <strong className="text-4xl text-lime-300">{current.code}</strong>
          <button
            type="button"
            onClick={() => setStandby(true)}
            className="min-h-11 border-2 border-lime-300 px-3 font-bold focus-visible:outline focus-visible:outline-4 focus-visible:outline-white"
          >
            استعداد
          </button>
          <button
            type="button"
            disabled={!standby}
            onClick={() => {
              setIndex((value) => Math.min(value + 1, cues.length - 1));
              setStandby(false);
            }}
            className="min-h-14 bg-red-600 px-3 text-xl font-black disabled:opacity-40 focus-visible:outline focus-visible:outline-4 focus-visible:outline-white"
          >
            GO
          </button>
        </aside>
      </div>
      <output aria-live="polite" className="block bg-lime-300 p-3 font-bold text-black">
        {standby ? `${current.code} على الاستعداد.` : `التالي ${current.code}: ${current.label}.`}
      </output>
    </section>
  );
}
