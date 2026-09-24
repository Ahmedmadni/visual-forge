import { useState, type FormEvent } from "react";

type Entry = { slate: string; take: number; lens: string; result: string };

export function SlateCameraReport() {
  const [take, setTake] = useState(1);
  const [lens, setLens] = useState("40mm");
  const [result, setResult] = useState("جيدة");
  const [entries, setEntries] = useState<Entry[]>([
    { slate: "21B", take: 1, lens: "40mm", result: "جيدة" },
  ]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setEntries((current) => [...current, { slate: "21B", take, lens, result }]);
    setTake((value) => value + 1);
  };
  return (
    <section
      data-fabrik-preview="verified:film-production-operations:slate-camera-report"
      dir="rtl"
      aria-label="تقرير الكلاكيت والكاميرا"
      className="w-full overflow-hidden rounded-2xl border-4 border-black bg-white text-black motion-reduce:[&_*]:transition-none"
    >
      <header className="grid grid-cols-[1fr_auto] bg-black p-4 text-white">
        <div>
          <p className="font-mono text-xs">CAMERA A · CARD A014</p>
          <h2 className="text-2xl font-black">تقرير الكاميرا</h2>
        </div>
        <div className="bg-lime-300 px-4 py-2 text-center text-black">
          <strong className="block text-xl">21B</strong>
          <span className="text-xs">SLATE</span>
        </div>
      </header>
      <form
        onSubmit={submit}
        className="grid gap-3 border-b-4 border-black bg-lime-50 p-4 sm:grid-cols-4"
      >
        <label className="text-sm">
          رقم اللقطة
          <input
            type="number"
            min="1"
            value={take}
            onChange={(event) => setTake(Number(event.target.value))}
            className="mt-1 min-h-11 w-full rounded border-2 border-black px-3"
          />
        </label>
        <label className="text-sm">
          العدسة
          <select
            value={lens}
            onChange={(event) => setLens(event.target.value)}
            className="mt-1 min-h-11 w-full rounded border-2 border-black px-3"
          >
            <option>24mm</option>
            <option>40mm</option>
            <option>75mm</option>
          </select>
        </label>
        <label className="text-sm">
          النتيجة
          <select
            value={result}
            onChange={(event) => setResult(event.target.value)}
            className="mt-1 min-h-11 w-full rounded border-2 border-black px-3"
          >
            <option>جيدة</option>
            <option>إعادة</option>
            <option>تقنية فقط</option>
          </select>
        </label>
        <button
          type="submit"
          className="min-h-11 self-end rounded bg-black px-4 font-bold text-white focus-visible:ring-4 focus-visible:ring-lime-400"
        >
          إضافة إلى التقرير
        </button>
      </form>
      <ol className="divide-y-2 divide-black p-4">
        {entries.map((entry, index) => (
          <li key={`${entry.take}-${index}`} className="grid grid-cols-4 gap-2 py-3 text-sm">
            <strong>
              {entry.slate}-{entry.take}
            </strong>
            <span>{entry.lens}</span>
            <span>25fps · 180°</span>
            <span
              className={entry.result === "جيدة" ? "font-bold text-emerald-700" : "text-amber-700"}
            >
              {entry.result}
            </span>
          </li>
        ))}
      </ol>
      <output aria-live="polite" className="block bg-black p-3 text-sm text-lime-300">
        سُجلت {entries.length} لقطات محليًا؛ الرقم التالي {take}.
      </output>
    </section>
  );
}
