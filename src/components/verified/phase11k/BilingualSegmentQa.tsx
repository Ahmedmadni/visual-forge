import { useState } from "react";

const checks = ["رقم غير متسق", "عنصر نائب مفقود", "مصطلح غير معتمد"];

export function BilingualSegmentQa() {
  const [flags, setFlags] = useState<string[]>([]);
  const toggle = (flag: string) =>
    setFlags((value) =>
      value.includes(flag) ? value.filter((item) => item !== flag) : [...value, flag],
    );
  return (
    <section
      data-fabrik-preview="verified:translation-localization-operations:bilingual-segment-qa"
      dir="rtl"
      aria-label="فحص مقطع ثنائي اللغة"
      className="overflow-hidden rounded-3xl bg-slate-950 text-white motion-reduce:transition-none"
    >
      <header className="bg-fuchsia-500 p-5 text-slate-950">
        <p className="font-mono text-xs">SEGMENT 0187 · AR-SA</p>
        <h2 className="text-3xl font-black">المصدر والهدف تحت المجهر</h2>
      </header>
      <div className="grid md:grid-cols-2">
        <article dir="ltr" className="border-b border-slate-700 p-5 md:border-b-0 md:border-r">
          <small>SOURCE · EN</small>
          <p className="mt-3 text-xl">Your trial ends in 3 days, {"{user}"}.</p>
        </article>
        <article className="p-5">
          <small>الهدف · العربية</small>
          <p className="mt-3 text-xl">تنتهي تجربتك خلال ٣ أيام.</p>
        </article>
      </div>
      <fieldset className="grid gap-2 border-t border-slate-700 p-5 sm:grid-cols-3">
        <legend className="sr-only">علامات الجودة</legend>
        {checks.map((check) => (
          <label
            key={check}
            className="flex min-h-12 items-center gap-3 rounded-xl bg-slate-800 px-3 focus-within:ring-4 focus-within:ring-fuchsia-400"
          >
            <input
              type="checkbox"
              checked={flags.includes(check)}
              onChange={() => toggle(check)}
              className="h-6 w-6 accent-fuchsia-400"
            />
            {check}
          </label>
        ))}
      </fieldset>
      <output aria-live="polite" className="block bg-slate-900 p-4 text-fuchsia-200">
        {flags.length ? `مفتوح: ${flags.join("، ")}` : "لا ملاحظات مسجلة محليًا."}
      </output>
    </section>
  );
}
