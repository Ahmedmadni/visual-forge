import { useState } from "react";

const roles = ["مدير المنصة", "مصور الصحافة", "متعهد الطعام"];
const zones = ["المنصة", "الفنان", "التحميل", "الجمهور"];
const initial = new Set(["0-0", "0-1", "0-2", "1-0", "1-3", "2-1", "2-2"]);

export function CredentialZoneMatrix() {
  const [grants, setGrants] = useState(initial);
  const [message, setMessage] = useState("7 صلاحيات في مسودة الاعتماد المحلية.");
  const toggle = (key: string, role: string, zone: string) => {
    setGrants((current) => {
      const next = new Set(current);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      setMessage(`${next.has(key) ? "مُنح" : "أُلغي"} وصول ${role} إلى ${zone} محليًا.`);
      return next;
    });
  };
  return (
    <section
      data-fabrik-preview="verified:live-event-production-operations:credential-zone-matrix"
      dir="rtl"
      aria-label="مصفوفة مناطق الاعتماد"
      className="w-full overflow-hidden rounded-3xl border border-emerald-300 bg-emerald-950 text-emerald-50 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <p className="text-xs font-bold text-emerald-300">ACCREDITATION / ZONE POLICY</p>
          <h2 className="text-2xl font-black">مصفوفة الدخول</h2>
        </div>
        <span className="rounded-xl bg-emerald-300 px-4 py-2 font-black text-emerald-950">
          EVT-24
        </span>
      </header>
      <div className="overflow-x-auto px-4">
        <table className="w-full min-w-[620px] border-separate border-spacing-2 text-sm">
          <thead>
            <tr>
              <th className="p-2 text-right">الدور</th>
              {zones.map((zone) => (
                <th key={zone} scope="col" className="p-2">
                  {zone}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roles.map((role, roleIndex) => (
              <tr key={role}>
                <th scope="row" className="rounded-xl bg-emerald-900 p-3 text-right">
                  {role}
                </th>
                {zones.map((zone, zoneIndex) => {
                  const key = `${roleIndex}-${zoneIndex}`;
                  const checked = grants.has(key);
                  return (
                    <td key={zone} className="text-center">
                      <button
                        type="button"
                        aria-label={`${checked ? "إلغاء" : "منح"} ${role} في ${zone}`}
                        aria-pressed={checked}
                        onClick={() => toggle(key, role, zone)}
                        className={`min-h-11 min-w-11 rounded-xl border font-black focus-visible:ring-4 focus-visible:ring-amber-300 ${checked ? "border-emerald-300 bg-emerald-300 text-emerald-950" : "border-emerald-700 bg-emerald-900 text-emerald-400"}`}
                      >
                        {checked ? "✓" : "—"}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="m-4 grid gap-2 rounded-xl border border-emerald-700 bg-emerald-900/70 p-3 sm:grid-cols-[1fr_auto]">
        <output aria-live="polite" className="text-sm">
          {message}
        </output>
        <p className="text-xs text-emerald-300">لا طباعة شارات أو تحكم أبواب</p>
      </div>
    </section>
  );
}
