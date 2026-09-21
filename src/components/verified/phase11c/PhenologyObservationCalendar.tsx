import { useState, type FormEvent } from "react";

const months = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];
const stages = ["براعم", "إزهار", "إثمار", "سكون"] as const;
type Stage = (typeof stages)[number];
type Observation = { id: number; month: number; species: string; stage: Stage; note: string };
const initial: Observation[] = [
  { id: 1, month: 2, species: "سدر بلدي", stage: "براعم", note: "أول براعم على الأغصان الشرقية" },
  { id: 2, month: 3, species: "خزامى برية", stage: "إزهار", note: "أزهار متفتحة في الحوض الجنوبي" },
  { id: 3, month: 3, species: "أكاسيا", stage: "إثمار", note: "قرون صغيرة على ثلاث أشجار" },
];

export function PhenologyObservationCalendar() {
  const [selectedMonth, setSelectedMonth] = useState(3);
  const [observations, setObservations] = useState(initial);
  const [species, setSpecies] = useState("");
  const [stage, setStage] = useState<Stage>("براعم");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState(
    "اختر شهرًا لاستعراض مراحل النباتات، أو أضف رصدًا محليًا.",
  );
  const visible = observations.filter((item) => item.month === selectedMonth);
  const stageCounts = stages.map((item) => ({
    stage: item,
    count: visible.filter((record) => record.stage === item).length,
  }));

  function addObservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = species.trim();
    if (!trimmed) return;
    setObservations((current) => [
      ...current,
      {
        id: Math.max(0, ...current.map((item) => item.id)) + 1,
        month: selectedMonth,
        species: trimmed,
        stage,
        note: note.trim(),
      },
    ]);
    setMessage(`أُضيف رصد ${trimmed} إلى ${months[selectedMonth - 1]} محليًا.`);
    setSpecies("");
    setNote("");
  }

  return (
    <section
      data-fabrik-preview="verified:botanical-garden-operations:phenology-observation-calendar"
      dir="rtl"
      aria-label="تقويم رصد الظواهر النباتية"
      className="w-full rounded-2xl border border-[#b7c7b7] bg-[#eef4f0] p-4 text-[#22392d] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-[#b7c7b7] pb-4">
        <div>
          <p className="text-xs font-bold tracking-[0.15em] text-emerald-800">
            مرصد الحديقة / بيانات تدريبية محلية
          </p>
          <h2 className="mt-2 text-2xl font-bold">مواسم النبات</h2>
          <p className="mt-1 text-sm">سجل البراعم والإزهار والإثمار والسكون عبر العام.</p>
        </div>
        <p className="rounded-full bg-white px-4 py-2 text-sm">
          {observations.length} أرصاد في هذا المثال
        </p>
      </header>

      <nav aria-label="أشهر الرصد" className="mt-5 flex gap-2 overflow-x-auto pb-2">
        {months.map((month, index) => (
          <button
            key={month}
            type="button"
            onClick={() => {
              setSelectedMonth(index + 1);
              setMessage(`يعرض الآن رصد ${month}.`);
            }}
            aria-current={selectedMonth === index + 1 ? "date" : undefined}
            className={`min-h-11 min-w-20 shrink-0 rounded-full px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 ${selectedMonth === index + 1 ? "bg-emerald-900 text-white" : "border border-emerald-900/25 bg-white"}`}
          >
            {month}
          </button>
        ))}
      </nav>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <main className="rounded-xl bg-white p-4 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold">أرصاد {months[selectedMonth - 1]}</h3>
            <span className="text-sm text-emerald-800">{visible.length} سجلات</span>
          </div>
          {visible.length ? (
            <ol className="space-y-3 border-r-2 border-emerald-500 pr-4">
              {visible.map((item) => (
                <li
                  key={item.id}
                  className="relative rounded-lg border border-emerald-100 bg-emerald-50 p-3 before:absolute before:-right-[1.35rem] before:top-5 before:size-3 before:rounded-full before:bg-emerald-700"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong>{item.species}</strong>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-900">
                      {item.stage}
                    </span>
                  </div>
                  <p className="mt-1 text-sm">{item.note || "رصد بلا ملاحظة إضافية"}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setObservations((current) =>
                        current.filter((record) => record.id !== item.id),
                      );
                      setMessage(`حُذف رصد ${item.species} محليًا.`);
                    }}
                    className="mt-2 min-h-11 rounded-md px-2 text-sm text-red-700 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                  >
                    حذف الرصد
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <p className="rounded-lg border border-dashed border-emerald-300 p-6 text-sm">
              لا توجد أرصاد لهذا الشهر. استخدم النموذج لإضافة أول رصد.
            </p>
          )}
          <div className="mt-5 grid grid-cols-2 gap-2 border-t border-emerald-100 pt-4 sm:grid-cols-4">
            {stageCounts.map(({ stage: item, count }) => (
              <div key={item} className="rounded-lg bg-[#eef4f0] p-3 text-center">
                <strong className="block text-xl">{count}</strong>
                <span className="text-xs">{item}</span>
              </div>
            ))}
          </div>
        </main>

        <form onSubmit={addObservation} className="self-start rounded-xl bg-[#d9e8dc] p-4">
          <h3 className="text-lg font-bold">رصد جديد · {months[selectedMonth - 1]}</h3>
          <label className="mt-4 block text-sm font-semibold">
            اسم النبات
            <input
              value={species}
              onChange={(event) => setSpecies(event.target.value)}
              required
              maxLength={60}
              className="mt-2 min-h-11 w-full rounded-lg border border-emerald-900/30 bg-white px-3 font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
            />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            المرحلة
            <select
              value={stage}
              onChange={(event) => setStage(event.target.value as Stage)}
              className="mt-2 min-h-11 w-full rounded-lg border border-emerald-900/30 bg-white px-3 font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
            >
              {stages.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="mt-4 block text-sm font-semibold">
            ملاحظة ميدانية
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              maxLength={180}
              rows={3}
              className="mt-2 w-full rounded-lg border border-emerald-900/30 bg-white p-3 font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
            />
          </label>
          <button
            type="submit"
            className="mt-4 min-h-11 w-full rounded-lg bg-emerald-900 px-4 font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-900 focus-visible:ring-offset-2"
          >
            إضافة إلى التقويم
          </button>
        </form>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-semibold">
        {message}
      </output>
    </section>
  );
}
