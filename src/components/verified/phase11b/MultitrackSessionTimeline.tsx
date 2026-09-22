import { useState } from "react";

const tracks = [
  { name: "غناء رئيسي", clips: [0, 1, 3], tone: "bg-fuchsia-400" },
  { name: "إيقاع", clips: [0, 2, 3], tone: "bg-amber-400" },
  { name: "أجواء", clips: [1, 2], tone: "bg-cyan-400" },
] as const;

export function MultitrackSessionTimeline() {
  const [measure, setMeasure] = useState(1);
  const [muted, setMuted] = useState<string[]>([]);
  const [notice, setNotice] = useState("اختر ميزانًا أو اكتم مسارًا في جلسة الترتيب المحلية.");
  return (
    <section
      data-fabrik-preview="verified:audio-production-operations:multitrack-session-timeline"
      dir="rtl"
      aria-label="خط زمن تسجيل متعدد المسارات"
      className="w-full overflow-hidden rounded-2xl border border-fuchsia-500 bg-[#151220] text-white motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 p-4">
        <div>
          <p className="text-xs text-fuchsia-300">استوديو / جلسة ترتيب</p>
          <h2 className="text-xl font-bold">خط زمن متعدد المسارات</h2>
        </div>
        <strong className="rounded-full border border-fuchsia-400 px-3 py-1 text-xs">
          الميزان {measure} / 4
        </strong>
      </header>
      <div className="overflow-x-auto p-4">
        <div className="min-w-[480px]">
          <div className="mb-2 grid grid-cols-[7rem_repeat(4,1fr)] gap-1 text-center text-xs">
            <span className="text-start text-slate-400">المسارات</span>
            {[1, 2, 3, 4].map((bar) => (
              <button
                key={bar}
                type="button"
                aria-pressed={measure === bar}
                onClick={() => {
                  setMeasure(bar);
                  setNotice(`انتقل مؤشر القراءة إلى الميزان ${bar}.`);
                }}
                className={`min-h-11 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300 ${measure === bar ? "bg-fuchsia-500 font-bold" : "bg-white/10"}`}
              >
                {bar}
              </button>
            ))}
          </div>
          {tracks.map((track) => (
            <div key={track.name} className="mb-2 grid grid-cols-[7rem_repeat(4,1fr)] gap-1">
              <button
                type="button"
                aria-pressed={muted.includes(track.name)}
                onClick={() => {
                  setMuted((current) =>
                    current.includes(track.name)
                      ? current.filter((name) => name !== track.name)
                      : [...current, track.name],
                  );
                  setNotice(`تغيّرت مراقبة مسار ${track.name} محليًا.`);
                }}
                className="min-h-14 rounded-md border border-white/20 px-2 text-start text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300"
              >
                <span className="block font-semibold">{track.name}</span>
                <span className="text-slate-300">
                  {muted.includes(track.name) ? "مكتوم" : "نشط"}
                </span>
              </button>
              {[0, 1, 2, 3].map((bar) => (
                <div
                  key={bar}
                  className={`flex min-h-14 items-center justify-center rounded-md border border-white/10 ${measure === bar + 1 ? "bg-white/15" : "bg-white/5"}`}
                >
                  {track.clips.includes(bar as never) && (
                    <span
                      className={`h-8 w-[85%] rounded-sm ${track.tone} ${muted.includes(track.name) ? "opacity-30" : "opacity-90"}`}
                      aria-label={`مقطع ${track.name} في الميزان ${bar + 1}`}
                    />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <footer className="flex flex-wrap justify-between gap-2 border-t border-white/15 px-4 py-3 text-xs">
        <span>مسارات مثال · لا يتطلب ملفًا صوتيًا</span>
        <output aria-live="polite">{notice}</output>
      </footer>
    </section>
  );
}
