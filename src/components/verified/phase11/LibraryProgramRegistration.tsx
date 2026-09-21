import { useState } from "react";

const capacity = 3;

export function LibraryProgramRegistration() {
  const [name, setName] = useState("");
  const [attendees, setAttendees] = useState<string[]>(["ريم", "عمر"]);
  const [waitlist, setWaitlist] = useState<string[]>([]);
  const [notice, setNotice] = useState("التسجيل التجريبي مفتوح؛ بقي مقعد واحد.");
  function register(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = name.trim();
    if (!clean) return;
    if (attendees.includes(clean) || waitlist.includes(clean)) {
      setNotice("هذا الاسم مسجل بالفعل في الجلسة.");
      return;
    }
    if (attendees.length < capacity) {
      setAttendees((current) => [...current, clean]);
      setNotice(`سُجّل ${clean} في البرنامج.`);
    } else {
      setWaitlist((current) => [...current, clean]);
      setNotice(`أُضيف ${clean} إلى قائمة الانتظار.`);
    }
    setName("");
  }
  function cancel(person: string) {
    const next = waitlist[0];
    setAttendees((current) => [
      ...current.filter((item) => item !== person),
      ...(next ? [next] : []),
    ]);
    if (next) setWaitlist((current) => current.slice(1));
    setNotice(
      next
        ? `أُلغي تسجيل ${person} ورُقّي ${next} من قائمة الانتظار.`
        : `أُلغي تسجيل ${person} وتوفر مقعد.`,
    );
  }
  return (
    <section
      data-fabrik-preview="verified:public-library-operations:library-program-registration"
      dir="rtl"
      aria-label="تسجيل برنامج المكتبة"
      className="w-full overflow-hidden rounded-2xl border border-rose-300 bg-white text-stone-900 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <div className="grid md:grid-cols-[1fr_1.1fr]">
        <div className="bg-rose-900 p-5 text-white">
          <p className="text-xs tracking-widest">فعاليات المكتبة / مثال تفاعلي</p>
          <h2 className="mt-8 text-2xl font-bold">ورشة كتابة الحكاية</h2>
          <p className="mt-2 text-sm text-rose-100">
            عدد المقاعد: {capacity} · المتبقي: {capacity - attendees.length}
          </p>
          <form onSubmit={register} className="mt-6 space-y-3">
            <label className="block text-sm">
              اسم المشارك
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-1 min-h-11 w-full rounded-lg border border-rose-300 bg-white px-3 text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
              />
            </label>
            <button className="min-h-11 w-full rounded-lg bg-white px-4 font-semibold text-rose-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300">
              {attendees.length < capacity ? "تسجيل مقعد" : "انضمام لقائمة الانتظار"}
            </button>
          </form>
        </div>
        <div className="space-y-5 p-5">
          <div>
            <h3 className="border-b pb-2 font-bold">المقاعد المؤكدة</h3>
            <ol className="mt-2 space-y-2">
              {attendees.map((person, index) => (
                <li
                  key={`${person}-${index}`}
                  className="flex items-center justify-between gap-2 rounded-lg bg-rose-50 p-2 text-sm"
                >
                  <span>
                    {index + 1}. {person}
                  </span>
                  <button
                    type="button"
                    onClick={() => cancel(person)}
                    aria-label={`إلغاء تسجيل ${person}`}
                    className="min-h-11 rounded-lg border border-rose-400 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700"
                  >
                    إلغاء
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="border-b pb-2 font-bold">قائمة الانتظار</h3>
            {waitlist.length ? (
              <ol className="mt-2 list-inside list-decimal text-sm">
                {waitlist.map((person, index) => (
                  <li key={`${person}-${index}`}>{person}</li>
                ))}
              </ol>
            ) : (
              <p className="mt-2 text-sm text-stone-600">لا أحد ينتظر حاليًا.</p>
            )}
          </div>
        </div>
      </div>
      <output aria-live="polite" className="block border-t p-3 text-sm">
        {notice}
      </output>
    </section>
  );
}
