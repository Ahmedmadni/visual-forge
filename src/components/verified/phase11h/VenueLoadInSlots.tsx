import { useState } from "react";

type Slot = {
  time: string;
  truck: string;
  dock: string;
  crew: string;
  state: "arriving" | "unloading" | "clear";
};

const initial: Slot[] = [
  { time: "08:00", truck: "LX-12 · إضاءة", dock: "A", crew: "طاقم 4", state: "unloading" },
  { time: "08:35", truck: "AU-07 · صوت", dock: "B", crew: "طاقم 3", state: "arriving" },
  { time: "09:10", truck: "ST-03 · منصة", dock: "A", crew: "طاقم 6", state: "arriving" },
];

const labels = { arriving: "في الطريق", unloading: "قيد التفريغ", clear: "غادر الرصيف" };

export function VenueLoadInSlots() {
  const [slots, setSlots] = useState(initial);
  const [message, setMessage] = useState("جدول محلي؛ لا توجد بيانات بوابة أو تتبع مركبات.");
  const advance = (index: number) => {
    setSlots((current) =>
      current.map((slot, slotIndex) =>
        slotIndex === index
          ? { ...slot, state: slot.state === "arriving" ? "unloading" : "clear" }
          : slot,
      ),
    );
    setMessage(
      `حُدثت حالة ${slots[index]!.truck} محليًا، وراجعت تبعية الرصيف ${slots[index]!.dock}.`,
    );
  };
  return (
    <section
      data-fabrik-preview="verified:live-event-production-operations:venue-load-in-slots"
      dir="rtl"
      aria-label="جدول تحميل موقع الفعالية"
      className="w-full overflow-hidden rounded-3xl border border-slate-300 bg-slate-950 text-white motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-700 p-5">
        <div>
          <p className="text-xs font-bold tracking-[.2em] text-cyan-300">LOAD-IN · HALL 4</p>
          <h2 className="text-2xl font-black">نوافذ دخول المركبات</h2>
        </div>
        <div className="rounded-2xl bg-cyan-300 px-4 py-2 text-center text-slate-950">
          <strong className="block text-xl">07:42</strong>
          <span className="text-xs">قبل فتح البوابات 4:18</span>
        </div>
      </header>
      <div className="relative p-4 before:absolute before:bottom-6 before:right-[4.4rem] before:top-6 before:w-px before:bg-slate-700">
        {slots.map((slot, index) => (
          <article
            key={`${slot.time}-${slot.truck}`}
            className="relative mb-3 grid grid-cols-[3.5rem_1fr] gap-3"
          >
            <time className="pt-4 font-mono text-sm text-cyan-300">{slot.time}</time>
            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-3 sm:grid sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-4">
              <div>
                <h3 className="font-bold">{slot.truck}</h3>
                <p className="text-sm text-slate-400">
                  رصيف {slot.dock} · {slot.crew}
                </p>
              </div>
              <span className="my-2 inline-flex rounded-full bg-slate-800 px-3 py-1 text-xs text-cyan-200 sm:my-0">
                {labels[slot.state]}
              </span>
              {slot.state !== "clear" ? (
                <button
                  type="button"
                  onClick={() => advance(index)}
                  className="min-h-11 rounded-xl bg-cyan-300 px-4 font-bold text-slate-950 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  تقدّم الحالة
                </button>
              ) : (
                <span className="text-sm font-bold text-emerald-300">الممر متاح</span>
              )}
            </div>
          </article>
        ))}
      </div>
      <output
        aria-live="polite"
        className="block border-t border-slate-700 bg-slate-900 p-3 text-sm text-cyan-200"
      >
        {message}
      </output>
    </section>
  );
}
