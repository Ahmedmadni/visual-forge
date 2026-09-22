import { useState } from "react";

type Chapter = { seconds: number; title: string };
const format = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

export function PodcastChapterEditor() {
  const [time, setTime] = useState("");
  const [title, setTitle] = useState("");
  const [chapters, setChapters] = useState<Chapter[]>([{ seconds: 0, title: "افتتاح الحلقة" }]);
  const [notice, setNotice] = useState("أضف فصلًا بصيغة دقائق:ثوانٍ.");
  function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const match = time.match(/^(\d{1,3}):(\d{2})$/);
    const clean = title.trim();
    if (!match || Number(match[2]) > 59 || !clean) {
      setNotice("تحقق من العنوان وصيغة الوقت mm:ss.");
      return;
    }
    const seconds = Number(match[1]) * 60 + Number(match[2]);
    if (chapters.some((chapter) => chapter.seconds === seconds)) {
      setNotice("يوجد فصل آخر عند هذا الوقت؛ اختر موضعًا مختلفًا.");
      return;
    }
    setChapters((current) =>
      [...current, { seconds, title: clean }].sort((a, b) => a.seconds - b.seconds),
    );
    setTime("");
    setTitle("");
    setNotice(`أُدرج «${clean}» عند ${format(seconds)}.`);
  }
  return (
    <section
      data-fabrik-preview="verified:audio-production-operations:podcast-chapter-editor"
      dir="rtl"
      aria-label="محرر فصول البودكاست"
      className="w-full rounded-2xl border border-sky-400 bg-sky-50 p-4 text-slate-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4">
        <p className="font-mono text-xs text-sky-700">EPISODE OUTLINE / مثال</p>
        <h2 className="text-xl font-bold">فصول الحلقة الصوتية</h2>
      </header>
      <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
        <form onSubmit={add} className="rounded-xl bg-sky-900 p-4 text-white">
          <h3 className="mb-3 font-semibold">إضافة فصل</h3>
          <label className="block text-sm">
            موضع البداية
            <input
              value={time}
              onChange={(event) => setTime(event.target.value)}
              required
              placeholder="05:30"
              inputMode="numeric"
              className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            />
          </label>
          <label className="mt-3 block text-sm">
            عنوان الفصل
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
              className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            />
          </label>
          <button className="mt-4 min-h-11 rounded-lg bg-sky-300 px-4 font-bold text-sky-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300">
            إدراج في الخط الزمني
          </button>
        </form>
        <ol className="relative space-y-2 border-r-2 border-sky-400 pr-4">
          {chapters.map((chapter) => (
            <li
              key={chapter.seconds}
              className="relative rounded-lg border border-sky-200 bg-white p-3"
            >
              <span className="absolute -right-[1.4rem] top-5 size-3 rounded-full bg-sky-700" />
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-sky-700">{format(chapter.seconds)}</span>
                <button
                  type="button"
                  disabled={chapter.seconds === 0}
                  onClick={() => {
                    setChapters((current) =>
                      current.filter((item) => item.seconds !== chapter.seconds),
                    );
                    setNotice(`حُذف فصل «${chapter.title}».`);
                  }}
                  className="min-h-11 rounded-md px-2 text-xs text-red-700 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                >
                  حذف
                </button>
              </div>
              <strong className="block text-sm">{chapter.title}</strong>
            </li>
          ))}
        </ol>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm">
        {notice}
      </output>
    </section>
  );
}
