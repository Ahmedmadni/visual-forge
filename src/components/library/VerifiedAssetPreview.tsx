import { useState, type ComponentProps, type ReactNode } from "react";
import type { VerifiedLibraryAsset } from "@/data/types";
import { VERIFIED_PREVIEW_REGISTRY } from "@/data/verified-preview-registry";
import { cn } from "@/lib/utils";

export function VerifiedAssetPreview({
  asset,
  scale = 1,
}: {
  asset: VerifiedLibraryAsset;
  scale?: number;
}) {
  const entry = VERIFIED_PREVIEW_REGISTRY[asset.preview];
  const [active, setActive] = useState(false);
  const [value, setValue] = useState(1);

  if (!entry) return null;

  const common = { active, setActive, value, setValue, variant: entry.variant };
  const content = (() => {
    switch (entry.category) {
      case "actions-buttons":
        return <ActionsPreview {...common} />;
      case "verified-navigation":
        return <NavigationPreview {...common} />;
      case "forms-inputs":
        return <FormsPreview {...common} />;
      case "data-tables":
        return <DataPreview {...common} />;
      case "overlays-modals":
        return <OverlaysPreview {...common} />;
      case "marketing-sections":
        return <MarketingPreview {...common} />;
      case "authentication-account":
        return <AuthPreview {...common} />;
      case "ai-chat":
        return <AiPreview {...common} />;
      case "file-media":
        return <FilePreview {...common} />;
      case "scheduling-workflow":
        return <WorkflowPreview {...common} />;
      default:
        return null;
    }
  })();

  return (
    <div
      data-verified-preview={asset.preview}
      className="grid h-full w-full place-items-center overflow-hidden p-3 motion-reduce:[&_*]:animate-none motion-reduce:[&_*]:transition-none"
      style={{ transform: `scale(${scale})` }}
    >
      {content}
    </div>
  );
}

type PreviewProps = {
  active: boolean;
  setActive: (value: boolean) => void;
  value: number;
  setValue: (value: number) => void;
  variant: number;
};

function Panel({ children, className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "w-full max-w-[270px] rounded-xl border border-border bg-surface p-3 shadow-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Action({
  children,
  onClick,
  pressed,
  danger = false,
}: {
  children: ReactNode;
  onClick: () => void;
  pressed?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={cn(
        "focus-ring min-h-11 rounded-lg px-3 py-2 text-xs font-semibold transition-all motion-reduce:transition-none",
        danger ? "bg-red-600 text-white" : "bg-primary text-primary-foreground",
      )}
    >
      {children}
    </button>
  );
}

function Status({ children }: { children: ReactNode }) {
  return (
    <output aria-live="polite" className="font-mono text-[10px] text-muted-foreground">
      {children}
    </output>
  );
}

function ActionsPreview({ active, setActive, value, setValue, variant }: PreviewProps) {
  if (variant === 0)
    return (
      <Panel className="flex items-center justify-between gap-3">
        <Status>{active ? "Completed ✓" : "Ready"}</Status>
        <Action onClick={() => setActive(true)}>{active ? "Done" : "Run task"}</Action>
      </Panel>
    );
  if (variant === 1)
    return (
      <Panel>
        <div className="mb-2 h-2 overflow-hidden rounded-full bg-surface-muted">
          <div
            className={cn(
              "h-full bg-primary transition-all duration-700 motion-reduce:transition-none",
              active ? "w-full" : "w-1/6",
            )}
          />
        </div>
        <Action onClick={() => setActive(true)}>Hold to confirm</Action>
      </Panel>
    );
  if (variant === 2)
    return <Action onClick={() => setActive(!active)}>{active ? "Copied ✓" : "Copy token"}</Action>;
  if (variant === 3)
    return (
      <div className="flex">
        <Action onClick={() => setActive(false)}>Publish</Action>
        <button
          type="button"
          aria-expanded={active}
          onClick={() => setActive(!active)}
          className="focus-ring min-h-11 border-s border-primary-foreground/25 bg-primary px-3 text-primary-foreground"
        >
          ▾
        </button>
        {active && (
          <div className="absolute mt-12 rounded-lg border border-border bg-surface p-2 text-xs shadow-lg">
            Schedule · Preview
          </div>
        )}
      </div>
    );
  if (variant === 4)
    return (
      <Panel className="flex items-center gap-3">
        <Action danger onClick={() => setActive(!active)}>
          {active ? "Confirm deletion" : "Delete project"}
        </Action>
        <Status>{active ? "Armed" : "Protected"}</Status>
      </Panel>
    );
  if (variant === 5)
    return (
      <Action pressed={active} onClick={() => setActive(!active)}>
        {active ? "★ Favorited" : "☆ Add favorite"}
      </Action>
    );
  if (variant === 6)
    return (
      <div className="flex items-center rounded-xl border border-border bg-surface p-1">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setValue(Math.max(0, value - 1))}
          className="focus-ring size-11 rounded-lg"
        >
          −
        </button>
        <output className="w-12 text-center font-mono">{value}</output>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setValue(value + 1)}
          className="focus-ring size-11 rounded-lg bg-primary text-primary-foreground"
        >
          +
        </button>
      </div>
    );
  if (variant === 7)
    return (
      <Action pressed={active} onClick={() => setActive(!active)}>
        {active ? "■ Recording 00:04" : "● Start recording"}
      </Action>
    );
  if (variant === 8)
    return (
      <Panel className="flex items-center justify-between">
        <Action onClick={() => setActive(!active)}>Open commands</Action>
        <kbd className="rounded border border-border px-2 py-1 font-mono text-[10px]">⌘ K</kbd>
        {active && <span className="text-xs">Search · Create · Open</span>}
      </Panel>
    );
  return (
    <Panel className="flex items-center justify-between gap-3">
      <span className={cn("text-xs", active && "line-through text-muted-foreground")}>
        Item removed
      </span>
      <Action onClick={() => setActive(true)}>Undo</Action>
    </Panel>
  );
}

