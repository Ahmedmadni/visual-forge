import { useState } from "react";

const seats = [
  { id: "A1", player: "كمان 1", zone: "وتريات", note: "خط رؤية مباشر" },
  { id: "A2", player: "كمان 2", zone: "وتريات", note: "حامل مشترك" },
  { id: "B1", player: "فلوت", zone: "نفخ", note: "درع صوتي خلفي" },
  { id: "B2", player: "كلارينيت", zone: "نفخ", note: "ممر 90 سم" },
  { id: "C1", player: "تشيلو", zone: "وتريات", note: "منصة 10 سم" },
  { id: "C2", player: "إيقاع", zone: "إيقاع", note: "مخرج جانبي" },
];

export function OrchestraPitSeatingPlan() {
  const [selected, setSelected] = useState("B2");
  const [swapped, setSwapped] = useState(false);
  const active = seats.find((seat) => seat.id === selected)!;
  return (
    <section
      data-fabrik-preview="verified:live-theatre-operations:orchestra-pit-seating-plan"
      dir="rtl"
      aria-label="مخطط مقاعد حفرة الأوركسترا"
      className="w-full rounded-[2rem] bg-emerald-950 p-4 text-emerald-50 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex items-end justify-between border-b border-emerald-500 pb-3">
        <div>
          <p className="text-xs text-emerald-300">PIT PLAN · VERSION 4</p>
          <h2 className="text-2xl font-black">توزيع الموسيقيين والممرات</h2>
        </div>
        <span className="rounded-full bg-emerald-200 px-4 py-2 text-emerald-950">
          ممر الطوارئ 90 سم
        </span>
      </header>
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_220px]">
        <div className="grid grid-cols-3 gap-3 rounded-[50%_50%_12px_12px] border-4 border-emerald-400 p-5">
          {seats.map((seat, index) => (
            <button
              key={seat.id}
              type="button"
              onClick={() => setSelected(seat.id)}
              aria-pressed={selected === seat.id}
              className={`min-h-20 rounded-full border-2 p-2 focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-300 ${selected === seat.id ? "border-amber-300 bg-amber-300 text-black" : "border-emerald-400 bg-emerald-900"}`}
            >
              <strong>{seat.id}</strong>
              <span className="block text-xs">
                {swapped && index < 2 ? seats[1 - index]!.player : seat.player}
              </span>
            </button>
          ))}
        </div>
        <aside className="rounded-2xl bg-white p-4 text-emerald-950">
          <span className="text-xs">المقعد المحدد</span>
          <strong className="block text-4xl">{active.id}</strong>
          <h3 className="mt-3 font-black">{active.player}</h3>
          <p>{active.zone}</p>
          <p className="mt-3 text-sm">{active.note}</p>
          <button
            type="button"
            onClick={() => setSwapped((value) => !value)}
            className="mt-4 min-h-11 w-full rounded-lg bg-emerald-700 px-3 font-bold text-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-400"
          >
            تبديل A1 وA2
          </button>
        </aside>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm font-bold">
        {swapped
          ? "تم تبديل كرسيي الكمان محليًا؛ الممرات ثابتة."
          : `المحدد ${active.id}: ${active.note}.`}
      </output>
    </section>
  );
}
