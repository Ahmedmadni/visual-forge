import ts from "typescript";
import { componentAssets } from "../src/data/components";
import { PHASE_3_IMPLEMENTATIONS } from "../src/data/verified-implementations-phase3";
import { isVerifiedAsset } from "../src/domain/catalog/verified";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const verified = componentAssets.filter(isVerifiedAsset);
const implementations = new Map(
  Object.entries(PHASE_3_IMPLEMENTATIONS).map(([key, sample]) => [key, sample]),
);

for (const asset of verified) {
  const sample =
    asset.code?.find((entry) => entry.framework === "react") ??
    implementations.get(asset.verification.implementationKey ?? "");
  assert(sample, `${asset.id} has no resolvable React implementation`);
  assert(sample.language === "tsx", `${asset.id} implementation must be TSX`);
  assert(sample.code.includes("export function"), `${asset.id} has no exported React function`);
  assert(sample.code.includes("className="), `${asset.id} has no Tailwind implementation`);
  assert(sample.code.includes("onClick="), `${asset.id} has no real interaction`);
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

assert(verified.length === 300, `Expected 300 compiled verified samples, got ${verified.length}`);
assert(
  Object.keys(PHASE_3_IMPLEMENTATIONS).length === 100,
  "Phase 3 must expose exactly 100 lazy implementation samples",
);
assert(
  new Set(Object.values(PHASE_3_IMPLEMENTATIONS).map((sample) => sample.code)).size === 100,
  "Every Phase 3 implementation sample must be dedicated and unique",
);

console.log(`Parsed ${verified.length} React + Tailwind implementation samples (100 lazy).`);
