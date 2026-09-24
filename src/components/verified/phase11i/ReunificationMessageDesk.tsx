import { useState } from "react";

const steps = ["موافقة موثقة", "رقم رد متحقق", "صياغة آمنة", "محاولة اتصال"];

export function ReunificationMessageDesk() {
  const [attempts, setAttempts] = useState(1);
  const [delivered, setDelivered] = useState(false);
  return (
    <section
      data-fabrik-preview="verified:emergency-shelter-operations:reunification-message-desk"
      dir="rtl"
      aria-label="مكتب رسائل لم الشمل"
      className="rounded-3xl border border-rose-200 bg-white p-5 text-rose-950 motion-reduce:transition-none"
    >
      <header>
        <p className="text-xs font-bold text-rose-600">PRIVATE MESSAGE · RM-108</p>
        <h2 className="text-3xl font-serif font-black">رسالة بلا كشف للموقع</h2>
      </header>
      <blockquote className="my-5 border-r-4 border-rose-500 bg-rose-50 p-4 text-lg">
        «نحن بخير ويمكن الرد عبر الرقم المتحقق. لا تشاركوا موقع الإقامة.»
      </blockquote>
      <div className="grid gap-5 md:grid-cols-[1fr_16rem]">
        <ol className="grid gap-2">
          {steps.map((step, index) => (
            <li
              key={step}
              className="flex items-center gap-3 rounded-xl border border-rose-200 p-3"
            >
              <span className="grid size-8 place-items-center rounded-full bg-rose-700 text-white">
                {index + 1}
              </span>
              <b>{step}</b>
            </li>
          ))}
        </ol>
        <menu className="m-0 flex list-none flex-col gap-2 rounded-2xl bg-rose-950 p-4 text-white">
          <li>
            <button
              type="button"
              onClick={() => setAttempts((count) => count + 1)}
              className="min-h-11 w-full rounded-xl bg-white px-3 font-bold text-rose-950 focus-visible:ring-4 focus-visible:ring-rose-300"
            >
              تسجيل محاولة
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setDelivered(true)}
              className="min-h-11 w-full rounded-xl border border-rose-300 px-3 font-bold focus-visible:ring-4 focus-visible:ring-white"
            >
              تأكيد التسليم
            </button>
          </li>
          <li className="mt-auto text-sm">المحاولات المحلية: {attempts}</li>
        </menu>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-bold">
        {delivered
          ? "سُلّمت الرسالة للمستلم المتحقق؛ الموقع بقي محجوبًا."
          : "الرسالة بانتظار محاولة موثقة أخرى."}
      </output>
    </section>
  );
}
