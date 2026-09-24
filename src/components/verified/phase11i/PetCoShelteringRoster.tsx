import { useState } from "react";

const animals = [
  { name: "لوز", type: "قط", enclosure: "P-04", due: "21:30" },
  { name: "رعد", type: "كلب", enclosure: "P-07", due: "21:45" },
  { name: "بيلا", type: "طائر", enclosure: "P-11", due: "22:10" },
];

export function PetCoShelteringRoster() {
  const [done, setDone] = useState<string[]>([]);
  const toggle = (name: string) =>
    setDone((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );
  return (
    <article
      data-fabrik-preview="verified:emergency-shelter-operations:pet-co-sheltering-roster"
      dir="rtl"
      aria-label="جدول رعاية الحيوانات المرافقة"
      className="rounded-[2.5rem] bg-emerald-950 p-5 text-emerald-50 motion-reduce:animate-none"
    >
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className="text-5xl">
          🐾
        </span>
        <div>
          <p className="text-xs tracking-widest text-emerald-300">CO-SHELTER · CARE ROUND</p>
          <h2 className="text-2xl font-black">رعاية مرتبطة بالأسرة</h2>
        </div>
      </div>
      <dl className="mt-5 grid gap-3 sm:grid-cols-3">
        {animals.map((animal) => (
          <div key={animal.name} className="rounded-3xl bg-emerald-50 p-4 text-emerald-950">
            <dt className="text-xl font-black">
              {animal.name} <small className="font-normal">· {animal.type}</small>
            </dt>
            <dd className="mt-1">الحظيرة {animal.enclosure}</dd>
            <dd>الرعاية التالية {animal.due}</dd>
            <dd className="mt-3">
              <button
                type="button"
                aria-pressed={done.includes(animal.name)}
                onClick={() => toggle(animal.name)}
                className="min-h-11 w-full rounded-2xl bg-emerald-800 px-3 font-bold text-white focus-visible:ring-4 focus-visible:ring-amber-300"
              >
                {done.includes(animal.name) ? "إعادة فتح الجولة" : "إتمام جولة الرعاية"}
              </button>
            </dd>
          </div>
        ))}
      </dl>
      <details className="mt-4 rounded-2xl border border-emerald-600 p-3">
        <summary className="min-h-11 cursor-pointer py-2 font-bold">تعليمات الفصل والرفق</summary>
        <p className="text-sm">
          لا مشاركة للأوعية، حافظ على مسافة آمنة، وصعّد أي تغير صحي إلى مسؤول الرعاية.
        </p>
      </details>
      <output aria-live="polite" className="mt-3 block text-sm">
        اكتملت {done.length} من {animals.length} جولات محلية.
      </output>
    </article>
  );
}
