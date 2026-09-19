import type { CodeSample, VerifiedPreviewKey } from "./types";
import { PHASE_5_BLUEPRINT_BY_PREVIEW, type Phase5Blueprint } from "./verified-assets-phase5";

const q = (value: string) => JSON.stringify(value);
const componentName = (slug: string) =>
  slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");

function frame(item: Phase5Blueprint, body: string) {
  const frames = [
    `<section className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><header className="flex items-center justify-between border-b border-slate-200 bg-emerald-50 p-3 text-xs"><strong>Property portfolio · محفظة العقارات</strong><span>Map + evidence</span></header><div className="grid gap-3 p-3 md:grid-cols-[1fr_10rem]"><main>${body}</main><aside aria-label="Property context" className="grid grid-cols-3 gap-2 md:grid-cols-1">{["Location","Terms","Condition"].map(value=><span key={value} className="rounded-lg bg-slate-50 p-2 text-xs">{value}</span>)}</aside></div></section>`,
    `<section className="rounded-2xl bg-slate-950 p-3 text-white"><header className="mb-3 flex items-center justify-between rounded-xl bg-orange-500 p-3 text-xs text-slate-950"><strong>Service pass · أمر الخدمة</strong><span>Live kitchen</span></header><div className="grid gap-3 md:grid-cols-[8rem_1fr_7rem]"><aside className="rounded-xl border border-slate-800 p-3 text-xs">Queue<br/>Tables<br/>Stations</aside><main className="rounded-xl bg-white p-4 text-slate-950">${body}</main><aside className="rounded-xl border border-slate-800 p-3 text-xs text-amber-300">Allergy<br/>Capacity<br/>Timing</aside></div></section>`,
    `<section className="grid gap-3 rounded-2xl border border-violet-200 bg-violet-50 p-3 text-violet-950 md:grid-cols-[10rem_1fr]"><aside className="rounded-xl bg-white/70 p-3 text-xs"><strong>Impact fund · صندوق الأثر</strong><div className="mt-3 space-y-2"><div>People</div><div>Purpose</div><div>Evidence</div><div>Stewardship</div></div></aside><main className="rounded-xl border border-violet-200 bg-white p-4 text-slate-950">${body}</main></section>`,
    `<section className="overflow-hidden rounded-2xl border border-blue-200 bg-white"><header className="grid grid-cols-[auto_1fr_auto] items-center gap-2 border-b border-blue-200 p-3 text-xs"><span className="grid size-7 place-items-center rounded-full bg-blue-600 text-white">i</span><strong>Claim evidence room · ملف المطالبة</strong><span className="rounded-full bg-blue-50 px-2 py-1 text-blue-700">Protected</span></header><div className="grid md:grid-cols-[1fr_10rem]"><main className="p-4">${body}</main><aside className="border-s border-blue-100 bg-blue-50/60 p-3 text-xs">Coverage<br/>Incident<br/>Payments<br/>Recovery</aside></div></section>`,
    `<section className="rounded-2xl border border-stone-300 bg-stone-100 p-3 text-stone-950"><div className="mb-3 grid grid-cols-5 gap-2" aria-label="Production line">{["Input","Cell 1","Cell 2","QC","Release"].map((value,index)=><span key={value} className={(index===3?"bg-amber-400":"bg-white")+" rounded-md p-2 text-center text-xs"}>{value}</span>)}</div><main className="rounded-xl bg-white p-4">${body}</main></section>`,
    `<section className="grid gap-3 md:grid-cols-[9rem_1fr]"><nav aria-label="Sourcing stages" className="rounded-2xl border border-slate-200 bg-white p-3 text-xs"><strong>Source · توريد</strong>{["Need","Market","Bids","Award"].map((value,index)=><div key={value} className={(index===2?"bg-blue-600 text-white":"bg-slate-50")+" mt-2 rounded-lg p-2"}>{index+1}. {value}</div>)}</nav><main className="rounded-2xl border border-slate-200 bg-white p-4">${body}</main></section>`,
    `<section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 font-mono text-slate-100"><header className="flex items-center justify-between border-b border-slate-800 p-3 text-xs text-cyan-300"><strong>identity://control-plane</strong><span>هوية آمنة</span></header><div className="grid md:grid-cols-[1fr_9rem]"><main className="p-4 font-sans">${body}</main><aside className="border-s border-slate-800 p-3 text-xs text-slate-400">principal<br/>entitlement<br/>policy<br/>audit</aside></div></section>`,
    `<section className="mx-auto max-w-sm rounded-[2rem] border-[5px] border-slate-950 bg-white p-3 shadow-xl"><header className="mb-3 flex items-center justify-between rounded-[1.25rem] bg-gradient-to-r from-fuchsia-500 to-orange-400 p-3 text-xs text-white"><strong>Community space</strong><span>المجتمع</span></header><main className="min-h-72 rounded-[1.25rem] bg-slate-50 p-4">${body}</main><nav aria-label="Community navigation" className="mt-3 flex justify-around text-xs"><span>Feed</span><span>Groups</span><span>Me</span></nav></section>`,
    `<section className="overflow-hidden rounded-2xl border border-rose-200 bg-rose-50 text-rose-950"><header className="flex items-end justify-between gap-3 border-b border-rose-200 p-4"><div><span className="text-xs uppercase tracking-[.2em]">Creator studio</span><h2 className="font-black">${item.name}</h2></div><span className="text-2xl">✦</span></header><main className="p-4">${body}</main></section>`,
    `<section className="rounded-2xl border border-slate-200 bg-white p-3"><header className="mb-3 grid grid-cols-[1fr_auto] gap-2 rounded-xl bg-slate-50 p-3 text-xs"><strong>Reporting workpaper · ورقة المراجعة</strong><span className="font-mono">FY26 / Q3</span></header><div className="grid gap-3 md:grid-cols-[1fr_8rem]"><main className="rounded-xl border border-slate-200 p-4">${body}</main><aside className="space-y-2 text-xs">{["Source ✓","Owner ✓","Review ○"].map(value=><div key={value} className="rounded-lg bg-slate-50 p-2">{value}</div>)}</aside></div></section>`,
  ] as const;
  return frames[item.layoutFamily]!;
}

