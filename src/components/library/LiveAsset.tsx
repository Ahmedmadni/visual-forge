import { useRef, useState } from "react";
import type { CuratedPreviewKind, LibraryAsset } from "@/data/types";
import { PreviewRenderer } from "./PreviewRenderer";
import { GeneratedCatalogPreview, isGeneratedCatalogAsset } from "./GeneratedCatalogPreview";
import { VerifiedAssetPreviewLoader } from "./VerifiedAssetPreviewLoader";
import { isVerifiedAsset } from "@/domain/catalog/verified";
import { Icon } from "@/lib/icon";
import type { ControlValues } from "./CustomizePanel";

const sizeMap: Record<string, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-6 py-3 text-[14px]",
  lg: "px-8 py-4 text-[16px]",
};

/** Renders the asset preview, wired to the customize panel when supported. */
export function LiveAsset({
  asset,
  values,
  replayKey,
}: {
  asset: LibraryAsset;
  values: ControlValues;
  replayKey: number;
}) {
  if (asset.preview === "magnetic-button") {
    return <LiveMagneticButton values={values} />;
  }

  if (isVerifiedAsset(asset)) {
    return (
      <div key={replayKey} className="h-[320px] w-full overflow-hidden rounded-lg">
        <VerifiedAssetPreviewLoader asset={asset} scale={1.05} />
      </div>
    );
  }

  if (isGeneratedCatalogAsset(asset)) {
    return (
      <div key={replayKey} className="h-[320px] w-full overflow-hidden rounded-lg">
        <GeneratedCatalogPreview asset={asset} scale={1.08} />
      </div>
    );
  }

  return (
    <div key={replayKey} className="grid w-full place-items-center py-4">
      <PreviewRenderer kind={asset.preview as CuratedPreviewKind} scale={1.15} />
    </div>
  );
}

function LiveMagneticButton({ values }: { values: ControlValues }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const label = String(values["label"] ?? "Get started");
  const color = String(values["color"] ?? "#EA5A17");
  const size = String(values["size"] ?? "md");
  const radius = Number(values["radius"] ?? 999);
  const strength = Number(values["strength"] ?? 0.45);
  const duration = Number(values["duration"] ?? 400);
  const showIcon = Boolean(values["icon"] ?? true);

  return (
    <div className="grid w-full place-items-center py-10">
      <button
        ref={ref}
        type="button"
        onPointerMove={(event) => {
          const rect = ref.current?.getBoundingClientRect();
          if (!rect) return;
          const maxX = (rect.width / 2) * 0.4;
          const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
          const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
          setOffset({
            x: Math.max(-maxX, Math.min(maxX, dx)),
            y: Math.max(-maxX, Math.min(maxX, dy)),
          });
        }}
        onPointerLeave={() => setOffset({ x: 0, y: 0 })}
        className={`focus-ring group inline-flex items-center gap-2 font-medium text-white shadow-lg ${
          sizeMap[size] ?? sizeMap["md"]
        }`}
        style={{
          backgroundColor: color,
          borderRadius: `${radius}px`,
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          transition: `transform ${duration}ms cubic-bezier(.32,.72,0,1)`,
        }}
      >
        {label}
        {showIcon && (
          <Icon
            name="ArrowRight"
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        )}
      </button>
    </div>
  );
}
