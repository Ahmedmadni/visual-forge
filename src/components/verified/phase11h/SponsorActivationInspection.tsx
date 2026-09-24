import { useState } from "react";

type Check = { id: string; label: string; evidence: string; pass: boolean };
const seed: Check[] = [
  { id: "art", label: "العمل الفني المعتمد", evidence: "نسخة v4 · 3×2م", pass: true },
  { id: "lane", label: "ممر الحريق", evidence: "قياس 2.8م", pass: true },
  { id: "access", label: "وصول الكرسي المتحرك", evidence: "منحدر 1:14", pass: false },
  { id: "power", label: "حماية الطاقة", evidence: "RCD موثق", pass: true },
];

export function SponsorActivationInspection() {
  const [checks, setChecks] = useState(seed);
  const [note, setNote] = useState("خفض عتبة المنصة 20 مم");
  const failed = checks.filter((check) => !check.pass);
  return (
    <section
      data-fabrik-preview="verified:live-event-production-operations:sponsor-activation-inspection"
      dir="rtl"
      aria-label="فحص تفعيل الراعي"
      className="w-full rounded-3xl border border-teal-300 bg-teal-50 p-4 text-teal-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4 grid gap-3 rounded-2xl bg-teal-950 p-4 text-white sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xs font-bold text-teal-300">ACTIVATION S-14 · NORTH FOYER</p>
          <h2 className="text-2xl font-black">فحص جاهزية مساحة الراعي</h2>
        </div>
        <div
          className={`rounded-xl px-5 py-2 text-center font-black ${failed.length ? "bg-amber-300 text-teal-950" : "bg-emerald-300 text-teal-950"}`}
        >
          {failed.length ? `${failed.length} تصحيح` : "جاهزة محليًا"}
        </div>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        {checks.map((check) => (
          <article key={check.id} className="rounded-2xl border-2 border-teal-200 bg-white p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold">{check.label}</h3>
                <p className="text-sm text-teal-700">{check.evidence}</p>
              </div>
              <button
                type="button"
                aria-pressed={check.pass}
                onClick={() =>
                  setChecks((current) =>
                    current.map((item) =>
                      item.id === check.id ? { ...item, pass: !item.pass } : item,
                    ),
                  )
                }
                className={`min-h-11 min-w-20 rounded-xl px-3 font-bold focus-visible:ring-4 focus-visible:ring-teal-400 ${check.pass ? "bg-emerald-200 text-emerald-900" : "bg-rose-200 text-rose-900"}`}
              >
                {check.pass ? "ناجح" : "فشل"}
              </button>
            </div>
          </article>
        ))}
      </div>
      <label className="mt-4 block text-sm font-bold">
        إجراء التصحيح
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-xl border-2 border-teal-300 bg-white p-3 focus-visible:ring-4 focus-visible:ring-teal-400"
        />
      </label>
      <output aria-live="polite" className="mt-3 block rounded-xl bg-white p-3 text-sm">
        {failed.length
          ? `البوابة مغلقة: ${failed.map((item) => item.label).join("، ")}. المسؤول عن الإجراء: فريق الموقع.`
          : "اجتازت القياسات المحلية؛ يلزم اعتماد مشرف الموقع."}{" "}
        الملاحظة: {note || "لا توجد"}
      </output>
    </section>
  );
}
