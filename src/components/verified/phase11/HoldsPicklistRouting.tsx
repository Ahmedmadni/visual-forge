import { useState } from "react";

const requests = [
  { id: "H-21", title: "العمارة المحلية", branch: "فرع الشمال", shelf: "معمار / ٧" },
  { id: "H-22", title: "قصص من البحر", branch: "فرع الشرق", shelf: "أدب / ٣" },
  { id: "H-23", title: "دليل النجوم", branch: "الفرع الرئيسي", shelf: "علوم / ٢" },
] as const;

export function HoldsPicklistRouting() {
  const [ready, setReady] = useState<string[]>([]);
  const [notice, setNotice] = useState("طلبات العينة مرتبة حسب أسبقية الحجز.");
  return (
    <section
      data-fabrik-preview="verified:public-library-operations:holds-picklist-routing"
      dir="rtl"
      aria-label="تجهيز الحجوزات"
      className="w-full rounded-2xl bg-teal-950 p-4 text-white motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-2 border-b border-teal-600 pb-4">
        <div>
          <p className="text-xs text-teal-200">دورة الرفوف / قائمة التقاط</p>
          <h2 className="text-xl font-bold">تجهيز حجوزات المستفيدين</h2>
        </div>
        <strong className="rounded-lg bg-teal-700 px-3 py-2 text-sm">
          {ready.length} من {requests.length} جاهزة
        </strong>
      </header>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_12rem]">
        <ol className="space-y-2" aria-label="ترتيب طلبات الالتقاط">
          {requests.map((request, index) => (
            <li
              key={request.id}
              className="grid gap-3 rounded-lg border border-teal-600 bg-teal-900 p-3 sm:grid-cols-[2.5rem_1fr_auto]"
            >
              <span className="grid size-10 place-items-center rounded-full bg-teal-700 font-bold">
                {index + 1}
              </span>
              <div>
                <strong className="block">{request.title}</strong>
                <span className="text-xs text-teal-100">
                  {request.id} · موقع {request.shelf} · {request.branch}
                </span>
              </div>
              <button
                type="button"
                disabled={ready.includes(request.id)}
                onClick={() => {
                  setReady((current) => [...current, request.id]);
                  setNotice(`«${request.title}» أصبحت جاهزة للاستلام في ${request.branch}.`);
                }}
                className="min-h-11 rounded-lg bg-white px-3 text-sm font-semibold text-teal-950 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
              >
                {ready.includes(request.id) ? "تم العثور" : "وُجدت على الرف"}
              </button>
            </li>
          ))}
        </ol>
        <aside className="rounded-lg border border-teal-400 p-3">
          <h3 className="border-b border-teal-500 pb-2 font-semibold">مسار التجهيز</h3>
          <div className="mt-3 space-y-3 text-sm">
            <p>١. الالتقاط من الرف</p>
            <p>٢. التحقق من رقم الطلب</p>
            <p>٣. توجيه المادة للفرع</p>
          </div>
          <div className="mt-5 rounded-md bg-teal-800 p-2 text-xs">
            هذه محاكاة محلية، لا ترسل إشعارًا للمستفيد.
          </div>
        </aside>
      </div>
      <output aria-live="polite" className="mt-4 block border-t border-teal-600 pt-3 text-sm">
        {notice}
      </output>
    </section>
  );
}
