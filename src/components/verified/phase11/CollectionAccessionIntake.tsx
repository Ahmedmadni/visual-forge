import { useState } from "react";

type Accession = { number: string; title: string; format: string; condition: string };

export function CollectionAccessionIntake() {
  const [title, setTitle] = useState("");
  const [format, setFormat] = useState("كتاب مطبوع");
  const [condition, setCondition] = useState("جيد");
  const [records, setRecords] = useState<Accession[]>([]);
  const [notice, setNotice] = useState("أدخل بيانات المادة لتسجيلها محليًا.");

  function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    const number = `LIB-${String(records.length + 1).padStart(4, "0")}`;
    setRecords((current) => [{ number, title: clean, format, condition }, ...current]);
    setTitle("");
    setNotice(`أضيفت «${clean}» برقم ${number} إلى رف الاستلام المحلي.`);
  }

  return (
    <section
      data-fabrik-preview="verified:public-library-operations:collection-accession-intake"
      dir="rtl"
      aria-label="استلام المقتنيات"
      className="w-full overflow-hidden rounded-2xl border border-amber-300 bg-amber-50 text-stone-900 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="border-b border-amber-200 bg-white px-5 py-4">
        <p className="text-xs font-semibold tracking-widest text-amber-800">
          المكتبة العامة / المقتنيات
        </p>
        <h2 className="mt-1 text-xl font-bold">تسجيل مادة واردة</h2>
        <p className="text-sm text-stone-600">رقم الاستلام يُنشأ محليًا، دون اتصال بفهرس خارجي.</p>
      </header>
      <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.8fr)]">
        <form onSubmit={add} className="space-y-4 rounded-xl bg-white p-4 shadow-sm">
          <label className="block text-sm font-medium">
            عنوان المادة
            <input
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="مثال: أطلس المدن"
              className="mt-1 min-h-11 w-full rounded-lg border border-stone-300 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium">
              الوسيط
              <select
                value={format}
                onChange={(event) => setFormat(event.target.value)}
                className="mt-1 min-h-11 w-full rounded-lg border border-stone-300 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
              >
                <option>كتاب مطبوع</option>
                <option>تسجيل صوتي</option>
                <option>مخطوطة</option>
              </select>
            </label>
            <label className="text-sm font-medium">
              الحالة عند الاستلام
              <select
                value={condition}
                onChange={(event) => setCondition(event.target.value)}
                className="mt-1 min-h-11 w-full rounded-lg border border-stone-300 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
              >
                <option>جيد</option>
                <option>يتطلب فحصًا</option>
                <option>متضرر</option>
              </select>
            </label>
          </div>
          <button
            type="submit"
            className="min-h-11 rounded-lg bg-amber-800 px-5 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-800"
          >
            إضافة إلى رف الاستلام
          </button>
        </form>
        <aside
          className="rounded-xl border border-amber-200 bg-[#fffdf7] p-4"
          aria-label="رف الاستلام"
        >
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-bold">رف الاستلام</h3>
            <span className="text-xs">{records.length} مواد</span>
          </div>
          {records.length === 0 ? (
            <p className="mt-4 border-t border-dashed pt-4 text-sm text-stone-600">
              لم تُسجّل مواد بعد.
            </p>
          ) : (
            <ol className="mt-3 space-y-2">
              {records.map((record) => (
                <li
                  key={record.number}
                  className="rounded-lg border border-amber-200 bg-white p-3 text-sm"
                >
                  <strong className="block">{record.title}</strong>
                  <span className="text-xs text-stone-600">
                    {record.number} · {record.format} · {record.condition}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </aside>
      </div>
      <output aria-live="polite" className="block border-t border-amber-200 px-5 py-3 text-sm">
        {notice}
      </output>
    </section>
  );
}
