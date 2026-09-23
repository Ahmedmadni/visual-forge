import { useState } from "react";
const hazards = [
  { id: "wall", label: "جدار غير مدعّم" },
  { id: "heat", label: "إجهاد حراري" },
  { id: "access", label: "مسار خروج ضيق" },
];
export function TrenchSafetyBriefing() {
  const [resolved, setResolved] = useState<string[]>(["heat"]);
  const [ack, setAck] = useState(false);
  const ready = resolved.length === hazards.length;
  return (
    <section
      data-fabrik-preview="verified:archaeology-field-operations:trench-safety-briefing"
      dir="rtl"
      aria-label="إحاطة سلامة الخندق"
      className="w-full overflow-hidden rounded-2xl border-4 border-[#f6c400] bg-[#111] text-white motion-reduce:[&_*]:transition-none"
    >
      <header className="grid gap-3 bg-[#f6c400] p-5 text-black sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="text-xs font-black tracking-[0.18em]">قبل النزول / تدريب محلي</p>
          <h2 className="mt-1 text-2xl font-black">إحاطة سلامة الخندق T-3</h2>
        </div>
        <strong className="border-4 border-black px-4 py-2 text-xl">
          {resolved.length}/{hazards.length} معالَجة
        </strong>
      </header>
      <div className="grid gap-5 p-5 lg:grid-cols-[1fr_18rem]">
        <div className="space-y-3">
          {hazards.map((hazard, index) => {
            const done = resolved.includes(hazard.id);
            return (
              <button
                key={hazard.id}
                type="button"
                aria-pressed={done}
                onClick={() => {
                  setResolved((current) =>
                    done ? current.filter((item) => item !== hazard.id) : [...current, hazard.id],
                  );
                  setAck(false);
                }}
                className={`flex min-h-16 w-full items-center gap-4 rounded-xl border-2 p-4 text-right ${done ? "border-emerald-400 bg-emerald-950" : "border-[#f6c400] bg-stone-900"}`}
              >
                <span
                  className={`grid size-10 place-items-center rounded-full font-black ${done ? "bg-emerald-400 text-black" : "bg-[#f6c400] text-black"}`}
                >
                  {done ? "✓" : index + 1}
                </span>
                <span>
                  <strong>{hazard.label}</strong>
                  <small className="mt-1 block text-stone-300">
                    {done ? "إجراء السيطرة موثق" : "يتطلب إجراء قبل الدخول"}
                  </small>
                </span>
              </button>
            );
          })}
        </div>
        <aside className="rounded-xl border-2 border-[#f6c400] p-5">
          <h3 className="font-black">تصريح الدخول</h3>
          <p className="mt-2 text-sm text-stone-300">لا يُفعّل حتى معالجة المخاطر الثلاثة.</p>
          <button
            type="button"
            disabled={!ready}
            onClick={() => setAck(true)}
            className="mt-6 min-h-12 w-full bg-[#f6c400] px-4 font-black text-black disabled:opacity-30"
          >
            إقرار الإحاطة
          </button>
          <output
            aria-live="polite"
            className="mt-4 block min-h-12 text-sm font-bold text-yellow-200"
          >
            {ack
              ? "أُقرّت الإحاطة محليًا؛ هذا ليس تصريح دخول حقيقيًا."
              : ready
                ? "كل الضوابط جاهزة للإقرار."
                : "الدخول موقوف في المحاكاة."}
          </output>
        </aside>
      </div>
    </section>
  );
}
