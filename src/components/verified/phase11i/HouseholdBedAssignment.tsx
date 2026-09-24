import { useState } from "react";

const bays = [
  { id: "B-4", beds: 4, note: "قريب من دورة المياه", free: true },
  { id: "C-2", beds: 3, note: "منطقة عائلية هادئة", free: true },
  { id: "A-8", beds: 5, note: "ممر ضيق", free: false },
];

export function HouseholdBedAssignment() {
  const [selected, setSelected] = useState("B-4");
  const bay = bays.find((item) => item.id === selected)!;
  return (
    <main
      data-fabrik-preview="verified:emergency-shelter-operations:household-bed-assignment"
      dir="rtl"
      aria-label="تخصيص أسرة المأوى"
      className="overflow-hidden rounded-3xl bg-indigo-950 text-white motion-reduce:transition-none"
    >
      <div className="grid gap-5 p-5 md:grid-cols-[1fr_18rem]">
        <article>
          <p className="text-xs font-bold tracking-[.3em] text-indigo-300">HOUSEHOLD 42</p>
          <h2 className="mt-1 text-3xl font-black">تجميع الأسرة في باحة واحدة</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {bays.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={!item.free}
                onClick={() => setSelected(item.id)}
                className={`min-h-20 rounded-2xl border-2 p-3 text-right focus-visible:ring-4 focus-visible:ring-lime-300 disabled:opacity-40 ${selected === item.id ? "border-lime-300 bg-indigo-800" : "border-indigo-500"}`}
              >
                <b className="block text-xl">{item.id}</b>
                <span>{item.beds} أسرّة</span>
              </button>
            ))}
          </div>
        </article>
        <aside className="rounded-3xl bg-lime-300 p-5 text-indigo-950">
          <span className="text-sm font-bold">المساحة المختارة</span>
          <strong className="mt-1 block text-5xl">{bay.id}</strong>
          <p className="mt-3">{bay.note}</p>
          <dl className="mt-5 grid grid-cols-2 gap-2">
            <div>
              <dt>المطلوب</dt>
              <dd className="font-black">3 أسرّة</dd>
            </div>
            <div>
              <dt>المتاح</dt>
              <dd className="font-black">{bay.beds}</dd>
            </div>
          </dl>
          <output aria-live="polite" className="mt-5 block rounded-xl bg-white p-3 text-sm">
            حجز محلي جاهز للمراجعة؛ لا يوجد ربط بسجل الضيوف.
          </output>
          <button
            type="button"
            className="mt-3 min-h-11 w-full rounded-xl bg-indigo-950 px-4 font-black text-white focus-visible:ring-4 focus-visible:ring-white"
          >
            تأكيد التخصيص
          </button>
        </aside>
      </div>
    </main>
  );
}
