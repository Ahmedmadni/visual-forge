import { useState } from "react";

const soils = ["رملي ناعم", "طمي متماسك", "حصوي مختلط"];

export function ExcavationContextSheet() {
  const [soil, setSoil] = useState(soils[1]);
  const [features, setFeatures] = useState<string[]>(["فحم"]);
  const [sealed, setSealed] = useState(false);
  const toggle = (feature: string) =>
    setFeatures((current) =>
      current.includes(feature)
        ? current.filter((item) => item !== feature)
        : [...current, feature],
    );
  return (
    <section
      data-fabrik-preview="verified:archaeology-field-operations:excavation-context-sheet"
      dir="rtl"
      aria-label="ورقة سياق حفري"
      className="w-full rounded-2xl bg-[#f4ead7] p-4 text-[#352417] motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="grid gap-3 border-b-4 border-[#8b4a2b] pb-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="text-xs font-black text-[#8b4a2b]">قطاع B / سجل ميداني محلي</p>
          <h2 className="mt-1 text-2xl font-black">ورقة السياق 042</h2>
          <p className="mt-1 text-sm">سجّل بنية الطبقة ومكوّناتها قبل إغلاق السياق.</p>
        </div>
        <span className="rounded-lg border-2 border-[#8b4a2b] px-4 py-2 font-black">
          مربع B4 · منسوب 12.38م
        </span>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_18rem]">
        <div>
          <fieldset>
            <legend className="font-black">تركيب التربة</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {soils.map((item) => (
                <label
                  key={item}
                  className={`flex min-h-14 items-center gap-2 rounded-xl border-2 p-3 ${soil === item ? "border-[#8b4a2b] bg-white" : "border-stone-300"}`}
                >
                  <input
                    type="radio"
                    name="soil"
                    checked={soil === item}
                    onChange={() => {
                      setSoil(item);
                      setSealed(false);
                    }}
                    className="size-5 accent-[#8b4a2b]"
                  />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-5">
            <legend className="font-black">مكوّنات ظاهرة</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {["فحم", "عظم", "فخار", "قوقعة"].map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={features.includes(item)}
                  onClick={() => {
                    toggle(item);
                    setSealed(false);
                  }}
                  className={`min-h-11 rounded-full border-2 px-4 font-bold ${features.includes(item) ? "border-[#8b4a2b] bg-[#8b4a2b] text-white" : "border-stone-400 bg-white"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <aside className="rounded-xl bg-[#352417] p-5 text-white">
          <p className="text-xs text-amber-200">ملخص السياق</p>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt>التربة</dt>
              <dd>{soil}</dd>
            </div>
            <div className="flex justify-between">
              <dt>المكوّنات</dt>
              <dd>{features.length}</dd>
            </div>
            <div className="flex justify-between">
              <dt>الحالة</dt>
              <dd>{sealed ? "مغلق" : "مفتوح"}</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={() => setSealed(true)}
            className="mt-6 min-h-11 w-full rounded-lg bg-amber-300 px-4 font-black text-[#352417] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            إغلاق السياق محليًا
          </button>
        </aside>
      </div>
      <output aria-live="polite" className="mt-4 block min-h-6 text-sm font-bold">
        {sealed
          ? `أُغلقت الورقة 042: ${soil}، والمكوّنات ${features.join("، ") || "لا شيء"}.`
          : "الورقة مفتوحة ولم تُرسل إلى سجل عام."}
      </output>
    </section>
  );
}
