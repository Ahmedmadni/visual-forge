import { useState } from "react";

const signals = [
  { id: "spots", label: "بقع جديدة على الأوراق", weight: 1 },
  { id: "wilt", label: "ذبول في أكثر من فرع", weight: 2 },
  { id: "insects", label: "حشرات مرئية", weight: 1 },
  { id: "neighbor", label: "أعراض في نبات مجاور", weight: 2 },
] as const;

export function PlantHealthIsolationTriage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [plant, setPlant] = useState("شجيرة رقم G-14");
  const [sampleTaken, setSampleTaken] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);
  const score = signals.reduce(
    (sum, signal) => sum + (selected.includes(signal.id) ? signal.weight : 0),
    0,
  );
  const lane = score >= 3 ? "عزل احترازي" : score > 0 ? "مراقبة ميدانية" : "فحص روتيني";
  const nextStep =
    score >= 3
      ? "حدّد النبات بعلامة منفصلة، واطلب فحص مختص قبل أي معالجة."
      : score > 0
        ? "أعد الملاحظة في الجولة التالية وقارن انتشار الأعراض."
        : "أبقِ النبات في دورة الفحص المعتادة.";

  return (
    <section
      data-fabrik-preview="verified:botanical-garden-operations:plant-health-isolation-triage"
      dir="rtl"
      aria-label="فرز صحة النبات والعزل الاحترازي"
      className="w-full rounded-2xl bg-[#f4f3ee] p-4 text-[#243b32] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="border-b border-[#afc0b6] pb-4">
        <p className="text-xs font-bold tracking-[0.18em] text-teal-800">
          صحة المجموعة الحية / مثال محلي غير تشخيصي
        </p>
        <h2 className="mt-2 text-2xl font-black">فرز نبات يحتاج مراجعة</h2>
        <p className="mt-1 max-w-2xl text-sm">
          سجل إشارات مرئية لتحديد مسار متابعة احترازي، لا تشخيصًا أو وصفة علاج.
        </p>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,0.7fr)]">
        <div className="rounded-xl border border-teal-200 bg-white p-4">
          <label className="block text-sm font-bold">
            معرّف النبات أو موضعه
            <input
              value={plant}
              onChange={(event) => {
                setPlant(event.target.value);
                setSaved(null);
              }}
              maxLength={60}
              className="mt-2 min-h-11 w-full rounded-lg border border-teal-300 px-3 font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800"
            />
          </label>
          <fieldset className="mt-5">
            <legend className="font-bold">الإشارات الملاحظة</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {signals.map((signal) => (
                <label
                  key={signal.id}
                  className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm focus-within:ring-2 focus-within:ring-teal-800 ${selected.includes(signal.id) ? "border-teal-800 bg-teal-50" : "border-stone-200"}`}
                >
                  <input
                    type="checkbox"
                    checked={selected.includes(signal.id)}
                    onChange={() => {
                      setSelected((current) =>
                        current.includes(signal.id)
                          ? current.filter((id) => id !== signal.id)
                          : [...current, signal.id],
                      );
                      setSaved(null);
                    }}
                  />
                  {signal.label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="mt-4 flex min-h-11 items-center gap-3 rounded-lg bg-stone-100 px-3 text-sm">
            <input
              type="checkbox"
              checked={sampleTaken}
              onChange={(event) => {
                setSampleTaken(event.target.checked);
                setSaved(null);
              }}
            />{" "}
            عينة ميدانية محفوظة للمختص
          </label>
        </div>
        <aside className="flex flex-col rounded-xl bg-teal-950 p-5 text-white">
          <p className="text-xs text-teal-200">مسار المتابعة المقترح</p>
          <h3 className="mt-2 text-2xl font-bold">{lane}</h3>
          <div className="my-5 flex gap-1" aria-hidden="true">
            {Array.from({ length: 6 }, (_, index) => (
              <span
                key={index}
                className={`h-3 flex-1 rounded-full ${index < score ? "bg-orange-300" : "bg-white/20"}`}
              />
            ))}
          </div>
          <p className="text-sm leading-relaxed">{nextStep}</p>
          <dl className="mt-4 space-y-2 border-t border-white/20 pt-4 text-sm">
            <div className="flex justify-between">
              <dt>إشارات محددة</dt>
              <dd>{selected.length}</dd>
            </div>
            <div className="flex justify-between">
              <dt>حالة العينة</dt>
              <dd>{sampleTaken ? "محفوظة" : "لم تُحفظ"}</dd>
            </div>
          </dl>
          <button
            type="button"
            disabled={!plant.trim()}
            onClick={() =>
              setSaved(
                `سُجل محليًا مسار ${lane} للنبات ${plant.trim()}، مع ${selected.length} إشارات. لا يمثل هذا تشخيصًا.`,
              )
            }
            className="mt-auto min-h-11 rounded-lg bg-orange-300 px-4 font-bold text-teal-950 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            تسجيل مسار المتابعة
          </button>
        </aside>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-semibold">
        {saved ?? "لم يُسجل مسار متابعة بعد."}
      </output>
    </section>
  );
}
