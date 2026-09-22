import { useMemo, useState } from "react";

const proposals = [
  { id: "P-081", title: "غلاف كوكب فائق", hours: 4, science: 86, readiness: 92 },
  { id: "P-114", title: "نشاط نواة مجرية", hours: 6, science: 94, readiness: 71 },
  { id: "P-126", title: "مسح عناقيد مفتوحة", hours: 3, science: 76, readiness: 88 },
];

export function TelescopeTimeAllocation() {
  const [selected, setSelected] = useState<string[]>(["P-081"]);
  const [capacity, setCapacity] = useState(10);
  const [notice, setNotice] = useState("المحاكاة لا تعتمد طلبات أو ساعات عامة.");
  const used = useMemo(
    () =>
      proposals
        .filter((proposal) => selected.includes(proposal.id))
        .reduce((sum, proposal) => sum + proposal.hours, 0),
    [selected],
  );

  const toggle = (id: string) => {
    const proposal = proposals.find((item) => item.id === id)!;
    setSelected((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      const occupied = proposals
        .filter((item) => current.includes(item.id))
        .reduce((sum, item) => sum + item.hours, 0);
      if (occupied + proposal.hours > capacity) {
        setNotice(`لا تتسع الدورة لإضافة ${proposal.hours} ساعات أخرى.`);
        return current;
      }
      setNotice(`أُضيف المقترح ${id} إلى مسودة التوزيع المحلية.`);
      return [...current, id];
    });
  };

  return (
    <section
      data-fabrik-preview="verified:astronomy-observatory-operations:telescope-time-allocation"
      dir="rtl"
      aria-label="توزيع وقت التلسكوب"
      className="w-full rounded-2xl bg-[#f5f1e8] p-4 text-[#1d2633] motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="grid gap-4 border-b-2 border-[#1d2633] pb-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="text-xs font-bold text-indigo-700">لجنة الوقت / مثال قرار محلي</p>
          <h2 className="mt-1 text-2xl font-black">لوحة توزيع ساعات الرصد</h2>
          <p className="mt-1 text-sm">
            وازن القيمة العلمية والجاهزية قبل إدخال المقترح في المسودة.
          </p>
        </div>
        <div className="rounded-xl bg-[#1d2633] px-5 py-3 text-center text-white">
          <span className="block text-xs text-indigo-200">المستخدم من {capacity}</span>
          <strong className="text-2xl tabular-nums">{used} س</strong>
        </div>
      </header>

      <label className="mt-5 block max-w-sm text-sm font-bold">
        سعة الدورة: {capacity} ساعات
        <input
          type="range"
          min="8"
          max="16"
          value={capacity}
          onChange={(event) => setCapacity(Number(event.target.value))}
          className="mt-2 h-11 w-full accent-indigo-700"
        />
      </label>

      <div className="mt-4 grid gap-3 lg:grid-cols-3">
        {proposals.map((proposal) => {
          const checked = selected.includes(proposal.id);
          const score = Math.round(proposal.science * 0.65 + proposal.readiness * 0.35);
          return (
            <article
              key={proposal.id}
              className={`rounded-xl border-2 p-4 ${checked ? "border-indigo-700 bg-indigo-50" : "border-stone-300 bg-white"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <small className="font-bold text-indigo-700">{proposal.id}</small>
                  <h3 className="mt-1 font-black">{proposal.title}</h3>
                </div>
                <span className="rounded-full bg-[#1d2633] px-3 py-1 text-sm font-bold text-white">
                  {proposal.hours} س
                </span>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <div className="flex justify-between">
                    <dt>القيمة العلمية</dt>
                    <dd>{proposal.science}</dd>
                  </div>
                  <div className="mt-1 h-2 rounded bg-stone-200">
                    <div
                      className="h-2 rounded bg-indigo-600"
                      style={{ width: `${proposal.science}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between">
                    <dt>الجاهزية</dt>
                    <dd>{proposal.readiness}</dd>
                  </div>
                  <div className="mt-1 h-2 rounded bg-stone-200">
                    <div
                      className="h-2 rounded bg-amber-500"
                      style={{ width: `${proposal.readiness}%` }}
                    />
                  </div>
                </div>
              </dl>
              <div className="mt-4 flex items-center justify-between border-t border-stone-300 pt-3">
                <strong>النتيجة {score}</strong>
                <button
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggle(proposal.id)}
                  className="min-h-11 rounded-lg bg-indigo-700 px-4 font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-900"
                >
                  {checked ? "إزالة" : "إضافة"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
      <output
        aria-live="polite"
        className="mt-4 block min-h-6 text-sm font-semibold text-indigo-800"
      >
        {notice}
      </output>
    </section>
  );
}
