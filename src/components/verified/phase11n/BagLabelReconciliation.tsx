import { useState } from "react";

export function BagLabelReconciliation() {
  const [scanned, setScanned] = useState(236);
  const expected = 240;
  return (
    <section
      data-fabrik-preview="verified:seed-breeding-production:bag-label-reconciliation"
      dir="rtl"
      aria-label="مطابقة أكياس وملصقات البذور"
      className="rounded-3xl bg-fuchsia-50 p-5 text-fuchsia-950 ring-2 ring-fuchsia-900 motion-reduce:transition-none"
    >
      <header className="border-b-2 border-dashed border-fuchsia-300 pb-4">
        <p className="font-mono text-xs">PACK ORDER 26-118 · 25 KG</p>
        <h2 className="text-3xl font-black">كل كيس يستهلك ملصقًا متسلسلًا</h2>
      </header>
      <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto_1fr]">
        <article className="rounded-2xl bg-white p-5 text-center">
          <span className="text-sm">الأكياس الممتلئة</span>
          <strong className="block text-5xl">{scanned}</strong>
          <span>من {expected}</span>
        </article>
        <div className="flex items-center justify-center text-4xl font-black" aria-hidden="true">
          ⇄
        </div>
        <article className="rounded-2xl bg-fuchsia-900 p-5 text-center text-white">
          <span className="text-sm">الملصقات المصروفة</span>
          <strong className="block text-5xl">240</strong>
          <span>السلسلة 4101–4340</span>
        </article>
      </div>
      <button
        type="button"
        onClick={() => setScanned((value) => Math.min(expected, value + 1))}
        disabled={scanned === expected}
        className="mt-4 min-h-14 w-full rounded-2xl bg-fuchsia-300 px-5 font-black focus-visible:ring-4 focus-visible:ring-fuchsia-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        امسح الكيس التالي
      </button>
      <output aria-live="polite" className="mt-3 block text-center font-bold">
        {scanned === expected
          ? "مطابقة كاملة · أغلق أمر التعبئة"
          : `فرق ${expected - scanned} أكياس؛ أبقِ الملصقات المتبقية تحت العهدة`}
      </output>
    </section>
  );
}
