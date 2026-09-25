import { useState } from "react";

const checkpoints = [
  { label: "المخزن", note: "العمل مثبت على العربة" },
  { label: "الممر", note: "المسار خالٍ والحواجز مرفوعة" },
  { label: "المصعد", note: "حجز حصري مؤكد" },
  { label: "الحراسة", note: "المرافق حاضر" },
  { label: "القاعة", note: "الحامل ونقطة الاستلام جاهزان" },
];

export function ObjectMovementEscort() {
  const [position, setPosition] = useState(0);
  const done = position === checkpoints.length - 1;
  return (
    <section
      data-fabrik-preview="verified:museum-exhibition-logistics:object-movement-escort"
      dir="rtl"
      aria-label="مرافقة حركة العمل"
      className="rounded-[2rem] bg-stone-950 p-5 text-stone-100 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-400/40 pb-4">
        <div>
          <p className="text-xs font-bold tracking-widest text-amber-300">
            MOVE 07 · TWO-PERSON RULE
          </p>
          <h2 className="text-2xl font-black">مسار نقل عمل داخلي</h2>
        </div>
        <span className="rounded-full bg-amber-300 px-3 py-2 font-bold text-stone-950">
          OBJ-184
        </span>
      </header>
      <ol className="my-5 grid gap-2 sm:grid-cols-5" aria-label="نقاط المسار">
        {checkpoints.map((step, index) => (
          <li
            key={step.label}
            className={`rounded-2xl border p-3 ${index < position ? "border-emerald-500 bg-emerald-950" : index === position ? "border-amber-300 bg-amber-300 text-stone-950" : "border-stone-700"}`}
          >
            <span className="block text-xs">{String(index + 1).padStart(2, "0")}</span>
            <strong>{step.label}</strong>
          </li>
        ))}
      </ol>
      <div className="grid gap-3 rounded-2xl bg-stone-900 p-4 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-sm text-stone-400">التحقق الحالي</p>
          <p className="text-lg font-bold">{checkpoints[position]!.note}</p>
          <output aria-live="polite" className="mt-2 block text-sm text-amber-200">
            {done
              ? "وصل العمل؛ يلزم توقيع شاهد الاستلام."
              : `تبقى ${checkpoints.length - position - 1} نقاط.`}
          </output>
        </div>
        <button
          type="button"
          disabled={done}
          onClick={() => setPosition((value) => Math.min(value + 1, checkpoints.length - 1))}
          className="min-h-12 rounded-xl bg-amber-300 px-5 font-black text-stone-950 focus-visible:ring-4 focus-visible:ring-white disabled:opacity-50"
        >
          {done ? "اكتمل المسار" : "تأكيد وفتح التالية"}
        </button>
      </div>
    </section>
  );
}
