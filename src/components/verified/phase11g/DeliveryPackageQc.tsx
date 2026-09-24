import { useState } from "react";

type Deliverable = { id: string; label: string; owner: string; state: "pass" | "fail" | "review" };
const seed: Deliverable[] = [
  { id: "picture", label: "Master ProRes 4K", owner: "الصورة", state: "pass" },
  { id: "audio", label: "5.1 + Stereo M&E", owner: "الصوت", state: "review" },
  { id: "captions", label: "ترجمة عربية WebVTT", owner: "الترجمة", state: "fail" },
  { id: "metadata", label: "بيانات العنوان والطاقم", owner: "الإنتاج", state: "review" },
];

export function DeliveryPackageQc() {
  const [items, setItems] = useState(seed);
  const cycle = (id: string) =>
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              state: item.state === "review" ? "pass" : item.state === "pass" ? "fail" : "review",
            }
          : item,
      ),
    );
  const passed = items.filter((item) => item.state === "pass").length;
  const release = passed === items.length;
  return (
    <section
      data-fabrik-preview="verified:film-production-operations:delivery-package-qc"
      dir="rtl"
      aria-label="فحص جودة حزمة التسليم"
      className="w-full rounded-2xl border border-cyan-300 bg-[#effcff] p-4 text-cyan-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="grid gap-3 border-b-2 border-cyan-900 pb-3 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-xs text-cyan-700">PACKAGE PKG-07 / QC</p>
          <h2 className="text-2xl font-black">بوابة تسليم النسخة النهائية</h2>
        </div>
        <div className="text-left">
          <strong className="block text-3xl">
            {passed}/{items.length}
          </strong>
          <span className="text-xs">فحوص ناجحة</span>
        </div>
      </header>
      <div className="mt-4 space-y-2">
        {items.map((item, index) => (
          <article
            key={item.id}
            className="grid items-center gap-3 rounded-xl bg-white p-3 sm:grid-cols-[2rem_1fr_7rem_auto]"
          >
            <span className="grid size-8 place-items-center rounded-full bg-cyan-950 text-white">
              {index + 1}
            </span>
            <div>
              <strong>{item.label}</strong>
              <p className="text-xs text-cyan-700">المالك: {item.owner}</p>
            </div>
            <span
              className={`rounded px-2 py-1 text-center text-xs font-bold ${item.state === "pass" ? "bg-emerald-100 text-emerald-800" : item.state === "fail" ? "bg-rose-100 text-rose-800" : "bg-amber-100 text-amber-800"}`}
            >
              {item.state === "pass" ? "ناجح" : item.state === "fail" ? "فشل" : "قيد المراجعة"}
            </span>
            <button
              type="button"
              onClick={() => cycle(item.id)}
              className="min-h-11 rounded-lg border border-cyan-400 px-3 focus-visible:ring-2 focus-visible:ring-cyan-900"
            >
              تغيير نتيجة القياس
            </button>
          </article>
        ))}
      </div>
      <div
        className={`mt-4 rounded-xl p-4 ${release ? "bg-emerald-700 text-white" : "bg-cyan-950 text-cyan-100"}`}
      >
        <strong>{release ? "الحزمة مؤهلة للإطلاق المحلي" : "الحزمة غير مؤهلة للإطلاق"}</strong>
        <p className="mt-1 text-sm">
          لا تمثل هذه النتائج رفع ملفات أو تحقق checksum فعليًا؛ إنها حالة مثال قابلة لإعادة
          الاستخدام.
        </p>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm">
        {release ? "نجحت جميع البنود الأربعة." : `متبقٍ ${items.length - passed} بند غير ناجح.`}
      </output>
    </section>
  );
}
