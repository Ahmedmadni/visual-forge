import { useState } from "react";

const surfaces = [
  { name: "التسجيل", coverage: 24, blockers: 0 },
  { name: "الدفع", coverage: 18, blockers: 1 },
  { name: "البريد", coverage: 12, blockers: 0 },
];

export function LinguisticSignoffDashboard() {
  const [decisions, setDecisions] = useState<Record<string, string>>({});
  return (
    <section
      data-fabrik-preview="verified:translation-localization-operations:linguistic-signoff-dashboard"
      dir="rtl"
      aria-label="لوحة اعتماد الجودة اللغوية"
      className="rounded-[2rem] bg-cyan-950 p-5 text-cyan-50 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-cyan-300">FINAL LQA · AR-SA</p>
          <h2 className="text-3xl font-black">جاهزية اللغة حسب السطح</h2>
        </div>
        <div className="rounded-2xl bg-cyan-900 px-4 py-2">
          <span className="block text-xs">التزام المسرد</span>
          <strong className="text-2xl">97%</strong>
        </div>
      </header>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-y-2 text-right">
          <thead>
            <tr>
              <th>السطح</th>
              <th>العينات</th>
              <th>الحواجز</th>
              <th>المراجع</th>
              <th>القرار</th>
            </tr>
          </thead>
          <tbody>
            {surfaces.map((surface) => (
              <tr key={surface.name} className="bg-cyan-900">
                <th className="rounded-r-xl p-3">{surface.name}</th>
                <td>{surface.coverage}</td>
                <td className={surface.blockers ? "text-amber-300" : "text-emerald-300"}>
                  {surface.blockers}
                </td>
                <td>رنا</td>
                <td className="rounded-l-xl p-2">
                  <select
                    aria-label={`قرار ${surface.name}`}
                    value={decisions[surface.name] ?? "pending"}
                    onChange={(event) =>
                      setDecisions((value) => ({ ...value, [surface.name]: event.target.value }))
                    }
                    className="min-h-11 rounded-lg bg-cyan-950 px-3 focus-visible:ring-4 focus-visible:ring-cyan-300"
                  >
                    <option value="pending">معلّق</option>
                    <option value="approved">معتمد</option>
                    <option value="waived">استثناء موثق</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-bold">
        اعتمد محليًا {Object.values(decisions).filter((value) => value === "approved").length} من{" "}
        {surfaces.length} أسطح؛ الاستثناءات تبقى منسوبة للمراجع.
      </output>
    </section>
  );
}
