import { useState } from "react";

const stations = ["المدخل", "الحوض الجاف", "الممر العطري", "البركة"] as const;
const pollinators = ["نحل بري", "فراشة", "خنفساء", "ذبابة زهور"] as const;
type Counts = Record<string, number>;
const cellKey = (station: string, pollinator: string) => `${station}:${pollinator}`;

export function PollinatorTransectCount() {
  const [station, setStation] = useState<string>(stations[0]);
  const [counts, setCounts] = useState<Counts>({});
  const [notice, setNotice] = useState(
    "اختر محطة وعدّل عدد الملقحات التي رصدتها في هذا المثال المحلي.",
  );
  const stationTotal = pollinators.reduce(
    (total, kind) => total + (counts[cellKey(station, kind)] ?? 0),
    0,
  );
  const routeTotal = Object.values(counts).reduce((total, value) => total + value, 0);
  const activeKinds = pollinators.filter((kind) =>
    stations.some((place) => (counts[cellKey(place, kind)] ?? 0) > 0),
  ).length;

  function change(kind: string, delta: number) {
    const key = cellKey(station, kind);
    setCounts((current) => ({ ...current, [key]: Math.max(0, (current[key] ?? 0) + delta) }));
    setNotice(`${delta > 0 ? "زادت" : "انخفضت"} ملاحظة ${kind} في محطة ${station}.`);
  }

  return (
    <section
      data-fabrik-preview="verified:botanical-garden-operations:pollinator-transect-count"
      dir="rtl"
      aria-label="مسح ملقحات الحديقة"
      className="w-full rounded-2xl border border-amber-300 bg-[#fff8e8] p-4 text-[#453019] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-wrap justify-between gap-4 border-b-2 border-amber-800 pb-4">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-amber-900">
            مسار التنوع الحيوي / سجل تدريبي محلي
          </p>
          <h2 className="mt-2 text-2xl font-black">عدّ الملقحات</h2>
          <p className="mt-1 text-sm">اتبع أربع محطات وسجل المشاهدات في كل منها.</p>
        </div>
        <div className="flex gap-4 rounded-xl bg-amber-900 p-3 text-white">
          <p className="text-center text-xs">
            المشاهدات<strong className="block text-2xl">{routeTotal}</strong>
          </p>
          <p className="border-r border-white/40 pr-4 text-center text-xs">
            المجموعات<strong className="block text-2xl">{activeKinds}</strong>
          </p>
        </div>
      </header>

      <div className="mt-5 grid gap-5 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav aria-label="محطات مسار المسح" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          {stations.map((place, index) => (
            <button
              key={place}
              type="button"
              onClick={() => {
                setStation(place);
                setNotice(`محطة ${place} محددة.`);
              }}
              aria-current={station === place ? "step" : undefined}
              className={`flex min-h-14 items-center gap-3 rounded-xl border p-3 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 ${station === place ? "border-amber-900 bg-amber-900 text-white" : "border-amber-300 bg-white"}`}
            >
              <span
                aria-hidden="true"
                className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold ${station === place ? "bg-white text-amber-900" : "bg-amber-100"}`}
              >
                {index + 1}
              </span>
              <span className="text-sm font-bold">{place}</span>
            </button>
          ))}
        </nav>

        <main className="rounded-xl border border-amber-200 bg-white p-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs text-amber-800">المحطة الحالية</p>
              <h3 className="text-xl font-bold">{station}</h3>
            </div>
            <strong className="text-sm">{stationTotal} مشاهدات</strong>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {pollinators.map((kind) => {
              const count = counts[cellKey(station, kind)] ?? 0;
              return (
                <div key={kind} className="rounded-xl border border-amber-200 bg-amber-50 p-3">
                  <div className="flex items-center justify-between">
                    <strong>{kind}</strong>
                    <span className="text-2xl font-black tabular-nums">{count}</span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => change(kind, 1)}
                      aria-label={`زيادة ${kind} في ${station}`}
                      className="min-h-11 flex-1 rounded-lg bg-amber-800 font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-900"
                    >
                      + إضافة
                    </button>
                    <button
                      type="button"
                      onClick={() => change(kind, -1)}
                      disabled={count === 0}
                      aria-label={`إنقاص ${kind} في ${station}`}
                      className="min-h-11 flex-1 rounded-lg border border-amber-800 font-bold text-amber-900 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-900"
                    >
                      − تصحيح
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-amber-300 bg-white">
        <table className="w-full min-w-[30rem] text-center text-sm">
          <caption className="p-3 text-right font-bold">ملخص المسار حسب المحطة</caption>
          <thead className="bg-amber-100">
            <tr>
              <th scope="col" className="p-2 text-right">
                المحطة
              </th>
              {pollinators.map((kind) => (
                <th scope="col" key={kind} className="p-2">
                  {kind}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stations.map((place) => (
              <tr key={place} className="border-t border-amber-100">
                <th scope="row" className="p-2 text-right">
                  {place}
                </th>
                {pollinators.map((kind) => (
                  <td key={kind} className="p-2 tabular-nums">
                    {counts[cellKey(place, kind)] ?? 0}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-semibold">
        {notice}
      </output>
    </section>
  );
}