function NavigationPreview({ active, setActive, value, setValue, variant }: PreviewProps) {
  if (variant === 0)
    return (
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-xs">
          <li>Home</li>
          <li>/</li>
          <li>
            <button className="focus-ring" onClick={() => setActive(!active)}>
              …
            </button>
          </li>
          {active && (
            <>
              <li>/ Projects /</li>
              <li>FABRIK</li>
            </>
          )}
        </ol>
      </nav>
    );
  if (variant === 1)
    return (
      <Panel>
        <input
          aria-label="Search destinations"
          className="h-10 w-full rounded-lg border border-border bg-background px-3 text-xs"
          placeholder="Search…"
        />
        <div className="mt-2 grid gap-1">
          <button className="focus-ring rounded bg-primary/10 p-2 text-start text-xs">
            Dashboard
          </button>
          <button className="focus-ring rounded p-2 text-start text-xs">Settings</button>
        </div>
      </Panel>
    );
  if (variant === 2)
    return (
      <Panel>
        <ol className="flex items-center justify-between text-[10px]">
          <li className="text-primary">✓ Cart</li>
          <li className={active ? "text-primary" : "font-semibold"}>
            {active ? "✓ Details" : "● Details"}
          </li>
          <li>{active ? "● Pay" : "○ Pay"}</li>
        </ol>
        <Action onClick={() => setActive(true)}>Next step</Action>
      </Panel>
    );
  if (variant === 3)
    return (
      <nav className="flex rounded-2xl border border-border bg-surface p-1">
        {["Home", "Activity", "Profile"].map((item, index) => (
          <button
            key={item}
            onClick={() => setValue(index)}
            className={cn(
              "focus-ring min-h-11 rounded-xl px-3 text-[10px]",
              value === index && "bg-primary text-primary-foreground",
            )}
          >
            {item}
          </button>
        ))}
      </nav>
    );
  if (variant === 4)
    return (
      <Panel className="flex items-center justify-between">
        <button
          disabled={!active}
          onClick={() => setActive(false)}
          className="focus-ring min-h-11 disabled:opacity-40"
        >
          Previous
        </button>
        <Status>Cursor {active ? "B" : "A"}</Status>
        <button onClick={() => setActive(true)} className="focus-ring min-h-11">
          Next
        </button>
      </Panel>
    );
  if (variant === 5)
    return (
      <Panel>
        <button
          type="button"
          aria-expanded={active}
          onClick={() => setActive(!active)}
          className="focus-ring min-h-11 text-xs"
        >
          {active ? "▾" : "▸"} src
        </button>
        {active && (
          <div className="ms-5 grid text-xs">
            <button className="focus-ring text-start">components</button>
            <button className="focus-ring text-start">routes</button>
          </div>
        )}
      </Panel>
    );
  if (variant === 6)
    return (
      <Panel>
        <div role="tablist" className="flex gap-1">
          {["Overview", "Analytics", "Logs"].map((item, index) => (
            <button
              key={item}
              role="tab"
              aria-selected={value === index}
              onClick={() => setValue(index)}
              className={cn(
                "focus-ring min-h-11 rounded-lg px-3 text-xs",
                value === index && "bg-foreground text-background",
              )}
            >
              {item} ×
            </button>
          ))}
        </div>
        <p role="tabpanel" className="mt-2 text-xs">
          {["Project summary", "Traffic chart", "Runtime events"][value % 3]}
        </p>
      </Panel>
    );
  if (variant === 7)
    return (
      <Panel
        className={cn(
          "transition-all motion-reduce:transition-none",
          active ? "max-w-20" : "max-w-[240px]",
        )}
      >
        <button
          aria-label="Toggle sidebar"
          onClick={() => setActive(!active)}
          className="focus-ring min-h-11"
        >
          ☰
        </button>
        {["Home", "Files", "Settings"].map((item) => (
          <div key={item} className="p-2 text-xs">
            ◻ {!active && item}
          </div>
        ))}
      </Panel>
    );
  if (variant === 8)
    return (
      <Panel className="grid grid-cols-[90px_1fr] gap-3">
        <nav className="grid text-xs">
          {["Overview", "API", "Examples"].map((item, index) => (
            <button
              key={item}
              onClick={() => setValue(index)}
              className={cn("focus-ring text-start", value === index && "text-primary")}
            >
              {item}
            </button>
          ))}
        </nav>
        <h3 className="text-sm font-semibold">{["Overview", "API", "Examples"][value % 3]}</h3>
      </Panel>
    );
  return (
    <Panel dir={active ? "rtl" : "ltr"} className="flex items-center justify-between">
      <span className="text-xs">{active ? "العربية · RTL" : "English · LTR"}</span>
      <Action onClick={() => setActive(!active)}>{active ? "EN" : "العربية"}</Action>
    </Panel>
  );
}

