import { useState, type FormEvent } from "react";

const initialChecks = [
  { time: "18:00", value: 4.1, witness: "ريم" },
  { time: "20:00", value: 4.4, witness: "سامي" },
];

export function MedicationRefrigerationLog() {
  const [checks, setChecks] = useState(initialChecks);
  const [value, setValue] = useState("4.2");
  const latest = checks.at(-1)!;
  const add = (event: FormEvent) => {
    event.preventDefault();
    setChecks((current) => [
      ...current,
      { time: "22:00", value: Number(value), witness: "المشرف" },
    ]);
  };
  const alert = latest.value < 2 || latest.value > 8;
  return (
    <aside
      data-fabrik-preview="verified:emergency-shelter-operations:medication-refrigeration-log"
      dir="rtl"
      aria-label="سجل تبريد الأدوية"
      className="rounded-[2rem] bg-sky-100 p-5 text-sky-950 shadow-[inset_0_0_0_2px_#075985] motion-reduce:shadow-none"
    >
      <div className="flex flex-wrap justify-between gap-3">
        <h2 className="text-2xl font-black">ثلاجة الأدوية · R2</h2>
        <mark className="rounded-full bg-sky-900 px-4 py-2 font-bold text-white">النطاق 2–8°م</mark>
      </div>
      <meter
        min="0"
        max="12"
        low={2}
        high={8}
        optimum={4}
        value={latest.value}
        className="mt-5 h-6 w-full"
      >
        {latest.value}
      </meter>
      <output
        aria-live="polite"
        className={`mt-3 block rounded-xl p-3 font-bold ${alert ? "bg-red-100 text-red-900" : "bg-white"}`}
      >
        آخر قراءة {latest.value}°م · شاهد: {latest.witness}
        {alert ? " · مراجعة مطلوبة" : " · ضمن النطاق"}
      </output>
      <ol className="my-4 flex gap-3 overflow-x-auto pb-2">
        {checks.map((check, index) => (
          <li
            key={`${check.time}-${index}`}
            className="min-w-36 rounded-2xl border border-sky-400 bg-white p-3"
          >
            <time>{check.time}</time>
            <strong className="block text-2xl">{check.value}°</strong>
            <small>{check.witness}</small>
          </li>
        ))}
      </ol>
      <form onSubmit={add} className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <label className="font-bold">
          قراءة 22:00
          <input
            type="number"
            step="0.1"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-xl border border-sky-700 bg-white px-3"
          />
        </label>
        <button
          type="submit"
          className="min-h-11 self-end rounded-xl bg-sky-900 px-5 font-black text-white focus-visible:ring-4 focus-visible:ring-sky-500"
        >
          إضافة القراءة
        </button>
      </form>
    </aside>
  );
}
