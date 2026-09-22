import { useState, type FormEvent } from "react";

const plants = [
  { id: "BG-001", name: "سدر أم", year: "2018" },
  { id: "BG-004", name: "سدر شرق", year: "2021" },
  { id: "BG-009", name: "سدر ظل", year: "2024" },
  { id: "BG-014", name: "سدر مشتل", year: "2026" },
];
type Link = { parent: string; child: string };
const initialLinks: Link[] = [
  { parent: "BG-001", child: "BG-004" },
  { parent: "BG-004", child: "BG-009" },
];
const plantName = (id: string) => plants.find((plant) => plant.id === id)?.name ?? id;

function reaches(start: string, target: string, links: Link[], seen = new Set<string>()): boolean {
  if (start === target) return true;
  if (seen.has(start)) return false;
  seen.add(start);
  return links.some((link) => link.parent === start && reaches(link.child, target, links, seen));
}

function ancestors(id: string, links: Link[], seen = new Set<string>()): string[] {
  const direct = links.filter((link) => link.child === id).map((link) => link.parent);
  return direct.flatMap((parent) => {
    if (seen.has(parent)) return [];
    seen.add(parent);
    return [parent, ...ancestors(parent, links, seen)];
  });
}

export function LivingCollectionLineage() {
  const [links, setLinks] = useState(initialLinks);
  const [selectedId, setSelectedId] = useState("BG-009");
  const [parent, setParent] = useState("BG-001");
  const [child, setChild] = useState("BG-014");
  const [message, setMessage] = useState("اختر نباتًا لاستعراض نسب الإكثار المسجل محليًا.");
  const upstream = [...new Set(ancestors(selectedId, links))];

  function addLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (parent === child) {
      setMessage("لا يمكن جعل النبات أصلًا لنفسه.");
      return;
    }
    if (links.some((link) => link.parent === parent && link.child === child)) {
      setMessage("هذا الرابط مسجل بالفعل.");
      return;
    }
    if (reaches(child, parent, links)) {
      setMessage("تعذر الإضافة: الرابط سيصنع حلقة في نسب الإكثار.");
      return;
    }
    setLinks((current) => [...current, { parent, child }]);
    setSelectedId(child);
    setMessage(`أُضيف محليًا رابط إكثار من ${plantName(parent)} إلى ${plantName(child)}.`);
  }

  return (
    <section
      data-fabrik-preview="verified:botanical-garden-operations:living-collection-lineage"
      dir="rtl"
      aria-label="توثيق نسب المجموعة النباتية الحية"
      className="w-full rounded-2xl bg-[#eef2ef] p-4 text-[#213c34] motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none sm:p-6"
    >
      <header className="border-b-2 border-[#245646] pb-4">
        <p className="text-xs font-bold tracking-[0.17em] text-[#245646]">
          المجموعة الحية / سجل إكثار محلي
        </p>
        <h2 className="mt-2 text-2xl font-black">شجرة أصل النبات</h2>
        <p className="mt-1 text-sm">اربط سجلات الأمهات والنسل، مع منع الروابط المتكررة والحلقات.</p>
      </header>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <main className="rounded-xl bg-white p-4">
          <h3 className="font-bold">السجلات الحية</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {plants.map((plant) => (
              <button
                key={plant.id}
                type="button"
                onClick={() => {
                  setSelectedId(plant.id);
                  setMessage(`يعرض نسب ${plant.name}.`);
                }}
                aria-pressed={selectedId === plant.id}
                className={`min-h-20 rounded-xl border-2 p-3 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245646] ${selectedId === plant.id ? "border-[#245646] bg-emerald-50" : "border-emerald-100"}`}
              >
                <span className="text-xs text-[#245646]">
                  {plant.id} · {plant.year}
                </span>
                <strong className="mt-1 block">{plant.name}</strong>
              </button>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-emerald-200 bg-[#f5f9f5] p-4">
            <p className="text-xs text-[#245646]">النبات المحدد</p>
            <h4 className="mt-1 text-xl font-bold">{plantName(selectedId)}</h4>
            <p className="mt-2 text-sm">
              الأصول المسجلة:{" "}
              {upstream.length ? upstream.map(plantName).join(" ← ") : "لا أصل مسجل في هذا المثال"}
            </p>
          </div>
          <h4 className="mt-5 font-bold">روابط الإكثار</h4>
          <ol className="mt-2 space-y-2">
            {links.map((link) => (
              <li
                key={`${link.parent}-${link.child}`}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-100 p-3 text-sm"
              >
                <span>
                  <strong>{plantName(link.parent)}</strong> <span aria-hidden="true">←</span>{" "}
                  {plantName(link.child)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setLinks((current) => current.filter((item) => item !== link));
                    setMessage(
                      `حُذف رابط ${plantName(link.parent)} إلى ${plantName(link.child)} محليًا.`,
                    );
                  }}
                  className="min-h-11 rounded-md px-2 text-red-700 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                >
                  إزالة الرابط
                </button>
              </li>
            ))}
          </ol>
        </main>

        <form onSubmit={addLink} className="self-start rounded-xl bg-[#245646] p-4 text-white">
          <h3 className="text-lg font-bold">إضافة صلة إكثار</h3>
          <p className="mt-1 text-xs text-emerald-100">
            يعبّر الرابط عن سجل حديقة، وليس إثباتًا وراثيًا مخبريًا.
          </p>
          <label className="mt-5 block text-sm font-semibold">
            النبات الأم
            <select
              value={parent}
              onChange={(event) => setParent(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-lg bg-white px-3 text-[#213c34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
            >
              {plants.map((plant) => (
                <option key={plant.id} value={plant.id}>
                  {plant.name} · {plant.id}
                </option>
              ))}
            </select>
          </label>
          <div className="my-4 text-center text-2xl" aria-hidden="true">
            ↓
          </div>
          <label className="block text-sm font-semibold">
            النبات الناتج
            <select
              value={child}
              onChange={(event) => setChild(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-lg bg-white px-3 text-[#213c34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
            >
              {plants.map((plant) => (
                <option key={plant.id} value={plant.id}>
                  {plant.name} · {plant.id}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="mt-5 min-h-11 w-full rounded-lg bg-lime-300 px-4 font-bold text-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            ربط السجلين محليًا
          </button>
          <p className="mt-4 border-t border-white/20 pt-3 text-xs">
            {links.length} روابط في هذا المثال
          </p>
        </form>
      </div>
      <output aria-live="polite" className="mt-4 block text-sm font-semibold">
        {message}
      </output>
    </section>
  );
}
