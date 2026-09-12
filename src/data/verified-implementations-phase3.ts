import type { CodeSample, VerifiedPreviewKey } from "./types";
import {
  PHASE_3_OSS_SOURCES,
  verifiedAssetBlueprintsPhase3,
  type Phase3Blueprint,
} from "./verified-assets-phase3";

const componentName = (slug: string) =>
  slug
    .split("-")
    .map((part) => `${part.slice(0, 1).toUpperCase()}${part.slice(1)}`)
    .join("");

const quoted = (value: string) => JSON.stringify(value);

function originalImplementation(item: Phase3Blueprint, previewKey: VerifiedPreviewKey): string {
  const name = componentName(item.slug);
  const title = quoted(item.name);
  const action = quoted(item.action);
  const idle = quoted(item.idle);
  const active = quoted(item.active);

  const bodies = [
    `<div className="flex items-center justify-between gap-3"><div><p className="text-sm font-medium">{title}</p><output aria-live="polite" className="text-xs text-slate-600">{active ? activeText : idleText}</output></div><button type="button" aria-pressed={active} onClick={() => setActive((value) => !value)} className={buttonClass}>{actionText}</button></div>`,
    `<form onSubmit={(event) => { event.preventDefault(); setActive(true); }} className="space-y-3"><label className="block text-sm font-medium" htmlFor={inputId}>{title}</label><input id={inputId} value={value} onChange={(event) => setValue(event.target.value)} className="min-h-11 w-full rounded-lg border border-slate-300 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" /><div className="flex items-center justify-between gap-3"><output aria-live="polite" className="text-xs text-slate-600">{active ? activeText : idleText}</output><button type="submit" onClick={() => setActive(true)} className={buttonClass}>{actionText}</button></div></form>`,
    `<fieldset className="space-y-3"><legend className="text-sm font-medium">{title}</legend><div className="grid grid-cols-2 gap-2">{["Standard", "Priority"].map((option) => <button key={option} type="button" aria-pressed={choice === option} onClick={() => { setChoice(option); setActive(true); }} className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">{option}</button>)}</div><output aria-live="polite" className="text-xs text-slate-600">{active ? activeText : idleText}</output></fieldset>`,
    `<div className="space-y-3"><p className="text-sm font-medium">{title}</p><div role="alert" className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm">{active ? activeText : idleText}</div><button type="button" onClick={() => setActive(true)} className={buttonClass}>{actionText}</button></div>`,
    `<div className="space-y-3"><div className="flex justify-between gap-3 text-sm"><span>{title}</span><output aria-live="polite">{progress}%</output></div><div role="progressbar" aria-label={title} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className="h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-blue-600 transition-[width] motion-reduce:transition-none" style={{ width: progress + "%" }} /></div><button type="button" onClick={() => { setProgress(100); setActive(true); }} className={buttonClass}>{actionText}</button></div>`,
    `<div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center"><div><p className="text-sm font-medium">{title}</p><output aria-live="polite" className="text-xs text-slate-600">{active ? activeText : idleText}</output></div><button type="button" aria-pressed={active} onClick={() => setActive((value) => !value)} className={buttonClass}>{active ? "Confirmed" : actionText}</button></div>`,
    `<div className="space-y-3"><div className="flex items-end justify-between"><span className="text-sm">{title}</span><strong>{amount}%</strong></div><input aria-label={title} type="range" min="0" max="100" value={amount} onChange={(event) => setAmount(Number(event.target.value))} className="w-full accent-blue-600" /><button type="button" onClick={() => { setAmount(75); setActive(true); }} className={buttonClass}>{actionText}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
    `<div className="flex items-center justify-between gap-3"><div><p className="text-sm font-medium">{title}</p><output aria-live="polite" className="text-xs text-slate-600">{active ? activeText : idleText}</output></div><button type="button" role="switch" aria-checked={active} aria-label={actionText} onClick={() => setActive((value) => !value)} className="min-h-11 min-w-16 rounded-full bg-slate-200 p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"><span className={(active ? "ms-6 bg-blue-600" : "ms-0 bg-white") + " block size-8 rounded-full shadow transition-all motion-reduce:transition-none"} /></button></div>`,
    `<div className="space-y-3"><p className="text-sm font-medium">{title}</p><ol aria-label={title} className="grid grid-cols-3 gap-2">{items.map((entry, index) => <li key={entry} className="rounded-lg border border-slate-300 p-2 text-center text-xs"><span className="block text-slate-500">{index + 1}</span>{entry}</li>)}</ol><button type="button" onClick={() => { setItems((value) => [...value].reverse()); setActive(true); }} className={buttonClass}>{actionText}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
    `<div className="space-y-3"><p className="text-sm font-medium">{title}</p><ol aria-label={title} className="flex gap-2">{[1, 2, 3].map((item) => <li key={item} aria-current={step === item ? "step" : undefined} className={(item <= step ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300") + " grid size-9 place-items-center rounded-full border text-xs"}>{item}</li>)}</ol><button type="button" onClick={() => { setStep((value) => Math.min(3, value + 1)); setActive(step >= 2); }} className={buttonClass}>{step >= 3 ? actionText : "Next"}</button><output aria-live="polite" className="block text-xs text-slate-600">{active ? activeText : idleText}</output></div>`,
  ] as const;

  return `import { useId, useState } from "react";

export function ${name}() {
  const inputId = useId();
  const [active, setActive] = useState(false);
  const [value, setValue] = useState("");
  const [choice, setChoice] = useState("Standard");
  const [progress, setProgress] = useState(35);
  const [amount, setAmount] = useState(50);
  const [items, setItems] = useState(["Primary", "Review", "Complete"]);
  const [step, setStep] = useState(1);
  const title = ${title};
  const actionText = ${action};
  const idleText = ${idle};
  const activeText = ${active};
  const buttonClass = "min-h-11 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 motion-reduce:transition-none";

  return (
    <section data-fabrik-preview=${quoted(previewKey)} className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-4 text-slate-950 shadow-sm">
      ${bodies[item.variant]}
      <output aria-live="polite" className="sr-only">{active ? activeText : idleText}</output>
    </section>
  );
}`;
}

