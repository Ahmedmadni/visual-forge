import { useState } from "react";

const west = [
  { id: "W1", label: "حجر رملي أحمر" },
  { id: "W2", label: "طفل رمادي" },
  { id: "W3", label: "حجر جيري عقدي" },
] as const;
const east = [
  { id: "E1", label: "رمل نهري" },
  { id: "E2", label: "طفل أحفوري" },
  { id: "E3", label: "حجر جيري عقدي" },
] as const;
type Link = { west: string; east: string; evidence: string };

export function MapUnitCorrelationBoard() {
  const [left, setLeft] = useState<string | null>(null);
  const [right, setRight] = useState<string | null>(null);
  const [evidence, setEvidence] = useState("تشابه صخري");
  const [links, setLinks] = useState<Link[]>([]);
  const [notice, setNotice] = useState("اختر وحدة من كل مقطع لتسجيل علاقة قابلة للمراجعة.");
  return (
    <section
      data-fabrik-preview="verified:geology-field-operations:map-unit-correlation-board"
      dir="rtl"
      aria-label="لوحة ربط وحدات الخريطة الجيولوجية"
      className="w-full rounded-2xl border border-pink-200 bg-[#fff7fb] p-4 text-pink-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4 border-b border-pink-300 pb-3">
        <p className="font-mono text-xs text-pink-700">CORRELATION / TWO SECTIONS</p>
        <h2 className="text-xl font-bold">ربط وحدات مقطعين</h2>
        <p className="text-xs text-pink-700">
          العلاقة لا تدمج سجلات المصدر ولا تثبت التكافؤ دون مراجعة.
        </p>
      </header>
      <div className="grid grid-cols-[1fr_auto_1fr] gap-3">
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-bold">المقطع الغربي</legend>
          {west.map((unit) => (
            <button
              key={unit.id}
              type="button"
              aria-pressed={left === unit.id}
              onClick={() => setLeft(unit.id)}
              className={`min-h-14 w-full rounded-lg border p-2 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-700 ${left === unit.id ? "border-pink-600 bg-white" : "border-pink-200 bg-pink-50"}`}
            >
              <strong className="block text-sm">{unit.id}</strong>
              <small>{unit.label}</small>
            </button>
          ))}
        </fieldset>
        <div aria-hidden="true" className="mt-8 w-px bg-pink-300" />
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-bold">المقطع الشرقي</legend>
          {east.map((unit) => (
            <button
              key={unit.id}
              type="button"
              aria-pressed={right === unit.id}
              onClick={() => setRight(unit.id)}
              className={`min-h-14 w-full rounded-lg border p-2 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-700 ${right === unit.id ? "border-pink-600 bg-white" : "border-pink-200 bg-pink-50"}`}
            >
              <strong className="block text-sm">{unit.id}</strong>
              <small>{unit.label}</small>
            </button>
          ))}
        </fieldset>
      </div>
      <div className="mt-4 grid gap-2 rounded-xl bg-pink-950 p-3 text-white sm:grid-cols-[1fr_auto]">
        <label className="text-xs">
          أساس الربط
          <select
            value={evidence}
            onChange={(event) => setEvidence(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-pink-500 bg-pink-950 px-3 focus-visible:ring-2 focus-visible:ring-white"
          >
            <option>تشابه صخري</option>
            <option>أحفورة مرشدة</option>
            <option>حد زمني مؤرخ</option>
            <option>علاقة ميدانية غير محسومة</option>
          </select>
        </label>
        <button
          type="button"
          disabled={
            !left || !right || links.some((link) => link.west === left && link.east === right)
          }
          onClick={() => {
            if (!left || !right) return;
            setLinks((items) => [...items, { west: left, east: right, evidence }]);
            setNotice(`سُجل ربط ${left} ↔ ${right} على أساس ${evidence}.`);
            setLeft(null);
            setRight(null);
          }}
          className="min-h-11 self-end rounded-lg bg-pink-200 px-4 text-sm font-bold text-pink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-40"
        >
          حفظ الرابط
        </button>
      </div>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((link, index) => (
          <li
            key={`${link.west}-${link.east}`}
            className="flex items-center gap-2 rounded-full border border-pink-300 bg-white py-1 pr-3 pl-1 text-xs"
          >
            <span className="font-mono font-bold">
              {link.west} ↔ {link.east}
            </span>
            <span>{link.evidence}</span>
            <button
              type="button"
              aria-label={`حذف الرابط ${link.west} و${link.east}`}
              onClick={() => {
                setLinks((items) => items.filter((_, itemIndex) => itemIndex !== index));
                setNotice(`حُذف الرابط ${link.west} ↔ ${link.east}.`);
              }}
              className="min-h-11 min-w-11 rounded-full border border-pink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-700"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <output aria-live="polite" className="mt-3 block text-sm">
        {notice} عدد الروابط: {links.length}.
      </output>
    </section>
  );
}
