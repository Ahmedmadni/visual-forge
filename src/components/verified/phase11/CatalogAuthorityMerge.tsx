import { useState } from "react";

const candidates = [
  { heading: "نجيب محفوظ، ١٩١١–٢٠٠٦", source: "سجل استنادي محلي", works: 18 },
  { heading: "محفوظ، نجيب", source: "فهرس وارد", works: 4 },
] as const;

export function CatalogAuthorityMerge() {
  const [preferred, setPreferred] = useState<number | null>(null);
  const [notice, setNotice] = useState("اختر الصيغة المعتمدة؛ ستظل الأخرى إحالة بحث.");
  return (
    <section
      data-fabrik-preview="verified:public-library-operations:catalog-authority-merge"
      dir="rtl"
      aria-label="توحيد صيغة المؤلف"
      className="w-full rounded-2xl border-2 border-slate-800 bg-slate-100 p-4 text-slate-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-2 border-slate-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest">ضبط الاستناد / ٠٢</span>
          <h2 className="text-xl font-bold">توحيد اسم المؤلف</h2>
        </div>
        <span className="rounded-full border border-slate-600 px-3 py-1 text-xs">
          نسخة محلية للمراجعة
        </span>
      </div>
      <div className="grid gap-3 md:grid-cols-2" role="group" aria-label="الصيغ المرشحة">
        {candidates.map((item, index) => (
          <article
            key={item.heading}
            className={`flex flex-col justify-between border-2 p-4 ${preferred === index ? "border-emerald-700 bg-emerald-50" : "border-slate-300 bg-white"}`}
          >
            <div>
              <p className="text-xs text-slate-600">
                الصيغة {index + 1} · {item.source}
              </p>
              <h3 className="my-4 text-lg font-semibold">{item.heading}</h3>
              <p className="text-sm">{item.works} عنوانًا في العينة</p>
            </div>
            <button
              type="button"
              aria-pressed={preferred === index}
              onClick={() => {
                setPreferred(index);
                setNotice(`اعتمدت الصيغة «${item.heading}»؛ حُفظت الأخرى إحالة بحث محلية.`);
              }}
              className="mt-5 min-h-11 border-2 border-slate-800 bg-slate-800 px-4 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
            >
              اعتماد هذه الصيغة
            </button>
          </article>
        ))}
      </div>
      <div className="mt-4 grid gap-3 rounded-lg bg-slate-800 p-4 text-sm text-white sm:grid-cols-[1fr_auto]">
        <div>
          <strong className="block">بطاقة الاستناد الناتجة</strong>
          <p>{preferred === null ? "لم تُحسم الصيغة بعد" : candidates[preferred]?.heading}</p>
        </div>
        <div>
          <strong className="block">إحالة البحث</strong>
          <p>{preferred === null ? "—" : candidates[1 - preferred]?.heading}</p>
        </div>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm">
        {notice}
      </output>
    </section>
  );
}
