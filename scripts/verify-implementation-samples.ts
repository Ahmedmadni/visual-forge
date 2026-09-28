import ts from "typescript";
import { readFileSync } from "node:fs";
import { componentAssets } from "../src/data/components";
import { verifiedAssets } from "../src/data/verified-assets";
import { verifiedAssetsPhase2 } from "../src/data/verified-assets-phase2";
import { verifiedAssetsPhase3 } from "../src/data/verified-assets-phase3";
import { verifiedAssetsPhase4 } from "../src/data/verified-assets-phase4";
import { verifiedAssetsPhase5 } from "../src/data/verified-assets-phase5";
import { verifiedAssetsPhase6 } from "../src/data/verified-assets-phase6";
import { verifiedAssetsPhase7 } from "../src/data/verified-assets-phase7";
import { verifiedAssetsPhase8 } from "../src/data/verified-assets-phase8";
import { verifiedAssetsPhase9 } from "../src/data/verified-assets-phase9";
import { verifiedAssetsPhase10 } from "../src/data/verified-assets-phase10";
import { verifiedAssetsPhase11 } from "../src/data/verified-assets-phase11";
import { verifiedAssetsPhase11b } from "../src/data/verified-assets-phase11b";
import { verifiedAssetsPhase11c } from "../src/data/verified-assets-phase11c";
import { verifiedAssetsPhase11d } from "../src/data/verified-assets-phase11d";
import { verifiedAssetsPhase11e } from "../src/data/verified-assets-phase11e";
import { verifiedAssetsPhase11f } from "../src/data/verified-assets-phase11f";
import { verifiedAssetsPhase11g } from "../src/data/verified-assets-phase11g";
import { verifiedAssetsPhase11h } from "../src/data/verified-assets-phase11h";
import { verifiedAssetsPhase11i } from "../src/data/verified-assets-phase11i";
import { verifiedAssetsPhase11j } from "../src/data/verified-assets-phase11j";
import { verifiedAssetsPhase11k } from "../src/data/verified-assets-phase11k";
import { verifiedAssetsPhase11l } from "../src/data/verified-assets-phase11l";
import { verifiedAssetsPhase11m } from "../src/data/verified-assets-phase11m";
import { verifiedAssetsPhase11n } from "../src/data/verified-assets-phase11n";
import { getPhase1Implementation } from "../src/data/verified-implementations-phase1";
import { getPhase2Implementation } from "../src/data/verified-implementations-phase2";
import { getPhase3Implementation } from "../src/data/verified-implementations-phase3";
import { getPhase4Implementation } from "../src/data/verified-implementations-phase4";
import { getPhase5Implementation } from "../src/data/verified-implementations-phase5";
import { getPhase6Implementation } from "../src/data/verified-implementations-phase6";
import { getPhase7Implementation } from "../src/data/verified-implementations-phase7";
import { getPhase8Implementation } from "../src/data/verified-implementations-phase8";
import { getPhase9Implementation } from "../src/data/verified-implementations-phase9";
import { getPhase10Implementation } from "../src/data/verified-implementations-phase10";
import { isVerifiedAsset } from "../src/domain/catalog/verified";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const verified = componentAssets.filter(isVerifiedAsset);
const phase11Samples = verifiedAssetsPhase11.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11bSamples = verifiedAssetsPhase11b.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11b/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11cSamples = verifiedAssetsPhase11c.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11c/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11dSamples = verifiedAssetsPhase11d.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11d/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11eSamples = verifiedAssetsPhase11e.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11e/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11fSamples = verifiedAssetsPhase11f.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11f/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11gSamples = verifiedAssetsPhase11g.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11g/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11hSamples = verifiedAssetsPhase11h.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11h/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11iSamples = verifiedAssetsPhase11i.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11i/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11jSamples = verifiedAssetsPhase11j.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11j/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11kSamples = verifiedAssetsPhase11k.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11k/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11lSamples = verifiedAssetsPhase11l.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11l/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11mSamples = verifiedAssetsPhase11m.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11m/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const phase11nSamples = verifiedAssetsPhase11n.map((asset) => {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const code = readFileSync(`src/components/verified/phase11n/${file}.tsx`, "utf8");
  return [
    asset.preview,
    { framework: "react" as const, label: "React + Tailwind", language: "tsx", code },
  ] as const;
});
const implementations = new Map([
  ...verifiedAssets.map(
    (asset) => [asset.preview, getPhase1Implementation(asset.preview)] as const,
  ),
  ...verifiedAssetsPhase2.map(
    (asset) => [asset.preview, getPhase2Implementation(asset.preview)] as const,
  ),
  ...verifiedAssetsPhase3.map(
    (asset) => [asset.preview, getPhase3Implementation(asset.preview)] as const,
  ),
  ...verifiedAssetsPhase4.map(
    (asset) => [asset.preview, getPhase4Implementation(asset.preview)] as const,
  ),
  ...verifiedAssetsPhase5.map(
    (asset) => [asset.preview, getPhase5Implementation(asset.preview)] as const,
  ),
  ...verifiedAssetsPhase6.map(
    (asset) => [asset.preview, getPhase6Implementation(asset.preview)] as const,
  ),
  ...verifiedAssetsPhase7.map(
    (asset) => [asset.preview, getPhase7Implementation(asset.preview)] as const,
  ),
  ...verifiedAssetsPhase8.map(
    (asset) => [asset.preview, getPhase8Implementation(asset.preview)] as const,
  ),
  ...verifiedAssetsPhase9.map(
    (asset) => [asset.preview, getPhase9Implementation(asset.preview)] as const,
  ),
  ...verifiedAssetsPhase10.map(
    (asset) => [asset.preview, getPhase10Implementation(asset.preview)] as const,
  ),
  ...phase11Samples,
  ...phase11bSamples,
  ...phase11cSamples,
  ...phase11dSamples,
  ...phase11eSamples,
  ...phase11fSamples,
  ...phase11gSamples,
  ...phase11hSamples,
  ...phase11iSamples,
  ...phase11jSamples,
  ...phase11kSamples,
  ...phase11lSamples,
  ...phase11mSamples,
  ...phase11nSamples,
]);

