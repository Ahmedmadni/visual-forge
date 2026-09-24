import { useMemo, useState } from "react";

export function MerchandiseSettlementSheet() {
  const [opening] = useState(180);
  const [closing, setClosing] = useState(63);
  const [comps, setComps] = useState(5);
  const [cash, setCash] = useState(2760);
  const [card, setCard] = useState(4120);
  const sold = opening - closing - comps;
  const expected = sold * 60;
  const tender = cash + card;
  const variance = tender - expected;
  const venueShare = useMemo(() => Math.round(tender * 0.15), [tender]);
  return (
    <section
      data-fabrik-preview="verified:live-event-production-operations:merchandise-settlement-sheet"
      dir="rtl"
      aria-label="تسوية مبيعات البضائع"
      className="w-full overflow-hidden rounded-2xl border border-violet-300 bg-white text-slate-950 shadow-xl motion-reduce:[&_*]:transition-none"
    >
      <header className="bg-violet-700 p-5 text-white">
        <p className="text-xs font-bold tracking-widest text-violet-200">
          MERCH SETTLEMENT · BOOTH M2
        </p>
        <h2 className="text-2xl font-black">تسوية نهاية الليلة</h2>
      </header>
      <div className="grid gap-4 p-4 lg:grid-cols-[1fr_18rem]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <caption className="mb-2 text-right font-bold">
              حركة قميص الجولة · سعر الوحدة 60 ر.س
            </caption>
            <thead>
              <tr className="bg-violet-50">
                <th className="p-3 text-right">البيان</th>
                <th>الوحدات</th>
                <th>القيمة</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <th className="p-3 text-right">رصيد الافتتاح</th>
                <td className="text-center">{opening}</td>
                <td className="text-center">—</td>
              </tr>
              <tr>
                <th className="p-3 text-right">رصيد الإغلاق</th>
                <td className="p-2 text-center">
                  <input
                    aria-label="رصيد الإغلاق"
                    type="number"
                    min="0"
                    value={closing}
                    onChange={(event) => setClosing(Number(event.target.value))}
                    className="min-h-11 w-24 rounded-lg border px-2 text-center focus-visible:ring-4 focus-visible:ring-violet-300"
                  />
                </td>
                <td className="text-center">—</td>
              </tr>
              <tr>
                <th className="p-3 text-right">مجاني / تالف</th>
                <td className="p-2 text-center">
                  <input
                    aria-label="الوحدات المجانية أو التالفة"
                    type="number"
                    min="0"
                    value={comps}
                    onChange={(event) => setComps(Number(event.target.value))}
                    className="min-h-11 w-24 rounded-lg border px-2 text-center focus-visible:ring-4 focus-visible:ring-violet-300"
                  />
                </td>
                <td className="text-center">—</td>
              </tr>
              <tr className="font-black">
                <th className="p-3 text-right">المباع المحتسب</th>
                <td className="text-center">{sold}</td>
                <td className="text-center">{expected.toLocaleString("ar-SA")} ر.س</td>
              </tr>
            </tbody>
          </table>
        </div>
        <aside className="space-y-3 rounded-xl bg-slate-950 p-4 text-white">
          <h3 className="font-black">المتحصلات المعدودة</h3>
          <label className="block text-sm">
            نقد
            <input
              type="number"
              value={cash}
              onChange={(event) => setCash(Number(event.target.value))}
              className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-slate-950 focus-visible:ring-4 focus-visible:ring-violet-400"
            />
          </label>
          <label className="block text-sm">
            بطاقات
            <input
              type="number"
              value={card}
              onChange={(event) => setCard(Number(event.target.value))}
              className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-slate-950 focus-visible:ring-4 focus-visible:ring-violet-400"
            />
          </label>
          <dl className="border-t border-slate-700 pt-3 text-sm">
            <div className="flex justify-between">
              <dt>حصة الموقع 15٪</dt>
              <dd>{venueShare} ر.س</dd>
            </div>
            <div className="mt-2 flex justify-between font-bold">
              <dt>صافي الفنان</dt>
              <dd>{tender - venueShare} ر.س</dd>
            </div>
          </dl>
        </aside>
      </div>
      <output
        aria-live="polite"
        className={`block border-t p-3 text-sm font-bold ${variance === 0 ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}`}
      >
        {variance === 0
          ? "تطابق المخزون والمتحصلات؛ التسوية المحلية جاهزة للتوقيع."
          : `فرق التسوية ${variance} ر.س؛ التوقيع متوقف.`}
      </output>
    </section>
  );
}
