import { useState } from "react";

type Transfer = { from: string; to: string; place: string; time: string };
const initial: Transfer[] = [
  { from: "ليلى — جامعة الحقل", to: "سامي — مركبة النقل", place: "الموقع G-12", time: "08:40" },
];

export function RockSampleCustody() {
  const [transfers, setTransfers] = useState<Transfer[]>(initial);
  const [recipient, setRecipient] = useState("");
  const [place, setPlace] = useState("مختبر التحضير");
  const [notice, setNotice] = useState("العينة محكمة الإغلاق لدى سامي — مركبة النقل.");
  const current = transfers.at(-1)?.to ?? "ليلى — جامعة الحقل";
  return (
    <section
      data-fabrik-preview="verified:geology-field-operations:rock-sample-custody"
      dir="rtl"
      aria-label="سلسلة عهدة عينة صخرية"
      className="w-full rounded-2xl border border-orange-300 bg-[#fff7ed] p-4 text-orange-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4 grid gap-3 border-b border-orange-300 pb-3 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-xs text-orange-700">SAMPLE RK-2026-041</p>
          <h2 className="text-xl font-bold">سلسلة عهدة العينة</h2>
          <p className="text-xs">بازلت وسادي · كيس مختوم SEAL-884</p>
        </div>
        <div className="rounded-xl bg-orange-900 p-3 text-sm text-white">
          <span className="block text-xs text-orange-200">الحائز الحالي</span>
          <strong>{current}</strong>
        </div>
      </header>
      <div className="relative mr-3 border-r-2 border-orange-300 pr-6">
        <ol className="space-y-3">
          {transfers.map((transfer, index) => (
            <li
              key={`${transfer.time}-${index}`}
              className="relative rounded-xl border border-orange-200 bg-white p-3 before:absolute before:-right-[2.05rem] before:top-5 before:size-4 before:rounded-full before:border-4 before:border-orange-100 before:bg-orange-700"
            >
              <div className="flex flex-wrap justify-between gap-2">
                <strong className="text-sm">نقل {index + 1}</strong>
                <time className="font-mono text-xs">{transfer.time}</time>
              </div>
              <p className="mt-1 text-sm">من: {transfer.from}</p>
              <p className="text-sm">إلى: {transfer.to}</p>
              <small className="text-orange-700">{transfer.place}</small>
            </li>
          ))}
        </ol>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const clean = recipient.trim();
          if (clean.length < 2 || !place.trim()) {
            setNotice("اكتب اسم المستلم ومكان التسليم.");
            return;
          }
          const transfer = {
            from: current,
            to: clean,
            place: place.trim(),
            time: new Date().toLocaleTimeString("ar", { hour: "2-digit", minute: "2-digit" }),
          };
          setTransfers((items) => [...items, transfer]);
          setRecipient("");
          setNotice(`سُجل تسليم محلي إلى ${clean}.`);
        }}
        className="mt-4 grid gap-2 rounded-xl bg-orange-100 p-3 sm:grid-cols-[1fr_1fr_auto]"
      >
        <label className="text-xs">
          المستلم التالي
          <input
            value={recipient}
            onChange={(event) => setRecipient(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-orange-300 bg-white px-3 focus-visible:ring-2 focus-visible:ring-orange-700"
          />
        </label>
        <label className="text-xs">
          مكان التسليم
          <input
            value={place}
            onChange={(event) => setPlace(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-orange-300 bg-white px-3 focus-visible:ring-2 focus-visible:ring-orange-700"
          />
        </label>
        <button
          type="submit"
          className="min-h-11 self-end rounded-lg bg-orange-800 px-4 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-950"
        >
          قبول العهدة محليًا
        </button>
      </form>
      <output aria-live="polite" className="mt-3 block text-sm">
        {notice}
      </output>
    </section>
  );
}
