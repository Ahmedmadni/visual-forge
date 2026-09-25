import { useState } from "react";
const checks = ["كثافة الأسود", "توازن الرمادي", "لون العلامة", "تفاصيل الظلال"];
export function PressProofApproval() {
  const [passed, setPassed] = useState([true, false, false, false]);
  return (
    <section
      data-fabrik-preview="verified:publishing-print-production:press-proof-approval"
      dir="rtl"
      aria-label="اعتماد بروفة المطبعة"
      className="rounded-3xl border-4 border-red-950 bg-red-50 p-5 text-red-950 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs">PRESS 2 · SHEET 0042</p>
          <h2 className="text-3xl font-black">وقّع الورقة التي ستصبح المعيار</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-full bg-red-950 px-4 py-2 font-bold text-white"
        >
          {passed.filter(Boolean).length}/4
        </output>
      </header>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {checks.map((check, index) => (
          <button
            key={check}
            type="button"
            aria-pressed={passed[index]}
            onClick={() =>
              setPassed((items) => items.map((item, i) => (i === index ? !item : item)))
            }
            className={`min-h-16 rounded-2xl border-2 p-3 font-bold focus-visible:ring-4 focus-visible:ring-red-300 ${passed[index] ? "border-emerald-700 bg-white" : "border-red-300"}`}
          >
            {check} · {passed[index] ? "مطابق" : "راجع"}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm">السرعة 8,200 ورقة/س · تسلسل الحبر KCMY · الإضاءة D50.</p>
    </section>
  );
}
