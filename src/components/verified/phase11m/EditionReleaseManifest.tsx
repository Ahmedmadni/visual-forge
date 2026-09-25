import { useState } from "react";
const channels = ["المستودع", "المكتبات", "المتجر المباشر", "نسخ المؤلف"];
export function EditionReleaseManifest() {
  const [released, setReleased] = useState<string[]>([]);
  const toggle = (name: string) =>
    setReleased((items) =>
      items.includes(name) ? items.filter((item) => item !== name) : [...items, name],
    );
  return (
    <section
      data-fabrik-preview="verified:publishing-print-production:edition-release-manifest"
      dir="rtl"
      aria-label="بيان إطلاق الطبعة"
      className="rounded-3xl border border-slate-300 bg-white p-5 text-slate-950 shadow-xl motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-slate-500">ISBN 978-1-4028-9462-6 · EDITION 01</p>
          <h2 className="text-3xl font-black">كل قناة تستلم طبعتها الموثقة</h2>
        </div>
        <output
          aria-live="polite"
          className="rounded-xl bg-slate-950 px-4 py-2 font-bold text-white"
        >
          أُطلق {released.length}/4
        </output>
      </header>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {channels.map((name, index) => (
          <label
            key={name}
            className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 ${released.includes(name) ? "border-emerald-700 bg-emerald-50" : "border-slate-200"}`}
          >
            <input
              type="checkbox"
              checked={released.includes(name)}
              onChange={() => toggle(name)}
              className="size-6 accent-emerald-700 focus-visible:ring-4 focus-visible:ring-emerald-400"
            />
            <span>
              <b>{name}</b>
              <span className="block text-sm">
                {[3200, 1200, 450, 150][index]} نسخة · بيان تسليم مستقل
              </span>
            </span>
          </label>
        ))}
      </div>
      <footer className="mt-4 text-sm">
        تاريخ النشر 30 سبتمبر · ملفات الطباعة مؤرشفة · لا تُعرض أرقام مبيعات عامة.
      </footer>
    </section>
  );
}
