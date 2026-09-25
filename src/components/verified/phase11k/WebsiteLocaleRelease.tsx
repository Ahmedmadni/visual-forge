import { useState } from "react";

const gates = [
  { name: "تجميد النصوص", critical: true },
  { name: "اكتمال CMS", critical: true },
  { name: "hreflang والمسارات", critical: true },
  { name: "بيانات البحث", critical: false },
  { name: "نسخة الموافقة", critical: true },
];

export function WebsiteLocaleRelease() {
  const [done, setDone] = useState<boolean[]>(gates.map(() => false));
  const ready = gates.every((gate, index) => !gate.critical || done[index]);
  return (
    <section
      data-fabrik-preview="verified:translation-localization-operations:website-locale-release"
      dir="rtl"
      aria-label="إطلاق نسخة موقع محلية"
      className="rounded-[2rem] bg-emerald-950 p-5 text-emerald-50 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-emerald-300">LOCALE · AR-SA / RELEASE 6.4</p>
          <h2 className="text-3xl font-black">بوابات قبل نشر اللغة</h2>
        </div>
        <span className="rounded-xl bg-emerald-800 px-4 py-2">مالك الرجوع: فريق الويب</span>
      </header>
      <ol className="my-5 grid gap-2">
        {gates.map((gate, index) => (
          <li key={gate.name}>
            <button
              type="button"
              aria-pressed={done[index]}
              onClick={() =>
                setDone((value) => value.map((item, i) => (i === index ? !item : item)))
              }
              className={`flex min-h-12 w-full items-center justify-between rounded-xl px-4 text-right font-bold focus-visible:ring-4 focus-visible:ring-lime-300 ${done[index] ? "bg-lime-200 text-emerald-950" : "bg-emerald-900"}`}
            >
              <span>
                {String(index + 1).padStart(2, "0")} · {gate.name}
              </span>
              <small>{gate.critical ? "حرجة" : "مساندة"}</small>
            </button>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 text-emerald-950">
        <output aria-live="polite" className="font-bold">
          {ready
            ? "البوابات الحرجة مكتملة؛ الإصدار جاهز محليًا."
            : "النشر محجوب ببوابة حرجة مفتوحة."}
        </output>
        <button
          type="button"
          disabled={!ready}
          className="min-h-12 rounded-xl bg-emerald-950 px-5 font-black text-white focus-visible:ring-4 focus-visible:ring-emerald-500 disabled:bg-slate-400"
        >
          اعتماد خطة الإطلاق
        </button>
      </div>
    </section>
  );
}
