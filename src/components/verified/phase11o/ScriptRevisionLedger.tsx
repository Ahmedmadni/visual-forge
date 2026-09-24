import { useState } from "react";

const changes = [
  { page: "12", line: "4", owner: "الكاتب", text: "استبدال جملة الدخول", status: "مقبول" },
  { page: "27", line: "18", owner: "المخرج", text: "حذف الوقفة قبل النداء", status: "مراجعة" },
  { page: "41", line: "2", owner: "الدراماتورج", text: "توحيد اسم المدينة", status: "مقبول" },
];

export function ScriptRevisionLedger() {
  const [revision, setRevision] = useState("R6");
  const [acknowledged, setAcknowledged] = useState<string[]>(["12"]);
  const toggle = (page: string) =>
    setAcknowledged((items) =>
      items.includes(page) ? items.filter((item) => item !== page) : [...items, page],
    );
  return (
    <section
      data-fabrik-preview="verified:live-theatre-operations:script-revision-ledger"
      dir="rtl"
      aria-label="سجل مراجعات النص المسرحي"
      className="w-full overflow-hidden rounded-3xl border-2 border-blue-900 bg-blue-50 text-blue-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 bg-blue-900 p-5 text-white">
        <div>
          <p className="font-mono text-xs text-blue-200">SCRIPT CONTROL · 24 SEP</p>
          <h2 className="text-2xl font-black">سجل صفحات المراجعة</h2>
        </div>
        <label className="text-sm">
          نسخة العمل
          <select
            value={revision}
            onChange={(event) => setRevision(event.target.value)}
            className="mr-2 min-h-11 rounded-lg bg-white px-3 text-blue-950 focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-300"
          >
            <option>R5</option>
            <option>R6</option>
            <option>R7</option>
          </select>
        </label>
      </header>
      <ol className="grid gap-3 p-4">
        {changes.map((change) => {
          const done = acknowledged.includes(change.page);
          return (
            <li
              key={change.page}
              className="grid items-center gap-3 rounded-2xl border border-blue-300 bg-white p-3 sm:grid-cols-[80px_1fr_auto]"
            >
              <div className="text-center">
                <span className="text-xs">صفحة</span>
                <strong className="block text-3xl">{change.page}</strong>
                <small>سطر {change.line}</small>
              </div>
              <div>
                <strong>{change.text}</strong>
                <p className="text-sm">
                  المالك: {change.owner} · {change.status}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggle(change.page)}
                aria-pressed={done}
                className={`min-h-11 rounded-xl px-4 font-bold focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-300 ${done ? "bg-emerald-700 text-white" : "border-2 border-blue-700"}`}
              >
                {done ? "تم الاستلام" : "تأكيد الاستلام"}
              </button>
            </li>
          );
        })}
      </ol>
      <output aria-live="polite" className="block bg-white p-3 font-bold">
        النسخة {revision}: استلمت الأقسام {acknowledged.length} من {changes.length} تغييرات معروضة.
      </output>
    </section>
  );
}
