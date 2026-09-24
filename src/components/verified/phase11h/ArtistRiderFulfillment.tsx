import { useState } from "react";

type Requirement = {
  id: string;
  department: string;
  item: string;
  owner: string;
  ready: boolean;
  substitute?: boolean;
};
const seed: Requirement[] = [
  { id: "r1", department: "غرفة الملابس", item: "مرآة مضاءة + كرسيان", owner: "ليان", ready: true },
  { id: "r2", department: "الضيافة", item: "وجبة خالية من المكسرات", owner: "سالم", ready: false },
  {
    id: "r3",
    department: "النقل",
    item: "مركبة 7 مقاعد",
    owner: "ندى",
    ready: false,
    substitute: true,
  },
  { id: "r4", department: "الباكلاين", item: "مضخم 30W موديل محدد", owner: "فهد", ready: true },
];

export function ArtistRiderFulfillment() {
  const [requirements, setRequirements] = useState(seed);
  const [filter, setFilter] = useState("الكل");
  const visible = requirements.filter(
    (item) => filter === "الكل" || (filter === "معلّق" ? !item.ready : item.substitute),
  );
  const ready = requirements.filter((item) => item.ready).length;
  return (
    <section
      data-fabrik-preview="verified:live-event-production-operations:artist-rider-fulfillment"
      dir="rtl"
      aria-label="متابعة تنفيذ متطلبات الفنان"
      className="w-full rounded-2xl border-4 border-fuchsia-950 bg-fuchsia-50 text-fuchsia-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="border-b-4 border-fuchsia-950 bg-fuchsia-300 p-4">
        <p className="text-xs font-bold">ARTIST RIDER · AR-17</p>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-black">جاهزية متطلبات الفنان</h2>
          <strong className="text-xl">
            {ready}/{requirements.length}
          </strong>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-white">
          <div
            className="h-full bg-fuchsia-950 transition-[width] motion-reduce:transition-none"
            style={{ width: `${(ready / requirements.length) * 100}%` }}
          />
        </div>
      </header>
      <nav aria-label="مرشحات المتطلبات" className="flex gap-2 overflow-x-auto p-4">
        {["الكل", "معلّق", "بديل"].map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className={`min-h-11 rounded-full border-2 border-fuchsia-950 px-4 font-bold focus-visible:ring-4 focus-visible:ring-fuchsia-400 ${filter === option ? "bg-fuchsia-950 text-white" : "bg-white"}`}
          >
            {option}
          </button>
        ))}
      </nav>
      <ul className="grid gap-3 px-4 pb-4 sm:grid-cols-2">
        {visible.map((requirement) => (
          <li key={requirement.id} className="rounded-2xl border-2 border-fuchsia-300 bg-white p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-fuchsia-700">{requirement.department}</p>
                <h3 className="font-bold">{requirement.item}</h3>
              </div>
              {requirement.substitute && (
                <span className="rounded bg-amber-200 px-2 py-1 text-xs">بديل يحتاج موافقة</span>
              )}
            </div>
            <p className="my-3 text-sm">المالك: {requirement.owner}</p>
            <button
              type="button"
              onClick={() =>
                setRequirements((current) =>
                  current.map((item) =>
                    item.id === requirement.id ? { ...item, ready: !item.ready } : item,
                  ),
                )
              }
              className="min-h-11 w-full rounded-xl bg-fuchsia-950 px-4 font-bold text-white focus-visible:ring-4 focus-visible:ring-fuchsia-400"
            >
              {requirement.ready ? "إعادة إلى المراجعة" : "تأكيد الجاهزية"}
            </button>
          </li>
        ))}
      </ul>
      <output aria-live="polite" className="block border-t-4 border-fuchsia-950 p-3 text-sm">
        {ready === requirements.length
          ? "اكتملت المراجعة المحلية؛ يلزم اعتماد ممثل الفنان."
          : `${requirements.length - ready} متطلبات ما زالت معلّقة.`}
      </output>
    </section>
  );
}
