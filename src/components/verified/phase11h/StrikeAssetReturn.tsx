import { useState } from "react";

type Asset = {
  id: string;
  crate: string;
  item: string;
  owner: string;
  state: "staged" | "returned" | "damage";
};
const seed: Asset[] = [
  { id: "LX-440", crate: "CR-L2", item: "رأس إضاءة متحرك", owner: "نور للإنتاج", state: "staged" },
  { id: "AU-118", crate: "CR-A7", item: "ميكروفون لاسلكي", owner: "صوت المدينة", state: "staged" },
  { id: "ST-026", crate: "CR-S1", item: "دعامة منصة", owner: "مخزون الموقع", state: "returned" },
];

export function StrikeAssetReturn() {
  const [assets, setAssets] = useState(seed);
  const [selected, setSelected] = useState(seed[0]!.id);
  const active = assets.find((asset) => asset.id === selected)!;
  const update = (state: Asset["state"]) =>
    setAssets((current) =>
      current.map((asset) => (asset.id === selected ? { ...asset, state } : asset)),
    );
  const labels = { staged: "بانتظار التسليم", returned: "سُلّم محليًا", damage: "عزل فحص الضرر" };
  return (
    <section
      data-fabrik-preview="verified:live-event-production-operations:strike-asset-return"
      dir="rtl"
      aria-label="إرجاع أصول تفكيك الفعالية"
      className="w-full overflow-hidden rounded-2xl border-2 border-orange-950 bg-orange-50 text-orange-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 bg-orange-950 p-4 text-white">
        <div>
          <p className="font-mono text-xs text-orange-300">STRIKE / CUSTODY</p>
          <h2 className="text-2xl font-black">إرجاع الأصول بعد الإغلاق</h2>
        </div>
        <strong className="rounded-xl bg-orange-400 px-4 py-2 text-orange-950">
          {assets.filter((asset) => asset.state === "returned").length}/{assets.length} مُعاد
        </strong>
      </header>
      <div className="grid lg:grid-cols-[1fr_17rem]">
        <ol className="divide-y-2 divide-orange-200">
          {assets.map((asset) => (
            <li key={asset.id}>
              <button
                type="button"
                aria-current={selected === asset.id ? "true" : undefined}
                onClick={() => setSelected(asset.id)}
                className={`grid min-h-16 w-full grid-cols-[auto_1fr_auto] items-center gap-3 p-3 text-right focus-visible:ring-4 focus-visible:ring-orange-400 ${selected === asset.id ? "bg-orange-200" : "bg-white"}`}
              >
                <code className="rounded bg-orange-950 px-2 py-1 text-white">{asset.id}</code>
                <span>
                  <strong className="block">{asset.item}</strong>
                  <small>
                    {asset.crate} · {asset.owner}
                  </small>
                </span>
                <span className="text-xs font-bold">{labels[asset.state]}</span>
              </button>
            </li>
          ))}
        </ol>
        <aside className="border-t-2 border-orange-950 bg-white p-4 lg:border-r-2 lg:border-t-0">
          <p className="text-xs text-orange-700">الأصل المحدد</p>
          <h3 className="text-xl font-black">{active.id}</h3>
          <p className="mb-4 text-sm">الصندوق {active.crate}</p>
          <div className="grid gap-2">
            <button
              type="button"
              onClick={() => update("returned")}
              className="min-h-11 rounded-xl bg-emerald-700 px-4 font-bold text-white focus-visible:ring-4 focus-visible:ring-orange-400"
            >
              تأكيد التسليم
            </button>
            <button
              type="button"
              onClick={() => update("damage")}
              className="min-h-11 rounded-xl bg-rose-700 px-4 font-bold text-white focus-visible:ring-4 focus-visible:ring-orange-400"
            >
              عزل لفحص الضرر
            </button>
          </div>
          <p className="mt-4 text-xs">السجل محلي ولا يرسل تحديثًا للمستودع أو الناقل.</p>
        </aside>
      </div>
      <output
        aria-live="polite"
        className="block border-t-2 border-orange-950 bg-orange-200 p-3 text-sm"
      >
        {active.item}: {labels[active.state]} · عهدة {active.owner}
      </output>
    </section>
  );
}