function scenario(item: Phase5Blueprint) {
  const scenarios = [
    `<div className="space-y-3"><label htmlFor={inputId} className="text-xs font-medium">{title}</label><div className="grid grid-cols-[1fr_auto] gap-2"><input id={inputId} value={query} onChange={event=>setQuery(event.target.value)} className={inputClass} placeholder="Search constraints"/><button type="button" onClick={()=>setActive(true)} className={buttonClass}>{action}</button></div><div className="grid grid-cols-3 gap-2">{["Scope","Rules","Results"].map(value=><span key={value} className="rounded-lg border border-slate-200 p-2 text-center text-xs">{value}</span>)}</div><output aria-live="polite" className="text-xs">{active?activeText:idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="font-semibold">{title}</h2><div role="radiogroup" aria-label="Comparison priority" className="grid grid-cols-3 gap-2">{["Cost","Quality","Time"].map((value,index)=><button key={value} type="button" role="radio" aria-checked={choice===index} onClick={()=>setChoice(index)} className={(choice===index?"border-blue-600 bg-blue-50":"border-slate-200")+optionClass}>{value}</button>)}</div><button type="button" onClick={()=>setActive(true)} className={buttonClass}>{action}</button><output aria-live="polite" className="text-xs">{active?activeText:idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="font-semibold">{title}</h2><ol className="grid grid-cols-[auto_1fr] gap-2">{items.map((value,index)=><Fragment key={value}><time className="rounded bg-slate-50 p-2 text-xs">{9+index}:00</time><li className="rounded border border-slate-200 p-2 text-xs">{value}</li></Fragment>)}</ol><button type="button" onClick={()=>{setItems([...items].reverse());setActive(true)}} className={buttonClass}>{action}</button><output aria-live="polite" className="text-xs">{active?activeText:idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="font-semibold">{title}</h2><fieldset className="grid grid-cols-2 gap-2"><legend className="sr-only">Evidence checklist</legend>{items.map((value,index)=><label key={value} className="flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 p-2 text-xs"><input type="checkbox" defaultChecked={index===0}/>{value}</label>)}</fieldset><button type="button" onClick={()=>setActive(true)} className={buttonClass}>{action}</button><output aria-live="polite" className="text-xs">{active?activeText:idleText}</output></div>`,
    `<div className="space-y-3"><div className="flex items-center justify-between"><h2 className="font-semibold">{title}</h2><strong className="font-mono">{progress}%</strong></div><input aria-label="Readiness" type="range" min="0" max="100" value={progress} onChange={event=>setProgress(Number(event.target.value))} className="min-h-11 w-full accent-blue-600"/><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-blue-600 transition-[width] motion-reduce:transition-none" style={{width:progress+"%"}}/></div><button type="button" onClick={()=>{setProgress(Math.min(100,progress+18));setActive(true)}} className={buttonClass}>{action}</button><output aria-live="polite" className="text-xs">{active?activeText:idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="font-semibold">{title}</h2><div className="grid grid-cols-3 gap-2" aria-label="Decision lanes">{["Queued","Review","Ready"].map((value,index)=><button key={value} type="button" aria-pressed={choice===index} onClick={()=>setChoice(index)} className={(choice===index?"bg-blue-600 text-white":"border border-slate-200")+" min-h-11 rounded-lg p-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"}>{value}</button>)}</div><button type="button" onClick={()=>setActive(true)} className={buttonClass}>{action}</button><output aria-live="polite" className="text-xs">{active?activeText:idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="font-semibold">{title}</h2><div className="overflow-hidden rounded-lg border border-slate-200 text-xs"><div className="grid grid-cols-3 bg-slate-50 p-2 font-semibold"><span>Record</span><span>Evidence</span><span>Owner</span></div>{items.map((value,index)=><div key={value} className="grid grid-cols-3 border-t border-slate-200 p-2"><span>{value}</span><span>{active||index===0?"Linked":"Missing"}</span><span>{index%2?"Team":"Lead"}</span></div>)}</div><button type="button" onClick={()=>setActive(true)} className={buttonClass}>{action}</button><output aria-live="polite" className="text-xs">{active?activeText:idleText}</output></div>`,
    `<div className="space-y-3"><div className="flex items-start justify-between gap-3"><h2 className="font-semibold">{title}</h2><button type="button" role="switch" aria-checked={active} aria-label={action} onClick={()=>setActive(!active)} className={(active?"bg-emerald-600":"bg-slate-500")+" min-h-11 min-w-20 rounded-full px-3 text-xs text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"}>{active?"Active":"Review"}</button></div><dl className="grid grid-cols-2 gap-2 text-xs"><div className="rounded-lg bg-slate-50 p-2"><dt>Before</dt><dd>{idleText}</dd></div><div className="rounded-lg bg-slate-50 p-2"><dt>After</dt><dd>{activeText}</dd></div></dl><output aria-live="polite" className="text-xs">{active?activeText:idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="font-semibold">{title}</h2><ol className="flex items-center gap-2" aria-label="Resolution path">{["Intake","Assess","Decide","Notify"].map((value,index)=><Fragment key={value}><li aria-current={active&&index===3?"step":undefined} className={(active?"border-blue-600 bg-blue-50":"border-slate-200")+" rounded-lg border p-2 text-xs"}>{value}</li>{index<3&&<span aria-hidden="true">→</span>}</Fragment>)}</ol><button type="button" onClick={()=>setActive(true)} className={buttonClass}>{action}</button><output aria-live="polite" className="text-xs">{active?activeText:idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="font-semibold">{title}</h2><div role="tablist" aria-label="Workspace views" className="grid grid-cols-3 rounded-lg bg-slate-100 p-1">{["Summary","Exceptions","Audit"].map((value,index)=><button key={value} type="button" role="tab" aria-selected={choice===index} onClick={()=>setChoice(index)} className={(choice===index?"bg-white shadow-sm":"")+" min-h-11 rounded-md px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"}>{value}</button>)}</div><div role="tabpanel" className="rounded-lg border border-slate-200 p-3 text-xs">{choice===0?idleText:choice===1?"2 exceptions require an owner.":"Every change retains its source reference."}</div><button type="button" onClick={()=>setActive(true)} className={buttonClass}>{action}</button><output aria-live="polite" className="text-xs">{active?activeText:idleText}</output></div>`,
  ] as const;
  return scenarios[item.variant]!;
}

