import { useState } from "react";

const leaves = [
  { name: "نسخة المصدر · 8 صفحات", required: true },
  { name: "خريطة الصفحات", required: true },
  { name: "إقرار المترجم", required: true },
  { name: "مواضع الختم", required: false },
  { name: "تسميات المرفقات", required: false },
];

export function CertifiedTranslationPacket() {
  const [included, setIncluded] = useState<string[]>([]);
  const ready = leaves
    .filter((leaf) => leaf.required)
    .every((leaf) => included.includes(leaf.name));
  const toggle = (name: string) =>
    setIncluded((value) =>
      value.includes(name) ? value.filter((item) => item !== name) : [...value, name],
    );
  return (
    <section
      data-fabrik-preview="verified:translation-localization-operations:certified-translation-packet"
      dir="rtl"
      aria-label="حزمة ترجمة معتمدة"
      className="rounded-3xl bg-stone-100 p-5 text-stone-950 ring-1 ring-stone-300 motion-reduce:transition-none"
    >
      <header className="grid gap-3 border-b-4 border-double border-stone-900 pb-4 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="font-serif text-xs">CERTIFIED PACKET · CP-118</p>
          <h2 className="font-serif text-3xl font-black">ملف مطابق ورقةً بورقة</h2>
        </div>
        <div className="grid h-20 w-20 place-items-center rounded-full border-4 border-red-800 text-center text-xs font-black text-red-800">
          مكان
          <br />
          الختم
        </div>
      </header>
      <div className="mt-5 grid gap-4 md:grid-cols-[1fr_.8fr]">
        <fieldset className="space-y-2">
          <legend className="mb-2 font-bold">أوراق الحزمة</legend>
          {leaves.map((leaf) => (
            <label
              key={leaf.name}
              className="flex min-h-12 items-center gap-3 rounded-xl border bg-white px-3 focus-within:ring-4 focus-within:ring-red-700"
            >
              <input
                type="checkbox"
                checked={included.includes(leaf.name)}
                onChange={() => toggle(leaf.name)}
                className="h-6 w-6 accent-red-800"
              />
              <span>
                {leaf.name} {leaf.required && <strong className="text-red-800">*</strong>}
              </span>
            </label>
          ))}
        </fieldset>
        <aside className="rounded-2xl border-2 border-stone-900 bg-white p-4">
          <p className="text-sm">التسلسل</p>
          <strong className="block text-4xl">
            {included.length}/{leaves.length}
          </strong>
          <p className="mt-4">الصفحات: AR 1–8 ↔ EN 1–8</p>
          <button
            type="button"
            disabled={!ready}
            className="mt-5 min-h-12 w-full rounded-xl bg-stone-950 font-bold text-white focus-visible:ring-4 focus-visible:ring-red-700 disabled:opacity-40"
          >
            تسجيل ختم التسليم
          </button>
        </aside>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-bold">
        {ready ? "المتطلبات الإلزامية مكتملة." : "الختم محجوب حتى اكتمال المصدر والخريطة والإقرار."}
      </output>
    </section>
  );
}
