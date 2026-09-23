import { useState } from "react";
const zones = [
  { id: "A", label: "تنقيب كامل", allowed: ["حفر", "تصوير", "عينات"] },
  { id: "B", label: "مسح فقط", allowed: ["تصوير"] },
  { id: "C", label: "حماية", allowed: [] },
];
export function PermitZoneCompliance() {
  const [zone, setZone] = useState("B");
  const [activity, setActivity] = useState("تصوير");
  const [checked, setChecked] = useState(false);
  const current = zones.find((item) => item.id === zone)!;
  const allowed = current.allowed.includes(activity);
  return (
    <section
      data-fabrik-preview="verified:archaeology-field-operations:permit-zone-compliance"
      dir="rtl"
      aria-label="فحص امتثال منطقة التصريح"
      className="w-full rounded-3xl bg-[#202733] p-4 text-white motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-col gap-3 border-b border-amber-300/40 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold text-amber-300">تصريح EX-26-14 / محاكاة</p>
          <h2 className="mt-1 text-2xl font-black">حدود العمل المصرح</h2>
          <p className="mt-1 text-sm text-slate-300">طابق النشاط مع المنطقة قبل بدء المهمة.</p>
        </div>
        <span
          className={`rounded-xl px-5 py-3 font-black ${checked && allowed ? "bg-emerald-300 text-emerald-950" : checked ? "bg-red-400" : "bg-white/10"}`}
        >
          {checked ? (allowed ? "مسموح" : "غير مسموح") : "بانتظار الفحص"}
        </span>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_18rem]">
        <div className="grid grid-cols-3 gap-3">
          {zones.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setZone(item.id);
                setChecked(false);
              }}
              aria-pressed={zone === item.id}
              className={`min-h-40 rounded-2xl border-2 p-4 text-center ${zone === item.id ? "border-amber-300 bg-amber-300/10" : "border-white/20"}`}
            >
              <span className="mx-auto grid size-12 place-items-center rounded-full bg-amber-300 text-xl font-black text-slate-950">
                {item.id}
              </span>
              <strong className="mt-4 block">{item.label}</strong>
              <small className="mt-2 block text-slate-300">
                {item.allowed.join("، ") || "لا أعمال"}
              </small>
            </button>
          ))}
        </div>
        <aside className="rounded-xl bg-white p-5 text-slate-950">
          <label className="block text-sm font-bold">
            النشاط
            <select
              value={activity}
              onChange={(e) => {
                setActivity(e.target.value);
                setChecked(false);
              }}
              className="mt-2 min-h-11 w-full rounded-lg border px-3"
            >
              {["حفر", "تصوير", "عينات"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => setChecked(true)}
            className="mt-5 min-h-11 w-full rounded-lg bg-slate-900 font-black text-white"
          >
            فحص التصريح
          </button>
          <output aria-live="polite" className="mt-4 block min-h-12 text-sm font-bold">
            {checked
              ? `${activity} في المنطقة ${zone}: ${allowed ? "مطابق للتصريح" : "موقوف"}.`
              : "اختر النشاط وافحصه محليًا."}
          </output>
        </aside>
      </div>
    </section>
  );
}
