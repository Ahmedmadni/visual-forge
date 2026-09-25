import { useState } from "react";

const proposals = [
  { source: "workspace", term: "مساحة العمل", gender: "مؤنث", rationale: "متسق مع سياق المنتج" },
  {
    source: "workspace",
    term: "حيّز العمل",
    gender: "مذكر",
    rationale: "أدق تقنيًا لكن أقل شيوعًا",
  },
];

export function TerminologyDecisionLedger() {
  const [approved, setApproved] = useState(0);
  return (
    <section
      data-fabrik-preview="verified:translation-localization-operations:terminology-decision-ledger"
      dir="rtl"
      aria-label="سجل قرارات المصطلحات"
      className="rounded-3xl border-2 border-sky-900 bg-sky-50 p-5 text-sky-950 motion-reduce:transition-none"
    >
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-mono text-xs">TERM-042 · PRODUCT UI</p>
          <h2 className="text-3xl font-black">قرار المصطلح لا يُمحى</h2>
        </div>
        <output aria-live="polite" className="rounded-xl bg-sky-900 px-4 py-2 font-bold text-white">
          المعتمد: {proposals[approved]!.term}
        </output>
      </header>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {proposals.map((proposal, index) => (
          <article
            key={proposal.term}
            className={`rounded-2xl border-2 p-4 ${approved === index ? "border-emerald-600 bg-white" : "border-sky-200"}`}
          >
            <p className="text-xs text-sky-600">
              {proposal.source} · {proposal.gender}
            </p>
            <strong className="my-3 block text-2xl">{proposal.term}</strong>
            <p>{proposal.rationale}</p>
            <button
              type="button"
              aria-pressed={approved === index}
              onClick={() => setApproved(index)}
              className="mt-4 min-h-11 w-full rounded-xl bg-sky-900 px-4 font-bold text-white focus-visible:ring-4 focus-visible:ring-sky-400"
            >
              اعتماد هذا الاقتراح
            </button>
          </article>
        ))}
      </div>
      <footer className="mt-4 text-sm">
        بدائل ممنوعة: ورشة العمل · المكتب الافتراضي · المبرر محفوظ للمراجعين.
      </footer>
    </section>
  );
}
