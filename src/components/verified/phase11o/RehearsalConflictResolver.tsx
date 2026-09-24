import { useState } from "react";

const calls = [
  { id: "A", time: "10:00", room: "استوديو أ", work: "الفصل الأول", people: "ليلى · سامر" },
  {
    id: "B",
    time: "10:00",
    room: "قاعة الموسيقى",
    work: "تدريب الأغنية 4",
    people: "سامر · الفرقة",
  },
  { id: "C", time: "13:30", room: "الخشبة", work: "حركة المشهد 7", people: "ليلى · المجموعة" },
];

export function RehearsalConflictResolver() {
  const [moved, setMoved] = useState(false);
  return (
    <section
      data-fabrik-preview="verified:live-theatre-operations:rehearsal-conflict-resolver"
      dir="rtl"
      aria-label="حل تعارضات البروفات"
      className="w-full overflow-hidden rounded-3xl border border-violet-300 bg-violet-50 text-violet-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 bg-violet-950 p-5 text-white">
        <div>
          <p className="text-xs font-bold text-violet-300">الأربعاء · أسبوع التقنية</p>
          <h2 className="text-2xl font-black">مصفوفة تعارض البروفات</h2>
        </div>
        <span className="rounded-full bg-amber-300 px-4 py-2 font-bold text-black">
          {moved ? "لا تعارض" : "تعارض واحد"}
        </span>
      </header>
      <div className="grid gap-3 p-4 md:grid-cols-[160px_1fr]">
        <aside className="rounded-2xl bg-white p-3">
          <strong>النطاق</strong>
          <p className="mt-2 text-sm">غرفتان · 3 مكالمات</p>
          <p className="text-sm">09:30–16:00</p>
        </aside>
        <ol className="space-y-2">
          {calls.map((call) => (
            <li
              key={call.id}
              className={`grid gap-2 rounded-2xl border p-3 sm:grid-cols-[70px_1fr_auto] ${call.id === "B" && !moved ? "border-amber-500 bg-amber-50" : "border-violet-200 bg-white"}`}
            >
              <strong className="text-lg">{call.id === "B" && moved ? "11:15" : call.time}</strong>
              <div>
                <b>{call.work}</b>
                <p className="text-sm">
                  {call.room} · {call.people}
                </p>
              </div>
              {call.id === "B" && (
                <button
                  type="button"
                  onClick={() => setMoved(true)}
                  className="min-h-11 rounded-xl bg-violet-700 px-4 font-bold text-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-300"
                >
                  نقل إلى 11:15
                </button>
              )}
            </li>
          ))}
        </ol>
      </div>
      <output
        aria-live="polite"
        className="block border-t border-violet-300 bg-white p-3 text-sm font-bold"
      >
        {moved
          ? "نُقلت بروفة الأغنية 4 محليًا؛ تحرر سامر من التعارض."
          : "سامر مطلوب في مكالمتين عند 10:00."}
      </output>
    </section>
  );
}
