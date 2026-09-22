import { useState } from "react";

const initialJobs = [
  { id: "RQ-12", target: "M51", owner: "فريق المجرات", minutes: 38 },
  { id: "RQ-18", target: "HD 209458", owner: "فريق الكواكب", minutes: 52 },
  { id: "RQ-21", target: "SN 2026c", owner: "فريق العابر", minutes: 24 },
];

export function RemoteTelescopeQueue() {
  const [jobs, setJobs] = useState(initialJobs);
  const [paused, setPaused] = useState(false);
  const [message, setMessage] = useState("الطابور التجريبي يعمل محليًا.");
  const move = (index: number, delta: number) => {
    const nextIndex = index + delta;
    if (nextIndex < 0 || nextIndex >= jobs.length) return;
    const next = [...jobs];
    [next[index], next[nextIndex]] = [next[nextIndex]!, next[index]!];
    setJobs(next);
    setMessage(`نُقل الطلب ${next[nextIndex]!.id} داخل المسودة المحلية.`);
  };

  return (
    <section
      data-fabrik-preview="verified:astronomy-observatory-operations:remote-telescope-queue"
      dir="rtl"
      aria-label="طابور تلسكوب بعيد"
      className="w-full rounded-2xl bg-[#f7f7ff] p-4 text-[#151735] motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-col gap-4 rounded-2xl bg-[#292d7a] p-5 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold text-indigo-200">مرصد آلي / محاكاة بلا اتصال</p>
          <h2 className="mt-1 text-2xl font-black">طابور الرصد البعيد</h2>
          <p className="mt-1 text-sm text-indigo-100">غيّر الأولوية أو أوقف التنفيذ التجريبي.</p>
        </div>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => {
            setPaused((value) => !value);
            setMessage(paused ? "استؤنف الطابور محليًا." : "أُوقف الطابور محليًا.");
          }}
          className={`min-h-12 rounded-xl px-5 font-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${paused ? "bg-emerald-300 text-emerald-950" : "bg-amber-300 text-amber-950"}`}
        >
          {paused ? "استئناف الطابور" : "إيقاف مؤقت"}
        </button>
      </header>
      <ol className="mt-5 space-y-3">
        {jobs.map((job, index) => (
          <li
            key={job.id}
            className="grid gap-3 rounded-xl border-2 border-indigo-200 bg-white p-4 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-center"
          >
            <span className="grid size-11 place-items-center rounded-full bg-[#292d7a] font-black text-white">
              {index + 1}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-lg">{job.target}</strong>
                <code className="rounded bg-indigo-50 px-2 py-1 text-xs">{job.id}</code>
              </div>
              <p className="text-sm text-slate-600">
                {job.owner} · {job.minutes} دقيقة
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => move(index, -1)}
                disabled={index === 0}
                aria-label={`رفع أولوية ${job.id}`}
                className="min-h-11 min-w-11 rounded-lg border border-indigo-300 disabled:opacity-30"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => move(index, 1)}
                disabled={index === jobs.length - 1}
                aria-label={`خفض أولوية ${job.id}`}
                className="min-h-11 min-w-11 rounded-lg border border-indigo-300 disabled:opacity-30"
              >
                ↓
              </button>
            </div>
          </li>
        ))}
      </ol>
      <output aria-live="polite" className="mt-4 block min-h-6 text-sm font-bold text-indigo-800">
        {message}
      </output>
    </section>
  );
}
