import type { CodeSample, VerifiedPreviewKey } from "./types";

type ImplementationBlueprint = {
  slug: string;
  name: string;
  spec: string;
  action: string;
  idle: string;
  active: string;
};

const toComponentName = (slug: string) =>
  slug
    .split("-")
    .map((part) => `${part[0]!.toUpperCase()}${part.slice(1)}`)
    .join("");

export function buildVerifiedImplementation(
  item: ImplementationBlueprint,
  previewKey: VerifiedPreviewKey,
  semantic: "article" | "div" | "nav" | "section",
): CodeSample {
  const componentName = toComponentName(item.slug);
  const code = implementationSource(item, previewKey, semantic, componentName);
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}

function implementationSource(
  item: ImplementationBlueprint,
  previewKey: VerifiedPreviewKey,
  semantic: string,
  componentName: string,
) {
  return `import { useState } from "react";

export function ${componentName}() {
  const [status, setStatus] = useState(${JSON.stringify(item.idle)});

  return (
    <${semantic}
      data-fabrik-preview=${JSON.stringify(previewKey)}
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
      aria-label=${JSON.stringify(item.name)}
    >
      <h2 className="text-sm font-semibold text-slate-950">${item.name}</h2>
      <p className="mt-1 text-xs leading-5 text-slate-600">${item.spec}</p>
      <button
        type="button"
        onClick={() => setStatus(${JSON.stringify(item.active)})}
        className="mt-3 min-h-11 rounded-lg bg-slate-950 px-4 py-2 text-sm font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 motion-reduce:transition-none"
      >
        ${item.action}
      </button>
      <output aria-live="polite" className="ms-3 text-xs text-slate-600">{status}</output>
    </${semantic}>
  );
}`;
}
