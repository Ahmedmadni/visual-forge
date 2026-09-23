import { useState } from "react";
export function PhotoScaleCapture() {
  const [north, setNorth] = useState(true);
  const [scale, setScale] = useState("20 سم");
  const [shot, setShot] = useState(false);
  return (
    <section
      data-fabrik-preview="verified:archaeology-field-operations:photo-scale-capture"
      dir="rtl"
      aria-label="توثيق صورة ميدانية"
      className="w-full rounded-2xl bg-[#171717] p-4 text-white motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header>
        <p className="text-xs font-bold text-yellow-300">كاميرا الموقع / معاينة تدريبية</p>
        <h2 className="mt-1 text-2xl font-black">إطار توثيق اللقية</h2>
        <p className="mt-1 text-sm text-stone-300">
          تحقق من سهم الشمال والمقياس قبل تثبيت لقطة السجل.
        </p>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_17rem]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border-4 border-white bg-[#9c704c]">
          <div className="absolute inset-8 rounded-[45%_55%_40%_60%] bg-[#d6b184] shadow-2xl" />
          <div className="absolute bottom-5 right-5 flex h-8 items-center bg-white text-black">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} className={`h-full w-8 ${i % 2 ? "bg-black" : "bg-white"}`} />
            ))}
            <b className="px-2">{scale}</b>
          </div>
          {north && (
            <span className="absolute left-5 top-5 grid size-16 place-items-center rounded-full border-2 border-white bg-black/60 text-2xl font-black">
              N↑
            </span>
          )}
          <span className="absolute bottom-5 left-5 rounded bg-black/60 px-3 py-2 text-xs">
            CTX-042 · F-23
          </span>
        </div>
        <aside className="rounded-xl bg-white p-5 text-black">
          <label className="flex min-h-11 items-center justify-between font-bold">
            سهم الشمال
            <input
              type="checkbox"
              checked={north}
              onChange={(e) => {
                setNorth(e.target.checked);
                setShot(false);
              }}
              className="size-6 accent-black"
            />
          </label>
          <label className="mt-4 block text-sm font-bold">
            المقياس
            <select
              value={scale}
              onChange={(e) => {
                setScale(e.target.value);
                setShot(false);
              }}
              className="mt-2 min-h-11 w-full rounded-lg border-2 border-black px-3"
            >
              <option>10 سم</option>
              <option>20 سم</option>
              <option>50 سم</option>
            </select>
          </label>
          <button
            type="button"
            disabled={!north}
            onClick={() => setShot(true)}
            className="mt-5 min-h-12 w-full rounded-full bg-yellow-300 font-black disabled:opacity-40"
          >
            تثبيت اللقطة
          </button>
          <output aria-live="polite" className="mt-4 block min-h-12 text-sm font-bold">
            {shot
              ? `حُفظت معاينة CTX-042 بمقياس ${scale} محليًا.`
              : north
                ? "الإطار جاهز."
                : "أضف سهم الشمال قبل الالتقاط."}
          </output>
        </aside>
      </div>
    </section>
  );
}
