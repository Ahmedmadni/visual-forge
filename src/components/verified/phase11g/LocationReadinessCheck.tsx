import { useState } from "react";

type Check = { id: string; label: string; evidence: string; required: boolean; done: boolean };
const seed: Check[] = [
  {
    id: "permit",
    label: "نطاق التصريح",
    evidence: "PA-118 · 06:00–18:00",
    required: true,
    done: true,
  },
  {
    id: "power",
    label: "مصدر الكهرباء",
    evidence: "لوحة 63A مفحوصة بصريًا",
    required: true,
    done: false,
  },
  {
    id: "noise",
    label: "نافذة الضوضاء",
    evidence: "توقف تحميل 09:00–10:00",
    required: true,
    done: true,
  },
  {
    id: "restore",
    label: "خطة إعادة الموقع",
    evidence: "صور مرجعية لم تُرفق",
    required: false,
    done: false,
  },
];

export function LocationReadinessCheck() {
  const [checks, setChecks] = useState(seed);
  const [note, setNote] = useState("");
  const ready = checks.filter((item) => item.required).every((item) => item.done);
  const toggle = (id: string) =>
    setChecks((current) =>
      current.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  return (
    <section
      data-fabrik-preview="verified:film-production-operations:location-readiness-check"
      dir="rtl"
      aria-label="فحص جاهزية موقع تصوير"
      className="w-full rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-300 pb-3">
        <div>
          <p className="text-xs font-bold text-emerald-700">LOCATION L-07 / READINESS</p>
          <h2 className="text-2xl font-bold">المستودع الشرقي</h2>
        </div>
        <strong
          className={`rounded-xl px-4 py-3 ${ready ? "bg-emerald-700 text-white" : "bg-amber-200 text-amber-950"}`}
        >
          {ready ? "جاهز وفق السجل المحلي" : "البوابة مغلقة"}
        </strong>
      </header>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {checks.map((item) => (
          <article key={item.id} className="rounded-xl border border-emerald-200 bg-white p-3">
            <div className="flex items-start gap-3">
              <input
                aria-label={`حالة ${item.label}`}
                type="checkbox"
                checked={item.done}
                onChange={() => toggle(item.id)}
                className="mt-1 size-5 accent-emerald-700"
              />
              <div>
                <strong>
                  {item.label}
                  {item.required && <span className="text-rose-600"> *</span>}
                </strong>
                <p className="mt-1 text-xs text-emerald-700">{item.evidence}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <label className="mt-4 block text-sm font-bold">
        ملاحظة المعاينة
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="دوّن قيد الوصول أو المعالجة…"
          className="mt-1 min-h-20 w-full rounded-xl border border-emerald-300 bg-white p-3 focus-visible:ring-2 focus-visible:ring-emerald-700"
        />
      </label>
      <output aria-live="polite" className="mt-3 block text-sm">
        {ready
          ? "اكتملت البنود المطلوبة محليًا؛ القرار التشغيلي يبقى مسؤولية الفريق."
          : `متبقٍ ${checks.filter((item) => item.required && !item.done).length} بند مطلوب.`}{" "}
        {note && "تم حفظ الملاحظة في المسودة."}
      </output>
    </section>
  );
}
