import { useState } from "react";

type Gear = {
  serial: string;
  name: string;
  accessories: string;
  condition: string;
  state: "available" | "out" | "returned";
};
const inventory: Gear[] = [
  {
    serial: "CAM-A17",
    name: "جسم كاميرا A",
    accessories: "قفص + قاعدة",
    condition: "سليم",
    state: "available",
  },
  {
    serial: "LEN-040",
    name: "عدسة 40mm",
    accessories: "غطاءان",
    condition: "خدش خارجي",
    state: "available",
  },
  { serial: "BAT-06", name: "بطارية V-Lock", accessories: "حافظة", condition: "82%", state: "out" },
];

export function EquipmentCheckoutManifest() {
  const [gear, setGear] = useState(inventory);
  const [custodian, setCustodian] = useState("سارة · مساعد تصوير");
  const setState = (serial: string, state: Gear["state"]) =>
    setGear((current) =>
      current.map((item) => (item.serial === serial ? { ...item, state } : item)),
    );
  return (
    <section
      data-fabrik-preview="verified:film-production-operations:equipment-checkout-manifest"
      dir="rtl"
      aria-label="بيان عهدة معدات تصوير"
      className="w-full rounded-2xl border border-sky-300 bg-sky-50 p-4 text-slate-950 motion-reduce:[&_*]:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-sky-700">KIT / CAMERA-02</p>
          <h2 className="text-2xl font-black">عهدة وحدة الكاميرا</h2>
        </div>
        <label className="text-sm">
          المستلم
          <input
            value={custodian}
            onChange={(event) => setCustodian(event.target.value)}
            className="mt-1 block min-h-11 rounded-lg border border-sky-300 bg-white px-3"
          />
        </label>
      </header>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-[700px] w-full text-right text-sm">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="p-3">الرقم</th>
              <th>المعدة</th>
              <th>الملحقات</th>
              <th>حالة الخروج</th>
              <th>العهدة</th>
            </tr>
          </thead>
          <tbody>
            {gear.map((item) => (
              <tr key={item.serial} className="border-b border-sky-200 bg-white">
                <td className="p-3 font-mono">{item.serial}</td>
                <th>{item.name}</th>
                <td>{item.accessories}</td>
                <td>{item.condition}</td>
                <td className="p-2">
                  {item.state === "available" ? (
                    <button
                      type="button"
                      onClick={() => setState(item.serial, "out")}
                      className="min-h-11 rounded-lg bg-sky-700 px-3 text-white focus-visible:ring-2 focus-visible:ring-slate-900"
                    >
                      تسليم
                    </button>
                  ) : item.state === "out" ? (
                    <button
                      type="button"
                      onClick={() => setState(item.serial, "returned")}
                      className="min-h-11 rounded-lg bg-amber-300 px-3 focus-visible:ring-2 focus-visible:ring-slate-900"
                    >
                      مراجعة الإرجاع
                    </button>
                  ) : (
                    <span className="rounded bg-emerald-100 px-3 py-2 text-emerald-800">أعيدت</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-sky-900 p-3 text-white">
        <span>موعد الإرجاع: 23:30 · السجل محلي دون مزامنة مخزون</span>
        <output aria-live="polite" className="font-bold">
          في العهدة {gear.filter((item) => item.state === "out").length} · أعيد{" "}
          {gear.filter((item) => item.state === "returned").length}
        </output>
      </footer>
    </section>
  );
}
