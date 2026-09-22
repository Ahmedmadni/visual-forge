import type { ComponentType } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { ObservatoryNightPlanner } from "@/components/verified/phase11d/ObservatoryNightPlanner";
import { TelescopeTimeAllocation } from "@/components/verified/phase11d/TelescopeTimeAllocation";
import { InstrumentCalibrationSequence } from "@/components/verified/phase11d/InstrumentCalibrationSequence";
import { TransientAlertTriage } from "@/components/verified/phase11d/TransientAlertTriage";
import { SpectralReductionPipeline } from "@/components/verified/phase11d/SpectralReductionPipeline";
import { ExoplanetTransitMonitor } from "@/components/verified/phase11d/ExoplanetTransitMonitor";
import { SolarActivityWatch } from "@/components/verified/phase11d/SolarActivityWatch";
import { AsteroidEphemerisFollowup } from "@/components/verified/phase11d/AsteroidEphemerisFollowup";
import { RemoteTelescopeQueue } from "@/components/verified/phase11d/RemoteTelescopeQueue";
import { WeatherClosureProtocol } from "@/components/verified/phase11d/WeatherClosureProtocol";

const previews: Record<string, ComponentType> = {
  "observatory-night-planner": ObservatoryNightPlanner,
  "telescope-time-allocation": TelescopeTimeAllocation,
  "instrument-calibration-sequence": InstrumentCalibrationSequence,
  "transient-alert-triage": TransientAlertTriage,
  "spectral-reduction-pipeline": SpectralReductionPipeline,
  "exoplanet-transit-monitor": ExoplanetTransitMonitor,
  "solar-activity-watch": SolarActivityWatch,
  "asteroid-ephemeris-followup": AsteroidEphemerisFollowup,
  "remote-telescope-queue": RemoteTelescopeQueue,
  "weather-closure-protocol": WeatherClosureProtocol,
};

export function Phase11dVerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const Preview = previews[asset.slug];
  if (!Preview) return null;
  return (
    <div
      data-verified-preview={asset.preview}
      className="w-full overflow-auto p-3 motion-reduce:[&_*]:animate-none"
      style={{ transform: `scale(${scale})`, transformOrigin: "center" }}
    >
      <Preview />
    </div>
  );
}
