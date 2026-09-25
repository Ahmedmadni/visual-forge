import { useState } from "react";

const images = [
  { id: "FIG-07", credit: "أرشيف المدينة", rights: true },
  { id: "FIG-12", credit: "المؤلف", rights: true },
  { id: "FIG-18", credit: "مصور مستقل", rights: false },
];
export function ImageRightsCaptionLedger() {
  const [cleared, setCleared] = useState([0, 1]);
  return (
    <section
      data-fabrik-preview="verified:publishing-print-production:image-rights-caption-ledger"
      dir="rtl"
      aria-label="سجل حقوق الصور والتعليقات"
      className="rounded-3xl bg-emerald-950 p-5 text-emerald-50 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-emerald-300">ILLUSTRATION LEDGER · EDITION 1</p>
          <h2 className="text-3xl font-black">التعليق والحق يسافران مع الصورة</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-xl bg-emerald-200 px-4 py-2 font-bold text-emerald-950"
        >
          جاهز {cleared.length}/3
        </output>
      </header>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[560px] border-separate border-spacing-y-2">
          <thead>
            <tr>
              <th className="text-right">الصورة</th>
              <th>التعليق</th>
              <th>الائتمان</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {images.map((image, index) => (
              <tr key={image.id} className="bg-emerald-900">
                <td className="rounded-r-xl p-3 font-mono">{image.id}</td>
                <td className="p-3">مشهد موثق في الفصل</td>
                <td className="p-3 text-center">{image.credit}</td>
                <td className="rounded-l-xl p-2 text-center">
                  <button
                    type="button"
                    aria-pressed={cleared.includes(index)}
                    onClick={() =>
                      setCleared((items) =>
                        items.includes(index)
                          ? items.filter((item) => item !== index)
                          : [...items, index],
                      )
                    }
                    className="min-h-11 rounded-lg bg-emerald-100 px-4 font-bold text-emerald-950 focus-visible:ring-4 focus-visible:ring-lime-300"
                  >
                    {cleared.includes(index) ? "مصرح" : "تحقق"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
