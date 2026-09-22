import { useState } from "react";

const options = [
  { code: "A", name: "نسخة دافئة", loudness: -14.2, crest: 8.1 },
  { code: "B", name: "نسخة واضحة", loudness: -13.4, crest: 7.3 },
] as const;

export function MasteringReferenceReview() {
  const [selected, setSelected] = useState(0);
  const [note, setNote] = useState("");
  const [observations, setObservations] = useState<string[]>([]);
  const [notice, setNotice] = useState(
    "قارن بيانات النسختين وأضف ملاحظة استماع؛ لا يوجد تشغيل صوتي ضمن المثال.",
  );
  const candidate = options[selected]!;
  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = note.trim();
    if (!clean) return;
    setObservations((current) => [`${candidate.code} · ${clean}`, ...current]);
    setNote("");
    setNotice(`حُفظت ملاحظة النسخة ${candidate.code} محليًا.`);
  }
  return (
    <section
      data-fabrik-preview="verified:audio-production-operations:mastering-reference-review"
      dir="rtl"
      aria-label="مراجعة مرجع الماستر"
      className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-slate-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4 border-b pb-3">
        <p className="text-xs uppercase tracking-widest text-slate-500">Mastering / A-B review</p>
        <h2 className="text-xl font-bold">مراجعة نسختَي الماستر</h2>
      </header>
      <div className="grid gap-4 md:grid-cols-[1fr_1.1fr]">
        <div className="space-y-2">
          {options.map((option, index) => (
            <button
              key={option.code}
              type="button"
              aria-pressed={selected === index}
              onClick={() => {
                setSelected(index);
                setNotice(`النسخة المعروضة الآن ${option.code}: ${option.name}.`);
              }}
              className={`min-h-24 w-full rounded-xl border-2 p-3 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${selected === index ? "border-blue-700 bg-blue-50" : "border-slate-200"}`}
            >
              <span className="float-left font-mono text-3xl font-bold">{option.code}</span>
              <strong className="block">{option.name}</strong>
              <span className="text-xs">
                {option.loudness} LUFS · crest {option.crest} dB
              </span>
            </button>
          ))}
        </div>
        <div className="rounded-xl bg-slate-950 p-4 text-white">
          <div className="flex items-end justify-between gap-2">
            <span className="text-xs">النسخة المحددة</span>
            <strong className="text-4xl">{candidate.code}</strong>
          </div>
          <dl className="my-4 grid grid-cols-2 gap-2 border-y border-slate-700 py-3 text-sm">
            <div>
              <dt className="text-slate-400">فرق الجهارة عن -14 LUFS</dt>
              <dd>{(candidate.loudness + 14).toFixed(1)} LU</dd>
            </div>
            <div>
              <dt className="text-slate-400">حيّز الذروة</dt>
              <dd>{candidate.crest} dB</dd>
            </div>
          </dl>
          <form onSubmit={save}>
            <label className="block text-sm">
              ملاحظة الاستماع
              <textarea
                required
                value={note}
                onChange={(event) => setNote(event.target.value)}
                className="mt-1 min-h-20 w-full rounded-lg bg-white p-2 text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
              />
            </label>
            <button className="mt-2 min-h-11 rounded-lg bg-blue-400 px-4 text-sm font-bold text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300">
              حفظ الملاحظة
            </button>
          </form>
        </div>
      </div>
      <div className="mt-4 text-xs">
        <strong>ملاحظات هذه الجلسة</strong>
        <p>{observations.length ? observations.join(" · ") : "لم تُسجّل ملاحظات بعد."}</p>
      </div>
      <output aria-live="polite" className="mt-2 block text-sm">
        {notice}
      </output>
    </section>
  );
}
