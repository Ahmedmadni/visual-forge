import { useState } from "react";
const shelves = ["A-1", "A-2", "B-1", "C-3"];
export function FindsDepotIntake() {
  const [shelf, setShelf] = useState("A-2");
  const [checks, setChecks] = useState({ label: true, dry: false, padded: true });
  const [accepted, setAccepted] = useState(false);
  const ready = Object.values(checks).every(Boolean);
  return (
    <section
      data-fabrik-preview="verified:archaeology-field-operations:finds-depot-intake"
      dir="rtl"
      aria-label="استلام مستودع اللقى"
      className="w-full rounded-3xl bg-[#f8efe7] p-4 text-[#3b2118] motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-col gap-3 border-b-4 border-[#a33f24] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black text-[#a33f24]">بوابة المستودع / مثال محلي</p>
          <h2 className="mt-1 text-2xl font-black">استلام صندوق اللقى BX-17</h2>
          <p className="mt-1 text-sm">تحقق من التعبئة ثم خصص موضع تخزين.</p>
        </div>
        <span className="rounded-full bg-[#3b2118] px-5 py-2 font-black text-white">
          12 كيسًا · 4.8 كغ
        </span>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_18rem]">
        <fieldset>
          <legend className="font-black">فحوص الاستلام</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {(
              [
                { key: "label", text: "الملصقات مطابقة" },
                { key: "dry", text: "التعبئة جافة" },
                { key: "padded", text: "الهش مبطن" },
              ] as const
            ).map((item) => (
              <label
                key={item.key}
                className={`flex min-h-24 cursor-pointer flex-col justify-center rounded-xl border-2 p-4 ${checks[item.key] ? "border-emerald-700 bg-emerald-50" : "border-rose-500 bg-white"}`}
              >
                <input
                  type="checkbox"
                  checked={checks[item.key]}
                  onChange={(e) => {
                    setChecks((current) => ({ ...current, [item.key]: e.target.checked }));
                    setAccepted(false);
                  }}
                  className="mb-2 size-6 accent-emerald-700"
                />
                <strong>{item.text}</strong>
              </label>
            ))}
          </div>
        </fieldset>
        <aside className="rounded-xl border-2 border-[#a33f24] bg-white p-5">
          <label className="block text-sm font-bold">
            موضع الرف
            <select
              value={shelf}
              onChange={(e) => {
                setShelf(e.target.value);
                setAccepted(false);
              }}
              className="mt-2 min-h-11 w-full rounded-lg border px-3"
            >
              {shelves.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            disabled={!ready}
            onClick={() => setAccepted(true)}
            className="mt-5 min-h-11 w-full rounded-lg bg-[#a33f24] font-black text-white disabled:opacity-40"
          >
            قبول الصندوق
          </button>
          <output aria-live="polite" className="mt-4 block min-h-12 text-sm font-bold">
            {accepted
              ? `قُبل BX-17 على الرف ${shelf} محليًا.`
              : ready
                ? "جاهز للقبول."
                : "أكمل فحوص التعبئة."}
          </output>
        </aside>
      </div>
    </section>
  );
}
