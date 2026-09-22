import { useState } from "react";

const windows = [
  { id: "W1", time: "23:18", altitude: 28, motion: "1.8″/د", uncertainty: 9 },
  { id: "W2", time: "00:42", altitude: 47, motion: "1.5″/د", uncertainty: 6 },
  { id: "W3", time: "02:06", altitude: 61, motion: "1.2″/د", uncertainty: 4 },
];

export function AsteroidEphemerisFollowup() {
  const [selected, setSelected] = useState("W2");
  const [exposure, setExposure] = useState(45);
  const [saved, setSaved] = useState(false);
  const current = windows.find((item) => item.id === selected)!;

  return (
    <section
      data-fabrik-preview="verified:astronomy-observatory-operations:asteroid-ephemeris-followup"
      dir="rtl"
      aria-label="متابعة جدول كويكب"
      className="w-full rounded-2xl bg-[#edf0f4] p-4 text-slate-900 motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="border-b-2 border-slate-900 pb-4">
        <p className="text-xs font-black tracking-[0.15em] text-rose-700">
          NEO 2026 QX / جدول تدريبي
        </p>
        <h2 className="mt-1 text-2xl font-black">نافذة متابعة المدار</h2>
        <p className="mt-1 text-sm">
          قارن الارتفاع والحركة وعدم اليقين قبل تثبيت نافذة تصوير محلية.
        </p>
      </header>
      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="overflow-x-auto rounded-xl border border-slate-300 bg-white">
          <table className="w-full min-w-[36rem] text-right text-sm">
            <caption className="p-4 text-right font-bold">مواضع متوقعة لليلة الحالية</caption>
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-3" scope="col">
                  اختيار
                </th>
                <th className="p-3" scope="col">
                  الوقت
                </th>
                <th className="p-3" scope="col">
                  الارتفاع
                </th>
                <th className="p-3" scope="col">
                  الحركة
                </th>
                <th className="p-3" scope="col">
                  عدم اليقين
                </th>
              </tr>
            </thead>
            <tbody>
              {windows.map((item) => (
                <tr
                  key={item.id}
                  className={selected === item.id ? "bg-rose-50" : "border-t border-slate-200"}
                >
                  <td className="p-3">
                    <input
                      type="radio"
                      name="ephemeris-window"
                      aria-label={`اختيار نافذة ${item.time}`}
                      checked={selected === item.id}
                      onChange={() => {
                        setSelected(item.id);
                        setSaved(false);
                      }}
                      className="size-5 accent-rose-700"
                    />
                  </td>
                  <th className="p-3" scope="row">
                    {item.time}
                  </th>
                  <td className="p-3">{item.altitude}°</td>
                  <td className="p-3">{item.motion}</td>
                  <td className="p-3">±{item.uncertainty}″</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <aside className="rounded-xl bg-slate-900 p-5 text-white">
          <p className="text-xs text-rose-300">النافذة {current.id}</p>
          <h3 className="mt-1 text-xl font-black">تصوير عند {current.time}</h3>
          <label className="mt-5 block text-sm font-bold">
            مدة التعريض: {exposure} ثانية
            <input
              type="range"
              min="15"
              max="90"
              step="15"
              value={exposure}
              onChange={(event) => {
                setExposure(Number(event.target.value));
                setSaved(false);
              }}
              className="mt-2 h-11 w-full accent-rose-400"
            />
          </label>
          <p className="mt-3 text-sm text-slate-300">معدل التتبع المقترح: {current.motion}</p>
          <button
            type="button"
            onClick={() => setSaved(true)}
            className="mt-5 min-h-11 w-full rounded-lg bg-rose-400 px-4 font-black text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            تثبيت نافذة المتابعة
          </button>
          <output aria-live="polite" className="mt-3 block min-h-10 text-sm text-rose-200">
            {saved
              ? `حُفظت ${current.time} بتعريض ${exposure} ثانية محليًا.`
              : "لم تُحفظ نافذة بعد."}
          </output>
        </aside>
      </div>
    </section>
  );
}
