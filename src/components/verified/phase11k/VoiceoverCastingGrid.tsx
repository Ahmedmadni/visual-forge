import { useState } from "react";

const candidates = [
  { name: "ليان", dialect: "خليجي محايد", tone: "هادئ وواثق", conflict: false },
  { name: "سارة", dialect: "شامي", tone: "دافئ وسريع", conflict: true },
  { name: "مها", dialect: "فصحى", tone: "رصين وواضح", conflict: false },
];

export function VoiceoverCastingGrid() {
  const [shortlist, setShortlist] = useState<number[]>([]);
  const toggle = (index: number) =>
    setShortlist((value) =>
      value.includes(index) ? value.filter((item) => item !== index) : [...value, index],
    );
  return (
    <section
      data-fabrik-preview="verified:translation-localization-operations:voiceover-casting-grid"
      dir="rtl"
      aria-label="شبكة اختيار أصوات الدبلجة"
      className="rounded-3xl bg-violet-950 p-5 text-violet-50 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-violet-300">ROLE · NAVIGATOR</p>
          <h2 className="text-3xl font-black">الصوت المناسب قبل الاستوديو</h2>
        </div>
        <span className="rounded-full bg-violet-800 px-4 py-2">جلسة 27 سبتمبر</span>
      </header>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {candidates.map((candidate, index) => (
          <article
            key={candidate.name}
            className={`rounded-2xl p-4 ${shortlist.includes(index) ? "bg-white text-violet-950" : "bg-violet-900"}`}
          >
            <div className="grid h-14 w-14 place-items-center rounded-full bg-amber-300 text-2xl font-black text-violet-950">
              {candidate.name[0]}
            </div>
            <h3 className="mt-3 text-xl font-black">{candidate.name}</h3>
            <p>{candidate.dialect}</p>
            <small>{candidate.tone}</small>
            <button
              type="button"
              disabled={candidate.conflict}
              aria-pressed={shortlist.includes(index)}
              onClick={() => toggle(index)}
              className="mt-4 min-h-11 w-full rounded-xl bg-amber-300 px-3 font-bold text-violet-950 focus-visible:ring-4 focus-visible:ring-white disabled:bg-slate-500"
            >
              {candidate.conflict ? "تعارض دور" : "إضافة للقائمة"}
            </button>
          </article>
        ))}
      </div>
      <output aria-live="polite" className="mt-4 block text-sm text-amber-200">
        القائمة المحلية:{" "}
        {shortlist.length
          ? shortlist.map((index) => candidates[index]!.name).join("، ")
          : "لم يُختر أحد"}
        .
      </output>
    </section>
  );
}
