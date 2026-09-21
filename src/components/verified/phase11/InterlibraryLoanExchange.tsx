import { useState } from "react";

type Request = { title: string; partner: string; status: "مسودة محلية" };

export function InterlibraryLoanExchange() {
  const [title, setTitle] = useState("");
  const [partner, setPartner] = useState("المكتبة الجامعية");
  const [requests, setRequests] = useState<Request[]>([]);
  const [notice, setNotice] = useState("جهّز طلب استعارة بين المكتبات في هذه الجلسة.");
  function prepare(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    setRequests((current) => [{ title: clean, partner, status: "مسودة محلية" }, ...current]);
    setTitle("");
    setNotice(`أُعدّت مسودة «${clean}» لـ${partner}؛ لم تُرسل خارجيًا.`);
  }
  return (
    <section
      data-fabrik-preview="verified:public-library-operations:interlibrary-loan-exchange"
      dir="rtl"
      aria-label="الاستعارة بين المكتبات"
      className="w-full rounded-2xl border border-violet-300 bg-violet-50 p-4 text-violet-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4">
        <p className="text-xs font-semibold tracking-widest text-violet-700">
          شبكة التعاون المكتبي
        </p>
        <h2 className="text-xl font-bold">طلب استعارة بين المكتبات</h2>
      </header>
      <div className="grid items-start gap-4 lg:grid-cols-[1fr_1.1fr]">
        <form
          onSubmit={prepare}
          className="rounded-xl border border-violet-200 bg-white p-4 shadow-sm"
        >
          <fieldset className="space-y-4">
            <legend className="font-semibold">تفاصيل طلب جديد</legend>
            <label className="block text-sm">
              عنوان العمل
              <input
                required
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className="mt-1 min-h-11 w-full rounded-lg border border-violet-300 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700"
                placeholder="عنوان غير متاح محليًا"
              />
            </label>
            <label className="block text-sm">
              المكتبة الشريكة
              <select
                value={partner}
                onChange={(event) => setPartner(event.target.value)}
                className="mt-1 min-h-11 w-full rounded-lg border border-violet-300 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700"
              >
                <option>المكتبة الجامعية</option>
                <option>مكتبة البحث الوطنية</option>
                <option>مكتبة الإقليم</option>
              </select>
            </label>
          </fieldset>
          <button className="mt-4 min-h-11 w-full rounded-lg bg-violet-800 px-4 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-violet-800">
            إعداد مسودة طلب
          </button>
        </form>
        <div className="rounded-xl border border-violet-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">الطلبات الصادرة</h3>
            <span className="text-xs">{requests.length} مسودات</span>
          </div>
          {requests.length === 0 ? (
            <p className="my-8 text-center text-sm text-violet-600">
              لا توجد مسودات في هذه الجلسة.
            </p>
          ) : (
            <ol className="mt-3 space-y-3">
              {requests.map((request, index) => (
                <li
                  key={`${request.title}-${index}`}
                  className="border-r-4 border-violet-600 bg-violet-50 p-3"
                >
                  <strong className="block text-sm">{request.title}</strong>
                  <span className="text-xs">
                    {request.partner} · {request.status}
                  </span>
                </li>
              ))}
            </ol>
          )}
          <p className="mt-4 border-t pt-3 text-xs text-violet-700">
            يتطلب الإرسال الفعلي ربط نظام المكتبات الخاص بك؛ هذا النموذج لا يفترض وجوده.
          </p>
        </div>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm">
        {notice}
      </output>
    </section>
  );
}
