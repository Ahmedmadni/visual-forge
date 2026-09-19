import type { CodeSample, VerifiedPreviewKey } from "./types";
import {
  PHASE_4_BLUEPRINT_BY_PREVIEW,
  type Phase4Blueprint,
} from "./verified-assets-phase4";

const q = (value: string) => JSON.stringify(value);
const componentName = (slug: string) =>
  slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");

function frame(item: Phase4Blueprint, body: string) {
  const frames = [
    `<div className="grid gap-3 lg:grid-cols-[9rem_1fr]"><aside className="rounded-xl border border-slate-200 bg-slate-50 p-3"><p className="text-xs font-semibold">Seller desk</p><div className="mt-3 space-y-2 text-xs text-slate-500"><div>Readiness</div><div>Catalog</div><div>Operations</div></div></aside><main className="rounded-xl border border-slate-200 bg-white p-4">${body}</main></div>`,
    `<div className="space-y-3"><div className="grid grid-cols-3 gap-2">{["Pipeline","Coverage","Timing"].map((label) => <div key={label} className="rounded-lg border border-slate-200 p-2 text-center text-xs">{label}</div>)}</div><div className="grid gap-3 md:grid-cols-[1.4fr_.8fr]"><main className="rounded-xl border border-slate-200 bg-white p-4">${body}</main><aside className="rounded-xl bg-slate-950 p-4 text-xs text-white">CRM context</aside></div></div>`,
    `<div className="grid gap-3 md:grid-cols-[1fr_12rem]"><main className="rounded-xl border border-slate-200 bg-white p-4">${body}</main><aside className="space-y-2"><div className="rounded-lg border border-slate-200 p-3 text-xs">Milestone</div><div className="rounded-lg border border-slate-200 p-3 text-xs">Owner</div><div className="rounded-lg border border-slate-200 p-3 text-xs">Risk</div></aside></div>`,
    `<div className="overflow-hidden rounded-xl border border-slate-200 bg-white"><header className="flex items-center justify-between border-b border-slate-200 p-3"><span className="text-xs font-semibold">Communication studio</span><span className="text-[10px] text-slate-500">Preview-safe</span></header><div className="grid md:grid-cols-[11rem_1fr]"><aside className="border-e border-slate-200 bg-slate-50 p-3 text-xs">Audience · Content · Delivery</aside><main className="p-4">${body}</main></div></div>`,
    `<div className="grid gap-3 md:grid-cols-[10rem_1fr]"><nav aria-label="Knowledge space" className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"><div className="font-semibold">Library</div><div className="mt-3 space-y-2 text-slate-500"><div>Policies</div><div>Guides</div><div>Evidence</div></div></nav><article className="rounded-xl border border-slate-200 bg-white p-4">${body}</article></div>`,
    `<div className="rounded-xl border border-slate-200 bg-white"><div className="grid grid-cols-4 border-b border-slate-200 text-center text-[10px]"><span className="p-2">09:00</span><span className="p-2">11:00</span><span className="p-2">14:00</span><span className="p-2">17:00</span></div><div className="p-4">${body}</div></div>`,
    `<div className="space-y-3"><div className="flex gap-2 overflow-x-auto pb-1">{["Plan","Usage","Benefits"].map((label) => <span key={label} className="rounded-full border border-slate-200 px-3 py-1 text-xs">{label}</span>)}</div><section className="rounded-xl border border-slate-200 bg-white p-4">${body}</section></div>`,
    `<div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-white"><header className="border-b border-slate-800 px-4 py-2 font-mono text-[10px] text-emerald-300">admin://operations</header><div className="grid md:grid-cols-[1fr_9rem]"><main className="p-4">${body}</main><aside className="border-s border-slate-800 p-3 font-mono text-[10px] text-slate-400">audit stream<br/>policy checks<br/>safe actions</aside></div></div>`,
    `<div className="mx-auto max-w-[320px] rounded-[2rem] border-[6px] border-slate-950 bg-white p-3 shadow-xl"><div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-slate-200" /><main className="min-h-[260px] rounded-[1.25rem] bg-slate-50 p-3">${body}</main><div className="mx-auto mt-3 h-1 w-20 rounded-full bg-slate-300" /></div>`,
    `<div className="space-y-3"><div className="flex items-center gap-2 text-[10px] text-slate-500"><span className="rounded border px-2 py-1">Trigger</span><span>→</span><span className="rounded border px-2 py-1">Rules</span><span>→</span><span className="rounded border px-2 py-1">Actions</span></div><section className="rounded-xl border border-violet-200 bg-violet-50/40 p-4">${body}</section></div>`,
  ] as const;
  return frames[item.layoutFamily]!;
}

