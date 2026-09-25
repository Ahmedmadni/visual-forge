import { useState } from "react";

const markers = [
  { label: "التنقل معكوس", exception: false },
  { label: "سهم التشغيل لا يُعكس", exception: true },
  { label: "الأرقام معزولة اتجاهيًا", exception: false },
  { label: "ترتيب التركيز يبدأ يمينًا", exception: false },
];

export function RtlLayoutReview() {
  const [passed, setPassed] = useState<boolean[]>(markers.map(() => false));
  return (
    <section
      data-fabrik-preview="verified:translation-localization-operations:rtl-layout-review"
      dir="rtl"
      aria-label="مراجعة تخطيط من اليمين إلى اليسار"
      className="rounded-[2rem] border-4 border-black bg-amber-100 p-5 text-black motion-reduce:transition-none"
    >
      <header>
        <p className="font-mono text-xs">RTL AUDIT · CHECKOUT / 390PX</p>
        <h2 className="text-3xl font-black">اعكس التدفق، لا المعنى</h2>
      </header>
      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <div className="rounded-3xl border-4 border-black bg-white p-4">
          <nav className="flex justify-between border-b-2 border-black pb-3">
            <strong>السلة</strong>
            <span>← متابعة</span>
          </nav>
          <p className="my-8 text-center text-2xl font-black">129.00 ر.س</p>
          <button
            type="button"
            className="min-h-12 w-full rounded-xl bg-black font-bold text-white focus-visible:ring-4 focus-visible:ring-amber-500"
          >
            إتمام الدفع
          </button>
        </div>
        <ol className="space-y-2">
          {markers.map((marker, index) => (
            <li key={marker.label}>
              <button
                type="button"
                aria-pressed={passed[index]}
                onClick={() =>
                  setPassed((value) => value.map((item, i) => (i === index ? !item : item)))
                }
                className={`flex min-h-12 w-full justify-between rounded-xl border-2 border-black px-4 py-3 text-right font-bold focus-visible:ring-4 focus-visible:ring-amber-500 ${passed[index] ? "bg-emerald-200" : "bg-white"}`}
              >
                <span>{marker.label}</span>
                <small>{marker.exception ? "استثناء اتجاهي" : "فحص"}</small>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <output aria-live="polite" className="mt-4 block font-bold">
        اجتاز {passed.filter(Boolean).length} من {markers.length} فحوصات محلية.
      </output>
    </section>
  );
}
