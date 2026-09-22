import { useState } from "react";

const sections = ["المقطع الأول", "اللازمة", "الجسر"] as const;
const takes = ["تسجيل 1", "تسجيل 2", "تسجيل 3"] as const;

export function RecordingTakeComp() {
  const [choices, setChoices] = useState([0, 1, 2]);
  const [notice, setNotice] = useState("اختر التسجيل الأفضل لكل جزء على حدة.");
  return (
    <section
      data-fabrik-preview="verified:audio-production-operations:recording-take-comp"
      dir="rtl"
      aria-label="تركيب أفضل التسجيلات"
      className="w-full rounded-2xl border border-purple-300 bg-[#faf7ff] p-4 text-purple-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4">
        <p className="font-mono text-xs text-purple-600">TAKE COMP / 03 SEGMENTS</p>
        <h2 className="text-xl font-bold">اختيار أفضل أداء لكل مقطع</h2>
      </header>
      <div className="overflow-x-auto">
        <div className="min-w-[480px]">
          <div className="grid grid-cols-[6rem_repeat(3,1fr)] gap-1 text-center text-xs">
            <span />
            <span>المقطع الأول</span>
            <span>اللازمة</span>
            <span>الجسر</span>
          </div>
          {takes.map((take, takeIndex) => (
            <div key={take} className="mt-1 grid grid-cols-[6rem_repeat(3,1fr)] gap-1">
              <strong className="flex items-center text-xs">{take}</strong>
              {sections.map((section, sectionIndex) => (
                <button
                  key={section}
                  type="button"
                  aria-label={`${take} لـ${section}`}
                  aria-pressed={choices[sectionIndex] === takeIndex}
                  onClick={() => {
                    setChoices((current) =>
                      current.map((old, index) => (index === sectionIndex ? takeIndex : old)),
                    );
                    setNotice(`اختير ${take} لجزء ${section}.`);
                  }}
                  className={`min-h-16 rounded-lg border px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-700 ${choices[sectionIndex] === takeIndex ? "border-purple-700 bg-purple-600 text-white" : "border-purple-200 bg-white"}`}
                >
                  <span
                    aria-hidden="true"
                    className="block truncate font-mono text-xs tracking-tighter"
                  >
                    ▂▄▆▃▅▇▂▅▄
                  </span>
                  <span className="text-[10px]">
                    {choices[sectionIndex] === takeIndex ? "مختار" : "اختيار"}
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-purple-950 p-3 text-white">
        <h3 className="mb-2 text-xs">خريطة التركيب الحالية</h3>
        <ol className="flex flex-wrap gap-2">
          {sections.map((section, index) => (
            <li key={section} className="rounded-md bg-purple-700 px-3 py-2 text-xs">
              {section}: {takes[choices[index] ?? 0]}
            </li>
          ))}
        </ol>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm">
        {notice}
      </output>
    </section>
  );
}
