import type { CodeSample, VerifiedPreviewKey } from "./types";

const sources: Record<string, () => Promise<{ default: string }>> = {
  "observatory-night-planner": () =>
    import("../components/verified/phase11d/ObservatoryNightPlanner.tsx?raw"),
  "telescope-time-allocation": () =>
    import("../components/verified/phase11d/TelescopeTimeAllocation.tsx?raw"),
  "instrument-calibration-sequence": () =>
    import("../components/verified/phase11d/InstrumentCalibrationSequence.tsx?raw"),
  "transient-alert-triage": () =>
    import("../components/verified/phase11d/TransientAlertTriage.tsx?raw"),
  "spectral-reduction-pipeline": () =>
    import("../components/verified/phase11d/SpectralReductionPipeline.tsx?raw"),
  "exoplanet-transit-monitor": () =>
    import("../components/verified/phase11d/ExoplanetTransitMonitor.tsx?raw"),
  "solar-activity-watch": () =>
    import("../components/verified/phase11d/SolarActivityWatch.tsx?raw"),
  "asteroid-ephemeris-followup": () =>
    import("../components/verified/phase11d/AsteroidEphemerisFollowup.tsx?raw"),
  "remote-telescope-queue": () =>
    import("../components/verified/phase11d/RemoteTelescopeQueue.tsx?raw"),
  "weather-closure-protocol": () =>
    import("../components/verified/phase11d/WeatherClosureProtocol.tsx?raw"),
};

export async function getPhase11dImplementation(
  key: VerifiedPreviewKey,
): Promise<CodeSample | undefined> {
  if (!key.startsWith("verified:astronomy-observatory-operations:")) return undefined;
  const slug = key.split(":")[2];
  const load = slug ? sources[slug] : undefined;
  if (!load) return undefined;
  const { default: code } = await load();
  return { framework: "react", label: "React + Tailwind", language: "tsx", code };
}
