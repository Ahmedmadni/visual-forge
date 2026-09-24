import { useState } from "react";

const arrivals = [
  { id: "H-27", name: "أسرة النور", reason: "حركة محدودة", wait: 8 },
  { id: "H-31", name: "أسرة سالم", reason: "مترجم لغة إشارة", wait: 14 },
  { id: "H-34", name: "أسرة يارا", reason: "تسجيل اعتيادي", wait: 5 },
];

export function IntakeTriageQueue() {
  const [queue, setQueue] = useState(arrivals);
  const [message, setMessage] = useState("3 أسر تنتظر فرز الوصول المحلي.");
  const promote = (id: string) => {
    setQueue((current) => {
      const item = current.find((entry) => entry.id === id);
      if (!item) return current;
      setMessage(`قُدمت ${item.name} بسبب: ${item.reason}.`);
      return [item, ...current.filter((entry) => entry.id !== id)];
    });
  };
  return (
    <section
      data-fabrik-preview="verified:emergency-shelter-operations:intake-triage-queue"
      dir="rtl"
      aria-label="طابور فرز وصول الأسر"
      className="rounded-[2rem] border-2 border-slate-950 bg-orange-50 p-4 text-slate-950 motion-reduce:scroll-auto"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b-4 border-slate-950 pb-4">
        <div>
          <p className="text-xs font-black tracking-widest text-orange-700">INTAKE · LOCAL</p>
          <h2 className="text-2xl font-black">فرز الوصول</h2>
        </div>
        <output
          aria-live="polite"
          className="max-w-sm rounded-xl bg-slate-950 px-4 py-2 text-sm text-white"
        >
          {message}
        </output>
      </header>
      <ol className="mt-4 grid gap-3">
        {queue.map((item, index) => (
          <li
            key={item.id}
            className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl border-2 border-slate-950 bg-white p-3"
          >
            <b className="grid size-10 place-items-center rounded-full bg-orange-500">
              {index + 1}
            </b>
            <span>
              <strong className="block">
                {item.name} · {item.id}
              </strong>
              <small>
                {item.reason} · انتظار {item.wait} د
              </small>
            </span>
            <button
              type="button"
              onClick={() => promote(item.id)}
              className="min-h-11 rounded-xl bg-slate-950 px-4 font-bold text-white focus-visible:ring-4 focus-visible:ring-orange-500"
            >
              تقديم
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
