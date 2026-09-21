import { useState } from "react";

const inventory: Record<string, string> = {
  "1001": "مدخل إلى الفلك",
  "1002": "حكايات المدينة",
  "1003": "دليل النباتات",
};

export function CirculationCheckoutDesk() {
  const [barcode, setBarcode] = useState("");
  const [loans, setLoans] = useState<string[]>([]);
  const [notice, setNotice] = useState("امسح أو أدخل رمزًا تجريبيًا: 1001، 1002، 1003.");
  const due = new Date(Date.now() + 14 * 86_400_000).toLocaleDateString("ar-SA");
  function checkout(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = barcode.trim();
    if (!inventory[code]) {
      setNotice("الرمز غير موجود في العينة المحلية.");
      return;
    }
    if (loans.includes(code)) {
      setNotice("هذه المادة مُعارة بالفعل؛ لا يمكن تكرار الإعارة.");
      return;
    }
    setLoans((current) => [...current, code]);
    setBarcode("");
    setNotice(`أُعيرت «${inventory[code]}» محليًا؛ موعد الإرجاع ${due}.`);
  }
  return (
    <section
      data-fabrik-preview="verified:public-library-operations:circulation-checkout-desk"
      dir="rtl"
      aria-label="مكتب الإعارة"
      className="w-full overflow-hidden rounded-2xl border border-indigo-300 bg-white text-indigo-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
    >
      <header className="bg-indigo-950 p-5 text-white">
        <span className="text-xs tracking-widest">خدمة المستفيدين</span>
        <h2 className="text-xl font-bold">مكتب الإعارة والإرجاع</h2>
      </header>
      <div className="grid md:grid-cols-[15rem_1fr]">
        <form
          onSubmit={checkout}
          className="space-y-3 border-b border-indigo-200 bg-indigo-50 p-5 md:border-b-0 md:border-l"
        >
          <label className="block text-sm font-semibold">
            رمز المادة
            <input
              inputMode="numeric"
              required
              value={barcode}
              onChange={(event) => setBarcode(event.target.value)}
              placeholder="1001"
              className="mt-2 min-h-11 w-full rounded-lg border border-indigo-300 bg-white px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700"
            />
          </label>
          <button className="min-h-11 w-full rounded-lg bg-indigo-700 px-4 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-700">
            تسجيل إعارة
          </button>
          <p className="text-xs text-indigo-700">مدة الإعارة التجريبية: 14 يومًا</p>
        </form>
        <div className="p-5">
          <h3 className="font-bold">بطاقة المستفيد التجريبية</h3>
          <p className="mb-3 text-xs text-indigo-600">إعارات هذه الجلسة فقط</p>
          {loans.length === 0 ? (
            <p className="rounded-lg border border-dashed p-5 text-center text-sm">
              لا توجد مواد مُعارة.
            </p>
          ) : (
            <ul className="space-y-2">
              {loans.map((code) => (
                <li
                  key={code}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-indigo-200 p-3"
                >
                  <span>
                    <strong className="block text-sm">{inventory[code]}</strong>
                    <small>
                      #{code} · إرجاع {due}
                    </small>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setLoans((current) => current.filter((item) => item !== code));
                      setNotice(`أُرجعت «${inventory[code]}» إلى المواد المتاحة.`);
                    }}
                    className="min-h-11 rounded-lg border border-indigo-700 px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700"
                  >
                    إرجاع
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <output aria-live="polite" className="block border-t border-indigo-200 px-5 py-3 text-sm">
        {notice}
      </output>
    </section>
  );
}
