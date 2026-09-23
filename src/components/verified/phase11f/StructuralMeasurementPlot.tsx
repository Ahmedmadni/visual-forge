import { useState } from "react";

type Reading = { id: number; kind: string; strike: number; dip: number; direction: string };
const seed: Reading[] = [{ id: 1, kind: "تطبق", strike: 45, dip: 28, direction: "جنوب شرق" }];

export function StructuralMeasurementPlot() {
  const [readings, setReadings] = useState(seed);
  const [kind, setKind] = useState("تطبق");
  const [strike, setStrike] = useState(90);
  const [dip, setDip] = useState(35);
  const [direction, setDirection] = useState("جنوب");
  const [notice, setNotice] = useState("قياس واحد في دفتر الموقع المحلي.");
  return (
    <section
      data-fabrik-preview="verified:geology-field-operations:structural-measurement-plot"
      dir="rtl"
      aria-label="سجل قياسات البنية الجيولوجية"
      className="w-full rounded-2xl border border-blue-300 bg-[#eff6ff] p-4 text-blue-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-xs text-blue-700">STRUCTURE / STATION S-08</p>
          <h2 className="text-xl font-bold">قياسات الاتجاه والميل</h2>
        </div>
        <span className="rounded-full bg-blue-900 px-3 py-1 text-xs text-white">
          {readings.length} قياسات
        </span>
      </header>
      <div className="mt-4 grid gap-4 md:grid-cols-[15rem_1fr]">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (
              !Number.isInteger(strike) ||
              strike < 0 ||
              strike > 359 ||
              !Number.isInteger(dip) ||
              dip < 0 ||
              dip > 90
            ) {
              setNotice("الاتجاه يجب أن يكون 0–359 والميل 0–90 بدرجات صحيحة.");
              return;
            }
            const id = Math.max(0, ...readings.map((item) => item.id)) + 1;
            setReadings((items) => [...items, { id, kind, strike, dip, direction }]);
            setNotice(`أضيف قياس ${kind}: ${strike}° / ${dip}°.`);
          }}
          className="space-y-2 rounded-xl bg-white p-3"
        >
          <label className="block text-xs">
            نوع السطح
            <select
              value={kind}
              onChange={(event) => setKind(event.target.value)}
              className="mt-1 min-h-11 w-full rounded-lg border border-blue-300 px-2 focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <option>تطبق</option>
              <option>فاصل</option>
              <option>صدع</option>
              <option>تورق</option>
            </select>
          </label>
          <label className="block text-xs">
            الاتجاه 0–359
            <input
              type="number"
              min="0"
              max="359"
              value={strike}
              onChange={(event) => setStrike(Number(event.target.value))}
              className="mt-1 min-h-11 w-full rounded-lg border border-blue-300 px-3 focus-visible:ring-2 focus-visible:ring-blue-700"
            />
          </label>
          <label className="block text-xs">
            الميل 0–90
            <input
              type="number"
              min="0"
              max="90"
              value={dip}
              onChange={(event) => setDip(Number(event.target.value))}
              className="mt-1 min-h-11 w-full rounded-lg border border-blue-300 px-3 focus-visible:ring-2 focus-visible:ring-blue-700"
            />
          </label>
          <label className="block text-xs">
            جهة الميل
            <input
              value={direction}
              onChange={(event) => setDirection(event.target.value)}
              className="mt-1 min-h-11 w-full rounded-lg border border-blue-300 px-3 focus-visible:ring-2 focus-visible:ring-blue-700"
            />
          </label>
          <button
            type="submit"
            className="min-h-11 w-full rounded-lg bg-blue-800 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-950"
          >
            إضافة القياس
          </button>
        </form>
        <div className="grid gap-3 sm:grid-cols-[12rem_1fr]">
          <div
            className="relative aspect-square rounded-full border-4 border-blue-300 bg-white"
            aria-label="مخطط دائري مبسط للاتجاهات"
          >
            <span className="absolute left-1/2 top-1 -translate-x-1/2 text-xs">ش</span>
            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-xs">ج</span>
            <span className="absolute right-1 top-1/2 -translate-y-1/2 text-xs">ق</span>
            <span className="absolute left-1 top-1/2 -translate-y-1/2 text-xs">غ</span>
            {readings.map((reading) => (
              <span
                key={reading.id}
                title={`${reading.strike}°/${reading.dip}°`}
                className="absolute left-1/2 top-1/2 h-0.5 w-[42%] origin-left bg-blue-700"
                style={{ transform: `rotate(${reading.strike - 90}deg)` }}
              />
            ))}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[330px] text-right text-xs">
              <thead>
                <tr className="bg-blue-900 text-white">
                  <th className="p-2">#</th>
                  <th>النوع</th>
                  <th>الاتجاه</th>
                  <th>الميل</th>
                  <th>الجهة</th>
                </tr>
              </thead>
              <tbody>
                {readings.map((reading) => (
                  <tr key={reading.id} className="border-b border-blue-200 bg-white">
                    <td className="p-2">{reading.id}</td>
                    <td>{reading.kind}</td>
                    <td>{reading.strike}°</td>
                    <td>{reading.dip}°</td>
                    <td>{reading.direction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm">
        {notice} المخطط تمثيل اتجاهي مبسط وليس شبكة ستيريوغرافية.
      </output>
    </section>
  );
}