function scenario(item: Phase4Blueprint) {
  const title = q(item.name);
  const action = q(item.action);
  const idle = q(item.idle);
  const active = q(item.active);
  const scenarios = [
    `<div className="space-y-3"><h2 className="text-sm font-semibold">{title}</h2><ul className="grid gap-2 sm:grid-cols-2">{["Identity","Policy","Payment","Content"].map((entry,index) => <li key={entry} className="rounded-lg border border-slate-200 p-2 text-xs"><span className="me-2 font-mono text-slate-400">{index+1}</span>{entry}</li>)}</ul><button type="button" onClick={() => setActive(true)} className={buttonClass}>{actionText}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
    `<div className="space-y-3"><div className="flex items-start justify-between gap-3"><div><h2 className="text-sm font-semibold">{title}</h2><p className="text-xs text-slate-500">{idleText}</p></div><span className="rounded-full bg-blue-50 px-2 py-1 text-[10px] text-blue-700">{active ? "Updated" : "Review"}</span></div><div className="grid grid-cols-2 gap-2"><button type="button" aria-pressed={choice==="A"} onClick={() => setChoice("A")} className={choice==="A" ? selectedClass : optionClass}>Option A</button><button type="button" aria-pressed={choice==="B"} onClick={() => setChoice("B")} className={choice==="B" ? selectedClass : optionClass}>Option B</button></div><button type="button" onClick={() => setActive(true)} className={buttonClass}>{actionText}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="text-sm font-semibold">{title}</h2><div className="overflow-hidden rounded-lg border border-slate-200"><div className="grid grid-cols-3 bg-slate-50 p-2 text-[10px] font-medium"><span>Source</span><span>Rule</span><span>Target</span></div>{rows.map((row,index) => <div key={row} className="grid grid-cols-3 border-t border-slate-100 p-2 text-[10px]"><span>{row}</span><span>{index % 2 ? "Normalize" : "Direct"}</span><span>{index % 2 ? "Mapped" : "Ready"}</span></div>)}</div><button type="button" onClick={() => {setRows((v)=>[...v].reverse());setActive(true)}} className={buttonClass}>{actionText}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="text-sm font-semibold">{title}</h2><ol className="space-y-2">{["Queued","In review","Resolved"].map((entry,index)=><li key={entry} className="flex items-center gap-2 text-xs"><span className={(active && index<2 ? "bg-emerald-500" : "bg-slate-300")+" size-2 rounded-full"} /><span>{entry}</span></li>)}</ol><button type="button" onClick={() => setActive(true)} className={buttonClass}>{actionText}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
    `<div className="space-y-3"><div className="flex justify-between gap-3"><h2 className="text-sm font-semibold">{title}</h2><strong className="text-sm">{amount}%</strong></div><input aria-label={title} type="range" min="0" max="100" value={amount} onChange={(event)=>setAmount(Number(event.target.value))} className="min-h-11 w-full accent-blue-600" /><div className="grid grid-cols-4 gap-1">{[25,50,75,100].map(mark=><button key={mark} type="button" onClick={()=>setAmount(mark)} className="min-h-11 rounded-md border border-slate-200 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">{mark}%</button>)}</div><button type="button" onClick={() => setActive(true)} className={buttonClass}>{actionText}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="text-sm font-semibold">{title}</h2><div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-xs">{["Created","Reviewed","Approved","Published"].map((entry,index)=><><span key={entry+"dot"} className={(index <= step ? "bg-blue-600" : "bg-slate-200")+" mt-1 size-3 rounded-full"} /><button key={entry} type="button" onClick={()=>setStep(index)} className="min-h-11 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">{entry}</button></>)}</div><button type="button" onClick={() => {setStep(3);setActive(true)}} className={buttonClass}>{actionText}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="text-sm font-semibold">{title}</h2><div role="tablist" aria-label={title} className="grid grid-cols-3 rounded-lg bg-slate-100 p-1">{["Summary","Details","Evidence"].map((tab,index)=><button key={tab} role="tab" aria-selected={step===index} onClick={()=>setStep(index)} className={(step===index ? "bg-white shadow-sm" : "")+" min-h-11 rounded-md px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"}>{tab}</button>)}</div><div className="rounded-lg border border-slate-200 p-3 text-xs">{step===0 ? idleText : step===1 ? activeText : "Evidence linked to the current record."}</div><button type="button" onClick={()=>setActive(true)} className={buttonClass}>{actionText}</button><output aria-live="polite" className="sr-only">{active ? activeText : idleText}</output></div>`,
    `<div className="space-y-3"><div className="flex items-center justify-between gap-3"><h2 className="text-sm font-semibold">{title}</h2><button type="button" role="switch" aria-checked={active} onClick={()=>setActive(v=>!v)} className={(active ? "bg-emerald-600" : "bg-slate-300")+" min-h-11 min-w-20 rounded-full px-3 text-xs text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"}>{active ? "Enabled" : "Disabled"}</button></div><div className="grid gap-2 sm:grid-cols-2">{["Scope","Owner","Policy","Audit"].map(entry=><div key={entry} className="rounded-lg border border-slate-200 p-3 text-xs">{entry}</div>)}</div><button type="button" onClick={()=>setActive(true)} className={buttonClass}>{actionText}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="text-sm font-semibold">{title}</h2><label className="block text-xs font-medium" htmlFor={inputId}>Context</label><textarea id={inputId} value={text} onChange={(event)=>setText(event.target.value)} className="min-h-24 w-full rounded-lg border border-slate-200 p-3 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" placeholder={idleText} /><div className="flex flex-wrap gap-2">{["Save","Review","Share"].map(entry=><span key={entry} className="rounded-full bg-slate-100 px-2 py-1 text-[10px]">{entry}</span>)}</div><button type="button" onClick={()=>setActive(Boolean(text)||true)} className={buttonClass}>{actionText}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
    `<div className="space-y-3"><h2 className="text-sm font-semibold">{title}</h2><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs"><div className="rounded-lg border border-slate-200 p-3">Input</div><span aria-hidden="true">→</span><div className={(active ? "border-emerald-300 bg-emerald-50" : "border-slate-200")+" rounded-lg border p-3"}>{active ? "Validated" : "Pending"}</div></div><button type="button" onClick={()=>setActive(true)} className={buttonClass}>{actionText}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
  ] as const;
  return scenarios[item.variant]!;
}

