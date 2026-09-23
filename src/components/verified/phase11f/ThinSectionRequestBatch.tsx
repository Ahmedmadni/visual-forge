import { useState } from "react";

const samples = [
  { id: "RK-041", rock: "بازلت وسادي", orientation: "معلّم" },
  { id: "RK-052", rock: "نايس حبيبي", orientation: "غير معلّم" },
  { id: "RK-067", rock: "حجر جيري أحفوري", orientation: "معلّم" },
  { id: "RK-071", rock: "جرانوديوريت", orientation: "معلّم" },
] as const;
const treatments = ["سماكة قياسية 30 μm", "تشريب بالراتنج", "صبغة كربونات", "قطع موجه"] as const;

export function ThinSectionRequestBatch() {
  const [selected, setSelected] = useState<string[]>(["RK-041"]);
  const [options, setOptions] = useState<string[]>([treatments[0]]);
  const [submitted, setSubmitted] = useState(false);
  return (
    <section
      data-fabrik-preview="verified:geology-field-operations:thin-section-request-batch"
      dir="rtl"
      aria-label="دفعة طلب شرائح صخرية رقيقة"
      className="w-full rounded-2xl border border-purple-200 bg-[#faf7ff] p-4 text-purple-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4">
        <p className="text-xs font-bold tracking-widest text-purple-600">
          PETROGRAPHY / PREPARATION
        </p>
        <h2 className="text-xl font-bold">تجهيز دفعة الشرائح الرقيقة</h2>
        <p className="text-xs text-purple-700">طلب محلي توضيحي لا يرسل عينات إلى مختبر.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
        <fieldset className="rounded-xl border border-purple-200 bg-white p-3">
          <legend className="px-2 font-bold">العينات المتاحة</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {samples.map((sample) => (
              <label
                key={sample.id}
                className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-lg border p-3 focus-within:ring-2 focus-within:ring-purple-700 ${selected.includes(sample.id) ? "border-purple-600 bg-purple-50" : "border-purple-200"}`}
              >
                <input
                  type="checkbox"
                  checked={selected.includes(sample.id)}
                  onChange={(event) => {
                    setSelected((items) =>
                      event.target.checked
                        ? [...items, sample.id]
                        : items.filter((id) => id !== sample.id),
                    );
                    setSubmitted(false);
                  }}
                  className="size-5 accent-purple-700"
                />
                <span>
                  <strong className="block text-sm">{sample.id}</strong>
                  <small>
                    {sample.rock} · {sample.orientation}
                  </small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <aside className="rounded-xl bg-purple-950 p-4 text-white">
          <h3 className="font-bold">مواصفات التحضير</h3>
          <div className="mt-3 space-y-2">
            {treatments.map((treatment) => (
              <label
                key={treatment}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-purple-700 px-2 focus-within:ring-2 focus-within:ring-white"
              >
                <input
                  type="checkbox"
                  checked={options.includes(treatment)}
                  onChange={(event) => {
                    setOptions((items) =>
                      event.target.checked
                        ? [...items, treatment]
                        : items.filter((item) => item !== treatment),
                    );
                    setSubmitted(false);
                  }}
                  className="size-5 accent-fuchsia-300"
                />
                <span className="text-xs">{treatment}</span>
              </label>
            ))}
          </div>
        </aside>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-purple-300 bg-white p-3">
        <div className="text-sm">
          <strong>{selected.length} عينات</strong>
          <span className="mx-2 text-purple-300">|</span>
          {options.length} مواصفات
        </div>
        <button
          type="button"
          disabled={!selected.length || !options.length}
          onClick={() => setSubmitted(true)}
          className="min-h-11 rounded-lg bg-purple-700 px-4 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-950 disabled:opacity-40"
        >
          إنشاء الطلب المحلي
        </button>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm">
        {submitted
          ? `أنشئت دفعة محلية من ${selected.join("، ")}؛ يلزم اعتماد المختبر خارج هذا المثال.`
          : selected.length
            ? "راجع اتجاه العينة ومواصفات التحضير قبل الإنشاء."
            : "اختر عينة واحدة على الأقل."}
      </output>
    </section>
  );
}
