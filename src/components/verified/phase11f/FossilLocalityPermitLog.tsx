import { useState } from "react";

const zones = [
  { id: "A", label: "القطاع A — ضمن التصريح", allowed: true },
  { id: "B", label: "القطاع B — مشاهدة فقط", allowed: false },
  { id: "C", label: "القطاع C — ضمن التصريح", allowed: true },
] as const;

export function FossilLocalityPermitLog() {
  const [zone, setZone] = useState("A");
  const [date, setDate] = useState("2026-09-23");
  const [method, setMethod] = useState("جمع سطحي يدوي");
  const [count, setCount] = useState(3);
  const [recorded, setRecorded] = useState(false);
  const chosen = zones.find((item) => item.id === zone) ?? zones[0];
  const inPeriod = date >= "2026-09-01" && date <= "2026-10-15";
  const compliant =
    chosen.allowed && inPeriod && method === "جمع سطحي يدوي" && count >= 0 && count <= 5;
  return (
    <section
      data-fabrik-preview="verified:geology-field-operations:fossil-locality-permit-log"
      dir="rtl"
      aria-label="سجل امتثال موقع أحفوري"
      className="w-full rounded-2xl border border-amber-300 bg-[#fffdf0] p-4 text-amber-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="grid gap-3 border-b border-amber-300 pb-3 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-xs text-amber-700">PERMIT PA-118 / LOCALITY CHECK</p>
          <h2 className="text-xl font-bold">زيارة موقع أحفوري</h2>
        </div>
        <div
          className={`rounded-xl px-4 py-2 text-sm font-bold ${compliant ? "bg-emerald-700 text-white" : "bg-rose-700 text-white"}`}
        >
          {compliant ? "متوافق مع المثال" : "شرط غير مستوفى"}
        </div>
      </header>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_16rem]">
        <form className="grid gap-3 sm:grid-cols-2">
          <label className="text-xs">
            القطاع
            <select
              value={zone}
              onChange={(event) => {
                setZone(event.target.value);
                setRecorded(false);
              }}
              className="mt-1 min-h-11 w-full rounded-lg border border-amber-300 bg-white px-3 focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              {zones.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs">
            تاريخ الزيارة
            <input
              type="date"
              value={date}
              onChange={(event) => {
                setDate(event.target.value);
                setRecorded(false);
              }}
              className="mt-1 min-h-11 w-full rounded-lg border border-amber-300 bg-white px-3 focus-visible:ring-2 focus-visible:ring-amber-700"
            />
          </label>
          <label className="text-xs">
            طريقة الجمع
            <select
              value={method}
              onChange={(event) => {
                setMethod(event.target.value);
                setRecorded(false);
              }}
              className="mt-1 min-h-11 w-full rounded-lg border border-amber-300 bg-white px-3 focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              <option>جمع سطحي يدوي</option>
              <option>حفر بأداة</option>
              <option>أخذ كتلة</option>
            </select>
          </label>
          <label className="text-xs">
            عدد العينات المخطط
            <input
              type="number"
              min="0"
              max="20"
              value={count}
              onChange={(event) => {
                setCount(Number(event.target.value));
                setRecorded(false);
              }}
              className="mt-1 min-h-11 w-full rounded-lg border border-amber-300 bg-white px-3 focus-visible:ring-2 focus-visible:ring-amber-700"
            />
          </label>
        </form>
        <aside className="rounded-xl border border-amber-300 bg-amber-100 p-3 text-xs">
          <h3 className="mb-2 font-bold">شروط التصريح التوضيحي</h3>
          <ul className="space-y-2">
            <li>الفترة: 1 سبتمبر – 15 أكتوبر</li>
            <li>القطاعان A وC فقط</li>
            <li>جمع سطحي يدوي</li>
            <li>حتى 5 عينات في اليوم</li>
          </ul>
        </aside>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!compliant}
          onClick={() => setRecorded(true)}
          className="min-h-11 rounded-lg bg-amber-800 px-4 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-950 disabled:opacity-40"
        >
          إضافة إلى السجل المحلي
        </button>
        <output aria-live="polite" className="text-sm">
          {recorded
            ? `سُجلت زيارة القطاع ${zone} محليًا ضمن الحد التوضيحي.`
            : !chosen.allowed
              ? "هذا القطاع غير مصرح فيه بالجمع."
              : !inPeriod
                ? "التاريخ خارج فترة المثال."
                : method !== "جمع سطحي يدوي"
                  ? "طريقة الجمع غير مشمولة."
                  : count > 5 || count < 0
                    ? "العدد يتجاوز الحد اليومي أو غير صالح."
                    : "الشروط مستوفاة؛ يمكن تسجيل الزيارة محليًا."}
        </output>
      </div>
    </section>
  );
}
