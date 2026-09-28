import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const assetDirectory = ".output/public/assets";
const files = readdirSync(assetDirectory);
const entryFiles = files.filter((file) => /^index-[^.]+\.js$/.test(file));
assert(entryFiles.length === 1, `Expected one client entry chunk, found ${entryFiles.length}`);

const entryPath = join(assetDirectory, entryFiles[0]!);
const entryBytes = statSync(entryPath).size;
assert(entryBytes < 860_000, `Client entry chunk regressed to ${entryBytes} bytes`);

const conceptChunk = files.find((file) => /^generated-concepts-[^.]+\.js$/.test(file));
assert(conceptChunk, "Generated concepts must be isolated from the client entry");
assert(
  statSync(join(assetDirectory, conceptChunk)).size < 50_000,
  "Concept chunk is unexpectedly large",
);

for (const phase of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]) {
  const manifest = files.find(
    (file) => file.startsWith(`verified-manifest-phase${phase}-`) && file.endsWith(".js"),
  );
  assert(manifest, `Phase ${phase} metadata has no dedicated cacheable chunk`);
  assert(
    statSync(join(assetDirectory, manifest)).size < 80_000,
    `Phase ${phase} metadata chunk regressed`,
  );
}
const audioManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11b-") && file.endsWith(".js"),
);
assert(audioManifest, "Phase 11b metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, audioManifest)).size < 80_000,
  "Phase 11b metadata chunk regressed",
);
const botanicalManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11c-") && file.endsWith(".js"),
);
assert(botanicalManifest, "Phase 11c metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, botanicalManifest)).size < 80_000,
  "Phase 11c metadata chunk regressed",
);
const observatoryManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11d-") && file.endsWith(".js"),
);
assert(observatoryManifest, "Phase 11d metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, observatoryManifest)).size < 80_000,
  "Phase 11d metadata chunk regressed",
);
const archaeologyManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11e-") && file.endsWith(".js"),
);
assert(archaeologyManifest, "Phase 11e metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, archaeologyManifest)).size < 80_000,
  "Phase 11e metadata chunk regressed",
);
const geologyManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11f-") && file.endsWith(".js"),
);
const filmManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11g-") && file.endsWith(".js"),
);
const liveEventManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11h-") && file.endsWith(".js"),
);
const shelterManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11i-") && file.endsWith(".js"),
);
const museumManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11j-") && file.endsWith(".js"),
);
assert(museumManifest, "Phase 11j metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, museumManifest)).size < 80_000,
  "Phase 11j metadata chunk regressed",
);
const localizationManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11k-") && file.endsWith(".js"),
);
const garmentManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11l-") && file.endsWith(".js"),
);
assert(garmentManifest, "Phase 11l metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, garmentManifest)).size < 80_000,
  "Phase 11l metadata chunk regressed",
);
const publishingManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11m-") && file.endsWith(".js"),
);
assert(publishingManifest, "Phase 11m metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, publishingManifest)).size < 80_000,
  "Phase 11m metadata chunk regressed",
);
const seedProductionManifest = files.find(
  (file) => file.startsWith("verified-manifest-phase11n-") && file.endsWith(".js"),
);
assert(seedProductionManifest, "Phase 11n metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, seedProductionManifest)).size < 80_000,
  "Phase 11n metadata chunk regressed",
);
assert(localizationManifest, "Phase 11k metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, localizationManifest)).size < 80_000,
  "Phase 11k metadata chunk regressed",
);
assert(shelterManifest, "Phase 11i metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, shelterManifest)).size < 80_000,
  "Phase 11i metadata chunk regressed",
);
assert(liveEventManifest, "Phase 11h metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, liveEventManifest)).size < 80_000,
  "Phase 11h metadata chunk regressed",
);
assert(filmManifest, "Phase 11g metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, filmManifest)).size < 80_000,
  "Phase 11g metadata chunk regressed",
);
assert(geologyManifest, "Phase 11f metadata has no dedicated cacheable chunk");
assert(
  statSync(join(assetDirectory, geologyManifest)).size < 80_000,
  "Phase 11f metadata chunk regressed",
);

for (const phase of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]) {
  assert(
    files.some(
      (file) => file.startsWith(`verified-implementations-phase${phase}-`) && file.endsWith(".js"),
    ),
    `Phase ${phase} implementation samples are not isolated in a lazy chunk`,
  );
}
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11b-") && file.endsWith(".js"),
  ),
  "Phase 11b implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11c-") && file.endsWith(".js"),
  ),
  "Phase 11c implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11d-") && file.endsWith(".js"),
  ),
  "Phase 11d implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11e-") && file.endsWith(".js"),
  ),
  "Phase 11e implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11f-") && file.endsWith(".js"),
  ),
  "Phase 11f implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11g-") && file.endsWith(".js"),
  ),
  "Phase 11g implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11h-") && file.endsWith(".js"),
  ),
  "Phase 11h implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11i-") && file.endsWith(".js"),
  ),
  "Phase 11i implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11j-") && file.endsWith(".js"),
  ),
  "Phase 11j implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11k-") && file.endsWith(".js"),
  ),
  "Phase 11k implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11l-") && file.endsWith(".js"),
  ),
  "Phase 11l implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11m-") && file.endsWith(".js"),
  ),
  "Phase 11m implementation samples are not isolated in a lazy chunk",
);
assert(
  files.some(
    (file) => file.startsWith("verified-implementations-phase11n-") && file.endsWith(".js"),
  ),
  "Phase 11n implementation samples are not isolated in a lazy chunk",
);
const entrySource = readFileSync(entryPath, "utf8");
assert(
  !entrySource.includes("export function AsyncSubmitButton"),
  "Phase 1 code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function CartItemManager"),
  "Phase 2 code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function HelpCenterAccordion"),
  "Phase 3 code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function VendorOnboardingWorkspace"),
  "Phase 4 code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function PropertySearchWorkspace"),
  "Phase 5 code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function PermitApplicationIntake"),
  "Phase 6 code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function BerthWindowCoordinator"),
  "Phase 7 code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function CashPositionWorkbench"),
  "Phase 8 code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function RailServiceControlDesk"),
  "Phase 9 code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function DentalAppointmentTriage"),
  "Phase 10 code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function ReadingRoomSeatBooking"),
  "Phase 11 code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function MultitrackSessionTimeline"),
  "Phase 11b code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function SeedViabilityAssay"),
  "Phase 11c code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function ObservatoryNightPlanner"),
  "Phase 11d code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function ExcavationContextSheet"),
  "Phase 11e code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function StratigraphicSectionLogger"),
  "Phase 11f code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function SceneBreakdownBoard"),
  "Phase 11g code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function VenueLoadInSlots"),
  "Phase 11h code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function IntakeTriageQueue"),
  "Phase 11i code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function IncomingCrateAcclimation"),
  "Phase 11j code leaked into the client entry chunk",
);
assert(
  !entrySource.includes("export function TerminologyDecisionLedger"),
  "Phase 11k code leaked into the client entry chunk",
);

const phase3Baseline = 1_331_440;
const reduction = Math.round((1 - entryBytes / phase3Baseline) * 1000) / 10;
console.log(
  `Client entry is ${entryBytes} bytes (${reduction}% below the Phase 3 baseline); concepts and verified manifests remain in dedicated chunks.`,
);
