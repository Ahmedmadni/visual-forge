import { useState } from "react";

const routes = [
  { headline: "ابدأ من حيث أنت", back: "Start where you are", risk: "منخفض" },
  { headline: "خطوتك الأولى تبدأ هنا", back: "Your first step starts here", risk: "متوسط" },
  { headline: "لا تنتظر اللحظة المناسبة", back: "Do not wait for the right moment", risk: "مرتفع" },
];

export function TranscreationApprovalRoom() {
  const [route, setRoute] = useState(0);
  const [reason, setReason] = useState("");
  const [approved, setApproved] = useState(false);
  return (
    <section
      data-fabrik-preview="verified:translation-localization-operations:transcreation-approval-room"
      dir="rtl"
      aria-label="غرفة اعتماد الصياغة الإبداعية"
      className="rounded-3xl border border-rose-300 bg-rose-50 p-5 text-rose-950 motion-reduce:transition-none"
    >
      <header>
        <p className="font-mono text-xs text-rose-700">CAMPAIGN · FIRST MOVE</p>
        <h2 className="text-3xl font-black">ثلاثة مسارات، نية واحدة</h2>
      </header>
      <div className="my-5 flex gap-2 overflow-x-auto">
        {routes.map((item, index) => (
          <button
            key={item.headline}
            type="button"
            aria-pressed={route === index}
            onClick={() => {
              setRoute(index);
              setApproved(false);
            }}
            className={`min-h-12 min-w-48 rounded-full border-2 px-4 font-bold focus-visible:ring-4 focus-visible:ring-rose-400 ${route === index ? "bg-rose-900 text-white" : "bg-white"}`}
          >
            المسار {index + 1} · {item.risk}
          </button>
        ))}
      </div>
      <article className="grid gap-4 rounded-3xl bg-white p-5 md:grid-cols-2">
        <div>
          <small>الصياغة السوقية</small>
          <p className="mt-2 text-3xl font-black">{routes[route]!.headline}</p>
        </div>
        <div>
          <small>الترجمة العكسية</small>
          <p dir="ltr" className="mt-2 text-xl">
            {routes[route]!.back}
          </p>
        </div>
      </article>
      <label className="mt-4 block font-bold" htmlFor="approval-reason">
        سبب قرار مالك السوق
      </label>
      <textarea
        id="approval-reason"
        value={reason}
        onChange={(event) => setReason(event.target.value)}
        className="mt-2 min-h-20 w-full rounded-xl border-2 border-rose-900 bg-white p-3 focus-visible:ring-4 focus-visible:ring-rose-400"
      />
      <button
        type="button"
        disabled={!reason.trim()}
        onClick={() => setApproved(true)}
        className="mt-3 min-h-12 rounded-xl bg-rose-900 px-6 font-bold text-white focus-visible:ring-4 focus-visible:ring-rose-400 disabled:opacity-40"
      >
        اعتماد المسار محليًا
      </button>
      <output aria-live="polite" className="ms-3 text-sm font-bold">
        {approved ? "سُجل القرار ومبرره." : "الاعتماد محجوب حتى كتابة المبرر."}
      </output>
    </section>
  );
}
