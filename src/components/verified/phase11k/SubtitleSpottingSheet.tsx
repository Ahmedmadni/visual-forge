import { useMemo, useState } from "react";

export function SubtitleSpottingSheet() {
  const [duration, setDuration] = useState(2.4);
  const text = "لا تنظر إلى الخلف، واصل السير.";
  const cps = useMemo(() => Math.round(text.length / duration), [duration]);
  return (
    <section
      data-fabrik-preview="verified:translation-localization-operations:subtitle-spotting-sheet"
      dir="rtl"
      aria-label="ورقة توقيت الترجمة المرئية"
      className="rounded-3xl bg-zinc-900 p-5 text-zinc-50 motion-reduce:transition-none"
    >
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-yellow-300">CUE 024 · 00:01:14:08</p>
          <h2 className="text-3xl font-black">توقيت يُقرأ قبل القطع</h2>
        </div>
        <span className="rounded bg-yellow-300 px-3 py-2 font-black text-zinc-950">
          {cps} حرف/ث
        </span>
      </header>
      <div className="my-5 aspect-[16/6] rounded-2xl bg-black p-5 text-center shadow-inner">
        <div className="grid h-full place-items-end">
          <p className="mx-auto max-w-lg border-l-4 border-yellow-300 bg-black/80 px-4 py-2 text-xl">
            {text}
          </p>
        </div>
      </div>
      <label className="block font-bold" htmlFor="cue-duration">
        مدة الظهور: {duration.toFixed(1)} ثانية
      </label>
      <input
        id="cue-duration"
        type="range"
        min="1"
        max="5"
        step="0.1"
        value={duration}
        onChange={(event) => setDuration(Number(event.target.value))}
        className="min-h-11 w-full accent-yellow-300 focus-visible:ring-4 focus-visible:ring-yellow-300"
      />
      <output
        aria-live="polite"
        className={`mt-3 block rounded-xl p-3 font-bold ${cps > 17 ? "bg-red-700" : "bg-emerald-700"}`}
      >
        {cps > 17
          ? "سرعة القراءة مرتفعة؛ مدّد الخروج أو اختصر النص."
          : "سرعة القراءة ضمن حد 17 حرفًا/ث."}
      </output>
    </section>
  );
}
