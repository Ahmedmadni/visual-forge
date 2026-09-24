import { useState } from "react";

export function TalentReleaseRegister() {
  const [territory, setTerritory] = useState("إقليمي");
  const [media, setMedia] = useState<string[]>(["بث"]);
  const [guardian, setGuardian] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const complete = territory !== "" && media.length > 0 && guardian;
  const toggleMedia = (value: string) => {
    setConfirmed(false);
    setMedia((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );
  };
  return (
    <section
      data-fabrik-preview="verified:film-production-operations:talent-release-register"
      dir="rtl"
      aria-label="سجل إخلاء طرف الممثلين"
      className="w-full rounded-2xl bg-violet-950 p-4 text-violet-50 motion-reduce:[&_*]:transition-none"
    >
      <header className="grid gap-3 border-b border-violet-700 pb-4 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xs font-bold text-violet-300">RELEASE / TR-204</p>
          <h2 className="text-2xl font-bold">نطاق استخدام أداء ريم</h2>
        </div>
        <span className="rounded-full border border-violet-400 px-4 py-2 text-sm">
          حالة توقيع محلية فقط
        </span>
      </header>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="space-y-4 rounded-xl bg-violet-900 p-4">
          <label className="block text-sm">
            الإقليم
            <select
              value={territory}
              onChange={(event) => {
                setTerritory(event.target.value);
                setConfirmed(false);
              }}
              className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-violet-950"
            >
              <option value="">اختر</option>
              <option>إقليمي</option>
              <option>عالمي</option>
            </select>
          </label>
          <fieldset>
            <legend className="mb-2 text-sm">الوسائط المسموحة</legend>
            <div className="flex flex-wrap gap-2">
              {["بث", "منصات", "مهرجانات"].map((item) => (
                <label
                  key={item}
                  className="flex min-h-11 items-center gap-2 rounded-lg border border-violet-600 px-3"
                >
                  <input
                    type="checkbox"
                    checked={media.includes(item)}
                    onChange={() => toggleMedia(item)}
                  />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <aside className="rounded-xl bg-white p-4 text-violet-950">
          <h3 className="font-bold">شروط الاكتمال</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>✓ اسم العمل: «نافذة 7»</li>
            <li>{territory ? "✓" : "○"} نطاق إقليمي</li>
            <li>{media.length ? "✓" : "○"} وسيط واحد على الأقل</li>
            <li>{guardian ? "✓" : "○"} موافقة ولي الأمر مطلوبة لهذا المثال</li>
          </ul>
          <label className="mt-4 flex min-h-11 items-center gap-2 rounded-lg bg-violet-100 px-3">
            <input
              type="checkbox"
              checked={guardian}
              onChange={(event) => {
                setGuardian(event.target.checked);
                setConfirmed(false);
              }}
            />
            تمت مراجعة موافقة ولي الأمر
          </label>
          <button
            type="button"
            disabled={!complete}
            aria-pressed={confirmed}
            onClick={() => setConfirmed(true)}
            className="mt-3 min-h-11 w-full rounded-lg bg-violet-700 px-4 text-white disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            تأكيد حالة التوقيع محليًا
          </button>
        </aside>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm text-violet-200">
        {confirmed
          ? "سُجلت حالة مكتمل محليًا؛ لا تُحفظ صورة توقيع."
          : complete
            ? "الشروط مكتملة وجاهزة لتأكيد الحالة."
            : "هناك شروط ناقصة."}
      </output>
    </section>
  );
}
