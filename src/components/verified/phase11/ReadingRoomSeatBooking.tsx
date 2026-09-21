import { useState } from "react";

const seats = ["A1", "A2", "A3", "B1", "B2", "B3", "C1", "C2", "C3"];
const sessions = ["09:00–11:00", "11:00–13:00", "14:00–16:00"];

export function ReadingRoomSeatBooking() {
  const [session, setSession] = useState(sessions[0]!);
  const [bookings, setBookings] = useState<Record<string, string[]>>({});
  const [notice, setNotice] = useState("اختر فترة ثم مقعدًا متاحًا للحجز.");
  const occupied = bookings[session] ?? [];
  return (
    <section
      data-fabrik-preview="verified:public-library-operations:reading-room-seat-booking"
      dir="rtl"
      aria-label="حجز قاعة القراءة"
      className="w-full rounded-2xl border border-sky-300 bg-sky-50 p-4 text-slate-900 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs text-sky-700">قاعة المراجع</p>
          <h2 className="text-xl font-bold">اختيار مقعد القراءة</h2>
        </div>
        <span className="rounded-full bg-sky-800 px-3 py-1 text-xs text-white">
          العينة: 9 مقاعد
        </span>
      </header>
      <div className="grid gap-4 md:grid-cols-[12rem_1fr]">
        <nav aria-label="فترات القاعة" className="flex gap-2 overflow-x-auto pb-2 md:flex-col">
          {sessions.map((slot) => (
            <button
              key={slot}
              type="button"
              aria-pressed={session === slot}
              onClick={() => {
                setSession(slot);
                setNotice(`الفترة المحددة ${slot}.`);
              }}
              className={`min-h-11 min-w-32 rounded-lg border px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${session === slot ? "border-sky-800 bg-sky-800 text-white" : "border-sky-300 bg-white"}`}
            >
              {slot}
            </button>
          ))}
        </nav>
        <div className="rounded-xl bg-white p-4">
          <div className="mb-4 rounded-lg bg-slate-200 py-2 text-center text-xs">نافذة القاعة</div>
          <div className="mx-auto grid max-w-xs grid-cols-3 gap-3">
            {seats.map((seat) => (
              <button
                key={seat}
                type="button"
                disabled={occupied.includes(seat)}
                aria-label={`المقعد ${seat}، ${occupied.includes(seat) ? "محجوز" : "متاح"}`}
                onClick={() => {
                  setBookings((current) => ({
                    ...current,
                    [session]: [...(current[session] ?? []), seat],
                  }));
                  setNotice(`حُجز المقعد ${seat} للفترة ${session} في هذه الجلسة.`);
                }}
                className={`min-h-14 rounded-xl border-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${occupied.includes(seat) ? "cursor-not-allowed border-slate-300 bg-slate-200 text-slate-500" : "border-sky-600 bg-sky-100 hover:bg-sky-200"}`}
              >
                {seat}
              </button>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-slate-600">
            {seats.length - occupied.length} مقاعد متاحة في هذه الفترة
          </p>
        </div>
      </div>
      <output aria-live="polite" className="mt-4 block rounded-lg bg-sky-100 p-3 text-sm">
        {notice}
      </output>
    </section>
  );
}