const ossPrimitiveBySlug: Record<string, { importLine: string; primitive: string }> = {
  "help-center-accordion": {
    importLine:
      'import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";',
    primitive: "Accordion",
  },
  "invoice-dispute-dialog": {
    importLine:
      'import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";',
    primitive: "AlertDialog",
  },
  "api-command-console": {
    importLine:
      'import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";',
    primitive: "Command",
  },
  "patient-intake-form": {
    importLine:
      'import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";',
    primitive: "Form",
  },
  "course-search-combobox": {
    importLine:
      'import { Command, CommandInput, CommandItem, CommandList } from "@/components/ui/command";',
    primitive: "Command",
  },
  "trip-date-picker": {
    importLine: 'import { Calendar } from "@/components/ui/calendar";',
    primitive: "Calendar",
  },
  "shipment-data-table": {
    importLine:
      'import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";',
    primitive: "Table",
  },
  "employee-directory-sidebar": {
    importLine:
      'import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";',
    primitive: "Sidebar",
  },
  "policy-comparison-pane": {
    importLine:
      'import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";',
    primitive: "ResizablePanelGroup",
  },
  "device-level-slider": {
    importLine: 'import { Slider } from "@/components/ui/slider";',
    primitive: "Slider",
  },
};

function adaptedImplementation(item: Phase3Blueprint, previewKey: VerifiedPreviewKey): string {
  const name = componentName(item.slug);
  const adapted = ossPrimitiveBySlug[item.slug]!;
  return `import { useState } from "react";
${adapted.importLine}

export function ${name}() {
  const [active, setActive] = useState(false);
  const actionText = ${quoted(item.action)};

  return (
    <section data-fabrik-preview=${quoted(previewKey)} data-adapted-primitive=${quoted(adapted.primitive)} className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-4 text-slate-950 shadow-sm">
      <h2 className="text-base font-semibold">${item.name}</h2>
      <p className="mt-1 text-sm text-slate-600">${item.spec}</p>
      <${adapted.primitive} className="mt-4" />
      <button type="button" aria-pressed={active} onClick={() => setActive((value) => !value)} className="mt-4 min-h-11 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 motion-reduce:transition-none">
        {actionText}
      </button>
      <output aria-live="polite" className="ms-3 text-xs text-slate-600">{active ? ${quoted(item.active)} : ${quoted(item.idle)}}</output>
    </section>
  );
}`;
}

export const PHASE_3_IMPLEMENTATIONS = Object.fromEntries(
  verifiedAssetBlueprintsPhase3.map((item) => {
    const previewKey = `verified:${item.category}:${item.slug}` as VerifiedPreviewKey;
    const code = PHASE_3_OSS_SOURCES[item.slug]
      ? adaptedImplementation(item, previewKey)
      : originalImplementation(item, previewKey);
    const sample: CodeSample = {
      framework: "react",
      label: "React + Tailwind",
      language: "tsx",
      code,
    };
    return [previewKey, sample];
  }),
) as Record<VerifiedPreviewKey, CodeSample>;