function FormsPreview({ active, setActive, value, setValue, variant }: PreviewProps) {
  if (variant === 0)
    return (
      <Panel>
        <div className="flex gap-1" dir="ltr">
          {[4, 8, 2, 9, 1, 6].map((digit) => (
            <span
              key={digit}
              className="grid size-9 place-items-center rounded border border-border font-mono"
            >
              {active ? digit : ""}
            </span>
          ))}
        </div>
        <Action onClick={() => setActive(true)}>Fill code</Action>
      </Panel>
    );
  if (variant === 1)
    return (
      <Panel>
        <div className="flex min-h-11 items-center gap-1 rounded border border-border px-2">
          {active && <span className="rounded-full bg-primary/10 px-2 py-1 text-xs">design ×</span>}
          <input aria-label="Add tag" className="min-w-0 flex-1 bg-transparent text-xs" />
        </div>
        <Action onClick={() => setActive(true)}>Add design</Action>
      </Panel>
    );
  if (variant === 2)
    return (
      <Panel>
        <label className="text-xs">
          Amount
          <div className="mt-1 flex h-11 items-center rounded border border-border px-3">
            <span>$</span>
            <output className="ms-1 font-mono">{active ? "1,300.00" : "1,250.00"}</output>
          </div>
        </label>
        <Action onClick={() => setActive(true)}>Increase amount</Action>
      </Panel>
    );
  if (variant === 3)
    return (
      <Panel>
        <input
          type="password"
          value={active ? "correct horse battery" : "weak"}
          readOnly
          className="h-11 w-full rounded border border-border px-3 text-xs"
        />
        <div className="my-2 flex gap-1">
          {[0, 1, 2, 3].map((item) => (
            <span
              key={item}
              className={cn(
                "h-1 flex-1 rounded",
                item < (active ? 4 : 1) ? "bg-primary" : "bg-surface-muted",
              )}
            />
          ))}
        </div>
        <Action onClick={() => setActive(true)}>Use strong sample</Action>
      </Panel>
    );
  if (variant === 4)
    return (
      <Panel>
        <input
          aria-label="Address"
          placeholder="12 King…"
          className="h-11 w-full rounded border border-border px-3 text-xs"
        />
        {active && (
          <button className="focus-ring mt-1 block w-full rounded bg-primary/10 p-2 text-start text-xs">
            12 King Fahd Rd, Riyadh
          </button>
        )}
        <Action onClick={() => setActive(!active)}>Find address</Action>
      </Panel>
    );
  if (variant === 5)
    return (
      <Panel>
        <div className="flex gap-2">
          <div className="rounded border p-2 text-xs">Sep 12</div>
          <span>→</span>
          <div className="rounded border p-2 text-xs">{active ? "Sep 15" : "Choose"}</div>
        </div>
        <Action onClick={() => setActive(true)}>Choose checkout</Action>
      </Panel>
    );
  if (variant === 6)
    return (
      <Panel className="border-dashed text-center">
        <button onClick={() => setActive(true)} className="focus-ring min-h-20 w-full text-xs">
          {active ? "✓ brief.pdf accepted" : "Drop PDF or choose file"}
        </button>
      </Panel>
    );
  if (variant === 7)
    return (
      <Panel>
        <fieldset>
          <legend className="text-xs">Satisfaction</legend>
          <div className="mt-2 flex gap-1">
            {[1, 2, 3, 4, 5].map((score) => (
              <button
                key={score}
                aria-pressed={value === score}
                onClick={() => setValue(score)}
                className={cn(
                  "focus-ring size-10 rounded",
                  value === score ? "bg-primary text-primary-foreground" : "border border-border",
                )}
              >
                {score}
              </button>
            ))}
          </div>
        </fieldset>
      </Panel>
    );
  if (variant === 8)
    return (
      <Panel>
        <label className="text-xs">
          Email
          <input
            aria-invalid={!active}
            value={active ? "hello@fabrik.dev" : "hello@"}
            readOnly
            className="mt-1 h-11 w-full rounded border border-border px-3"
          />
        </label>
        <p className={cn("mt-1 text-[10px]", active ? "text-emerald-600" : "text-red-600")}>
          {active ? "Valid email" : "Enter a complete domain"}
        </p>
        <Action onClick={() => setActive(true)}>Validate email</Action>
      </Panel>
    );
  return (
    <Panel>
      <button
        role="combobox"
        aria-expanded={active}
        onClick={() => setActive(!active)}
        className="focus-ring flex h-11 w-full items-center justify-between rounded border border-border px-3 text-xs"
      >
        {value === 2 ? "React" : "Choose framework"}
        <span>▾</span>
      </button>
      {active && (
        <div role="listbox" className="mt-1">
          <button
            role="option"
            aria-selected={value === 2}
            onClick={() => {
              setValue(2);
              setActive(false);
            }}
            className="focus-ring w-full p-2 text-start text-xs"
          >
            React
          </button>
        </div>
      )}
    </Panel>
  );
}

