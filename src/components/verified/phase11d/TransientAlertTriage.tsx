import { useState } from "react";

const routes = [
  { id: "now", label: "رصد فوري", hint: "مقاطعة الطابور خلال 10 دقائق" },
  { id: "tonight", label: "ضمن الليلة", hint: "إضافة نافذة قبل الفجر" },
  { id: "network", label: "إحالة للشبكة", hint: "طلب متابعة من مرصد شريك" },
];

export function TransientAlertTriage() {
  const [confidence, setConfidence] = useState(74);
  const [urgency, setUrgency] = useState(82);
  const [route, setRoute] = useState("now");
  const [sent, setSent] = useState(false);
  const quadrant =
    confidence >= 70 && urgency >= 70
      ? "مرشح متابعة عاجلة"
      : urgency >= 70
        ? "تحقق سريع مطلوب"
        : "مراجعة ضمن الطابور";

  return (
    <section
      data-fabrik-preview="verified:astronomy-observatory-operations:transient-alert-triage"
      dir="rtl"
      aria-label="فرز تنبيه فلكي عابر"
      className="w-full overflow-hidden rounded-2xl border-4 border-[#ff5b36] bg-[#fff8e7] text-[#24150f] motion-reduce:[&_*]:transition-none"
    >
      <header className="grid gap-4 bg-[#ff5b36] p-5 text-white sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="text-xs font-black tracking-[0.2em]">ALERT · AT-260923-07 / مثال محلي</p>
          <h2 className="mt-1 text-2xl font-black">فرز حدث عابر</h2>
          <p className="mt-1 text-sm text-orange-50">وميض بصري قرب M33 · المصدر غير مؤكد.</p>
        </div>
        <span className="w-fit -rotate-2 border-2 border-white px-4 py-2 text-lg font-black">
          {quadrant}
        </span>
      </header>

      <div className="grid gap-0 lg:grid-cols-2">
        <div className="border-b-4 border-[#ff5b36] p-5 lg:border-b-0 lg:border-l-4">
          <h3 className="font-black">مصفوفة القرار</h3>
          <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs font-bold">
            <div className="rounded-xl bg-amber-200 p-4">تحقق سريع</div>
            <div className="rounded-xl bg-red-500 p-4 text-white">متابعة عاجلة</div>
            <div className="rounded-xl bg-stone-200 p-4">أرشفة</div>
            <div className="rounded-xl bg-emerald-200 p-4">ضمن الطابور</div>
          </div>
          <label className="mt-5 block text-sm font-bold">
            ثقة الكشف: {confidence}%
            <input
              type="range"
              min="0"
              max="100"
              value={confidence}
              onChange={(event) => {
                setConfidence(Number(event.target.value));
                setSent(false);
              }}
              className="mt-2 h-11 w-full accent-[#ff5b36]"
            />
          </label>
          <label className="mt-3 block text-sm font-bold">
            حساسية الزمن: {urgency}%
            <input
              type="range"
              min="0"
              max="100"
              value={urgency}
              onChange={(event) => {
                setUrgency(Number(event.target.value));
                setSent(false);
              }}
              className="mt-2 h-11 w-full accent-[#24150f]"
            />
          </label>
        </div>

        <div className="p-5">
          <fieldset>
            <legend className="font-black">مسار المتابعة</legend>
            <div className="mt-3 space-y-2">
              {routes.map((item) => (
                <label
                  key={item.id}
                  className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border-2 p-3 ${route === item.id ? "border-[#ff5b36] bg-orange-50" : "border-stone-300 bg-white"}`}
                >
                  <input
                    type="radio"
                    name="alert-route"
                    value={item.id}
                    checked={route === item.id}
                    onChange={() => {
                      setRoute(item.id);
                      setSent(false);
                    }}
                    className="size-5 accent-[#ff5b36]"
                  />
                  <span>
                    <strong className="block">{item.label}</strong>
                    <small>{item.hint}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            onClick={() => setSent(true)}
            className="mt-4 min-h-12 w-full rounded-xl bg-[#24150f] px-4 font-black text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5b36]"
          >
            تثبيت قرار الفرز محليًا
          </button>
        </div>
      </div>
      <output
        aria-live="polite"
        className="block min-h-7 border-t-2 border-[#ff5b36] px-5 py-3 text-sm font-bold"
      >
        {sent
          ? `حُفظ القرار: ${routes.find((item) => item.id === route)!.label} — ${quadrant}.`
          : "لم يُثبت قرار بعد؛ لا يُرسل هذا المثال أي تنبيه حقيقي."}
      </output>
    </section>
  );
}
