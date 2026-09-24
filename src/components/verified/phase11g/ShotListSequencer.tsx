import { useState } from "react";

type Shot = { id: string; frame: string; lens: string; purpose: string; ready: boolean };
const seed: Shot[] = [
  { id: "21A", frame: "واسعة ثابتة", lens: "24mm", purpose: "تأسيس المكان", ready: true },
  { id: "21B", frame: "متوسطة تتبع", lens: "40mm", purpose: "دخول ليلى", ready: false },
  { id: "21C", frame: "قريبة محمولة", lens: "75mm", purpose: "رد الفعل", ready: false },
];

export function ShotListSequencer() {
  const [shots, setShots] = useState(seed);
  const shift = (index: number) =>
    setShots((current) =>
      index === current.length - 1
        ? current
        : [
            ...current.slice(0, index),
            current[index + 1]!,
            current[index]!,
            ...current.slice(index + 2),
          ],
    );
  const toggle = (id: string) =>
    setShots((current) =>
      current.map((shot) => (shot.id === id ? { ...shot, ready: !shot.ready } : shot)),
    );
  return (
    <section
      data-fabrik-preview="verified:film-production-operations:shot-list-sequencer"
      dir="rtl"
      aria-label="تسلسل قائمة اللقطات"
      className="w-full rounded-2xl border-2 border-indigo-500 bg-indigo-50 p-4 text-indigo-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-indigo-600">SCENE 21 / COVERAGE</p>
          <h2 className="text-2xl font-black">مسار التغطية البصرية</h2>
        </div>
        <div className="rounded-full bg-indigo-950 px-4 py-2 text-sm text-white">
          جاهزة {shots.filter((shot) => shot.ready).length}/{shots.length}
        </div>
      </header>
      <div className="mt-5 grid gap-3 lg:grid-cols-3">
        {shots.map((shot, index) => (
          <article
            key={shot.id}
            className={`relative rounded-2xl border p-4 ${shot.ready ? "border-emerald-500 bg-white" : "border-indigo-200 bg-indigo-100"}`}
          >
            <span className="absolute left-3 top-3 rounded bg-indigo-950 px-2 py-1 font-mono text-sm text-white">
              {index + 1}
            </span>
            <p className="text-sm text-indigo-600">SHOT {shot.id}</p>
            <h3 className="mt-2 text-lg font-bold">{shot.frame}</h3>
            <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div>
                <dt className="text-indigo-500">العدسة</dt>
                <dd className="font-bold">{shot.lens}</dd>
              </div>
              <div>
                <dt className="text-indigo-500">الوظيفة</dt>
                <dd>{shot.purpose}</dd>
              </div>
            </dl>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                aria-pressed={shot.ready}
                onClick={() => toggle(shot.id)}
                className="min-h-11 flex-1 rounded-lg bg-indigo-700 px-3 text-sm text-white focus-visible:ring-2 focus-visible:ring-indigo-950"
              >
                {shot.ready ? "إعادة للمراجعة" : "تأكيد الجاهزية"}
              </button>
              <button
                type="button"
                disabled={index === shots.length - 1}
                onClick={() => shift(index)}
                aria-label={`تأخير اللقطة ${shot.id}`}
                className="min-h-11 min-w-11 rounded-lg border border-indigo-400 disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-indigo-950"
              >
                ←
              </button>
            </div>
          </article>
        ))}
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-bold">
        التسلسل المحلي: {shots.map((shot) => shot.id).join(" ← ")}
      </output>
    </section>
  );
}