function DataPreview({ active, setActive, value, setValue, variant }: PreviewProps) {
  const rows = active
    ? [
        ["Orion", "$90"],
        ["Nova", "$40"],
      ]
    : [
        ["Nova", "$40"],
        ["Orion", "$90"],
      ];
  if (variant === 0)
    return (
      <MiniTable
        header={
          <button
            onClick={() => setActive(!active)}
            aria-label="Sort revenue"
            className="focus-ring"
          >
            Revenue {active ? "↓" : "↑"}
          </button>
        }
        rows={rows}
      />
    );
  if (variant === 1)
    return (
      <Panel>
        <label className="flex gap-2 text-xs">
          <input
            type="checkbox"
            checked={active}
            onChange={(event) => setActive(event.target.checked)}
          />
          {active ? "3 selected" : "Select all"}
        </label>
        <MiniTable
          header="Name"
          rows={[
            ["Amina", "Editor"],
            ["Omar", "Viewer"],
            ["Lina", "Admin"],
          ]}
        />
      </Panel>
    );
  if (variant === 2)
    return (
      <Panel>
        <MiniTable header="Role" rows={[["Amina", active ? "Editor" : "Viewer"]]} />
        <Action onClick={() => setActive(true)}>Edit role</Action>
      </Panel>
    );
  if (variant === 3)
    return (
      <Panel>
        <button
          aria-expanded={active}
          onClick={() => setActive(!active)}
          className="focus-ring flex min-h-11 w-full justify-between text-xs"
        >
          <span>Order #1042</span>
          <span>{active ? "⌃" : "⌄"}</span>
        </button>
        {active && (
          <div className="rounded bg-surface-muted p-2 text-[10px]">2 items · Express delivery</div>
        )}
      </Panel>
    );
  if (variant === 4)
    return (
      <Panel>
        <button onClick={() => setActive(!active)} className="focus-ring text-xs">
          {active ? "Show" : "Hide"} Region
        </button>
        <MiniTable
          header="Account"
          rows={[
            ["North", active ? "" : "Riyadh"],
            ["West", active ? "" : "Jeddah"],
          ]}
        />
      </Panel>
    );
  if (variant === 5)
    return (
      <Panel>
        {active && (
          <button
            onClick={() => setActive(false)}
            className="focus-ring mb-2 rounded-full bg-primary/10 px-2 py-1 text-[10px]"
          >
            Overdue ×
          </button>
        )}
        <Status>{active ? "3 overdue invoices" : "12 invoices"}</Status>
        <div>
          <Action onClick={() => setActive(true)}>Filter overdue</Action>
        </div>
      </Panel>
    );
  if (variant === 6)
    return (
      <Panel>
        <button
          aria-expanded={!active}
          onClick={() => setActive(!active)}
          className="focus-ring flex w-full justify-between text-xs"
        >
          <b>September</b>
          <span>$4,800</span>
        </button>
        {!active && (
          <MiniTable
            header="Transaction"
            rows={[
              ["Hosting", "−$200"],
              ["Sales", "+$5,000"],
            ]}
          />
        )}
      </Panel>
    );
  if (variant === 7)
    return (
      <Panel>
        <MiniTable
          header="Job"
          rows={[
            ["Index", active ? "Running" : "Queued"],
            ["Build", "Running"],
          ]}
        />
        <Action onClick={() => setActive(true)}>Refresh statuses</Action>
      </Panel>
    );
  if (variant === 8)
    return (
      <Panel>
        <MiniTable
          header="Row"
          rows={[
            [String(active ? 11 : 1), "A"],
            [String(active ? 12 : 2), "B"],
          ]}
        />
        <div className="flex justify-between">
          <Status>{active ? "11–20" : "1–10"}</Status>
          <button onClick={() => setActive(true)} className="focus-ring min-h-11">
            Next →
          </button>
        </div>
      </Panel>
    );
  return (
    <Panel>
      <div className="grid grid-cols-3 gap-1">
        {[12, 48, 72, 34, 90, 55, 22, 64, 81].map((n, index) => (
          <button
            key={index}
            onClick={() => setValue(index)}
            aria-label={`Cell ${index + 1}: ${n}${active ? "%" : ""}`}
            className="focus-ring rounded bg-primary/10 p-2 text-[10px]"
          >
            {active ? `${n}%` : n}
          </button>
        ))}
      </div>
      <Action onClick={() => setActive(!active)}>Normalize values</Action>
    </Panel>
  );
}

function MiniTable({ header, rows }: { header: ReactNode; rows: string[][] }) {
  return (
    <div role="table" className="my-2 w-full text-[10px]">
      <div role="row" className="grid grid-cols-2 border-b py-1 font-semibold">
        <span>{header}</span>
        <span>Status</span>
      </div>
      {rows.map((row, index) => (
        <div role="row" key={index} className="grid grid-cols-2 border-b border-border py-1">
          <span>{row[0]}</span>
          <span>{row[1]}</span>
        </div>
      ))}
    </div>
  );
}

function OverlaysPreview({ active, setActive, value, setValue, variant }: PreviewProps) {
  const trigger = <Action onClick={() => setActive(true)}>Open</Action>;
  if (variant === 0)
    return (
      <>
        {trigger}
        {active && (
          <Overlay title="Confirm publish" onClose={() => setActive(false)}>
            <Action onClick={() => setActive(false)}>Confirm</Action>
          </Overlay>
        )}
      </>
    );
  if (variant === 1)
    return (
      <Panel className="relative overflow-hidden">
        {trigger}
        {active && (
          <aside className="absolute inset-y-0 end-0 w-2/3 border-s border-border bg-surface p-3 text-xs shadow-lg">
            <button aria-label="Close settings" onClick={() => setActive(false)}>
              ×
            </button>
            <b>Settings</b>
            <label className="mt-3 flex gap-2">
              <input type="checkbox" /> Compact mode
            </label>
          </aside>
        )}
      </Panel>
    );
  if (variant === 2)
    return (
      <div className="relative">
        <Action onClick={() => setActive(!active)}>Show filters</Action>
        {active && (
          <div className="absolute top-12 z-10 w-44 rounded-lg border border-border bg-surface p-3 text-xs shadow-lg">
            Status: Active
            <br />
            Owner: Me
          </div>
        )}
      </div>
    );
  if (variant === 3)
    return (
      <>
        {trigger}
        {active && (
          <Overlay title="Command palette" onClose={() => setActive(false)}>
            <input
              autoFocus
              aria-label="Search commands"
              className="h-10 w-full rounded border px-2"
            />
            <p className="mt-2 rounded bg-primary/10 p-2 text-xs">Create project</p>
          </Overlay>
        )}
      </>
    );
  if (variant === 4)
    return (
      <>
        {trigger}
        {active && (
          <Overlay title={`Image ${value} of 4`} onClose={() => setActive(false)}>
            <div className="grid h-20 place-items-center rounded bg-primary/10">Media preview</div>
            <button onClick={() => setValue(Math.min(4, value + 1))}>Next →</button>
          </Overlay>
        )}
      </>
    );
  if (variant === 5)
    return (
      <Panel className="relative h-40 overflow-hidden">
        {trigger}
        {active && (
          <div className="absolute inset-x-0 bottom-0 rounded-t-2xl border bg-surface p-3 shadow-lg">
            <div className="mx-auto mb-2 h-1 w-10 rounded bg-border" />
            <button className="min-h-11 text-xs">Share a copy</button>
          </div>
        )}
      </Panel>
    );
  if (variant === 6)
    return (
      <Panel>
        <div className="flex justify-between">
          <b className="text-xs">Notifications</b>
          <span className="rounded-full bg-primary px-2 text-[10px] text-primary-foreground">
            {active ? 0 : 3}
          </span>
        </div>
        <p className="my-2 text-xs">Build finished · Invite accepted</p>
        <Action onClick={() => setActive(true)}>Mark all read</Action>
      </Panel>
    );
  if (variant === 7)
    return (
      <Panel className="relative">
        <button className="rounded border p-2 text-xs">New project</button>
        {active && (
          <div className="absolute start-20 top-8 w-40 rounded-lg bg-foreground p-3 text-xs text-background shadow-lg">
            Step 1 of 3<br />
            Create your first project.
          </div>
        )}
        <div className="mt-3">
          <Action onClick={() => setActive(true)}>Start tour</Action>
        </div>
      </Panel>
    );
  if (variant === 8)
    return (
      <div className="relative">
        <Action onClick={() => setActive(!active)}>Row actions</Action>
        {active && (
          <div
            role="menu"
            className="absolute top-12 z-10 grid w-36 rounded-lg border bg-surface p-1 shadow-lg"
          >
            <button role="menuitem" className="min-h-10 text-start text-xs">
              Rename
            </button>
            <button role="menuitem" className="min-h-10 text-start text-xs">
              Duplicate
            </button>
          </div>
        )}
      </div>
    );
  return (
    <>
      {trigger}
      {active && (
        <Overlay title={`Create workspace · ${value}/2`} onClose={() => setActive(false)}>
          <p className="text-xs">{value === 1 ? "Workspace details" : "Member permissions"}</p>
          <Action onClick={() => setValue(2)}>Next</Action>
        </Overlay>
      )}
    </>
  );
}