function source(item: Phase5Blueprint, key: VerifiedPreviewKey) {
  const body = scenario(item);
  return `import { Fragment, useId, useState } from "react";

export function ${componentName(item.slug)}() {
  const inputId = useId();
  const [active,setActive] = useState(false);
  const [choice,setChoice] = useState(0);
  const [progress,setProgress] = useState(42);
  const [query,setQuery] = useState("");
  const [items,setItems] = useState(["Evidence","Owner","Deadline"]);
  const title = ${q(item.name)};
  const action = ${q(item.action)};
  const idleText = ${q(item.idle)};
  const activeText = ${q(item.active)};
  const buttonClass = "min-h-11 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 motion-reduce:transition-none";
  const inputClass = "min-h-11 rounded-lg border border-slate-200 px-3 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600";
  const optionClass = " min-h-11 rounded-lg border p-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600";
  return <div data-fabrik-preview=${q(key)} dir="auto" className="w-full text-slate-950 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none">${frame(item, body)}<output aria-live="polite" className="sr-only">{active?activeText:idleText}</output></div>;
}`;
}

export function getPhase5Implementation(key: VerifiedPreviewKey): CodeSample | undefined {
  const item = PHASE_5_BLUEPRINT_BY_PREVIEW[key];
  if (!item) return undefined;
  return {
    framework: "react",
    label: "React + Tailwind",
    language: "tsx",
    code: source(item, key),
  };
}
