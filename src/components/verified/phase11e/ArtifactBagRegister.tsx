import { useState } from "react";

const bags = [
  { id: "BG-104", context: "042", material: "فخار", status: "موسوم" },
  { id: "BG-105", context: "042", material: "عظم", status: "ينتظر الوزن" },
  { id: "BG-106", context: "031", material: "زجاج", status: "موسوم" },
];

export function ArtifactBagRegister() {
  const [active, setActive] = useState(bags[1]!.id);
  const [weight, setWeight] = useState(0);
  const [registered, setRegistered] = useState(false);
  const bag = bags.find((item) => item.id === active)!;
  return (
    <section
      data-fabrik-preview="verified:archaeology-field-operations:artifact-bag-register"
      dir="rtl"
      aria-label="سجل أكياس اللقى"
      className="w-full rounded-2xl bg-[#fffaf0] p-4 text-slate-950 motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="border-b-4 border-black pb-4">
        <p className="text-xs font-black tracking-[0.16em]">مخزن الموقع / سجل محلي</p>
        <h2 className="mt-1 text-2xl font-black">محطة تسجيل أكياس اللقى</h2>
        <p className="mt-1 text-sm">طابق الملصق مع السياق ثم أضف الوزن قبل التسليم.</p>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-3">
          {bags.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActive(item.id);
                setWeight(0);
                setRegistered(false);
              }}
              aria-pressed={active === item.id}
              className={`grid min-h-20 w-full grid-cols-[auto_1fr_auto] items-center gap-4 rounded-xl border-2 p-4 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${active === item.id ? "border-black bg-amber-200" : "border-stone-300 bg-white"}`}
            >
              <span className="grid size-12 place-items-center rounded-lg bg-black font-black text-white">
                {item.context}
              </span>
              <span>
                <strong className="block">{item.id}</strong>
                <small>{item.material}</small>
              </span>
              <span className="rounded-full border border-black px-3 py-1 text-xs">
                {item.status}
              </span>
            </button>
          ))}
        </div>
        <aside className="rounded-xl border-4 border-black bg-white p-5">
          <p className="text-xs">الكيس المحدد</p>
          <h3 className="mt-1 text-2xl font-black">{bag.id}</h3>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt>السياق</dt>
              <dd>{bag.context}</dd>
            </div>
            <div className="flex justify-between">
              <dt>المادة</dt>
              <dd>{bag.material}</dd>
            </div>
          </dl>
          <label className="mt-5 block text-sm font-bold">
            الوزن بالغرام
            <input
              type="number"
              min="0"
              value={weight}
              onChange={(e) => {
                setWeight(Number(e.target.value));
                setRegistered(false);
              }}
              className="mt-2 min-h-11 w-full rounded-lg border-2 border-black px-3"
            />
          </label>
          <button
            type="button"
            disabled={weight <= 0}
            onClick={() => setRegistered(true)}
            className="mt-4 min-h-11 w-full rounded-lg bg-black px-4 font-black text-white disabled:opacity-40"
          >
            تسجيل الاستلام
          </button>
          <output aria-live="polite" className="mt-3 block min-h-10 text-sm font-bold">
            {registered
              ? `سُجل ${bag.id} بوزن ${weight}غ محليًا.`
              : "أدخل وزنًا صالحًا لإتمام السجل."}
          </output>
        </aside>
      </div>
    </section>
  );
}
