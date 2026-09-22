import { useState } from "react";

const names = ["غناء", "إيقاع", "جهير", "مؤثرات"] as const;

export function StemMixConsole() {
  const [levels, setLevels] = useState([68, 54, 46, 32]);
  const [muted, setMuted] = useState<boolean[]>([false, false, false, false]);
  const [notice, setNotice] = useState(
    "اضبط مستويات المسارات؛ قراءة الحافلة محسوبة من العينة فقط.",
  );
  const bus = Math.round(
    levels.reduce((total, level, index) => total + (muted[index] ? 0 : level), 0) / names.length,
  );
  return (
    <section
      data-fabrik-preview="verified:audio-production-operations:stem-mix-console"
      dir="rtl"
      aria-label="وحدة مزج المسارات"
      className="w-full rounded-2xl border-2 border-lime-400 bg-zinc-950 p-4 text-lime-50 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-lime-400">MIX / STEMS</p>
          <h2 className="text-xl font-bold">لوحة مزج المسارات</h2>
        </div>
        <div className="rounded-lg border border-lime-500 bg-lime-950 p-2 text-center">
          <span className="block text-[10px]">قراءة الحافلة</span>
          <strong className="font-mono text-2xl">{bus}%</strong>
        </div>
      </header>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {names.map((name, index) => (
          <div
            key={name}
            className="flex min-h-48 flex-col items-center justify-between rounded-xl border border-zinc-700 bg-zinc-900 p-3"
          >
            <strong className="text-sm">{name}</strong>
            <div className="flex h-28 w-full items-center gap-2">
              <div className="flex h-24 w-3 items-end rounded-full bg-zinc-700" aria-hidden="true">
                <span
                  className="w-full rounded-full bg-lime-400"
                  style={{ height: `${muted[index] ? 0 : levels[index]}%` }}
                />
              </div>
              <input
                aria-label={`مستوى ${name}`}
                type="range"
                min="0"
                max="100"
                value={levels[index]}
                onChange={(event) => {
                  const value = Number(event.target.value);
                  setLevels((current) =>
                    current.map((old, position) => (position === index ? value : old)),
                  );
                  setNotice(`مستوى ${name}: ${value} بالمئة.`);
                }}
                className="min-h-11 w-full accent-lime-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
              />
            </div>
            <div className="flex w-full items-center justify-between gap-1">
              <span className="font-mono text-xs">{levels[index]}%</span>
              <button
                type="button"
                aria-pressed={Boolean(muted[index])}
                onClick={() => {
                  setMuted((current) =>
                    current.map((old, position) => (position === index ? !old : old)),
                  );
                  setNotice(`تغيّر كتم ${name}.`);
                }}
                className={`min-h-11 rounded-md border px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 ${muted[index] ? "border-red-400 bg-red-900" : "border-lime-500"}`}
              >
                {muted[index] ? "استعادة" : "كتم"}
              </button>
            </div>
          </div>
        ))}
      </div>
      <output aria-live="polite" className="mt-4 block border-t border-zinc-700 pt-3 text-sm">
        {notice}
      </output>
    </section>
  );
}
