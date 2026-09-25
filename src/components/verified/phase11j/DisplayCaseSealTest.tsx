import { useState } from "react";

const edges = ["علوي", "أيمن", "سفلي", "أيسر"];

export function DisplayCaseSealTest() {
  const [passed, setPassed] = useState<number[]>([0]);
  const toggle = (index: number) =>
    setPassed((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  return (
    <article
      data-fabrik-preview="verified:museum-exhibition-logistics:display-case-seal-test"
      dir="rtl"
      aria-label="اختبار إحكام صندوق العرض"
      className="rounded-3xl border-2 border-purple-900 bg-purple-50 p-5 text-purple-950 motion-reduce:animate-none"
    >
      <div className="grid gap-5 lg:grid-cols-[16rem_1fr]">
        <aside className="rounded-2xl bg-purple-950 p-4 text-white">
          <p className="text-xs text-purple-300">CASE V-06 · PRESSURE DECAY</p>
          <h2 className="mt-1 text-2xl font-black">مسار الختم</h2>
          <dl className="mt-5 grid grid-cols-2 gap-3">
            <div>
              <dt>الاختبار</dt>
              <dd className="font-black">15 دقيقة</dd>
            </div>
            <div>
              <dt>الحد</dt>
              <dd className="font-black">≤ 2 Pa</dd>
            </div>
          </dl>
          <output
            aria-live="polite"
            className="mt-5 block rounded-xl bg-white p-3 text-sm text-purple-950"
          >
            {passed.length}/4 حواف اجتازت الفحص المحلي.
          </output>
        </aside>
        <section
          aria-label="حواف الصندوق"
          className="grid grid-cols-2 gap-3 rounded-2xl border-4 border-double border-purple-800 p-5"
        >
          {edges.map((edge, index) => (
            <button
              key={edge}
              type="button"
              aria-pressed={passed.includes(index)}
              onClick={() => toggle(index)}
              className={`min-h-20 rounded-xl border-2 font-black focus-visible:ring-4 focus-visible:ring-fuchsia-400 ${passed.includes(index) ? "border-emerald-700 bg-emerald-100" : "border-dashed border-purple-400 bg-white"}`}
            >
              {edge}
              <span className="block text-xs font-normal">
                {passed.includes(index) ? "سليم" : "يحتاج اختبارًا"}
              </span>
            </button>
          ))}
        </section>
      </div>
      <p className="mt-4 text-sm">الغلق النهائي محجوب حتى اكتمال الحواف، القفل، وحجرة السيليكا.</p>
    </article>
  );
}
