import { useState } from "react";

const layers = [
  "تثبيت اتجاه العمل",
  "إضافة الغلاف الفاصل",
  "تركيب دعائم التجويف",
  "جرد الملحقات",
  "صورة الحالة النهائية",
];

export function OutgoingCratePackout() {
  const [complete, setComplete] = useState<boolean[]>(layers.map(() => false));
  const ready = complete.every(Boolean);
  const toggle = (index: number) =>
    setComplete((value) => value.map((item, itemIndex) => (itemIndex === index ? !item : item)));
  return (
    <section
      data-fabrik-preview="verified:museum-exhibition-logistics:outgoing-crate-packout"
      dir="rtl"
      aria-label="تعبئة صندوق الشحن المغادر"
      className="rounded-[2rem] border border-orange-300 bg-orange-50 p-5 text-stone-950 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-orange-700">PACKOUT · CR-44</p>
          <h2 className="text-3xl font-black">طبقات التعبئة قبل الختم</h2>
        </div>
        <span className="h-fit rounded-full bg-stone-950 px-4 py-2 font-bold text-white">
          عزم المثبتات 3.2 Nm
        </span>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <div
          aria-label="مقطع الصندوق"
          className="grid min-h-64 place-items-center rounded-3xl bg-orange-200 p-5"
        >
          <div className="w-full max-w-xs border-[12px] border-stone-800 bg-orange-100 p-3">
            <div className="border-4 border-dashed border-orange-500 p-3">
              <div className="grid min-h-32 place-items-center rounded-[45%_55%_35%_65%] bg-stone-300 text-center font-black">
                OBJ-402
                <br />
                وجه العمل ↑
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          {layers.map((layer, index) => (
            <button
              key={layer}
              type="button"
              aria-pressed={complete[index]}
              onClick={() => toggle(index)}
              className={`flex min-h-12 w-full items-center justify-between rounded-xl border-2 px-4 text-right font-bold focus-visible:ring-4 focus-visible:ring-orange-400 ${complete[index] ? "border-emerald-700 bg-emerald-100" : "border-stone-300 bg-white"}`}
            >
              <span>
                {index + 1}. {layer}
              </span>
              <span aria-hidden="true">{complete[index] ? "✓" : "○"}</span>
            </button>
          ))}
        </div>
      </div>
      <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-orange-300 pt-4">
        <output aria-live="polite" className="font-bold">
          {ready
            ? "كل الطبقات موثقة؛ يمكن تسجيل رقم الختم."
            : `متبقٍ ${complete.filter((item) => !item).length} متطلبات قبل الختم.`}
        </output>
        <button
          type="button"
          disabled={!ready}
          className="min-h-12 rounded-xl bg-stone-950 px-5 font-black text-white focus-visible:ring-4 focus-visible:ring-orange-400 disabled:opacity-40"
        >
          تسجيل الختم SE-771
        </button>
      </footer>
    </section>
  );
}
