import { useState } from "react";

export function ReleaseMetadataBuilder() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [language, setLanguage] = useState("العربية");
  const [explicit, setExplicit] = useState(false);
  const [approved, setApproved] = useState(false);
  const [notice, setNotice] = useState("حرّر معلومات الإصدار، ثم راجع البطاقة الناتجة.");
  function approve(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !artist.trim()) {
      setNotice("العنوان واسم الفنان مطلوبان.");
      return;
    }
    setApproved(true);
    setNotice(`اعتُمدت بطاقة «${title.trim()}» محليًا للمراجعة النهائية.`);
  }
  return (
    <section
      data-fabrik-preview="verified:audio-production-operations:release-metadata-builder"
      dir="rtl"
      aria-label="بناء بيانات إصدار صوتي"
      className="w-full overflow-hidden rounded-2xl border border-pink-300 bg-white text-zinc-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="border-b border-pink-200 px-4 py-3">
        <p className="text-xs text-pink-700">تجهيز النشر / معلومات وصفية</p>
        <h2 className="text-xl font-bold">بطاقة الإصدار الصوتي</h2>
      </header>
      <div className="grid gap-4 p-4 lg:grid-cols-[1fr_14rem]">
        <form onSubmit={approve} className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">
            عنوان الإصدار
            <input
              required
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                setApproved(false);
              }}
              className="mt-1 min-h-11 w-full rounded-lg border border-zinc-300 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-700"
            />
          </label>
          <label className="text-sm">
            اسم الفنان
            <input
              required
              value={artist}
              onChange={(event) => {
                setArtist(event.target.value);
                setApproved(false);
              }}
              className="mt-1 min-h-11 w-full rounded-lg border border-zinc-300 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-700"
            />
          </label>
          <label className="text-sm">
            اللغة
            <select
              value={language}
              onChange={(event) => {
                setLanguage(event.target.value);
                setApproved(false);
              }}
              className="mt-1 min-h-11 w-full rounded-lg border border-zinc-300 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-700"
            >
              <option>العربية</option>
              <option>الإنجليزية</option>
              <option>متعدد اللغات</option>
            </select>
          </label>
          <label className="flex min-h-11 items-center gap-2 self-end rounded-lg border border-zinc-300 px-3 text-sm focus-within:ring-2 focus-within:ring-pink-700">
            <input
              type="checkbox"
              checked={explicit}
              onChange={(event) => {
                setExplicit(event.target.checked);
                setApproved(false);
              }}
            />
            محتوى صريح
          </label>
          <button className="min-h-11 rounded-lg bg-pink-800 px-4 font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-pink-700">
            اعتماد البطاقة محليًا
          </button>
        </form>
        <aside className="flex min-h-56 flex-col justify-end rounded-xl bg-[linear-gradient(135deg,#831843,#09090b)] p-4 text-white">
          <span className="mb-auto self-start rounded border border-white/50 px-2 py-1 text-[10px]">
            {approved ? "معتمد محليًا" : "مسودة"}
          </span>
          <span className="text-xs">
            {language} · {explicit ? "صريح" : "ملائم"}
          </span>
          <strong className="mt-2 break-words text-xl">{title || "عنوان الإصدار"}</strong>
          <span className="text-sm text-pink-200">{artist || "اسم الفنان"}</span>
        </aside>
      </div>
      <output aria-live="polite" className="block border-t border-pink-200 px-4 py-3 text-sm">
        {notice}
      </output>
    </section>
  );
}