function source(item: Phase4Blueprint, key: VerifiedPreviewKey) {
  const name = componentName(item.slug);
  const body = scenario(item);
  const framed = frame(item, body);
  return `import { useId, useState } from "react";

export function ${name}() {
  const inputId = useId();
  const [active, setActive] = useState(false);
  const [choice, setChoice] = useState("A");
  const [amount, setAmount] = useState(50);
  const [step, setStep] = useState(0);
  const [text, setText] = useState("");
  const [rows, setRows] = useState(["Primary", "Secondary", "Fallback"]);
  const title = ${q(item.name)};
  const actionText = ${q(item.action)};
  const idleText = ${q(item.idle)};
  const activeText = ${q(item.active)};
  const buttonClass = "min-h-11 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 motion-reduce:transition-none";
  const optionClass = "min-h-11 rounded-lg border border-slate-200 px-3 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600";
  const selectedClass = optionClass + " border-blue-600 bg-blue-50 text-blue-700";

  return (
    <section data-fabrik-preview=${q(key)} className="w-full text-slate-950 motion-reduce:[&_*]:transition-none motion-reduce:[&_*]:animate-none">
      ${framed}
      <output aria-live="polite" className="sr-only">{active ? activeText : idleText}</output>
    </section>
  );
}`;
}

export function getPhase4Implementation(key: VerifiedPreviewKey): CodeSample | undefined {
  const item = PHASE_4_BLUEPRINT_BY_PREVIEW[key];
  if (!item) return undefined;
  return {
    framework: "react",
    label: "React + Tailwind",
    language: "tsx",
    code: source(item, key),
  };
}
