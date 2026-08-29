import { useState, type ReactNode } from "react";
import { Icon } from "@/lib/icon";
import { cn } from "@/lib/utils";

type Environment = "light" | "dark" | "checker";
type Device = "desktop" | "tablet" | "mobile";

const environments: { value: Environment; label: string; icon: string }[] = [
  { value: "light", label: "Light", icon: "Sun" },
  { value: "dark", label: "Dark", icon: "Moon" },
  { value: "checker", label: "Checker", icon: "Grid2x2" },
];

const devices: { value: Device; label: string; icon: string; width: string }[] = [
  { value: "desktop", label: "Desktop", icon: "Monitor", width: "100%" },
  { value: "tablet", label: "Tablet", icon: "Tablet", width: "720px" },
  { value: "mobile", label: "Mobile", icon: "Smartphone", width: "380px" },
];

export function PreviewCanvas({
  children,
  defaultEnvironment = "light",
  onReplay,
}: {
  children: ReactNode;
  defaultEnvironment?: Environment;
  onReplay?: (() => void) | undefined;
}) {
  const [environment, setEnvironment] = useState<Environment>(defaultEnvironment);
  const [device, setDevice] = useState<Device>("desktop");
  const [grid, setGrid] = useState(false);

  const active = devices.find((d) => d.value === device) ?? devices[0]!;

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-chrome/25 px-3 py-2">
        <ToggleRow>
          {environments.map((item) => (
            <ToggleBtn
              key={item.value}
              active={environment === item.value}
              onClick={() => setEnvironment(item.value)}
              label={item.label}
            >
              <Icon name={item.icon} className="size-3.5" />
            </ToggleBtn>
          ))}
        </ToggleRow>

        <ToggleRow>
          {devices.map((item) => (
            <ToggleBtn
              key={item.value}
              active={device === item.value}
              onClick={() => setDevice(item.value)}
              label={item.label}
            >
              <Icon name={item.icon} className="size-3.5" />
            </ToggleBtn>
          ))}
        </ToggleRow>

        <div className="ml-auto flex items-center gap-2">
          <span className="label-mono hidden sm:block">{active.label}</span>
          <ToggleRow>
            <ToggleBtn active={grid} onClick={() => setGrid((v) => !v)} label="Toggle grid">
              <Icon name="LayoutGrid" className="size-3.5" />
            </ToggleBtn>
            {onReplay && (
              <ToggleBtn active={false} onClick={onReplay} label="Replay animation">
                <Icon name="RotateCcw" className="size-3.5" />
              </ToggleBtn>
            )}
          </ToggleRow>
        </div>
      </div>

      <div
        className={cn(
          "relative grid min-h-[380px] place-items-center p-6 transition-colors",
          environment === "light" && "bg-[oklch(0.98_0.002_247)]",
          environment === "dark" && "bg-[oklch(0.17_0.014_265)]",
          environment === "checker" && "checker-surface",
        )}
      >
        {grid && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        )}
        <div
          className={cn(
            "relative grid w-full place-items-center rounded-md transition-all",
            environment === "dark"
              ? "text-[oklch(0.96_0.003_247)]"
              : "text-[oklch(0.19_0.017_265)]",
          )}
          style={{ maxWidth: active.width }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

function ToggleRow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-0.5 rounded-md border border-border bg-surface p-0.5">
      {children}
    </div>
  );
}

function ToggleBtn({
  children,
  active,
  onClick,
  label,
}: {
  children: ReactNode;
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      title={label}
      className={cn(
        "focus-ring grid size-7 place-items-center rounded-[5px] transition-colors",
        active
          ? "bg-foreground text-background"
          : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
