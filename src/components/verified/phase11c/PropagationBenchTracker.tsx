import { useState } from "react";

type Tray = {
  id: string;
  species: string;
  cuttings: number;
  medium: string;
  moisture: "جاف" | "متوازن" | "مشبع";
  stage: "قصاصات" | "تجذير" | "جاهزة للنقل";
};

const initialTrays: Tray[] = [
  {
    id: "A1",
    species: "ريحان بري",
    cuttings: 12,
    medium: "بيرلايت",
    moisture: "متوازن",
    stage: "تجذير",
  },
  { id: "A2", species: "دفلى", cuttings: 8, medium: "رمل مغسول", moisture: "جاف", stage: "قصاصات" },
  {
    id: "B1",
    species: "ياسمين",
    cuttings: 10,
    medium: "بيرلايت",
    moisture: "مشبع",
    stage: "تجذير",
  },
  {
    id: "B2",
    species: "روزماري",
    cuttings: 6,
    medium: "ألياف جوز الهند",
    moisture: "متوازن",
    stage: "جاهزة للنقل",
  },
];
const stages: Tray["stage"][] = ["قصاصات", "تجذير", "جاهزة للنقل"];
const moistureStates: Tray["moisture"][] = ["جاف", "متوازن", "مشبع"];

export function PropagationBenchTracker() {
  const [trays, setTrays] = useState(initialTrays);
  const [selectedId, setSelectedId] = useState("A1");
  const [inspection, setInspection] = useState<string[]>([]);
  const [notice, setNotice] = useState(
    "اختر صينية وافحص الرطوبة ومرحلة التجذير في هذا المثال المحلي.",
  );
  const selected = trays.find((tray) => tray.id === selectedId)!;
  const update = (changes: Partial<Tray>) =>
    setTrays((current) =>
      current.map((tray) => (tray.id === selectedId ? { ...tray, ...changes } : tray)),
    );

  function logInspection() {
    const summary = `${selected.id} · ${selected.species} · ${selected.moisture} · ${selected.stage}`;
    setInspection((current) => [summary, ...current].slice(0, 4));
    setNotice(`سُجل فحص محلي للصينية ${selected.id}.`);
  }

  return (
    <section
      data-fabrik-preview="verified:botanical-garden-operations:propagation-bench-tracker"
      dir="rtl"
      aria-label="متابعة منضدة الإكثار"
      className="w-full rounded-2xl bg-[#e8eee8] p-4 text-[#183e35] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-teal-800">
            المشتل / متابعة محلية
          </p>
          <h2 className="mt-2 text-2xl font-black">منضدة الإكثار</h2>
          <p className="mt-1 text-sm">الصواني حسب موقعها الفعلي، مع رطوبة الوسط ومرحلة النمو.</p>
        </div>
        <p className="rounded-full bg-white px-4 py-2 text-sm font-bold">
          {trays.reduce((total, tray) => total + tray.cuttings, 0)} قصاصة في المثال
        </p>
      </header>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div
          className="rounded-2xl border-2 border-teal-900 bg-[#c5d8cf] p-4"
          aria-label="خريطة صواني المنضدة"
        >
          <div className="mb-3 flex items-center justify-between text-xs font-bold">
            <span>صف A / قرب المرذاذ</span>
            <span>صف B / قرب التهوية</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {trays.map((tray) => (
              <button
                key={tray.id}
                type="button"
                onClick={() => {
                  setSelectedId(tray.id);
                  setNotice(`الصينية ${tray.id} محددة للفحص.`);
                }}
                aria-pressed={selectedId === tray.id}
                className={`min-h-32 rounded-xl border-2 p-3 text-right shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-800 ${selectedId === tray.id ? "border-teal-950 bg-white" : "border-teal-700/40 bg-[#f6faf3]"}`}
              >
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-teal-900 text-xs font-bold text-white">
                  {tray.id}
                </span>
                <strong className="mt-2 block text-sm">{tray.species}</strong>
                <span className="mt-1 block text-xs">
                  {tray.cuttings} قصاصات · {tray.medium}
                </span>
                <span className="mt-2 block text-xs font-semibold text-teal-800">
                  {tray.stage} / {tray.moisture}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 border-t border-teal-900/30 pt-3 text-xs">
            <span className="size-3 rounded-full bg-teal-900" aria-hidden="true" /> اضغط على صينية
            لفتح سجلها؛ لا يوجد اتصال بمعدات رش حقيقية.
          </div>
        </div>

        <aside
          className="rounded-2xl bg-white p-4 shadow-sm"
          aria-label={`فحص الصينية ${selected.id}`}
        >
          <div className="border-b border-teal-100 pb-3">
            <span className="text-xs font-bold text-teal-700">بطاقة الصينية {selected.id}</span>
            <h3 className="mt-1 text-xl font-bold">{selected.species}</h3>
            <p className="text-sm">
              {selected.cuttings} قصاصات في {selected.medium}
            </p>
          </div>
          <fieldset className="mt-4">
            <legend className="font-semibold">رطوبة الوسط</legend>
            <div className="mt-2 grid grid-cols-3 gap-1">
              {moistureStates.map((state) => (
                <label
                  key={state}
                  className={`flex min-h-11 cursor-pointer items-center justify-center rounded-lg border text-xs focus-within:ring-2 focus-within:ring-teal-700 ${selected.moisture === state ? "border-teal-900 bg-teal-900 text-white" : "border-teal-200"}`}
                >
                  <input
                    type="radio"
                    name={`moisture-${selected.id}`}
                    checked={selected.moisture === state}
                    onChange={() => {
                      update({ moisture: state });
                      setNotice(`رطوبة ${selected.id}: ${state}.`);
                    }}
                    className="sr-only"
                  />
                  {state}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-4">
            <legend className="font-semibold">مرحلة القصاصات</legend>
            <div className="mt-2 grid gap-2">
              {stages.map((state, index) => (
                <label
                  key={state}
                  className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 text-sm focus-within:ring-2 focus-within:ring-teal-700 ${selected.stage === state ? "border-teal-900 bg-teal-50" : "border-teal-200"}`}
                >
                  <input
                    type="radio"
                    name={`stage-${selected.id}`}
                    checked={selected.stage === state}
                    onChange={() => {
                      update({ stage: state });
                      setNotice(`مرحلة ${selected.id}: ${state}.`);
                    }}
                  />
                  <span className="grid size-6 place-items-center rounded-full bg-teal-800 text-xs text-white">
                    {index + 1}
                  </span>
                  {state}
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            onClick={logInspection}
            className="mt-4 min-h-11 w-full rounded-lg bg-teal-900 px-4 font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-900 focus-visible:ring-offset-2"
          >
            تسجيل الفحص محليًا
          </button>
        </aside>
      </div>

      <div className="mt-5 rounded-xl border border-teal-200 bg-white p-4">
        <h3 className="font-bold">آخر الفحوص المحلية</h3>
        {inspection.length ? (
          <ol className="mt-2 grid gap-2 sm:grid-cols-2">
            {inspection.map((item, index) => (
              <li key={`${item}-${index}`} className="rounded-lg bg-teal-50 p-2 text-sm">
                {item}
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-2 text-sm">لا يوجد فحص مسجل بعد.</p>
        )}
      </div>
      <output aria-live="polite" className="mt-3 block text-sm font-semibold">
        {notice}
      </output>
    </section>
  );
}
