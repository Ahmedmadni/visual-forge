import { useState } from "react";

const patterns = [
  {
    id: "cardioid",
    label: "قلبي",
    use: "عزل خلفي للمغني الفردي",
    orientation: "وجّه مقدمة الميكروفون نحو المؤدي وأبعد ظهره عن المراقب.",
  },
  {
    id: "omni",
    label: "شامل",
    use: "التقاط مجموعة حول الميكروفون",
    orientation: "ضع المجموعة على مسافات متقاربة حول الميكروفون، مع غرفة هادئة.",
  },
  {
    id: "figure-eight",
    label: "ثماني",
    use: "حوار متقابل مع رفض الجانبين",
    orientation: "ضع المتحدثين وجهاً لوجه على المحورين، والمصادر المزعجة على الجانبين.",
  },
] as const;

export function MicrophonePickupPlanner() {
  const [pattern, setPattern] = useState<(typeof patterns)[number]["id"]>("cardioid");
  const [monitor, setMonitor] = useState(false);
  const selected = patterns.find((item) => item.id === pattern) ?? patterns[0];
  return (
    <section
      data-fabrik-preview="verified:audio-production-operations:microphone-pickup-planner"
      dir="rtl"
      aria-label="تخطيط التقاط الميكروفون"
      className="w-full rounded-2xl border border-teal-200 bg-[#f3faf8] p-4 text-teal-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="border-b border-teal-200 pb-3">
        <p className="text-xs font-bold tracking-wider text-teal-700">MIC / PICKUP PLAN</p>
        <h2 className="text-xl font-bold">اختر نمط الالتقاط قبل وضع الميكروفون</h2>
      </header>
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.2fr]">
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-bold">النمط القطبي</legend>
          {patterns.map((item) => (
            <label
              key={item.id}
              className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border p-3 focus-within:ring-2 focus-within:ring-teal-700 ${pattern === item.id ? "border-teal-600 bg-white" : "border-teal-100 bg-teal-50"}`}
            >
              <input
                type="radio"
                name="pickup-pattern"
                value={item.id}
                checked={pattern === item.id}
                onChange={() => setPattern(item.id)}
                className="size-5 accent-teal-700"
              />
              <span>
                <strong className="block text-sm">{item.label}</strong>
                <small className="text-xs text-teal-700">{item.use}</small>
              </span>
            </label>
          ))}
        </fieldset>
        <div className="rounded-xl bg-teal-950 p-4 text-teal-50">
          <p className="text-xs text-teal-200">ترتيب موصى به للتجربة</p>
          <strong className="mt-2 block text-lg">{selected.label}</strong>
          <p className="mt-3 min-h-20 text-sm leading-7">{selected.orientation}</p>
          <button
            type="button"
            aria-pressed={monitor}
            onClick={() => setMonitor((current) => !current)}
            className="min-h-11 rounded-lg border border-teal-300 px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {monitor ? "إخفاء فحص المراقبة" : "إظهار فحص المراقبة"}
          </button>
          {monitor && (
            <p className="mt-3 rounded-lg bg-teal-800 p-3 text-xs">
              استمع عبر السماعات للتحقق من التسرب والصدى قبل تثبيت الموضع. هذا مخطط محلي، وليس
              قياسًا صوتيًا حيًا.
            </p>
          )}
        </div>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm">
        النمط المحدد: {selected.label}. {monitor ? "فحص المراقبة ظاهر." : "فحص المراقبة مخفي."}
      </output>
    </section>
  );
}
