import { useState } from "react";

const initialLots = [
  { id: "BG-24-031", species: "سدر بلدي", sown: 20, germinated: 14 },
  { id: "BG-24-044", species: "خزامى برية", sown: 20, germinated: 9 },
  { id: "BG-24-052", species: "أكاسيا", sown: 20, germinated: 17 },
];

export function SeedViabilityAssay() {
  const [counts, setCounts] = useState<Record<string, number>>(
    Object.fromEntries(initialLots.map((lot) => [lot.id, lot.germinated])),
  );
  const [activeId, setActiveId] = useState(initialLots[0]!.id);
  const [record, setRecord] = useState<string | null>(null);
  const active = initialLots.find((lot) => lot.id === activeId)!;
  const germinated = counts[active.id] ?? 0;
  const rate = Math.round((germinated / active.sown) * 100);
  const decision = rate >= 70 ? "جاهزة للإكثار" : "تحتاج إعادة اختبار";

  return (
    <section
      data-fabrik-preview="verified:botanical-garden-operations:seed-viability-assay"
      dir="rtl"
      aria-label="اختبار حيوية البذور"
      className="w-full rounded-2xl bg-[#f3f0e6] p-4 text-[#17352b] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="border-b-2 border-[#17352b] pb-4">
        <p className="text-xs font-bold tracking-[0.2em] text-emerald-800">
          مختبر بنك البذور / بيانات تدريبية محلية
        </p>
        <h2 className="mt-2 text-2xl font-black">اختبار حيوية الدُفعات</h2>
        <p className="mt-1 text-sm">حدّث عدد البادرات واحسم إن كانت الدفعة صالحة للإكثار.</p>
      </header>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(17rem,0.7fr)]">
        <div className="overflow-x-auto rounded-xl border border-emerald-900/30 bg-white">
          <table className="w-full min-w-[32rem] text-right text-sm">
            <caption className="p-4 text-right font-bold">نتائج الدُفعات التجريبية</caption>
            <thead className="bg-emerald-950 text-white">
              <tr>
                <th scope="col" className="p-3">
                  الدفعة
                </th>
                <th scope="col" className="p-3">
                  النوع
                </th>
                <th scope="col" className="p-3">
                  مزروعة
                </th>
                <th scope="col" className="p-3">
                  بادرات
                </th>
                <th scope="col" className="p-3">
                  النسبة
                </th>
              </tr>
            </thead>
            <tbody>
              {initialLots.map((lot) => {
                const value = counts[lot.id] ?? 0;
                return (
                  <tr
                    key={lot.id}
                    className={activeId === lot.id ? "bg-emerald-50" : "border-t border-stone-200"}
                  >
                    <th scope="row" className="p-3 font-semibold">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveId(lot.id);
                          setRecord(null);
                        }}
                        aria-pressed={activeId === lot.id}
                        className="min-h-11 rounded-md px-2 text-right underline decoration-emerald-500 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
                      >
                        {lot.id}
                      </button>
                    </th>
                    <td className="p-3">{lot.species}</td>
                    <td className="p-3">{lot.sown}</td>
                    <td className="p-3">{value}</td>
                    <td className="p-3 font-bold">{Math.round((value / lot.sown) * 100)}٪</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <aside
          className="rounded-xl bg-[#17352b] p-5 text-white"
          aria-label="تفاصيل الدفعة المحددة"
        >
          <p className="text-xs text-emerald-200">الدفعة المحددة · {active.id}</p>
          <h3 className="mt-1 text-xl font-bold">{active.species}</h3>
          <div className="my-5 flex items-end gap-1" aria-hidden="true">
            {Array.from({ length: active.sown }, (_, index) => (
              <span
                key={index}
                className={`h-8 min-w-0 flex-1 rounded-t ${index < germinated ? "bg-lime-300" : "bg-white/20"}`}
              />
            ))}
          </div>
          <label htmlFor="viability-count" className="block text-sm font-semibold">
            عدد البادرات: {germinated} من {active.sown}
          </label>
          <input
            id="viability-count"
            type="range"
            min="0"
            max={active.sown}
            value={germinated}
            onChange={(event) => {
              setCounts((current) => ({ ...current, [active.id]: Number(event.target.value) }));
              setRecord(null);
            }}
            className="mt-3 h-11 w-full accent-lime-300"
          />
          <div className="mt-4 flex items-center justify-between border-t border-white/30 pt-4">
            <span>معدل الإنبات</span>
            <strong className="text-3xl tabular-nums">{rate}٪</strong>
          </div>
          <p className="mt-2 text-sm text-lime-200">التوصية: {decision}</p>
          <button
            type="button"
            onClick={() =>
              setRecord(
                `سُجلت محليًا الدفعة ${active.id}: ${germinated} من ${active.sown}، ${decision}.`,
              )
            }
            className="mt-5 min-h-11 w-full rounded-lg bg-lime-300 px-4 font-bold text-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950"
          >
            تثبيت نتيجة المراجعة
          </button>
        </aside>
      </div>
      <output aria-live="polite" className="mt-4 block min-h-6 text-sm font-semibold">
        {record ?? "لم تُثبَّت نتيجة لهذه المراجعة بعد."}
      </output>
    </section>
  );
}
