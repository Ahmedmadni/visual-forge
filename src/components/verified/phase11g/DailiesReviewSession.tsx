import { useState } from "react";

const takes = [
  { id: "21B-03", scene: "21B", technical: false },
  { id: "21B-04", scene: "21B", technical: true },
  { id: "22A-01", scene: "22A", technical: false },
];

export function DailiesReviewSession() {
  const [active, setActive] = useState("21B-03");
  const [circled, setCircled] = useState<string[]>([]);
  const [notes, setNotes] = useState<{ take: string; text: string }[]>([]);
  const [text, setText] = useState("");
  const add = () => {
    if (!text.trim()) return;
    setNotes((current) => [...current, { take: active, text: text.trim() }]);
    setText("");
  };
  return (
    <section
      data-fabrik-preview="verified:film-production-operations:dailies-review-session"
      dir="rtl"
      aria-label="جلسة مراجعة اللقطات اليومية"
      className="w-full rounded-2xl bg-neutral-950 p-4 text-neutral-100 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3 border-b border-neutral-700 pb-3">
        <div>
          <p className="text-xs text-orange-300">DAILIES / LOCAL REVIEW</p>
          <h2 className="text-2xl font-bold">مراجعة اليوم السادس</h2>
        </div>
        <span className="rounded-lg bg-orange-400 px-3 py-2 text-sm font-bold text-black">
          لا يوجد تشغيل فيديو في هذا المثال
        </span>
      </header>
      <div className="mt-4 grid gap-4 lg:grid-cols-[12rem_1fr_16rem]">
        <nav aria-label="اللقطات" className="space-y-2">
          {takes.map((take) => (
            <button
              key={take.id}
              type="button"
              aria-pressed={active === take.id}
              onClick={() => setActive(take.id)}
              className={`min-h-12 w-full rounded-lg border px-3 text-right focus-visible:ring-2 focus-visible:ring-orange-300 ${active === take.id ? "border-orange-400 bg-orange-400 text-black" : "border-neutral-700"}`}
            >
              {take.id}
              {take.technical && <small className="block">علامة تقنية</small>}
            </button>
          ))}
        </nav>
        <div className="grid min-h-64 place-items-center rounded-xl border border-neutral-700 bg-neutral-900 p-6 text-center">
          <div>
            <span className="text-5xl">◫</span>
            <h3 className="mt-3 text-xl font-bold">{active}</h3>
            <p className="text-sm text-neutral-400">إطار تمثيلي للمراجعة</p>
            <button
              type="button"
              aria-pressed={circled.includes(active)}
              onClick={() =>
                setCircled((current) =>
                  current.includes(active)
                    ? current.filter((id) => id !== active)
                    : [...current, active],
                )
              }
              className="mt-4 min-h-11 rounded-full border border-orange-400 px-5 focus-visible:ring-2 focus-visible:ring-orange-300"
            >
              {circled.includes(active) ? "إلغاء الدائرة" : "دائرة اختيار"}
            </button>
          </div>
        </div>
        <aside className="rounded-xl bg-neutral-900 p-3">
          <label className="text-sm">
            ملاحظة القسم
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              className="mt-1 min-h-24 w-full rounded-lg bg-neutral-800 p-3 focus-visible:ring-2 focus-visible:ring-orange-300"
            />
          </label>
          <button
            type="button"
            onClick={add}
            className="mt-2 min-h-11 w-full rounded-lg bg-orange-400 font-bold text-black focus-visible:ring-2 focus-visible:ring-white"
          >
            إضافة الملاحظة
          </button>
          <ul className="mt-3 space-y-2 text-xs">
            {notes.slice(-3).map((note, index) => (
              <li key={`${note.take}-${index}`} className="rounded bg-neutral-800 p-2">
                <strong>{note.take}</strong> · {note.text}
              </li>
            ))}
          </ul>
        </aside>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm text-orange-200">
        المحدد {active} · لقطات الدائرة {circled.length} · ملاحظات {notes.length}.
      </output>
    </section>
  );
}
