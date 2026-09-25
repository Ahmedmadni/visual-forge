import { useState } from "react";

export function BookPaginationProof() {
  const [page, setPage] = useState(128);
  return (
    <section
      data-fabrik-preview="verified:publishing-print-production:book-pagination-proof"
      dir="rtl"
      aria-label="بروفة ترقيم الكتاب"
      className="rounded-3xl bg-stone-900 p-5 text-stone-50 motion-reduce:transition-none"
    >
      <header>
        <p className="font-mono text-xs text-amber-300">PROOF · 6×9 · ARABIC RECTO</p>
        <h2 className="text-3xl font-black">افتح الانتشار، لا الصفحة وحدها</h2>
      </header>
      <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-stone-700 p-1">
        <article className="min-h-52 rounded-l bg-stone-50 p-5 text-stone-900">
          <span className="text-xs">{page}</span>
          <h3 className="mt-8 font-serif text-xl">عنوان فرعي يبدأ على اليسار</h3>
          <p className="mt-3 text-sm">سطر أرملة ظاهر للمراجعة قبل الإقفال.</p>
        </article>
        <article className="min-h-52 rounded-r bg-stone-50 p-5 text-stone-900">
          <span className="float-left text-xs">{page + 1}</span>
          <h3 className="mt-8 font-serif text-xl">بداية فصل على اليمين</h3>
          <p className="mt-3 text-sm">الهامش الداخلي أوسع من الخارجي.</p>
        </article>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setPage((value) => Math.max(2, value - 2))}
          className="min-h-11 rounded-xl border border-stone-500 px-5 focus-visible:ring-4 focus-visible:ring-amber-300"
        >
          الانتشار السابق
        </button>
        <output aria-live="polite">
          صفحتا {page}–{page + 1}
        </output>
        <button
          type="button"
          onClick={() => setPage((value) => value + 2)}
          className="min-h-11 rounded-xl bg-amber-300 px-5 font-bold text-stone-950 focus-visible:ring-4 focus-visible:ring-amber-100"
        >
          الانتشار التالي
        </button>
      </div>
    </section>
  );
}
