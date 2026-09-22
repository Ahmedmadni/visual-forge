import type { VerifiedLibraryAsset, VerifiedPreviewKey } from "./types";

type ObservatoryBlueprint = {
  slug: string;
  name: string;
  description: string;
  behavior: string;
  job: string;
  mobile: string;
};

export const observatoryBlueprints: readonly ObservatoryBlueprint[] = [
  {
    slug: "observatory-night-planner",
    name: "Observatory Night Planner",
    description:
      "Assigns three visible targets to staggered hourly observing windows in a compact night timeline with target-specific visibility context.",
    behavior:
      "Selecting a target and pressing an hourly lane replaces only that local assignment and announces the exact target-window pairing.",
    job: "observatory-night-target-scheduling",
    mobile:
      "The target chooser stacks above the full-width hourly lanes, whose staggered bars remain inside the viewport.",
  },
  {
    slug: "telescope-time-allocation",
    name: "Telescope Time Allocation",
    description:
      "Compares scientific value, technical readiness, and requested hours for three proposals before composing a capacity-bound allocation draft.",
    behavior:
      "Capacity changes constrain additions; proposal toggles independently add or remove hours and reject any selection that would exceed the current cycle.",
    job: "telescope-time-proposal-allocation",
    mobile:
      "Proposal scorecards become a single vertical review stream with full-width touch actions and no table overflow.",
  },
  {
    slug: "instrument-calibration-sequence",
    name: "Instrument Calibration Sequence",
    description:
      "Guides an observer through dark, bias, flat-field, and arc-lamp calibration gates with explicit artifacts and ordered dependencies.",
    behavior:
      "Each stage can complete only after its predecessor; toggling a finished gate updates progress and its local artifact status.",
    job: "spectrograph-calibration-gating",
    mobile:
      "The four calibration gates stack vertically while progress and dependency messages stay adjacent to the active action.",
  },
  {
    slug: "transient-alert-triage",
    name: "Transient Alert Triage",
    description:
      "Scores a candidate transient by detection confidence and time sensitivity, then routes it to immediate, same-night, or network follow-up.",
    behavior:
      "Two continuous scores recompute the decision quadrant; selecting a route and confirming records the current non-public triage decision.",
    job: "astronomical-transient-alert-routing",
    mobile:
      "The quadrant matrix precedes a stacked route selector, with sliders and confirmation retaining large touch targets.",
  },
  {
    slug: "spectral-reduction-pipeline",
    name: "Spectral Reduction Pipeline",
    description:
      "Tracks a raw exposure through bias subtraction, flat correction, wavelength calibration, and spectral extraction with named output artifacts.",
    behavior:
      "Selecting a stage exposes its inputs; running is dependency-gated and records only that stage's generated local artifact.",
    job: "spectral-data-reduction-pipeline",
    mobile:
      "Pipeline cards collapse to one column above a full-width stage inspector without exposing raw source outside its panel.",
  },
  {
    slug: "exoplanet-transit-monitor",
    name: "Exoplanet Transit Monitor",
    description:
      "Displays a ten-sample light curve and lets observers mark candidate ingress and egress contacts at exact timestamps.",
    behavior:
      "Moving the sample cursor changes the inspected flux point; toggling it adds or removes a contact marker from the local timing summary.",
    job: "exoplanet-transit-contact-timing",
    mobile:
      "The scientific plot scrolls only inside its panel while its cursor and contact action stack underneath.",
  },
  {
    slug: "solar-activity-watch",
    name: "Solar Activity Watch",
    description:
      "Maps active regions onto a sixteen-cell solar disk and combines their extent with magnetic polarity to estimate a training flare risk.",
    behavior:
      "Pressing disk cells independently marks activity; switching polarity recomputes the local risk classification without publishing a forecast.",
    job: "solar-active-region-classification",
    mobile:
      "The circular disk scales to the available width and the polarity classifier follows as a separate touch-friendly panel.",
  },
  {
    slug: "asteroid-ephemeris-followup",
    name: "Asteroid Ephemeris Follow-up",
    description:
      "Compares three predicted asteroid windows by altitude, angular motion, and positional uncertainty before defining an exposure plan.",
    behavior:
      "Choosing a row changes the follow-up target; exposure adjustment clears the prior decision and saving records the selected window locally.",
    job: "asteroid-ephemeris-followup-planning",
    mobile:
      "The ephemeris table scrolls within its card while the exposure planner stacks below with a full-width control.",
  },
  {
    slug: "remote-telescope-queue",
    name: "Remote Telescope Queue",
    description:
      "Orders three remote observing requests by live queue position, ownership, target, and expected duration with explicit pause control.",
    behavior:
      "Up and down actions swap only neighboring jobs; pausing changes the local queue state without contacting telescope hardware.",
    job: "remote-telescope-queue-prioritization",
    mobile:
      "Each request becomes a stacked queue card whose adjacent arrow buttons remain at least forty-four pixels square.",
  },
  {
    slug: "weather-closure-protocol",
    name: "Weather Closure Protocol",
    description:
      "Evaluates wind, humidity, and cloud cover against explicit dome limits and presents the resulting safety action chain.",
    behavior:
      "Changing any simulated sensor recomputes breaches and clears the latch; closure can be recorded only while at least one limit is exceeded.",
    job: "observatory-weather-closure-decision",
    mobile:
      "Sensor cards stack in reading order above the action chain and keep their full-width range controls within the viewport.",
  },
];

export const verifiedAssetsPhase11d: VerifiedLibraryAsset[] = observatoryBlueprints.map(
  (item, index) => {
    const previewKey =
      `verified:astronomy-observatory-operations:${item.slug}` as VerifiedPreviewKey;
    return {
      id: `verified-${item.slug}`,
      slug: item.slug,
      name: item.name,
      type: "template",
      categorySlug: "astronomy-observatory-operations",
      categoryName: "Astronomy Observatory Operations",
      description: item.description,
      tags: [
        "astronomy-observatory",
        item.job,
        "verified",
        "react-tailwind",
        "phase-11d",
        "copy-ready",
      ],
      frameworks: ["react", "tailwind"],
      style: (["editorial", "minimal", "bold", "neo", "glass", "playful"] as const)[index % 6]!,
      preview: previewKey,
      animated: false,
      origin: "fabrik-original",
      maturity: "verified",
      saves: 0,
      addedAt: "2026-09-23",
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
          "Named native controls, visible focus, semantic state, touch-sized actions, and live result announcements are present in the standalone source.",
        reducedMotion:
          "Information and feedback remain available without animation; the component applies reduced-motion overrides.",
        mobileTouch: item.mobile,
        evidence: [
          {
            validator: "verify-verified-assets",
            assertion:
              "Distinct jobs, descriptions, behaviors, and preview keys are audited against all earlier Verified assets.",
          },
          {
            validator: "verify-implementation-samples",
            assertion:
              "The downloadable single-file TSX is the exact component rendered by the dedicated preview and parses independently.",
          },
          {
            validator: "phase-11d-browser-a11y",
            assertion:
              "Interaction, source loading, copy, responsive behavior, and touch targets are exercised in a headless browser.",
          },
        ],
      },
    };
  },
);
