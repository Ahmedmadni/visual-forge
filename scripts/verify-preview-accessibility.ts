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
import { verifiedAssetsPhase11o } from "../src/data/verified-assets-phase11o";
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
import { VERIFIED_PREVIEW_REGISTRY } from "../src/data/verified-preview-registry";
import { isVerifiedAsset } from "../src/domain/catalog/verified";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const verified = componentAssets.filter(isVerifiedAsset);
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
      verifiedAssetsPhase11o.length,
  `Unexpected verified asset total: ${verified.length}`,
);
assert(verifiedAssets.length === 100, "Phase 1 must remain exactly 100 assets");
assert(verifiedAssetsPhase2.length === 100, "Phase 2 must remain exactly 100 assets");
assert(verifiedAssetsPhase3.length === 100, "Phase 3 must remain exactly 100 assets");
assert(verifiedAssetsPhase4.length === 100, "Phase 4 must remain exactly 100 assets");
assert(verifiedAssetsPhase5.length === 100, "Phase 5 must remain exactly 100 assets");
assert(verifiedAssetsPhase6.length === 100, "Phase 6 must remain exactly 100 assets");
assert(verifiedAssetsPhase7.length === 100, "Phase 7 must remain exactly 100 assets");
assert(verifiedAssetsPhase8.length === 100, "Phase 8 must remain exactly 100 assets");
assert(verifiedAssetsPhase9.length === 100, "Phase 9 must remain exactly 100 assets");
assert(verifiedAssetsPhase10.length === 100, "Phase 10 must remain exactly 100 assets");
assert(verifiedAssetsPhase11.length === 10, "Phase 11 library batch must contain ten assets");
assert(verifiedAssetsPhase11b.length === 10, "Phase 11b audio batch must contain ten assets");
assert(verifiedAssetsPhase11c.length === 10, "Phase 11c botanical batch must contain ten assets");
assert(verifiedAssetsPhase11d.length === 10, "Phase 11d observatory batch must contain ten assets");
assert(verifiedAssetsPhase11e.length === 10, "Phase 11e archaeology batch must contain ten assets");
assert(verifiedAssetsPhase11f.length === 10, "Phase 11f geology batch must contain ten assets");
assert(verifiedAssetsPhase11g.length === 10, "Phase 11g film batch must contain ten assets");
assert(verifiedAssetsPhase11h.length === 10, "Phase 11h live-event batch must contain ten assets");
assert(verifiedAssetsPhase11i.length === 10, "Phase 11i shelter batch must contain ten assets");
assert(verifiedAssetsPhase11j.length === 10, "Phase 11j museum batch must contain ten assets");
assert(
  verifiedAssetsPhase11k.length === 10,
  "Phase 11k localization batch must contain ten assets",
);
assert(verifiedAssetsPhase11l.length === 10, "Phase 11l garment batch must contain ten assets");
assert(verifiedAssetsPhase11m.length === 10, "Phase 11m publishing batch must contain ten assets");
assert(verifiedAssetsPhase11o.length === 10, "Phase 11o theatre batch must contain ten assets");

const phaseChecks = [
  { assets: verifiedAssets, implementation: getPhase1Implementation, evidence: "phase-1-smoke" },
  {
    assets: verifiedAssetsPhase2,
    implementation: getPhase2Implementation,
    evidence: "phase-2-browser-a11y",
  },
  {
    assets: verifiedAssetsPhase3,
    implementation: getPhase3Implementation,
    evidence: "phase-3-browser-a11y",
  },
  {
    assets: verifiedAssetsPhase4,
    implementation: getPhase4Implementation,
    evidence: "phase-4-browser-a11y",
  },
  {
    assets: verifiedAssetsPhase5,
    implementation: getPhase5Implementation,
    evidence: "phase-5-browser-a11y",
  },
  {
    assets: verifiedAssetsPhase6,
    implementation: getPhase6Implementation,
    evidence: "phase-6-browser-a11y",
  },
  {
    assets: verifiedAssetsPhase7,
    implementation: getPhase7Implementation,
    evidence: "phase-7-browser-a11y",
  },
  {
    assets: verifiedAssetsPhase8,
    implementation: getPhase8Implementation,
    evidence: "phase-8-browser-a11y",
  },
  {
    assets: verifiedAssetsPhase9,
    implementation: getPhase9Implementation,
    evidence: "phase-9-browser-a11y",
  },
  {
    assets: verifiedAssetsPhase10,
    implementation: getPhase10Implementation,
    evidence: "phase-10-browser-a11y",
  },
] as const;

