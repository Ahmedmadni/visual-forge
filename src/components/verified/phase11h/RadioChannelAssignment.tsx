import { useState } from "react";

type Channel = { id: string; label: string; purpose: string; callSigns: string[] };
const seed: Channel[] = [
  { id: "ch1", label: "CH 1", purpose: "إدارة العرض", callSigns: ["SHOW", "STAGE"] },
  { id: "ch2", label: "CH 2", purpose: "الموقع والدخول", callSigns: ["VENUE", "DOCK"] },
  { id: "ch3", label: "CH 3", purpose: "السلامة", callSigns: ["SAFE"] },
];

export function RadioChannelAssignment() {
  const [channels, setChannels] = useState(seed);
  const [selected, setSelected] = useState("ch1");
  const [callSign, setCallSign] = useState("LIGHTS");
  const [message, setMessage] = useState("خطة موجزة محلية؛ لا تتم برمجة أجهزة الراديو.");
  const assign = () => {
    const duplicate = channels.some((channel) =>
      channel.callSigns.includes(callSign.trim().toUpperCase()),
    );
    if (!callSign.trim() || duplicate) {
      setMessage(
        duplicate ? `نداء ${callSign.toUpperCase()} مستخدم بالفعل.` : "أدخل نداءً واضحًا.",
      );
      return;
    }
    setChannels((current) =>
      current.map((channel) =>
        channel.id === selected
          ? { ...channel, callSigns: [...channel.callSigns, callSign.trim().toUpperCase()] }
          : channel,
      ),
    );
    setMessage(
      `أضيف ${callSign.trim().toUpperCase()} إلى ${channels.find((channel) => channel.id === selected)!.label} في المسودة.`,
    );
    setCallSign("");
  };
  return (
    <section
      data-fabrik-preview="verified:live-event-production-operations:radio-channel-assignment"
      dir="rtl"
      aria-label="توزيع قنوات الراديو"
      className="w-full rounded-[2rem] bg-sky-100 p-4 text-sky-950 ring-2 ring-sky-900 motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-black tracking-widest text-sky-700">COMMS PLAN / LOCAL</p>
          <h2 className="text-2xl font-black">قنوات فريق الفعالية</h2>
        </div>
        <span className="rounded-full bg-sky-950 px-4 py-2 text-sm font-bold text-white">
          3 قنوات · قناة طوارئ مستقلة
        </span>
      </header>
      <div className="grid gap-3 lg:grid-cols-3">
        {channels.map((channel) => (
          <button
            key={channel.id}
            type="button"
            aria-pressed={selected === channel.id}
            onClick={() => setSelected(channel.id)}
            className={`min-h-24 rounded-2xl border-2 p-3 text-right focus-visible:ring-4 focus-visible:ring-orange-400 ${selected === channel.id ? "border-sky-950 bg-white" : "border-sky-300 bg-sky-50"}`}
          >
            <span className="font-mono text-lg font-black">{channel.label}</span>
            <span className="block text-sm text-sky-700">{channel.purpose}</span>
            <span className="mt-2 block text-xs">{channel.callSigns.join(" · ")}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 rounded-2xl bg-white p-3 sm:grid-cols-[1fr_auto]">
        <label className="text-sm">
          نداء جديد
          <input
            value={callSign}
            onChange={(event) => setCallSign(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-xl border-2 border-sky-900 px-3 uppercase focus-visible:ring-4 focus-visible:ring-orange-400"
          />
        </label>
        <button
          type="button"
          onClick={assign}
          className="min-h-11 self-end rounded-xl bg-orange-500 px-5 font-black text-white focus-visible:ring-4 focus-visible:ring-sky-700"
        >
          إسناد للقناة
        </button>
      </div>
      <output
        aria-live="polite"
        className="mt-3 block rounded-xl border border-sky-300 bg-sky-50 p-3 text-sm"
      >
        {message}
      </output>
    </section>
  );
}