function Overlay({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="absolute inset-2 z-20 grid place-items-center rounded-xl bg-foreground/20 p-3 backdrop-blur-sm"
    >
      <div className="w-full max-w-52 rounded-xl border border-border bg-surface p-3 shadow-xl">
        <button aria-label="Close" onClick={onClose} className="focus-ring float-end">
          ×
        </button>
        <h3 className="mb-3 text-sm font-semibold">{title}</h3>
        {children}
      </div>
    </div>
  );
}

function MarketingPreview({ active, setActive, value, setValue, variant }: PreviewProps) {
  if (variant === 0)
    return (
      <Panel className="text-center">
        <p className="label-mono">EARLY ACCESS</p>
        <h3 className="text-lg font-semibold">Build clearer interfaces.</h3>
        <input
          aria-label="Work email"
          className="my-2 h-11 w-full rounded border px-3 text-xs"
          placeholder="you@company.com"
        />
        <Action onClick={() => setActive(true)}>
          {active ? "You're on the list" : "Join waitlist"}
        </Action>
      </Panel>
    );
  if (variant === 1)
    return (
      <Panel>
        <h3 className="text-sm font-semibold">Usage estimate</h3>
        <input
          type="range"
          min="1"
          max="3"
          value={active ? 2 : 1}
          onChange={() => setActive(true)}
          className="my-3 w-full"
        />
        <p className="font-mono text-xs">
          {active ? "25k events · $24/mo" : "10k events · $12/mo"}
        </p>
      </Panel>
    );
  if (variant === 2)
    return (
      <Panel>
        <div className={cn("flex justify-around font-mono text-xs", !active && "animate-pulse")}>
          NOVA · AXIS · PULSE · LUMA
        </div>
        <Action onClick={() => setActive(!active)}>{active ? "Play logos" : "Pause logos"}</Action>
      </Panel>
    );
  if (variant === 3)
    return (
      <Panel>
        <blockquote className="text-xs">
          “{value === 1 ? "Our handoff is finally clear." : "The team ships with confidence."}”
        </blockquote>
        <p className="mt-2 font-mono text-[10px]">{value} of 3</p>
        <Action onClick={() => setValue(Math.min(3, value + 1))}>Next quote</Action>
      </Panel>
    );
  if (variant === 4)
    return (
      <Panel>
        <button
          aria-expanded={active}
          onClick={() => setActive(!active)}
          className="focus-ring flex min-h-11 w-full justify-between text-start text-xs"
        >
          <b>Can we use this commercially?</b>
          <span>+</span>
        </button>
        {active && (
          <p className="border-t pt-2 text-xs">
            Yes for original assets under the project terms shown on each record.
          </p>
        )}
      </Panel>
    );
  if (variant === 5)
    return (
      <Panel>
        <div className="grid grid-cols-3 gap-1 text-center text-[10px]">
          <b>Feature</b>
          <b className={!active ? "text-primary" : ""}>Pro</b>
          <b className={active ? "text-primary" : ""}>Team</b>
          <span>History</span>
          <span>30d</span>
          <span>∞</span>
        </div>
        <Action onClick={() => setActive(!active)}>Compare {active ? "Pro" : "Team"}</Action>
      </Panel>
    );
  if (variant === 6)
    return (
      <Panel className="flex items-center justify-between gap-2">
        <span className="text-xs">{active ? "Banner dismissed" : "Launch in 2 days"}</span>
        <Action onClick={() => setActive(!active)}>{active ? "Show" : "Dismiss"}</Action>
      </Panel>
    );
  if (variant === 7)
    return (
      <Panel>
        <div className="grid grid-cols-3 gap-2 text-center">
          <b>
            38%<small className="block font-normal">faster</small>
          </b>
          <b>
            2.1×<small className="block font-normal">reuse</small>
          </b>
          <b>
            14d<small className="block font-normal">sample</small>
          </b>
        </div>
        <Action onClick={() => setActive(!active)}>Show methodology</Action>
        {active && (
          <p className="mt-2 text-[10px]">
            Illustrative audited sample; not a public product claim.
          </p>
        )}
      </Panel>
    );
  if (variant === 8)
    return (
      <Panel>
        <div role="tablist" className="flex">
          <button
            role="tab"
            aria-selected={!active}
            onClick={() => setActive(false)}
            className="focus-ring min-h-11 flex-1"
          >
            Analyze
          </button>
          <button
            role="tab"
            aria-selected={active}
            onClick={() => setActive(true)}
            className="focus-ring min-h-11 flex-1"
          >
            Automate
          </button>
        </div>
        <div role="tabpanel" className="rounded bg-primary/10 p-3 text-xs">
          {active ? "Trigger → condition → action" : "Signals grouped by source"}
        </div>
      </Panel>
    );
  return (
    <Panel>
      <p className="label-mono">CASE STUDY</p>
      <h3 className="text-sm font-semibold">From scattered files to one system</h3>
      <p className="my-2 text-xs">A structured migration reduced duplicate decisions.</p>
      <Action onClick={() => setActive(!active)}>Read implementation</Action>
      {active && <p className="mt-2 text-[10px]">Audit → tokens → components → adoption review.</p>}
    </Panel>
  );
}

