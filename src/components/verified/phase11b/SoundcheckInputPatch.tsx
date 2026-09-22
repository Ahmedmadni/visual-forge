import { useState } from "react";

const sources = ["ميكروفون الغناء", "غيتار", "لوحة مفاتيح", "ميكروفون محيط"];

export function SoundcheckInputPatch() {
  const [channels, setChannels] = useState(["1", "2", "3", "4"]);
  const [checked, setChecked] = useState<string[]>([]);
  const [notice, setNotice] = useState("الربط التجريبي لا يغيّر إعدادات جهاز الصوت الفعلي.");
  const duplicate = channels.some((channel, index) => channels.indexOf(channel) !== index);
  return (
    <section
      data-fabrik-preview="verified:audio-production-operations:soundcheck-input-patch"
      dir="rtl"
      aria-label="خريطة مداخل فحص الصوت"
      className="w-full rounded-2xl border border-orange-400 bg-orange-50 text-stone-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="grid gap-2 border-b-2 border-orange-600 p-4 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xs font-bold text-orange-800">خشبة المسرح ← وحدة التحكم</p>
          <h2 className="text-xl font-bold">خريطة مداخل فحص الصوت</h2>
        </div>
        <strong className="self-center rounded-lg bg-orange-800 px-3 py-2 text-sm text-white">
          {checked.length} / {sources.length} مفحوصة
        </strong>
      </header>
      <div className="overflow-x-auto p-4">
        <table className="w-full min-w-[460px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-orange-300 text-right">
              <th className="p-2">مصدر المنصة</th>
              <th className="p-2">قناة الكونسول</th>
              <th className="p-2">فحص الإشارة</th>
            </tr>
          </thead>
          <tbody>
            {sources.map((source, index) => (
              <tr key={source} className="border-b border-orange-200">
                <th scope="row" className="p-2 text-right font-semibold">
                  {source}
                </th>
                <td className="p-2">
                  <select
                    aria-label={`قناة ${source}`}
                    value={channels[index]}
                    onChange={(event) => {
                      const next = channels.map((old, position) =>
                        position === index ? event.target.value : old,
                      );
                      setChannels(next);
                      setChecked((current) => current.filter((item) => item !== source));
                      setNotice(`أُعيد تعيين ${source} إلى القناة ${event.target.value}.`);
                    }}
                    className="min-h-11 w-full rounded-lg border border-orange-300 bg-white px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700"
                  >
                    {["1", "2", "3", "4", "5", "6"].map((channel) => (
                      <option key={channel}>{channel}</option>
                    ))}
                  </select>
                </td>
                <td className="p-2">
                  <button
                    type="button"
                    disabled={duplicate}
                    aria-pressed={checked.includes(source)}
                    onClick={() => {
                      setChecked((current) =>
                        current.includes(source)
                          ? current.filter((item) => item !== source)
                          : [...current, source],
                      );
                      setNotice(`تغيّرت حالة فحص ${source} محليًا.`);
                    }}
                    className="min-h-11 w-full rounded-lg border border-orange-700 px-2 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700"
                  >
                    {checked.includes(source) ? "تم الفحص" : "فحص"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mx-4 rounded-lg bg-white p-3 text-sm">
        {duplicate ? (
          <strong className="text-red-700">
            تعارض: قناتان تحملان الرقم نفسه. أصلح التعيين قبل الفحص.
          </strong>
        ) : (
          <span>تعيينات القنوات فريدة وجاهزة للفحص المحلي.</span>
        )}
      </div>
      <output aria-live="polite" className="block p-4 text-sm">
        {notice}
      </output>
    </section>
  );
}
