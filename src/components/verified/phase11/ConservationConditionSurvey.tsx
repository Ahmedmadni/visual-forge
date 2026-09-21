import { useState } from "react";

const indicators = ["تمزق الصفحات", "بقع رطوبة", "انفصال الغلاف", "هشاشة الورق"];

export function ConservationConditionSurvey() {
  const [observed, setObserved] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [notice, setNotice] = useState("حدد ما تراه في المادة، ثم احفظ تقريرًا محليًا.");
  const priority = observed.length >= 3 ? "عاجلة" : observed.length ? "مراجعة" : "اعتيادية";
  return (
    <section
      data-fabrik-preview="verified:public-library-operations:conservation-condition-survey"
      dir="rtl"
      aria-label="مسح حالة المقتنى"
      className="w-full rounded-2xl border border-orange-300 bg-stone-100 p-4 text-stone-900 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_12rem]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-800">
            مختبر الحفظ / فحص أولي
          </p>
          <h2 className="mb-4 text-xl font-bold">مسح حالة المقتنى</h2>
          <fieldset className="grid gap-2 sm:grid-cols-2">
            <legend className="mb-2 font-semibold">مؤشرات التلف</legend>
            {indicators.map((indicator, index) => (
              <label
                key={indicator}
                className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-stone-300 bg-white p-3 text-sm focus-within:ring-2 focus-within:ring-orange-700"
              >
                <input
                  type="checkbox"
                  checked={observed.includes(indicator)}
                  onChange={() =>
                    setObserved((current) =>
                      current.includes(indicator)
                        ? current.filter((item) => item !== indicator)
                        : [...current, indicator],
                    )
                  }
                />
                <span className="text-xl" aria-hidden="true">
                  {["◌", "≈", "□", "✳"][index]}
                </span>
                {indicator}
              </label>
            ))}
          </fieldset>
        </div>
        <aside className="flex flex-col justify-between rounded-xl border-2 border-orange-700 bg-orange-50 p-4">
          <div>
            <span className="text-xs">أولوية التدخل</span>
            <strong className="mt-2 block text-2xl">{priority}</strong>
            <p className="mt-2 text-sm">{observed.length} مؤشرات محددة</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSaved([...observed]);
              setNotice(`حُفظ المسح محليًا بأولوية ${priority} و${observed.length} مؤشرات.`);
            }}
            className="mt-4 min-h-11 rounded-lg bg-orange-800 px-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-800"
          >
            حفظ المسح
          </button>
        </aside>
      </div>
      <div className="mt-4 border-t border-stone-300 pt-3 text-sm">
        <strong>آخر تقرير محفوظ:</strong>{" "}
        {saved.length ? saved.join("، ") : "لا توجد مؤشرات محفوظة"}
      </div>
      <output aria-live="polite" className="mt-2 block text-sm">
        {notice}
      </output>
    </section>
  );
}
