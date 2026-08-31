import { useRef, useState } from "react";
import type { CanonicalValues } from "@/domain/catalog/types";

export interface CatalogPreviewProps {
  values: CanonicalValues;
  variant: string;
}
function MagneticButtonPreview({ values, variant }: CatalogPreviewProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const disabled = Boolean(values["disableMotion"]);
  const background = String(values["backgroundColor"] ?? "#ea5a17");
  const text = String(values["textColor"] ?? "#ffffff");
  const variantStyle =
    variant === "outline"
      ? { backgroundColor: "transparent", color: background, border: `2px solid ${background}` }
      : variant === "gradient"
        ? {
            background: `linear-gradient(135deg, ${background}, #8b5cf6)`,
            color: text,
            border: "2px solid transparent",
          }
        : { backgroundColor: background, color: text, border: "2px solid transparent" };
  return (
    <div className="grid w-full place-items-center py-10">
      <button
        ref={ref}
        type="button"
        onPointerMove={(event) => {
          if (disabled) return;
          const rect = ref.current?.getBoundingClientRect();
          if (!rect) return;
          const strength = Number(values["strength"] ?? 0.35);
          const max = rect.width * 0.2;
          setOffset({
            x: Math.max(
              -max,
              Math.min(max, (event.clientX - rect.left - rect.width / 2) * strength),
            ),
            y: Math.max(
              -max,
              Math.min(max, (event.clientY - rect.top - rect.height / 2) * strength),
            ),
          });
        }}
        onPointerLeave={() => setOffset({ x: 0, y: 0 })}
        className="focus-ring font-display font-medium shadow-lg"
        style={{
          ...variantStyle,
          borderRadius: `${Number(values["radius"] ?? 999)}px`,
          padding: `${Number(values["paddingY"] ?? 12)}px ${Number(values["paddingX"] ?? 24)}px`,
          transform: disabled ? undefined : `translate3d(${offset.x}px,${offset.y}px,0)`,
          transition: disabled ? "none" : "transform 400ms cubic-bezier(.32,.72,0,1)",
        }}
      >
        {String(values["label"] ?? "Get started")}
      </button>
    </div>
  );
}
const registry: Readonly<Record<string, (props: CatalogPreviewProps) => React.ReactElement>> = {
  "magnetic-button": MagneticButtonPreview,
};
export function CatalogPreview({
  previewKey,
  values,
  variant,
}: CatalogPreviewProps & { previewKey: string | null }) {
  const Preview = previewKey ? registry[previewKey] : undefined;
  if (!Preview)
    return (
      <div
        role="status"
        className="grid min-h-32 place-items-center px-5 text-center text-[13px] text-muted-foreground"
      >
        Preview unavailable for this asset. Its implementation code is still safe to view and copy.
      </div>
    );
  return <Preview values={values} variant={variant} />;
}
