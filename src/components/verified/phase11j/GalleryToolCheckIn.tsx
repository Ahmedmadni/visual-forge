import { useState } from "react";

const kits = [
  { id: "T-08", name: "عدة تركيب دقيقة", owner: "نور", state: "issued" },
  { id: "T-12", name: "مقياس ليزر مبطن", owner: "سامي", state: "issued" },
  { id: "T-19", name: "طقم قفازات نيتريل", owner: "—", state: "ready" },
];

export function GalleryToolCheckIn() {
  const [returned, setReturned] = useState<string[]>([]);
  const returnKit = (id: string) => setReturned((current) => [...new Set([...current, id])]);
  return (
    <main
      data-fabrik-preview="verified:museum-exhibition-logistics:gallery-tool-check-in"
      dir="rtl"
      aria-label="عهدة أدوات القاعة"
      className="rounded-[2rem] bg-stone-100 p-5 text-stone-950 ring-4 ring-stone-900 motion-reduce:ring-offset-0"
    >
      <hgroup>
        <p className="text-xs tracking-[.25em]">INSTALLATION TOOL DESK</p>
        <h2 className="text-2xl font-black">لا أداة بلا عهدة</h2>
        <p>القاعة 2 · نهاية نوبة 18:00</p>
      </hgroup>
      <table className="mt-5 w-full border-separate border-spacing-y-2 text-right">
        <thead>
          <tr>
            <th>العدة</th>
            <th>المستلم</th>
            <th>الحالة</th>
            <th>
              <span className="sr-only">إجراء</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {kits.map((kit) => {
            const done = returned.includes(kit.id);
            return (
              <tr key={kit.id} className="bg-white">
                <td className="rounded-r-xl p-3 font-black">
                  {kit.id} · {kit.name}
                </td>
                <td>{kit.owner}</td>
                <td>{done ? "مُعادة" : kit.state === "ready" ? "متاحة" : "في العهدة"}</td>
                <td className="rounded-l-xl p-2 text-left">
                  <button
                    type="button"
                    disabled={kit.state === "ready" || done}
                    onClick={() => returnKit(kit.id)}
                    className="min-h-11 rounded-lg bg-stone-900 px-4 font-bold text-white focus-visible:ring-4 focus-visible:ring-orange-400 disabled:opacity-35"
                  >
                    إعادة وفحص
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <output aria-live="polite" className="mt-3 block border-t-2 border-stone-900 pt-3 font-bold">
        أُعيدت {returned.length} عدة محليًا؛ الأدوات التالفة تُعزل قبل الإتاحة.
      </output>
    </main>
  );
}
