import { useState } from "react";

const initialFunds: Record<string, number> = { المطبوعات: 3000, الصوتيات: 1800, الرقميات: 2200 };
type LedgerRow = { id: number; fund: string; amount: number };

export function AcquisitionsFundAllocation() {
  const [fund, setFund] = useState("المطبوعات");
  const [amount, setAmount] = useState("");
  const [balances, setBalances] = useState(initialFunds);
  const [ledger, setLedger] = useState<LedgerRow[]>([]);
  const [notice, setNotice] = useState("ميزانية مثال محلية؛ أدخل تخصيصًا ضمن الرصيد.");
  function allocate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = Number(amount);
    const available = balances[fund] ?? 0;
    if (!Number.isFinite(value) || value <= 0) {
      setNotice("أدخل مبلغًا موجبًا صحيحًا.");
      return;
    }
    if (value > available) {
      setNotice(`المبلغ يتجاوز رصيد ${fund} المتاح: ${available}.`);
      return;
    }
    setBalances((current) => ({ ...current, [fund]: available - value }));
    setLedger((current) => [{ id: current.length + 1, fund, amount: value }, ...current]);
    setAmount("");
    setNotice(`خُصص ${value} من صندوق ${fund} في سجل هذه الجلسة.`);
  }
  return (
    <section
      data-fabrik-preview="verified:public-library-operations:acquisitions-fund-allocation"
      dir="rtl"
      aria-label="تخصيص ميزانية الاقتناء"
      className="w-full overflow-hidden rounded-2xl border border-blue-300 bg-white text-slate-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="border-b-4 border-blue-800 px-5 py-4">
        <p className="text-xs text-blue-700">إدارة المقتنيات / حسابات تجريبية</p>
        <h2 className="text-xl font-bold">تخصيص ميزانية الاقتناء</h2>
      </header>
      <div className="grid gap-4 p-5 lg:grid-cols-[1fr_1fr]">
        <div>
          <div className="grid gap-2 sm:grid-cols-3">
            {Object.entries(balances).map(([name, balance]) => (
              <button
                key={name}
                type="button"
                aria-pressed={fund === name}
                onClick={() => setFund(name)}
                className={`min-h-20 rounded-lg border-2 p-2 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${fund === name ? "border-blue-800 bg-blue-50" : "border-slate-200"}`}
              >
                <span className="block text-xs">{name}</span>
                <strong className="text-lg">{balance.toLocaleString("ar-SA")}</strong>
              </button>
            ))}
          </div>
          <form onSubmit={allocate} className="mt-4 flex flex-wrap items-end gap-2">
            <label className="grow text-sm">
              المبلغ من {fund}
              <input
                required
                min="0.01"
                step="0.01"
                type="number"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              />
            </label>
            <button className="min-h-11 rounded-lg bg-blue-800 px-5 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-700">
              تخصيص
            </button>
          </form>
        </div>
        <div className="rounded-lg bg-slate-950 p-4 text-white">
          <h3 className="border-b border-slate-600 pb-2 font-bold">سجل التخصيص المحلي</h3>
          {ledger.length ? (
            <ol className="mt-3 space-y-2">
              {ledger.map((row) => (
                <li
                  key={row.id}
                  className="flex justify-between gap-3 border-b border-slate-700 pb-2 text-sm"
                >
                  <span>
                    #{row.id} · {row.fund}
                  </span>
                  <strong>{row.amount.toLocaleString("ar-SA")}</strong>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-6 text-sm text-slate-300">لم تُسجل تخصيصات بعد.</p>
          )}
        </div>
      </div>
      <output aria-live="polite" className="block border-t px-5 py-3 text-sm">
        {notice}
      </output>
    </section>
  );
}