for (const phase of phaseChecks) {
  for (const asset of phase.assets) {
    const sample = phase.implementation(asset.preview)?.code ?? "";
    assert(sample.includes("min-h-11"), `${asset.id} has no 44px-equivalent primary target`);
    assert(sample.includes("focus-visible:"), `${asset.id} has no visible keyboard focus style`);
    assert(/aria-(label|pressed|live)=/.test(sample), `${asset.id} has no programmatic state`);
    assert(sample.includes('aria-live="polite"'), `${asset.id} has no state announcement channel`);
    assert(
      sample.includes("motion-reduce:"),
      `${asset.id} does not encode reduced-motion behavior`,
    );
    assert(
      asset.verification.evidence.some((evidence) => evidence.validator === phase.evidence),
      `${asset.id} is missing ${phase.evidence} evidence`,
    );
  }
}

const loader = readFileSync("src/components/library/VerifiedAssetPreviewLoader.tsx", "utf8");
assert(loader.includes("lazy(() =>"), "Verified previews must be loaded lazily");
assert(loader.includes("Suspense"), "Lazy previews must expose a stable loading state");
assert(
  loader.includes("motion-reduce:animate-none"),
  "Preview fallback must respect reduced motion",
);

const implementationRegistry = readFileSync("src/data/verified-implementation-registry.ts", "utf8");
for (const phase of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
  assert(
    implementationRegistry.includes(`import("./verified-implementations-phase${phase}")`),
    `Phase ${phase} code samples are not dynamically imported`,
  );
}
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11")'),
  "Phase 11 code loader must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11b")'),
  "Phase 11b code loader must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11c")'),
  "Phase 11c code loader must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11d")'),
  "Phase 11d code loader must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11e")'),
  "Phase 11e code loader must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11f")'),
  "Phase 11f code loader must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11g")'),
  "Phase 11g code loader must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11h")'),
  "Phase 11h code loader must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11i")'),
  "Phase 11i code loader must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11j")'),
  "Phase 11j code loader must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11k")'),
  "Phase 11k code loader must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11l")'),
  "Phase 11l implementations must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11m")'),
  "Phase 11m implementations must remain lazy",
);
assert(
  implementationRegistry.includes('import("./verified-implementations-phase11o")'),
  "Phase 11o implementations must remain lazy",
);
const codePanel = readFileSync("src/components/library/VerifiedCodePanel.tsx", "utf8");
assert(codePanel.includes("setSamples(null)"), "Code panel must clear stale code between assets");

for (const file of [
  "src/components/library/VerifiedAssetPreview.tsx",
  "src/components/library/Phase2VerifiedAssetPreview.tsx",
  "src/components/library/Phase3VerifiedAssetPreview.tsx",
  "src/components/library/Phase4VerifiedAssetPreview.tsx",
  "src/components/library/Phase5VerifiedAssetPreview.tsx",
  "src/components/library/Phase6VerifiedAssetPreview.tsx",
  "src/components/library/Phase7VerifiedAssetPreview.tsx",
  "src/components/library/Phase8VerifiedAssetPreview.tsx",
  "src/components/library/Phase9VerifiedAssetPreview.tsx",
  "src/components/library/Phase10VerifiedAssetPreview.tsx",
]) {
  const source = readFileSync(file, "utf8");
  assert(source.includes("data-verified-preview"), `${file} is not tied to verified preview keys`);
  assert(source.includes("motion-reduce:"), `${file} has no reduced-motion override`);
  assert(/aria-|role=/.test(source), `${file} has no accessibility semantics`);
  assert(/min-h-11|size-11/.test(source), `${file} has no touch-sized interaction`);
}

