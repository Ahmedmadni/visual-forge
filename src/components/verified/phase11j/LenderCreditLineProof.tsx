import { useState } from "react";

export function LenderCreditLineProof() {
  const original = "بإعارة كريمة من متحف الساحل، مجموعة أ. ناصر";
  const [draft, setDraft] = useState("بإعارة كريمة من متحف الساحل · مجموعة أحمد ناصر");
  const [approved, setApproved] = useState(false);
  return (
    <form
      data-fabrik-preview="verified:museum-exhibition-logistics:lender-credit-line-proof"
      dir="rtl"
      aria-label="تدقيق سطر جهة الإعارة"
      onSubmit={(event) => {
        event.preventDefault();
        setApproved(true);
      }}
      className="rounded-3xl border-4 border-red-950 bg-red-50 text-red-950 motion-reduce:transition-none"
    >
      <header className="bg-red-950 p-5 text-white">
        <p className="text-xs tracking-widest text-red-200">CREDIT PROOF · LN-204</p>
        <h2 className="text-2xl font-black">الكلمة المعتمدة كما هي</h2>
      </header>
      <div className="grid gap-4 p-5 md:grid-cols-2">
        <blockquote className="rounded-2xl border border-red-300 bg-white p-4">
          <span className="text-xs font-bold">الاتفاق الموقع</span>
          <p className="mt-3 text-xl">{original}</p>
        </blockquote>
        <label className="rounded-2xl border-2 border-red-800 bg-white p-4 font-bold">
          نسخة الإنتاج
          <textarea
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              setApproved(false);
            }}
            className="mt-3 min-h-24 w-full rounded-xl border border-red-400 p-3 font-normal focus-visible:ring-4 focus-visible:ring-red-500"
          />
        </label>
      </div>
      <footer className="grid gap-3 border-t-2 border-red-950 p-4 sm:grid-cols-[1fr_auto]">
        <output aria-live="polite" className="self-center text-sm font-bold">
          {approved
            ? "حُفظت مراجعة محلية جديدة؛ النص السابق باقٍ للمقارنة."
            : "فرق ظاهر: الاسم الكامل وعلامة الفصل يحتاجان اعتمادًا."}
        </output>
        <button
          type="submit"
          className="min-h-11 rounded-xl bg-red-950 px-5 font-black text-white focus-visible:ring-4 focus-visible:ring-red-400"
        >
          اعتماد التصحيح
        </button>
      </footer>
    </form>
  );
}
