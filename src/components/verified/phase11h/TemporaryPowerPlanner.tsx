import { useState, type FormEvent } from "react";

type Circuit = { name: string; source: string; load: number; limit: number };

export function TemporaryPowerPlanner() {
  const [circuits, setCircuits] = useState<Circuit[]>([
    { name: "إضاءة المنصة", source: "GEN-A / L1", load: 42, limit: 63 },
    { name: "شاشات LED", source: "GEN-A / L2", load: 51, limit: 63 },
  ]);
  const [load, setLoad] = useState(12);
  const add = (event: FormEvent) => {
    event.preventDefault();
    setCircuits((current) => [
      ...current,
      { name: `دائرة إضافية ${current.length + 1}`, source: "GEN-B / L1", load, limit: 32 },
    ]);
  };
  const overloaded = circuits.filter((circuit) => circuit.load > circuit.limit).length;
  return (
    <section
      data-fabrik-preview="verified:live-event-production-operations:temporary-power-planner"
      dir="rtl"
      aria-label="مخطط الطاقة المؤقتة"
      className="w-full overflow-hidden rounded-2xl border border-amber-400 bg-zinc-950 text-zinc-100 motion-reduce:[&_*]:transition-none"
    >
      <header className="grid gap-3 border-b border-zinc-700 p-5 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-xs text-amber-400">TEMP POWER · PLAN ONLY</p>
          <h2 className="text-2xl font-black">توزيع الأحمال المؤقتة</h2>
        </div>
        <div
          className={`rounded-xl px-4 py-2 text-center ${overloaded ? "bg-rose-500" : "bg-emerald-400 text-zinc-950"}`}
        >
          <strong className="block text-xl">{overloaded ? "موقوف" : "ضمن الخطة"}</strong>
          <span className="text-xs">ليس قياسًا حيًا</span>
        </div>
      </header>
      <div className="grid gap-4 p-4 lg:grid-cols-[1fr_15rem]">
        <ul className="space-y-3">
          {circuits.map((circuit, index) => {
            const ratio = Math.round((circuit.load / circuit.limit) * 100);
            return (
              <li
                key={`${circuit.name}-${index}`}
                className="rounded-xl border border-zinc-700 bg-zinc-900 p-3"
              >
                <div className="flex justify-between gap-2">
                  <div>
                    <h3 className="font-bold">{circuit.name}</h3>
                    <p className="font-mono text-xs text-zinc-400">{circuit.source} · RCD 30mA</p>
                  </div>
                  <strong className={ratio > 100 ? "text-rose-400" : "text-amber-300"}>
                    {circuit.load}A / {circuit.limit}A
                  </strong>
                </div>
                <meter
                  min="0"
                  max={circuit.limit}
                  value={circuit.load}
                  className="mt-3 h-3 w-full"
                  aria-label={`حمل ${circuit.name}`}
                />
              </li>
            );
          })}
        </ul>
        <form onSubmit={add} className="rounded-xl bg-amber-300 p-3 text-zinc-950">
          <h3 className="font-black">إضافة دائرة مخططة</h3>
          <label className="mt-3 block text-sm">
            الحمل بالأمبير
            <input
              type="number"
              min="1"
              max="80"
              value={load}
              onChange={(event) => setLoad(Number(event.target.value))}
              className="mt-1 min-h-11 w-full rounded-lg border-2 border-zinc-950 bg-white px-3 focus-visible:ring-4 focus-visible:ring-white"
            />
          </label>
          <button
            type="submit"
            className="mt-3 min-h-11 w-full rounded-lg bg-zinc-950 px-4 font-bold text-white focus-visible:ring-4 focus-visible:ring-white"
          >
            إضافة للخطة
          </button>
          <p className="mt-3 text-xs">يجب أن يراجع كهربائي مؤهل الحماية والمسارات والتنفيذ.</p>
        </form>
      </div>
      <output
        aria-live="polite"
        className="block border-t border-zinc-700 p-3 text-sm text-amber-300"
      >
        {circuits.length} دوائر مخططة؛{" "}
        {overloaded ? `${overloaded} تتجاوز الحد.` : "لا تجاوزات حسابية."}
      </output>
    </section>
  );
}
