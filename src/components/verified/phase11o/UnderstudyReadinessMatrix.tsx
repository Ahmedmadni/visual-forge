import { useState } from "react";

const tracks = [
  { role: "الملك", candidate: "سليم", text: 4, music: 3, movement: 4 },
  { role: "الرسولة", candidate: "هند", text: 4, music: 4, movement: 2 },
  { role: "الحارس", candidate: "مالك", text: 3, music: 2, movement: 4 },
];

export function UnderstudyReadinessMatrix() {
  const [selected, setSelected] = useState(0);
  const [signed, setSigned] = useState<string[]>([]);
  const active = tracks[selected]!;
  const ready = Math.min(active.text, active.music, active.movement) >= 3;
  return (
    <section
      data-fabrik-preview="verified:live-theatre-operations:understudy-readiness-matrix"
      dir="rtl"
      aria-label="مصفوفة جاهزية البدلاء"
      className="w-full rounded-2xl bg-fuchsia-950 p-4 text-white motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3 border-b border-fuchsia-500 pb-4">
        <div>
          <p className="text-xs text-fuchsia-300">UNDERSTUDY · WEEK 6</p>
          <h2 className="text-2xl font-black">جاهزية تغطية الأدوار</h2>
        </div>
        <span className="rounded-full bg-white px-4 py-2 font-bold text-fuchsia-950">
          مقياس 1–4
        </span>
      </header>
      <div className="mt-4 grid gap-4 md:grid-cols-[220px_1fr]">
        <nav aria-label="الأدوار" className="space-y-2">
          {tracks.map((track, index) => (
            <button
              key={track.role}
              type="button"
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
              className={`min-h-14 w-full rounded-xl p-3 text-right focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-300 ${selected === index ? "bg-fuchsia-300 text-fuchsia-950" : "bg-white/10"}`}
            >
              <strong>{track.role}</strong>
              <span className="block text-sm">البديل: {track.candidate}</span>
            </button>
          ))}
        </nav>
        <div className="rounded-2xl bg-white p-4 text-fuchsia-950">
          <h3 className="text-xl font-black">
            {active.candidate} ← {active.role}
          </h3>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              ["النص", active.text],
              ["الغناء", active.music],
              ["الحركة", active.movement],
            ].map(([label, score]) => (
              <div key={String(label)} className="rounded-xl bg-fuchsia-50 p-3 text-center">
                <span className="text-sm">{label}</span>
                <strong className="block text-3xl">{score}/4</strong>
              </div>
            ))}
          </div>
          <button
            type="button"
            disabled={!ready}
            onClick={() =>
              setSigned((items) => (items.includes(active.role) ? items : [...items, active.role]))
            }
            className="mt-4 min-h-11 w-full rounded-xl bg-fuchsia-800 px-4 font-bold text-white disabled:opacity-40 focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-400"
          >
            اعتماد تغطية الدور
          </button>
        </div>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm font-bold">
        {signed.includes(active.role)
          ? `اعتمدت تغطية دور ${active.role} محليًا.`
          : ready
            ? `${active.candidate} يستوفي الحد الأدنى في المسارات الثلاثة.`
            : `${active.candidate} يحتاج تدريبًا إضافيًا قبل الاعتماد.`}
      </output>
    </section>
  );
}