for (const asset of verified) {
  assert(asset.code === undefined, `${asset.id} leaks code into the eager catalog payload`);
  const sample = implementations.get(asset.verification.implementationKey ?? "");
  assert(sample, `${asset.id} has no resolvable React implementation`);
  assert(sample.language === "tsx", `${asset.id} implementation must be TSX`);
  assert(sample.code.includes("export function"), `${asset.id} has no exported React function`);
  assert(sample.code.includes("className="), `${asset.id} has no Tailwind implementation`);
  assert(/on(?:Click|Submit|Change)=/.test(sample.code), `${asset.id} has no real interaction`);
  assert(sample.code.includes(asset.preview), `${asset.id} sample is not tied to its preview key`);

  const result = ts.transpileModule(sample.code, {
    fileName: `${asset.slug}.tsx`,
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
    },
    reportDiagnostics: true,
  });
  const errors = (result.diagnostics ?? []).filter(
    (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
  );
  assert(
    errors.length === 0,
    `${asset.id} has invalid TSX: ${errors.map((error) => ts.flattenDiagnosticMessageText(error.messageText, " ")).join("; ")}`,
  );
}

assert(
  verified.length ===
    1000 +
      verifiedAssetsPhase11.length +
      verifiedAssetsPhase11b.length +
      verifiedAssetsPhase11c.length +
      verifiedAssetsPhase11d.length +
      verifiedAssetsPhase11e.length +
      verifiedAssetsPhase11f.length +
      verifiedAssetsPhase11g.length +
      verifiedAssetsPhase11h.length +
      verifiedAssetsPhase11i.length +
      verifiedAssetsPhase11j.length +
      verifiedAssetsPhase11k.length +
      verifiedAssetsPhase11l.length +
      verifiedAssetsPhase11m.length +
      verifiedAssetsPhase11n.length,
  `Unexpected compiled verified sample count: ${verified.length}`,
);
assert(
  verifiedAssets.every((asset) => Boolean(getPhase1Implementation(asset.preview))),
  "Phase 1 must expose exactly 100 lazy implementation samples",
);
assert(
  verifiedAssetsPhase2.every((asset) => Boolean(getPhase2Implementation(asset.preview))),
  "Phase 2 must expose exactly 100 lazy implementation samples",
);
assert(
  verifiedAssetsPhase3.every((asset) => Boolean(getPhase3Implementation(asset.preview))),
  "Phase 3 must expose exactly 100 lazy implementation samples",
);
assert(
  verifiedAssetsPhase4.every((asset) => Boolean(getPhase4Implementation(asset.preview))),
  "Phase 4 must expose exactly 100 lazy implementation samples",
);
assert(
  verifiedAssetsPhase5.every((asset) => Boolean(getPhase5Implementation(asset.preview))),
  "Phase 5 must expose exactly 100 lazy implementation samples",
);
assert(
  verifiedAssetsPhase6.every((asset) => Boolean(getPhase6Implementation(asset.preview))),
  "Phase 6 must expose exactly 100 lazy implementation samples",
);
assert(
  verifiedAssetsPhase7.every((asset) => Boolean(getPhase7Implementation(asset.preview))),
  "Phase 7 must expose exactly 100 lazy implementation samples",
);
assert(
  verifiedAssetsPhase8.every((asset) => Boolean(getPhase8Implementation(asset.preview))),
  "Phase 8 must expose exactly 100 lazy implementation samples",
);
assert(
  verifiedAssetsPhase9.every((asset) => Boolean(getPhase9Implementation(asset.preview))),
  "Phase 9 must expose exactly 100 lazy implementation samples",
);
assert(
  verifiedAssetsPhase10.every((asset) => Boolean(getPhase10Implementation(asset.preview))),
  "Phase 10 must expose exactly 100 lazy implementation samples",
);
assert(
  phase11Samples.length === 10,
  "Phase 11 library batch must expose ten exact preview sources",
);
assert(
  phase11bSamples.length === 10,
  "Phase 11b audio batch must expose ten exact preview sources",
);
assert(
  phase11cSamples.length === 10,
  "Phase 11c botanical batch must expose ten exact preview sources",
);
assert(
  phase11dSamples.length === 10,
  "Phase 11d observatory batch must expose ten exact preview sources",
);
assert(
  phase11eSamples.length === 10,
  "Phase 11e archaeology batch must expose ten exact preview sources",
);
assert(
  phase11fSamples.length === 10,
  "Phase 11f geology batch must expose ten exact preview sources",
);
assert(
  phase11gSamples.length === 10,
  "Phase 11g film-production batch must expose ten exact preview sources",
);
assert(
  phase11hSamples.length === 10,
  "Phase 11h live-event batch must expose ten exact preview sources",
);
assert(
  phase11iSamples.length === 10,
  "Phase 11i emergency-shelter batch must expose ten exact preview sources",
);
assert(
  phase11jSamples.length === 10,
  "Phase 11j museum-logistics batch must expose ten exact preview sources",
);
assert(
  phase11kSamples.length === 10,
  "Phase 11k localization batch must expose ten exact preview sources",
);
assert(
  phase11lSamples.length === 10,
  "Phase 11l garment batch must expose ten exact preview sources",
);
assert(
  phase11mSamples.length === 10,
  "Phase 11m publishing batch must expose ten exact preview sources",
);
assert(
  phase11nSamples.length === 10,
  "Phase 11n seed-production batch must expose ten exact preview sources",
);
for (const asset of [
  ...verifiedAssetsPhase4,
  ...verifiedAssetsPhase5,
  ...verifiedAssetsPhase6,
  ...verifiedAssetsPhase7,
  ...verifiedAssetsPhase8,
  ...verifiedAssetsPhase9,
  ...verifiedAssetsPhase10,
]) {
  const sample = asset.tags.includes("phase-10")
    ? getPhase10Implementation(asset.preview)
    : asset.tags.includes("phase-9")
      ? getPhase9Implementation(asset.preview)
      : asset.tags.includes("phase-8")
        ? getPhase8Implementation(asset.preview)
        : asset.tags.includes("phase-7")
          ? getPhase7Implementation(asset.preview)
          : asset.tags.includes("phase-6")
            ? getPhase6Implementation(asset.preview)
            : asset.tags.includes("phase-5")
              ? getPhase5Implementation(asset.preview)
              : getPhase4Implementation(asset.preview);
  assert(sample, `${asset.id} is missing its copy-ready Phase 4 implementation`);
  assert(
    !/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code),
    `${asset.id} contains unfinished implementation markers`,
  );
  assert(
    !sample.code.includes('from "@/'),
    `${asset.id} depends on an undeclared project-local import`,
  );
  assert(
    sample.code.includes("data-fabrik-preview"),
    `${asset.id} implementation is not tied to the visible preview`,
  );
  assert(
    sample.code.includes('aria-live="polite"'),
    `${asset.id} implementation is missing state announcement`,
  );
  assert(
    sample.code.includes("motion-reduce:"),
    `${asset.id} implementation is missing reduced-motion support`,
  );
}
assert(
  new Set([...implementations.values()].map((sample) => sample?.code)).size === verified.length,
  "Every verified implementation sample must be dedicated and unique",
);

