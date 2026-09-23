import { useState } from "react";
const finds = [
  { id: "F-18", material: "حديد", issue: "تآكل نشط" },
  { id: "F-23", material: "فخار", issue: "سطح متقشر" },
  { id: "F-31", material: "زجاج", issue: "رطب" },
];
const routes = ["تثبيت فوري", "تجفيف مراقب", "تعبئة مستقرة"];
export function ConservationTriageBoard() {
  const [selected, setSelected] = useState("F-18");
  const [route, setRoute] = useState(routes[0]);
  const [saved, setSaved] = useState(false);
  const find = finds.find((item) => item.id === selected)!;
  return (
    <section
      data-fabrik-preview="verified:archaeology-field-operations:conservation-triage-board"
      dir="rtl"
      aria-label="فرز الحفظ الأولي"
      className="w-full rounded-2xl bg-[#e9f2ef] p-4 text-[#18332d] motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="border-b-2 border-teal-900 pb-4">
        <p className="text-xs font-black text-teal-700">مختبر الموقع / مثال محلي</p>
        <h2 className="mt-1 text-2xl font-black">فرز الحفظ الأولي</h2>
        <p className="mt-1 text-sm">وجّه اللقية وفق مادتها وحالتها المرئية دون تشخيص نهائي.</p>
      </header>
      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_18rem]">
        <div className="grid gap-3 sm:grid-cols-3">
          {finds.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected === item.id}
              onClick={() => {
                setSelected(item.id);
                setSaved(false);
              }}
              className={`min-h-32 rounded-xl border-2 p-4 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-900 ${selected === item.id ? "border-teal-800 bg-white" : "border-teal-200"}`}
            >
              <strong className="text-lg">{item.id}</strong>
              <span className="mt-3 block">{item.material}</span>
              <small className="text-rose-700">{item.issue}</small>
            </button>
          ))}
        </div>
        <aside className="rounded-xl bg-teal-950 p-5 text-white">
          <p className="text-xs text-teal-200">
            {find.id} · {find.material}
          </p>
          <fieldset className="mt-4">
            <legend className="font-black">مسار المعالجة</legend>
            {routes.map((item) => (
              <label
                key={item}
                className="mt-2 flex min-h-11 items-center gap-2 rounded-lg border border-white/20 px-3"
              >
                <input
                  type="radio"
                  name="conservation-route"
                  checked={route === item}
                  onChange={() => {
                    setRoute(item);
                    setSaved(false);
                  }}
                  className="size-5 accent-teal-300"
                />
                {item}
              </label>
            ))}
          </fieldset>
          <button
            type="button"
            onClick={() => setSaved(true)}
            className="mt-4 min-h-11 w-full rounded-lg bg-teal-300 font-black text-teal-950"
          >
            تثبيت المسار
          </button>
        </aside>
      </div>
      <output aria-live="polite" className="mt-4 block min-h-6 text-sm font-bold">
        {saved ? `سُجل ${route} للقية ${find.id} محليًا.` : "لم يُثبت مسار بعد."}
      </output>
    </section>
  );
}
