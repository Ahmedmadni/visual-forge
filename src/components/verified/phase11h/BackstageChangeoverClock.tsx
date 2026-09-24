import { useState } from "react";

const tasks = [
  "إزالة باكلاين العرض السابق",
  "تثبيت منصات الطبول",
  "فحص خطوط الصوت",
  "تسليم المنصة لمدير الجولة",
];

export function BackstageChangeoverClock() {
  const [minutes, setMinutes] = useState(18);
  const [done, setDone] = useState<Set<number>>(new Set([0]));
  const [running, setRunning] = useState(false);
  const step = () => {
    if (!running) return;
    setMinutes((value) => Math.max(0, value - 1));
  };
  return (
    <section
      data-fabrik-preview="verified:live-event-production-operations:backstage-changeover-clock"
      dir="rtl"
      aria-label="ساعة تبديل الكواليس"
      className="grid w-full overflow-hidden rounded-2xl border-4 border-black bg-yellow-300 text-black motion-reduce:[&_*]:transition-none md:grid-cols-[15rem_1fr]"
    >
      <aside className="flex flex-col items-center justify-center bg-black p-5 text-yellow-300">
        <p className="font-mono text-xs">CHANGEOVER C-06</p>
        <strong className="my-3 text-7xl tabular-nums">{String(minutes).padStart(2, "0")}</strong>
        <span className="text-sm">دقيقة متبقية في البروفة</span>
        <button
          type="button"
          aria-pressed={running}
          onClick={() => setRunning((value) => !value)}
          className="mt-4 min-h-11 w-full rounded-xl bg-yellow-300 px-4 font-black text-black focus-visible:ring-4 focus-visible:ring-white"
        >
          {running ? "إيقاف الساعة" : "بدء الساعة"}
        </button>
        <button
          type="button"
          onClick={step}
          className="mt-2 min-h-11 w-full rounded-xl border-2 border-yellow-300 px-4 font-bold focus-visible:ring-4 focus-visible:ring-white"
        >
          تقدّم دقيقة
        </button>
      </aside>
      <div className="p-4">
        <header className="mb-3">
          <p className="text-xs font-bold">STAGE B · HANDOVER 20:10</p>
          <h2 className="text-2xl font-black">تحويل المنصة بين عرضين</h2>
        </header>
        <ol className="space-y-2">
          {tasks.map((task, index) => {
            const complete = done.has(index);
            return (
              <li
                key={task}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-xl border-2 border-black bg-white p-3"
              >
                <span className="grid size-8 place-items-center rounded-full bg-black font-black text-yellow-300">
                  {index + 1}
                </span>
                <span className={complete ? "line-through opacity-60" : "font-bold"}>{task}</span>
                <button
                  type="button"
                  onClick={() =>
                    setDone((current) => {
                      const next = new Set(current);
                      if (next.has(index)) {
                        next.delete(index);
                      } else {
                        next.add(index);
                      }
                      return next;
                    })
                  }
                  className="min-h-11 rounded-lg border-2 border-black px-3 font-bold focus-visible:ring-4 focus-visible:ring-white"
                >
                  {complete ? "إعادة" : "تم"}
                </button>
              </li>
            );
          })}
        </ol>
        <output aria-live="polite" className="mt-3 block rounded-xl bg-white p-3 text-sm font-bold">
          اكتمل {done.size} من {tasks.length} · هامش البروفة {minutes} دقيقة · التوقيت محلي غير
          متزامن
        </output>
      </div>
    </section>
  );
}
