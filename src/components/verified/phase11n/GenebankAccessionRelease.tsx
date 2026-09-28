import { useState } from "react";

const packets = ["بحث داخلي", "مكرر أمان", "طالب خارجي"];

export function GenebankAccessionRelease() {
  const [released, setReleased] = useState<string[]>([]);
  const toggle = (name: string) =>
    setReleased((items) =>
      items.includes(name) ? items.filter((item) => item !== name) : [...items, name],
    );
  return (
    <section
      data-fabrik-preview="verified:seed-breeding-production:genebank-accession-release"
      dir="rtl"
      aria-label="إفراج مدخل بنك البذور"
      className="rounded-[2rem] bg-blue-950 p-5 text-blue-50 motion-reduce:transition-none"
    >
      <header className="grid gap-4 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-xs text-blue-300">ACCESSION SA-1987-0441 · −18°C</p>
          <h2 className="text-3xl font-black">الإفراج لا يمس عينة الحفظ الأصلية</h2>
        </div>
        <output
          aria-live="polite"
          className="self-center rounded-full bg-blue-200 px-4 py-2 font-bold text-blue-950"
        >
          {released.length}/3 حزم
        </output>
      </header>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {packets.map((name, index) => (
          <label
            key={name}
            className={`grid min-h-24 cursor-pointer grid-cols-[auto_1fr] items-center gap-3 rounded-2xl border p-4 ${released.includes(name) ? "border-cyan-300 bg-cyan-300 text-blue-950" : "border-blue-700 bg-blue-900"}`}
          >
            <input
              type="checkbox"
              checked={released.includes(name)}
              onChange={() => toggle(name)}
              className="size-6 accent-blue-950 focus-visible:ring-4 focus-visible:ring-cyan-200"
            />
            <span>
              <strong className="block">{name}</strong>
              <small>
                {["50 بذرة · MTA داخلي", "100 بذرة · مخزن ثانٍ", "25 بذرة · موافقة وصول"][index]}
              </small>
            </span>
          </label>
        ))}
      </div>
      <footer className="mt-5 flex flex-wrap justify-between gap-3 border-t border-blue-700 pt-4 text-sm">
        <span>الإنبات: 87% · فحص 2026-08-12</span>
        <span>الرصيد القابل للتوزيع: 1,240 بذرة</span>
        <span>الحد الأدنى المحمي: 600</span>
      </footer>
    </section>
  );
}
