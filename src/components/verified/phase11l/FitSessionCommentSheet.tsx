import { useState } from "react";

const comments = ["رفع حردة الإبط 1 سم", "تدوير الكم للأمام", "تخفيف امتلاء الظهر"];
export function FitSessionCommentSheet() {
  const [active, setActive] = useState(0);
  const [accepted, setAccepted] = useState(false);
  return (
    <section
      data-fabrik-preview="verified:fashion-garment-production:fit-session-comment-sheet"
      dir="rtl"
      aria-label="ورقة تعليقات جلسة القياس"
      className="rounded-3xl border border-stone-300 bg-stone-50 p-5 text-stone-900 motion-reduce:transition-none"
    >
      <header className="grid gap-2 border-b-2 border-stone-900 pb-4 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-serif text-sm italic">FIT 03 · MODEL 38 · 25 SEP</p>
          <h2 className="font-serif text-3xl font-bold">ملاحظة واحدة، نسخة باترون واضحة</h2>
        </div>
        <span className="rounded-full border border-stone-900 px-5 py-2">PATTERN V6</span>
      </header>
      <div className="mt-5 grid gap-4 md:grid-cols-[.8fr_1.2fr]">
        <div
          className="flex min-h-52 items-center justify-center rounded-[48%_48%_35%_35%] border-2 border-stone-400 bg-white text-6xl"
          aria-hidden="true"
        >
          ✂
        </div>
        <div className="space-y-2">
          {comments.map((comment, index) => (
            <button
              key={comment}
              type="button"
              aria-pressed={active === index}
              onClick={() => {
                setActive(index);
                setAccepted(false);
              }}
              className={`min-h-12 w-full rounded-xl border px-4 text-right focus-visible:ring-4 focus-visible:ring-stone-400 ${active === index ? "border-stone-900 bg-stone-900 text-white" : "border-stone-300 bg-white"}`}
            >
              {index + 1}. {comment}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setAccepted(true)}
            className="min-h-11 w-full rounded-xl bg-orange-600 px-4 font-bold text-white focus-visible:ring-4 focus-visible:ring-orange-300"
          >
            إرسال إلى صانع الباترون
          </button>
        </div>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm">
        {accepted ? `أُرسلت: ${comments[active]}` : "اختر ملاحظة واعتمد مسارها."}
      </output>
    </section>
  );
}