const phase11Wrapper = readFileSync(
  "src/components/library/Phase11VerifiedAssetPreview.tsx",
  "utf8",
);
assert(
  phase11Wrapper.includes("data-verified-preview"),
  "Phase 11 preview wrapper is missing the preview key",
);
assert(
  phase11Wrapper.includes("motion-reduce:"),
  "Phase 11 preview wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(
    source.includes("min-h-11") || source.includes("min-h-14"),
    `${asset.id} has no touch-sized control`,
  );
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(source.includes('aria-live="polite"'), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11bWrapper = readFileSync(
  "src/components/library/Phase11bVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11bWrapper.includes("data-verified-preview"), "Phase 11b wrapper lacks a preview key");
assert(
  phase11bWrapper.includes("motion-reduce:"),
  "Phase 11b wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11b) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11b/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(/min-h-(11|12|14|16)/.test(source), `${asset.id} has no touch-sized control`);
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(source.includes('aria-live="polite"'), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11cWrapper = readFileSync(
  "src/components/library/Phase11cVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11cWrapper.includes("data-verified-preview"), "Phase 11c wrapper lacks a preview key");
assert(
  phase11cWrapper.includes("motion-reduce:"),
  "Phase 11c wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11c) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11c/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(/min-h-(11|12|14|16|20|24|32)/.test(source), `${asset.id} has no touch-sized control`);
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(source.includes('aria-live="polite"'), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11dWrapper = readFileSync(
  "src/components/library/Phase11dVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11dWrapper.includes("data-verified-preview"), "Phase 11d wrapper lacks a preview key");
assert(
  phase11dWrapper.includes("motion-reduce:"),
  "Phase 11d wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11d) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11d/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(/min-h-(11|12|14|16|20|24|32|36)/.test(source), `${asset.id} has no touch-sized control`);
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(/aria-live="(polite|assertive)"/.test(source), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11eWrapper = readFileSync(
  "src/components/library/Phase11eVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11eWrapper.includes("data-verified-preview"), "Phase 11e wrapper lacks a preview key");
assert(
  phase11eWrapper.includes("motion-reduce:"),
  "Phase 11e wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11e) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11e/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview=${JSON.stringify(asset.preview)}`),
    `${asset.id} exact preview source is not tied to its registry key`,
  );
  assert(source.includes('dir="rtl"'), `${asset.id} must preserve Arabic RTL semantics`);
  assert(source.includes('aria-live="polite"'), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11fWrapper = readFileSync(
  "src/components/library/Phase11fVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11fWrapper.includes("data-verified-preview"), "Phase 11f wrapper lacks a preview key");
assert(
  phase11fWrapper.includes("motion-reduce:"),
  "Phase 11f wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11f) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11f/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(/min-h-(11|12|14|16|20|24|32|36)/.test(source), `${asset.id} has no touch-sized control`);
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(/aria-live="(polite|assertive)"/.test(source), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11gWrapper = readFileSync(
  "src/components/library/Phase11gVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11gWrapper.includes("data-verified-preview"), "Phase 11g wrapper lacks a preview key");
assert(
  phase11gWrapper.includes("motion-reduce:"),
  "Phase 11g wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11g) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11g/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(/min-h-(11|12|14|16|20|24|32|36)/.test(source), `${asset.id} has no touch-sized control`);
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(/aria-live="(polite|assertive)"/.test(source), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11hWrapper = readFileSync(
  "src/components/library/Phase11hVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11hWrapper.includes("data-verified-preview"), "Phase 11h wrapper lacks a preview key");
assert(
  phase11hWrapper.includes("motion-reduce:"),
  "Phase 11h wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11h) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11h/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(/min-h-(11|12|14|16|20|24|32|36)/.test(source), `${asset.id} has no touch-sized control`);
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(/aria-live="(polite|assertive)"/.test(source), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11iWrapper = readFileSync(
  "src/components/library/Phase11iVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11iWrapper.includes("data-verified-preview"), "Phase 11i wrapper lacks a preview key");
assert(
  phase11iWrapper.includes("motion-reduce:"),
  "Phase 11i wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11i) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11i/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(/min-h-(11|12|14|16|20|24|32|36)/.test(source), `${asset.id} has no touch-sized control`);
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(/aria-live="(polite|assertive)"/.test(source), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11jWrapper = readFileSync(
  "src/components/library/Phase11jVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11jWrapper.includes("data-verified-preview"), "Phase 11j wrapper lacks a preview key");
assert(
  phase11jWrapper.includes("motion-reduce:"),
  "Phase 11j wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11j) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11j/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(/min-h-(11|12|14|16|20|24|32|36)/.test(source), `${asset.id} has no touch-sized control`);
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(/aria-live="(polite|assertive)"/.test(source), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11kWrapper = readFileSync(
  "src/components/library/Phase11kVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11kWrapper.includes("data-verified-preview"), "Phase 11k wrapper lacks a preview key");
assert(
  phase11kWrapper.includes("motion-reduce:"),
  "Phase 11k wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11k) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11k/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(/min-h-(11|12|14|16|20|24|32|36)/.test(source), `${asset.id} has no touch-sized control`);
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(/aria-live="(polite|assertive)"/.test(source), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11lWrapper = readFileSync(
  "src/components/library/Phase11lVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11lWrapper.includes("data-verified-preview"), "Phase 11l wrapper lacks a preview key");
assert(
  phase11lWrapper.includes("motion-reduce:"),
  "Phase 11l wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11l) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11l/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(/min-h-(11|12|14|16|20|24|32|36)/.test(source), `${asset.id} has no touch-sized control`);
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(/aria-live="(polite|assertive)"/.test(source), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11mWrapper = readFileSync(
  "src/components/library/Phase11mVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11mWrapper.includes("data-verified-preview"), "Phase 11m wrapper lacks a preview key");
assert(
  phase11mWrapper.includes("motion-reduce:"),
  "Phase 11m wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11m) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11m/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(
    /min-h-(11|12|14|16|20|24|32|36|52)/.test(source),
    `${asset.id} has no touch-sized control`,
  );
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(/aria-live="(polite|assertive)"/.test(source), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

const phase11oWrapper = readFileSync(
  "src/components/library/Phase11oVerifiedAssetPreview.tsx",
  "utf8",
);
assert(phase11oWrapper.includes("data-verified-preview"), "Phase 11o wrapper lacks a preview key");
assert(
  phase11oWrapper.includes("motion-reduce:"),
  "Phase 11o wrapper lacks reduced-motion support",
);
for (const asset of verifiedAssetsPhase11o) {
  const file = asset.slug
    .split("-")
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");
  const source = readFileSync(`src/components/verified/phase11o/${file}.tsx`, "utf8");
  assert(
    source.includes(`data-fabrik-preview="${asset.preview}"`),
    `${asset.id} source and preview do not match`,
  );
  assert(
    /min-h-(11|12|14|16|20|24|32|36|52)/.test(source),
    `${asset.id} has no touch-sized control`,
  );
  assert(
    source.includes("focus-visible:") || source.includes("focus-within:"),
    `${asset.id} has no keyboard focus style`,
  );
  assert(/aria-live="(polite|assertive)"/.test(source), `${asset.id} has no announced state`);
  assert(source.includes("motion-reduce:"), `${asset.id} lacks reduced-motion support`);
}

assert(
  Object.keys(VERIFIED_PREVIEW_REGISTRY).length === verified.length,
  "Every verified asset must retain exactly one registered preview",
);

console.log(
  `Verified accessibility contracts and lazy implementation loading for ${verified.length} assets.`,
);
