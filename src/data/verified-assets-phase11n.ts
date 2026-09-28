import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

export const seedProductionBlueprints = [
  {
    slug: "variety-trial-fieldbook",
    name: "Variety Trial Fieldbook",
    job: "seed-variety-trial-observation",
    description:
      "Records replicated variety trials by plot, pedigree, treatment, crop stage, emergence, heading date, height, lodging, disease score, harvest weight, moisture, and field note evidence.",
    behavior:
      "Selecting a plot replaces the local observation panel while retaining the replication and field position.",
  },
  {
    slug: "isolation-pollination-plan",
    name: "Isolation Pollination Plan",
    job: "seed-isolation-pollination-control",
    description:
      "Plans controlled pollination with parent rows, flowering overlap, wind direction, isolation distance, border rows, pollen release, off-type removal, bagging, and crossing-window inspections.",
    behavior:
      "Selecting a boundary sector updates its local scouting instruction without changing the parent block.",
  },
  {
    slug: "germination-test-tray",
    name: "Germination Test Tray",
    job: "seed-germination-laboratory-count",
    description:
      "Counts a laboratory germination replicate by seed position, normal seedling, abnormal seedling, hard seed, fresh ungerminated seed, dead seed, test day, temperature, substrate, and analyst correction.",
    behavior:
      "Adding or correcting a normal seedling updates the local hundred-seed tray and derived result.",
  },
  {
    slug: "seed-purity-workbench",
    name: "Seed Purity Workbench",
    job: "seed-physical-purity-analysis",
    description:
      "Separates a working sample into pure seed, other crop seed, weed seed, and inert matter with weight reconciliation, species identification, count evidence, analyst identity, and certificate thresholds.",
    behavior:
      "Selecting a fraction updates its local mass percentage while preserving the reconciled sample weight.",
  },
  {
    slug: "breeder-generation-advance",
    name: "Breeder Generation Advance",
    job: "seed-breeding-generation-advancement",
    description:
      "Advances breeding material through filial generations using pedigree, family row, selection method, retained families, trait observations, disease nurseries, seed quantity, crossing history, and next-site assignment.",
    behavior:
      "Moving along the generation path updates the local selection decision without breaking family lineage.",
  },
  {
    slug: "seed-treatment-batch",
    name: "Seed Treatment Batch",
    job: "seed-treatment-batch-release",
    description:
      "Controls a treatment batch through seed weight, product lot, calibrated dose, slurry volume, coating coverage, dryer dwell, operator PPE, label claim, retained sample, and release authorization.",
    behavior:
      "Changing dose returns the local batch to hold; release records the currently calculated treatment rate.",
  },
  {
    slug: "conditioning-line-balance",
    name: "Conditioning Line Balance",
    job: "seed-conditioning-line-balancing",
    description:
      "Balances seed conditioning across pre-cleaner, screens, indent cylinder, gravity table, color sorter, treater, surge bins, throughput, clean-out loss, quality sampling, and bottleneck response.",
    behavior:
      "Selecting a station reveals its local throughput and loss constraint for the current lot.",
  },
  {
    slug: "certification-field-inspection",
    name: "Certification Field Inspection",
    job: "seed-certification-field-inspection",
    description:
      "Documents certification inspection by field identity, seed class, crop stage, isolation, field boundaries, volunteer plants, off-types, prohibited weeds, disease, previous crop, inspector evidence, and recommendation.",
    behavior:
      "Checking a field condition updates local certification readiness while leaving open findings visible.",
  },
  {
    slug: "bag-label-reconciliation",
    name: "Bag Label Reconciliation",
    job: "seed-packaging-label-reconciliation",
    description:
      "Reconciles filled seed bags against serialized certification labels, pack order, lot, variety, class, treatment statement, net weight, printer range, damaged labels, reprints, returns, and operator custody.",
    behavior:
      "Scanning a bag consumes the next local expected unit and reports any remaining label custody difference.",
  },
  {
    slug: "genebank-accession-release",
    name: "Genebank Accession Release",
    job: "seed-genebank-accession-distribution",
    description:
      "Releases genebank material by accession, storage packet, viability, available count, safety duplicate, material-transfer terms, phytosanitary restriction, requester purpose, regeneration threshold, and protected base sample.",
    behavior:
      "Selecting a distribution packet updates only its local allocation while preserving the protected accession balance.",
  },
] as const;

export const verifiedAssetsPhase11n: VerifiedLibraryAsset[] = seedProductionBlueprints.map(
  (item, index) => {
    const previewKey = `verified:seed-breeding-production:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "seed-breeding-production",
      categoryName: "Seed Breeding & Production",
      description: item.description,
      tags: ["seed-production", item.job, "verified", "react-tailwind", "phase-11n", "copy-ready"],
      frameworks: ["react", "tailwind"],
      style: (["editorial", "minimal", "bold", "glass", "neo", "playful"] as const)[index % 6]!,
      preview: previewKey,
      animated: false,
      origin: "fabrik-original",
      maturity: "verified",
      saves: 0,
      addedAt: "2026-09-25",
      trendScore: 0,
      popularity: 0,
      metricsVerified: false,
      verification: {
        status: "verified",
        functionalFamily: item.job,
        functionalSpec: item.description,
        origin: "fabrik-original",
        license: {
          kind: "project-original",
          spdx: "LicenseRef-FABRIK-Original",
          name: "FABRIK original implementation",
        },
        previewKey,
        implementationKey: previewKey,
        previewBehavior: item.behavior,
        accessibility:
          "Arabic/RTL labels, semantic controls, visible focus, touch-sized actions, and polite state announcements are implemented in the actual component.",
        reducedMotion:
          "State remains understandable without animation and reduced-motion overrides are included.",
        mobileTouch:
          "Seed-production layouts reflow or scroll inside bounded regions while controls retain a 44px minimum target.",
        evidence: [
          {
            validator: "verify-verified-assets",
            assertion:
              "Seed-production jobs, behaviors, descriptions, previews, and keys remain distinct across the Verified catalog.",
          },
          {
            validator: "verify-implementation-samples",
            assertion:
              "Every preview and copy action expose the same independently parsed TSX source.",
          },
          {
            validator: "phase-11n-browser-a11y",
            assertion:
              "Interaction, lazy source, clipboard copy, mobile layout, and icon sizing are exercised in Chrome.",
          },
        ],
      },
    };
  },
);
