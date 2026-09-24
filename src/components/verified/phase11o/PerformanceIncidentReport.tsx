import { useState, type FormEvent } from "react";

export function PerformanceIncidentReport() {
  const [severity, setSeverity] = useState("متوسط");
  const [note, setNote] = useState("انزلاق قرب مدخل الخشبة الأيسر");
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (note.trim()) setSubmitted(true);
  };
  return (
    <section
      data-fabrik-preview="verified:live-theatre-operations:performance-incident-report"
      dir="rtl"
      aria-label="تقرير حادث أثناء العرض"
      className="w-full rounded-2xl border-4 border-orange-700 bg-orange-50 text-stone-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3 border-b-4 border-orange-700 p-4">
        <div>
          <p className="font-mono text-xs text-orange-700">INCIDENT · SHOW 24-09</p>
          <h2 className="text-2xl font-black">سجل استجابة العرض</h2>
        </div>
        <span className="rounded-full bg-orange-700 px-4 py-2 font-bold text-white">
          20:47 · الفصل 2
        </span>
      </header>
      <form onSubmit={submit} className="grid gap-4 p-4 md:grid-cols-[1fr_220px]">
        <div>
          <label className="text-sm font-bold">
            وصف واقعي مختصر
            <textarea
              value={note}
              onChange={(event) => {
                setNote(event.target.value);
                setSubmitted(false);
              }}
              className="mt-1 min-h-24 w-full rounded-xl border-2 border-orange-400 bg-white p-3 focus-visible:outline focus-visible:outline-4 focus-visible:outline-orange-300"
            />
          </label>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["منخفض", "متوسط", "عالٍ"].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setSeverity(level)}
                aria-pressed={severity === level}
                className={`min-h-11 rounded-lg border-2 focus-visible:outline focus-visible:outline-4 focus-visible:outline-orange-300 ${severity === level ? "border-orange-700 bg-orange-700 text-white" : "border-orange-300 bg-white"}`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
        <aside className="rounded-xl bg-white p-3">
          <strong>الاستجابة الفورية</strong>
          <ul className="mt-2 list-inside list-disc text-sm">
            <li>تأمين المنطقة</li>
            <li>فحص الشخص</li>
            <li>إبلاغ مدير الخشبة</li>
            {severity === "عالٍ" && <li>تعليق العرض</li>}
          </ul>
          <label className="mt-3 block text-sm">
            مالك المتابعة
            <input
              defaultValue="مدير السلامة"
              className="mt-1 min-h-11 w-full border-2 border-orange-300 px-2"
            />
          </label>
        </aside>
        <button
          type="submit"
          className="min-h-12 rounded-xl bg-stone-950 px-5 font-black text-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-orange-400 md:col-span-2"
        >
          تثبيت إدخال الخط الزمني
        </button>
      </form>
      <output aria-live="polite" className="block bg-orange-700 p-3 font-bold text-white">
        {submitted
          ? `ثُبت التقرير محليًا بدرجة ${severity}؛ النص الأصلي محفوظ.`
          : "أكمل الوصف ثم ثبّت الإدخال المحلي."}
      </output>
    </section>
  );
}
