import { useState, type FormEvent } from "react";

type Specimen = { taxon: string; collector: string; site: string; date: string; accession: string };
const initial: Specimen = {
  taxon: "Acacia tortilis",
  collector: "فريق الحديقة",
  site: "القطاع الشرقي",
  date: "2026-03-14",
  accession: "BG-H-014",
};

export function HerbariumSheetComposer() {
  const [draft, setDraft] = useState(initial);
  const [mounted, setMounted] = useState(initial);
  const [message, setMessage] = useState(
    "تظهر البطاقة الأولية على الورقة. عدّل الحقول ثم اعتمدها محليًا.",
  );
  const [showAnnotations, setShowAnnotations] = useState(true);

  function mount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMounted({
      ...draft,
      taxon: draft.taxon.trim(),
      collector: draft.collector.trim(),
      site: draft.site.trim(),
      accession: draft.accession.trim(),
    });
    setMessage(`اعتمدت بطاقة العينة ${draft.accession.trim()} على الورقة المحلية.`);
  }

  return (
    <section
      data-fabrik-preview="verified:botanical-garden-operations:herbarium-sheet-composer"
      dir="rtl"
      aria-label="تكوين ورقة عشبية"
      className="w-full rounded-2xl bg-[#302f28] p-4 text-[#f6f0df] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-white/30 pb-4">
        <div>
          <p className="text-xs tracking-[0.2em] text-amber-200">أرشيف النبات / مثال محلي</p>
          <h2 className="mt-2 text-2xl font-bold">تكوين ورقة العينة العشبية</h2>
        </div>
        <p className="text-sm text-stone-300">ورقة، عينة، بطاقة توثيق</p>
      </header>
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(17rem,0.7fr)_minmax(0,1.3fr)]">
        <form onSubmit={mount} className="rounded-xl border border-white/20 bg-white/10 p-4">
          <h3 className="text-lg font-bold">بيانات بطاقة العينة</h3>
          <p className="mt-1 text-xs text-stone-300">
            الاعتماد يغيّر البطاقة في المعاينة فقط؛ لا يرسل بيانات إلى خادم.
          </p>
          <div className="mt-4 grid gap-3">
            <label className="text-sm">
              الاسم العلمي
              <input
                required
                value={draft.taxon}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, taxon: event.target.value }))
                }
                className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              />
            </label>
            <label className="text-sm">
              جامع العينة
              <input
                required
                value={draft.collector}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, collector: event.target.value }))
                }
                className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              />
            </label>
            <label className="text-sm">
              موقع الجمع
              <input
                required
                value={draft.site}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, site: event.target.value }))
                }
                className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm">
                تاريخ الجمع
                <input
                  required
                  type="date"
                  value={draft.date}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, date: event.target.value }))
                  }
                  className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                />
              </label>
              <label className="text-sm">
                رقم العينة
                <input
                  required
                  value={draft.accession}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, accession: event.target.value }))
                  }
                  className="mt-1 min-h-11 w-full rounded-lg bg-white px-3 text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                />
              </label>
            </div>
          </div>
          <label className="mt-4 flex min-h-11 items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showAnnotations}
              onChange={(event) => setShowAnnotations(event.target.checked)}
            />{" "}
            إظهار نقاط التثبيت على الورقة
          </label>
          <button
            type="submit"
            className="mt-3 min-h-11 w-full rounded-lg bg-amber-300 px-4 font-bold text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            اعتماد البطاقة محليًا
          </button>
        </form>

        <div
          className="relative min-h-[28rem] overflow-hidden rounded-sm border-[10px] border-[#e9e1c9] bg-[#fffdf3] p-4 text-[#32382c] shadow-xl sm:p-6"
          aria-label="معاينة ورقة العينة"
        >
          <div className="flex justify-between border-b border-stone-400 pb-2 text-[10px] font-bold tracking-[0.15em]">
            <span>BOTANICAL GARDEN HERBARIUM</span>
            <span>{mounted.accession}</span>
          </div>
          <svg
            viewBox="0 0 220 260"
            role="img"
            aria-label="رسم توضيحي أصلي لغصن عينة نباتية"
            className="mx-auto mt-4 h-52 w-full max-w-xs text-[#697654] sm:h-64"
          >
            <path
              d="M106 250 C116 195 116 110 102 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              d="M111 198 C62 176 47 154 40 121 M110 172 C152 147 170 118 174 82 M108 122 C68 103 58 74 55 45 M105 83 C144 67 159 39 165 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
            <ellipse
              cx="37"
              cy="119"
              rx="15"
              ry="37"
              transform="rotate(-38 37 119)"
              fill="currentColor"
              opacity=".72"
            />
            <ellipse
              cx="171"
              cy="80"
              rx="15"
              ry="37"
              transform="rotate(37 171 80)"
              fill="currentColor"
              opacity=".68"
            />
            <ellipse
              cx="51"
              cy="44"
              rx="13"
              ry="32"
              transform="rotate(-36 51 44)"
              fill="currentColor"
              opacity=".78"
            />
            <ellipse
              cx="166"
              cy="20"
              rx="12"
              ry="30"
              transform="rotate(45 166 20)"
              fill="currentColor"
              opacity=".65"
            />
            {showAnnotations && (
              <g fill="#b17344">
                <circle cx="102" cy="27" r="6" />
                <circle cx="111" cy="191" r="6" />
                <circle cx="47" cy="126" r="6" />
              </g>
            )}
          </svg>
          <div className="mt-3 border border-stone-500 p-3 text-xs sm:p-4">
            <p className="text-[10px] tracking-widest">SPECIMEN LABEL / بطاقة العينة</p>
            <h3 className="mt-2 font-serif text-lg font-bold italic" dir="ltr">
              {mounted.taxon}
            </h3>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
              <div>
                <dt className="font-bold">الجامع</dt>
                <dd>{mounted.collector}</dd>
              </div>
              <div>
                <dt className="font-bold">الموقع</dt>
                <dd>{mounted.site}</dd>
              </div>
              <div>
                <dt className="font-bold">التاريخ</dt>
                <dd>{mounted.date}</dd>
              </div>
              <div>
                <dt className="font-bold">رقم الحفظ</dt>
                <dd>{mounted.accession}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm text-amber-200">
        {message}
      </output>
    </section>
  );
}
