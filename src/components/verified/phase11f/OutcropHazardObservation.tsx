import { useState } from "react";

const hazards = ["صخور سائبة", "سقوط من حافة", "انهيال موضعي", "مياه مفاجئة"] as const;
const responses = ["تنبيه الفريق", "تقييد الاقتراب", "إغلاق نقطة الرصد"] as const;

export function OutcropHazardObservation() {
  const [hazard, setHazard] = useState<(typeof hazards)[number]>(hazards[0]);
  const [severity, setSeverity] = useState(2);
  const [response, setResponse] = useState<(typeof responses)[number]>(responses[0]);
  const [evidence, setEvidence] = useState("شظايا حديثة أسفل الوجه الصخري");
  const [saved, setSaved] = useState(false);
  const access =
    response === "إغلاق نقطة الرصد"
      ? "مغلق محليًا"
      : response === "تقييد الاقتراب"
        ? "وصول مقيّد"
        : "وصول مع تنبيه";
  return (
    <section
      data-fabrik-preview="verified:geology-field-operations:outcrop-hazard-observation"
      dir="rtl"
      aria-label="ملاحظة خطر عند مكشف صخري"
      className="w-full rounded-2xl border border-red-300 bg-[#211414] p-4 text-red-50 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-red-800 pb-3">
        <div>
          <p className="text-xs font-bold tracking-widest text-red-300">
            OUTCROP H-22 / FIELD SAFETY
          </p>
          <h2 className="text-xl font-bold">ملاحظة خطر ميداني</h2>
        </div>
        <span className="rounded-lg bg-red-700 px-3 py-2 text-sm">{access}</span>
      </header>
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_14rem]">
        <div>
          <fieldset>
            <legend className="mb-2 text-sm font-bold">نوع الملاحظة</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {hazards.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={hazard === item}
                  onClick={() => {
                    setHazard(item);
                    setSaved(false);
                  }}
                  className={`min-h-11 rounded-lg border px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 ${hazard === item ? "border-red-300 bg-red-800" : "border-red-800 bg-stone-950"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="mt-3 block text-xs">
            الدليل المرصود
            <textarea
              value={evidence}
              onChange={(event) => {
                setEvidence(event.target.value);
                setSaved(false);
              }}
              rows={3}
              className="mt-1 w-full rounded-lg border border-red-800 bg-stone-950 p-3 text-white focus-visible:ring-2 focus-visible:ring-red-300"
            />
          </label>
        </div>
        <aside className="rounded-xl bg-stone-950 p-3">
          <label htmlFor="hazard-severity" className="flex justify-between text-sm">
            <span>شدة الملاحظة</span>
            <strong>{severity} / 3</strong>
          </label>
          <input
            id="hazard-severity"
            type="range"
            min="1"
            max="3"
            value={severity}
            onChange={(event) => {
              setSeverity(Number(event.target.value));
              setSaved(false);
            }}
            className="my-3 w-full accent-red-500"
          />
          <fieldset className="space-y-2">
            <legend className="mb-2 text-sm font-bold">إجراء الوصول</legend>
            {responses.map((item) => (
              <label
                key={item}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-red-900 px-2 focus-within:ring-2 focus-within:ring-red-300"
              >
                <input
                  type="radio"
                  name="hazard-response"
                  checked={response === item}
                  onChange={() => {
                    setResponse(item);
                    setSaved(false);
                  }}
                  className="size-5 accent-red-500"
                />
                <span className="text-xs">{item}</span>
              </label>
            ))}
          </fieldset>
        </aside>
      </div>
      <footer className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!evidence.trim()}
          onClick={() => setSaved(true)}
          className="min-h-11 rounded-lg bg-red-600 px-4 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-40"
        >
          حفظ الملاحظة المحلية
        </button>
        <output aria-live="polite" className="text-sm text-red-200">
          {saved
            ? `حُفظت ملاحظة ${hazard} بدرجة ${severity}، وحالة الوصول: ${access}. لا تمثل حكمًا هندسيًا.`
            : "صف الدليل واختر استجابة وصول مناسبة؛ التقييم هندسيًا خارج هذا المثال."}
        </output>
      </footer>
    </section>
  );
}
