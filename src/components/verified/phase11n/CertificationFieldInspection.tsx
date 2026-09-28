import { useState } from "react";

const checks = [
  "حدود الحقل واضحة",
  "العزل مطابق",
  "النباتات الشاذة منزوعة",
  "الأعشاب المحظورة غائبة",
];

export function CertificationFieldInspection() {
  const [done, setDone] = useState<number[]>([0]);
  const toggle = (index: number) =>
    setDone((items) =>
      items.includes(index) ? items.filter((item) => item !== index) : [...items, index],
    );
  return (
    <section
      data-fabrik-preview="verified:seed-breeding-production:certification-field-inspection"
      dir="rtl"
      aria-label="تفتيش حقل إكثار معتمد"
      className="rounded-3xl border-4 border-emerald-900 bg-emerald-50 p-5 text-emerald-950 motion-reduce:transition-none"
    >
      <div className="grid gap-5 md:grid-cols-[180px_1fr]">
        <aside className="rounded-2xl bg-emerald-900 p-4 text-emerald-50">
          <p className="font-mono text-xs">FIELD 7B</p>
          <strong className="mt-2 block text-5xl">{done.length}/4</strong>
          <span className="text-sm">بنود مطابقة</span>
          <hr className="my-4 border-emerald-700" />
          <p className="text-sm">
            الفئة: أساس
            <br />
            المحصول: قمح
            <br />
            المساحة: 18.4 هـ
          </p>
        </aside>
        <div>
          <p className="font-mono text-xs text-emerald-700">INSPECTION 2 · BOOT STAGE</p>
          <h2 className="text-3xl font-black">الشهادة تُبنى من ملاحظات الحقل</h2>
          <div className="mt-4 grid gap-2">
            {checks.map((check, index) => (
              <label
                key={check}
                className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 font-bold ${done.includes(index) ? "border-emerald-700 bg-white" : "border-amber-500 bg-amber-50"}`}
              >
                <input
                  type="checkbox"
                  checked={done.includes(index)}
                  onChange={() => toggle(index)}
                  className="size-6 accent-emerald-800 focus-visible:ring-4 focus-visible:ring-emerald-500"
                />
                {check}
              </label>
            ))}
          </div>
        </div>
      </div>
      <output aria-live="polite" className="mt-4 block rounded-xl bg-white p-3 font-bold">
        {done.length === checks.length
          ? "مؤهل للمتابعة إلى قرار الاعتماد"
          : `تبقى ${checks.length - done.length} ملاحظات قبل التوصية`}
      </output>
    </section>
  );
}
