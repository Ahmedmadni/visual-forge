import { useId, useRef, useState } from "react";
import type { CanonicalValues } from "@/domain/catalog/types";
import { cn } from "@/lib/utils";
import { tabDestination, type Direction, type TabsVariant } from "./segmented-tabs";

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

function readableForeground(color: string): "#111111" | "#ffffff" {
  const match = /^#([\da-f]{6})$/i.exec(color);
  if (!match) return "#111111";
  const hex = match[1]!;
  const red = Number.parseInt(hex.slice(0, 2), 16);
  const green = Number.parseInt(hex.slice(2, 4), 16);
  const blue = Number.parseInt(hex.slice(4, 6), 16);
  return red * 299 + green * 587 + blue * 114 >= 150000 ? "#111111" : "#ffffff";
}

function inheritedDirection(element: HTMLElement): Direction {
  const declared = element.closest<HTMLElement>("[dir]")?.dir;
  if (declared) return declared.toLowerCase() === "rtl" ? "rtl" : "ltr";
  const view = element.ownerDocument.defaultView;
  return view?.getComputedStyle(element).direction === "rtl" ? "rtl" : "ltr";
}

export function SegmentedTabsPreview({ values, variant }: CatalogPreviewProps) {
  const id = useId().replaceAll(":", "");
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const [selected, setSelected] = useState(0);
  const labels = [
    String(values["firstLabel"] ?? "Preview"),
    String(values["secondLabel"] ?? "Code"),
    String(values["thirdLabel"] ?? "Props"),
  ];
  const panels = [
    "A responsive component preview with production-safe sample content.",
    "Implementation details and copy-ready source belong in the code panel.",
    "Labels, colors, radius, and motion can be customized without executable data.",
  ];
  const tabsVariant: TabsVariant =
    variant === "vertical" || variant === "full-width" ? variant : "content-width";
  const vertical = tabsVariant === "vertical";
  const accentColor = String(values["accentColor"] ?? "#ea5a17");
  const backgroundColor = String(values["backgroundColor"] ?? "#f3f1ec");
  const radius = Number(values["radius"] ?? 8);
  const duration = Number(values["animationDuration"] ?? 200);
  const disableMotion = values["disableMotion"] === true;
  const selectedForeground = readableForeground(accentColor);
  const inactiveForeground = readableForeground(backgroundColor);

  const selectAndFocus = (index: number) => {
    setSelected(index);
    tabsRef.current[index]?.focus();
  };

  return (
    <div className="grid min-h-64 w-full place-items-center px-4 py-8 sm:px-8">
      <div
        className={cn(
          "w-full max-w-xl",
          vertical && "grid grid-cols-[minmax(7rem,0.42fr)_1fr] gap-3",
        )}
      >
        <div
          role="tablist"
          aria-label="Component views"
          aria-orientation={vertical ? "vertical" : undefined}
          className={cn("flex min-w-0 gap-1 p-1", vertical ? "flex-col" : "flex-row")}
          style={{ backgroundColor, borderRadius: `${radius}px` }}
        >
          {labels.map((label, index) => {
            const isSelected = selected === index;
            return (
              <button
                key={index}
                ref={(element) => {
                  tabsRef.current[index] = element;
                }}
                id={`${id}-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`${id}-panel-${index}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => {
                  const next = tabDestination(
                    event.key,
                    index,
                    tabsVariant,
                    inheritedDirection(event.currentTarget),
                  );
                  if (next === null) return;
                  event.preventDefault();
                  selectAndFocus(next);
                }}
                className={cn(
                  "focus-visible:outline-ring min-h-11 min-w-0 rounded-md px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none",
                  tabsVariant === "full-width" && "flex-1",
                  isSelected
                    ? "font-semibold shadow-sm"
                    : "font-medium opacity-80 hover:opacity-100",
                )}
                style={{
                  backgroundColor: isSelected ? accentColor : "transparent",
                  color: isSelected ? selectedForeground : inactiveForeground,
                  borderRadius: `${Math.max(0, radius - 3)}px`,
                  transitionProperty: disableMotion
                    ? "none"
                    : "background-color, color, box-shadow",
                  transitionDuration: disableMotion ? "0ms" : `${Math.max(0, duration)}ms`,
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
        <div className={cn("min-w-0", !vertical && "mt-3")}>
          {panels.map((content, index) => (
            <div
              key={index}
              id={`${id}-panel-${index}`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${index}`}
              hidden={selected !== index}
              className="min-h-28 rounded-lg border border-border bg-surface p-4 text-sm leading-relaxed text-foreground shadow-sm"
            >
              <p className="font-display font-semibold">{labels[index]}</p>
              <p className="mt-2 text-muted-foreground">{content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const registry: Readonly<Record<string, (props: CatalogPreviewProps) => React.ReactElement>> = {
  "magnetic-button": MagneticButtonPreview,
  "segmented-tabs": SegmentedTabsPreview,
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