function AuthPreview({ active, setActive, value, setValue, variant }: PreviewProps) {
  if (variant === 0)
    return (
      <AuthCard
        title="Welcome back"
        action={active ? "Signed in" : "Sign in"}
        onAction={() => setActive(true)}
        fields={["Email", "Password"]}
      />
    );
  if (variant === 1)
    return (
      <AuthCard
        title={`Create account · ${active ? 2 : 1}/2`}
        action="Continue"
        onAction={() => setActive(true)}
        fields={active ? ["Team size", "Role"] : ["Name", "Email"]}
      />
    );
  if (variant === 2)
    return (
      <AuthCard
        title="Verify your email"
        action={active ? "Verified" : "Verify code"}
        onAction={() => setActive(true)}
        fields={["482916"]}
      />
    );
  if (variant === 3)
    return (
      <Panel className="text-center">
        <div className="text-3xl">◉</div>
        <h3 className="text-sm font-semibold">Sign in with a passkey</h3>
        <p className="my-2 text-xs">Use this device or choose password fallback.</p>
        <Action onClick={() => setActive(true)}>
          {active ? "Passkey accepted" : "Use passkey"}
        </Action>
      </Panel>
    );
  if (variant === 4)
    return (
      <AuthCard
        title="Reset password"
        action={active ? "Check your inbox" : "Send reset link"}
        onAction={() => setActive(true)}
        fields={["Email"]}
      />
    );
  if (variant === 5)
    return (
      <Panel>
        <h3 className="text-xs font-semibold">Active sessions</h3>
        {["This browser", "Tablet", "Phone"].slice(0, active ? 2 : 3).map((item) => (
          <div key={item} className="flex justify-between border-b py-2 text-[10px]">
            <span>{item}</span>
            <span>Active</span>
          </div>
        ))}
        <Action onClick={() => setActive(true)}>Revoke tablet</Action>
      </Panel>
    );
  if (variant === 6)
    return (
      <AuthCard
        title="Public profile"
        action={active ? "Profile saved" : "Save profile"}
        onAction={() => setActive(true)}
        fields={[active ? "Amina Alharbi" : "Amina", "Product designer"]}
      />
    );
  if (variant === 7)
    return (
      <Panel>
        <input
          aria-label="Invite email"
          className="h-11 w-full rounded border px-3 text-xs"
          placeholder="teammate@company.com"
        />
        <select aria-label="Role" className="my-2 h-11 w-full rounded border px-2 text-xs">
          <option>Editor</option>
        </select>
        <Action onClick={() => setActive(true)}>
          {active ? "Invite pending" : "Send invitation"}
        </Action>
      </Panel>
    );
  if (variant === 8)
    return (
      <Panel>
        <h3 className="text-xs font-semibold">Editor permissions</h3>
        {["View", "Edit", "Comment", "Export"].map((item, index) => (
          <label key={item} className="flex min-h-8 items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={index < 3 || active}
              onChange={() => index === 3 && setActive(!active)}
            />
            {item}
          </label>
        ))}
      </Panel>
    );
  return (
    <Panel>
      <h3 className="text-sm font-semibold text-red-600">Delete account</h3>
      <p className="my-2 text-xs">This preview never performs deletion.</p>
      <Action danger onClick={() => setActive(true)}>
        {active ? "Type DELETE to continue" : "Begin deletion"}
      </Action>
    </Panel>
  );
}

function AuthCard({
  title,
  fields,
  action,
  onAction,
}: {
  title: string;
  fields: string[];
  action: string;
  onAction: () => void;
}) {
  return (
    <Panel>
      <h3 className="text-sm font-semibold">{title}</h3>
      {fields.map((field) => (
        <input
          key={field}
          aria-label={field}
          placeholder={field}
          className="mt-2 h-10 w-full rounded border border-border bg-background px-3 text-xs"
        />
      ))}
      <div className="mt-2">
        <Action onClick={onAction}>{action}</Action>
      </div>
    </Panel>
  );
}

