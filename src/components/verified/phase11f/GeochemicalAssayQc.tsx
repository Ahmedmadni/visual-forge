import { useState } from "react";

const controls = [
  { id: "standard", label: "مرجع معتمد CRM-12", detail: "ضمن مجال الاسترداد" },
  { id: "blank", label: "عينة فارغة BLK-04", detail: "أقل من حد الكشف" },
  { id: "duplicate", label: "تكرار DUP-18", detail: "الفرق النسبي مقبول" },
] as const;

export function GeochemicalAssayQc() {
  const [passed, setPassed] = useState<string[]>(["standard"]);
  const [released, setReleased] = useState(false);
  const ready = controls.every((control) => passed.includes(control.id));
  return (
    <section
      data-fabrik-preview="verified:geology-field-operations:geochemical-assay-qc"
      dir="rtl"
      aria-label="مراجعة جودة دفعة تحاليل جيوكيميائية"
      className="w-full rounded-2xl border border-teal-300 bg-[#effcf8] p-4 text-teal-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-2 border-b border-teal-300 pb-3">
        <div>
          <p className="font-mono text-xs text-teal-700">ASSAY RUN AX-309 / QC GATE</p>
          <h2 className="text-xl font-bold">بوابة جودة التحاليل</h2>
        </div>
        <strong
          className={`rounded-xl px-4 py-2 text-sm ${ready ? "bg-emerald-700 text-white" : "bg-amber-300 text-amber-950"}`}
        >
          {passed.length} / {controls.length} ضوابط ناجحة
        </strong>
      </header>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {controls.map((control, index) => {
          const ok = passed.includes(control.id);
          return (
            <article
              key={control.id}
              className={`rounded-xl border-t-4 bg-white p-3 ${ok ? "border-emerald-500" : "border-amber-500"}`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="grid size-9 place-items-center rounded-full bg-teal-900 font-bold text-white">
                  {index + 1}
                </span>
                <span
                  className={`rounded-full px-2 py-1 text-xs ${ok ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}
                >
                  {ok ? "ناجح" : "بحاجة مراجعة"}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold">{control.label}</h3>
              <p className="mt-1 text-xs text-teal-700">{control.detail}</p>
              <button
                type="button"
                aria-pressed={ok}
                onClick={() => {
                  setPassed((items) =>
                    ok ? items.filter((id) => id !== control.id) : [...items, control.id],
                  );
                  setReleased(false);
                }}
                className="mt-4 min-h-11 w-full rounded-lg border border-teal-400 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
              >
                {ok ? "إعادة فتح الفحص" : "تسجيل نجاح محلي"}
              </button>
            </article>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-teal-950 p-3 text-white">
        <div>
          <strong className="block text-sm">دفعة 24 عينة مثال</strong>
          <small className="text-teal-200">لا تتضمن قيم تحاليل حقيقية أو قرار مختبر فعلي.</small>
        </div>
        <button
          type="button"
          disabled={!ready}
          onClick={() => setReleased(true)}
          className="min-h-11 rounded-lg bg-teal-300 px-4 text-sm font-bold text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-40"
        >
          اعتماد المراجعة محليًا
        </button>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm">
        {released
          ? "اجتازت الدفعة بوابة المثال المحلية؛ الاعتماد المختبري الرسمي غير ممثل هنا."
          : ready
            ? "كل الضوابط ناجحة ويمكن اعتماد المراجعة المحلية."
            : `يتبقى ${controls.length - passed.length} من ضوابط الجودة.`}
      </output>
    </section>
  );
}
