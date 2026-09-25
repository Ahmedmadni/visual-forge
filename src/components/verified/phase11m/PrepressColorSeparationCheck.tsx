import { useState } from "react";

const plates = [
  { name: "C", color: "bg-cyan-400" },
  { name: "M", color: "bg-fuchsia-500" },
  { name: "Y", color: "bg-yellow-300" },
  { name: "K", color: "bg-black text-white" },
];
export function PrepressColorSeparationCheck() {
  const [visible, setVisible] = useState([0, 1, 2, 3]);
  return (
    <section
      data-fabrik-preview="verified:publishing-print-production:prepress-color-separation-check"
      dir="rtl"
      aria-label="فحص فصل ألوان ما قبل الطباعة"
      className="rounded-3xl border border-slate-300 bg-slate-100 p-5 text-slate-950 motion-reduce:transition-none"
    >
      <header>
        <p className="font-mono text-xs">PDF/X-4 · OUTPUT FOGRA39</p>
        <h2 className="text-3xl font-black">شاهد كل لوح قبل الحبر</h2>
      </header>
      <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto]">
        <div className="relative min-h-52 overflow-hidden rounded-2xl bg-white p-6">
          <div className="text-5xl font-black">
            عنوان
            <br />
            ملوّن
          </div>
          {visible.map((index) => (
            <div
              key={index}
              className={`absolute inset-6 mix-blend-multiply opacity-30 ${plates[index]!.color}`}
            />
          ))}
        </div>
        <fieldset className="grid grid-cols-2 gap-2">
          <legend className="sr-only">ألواح الفصل</legend>
          {plates.map((plate, index) => (
            <label
              key={plate.name}
              className={`flex min-h-16 cursor-pointer items-center justify-center rounded-xl font-black ${plate.color}`}
            >
              <input
                type="checkbox"
                checked={visible.includes(index)}
                onChange={() =>
                  setVisible((items) =>
                    items.includes(index)
                      ? items.filter((item) => item !== index)
                      : [...items, index],
                  )
                }
                className="ml-2 size-6 focus-visible:ring-4 focus-visible:ring-blue-600"
              />
              {plate.name}
            </label>
          ))}
        </fieldset>
      </div>
      <output aria-live="polite" className="mt-4 block">
        الألواح المرئية: {visible.map((index) => plates[index]!.name).join(" + ") || "لا شيء"}
      </output>
    </section>
  );
}