const oldSamples = [...implementations.values()].slice(
  0,
  verified.length -
    phase11Samples.length -
    phase11bSamples.length -
    phase11cSamples.length -
    phase11dSamples.length -
    phase11eSamples.length -
    phase11fSamples.length -
    phase11gSamples.length -
    phase11hSamples.length -
    phase11iSamples.length -
    phase11jSamples.length -
    phase11kSamples.length -
    phase11lSamples.length -
    phase11mSamples.length -
    phase11nSamples.length,
);
function jsxSkeleton(source: string): string {
  const ast = ts.createSourceFile(
    "preview.tsx",
    source,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  const nodes: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node))
      nodes.push(node.tagName.getText(ast));
    ts.forEachChild(node, visit);
  };
  visit(ast);
  return nodes.join("/");
}
const priorSkeletons = new Set(
  oldSamples.filter(Boolean).map((sample) => jsxSkeleton(sample!.code)),
);
const newSkeletons = phase11Samples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(newSkeletons).size === phase11Samples.length,
  "Phase 11 repeats a DOM skeleton internally",
);
for (const [index, [, sample]] of phase11Samples.entries()) {
  const asset = verifiedAssetsPhase11[index]!;
  assert(!priorSkeletons.has(newSkeletons[index]!), `${asset.id} repeats an earlier DOM skeleton`);
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}
const audioSkeletons = phase11bSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(audioSkeletons).size === phase11bSamples.length,
  "Phase 11b repeats a DOM skeleton internally",
);
const previousSkeletons = new Set([...priorSkeletons, ...newSkeletons]);
for (const [index, [, sample]] of phase11bSamples.entries()) {
  const asset = verifiedAssetsPhase11b[index]!;
  assert(
    !previousSkeletons.has(audioSkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}
const botanicalSkeletons = phase11cSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(botanicalSkeletons).size === phase11cSamples.length,
  "Phase 11c repeats a DOM skeleton internally",
);
const preBotanicalSkeletons = new Set([...previousSkeletons, ...audioSkeletons]);
for (const [index, [, sample]] of phase11cSamples.entries()) {
  const asset = verifiedAssetsPhase11c[index]!;
  assert(
    !preBotanicalSkeletons.has(botanicalSkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}
const observatorySkeletons = phase11dSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(observatorySkeletons).size === phase11dSamples.length,
  "Phase 11d repeats a DOM skeleton internally",
);
const preObservatorySkeletons = new Set([...preBotanicalSkeletons, ...botanicalSkeletons]);
for (const [index, [, sample]] of phase11dSamples.entries()) {
  const asset = verifiedAssetsPhase11d[index]!;
  assert(
    !preObservatorySkeletons.has(observatorySkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}
const archaeologySkeletons = phase11eSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(archaeologySkeletons).size === phase11eSamples.length,
  "Phase 11e repeats a DOM skeleton internally",
);
const preArchaeologySkeletons = new Set([...preObservatorySkeletons, ...observatorySkeletons]);
for (const [index, [, sample]] of phase11eSamples.entries()) {
  const asset = verifiedAssetsPhase11e[index]!;
  assert(
    !preArchaeologySkeletons.has(archaeologySkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  assert(ast.parseDiagnostics.length === 0, `${asset.id} failed independent TypeScript parsing`);
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}

const geologySkeletons = phase11fSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(geologySkeletons).size === phase11fSamples.length,
  "Phase 11f repeats a DOM skeleton internally",
);
const preGeologySkeletons = new Set([...preArchaeologySkeletons, ...archaeologySkeletons]);
for (const [index, [, sample]] of phase11fSamples.entries()) {
  const asset = verifiedAssetsPhase11f[index]!;
  assert(
    !preGeologySkeletons.has(geologySkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  assert(ast.parseDiagnostics.length === 0, `${asset.id} failed independent TypeScript parsing`);
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}

const filmSkeletons = phase11gSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(filmSkeletons).size === phase11gSamples.length,
  "Phase 11g repeats a DOM skeleton internally",
);
const preFilmSkeletons = new Set([...preGeologySkeletons, ...geologySkeletons]);
for (const [index, [, sample]] of phase11gSamples.entries()) {
  const asset = verifiedAssetsPhase11g[index]!;
  assert(
    !preFilmSkeletons.has(filmSkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  assert(ast.parseDiagnostics.length === 0, `${asset.id} failed independent TypeScript parsing`);
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}

const liveEventSkeletons = phase11hSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(liveEventSkeletons).size === phase11hSamples.length,
  "Phase 11h repeats a DOM skeleton internally",
);
const preLiveEventSkeletons = new Set([...preFilmSkeletons, ...filmSkeletons]);
for (const [index, [, sample]] of phase11hSamples.entries()) {
  const asset = verifiedAssetsPhase11h[index]!;
  assert(
    !preLiveEventSkeletons.has(liveEventSkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  assert(ast.parseDiagnostics.length === 0, `${asset.id} failed independent TypeScript parsing`);
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}

const shelterSkeletons = phase11iSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(shelterSkeletons).size === phase11iSamples.length,
  "Phase 11i repeats a DOM skeleton internally",
);
const preShelterSkeletons = new Set([...preLiveEventSkeletons, ...liveEventSkeletons]);
for (const [index, [, sample]] of phase11iSamples.entries()) {
  const asset = verifiedAssetsPhase11i[index]!;
  assert(
    !preShelterSkeletons.has(shelterSkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  assert(ast.parseDiagnostics.length === 0, `${asset.id} failed independent TypeScript parsing`);
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}

const museumSkeletons = phase11jSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(museumSkeletons).size === phase11jSamples.length,
  "Phase 11j repeats a DOM skeleton internally",
);
const preMuseumSkeletons = new Set([...preShelterSkeletons, ...shelterSkeletons]);
for (const [index, [, sample]] of phase11jSamples.entries()) {
  const asset = verifiedAssetsPhase11j[index]!;
  assert(
    !preMuseumSkeletons.has(museumSkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  assert(ast.parseDiagnostics.length === 0, `${asset.id} failed independent TypeScript parsing`);
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}

const localizationSkeletons = phase11kSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(localizationSkeletons).size === phase11kSamples.length,
  "Phase 11k repeats a DOM skeleton internally",
);
const preLocalizationSkeletons = new Set([...preMuseumSkeletons, ...museumSkeletons]);
for (const [index, [, sample]] of phase11kSamples.entries()) {
  const asset = verifiedAssetsPhase11k[index]!;
  assert(
    !preLocalizationSkeletons.has(localizationSkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  assert(ast.parseDiagnostics.length === 0, `${asset.id} failed independent TypeScript parsing`);
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}

const garmentSkeletons = phase11lSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(garmentSkeletons).size === phase11lSamples.length,
  "Phase 11l repeats a DOM skeleton internally",
);
const preGarmentSkeletons = new Set([...preLocalizationSkeletons, ...localizationSkeletons]);
for (const [index, [, sample]] of phase11lSamples.entries()) {
  const asset = verifiedAssetsPhase11l[index]!;
  assert(
    !preGarmentSkeletons.has(garmentSkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  assert(ast.parseDiagnostics.length === 0, `${asset.id} failed independent TypeScript parsing`);
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement)) {
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
    }
}

const publishingSkeletons = phase11mSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(publishingSkeletons).size === phase11mSamples.length,
  "Phase 11m repeats a DOM skeleton internally",
);
const prePublishingSkeletons = new Set([...preGarmentSkeletons, ...garmentSkeletons]);
for (const [index, [, sample]] of phase11mSamples.entries()) {
  const asset = verifiedAssetsPhase11m[index]!;
  assert(
    !prePublishingSkeletons.has(publishingSkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  assert(ast.parseDiagnostics.length === 0, `${asset.id} failed independent TypeScript parsing`);
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement))
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
}

const seedProductionSkeletons = phase11nSamples.map(([, sample]) => jsxSkeleton(sample.code));
assert(
  new Set(seedProductionSkeletons).size === phase11nSamples.length,
  "Phase 11n repeats a DOM skeleton internally",
);
const preSeedProductionSkeletons = new Set([...prePublishingSkeletons, ...publishingSkeletons]);
for (const [index, [, sample]] of phase11nSamples.entries()) {
  const asset = verifiedAssetsPhase11n[index]!;
  assert(
    !preSeedProductionSkeletons.has(seedProductionSkeletons[index]!),
    `${asset.id} repeats an earlier DOM skeleton`,
  );
  assert(!/\b(TODO|FIXME|PSEUDOCODE)\b/i.test(sample.code), `${asset.id} contains unfinished code`);
  const ast = ts.createSourceFile(
    `${asset.slug}.tsx`,
    sample.code,
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TSX,
  );
  assert(ast.parseDiagnostics.length === 0, `${asset.id} failed independent TypeScript parsing`);
  for (const statement of ast.statements)
    if (ts.isImportDeclaration(statement))
      assert(
        ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text === "react",
        `${asset.id} has an undeclared or project-local dependency`,
      );
}

console.log(`Parsed ${verified.length} lazy React + Tailwind implementation samples.`);
