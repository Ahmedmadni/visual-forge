import { useState } from "react";

type State = "بانتظار الرد" | "موافق" | "مرفوض";

export function SyncLicenseClearance() {
  const [composition, setComposition] = useState<State>("بانتظار الرد");
  const [master, setMaster] = useState<State>("بانتظار الرد");
  const [cleared, setCleared] = useState(false);
  const [notice, setNotice] = useState(
    "حقوق التأليف والتسجيل مساران مستقلان؛ هذه متابعة محلية فقط.",
  );
  const ready = composition === "موافق" && master === "موافق";
  const lanes = [
    { name: "حق التأليف", state: composition, change: setComposition, detail: "اللحن والكلمات" },
    { name: "حق التسجيل", state: master, change: setMaster, detail: "الماستر المستخدم" },
  ] as const;
  return (
    <section
      data-fabrik-preview="verified:audio-production-operations:sync-license-clearance"
      dir="rtl"
      aria-label="متابعة ترخيص مزامنة صوتية"
      className="w-full rounded-2xl border border-yellow-400 bg-[#181911] p-4 text-yellow-50 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="mb-5 flex flex-wrap justify-between gap-2 border-b border-yellow-700 pb-3">
        <div>
          <p className="text-xs text-yellow-300">استخدام في عمل مرئي / طلب مثال</p>
          <h2 className="text-xl font-bold">متابعة موافقات المزامنة</h2>
        </div>
        <strong
          className={`self-center rounded-full px-3 py-1 text-xs ${ready ? "bg-emerald-700" : "bg-yellow-800"}`}
        >
          {ready ? "المساران موافقان" : "موافقات ناقصة"}
        </strong>
      </header>
      <div className="grid gap-3 md:grid-cols-2">
        {lanes.map((lane) => (
          <fieldset
            key={lane.name}
            className="rounded-xl border border-yellow-700 bg-yellow-950/40 p-4"
          >
            <legend className="px-2 font-semibold">{lane.name}</legend>
            <p className="mb-3 text-xs text-yellow-200">{lane.detail}</p>
            <div className="space-y-2">
              {(["بانتظار الرد", "موافق", "مرفوض"] as State[]).map((value) => (
                <label
                  key={value}
                  className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm focus-within:ring-2 focus-within:ring-yellow-300 ${lane.state === value ? "border-yellow-300 bg-yellow-700" : "border-yellow-900"}`}
                >
                  <input
                    type="radio"
                    name={lane.name}
                    checked={lane.state === value}
                    onChange={() => {
                      lane.change(value);
                      setCleared(false);
                      setNotice(`حالة ${lane.name}: ${value}.`);
                    }}
                  />
                  {value}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-yellow-200">
          تأكيد الواجهة لا يُنشئ ترخيصًا قانونيًا ولا يتصل بأصحاب الحقوق.
        </p>
        <button
          type="button"
          disabled={!ready}
          onClick={() => {
            setCleared(true);
            setNotice("اكتملت الموافقتان في السجل المحلي؛ راجع المستندات قبل أي استخدام فعلي.");
          }}
          className="min-h-11 rounded-lg bg-yellow-300 px-4 text-sm font-bold text-black disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
        >
          تسجيل اكتمال المراجعة
        </button>
      </div>
      <output aria-live="polite" className="mt-3 block text-sm">
        {cleared ? "مراجع محليًا · " : ""}
        {notice}
      </output>
    </section>
  );
}
