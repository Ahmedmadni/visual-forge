import { useState } from "react";

const stations = [
  {
    id: "T1",
    waypoint: "24.714, 46.612",
    terrain: "مجرى وادٍ",
    prompt: "افحص الحصى واتجاه الجريان",
  },
  { id: "T2", waypoint: "24.719, 46.606", terrain: "حافة صخرية", prompt: "سجل اتجاه الفواصل" },
  { id: "T3", waypoint: "24.724, 46.599", terrain: "سطح تعرية", prompt: "صف الحد بين الوحدتين" },
] as const;

export function FieldTraverseNotebook() {
  const [active, setActive] = useState("T1");
  const [completed, setCompleted] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const current = stations.find((station) => station.id === active) ?? stations[0];
  const next = stations.find((station) => !completed.includes(station.id));
  return (
    <section
      data-fabrik-preview="verified:geology-field-operations:field-traverse-notebook"
      dir="rtl"
      aria-label="دفتر مسار جيولوجي ميداني"
      className="w-full rounded-2xl border border-lime-300 bg-[#f5f8e8] p-4 text-lime-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-widest text-lime-700">
            TRAVERSE TV-06 / OFFLINE NOTEBOOK
          </p>
          <h2 className="text-xl font-bold">محطات المسار الميداني</h2>
        </div>
        <span className="rounded-full bg-lime-900 px-3 py-1 text-xs text-white">
          {completed.length} / {stations.length} مكتملة
        </span>
      </header>
      <div className="grid gap-4 md:grid-cols-[13rem_1fr]">
        <nav aria-label="محطات المسار" className="space-y-2">
          {stations.map((station, index) => (
            <button
              key={station.id}
              type="button"
              aria-current={active === station.id ? "step" : undefined}
              onClick={() => setActive(station.id)}
              className={`min-h-14 w-full rounded-lg border p-2 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700 ${active === station.id ? "border-lime-700 bg-white" : "border-lime-300 bg-lime-100"}`}
            >
              <span className="flex justify-between">
                <strong>
                  {index + 1}. {station.id}
                </strong>
                <span aria-label={completed.includes(station.id) ? "مكتملة" : "غير مكتملة"}>
                  {completed.includes(station.id) ? "✓" : "○"}
                </span>
              </span>
              <small>{station.terrain}</small>
            </button>
          ))}
        </nav>
        <article className="rounded-xl border border-lime-300 bg-white p-4">
          <div className="flex flex-wrap justify-between gap-2">
            <div>
              <p className="font-mono text-xs text-lime-700">{current.waypoint}</p>
              <h3 className="text-lg font-bold">
                المحطة {current.id} · {current.terrain}
              </h3>
            </div>
            <span className="rounded bg-lime-100 px-2 py-1 text-xs">
              إحداثية مدخلة مسبقًا؛ لا يوجد تتبع GPS
            </span>
          </div>
          <p className="mt-3 rounded-lg border-r-4 border-lime-600 bg-lime-50 p-3 text-sm">
            {current.prompt}
          </p>
          <label className="mt-3 block text-xs">
            الملاحظات
            <textarea
              value={notes[current.id] ?? ""}
              onChange={(event) =>
                setNotes((items) => ({ ...items, [current.id]: event.target.value }))
              }
              rows={4}
              placeholder="اكتب وصفًا ميدانيًا..."
              className="mt-1 w-full rounded-lg border border-lime-300 p-3 focus-visible:ring-2 focus-visible:ring-lime-700"
            />
          </label>
          <button
            type="button"
            disabled={!(notes[current.id] ?? "").trim()}
            onClick={() =>
              setCompleted((items) =>
                items.includes(current.id)
                  ? items.filter((id) => id !== current.id)
                  : [...items, current.id],
              )
            }
            className="mt-3 min-h-11 rounded-lg bg-lime-800 px-4 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-950 disabled:opacity-40"
          >
            {completed.includes(current.id) ? "إعادة فتح المحطة" : "إكمال المحطة محليًا"}
          </button>
        </article>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm">
        {next
          ? `المحطة التالية غير المكتملة: ${next.id} — ${next.terrain}.`
          : "اكتملت المحطات الثلاث في دفتر المثال المحلي."}
      </output>
    </section>
  );
}
