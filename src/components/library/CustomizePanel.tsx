import type { ControlDef } from "@/data/types";
import { Icon } from "@/lib/icon";

export type ControlValues = Record<string, string | number | boolean>;

export function defaultValues(controls: ControlDef[] = []): ControlValues {
  return Object.fromEntries(controls.map((control) => [control.id, control.defaultValue]));
}

export function CustomizePanel({
  controls,
  values,
  onChange,
  onReset,
}: {
  controls: ControlDef[];
  values: ControlValues;
  onChange: (id: string, value: string | number | boolean) => void;
  onReset: () => void;
}) {
  return (
    <section className="rounded-lg border border-border bg-surface">
      <header className="flex items-center justify-between border-b border-border bg-chrome/25 px-3 py-2">
        <span className="label-mono">Customize</span>
        <button
          type="button"
          onClick={onReset}
          className="focus-ring flex items-center gap-1 rounded-md px-1.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground"
        >
          <Icon name="RotateCcw" className="size-3" />
          Reset
        </button>
      </header>

      <div className="flex flex-col gap-4 p-3">
        {controls.map((control) => {
          const value = values[control.id] ?? control.defaultValue;

          return (
            <div key={control.id} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor={control.id} className="text-[12.5px] text-muted-foreground">
                  {control.label}
                </label>
                {control.kind === "range" && (
                  <span className="font-mono text-[11px]">
                    {String(value)}
                    {control.unit ?? ""}
                  </span>
                )}
              </div>

              {control.kind === "text" && (
                <input
                  id={control.id}
                  value={String(value)}
                  onChange={(event) => onChange(control.id, event.target.value)}
                  className="focus-ring h-9 rounded-md border border-border bg-background px-2.5 text-[13px]"
                />
              )}

              {control.kind === "color" && (
                <div className="flex items-center gap-2">
                  <input
                    id={control.id}
                    type="color"
                    value={String(value)}
                    onChange={(event) => onChange(control.id, event.target.value)}
                    className="focus-ring size-9 cursor-pointer rounded-md border border-border bg-background p-1"
                  />
                  <input
                    value={String(value).toUpperCase()}
                    onChange={(event) => onChange(control.id, event.target.value)}
                    className="focus-ring h-9 flex-1 rounded-md border border-border bg-background px-2.5 font-mono text-[12px]"
                  />
                </div>
              )}

              {control.kind === "range" && (
                <input
                  id={control.id}
                  type="range"
                  min={control.min}
                  max={control.max}
                  step={control.step}
                  value={Number(value)}
                  onChange={(event) => onChange(control.id, Number(event.target.value))}
                  className="focus-ring h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface-muted accent-primary"
                />
              )}

              {control.kind === "select" && (
                <select
                  id={control.id}
                  value={String(value)}
                  onChange={(event) => onChange(control.id, event.target.value)}
                  className="focus-ring h-9 rounded-md border border-border bg-background px-2 text-[13px]"
                >
                  {control.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              )}

              {control.kind === "toggle" && (
                <button
                  id={control.id}
                  type="button"
                  role="switch"
                  aria-checked={Boolean(value)}
                  onClick={() => onChange(control.id, !value)}
                  className={`focus-ring flex h-6 w-11 items-center rounded-full border border-border p-0.5 transition-colors ${
                    value ? "bg-primary" : "bg-surface-muted"
                  }`}
                >
                  <span
                    className={`size-4 rounded-full bg-background transition-transform ${
                      value ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
