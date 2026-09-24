import { useState } from "react";

const props = [
  { id: "P-14", name: "رسالة مختومة", place: "درج المكتب · أعلى", owner: "مها", required: true },
  { id: "P-22", name: "مفتاح نحاسي", place: "جيب المعطف", owner: "ياسر", required: true },
  { id: "D-08", name: "كتاب أحمر", place: "رف المكتبة 2", owner: "ندى", required: false },
  { id: "P-31", name: "كأس زجاجي", place: "صينية يمين", owner: "مها", required: true },
];

export function PropPresetChecklist() {
  const [checked, setChecked] = useState<string[]>(["D-08"]);
  const toggle = (id: string) =>
    setChecked((items) =>
      items.includes(id) ? items.filter((item) => item !== id) : [...items, id],
    );
  const missing = props.filter((item) => item.required && !checked.includes(item.id));
  return (
    <section
      data-fabrik-preview="verified:live-theatre-operations:prop-preset-checklist"
      dir="rtl"
      aria-label="قائمة تجهيز الإكسسوارات"
      className="w-full overflow-hidden border-2 border-rose-800 bg-rose-50 text-rose-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="grid gap-3 bg-rose-800 p-4 text-white sm:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-xs">ACT 1 · SCENE 6 · STAGE RIGHT</p>
          <h2 className="text-2xl font-black">تجهيز الإكسسوارات</h2>
        </div>
        <span className="self-center border border-white px-4 py-2">
          {missing.length ? `${missing.length} مطلوب` : "مكتمل"}
        </span>
      </header>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b-2 border-rose-800 text-right">
            <th className="p-3">تأكيد</th>
            <th>القطعة</th>
            <th className="hidden sm:table-cell">الموضع</th>
            <th>المسؤول</th>
          </tr>
        </thead>
        <tbody>
          {props.map((prop) => (
            <tr key={prop.id} className="border-b border-rose-200">
              <td className="p-2">
                <button
                  type="button"
                  onClick={() => toggle(prop.id)}
                  aria-pressed={checked.includes(prop.id)}
                  className={`min-h-11 min-w-11 rounded focus-visible:outline focus-visible:outline-4 focus-visible:outline-rose-400 ${checked.includes(prop.id) ? "bg-emerald-600 text-white" : "border-2 border-rose-800"}`}
                >
                  {checked.includes(prop.id) ? "✓" : "—"}
                </button>
              </td>
              <td>
                <strong>{prop.name}</strong>
                <small className="block font-mono">
                  {prop.id}
                  {prop.required ? " · مطلوب" : " · بديل"}
                </small>
              </td>
              <td className="hidden sm:table-cell">{prop.place}</td>
              <td>{prop.owner}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <output aria-live="polite" className="block bg-white p-3 font-bold">
        {missing.length
          ? `لا يمكن فتح المشهد: ${missing.map((item) => item.name).join("، ")}.`
          : "كل القطع المطلوبة في مواضعها المحلية."}
      </output>
    </section>
  );
}
