import { useState } from "react";

type Segment = {
  id: string;
  name: string;
  length: number;
  width: number;
  slope: number;
  firm: boolean;
  rest: boolean;
};
const initialSegments: Segment[] = [
  { id: "T-1", name: "بوابة الدخول", length: 120, width: 150, slope: 2, firm: true, rest: true },
  { id: "T-2", name: "ممر الصباريات", length: 180, width: 95, slope: 5, firm: false, rest: false },
  { id: "T-3", name: "حديقة الظل", length: 140, width: 130, slope: 3, firm: true, rest: false },
];

function concerns(segment: Segment) {
  const findings: string[] = [];
  if (segment.width < 120) findings.push("ممر ضيق في معيار المثال");
  if (segment.slope > 4) findings.push("ميل مرتفع في معيار المثال");
  if (!segment.firm) findings.push("سطح غير ثابت");
  if (!segment.rest && segment.length >= 150) findings.push("لا توجد نقطة راحة في المقطع الطويل");
  return findings;
}

export function GardenTrailAccessibilityAudit() {
  const [segments, setSegments] = useState(initialSegments);
  const [selectedId, setSelectedId] = useState("T-1");
  const [reviewed, setReviewed] = useState<string[]>([]);
  const [notice, setNotice] = useState("اختر مقطعًا وعدّل القياسات المحلية لمراجعة مسار الزوار.");
  const selected = segments.find((segment) => segment.id === selectedId)!;
  const findings = concerns(selected);
  const totalFindings = segments.reduce((total, segment) => total + concerns(segment).length, 0);
  function update(changes: Partial<Segment>) {
    setSegments((current) =>
      current.map((segment) => (segment.id === selectedId ? { ...segment, ...changes } : segment)),
    );
    setReviewed((current) => current.filter((id) => id !== selectedId));
  }

  return (
    <section
      data-fabrik-preview="verified:botanical-garden-operations:garden-trail-accessibility-audit"
      dir="rtl"
      aria-label="مراجعة إتاحة مسار الحديقة"
      className="w-full rounded-2xl bg-[#f6f1e8] p-4 text-[#3b3326] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#8b6c43] pb-4">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[#76562f]">
            تجربة الزوار / مراجعة توضيحية غير رسمية
          </p>
          <h2 className="mt-2 text-2xl font-black">إتاحة ممر الحديقة</h2>
          <p className="mt-1 text-sm">راجع العرض والميل وثبات السطح ونقاط الراحة مقطعًا بمقطع.</p>
        </div>
        <div className="rounded-xl bg-[#4c3e29] p-3 text-center text-white">
          <strong className="block text-2xl">{totalFindings}</strong>
          <span className="text-xs">ملاحظات في المثال</span>
        </div>
      </header>

      <nav aria-label="مقاطع مسار الزوار" className="mt-5 grid gap-2 sm:grid-cols-3">
        {segments.map((segment, index) => {
          const count = concerns(segment).length;
          return (
            <button
              key={segment.id}
              type="button"
              onClick={() => {
                setSelectedId(segment.id);
                setNotice(`يعرض الآن مقطع ${segment.name}.`);
              }}
              aria-current={selectedId === segment.id ? "step" : undefined}
              className={`relative min-h-24 rounded-xl border-2 p-3 text-right focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7d5428] ${selectedId === segment.id ? "border-[#4c3e29] bg-white" : "border-[#b9a98f] bg-[#eee5d5]"}`}
            >
              <span className="text-xs font-bold">
                {index + 1} / {segment.id}
              </span>
              <strong className="mt-1 block">{segment.name}</strong>
              <span
                className={`mt-1 inline-block rounded-full px-2 py-1 text-xs ${count ? "bg-orange-100 text-orange-900" : "bg-emerald-100 text-emerald-900"}`}
              >
                {count ? `${count} ملاحظة` : "دون ملاحظات"}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.75fr)]">
        <div className="rounded-xl border border-[#b9a98f] bg-white p-4">
          <h3 className="text-lg font-bold">قياسات {selected.name}</h3>
          <p className="mt-1 text-sm">
            طول المقطع: {selected.length} متر. الحدود أدناه تعليمية لهذا المثال فقط.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              عرض المرور بالسنتيمتر
              <input
                type="number"
                min="50"
                max="400"
                value={selected.width}
                onChange={(event) => update({ width: Number(event.target.value) })}
                className="mt-2 min-h-11 w-full rounded-lg border border-[#b9a98f] px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76562f]"
              />
            </label>
            <label className="text-sm font-semibold">
              الميل بالنسبة المئوية
              <input
                type="number"
                min="0"
                max="30"
                step="0.5"
                value={selected.slope}
                onChange={(event) => update({ slope: Number(event.target.value) })}
                className="mt-2 min-h-11 w-full rounded-lg border border-[#b9a98f] px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76562f]"
              />
            </label>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <label className="flex min-h-14 items-center gap-3 rounded-lg border border-[#b9a98f] p-3 text-sm">
              <input
                type="checkbox"
                checked={selected.firm}
                onChange={(event) => update({ firm: event.target.checked })}
              />{" "}
              سطح ثابت ومستقر
            </label>
            <label className="flex min-h-14 items-center gap-3 rounded-lg border border-[#b9a98f] p-3 text-sm">
              <input
                type="checkbox"
                checked={selected.rest}
                onChange={(event) => update({ rest: event.target.checked })}
              />{" "}
              نقطة راحة متاحة
            </label>
          </div>
          <button
            type="button"
            onClick={() => {
              setReviewed((current) =>
                current.includes(selectedId) ? current : [...current, selectedId],
              );
              setNotice(
                `سُجلت مراجعة محلية للمقطع ${selected.name} مع ${findings.length} ملاحظات.`,
              );
            }}
            className="mt-5 min-h-11 rounded-lg bg-[#4c3e29] px-5 font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76562f] focus-visible:ring-offset-2"
          >
            تسجيل مراجعة المقطع
          </button>
        </div>

        <aside className="rounded-xl bg-[#e7d8be] p-4">
          <h3 className="font-bold">نتيجة المقطع المحدد</h3>
          {findings.length ? (
            <ul className="mt-3 space-y-2">
              {findings.map((finding) => (
                <li
                  key={finding}
                  className="rounded-lg border-r-4 border-orange-700 bg-white p-3 text-sm"
                >
                  {finding}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 rounded-lg bg-white p-3 text-sm">
              لا توجد ملاحظات وفق حدود هذا المثال.
            </p>
          )}
          <div className="mt-5 border-t border-[#b9a98f] pt-3 text-sm">
            <strong>مقاطع تمت مراجعتها محليًا:</strong> {reviewed.length} من {segments.length}
          </div>
          <p className="mt-3 text-xs leading-relaxed">
            هذه أداة تخطيط توضيحية، وليست شهادة امتثال أو بديلًا عن تدقيق إتاحة متخصص.
          </p>
        </aside>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-semibold">
        {notice}
      </output>
    </section>
  );
}
