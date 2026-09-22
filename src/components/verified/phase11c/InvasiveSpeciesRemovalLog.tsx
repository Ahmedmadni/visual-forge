import { useState, type FormEvent } from "react";

type Zone = { id: string; name: string; species: string; estimated: number };
type Entry = { zoneId: string; cleared: number; method: string; revisit: string };
const zones: Zone[] = [
  { id: "N", name: "الحافة الشمالية", species: "نبات متسلق دخيل", estimated: 80 },
  { id: "E", name: "المنحدر الشرقي", species: "عشب دخيل", estimated: 120 },
  { id: "W", name: "حافة البركة", species: "قصب دخيل", estimated: 60 },
];
const methods = ["اقتلاع يدوي", "قص وإزالة", "عزل ومراقبة"];

export function InvasiveSpeciesRemovalLog() {
  const [selectedId, setSelectedId] = useState("N");
  const [cleared, setCleared] = useState(0);
  const [method, setMethod] = useState(methods[0]!);
  const [revisit, setRevisit] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [message, setMessage] = useState("سجل جولة إزالة محلية ثم راجع المساحة المتبقية للمتابعة.");
  const selected = zones.find((zone) => zone.id === selectedId)!;
  const clearedByZone = (id: string) =>
    entries.filter((entry) => entry.zoneId === id).reduce((sum, entry) => sum + entry.cleared, 0);
  const remaining = Math.max(0, selected.estimated - clearedByZone(selectedId));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = Math.min(remaining, Math.max(0, cleared));
    if (amount === 0) {
      setMessage("أدخل مساحة أكبر من صفر ولا تتجاوز المتبقي في هذه المنطقة.");
      return;
    }
    setEntries((current) => [...current, { zoneId: selectedId, cleared: amount, method, revisit }]);
    setCleared(0);
    setMessage(`سُجلت إزالة ${amount} م² في ${selected.name} محليًا، وموعد المراجعة ${revisit}.`);
  }

  return (
    <section
      data-fabrik-preview="verified:botanical-garden-operations:invasive-species-removal-log"
      dir="rtl"
      aria-label="سجل إزالة الأنواع الدخيلة"
      className="w-full rounded-2xl bg-[#f0eee7] p-4 text-[#2e3d29] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#4f5e32] pb-4">
        <div>
          <p className="text-xs font-bold tracking-[0.17em] text-[#5c673a]">
            استعادة الموائل / بيانات مناطق توضيحية
          </p>
          <h2 className="mt-2 text-2xl font-black">سجل إزالة النباتات الدخيلة</h2>
          <p className="mt-1 text-sm">
            وثّق مساحة العمل وطريقة الإزالة وموعد إعادة الفحص لكل منطقة.
          </p>
        </div>
        <div className="rounded-xl bg-[#4f5e32] px-5 py-3 text-white">
          <span className="block text-xs">إجمالي موثّق محليًا</span>
          <strong className="text-2xl">
            {entries.reduce((sum, entry) => sum + entry.cleared, 0)} م²
          </strong>
        </div>
      </header>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div>
          <nav aria-label="مناطق الاستعادة" className="grid gap-3 sm:grid-cols-3">
            {zones.map((zone) => {
              const done = clearedByZone(zone.id);
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(zone.id);
                    setCleared(0);
                    setMessage(`المنطقة ${zone.name} محددة.`);
                  }}
                  aria-pressed={selectedId === zone.id}
                  className={`min-h-32 rounded-xl border-2 p-3 text-right focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#4f5e32] ${selectedId === zone.id ? "border-[#4f5e32] bg-white" : "border-[#bbc39d] bg-[#e2e7d5]"}`}
                >
                  <span className="text-xs font-bold">منطقة {zone.id}</span>
                  <strong className="mt-2 block">{zone.name}</strong>
                  <span className="mt-1 block text-xs">{zone.species}</span>
                  <span className="mt-2 block text-sm font-bold">
                    {done} / {zone.estimated} م²
                  </span>
                </button>
              );
            })}
          </nav>
          <div className="mt-4 rounded-xl border border-[#bbc39d] bg-white p-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs text-[#5c673a]">المساحة المتبقية في المثال</p>
                <h3 className="text-2xl font-bold">{remaining} م²</h3>
              </div>
              <span className="text-sm">{selected.species}</span>
            </div>
            <div
              className="mt-4 h-5 overflow-hidden rounded-full bg-[#dce4cd]"
              role="progressbar"
              aria-label={`تقدم إزالة ${selected.name}`}
              aria-valuemin={0}
              aria-valuemax={selected.estimated}
              aria-valuenow={selected.estimated - remaining}
            >
              <div
                className="h-full rounded-full bg-[#638445]"
                style={{
                  width: `${Math.min(100, ((selected.estimated - remaining) / selected.estimated) * 100)}%`,
                }}
              />
            </div>
            <h4 className="mt-5 font-bold">سجل الجولات</h4>
            {entries.some((entry) => entry.zoneId === selectedId) ? (
              <ol className="mt-2 space-y-2">
                {entries
                  .filter((entry) => entry.zoneId === selectedId)
                  .map((entry, index) => (
                    <li
                      key={`${entry.revisit}-${index}`}
                      className="flex flex-wrap justify-between gap-2 rounded-lg bg-[#eef2e6] p-3 text-sm"
                    >
                      <span>
                        {entry.cleared} م² · {entry.method}
                      </span>
                      <span>مراجعة: {entry.revisit}</span>
                    </li>
                  ))}
              </ol>
            ) : (
              <p className="mt-2 text-sm">لا توجد جولة مسجلة لهذه المنطقة.</p>
            )}
          </div>
        </div>

        <form onSubmit={submit} className="self-start rounded-xl bg-[#dce4cd] p-4">
          <h3 className="text-lg font-bold">جولة جديدة · {selected.name}</h3>
          <label className="mt-4 block text-sm font-semibold">
            المساحة المنجزة بالمتر المربع
            <input
              type="number"
              min="1"
              max={remaining}
              value={cleared || ""}
              onChange={(event) => setCleared(Number(event.target.value))}
              required
              disabled={remaining === 0}
              className="mt-2 min-h-11 w-full rounded-lg border border-[#8fa07e] bg-white px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f5e32]"
            />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            الطريقة
            <select
              value={method}
              onChange={(event) => setMethod(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-lg border border-[#8fa07e] bg-white px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f5e32]"
            >
              {methods.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="mt-4 block text-sm font-semibold">
            موعد إعادة الفحص
            <input
              type="date"
              value={revisit}
              onChange={(event) => setRevisit(event.target.value)}
              required
              className="mt-2 min-h-11 w-full rounded-lg border border-[#8fa07e] bg-white px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f5e32]"
            />
          </label>
          <button
            type="submit"
            disabled={remaining === 0}
            className="mt-5 min-h-11 w-full rounded-lg bg-[#4f5e32] px-4 font-bold text-white disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f5e32] focus-visible:ring-offset-2"
          >
            توثيق الجولة محليًا
          </button>
          <p className="mt-3 text-xs">
            السجل تجريبي ولا يوجّه تنفيذًا ميدانيًا أو استخدام مواد كيميائية.
          </p>
        </form>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-semibold">
        {message}
      </output>
    </section>
  );
}
