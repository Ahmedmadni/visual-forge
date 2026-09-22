import { useMemo, useState } from "react";

const limits = { wind: 45, humidity: 85, cloud: 75 };

export function WeatherClosureProtocol() {
  const [wind, setWind] = useState(28);
  const [humidity, setHumidity] = useState(62);
  const [cloud, setCloud] = useState(35);
  const [latched, setLatched] = useState(false);
  const breaches = useMemo(
    () =>
      [
        wind >= limits.wind && "الرياح",
        humidity >= limits.humidity && "الرطوبة",
        cloud >= limits.cloud && "السحب",
      ].filter(Boolean) as string[],
    [wind, humidity, cloud],
  );
  const unsafe = breaches.length > 0;

  return (
    <section
      data-fabrik-preview="verified:astronomy-observatory-operations:weather-closure-protocol"
      dir="rtl"
      aria-label="بروتوكول إغلاق القبة بسبب الطقس"
      className={`w-full rounded-3xl p-4 motion-reduce:[&_*]:transition-none sm:p-6 ${unsafe ? "bg-red-950 text-white" : "bg-emerald-950 text-white"}`}
    >
      <header className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="text-xs font-bold text-white/70">سلامة القبة / محاكاة حساسات محلية</p>
          <h2 className="mt-1 text-2xl font-black">قرار إغلاق الطقس</h2>
          <p className="mt-1 text-sm text-white/80">
            حرّك قراءات التدريب لرؤية سلسلة القرار؛ لا تتحكم هذه الواجهة بقبة حقيقية.
          </p>
        </div>
        <div
          className={`rounded-2xl border-4 px-6 py-4 text-center ${unsafe ? "border-red-300 bg-red-800" : "border-emerald-300 bg-emerald-800"}`}
        >
          <span className="block text-xs">حالة السلامة</span>
          <strong className="text-3xl">{unsafe ? "إغلاق" : "مفتوح"}</strong>
        </div>
      </header>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {[
          {
            id: "wind",
            label: "سرعة الرياح",
            value: wind,
            set: setWind,
            max: 70,
            unit: "كم/س",
            limit: limits.wind,
          },
          {
            id: "humidity",
            label: "الرطوبة",
            value: humidity,
            set: setHumidity,
            max: 100,
            unit: "%",
            limit: limits.humidity,
          },
          {
            id: "cloud",
            label: "غطاء السحب",
            value: cloud,
            set: setCloud,
            max: 100,
            unit: "%",
            limit: limits.cloud,
          },
        ].map((sensor) => (
          <label key={sensor.id} className="rounded-2xl bg-white p-4 font-bold text-slate-950">
            <span className="flex justify-between">
              <span>{sensor.label}</span>
              <strong className="text-xl">
                {sensor.value}
                {sensor.unit}
              </strong>
            </span>
            <input
              type="range"
              min="0"
              max={sensor.max}
              value={sensor.value}
              onChange={(event) => {
                sensor.set(Number(event.target.value));
                setLatched(false);
              }}
              className="mt-3 h-11 w-full accent-red-600"
            />
            <small className="block text-slate-500">
              حد الإغلاق: {sensor.limit}
              {sensor.unit}
            </small>
          </label>
        ))}
      </div>
      <div className="mt-5 grid gap-4 rounded-2xl bg-black/20 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <h3 className="font-black">سلسلة الإجراء</h3>
          <p className="mt-1 text-sm text-white/80">
            {unsafe
              ? `تجاوز: ${breaches.join("، ")} → إيقاف التتبع → إغلاق الشق → تثبيت القرار.`
              : "القراءات ضمن الحدود؛ لا يلزم إجراء."}
          </p>
        </div>
        <button
          type="button"
          disabled={!unsafe}
          onClick={() => setLatched(true)}
          className="min-h-12 rounded-xl bg-white px-5 font-black text-slate-950 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          تثبيت الإغلاق المحلي
        </button>
      </div>
      <output aria-live="assertive" className="mt-3 block min-h-6 text-sm font-bold">
        {latched
          ? "ثُبّت بروتوكول الإغلاق في سجل التدريب المحلي."
          : unsafe
            ? "بانتظار تثبيت المشغّل."
            : "الحالة مستقرة."}
      </output>
    </section>
  );
}