function AiPreview({ active, setActive, value, setValue, variant }: PreviewProps) {
  if (variant === 0)
    return (
      <Panel>
        {active && (
          <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px]">brief.pdf ×</span>
        )}
        <textarea
          aria-label="Message"
          className="mt-2 w-full rounded border p-2 text-xs"
          placeholder="Ask anything…"
        />
        <Action onClick={() => setActive(true)}>Attach brief</Action>
      </Panel>
    );
  if (variant === 1)
    return (
      <Panel>
        <p className="text-xs">
          {active ? "The answer is arriving token by token ▍" : "Ready to generate an answer."}
        </p>
        <Action onClick={() => setActive(!active)}>
          {active ? "Stop generating" : "Generate answer"}
        </Action>
      </Panel>
    );
  if (variant === 2)
    return (
      <Panel>
        <button
          role="combobox"
          onClick={() => setActive(!active)}
          className="focus-ring min-h-11 w-full rounded border text-xs"
        >
          {active ? "Reasoning · deeper analysis" : "Fast · low latency"}
        </button>
      </Panel>
    );
  if (variant === 3)
    return (
      <Panel>
        <p className="text-xs">Try a prompt</p>
        <button
          onClick={() => setActive(true)}
          className="focus-ring mt-2 w-full rounded border p-3 text-start text-xs"
        >
          Summarize this research brief
        </button>
        {active && (
          <textarea
            readOnly
            value="Summarize this research brief"
            className="mt-2 w-full rounded border p-2 text-xs"
          />
        )}
      </Panel>
    );
  if (variant === 4)
    return (
      <Panel>
        <div className="flex items-center gap-2 text-xs">
          <span
            className={cn(
              "size-3 rounded-full",
              active ? "animate-pulse bg-primary" : "bg-muted-foreground",
            )}
          />
          <span>{active ? "Running search…" : "Search queued"}</span>
        </div>
        <Action onClick={() => setActive(true)}>Run search tool</Action>
      </Panel>
    );
  if (variant === 5)
    return (
      <Panel>
        <p className="text-xs">
          The verified catalog contains 100 assets{" "}
          <button onClick={() => setActive(!active)} className="focus-ring text-primary">
            [1]
          </button>
          .
        </p>
        {active && (
          <aside className="mt-2 rounded bg-surface-muted p-2 text-[10px]">
            Source 1 · Phase 1 intake manifest
          </aside>
        )}
      </Panel>
    );
  if (variant === 6)
    return (
      <Panel>
        <p className="text-xs">Alternative response draft {value}</p>
        <div className="flex items-center gap-2">
          <Action onClick={() => setValue(value + 1)}>Regenerate</Action>
          <Status>
            Branch {value} of {value}
          </Status>
        </div>
      </Panel>
    );
  if (variant === 7)
    return (
      <Panel>
        <Action onClick={() => setActive(true)}>
          {active ? "Transcript ready" : "Record sample"}
        </Action>
        {active && (
          <textarea
            aria-label="Transcript review"
            defaultValue="Let's review the launch plan."
            className="mt-2 w-full rounded border p-2 text-xs"
          />
        )}
      </Panel>
    );
  if (variant === 8)
    return (
      <Panel>
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <button className="rounded border p-2">Editorial</button>
          <button className="rounded border p-2">16:9</button>
        </div>
        <Action onClick={() => setActive(true)}>Build image prompt</Action>
        {active && <p className="mt-2 text-xs">Editorial launch scene · wide composition</p>}
      </Panel>
    );
  return (
    <Panel>
      <div className="rounded border border-amber-500/40 bg-amber-500/10 p-3 text-xs">
        <b>Request paused</b>
        <p className="mt-1">Review a safer, privacy-preserving alternative.</p>
      </div>
      <Action onClick={() => setActive(true)}>
        {active ? "Safer option ready" : "Review safer option"}
      </Action>
    </Panel>
  );
}

function FilePreview({ active, setActive, value, setValue, variant }: PreviewProps) {
  if (variant === 0)
    return (
      <Panel className="border-dashed text-center">
        <button onClick={() => setActive(true)} className="focus-ring min-h-20 w-full text-xs">
          {active ? "2 accepted · 1 rejected" : "Drop files or choose"}
        </button>
      </Panel>
    );
  if (variant === 1)
    return (
      <Panel>
        {["hero.png", "brief.pdf", "demo.mp4"].map((file, index) => (
          <div key={file} className="my-1 text-[10px]">
            <span>{file}</span>
            <div className="h-1 rounded bg-surface-muted">
              <div className={cn("h-full bg-primary", active && index === 0 ? "w-2/3" : "w-0")} />
            </div>
          </div>
        ))}
        <Action onClick={() => setActive(true)}>Start uploads</Action>
      </Panel>
    );
  if (variant === 2)
    return (
      <Panel>
        <div
          className={cn(
            "mx-auto grid place-items-center bg-primary/10 transition-all",
            active ? "h-20 w-36" : "size-24",
          )}
        >
          Crop frame
        </div>
        <Action onClick={() => setActive(!active)}>
          {active ? "Use square crop" : "Use landscape crop"}
        </Action>
      </Panel>
    );
  if (variant === 3)
    return (
      <Panel>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <button
              key={item}
              onClick={() => setValue(item)}
              className={cn(
                "focus-ring grid aspect-square place-items-center rounded bg-primary/10",
                value === item && "ring-2 ring-primary",
              )}
            >
              {value === item ? "✓" : item}
            </button>
          ))}
        </div>
        <Status>{value > 1 ? "1 selected" : "0 selected"}</Status>
      </Panel>
    );
  if (variant === 4)
    return (
      <Panel>
        <div className="h-2 rounded bg-surface-muted">
          <div className={cn("h-full rounded bg-primary", active ? "w-1/2" : "w-1/6")} />
        </div>
        <div className="mt-2 flex justify-between">
          <Status>{active ? "00:42 / 01:20" : "00:12 / 01:20"}</Status>
          <button onClick={() => setActive(true)}>Seek</button>
        </div>
      </Panel>
    );
  if (variant === 5)
    return (
      <Panel>
        <button
          aria-expanded={active}
          onClick={() => setActive(!active)}
          className="focus-ring min-h-11 text-xs"
        >
          {active ? "▾" : "▸"} Assets
        </button>
        {active && (
          <div className="ms-5 text-xs">
            Images
            <br />
            Video
            <br />
            Documents
          </div>
        )}
      </Panel>
    );
  if (variant === 6)
    return (
      <Panel>
        {active ? (
          <input
            autoFocus
            defaultValue="hero-approved.png"
            className="h-11 w-full rounded border px-2 text-xs"
          />
        ) : (
          <p className="text-xs">hero-final.png</p>
        )}
        <Action onClick={() => setActive(!active)}>{active ? "Save name" : "Rename file"}</Action>
      </Panel>
    );
  if (variant === 7)
    return (
      <Panel>
        <div className="flex items-center gap-3">
          <div className="grid size-16 place-items-center rounded-full border-8 border-primary/30 font-mono text-xs">
            64%
          </div>
          <Status>64 GB of 100 GB</Status>
        </div>
        <Action onClick={() => setActive(!active)}>Show breakdown</Action>
        {active && <p className="text-[10px]">Images 32 · Video 24 · Docs 8 GB</p>}
      </Panel>
    );
  if (variant === 8)
    return (
      <Panel>
        <div className="flex items-center justify-between text-xs">
          <span>● Amina</span>
          <button onClick={() => setActive(!active)} className="focus-ring min-h-11">
            {active ? "Editor" : "Viewer"} ▾
          </button>
        </div>
        <div className="border-t pt-2 text-[10px]">Link access: Restricted</div>
      </Panel>
    );
  return (
    <Panel>
      <ol className="text-xs">
        {[4, 3, 2, 1].map((version) => (
          <li key={version}>
            <button
              onClick={() => setValue(version)}
              className={cn(
                "focus-ring w-full rounded p-2 text-start",
                value === version && "bg-primary/10",
              )}
            >
              Version {version}
              {version === 4 ? " · Current" : ""}
            </button>
          </li>
        ))}
      </ol>
      <Status>Previewing version {value}</Status>
    </Panel>
  );
}

