import { useState } from "react";

const items = ["مفتاح مخزن البطانيات", "ملاحظة سلامة الممر الشرقي", "طلب مترجم للفترة القادمة"];

export function VolunteerShiftHandoff() {
  const [checked, setChecked] = useState<number[]>([]);
  const ready = checked.length === items.length;
  const toggle = (index: number) =>
    setChecked((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  return (
    <form
      data-fabrik-preview="verified:emergency-shelter-operations:volunteer-shift-handoff"
      dir="rtl"
      aria-label="تسليم نوبة المتطوعين"
      className="rounded-3xl border-4 border-blue-950 bg-blue-50 text-blue-950 motion-reduce:transition-none"
      onSubmit={(event) => event.preventDefault()}
    >
      <fieldset className="p-5">
        <legend className="mx-3 px-2 text-2xl font-black">تسليم نقطة الاستقبال · 22:00</legend>
        <p className="mb-4">المسلّم: سارة · المستلم: وليد · المشرف: منى</p>
        {items.map((item, index) => (
          <label
            key={item}
            className="mb-2 grid min-h-14 cursor-pointer grid-cols-[auto_1fr] items-center gap-3 rounded-2xl border border-blue-300 bg-white p-3"
          >
            <input
              type="checkbox"
              checked={checked.includes(index)}
              onChange={() => toggle(index)}
              className="size-6 accent-blue-900"
            />
            <span className="font-bold">{item}</span>
          </label>
        ))}
      </fieldset>
      <div className="grid gap-3 border-t-4 border-blue-950 bg-blue-200 p-4 sm:grid-cols-[1fr_auto]">
        <output aria-live="polite" className="self-center font-bold">
          {ready
            ? "اكتملت مراجعة البنود الحرجة ويمكن قبول النوبة محليًا."
            : `متبقي ${items.length - checked.length} بنود قبل القبول.`}
        </output>
        <button
          type="submit"
          disabled={!ready}
          className="min-h-11 rounded-xl bg-blue-950 px-6 font-black text-white focus-visible:ring-4 focus-visible:ring-blue-500 disabled:opacity-40"
        >
          قبول النوبة
        </button>
      </div>
    </form>
  );
}
