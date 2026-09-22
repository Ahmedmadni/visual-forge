import { useState } from "react";

const targets = [
  { id: "M42", name: "سديم الجبار", window: "19:40–22:10", color: "bg-cyan-300" },
  { id: "J-17", name: "مشتري", window: "22:20–01:30", color: "bg-amber-300" },
  { id: "NGC 224", name: "مجرة أندروميدا", window: "01:40–04:20", color: "bg-fuchsia-300" },
];

const hours = ["20:00", "21:00", "22:00", "23:00", "00:00", "01:00"];

export function ObservatoryNightPlanner() {
  const [selected, setSelected] = useState(targets[0]!.id);
  const [plan, setPlan] = useState<Record<string, string>>({ "20:00": "M42", "23:00": "J-17" });
  const [message, setMessage] = useState("اختر هدفًا ثم ساعة متاحة لإضافته إلى الخطة المحلية.");

  const assign = (hour: string) => {
    setPlan((current) => ({ ...current, [hour]: selected }));
    setMessage(`أُسند ${selected} إلى نافذة ${hour} محليًا.`);
  };

  return (
    <section
      data-fabrik-preview="verified:astronomy-observatory-operations:observatory-night-planner"
      dir="rtl"
      aria-label="مخطط ليلة الرصد"
      className="w-full rounded-3xl bg-[#07111f] p-4 text-slate-100 motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-col gap-3 border-b border-cyan-300/30 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-cyan-300">
            غرفة القبة / خطة تدريبية محلية
          </p>
          <h2 className="mt-2 text-2xl font-black">خريطة ليلة الرصد</h2>
          <p className="mt-1 text-sm text-slate-300">
            اربط الأهداف بنوافذ زمنية من دون إرسال أي حجز عام.
          </p>
        </div>
        <span className="w-fit rounded-full border border-cyan-300/40 px-3 py-1 text-xs">
          الشفق ينتهي 19:34
        </span>
      </header>

      <div className="mt-5 grid gap-5 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <fieldset className="rounded-2xl bg-white/5 p-4">
          <legend className="px-2 text-sm font-bold">الأهداف المرئية</legend>
          <div className="mt-2 space-y-3">
            {targets.map((target) => (
              <label
                key={target.id}
                className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border p-3 ${selected === target.id ? "border-cyan-300 bg-cyan-300/10" : "border-white/15"}`}
              >
                <input
                  type="radio"
                  name="night-target"
                  value={target.id}
                  checked={selected === target.id}
                  onChange={() => setSelected(target.id)}
                  className="size-5 accent-cyan-300"
                />
                <span className={`size-3 rounded-full ${target.color}`} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <strong className="block">{target.name}</strong>
                  <small className="text-slate-400">
                    {target.id} · {target.window}
                  </small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="rounded-2xl border border-white/15 bg-slate-950/60 p-4">
          <div className="grid grid-cols-[4rem_repeat(3,minmax(3.5rem,1fr))] gap-2 text-xs text-slate-400">
            <span>الوقت</span>
            <span>شرق</span>
            <span>الذروة</span>
            <span>غرب</span>
          </div>
          <div className="mt-3 space-y-2">
            {hours.map((hour, index) => {
              const target = targets.find((item) => item.id === plan[hour]);
              return (
                <div key={hour} className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-2">
                  <span className="text-sm tabular-nums text-slate-300">{hour}</span>
                  <button
                    type="button"
                    onClick={() => assign(hour)}
                    aria-label={`${hour}: ${target ? target.name : "نافذة متاحة"}`}
                    className={`min-h-11 rounded-lg border px-3 text-right text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${target ? `${target.color} border-transparent text-slate-950` : "border-dashed border-white/30 hover:border-cyan-300"}`}
                    style={{ marginInlineStart: `${index * 4}%`, width: `${100 - index * 4}%` }}
                  >
                    {target ? `${target.id} · ${target.name}` : "＋ إضافة الهدف المحدد"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <output aria-live="polite" className="mt-4 block min-h-6 text-sm text-cyan-200">
        {message}
      </output>
    </section>
  );
}
