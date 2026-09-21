import { useState } from "react";

type Tier = "مفتوح" | "داخل المكتبة" | "محجوب حتى تاريخ";

export function DigitalCollectionRights() {
  const [tier, setTier] = useState<Tier>("داخل المكتبة");
  const [note, setNote] = useState("");
  const [embargo, setEmbargo] = useState("");
  const [decision, setDecision] = useState("");
  const [notice, setNotice] = useState("اختر نطاق الإتاحة ثم وثّق أساس القرار.");
  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!note.trim()) {
      setNotice("أضف ملاحظة الحقوق قبل حفظ القرار.");
      return;
    }
    if (tier === "محجوب حتى تاريخ" && !embargo) {
      setNotice("تاريخ انتهاء الحجب مطلوب.");
      return;
    }
    const summary = `${tier}${tier === "محجوب حتى تاريخ" ? ` · حتى ${embargo}` : ""} · ${note.trim()}`;
    setDecision(summary);
    setNotice(`حُفظ قرار الإتاحة محليًا: ${summary}`);
  }
  return (
    <section
      data-fabrik-preview="verified:public-library-operations:digital-collection-rights"
      dir="rtl"
      aria-label="مراجعة حقوق المجموعة الرقمية"
      className="w-full rounded-2xl border border-emerald-300 bg-[#f5faf7] p-4 text-emerald-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4 flex flex-wrap justify-between gap-2">
        <div>
          <p className="text-xs font-semibold">المستودع الرقمي / مراجعة الحقوق</p>
          <h2 className="text-xl font-bold">قرار إتاحة النسخة الرقمية</h2>
        </div>
        <span className="self-start rounded border border-emerald-700 px-2 py-1 text-xs">
          مثال: صورة وثيقة محلية
        </span>
      </header>
      <form onSubmit={save} className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <fieldset className="space-y-2 rounded-xl border border-emerald-200 bg-white p-4">
          <legend className="px-2 font-semibold">نطاق الاطلاع</legend>
          {(["مفتوح", "داخل المكتبة", "محجوب حتى تاريخ"] as const).map((value) => (
            <label
              key={value}
              className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 text-sm focus-within:ring-2 focus-within:ring-emerald-700 ${tier === value ? "border-emerald-700 bg-emerald-50" : "border-emerald-200"}`}
            >
              <input
                type="radio"
                name="tier"
                value={value}
                checked={tier === value}
                onChange={() => setTier(value)}
              />
              {value}
            </label>
          ))}
        </fieldset>
        <div className="space-y-3 rounded-xl bg-emerald-900 p-4 text-white">
          <label className="block text-sm">
            ملاحظة الحقوق
            <input
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="مثال: إذن صاحب الحق"
              className="mt-1 min-h-11 w-full rounded-lg border border-emerald-400 bg-white px-3 text-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
            />
          </label>
          {tier === "محجوب حتى تاريخ" && (
            <label className="block text-sm">
              ينتهي الحجب في
              <input
                type="date"
                value={embargo}
                onChange={(event) => setEmbargo(event.target.value)}
                className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
              />
            </label>
          )}
          <button className="min-h-11 rounded-lg bg-white px-4 text-sm font-bold text-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300">
            حفظ قرار الإتاحة
          </button>
        </div>
      </form>
      <div className="mt-4 border-t border-emerald-300 pt-3 text-sm">
        <strong>القرار المحفوظ:</strong> {decision || "لا يوجد بعد"}
      </div>
      <output aria-live="polite" className="mt-2 block text-sm">
        {notice}
      </output>
    </section>
  );
}
