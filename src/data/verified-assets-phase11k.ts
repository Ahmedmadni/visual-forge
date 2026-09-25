import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type LocalizationBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
};

export const localizationBlueprints: readonly LocalizationBlueprint[] = [
  {
    slug: "terminology-decision-ledger",
    name: "Terminology Decision Ledger",
    description:
      "Resolves product terminology through source context, proposed Arabic terms, forbidden alternatives, grammatical gender, domain owner, decision rationale, and downstream usage.",
    behavior:
      "Approving a proposal updates the local preferred-term ledger while preserving rejected wording and its rationale for translators.",
    job: "localization-terminology-governance",
  },
  {
    slug: "bilingual-segment-qa",
    name: "Bilingual Segment QA",
    description:
      "Reviews paired source and Arabic segments for omissions, number consistency, terminology, punctuation, placeholders, locale rules, severity, and reviewer disposition.",
    behavior:
      "Flagging a check changes the selected segment's local QA status and exposes the exact source-target evidence without claiming a TMS update.",
    job: "localization-bilingual-segment-qa",
  },
  {
    slug: "subtitle-spotting-sheet",
    name: "Subtitle Spotting Sheet",
    description:
      "Times subtitle cues by in-point, out-point, reading speed, shot boundary, speaker, line balance, sound description, overlap, and forced-narrative requirement.",
    behavior:
      "Adjusting a cue duration recalculates local characters per second and warns when the reading-speed threshold is exceeded.",
    job: "localization-subtitle-spotting",
  },
  {
    slug: "rtl-layout-review",
    name: "RTL Layout Review",
    description:
      "Audits a localized screen for mirrored navigation, icon direction, truncation, mixed-script order, numeric isolation, alignment, focus sequence, and narrow-width behavior.",
    behavior:
      "Toggling an audit marker updates the local pass state and keeps directional exceptions explicit instead of mirroring them automatically.",
    job: "localization-rtl-layout-review",
  },
  {
    slug: "voiceover-casting-grid",
    name: "Voiceover Casting Grid",
    description:
      "Compares Arabic voice candidates by role, dialect, age range, tone, sample take, pronunciation notes, availability, conflict, and director shortlist.",
    behavior:
      "Shortlisting a candidate updates only the local comparison board and prevents conflicting performers from being selected for paired roles.",
    job: "localization-voiceover-casting",
  },
  {
    slug: "transcreation-approval-room",
    name: "Transcreation Approval Room",
    description:
      "Presents campaign transcreation routes with source intent, cultural risk, back-translation, character budget, visual fit, legal note, market owner, and approval history.",
    behavior:
      "Selecting a route reveals its local back-translation and risk notes while approval remains blocked until the market owner records a reason.",
    job: "localization-transcreation-approval",
  },
  {
    slug: "website-locale-release",
    name: "Website Locale Release",
    description:
      "Stages a locale launch across translation freeze, CMS completeness, hreflang, routing, metadata, fallback, consent copy, search indexing, and rollback ownership.",
    behavior:
      "Completing a release gate advances the local launch sequence and leaves publishing unavailable while any critical gate is open.",
    job: "localization-website-locale-release",
  },
  {
    slug: "certified-translation-packet",
    name: "Certified Translation Packet",
    description:
      "Assembles a certified translation packet with page inventory, translator declaration, stamp placement, signature, exhibit labels, source copy, pagination, and delivery seal.",
    behavior:
      "Checking packet leaves updates the local completeness count and blocks sealing until the declaration, source, and page mapping are present.",
    job: "localization-certified-translation-packet",
  },
  {
    slug: "localization-bug-triage",
    name: "Localization Bug Triage",
    description:
      "Triages locale defects by build, platform, language, screenshot evidence, reproduction path, string key, linguistic versus functional ownership, severity, and release impact.",
    behavior:
      "Classifying a defect moves it into the local ownership lane and announces the routing rationale without creating an external ticket.",
    job: "localization-defect-triage",
  },
  {
    slug: "linguistic-signoff-dashboard",
    name: "Linguistic Signoff Dashboard",
    description:
      "Summarizes final language readiness by content surface, sample coverage, open severity, glossary adherence, reviewer, waiver, evidence link, and release signoff.",
    behavior:
      "Recording a surface decision updates the local readiness matrix and keeps any waived blocker visibly attributed to its reviewer.",
    job: "localization-linguistic-signoff",
  },
];

export const verifiedAssetsPhase11k: VerifiedLibraryAsset[] = localizationBlueprints.map(
  (item, index) => {
    const previewKey =
      `verified:translation-localization-operations:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "translation-localization-operations",
      categoryName: "Translation & Localization Operations",
      description: item.description,
      tags: [
        "localization-operations",
        item.job,
        "verified",
        "react-tailwind",
        "phase-11k",
        "copy-ready",
      ],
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
          "All state changes remain understandable without animation and reduced-motion overrides are included.",
        mobileTouch:
          "Dense bilingual records reflow or scroll inside their own region while controls retain a 44px minimum target.",
        evidence: [
          {
            validator: "verify-verified-assets",
            assertion:
              "Localization jobs, behaviors, descriptions, and keys remain unique across the complete Verified catalog.",
          },
          {
            validator: "verify-implementation-samples",
            assertion:
              "Every preview and copy action expose the same independently parsed TSX source.",
          },
          {
            validator: "phase-11k-browser-a11y",
            assertion:
              "Interaction, lazy source, clipboard copy, mobile layout, and icon sizing are exercised in Chrome.",
          },
        ],
      },
    };
  },
);