function WorkflowPreview({ active, setActive, value, setValue, variant }: PreviewProps) {
  if (variant === 0)
    return (
      <Panel>
        <div className="flex justify-between text-xs">
          <button onClick={() => setActive(false)}>←</button>
          <b>{active ? "October 2026" : "September 2026"}</b>
          <button onClick={() => setActive(true)}>→</button>
        </div>
        <div className="mt-2 grid grid-cols-7 gap-1 text-center text-[9px]">
          {Array.from({ length: 21 }, (_, index) => (
            <button key={index} className="focus-ring aspect-square rounded">
              {index + 1}
            </button>
          ))}
        </div>
      </Panel>
    );
  if (variant === 1)
    return (
      <Panel>
        <div className="grid grid-cols-3 gap-2">
          {["13:00", "14:30", "16:00"].map((time, index) => (
            <button
              key={time}
              onClick={() => setValue(index)}
              className={cn(
                "focus-ring min-h-11 rounded border text-xs",
                value === index && "bg-primary text-primary-foreground",
              )}
            >
              {time}
            </button>
          ))}
        </div>
      </Panel>
    );
  if (variant === 2)
    return (
      <Panel>
        <h3 className="text-xs font-semibold">Same instant</h3>
        <p className="my-2 font-mono text-sm">{active ? "13:00 London" : "15:00 Riyadh"}</p>
        <Action onClick={() => setActive(!active)}>Switch timezone</Action>
      </Panel>
    );
  if (variant === 3)
    return (
      <Panel>
        <label className="text-xs">
          Repeats
          <select onChange={() => setActive(true)} className="mt-1 h-11 w-full rounded border px-2">
            <option>Every week</option>
            <option>Every 2 weeks</option>
          </select>
        </label>
        <Status>{active ? "Every 2 weeks" : "Every week"}</Status>
      </Panel>
    );
  if (variant === 4)
    return (
      <Panel>
        <div className="grid grid-cols-3 gap-2 text-[10px]">
          <section className="rounded bg-surface-muted p-2">To do</section>
          <section className="rounded bg-primary/10 p-2">
            In progress
            {!active && <button className="mt-2 block rounded bg-surface p-2">Review copy</button>}
          </section>
          <section className="rounded bg-surface-muted p-2">
            Review
            {active && <button className="mt-2 block rounded bg-surface p-2">Review copy</button>}
          </section>
        </div>
        <Action onClick={() => setActive(true)}>Move to review</Action>
      </Panel>
    );
  if (variant === 5)
    return (
      <Panel>
        <ol className="flex justify-between text-[10px]">
          <li>✓ Request</li>
          <li className={active ? "" : "text-primary"}>{active ? "✓ Manager" : "● Manager"}</li>
          <li className={active ? "text-primary" : ""}>{active ? "● Finance" : "○ Finance"}</li>
        </ol>
        <Action onClick={() => setActive(true)}>Approve request</Action>
      </Panel>
    );
  if (variant === 6)
    return (
      <Panel>
        <div className="flex items-center justify-between text-[10px]">
          <span>● Brief</span>
          <span>—</span>
          <span>● Design</span>
          <span>{active ? "→" : "—"}</span>
          <span>○ Build</span>
        </div>
        <Action onClick={() => setActive(!active)}>Show dependencies</Action>
      </Panel>
    );
  if (variant === 7)
    return (
      <Panel>
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <span className="rounded border p-2">Audit session</span>
          <span className="rounded border p-2">Sep 16</span>
          <span className="rounded border p-2">14:30</span>
          <span className="rounded border p-2">Amina</span>
        </div>
        <Action onClick={() => setActive(true)}>
          {active ? "Booking summary ready" : "Review booking"}
        </Action>
      </Panel>
    );
  if (variant === 8)
    return (
      <Panel className={cn("border-s-4", active ? "border-s-red-500" : "border-s-emerald-500")}>
        <Status>{active ? "Escalated · owner notified" : "42 min remaining · on track"}</Status>
        <div className="mt-2">
          <Action onClick={() => setActive(true)}>Simulate escalation</Action>
        </div>
      </Panel>
    );
  return (
    <Panel>
      <div className="grid gap-1 text-[10px]">
        <span className="rounded bg-primary/10 p-2">When: file uploaded</span>
        {active && <span className="rounded border p-2">If: type is PDF</span>}
        <span className="rounded bg-primary/10 p-2">Then: request review</span>
      </div>
      <Action onClick={() => setActive(true)}>Add condition</Action>
    </Panel>
  );
}
