import { cn } from "@/lib/utils";

type TemplatePreviewProps = {
  templateId: string;
};

const line = "block h-1 rounded-full bg-foreground/15";

function SaaSPreview() {
  return (
    <div className="grid h-full grid-cols-[1.3fr_1fr] gap-3 p-5">
      <div className="flex flex-col justify-center">
        <span className="label-mono text-primary">NEW RELEASE</span>
        <strong className="mt-2 max-w-36 font-display text-lg leading-tight">
          Ship your next idea.
        </strong>
        <span className={cn(line, "mt-3 w-4/5")} />
        <span className={cn(line, "mt-1.5 w-3/5")} />
        <span className="mt-3 w-fit rounded bg-primary px-3 py-1 font-mono text-[8px] text-primary-foreground">
          Start building
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5 py-2">
        <span className="col-span-2 rounded border border-border bg-surface p-2 font-mono text-[8px]">
          Analytics +24%
        </span>
        <span className="rounded bg-primary/15" />
        <span className="rounded border border-border bg-surface" />
      </div>
    </div>
  );
}

function ConsolePreview() {
  return (
    <div className="flex h-full gap-2 p-4 font-mono text-[8px]">
      <aside className="flex w-14 flex-col gap-1.5 rounded bg-foreground p-2 text-background">
        <b className="mb-2 text-[9px]">OPS</b>
        {["Overview", "Jobs", "Logs", "Team"].map((item, index) => (
          <span
            key={item}
            className={cn("rounded px-1 py-1", index === 1 && "bg-primary text-primary-foreground")}
          >
            {item}
          </span>
        ))}
      </aside>
      <div className="flex-1 rounded border border-border bg-surface p-2">
        <div className="flex justify-between">
          <b>Runtime</b>
          <span className="text-primary">● Live</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {["84%", "12.4k", "38ms"].map((value) => (
            <span
              key={value}
              className="rounded bg-surface-muted p-2 text-center font-display text-xs font-bold"
            >
              {value}
            </span>
          ))}
        </div>
        <div className="mt-2 space-y-1.5">
          {[0, 1, 2].map((item) => (
            <span key={item} className={cn(line, item === 1 ? "w-4/5" : "w-full")} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DocsPreview() {
  return (
    <div className="flex h-full p-4 text-[8px]">
      <div className="w-20 border-e border-border pe-3 font-mono text-muted-foreground">
        <b className="text-foreground">DOCUMENTATION</b>
        {["Start", "Install", "API", "Examples"].map((item, index) => (
          <div key={item} className={cn("mt-2", index === 2 && "text-primary")}>
            {item}
          </div>
        ))}
      </div>
      <article className="flex-1 ps-4">
        <span className="font-mono text-primary">GET /v1/assets</span>
        <h3 className="mt-1 font-display text-base font-bold">Catalog API</h3>
        <div className="mt-2 space-y-1.5">
          <span className={line} />
          <span className={cn(line, "w-2/3")} />
        </div>
        <pre className="mt-3 rounded bg-foreground p-2 font-mono text-[7px] text-background">
          curl fabrik.dev/assets
        </pre>
      </article>
    </div>
  );
}

function StorePreview() {
  return (
    <div className="grid h-full grid-cols-[1fr_1.4fr] gap-3 p-4">
      <div className="relative overflow-hidden rounded bg-primary/15">
        <span className="absolute inset-x-4 bottom-3 h-14 rounded-t-full bg-primary/35" />
        <span className="absolute left-1/2 top-5 h-16 w-10 -translate-x-1/2 rounded-t-full bg-foreground" />
      </div>
      <div className="flex flex-col justify-center">
        <span className="label-mono">NEW COLLECTION</span>
        <strong className="mt-2 font-display text-base">Form No. 04</strong>
        <span className="mt-1 font-mono text-[10px] text-muted-foreground">$128.00</span>
        <div className="mt-3 flex gap-1.5">
          {[0, 1, 2].map((item) => (
            <span
              key={item}
              className={cn(
                "size-4 rounded-full border",
                item === 0 ? "bg-primary" : item === 1 ? "bg-foreground" : "bg-surface",
              )}
            />
          ))}
        </div>
        <span className="mt-3 rounded bg-foreground py-1.5 text-center font-mono text-[8px] text-background">
          Add to bag
        </span>
      </div>
    </div>
  );
}

function CheckoutPreview() {
  return (
    <div className="grid h-full grid-cols-[1.2fr_0.8fr] gap-3 p-4 font-mono text-[8px]">
      <div>
        <div className="mb-3 flex items-center gap-1">
          <span className="grid size-4 place-items-center rounded-full bg-primary text-primary-foreground">
            1
          </span>
          <span className="h-px flex-1 bg-primary" />
          <span className="grid size-4 place-items-center rounded-full border">2</span>
          <span className="h-px flex-1 bg-border" />
          <span className="grid size-4 place-items-center rounded-full border">3</span>
        </div>
        {["Canvas tote", "Studio notebook"].map((item, index) => (
          <div
            key={item}
            className="mb-2 flex items-center gap-2 rounded border border-border bg-surface p-2"
          >
            <span className={cn("size-8 rounded", index ? "bg-accent/25" : "bg-primary/20")} />
            <span className="flex-1">
              {item}
              <small className="mt-1 block text-muted-foreground">Qty 1</small>
            </span>
            <b>${index ? 18 : 42}</b>
          </div>
        ))}
      </div>
      <div className="rounded bg-foreground p-3 text-background">
        <b>Order</b>
        <div className="mt-3 flex justify-between text-background/65">
          <span>Subtotal</span>
          <span>$60</span>
        </div>
        <div className="mt-2 flex justify-between">
          <span>Total</span>
          <b>$66</b>
        </div>
        <span className="mt-4 block rounded bg-primary py-2 text-center text-primary-foreground">
          Pay now
        </span>
      </div>
    </div>
  );
}

function AnalyticsPreview() {
  return (
    <div className="grid h-full grid-cols-[1.5fr_0.7fr] gap-2 p-4">
      <div className="rounded border border-border bg-surface p-3">
        <div className="flex justify-between">
          <span className="font-mono text-[8px] text-muted-foreground">REVENUE</span>
          <b className="font-display text-sm">$84,290</b>
        </div>
        <div className="mt-4 flex h-16 items-end gap-1">
          {[35, 58, 44, 76, 55, 88, 70, 96, 82].map((height, index) => (
            <span
              key={index}
              className={cn("flex-1 rounded-t", index > 6 ? "bg-primary" : "bg-accent/30")}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[7px] text-muted-foreground">
          <span>SEP 01</span>
          <span>SEP 17</span>
        </div>
      </div>
      <div className="grid gap-2">
        <div className="rounded bg-primary p-2 text-primary-foreground">
          <span className="font-mono text-[7px]">CONVERSION</span>
          <b className="mt-1 block font-display text-xl">18.4%</b>
        </div>
        <div className="grid place-items-center rounded border border-border bg-surface">
          <span className="grid size-11 place-items-center rounded-full border-4 border-primary font-mono text-[9px]">
            72%
          </span>
        </div>
      </div>
    </div>
  );
}

function SupportPreview() {
  return (
    <div className="grid h-full grid-cols-[0.75fr_1.25fr] gap-px bg-border font-mono text-[8px]">
      <div className="bg-surface p-3">
        <b>INBOX</b>
        {["Payment failed", "Export issue", "Invite team"].map((item, index) => (
          <div
            key={item}
            className={cn(
              "mt-2 rounded p-2",
              index === 0 ? "bg-primary/15 text-primary" : "bg-surface-muted",
            )}
          >
            {item}
          </div>
        ))}
      </div>
      <div className="bg-surface p-3">
        <div className="flex justify-between">
          <b>#4821</b>
          <span className="rounded-full bg-accent/20 px-2 py-0.5 text-accent">OPEN</span>
        </div>
        <div className="mt-3 rounded-e rounded-bl bg-surface-muted p-2">
          I cannot complete the payment.
        </div>
        <div className="ms-5 mt-2 rounded-s rounded-br bg-primary p-2 text-primary-foreground">
          I’m checking this for you now.
        </div>
        <div className="mt-3 rounded border border-border p-2 text-muted-foreground">
          Write a reply… <span className="float-end text-primary">Send</span>
        </div>
      </div>
    </div>
  );
}

function DeveloperPreview() {
  return (
    <div className="h-full bg-foreground p-4 font-mono text-[8px] text-background">
      <div className="flex items-center justify-between border-b border-background/15 pb-2">
        <b>API CONSOLE</b>
        <span className="text-primary">200 OK · 42ms</span>
      </div>
      <div className="mt-3 flex gap-2">
        <span className="rounded bg-primary px-2 py-1 text-primary-foreground">POST</span>
        <span className="flex-1 rounded border border-background/15 px-2 py-1 text-background/60">
          /v1/deployments
        </span>
        <span className="rounded border border-background/20 px-2 py-1">Send</span>
      </div>
      <pre className="mt-3 leading-relaxed text-background/65">
        <span className="text-primary">{"{"}</span>
        {"\n"} "project": <span className="text-accent">"fabrik"</span>,{"\n"} "region":{" "}
        <span className="text-accent">"riyadh"</span>
        {"\n"}
        <span className="text-primary">{"}"}</span>
      </pre>
    </div>
  );
}

function FinancePreview() {
  const rows = [
    ["Design services", "+$8,400"],
    ["Cloud hosting", "−$680"],
    ["Payroll", "−$4,210"],
  ];
  return (
    <div className="h-full p-4">
      <div className="flex items-end justify-between">
        <div>
          <span className="label-mono">CASH FLOW</span>
          <b className="mt-1 block font-display text-xl">$128,420</b>
        </div>
        <span className="rounded bg-primary/15 px-2 py-1 font-mono text-[8px] text-primary">
          +8.2%
        </span>
      </div>
      <div className="mt-3 border-t border-border font-mono text-[8px]">
        {rows.map(([name, value], index) => (
          <div key={name} className="grid grid-cols-[1fr_auto] border-b border-border py-2">
            <span>
              <i
                className={cn(
                  "me-2 inline-block size-1.5 rounded-full",
                  index === 0 ? "bg-primary" : "bg-destructive",
                )}
              />
              {name}
            </span>
            <b className={index === 0 ? "text-primary" : ""}>{value}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

function CarePreview() {
  return (
    <div className="grid h-full grid-cols-[0.8fr_1.2fr] gap-3 p-4">
      <div className="grid place-items-center rounded bg-accent/15">
        <div className="text-center">
          <span className="font-mono text-[8px] text-muted-foreground">HEART RATE</span>
          <b className="mt-1 block font-display text-2xl text-accent">72</b>
          <small className="font-mono text-[7px]">BPM</small>
          <div className="mt-3 flex items-center gap-1 text-accent">⌁⌁⌁</div>
        </div>
      </div>
      <div>
        <span className="label-mono">TODAY'S PLAN</span>
        {["Morning medication", "20 min walk", "Log blood pressure"].map((item, index) => (
          <div
            key={item}
            className="mt-2 flex items-center gap-2 rounded border border-border p-2 font-mono text-[8px]"
          >
            <span
              className={cn(
                "grid size-4 place-items-center rounded-full border",
                index < 2 && "border-primary bg-primary text-primary-foreground",
              )}
            >
              {index < 2 ? "✓" : ""}
            </span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function LearningPreview() {
  return (
    <div className="grid h-full grid-cols-[1.3fr_0.7fr] gap-3 p-4">
      <div className="relative grid place-items-center rounded border border-border bg-surface shadow-sm">
        <span className="absolute left-3 top-3 label-mono">CARD 12 / 24</span>
        <div className="text-center">
          <span className="font-display text-lg font-bold">Encapsulation</span>
          <p className="mt-2 max-w-36 font-mono text-[8px] text-muted-foreground">
            Bundling data and methods into one unit.
          </p>
        </div>
        <span className="absolute inset-x-3 bottom-3 rounded bg-primary py-1 text-center font-mono text-[8px] text-primary-foreground">
          Reveal answer
        </span>
      </div>
      <div>
        <span className="label-mono">PROGRESS</span>
        <div className="mt-3 grid aspect-square place-items-center rounded-full border-[6px] border-primary">
          <b className="font-display text-lg">68%</b>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1">
          {[1, 1, 1, 1, 0, 0].map((done, index) => (
            <span
              key={index}
              className={cn("h-3 rounded-sm", done ? "bg-primary" : "bg-surface-muted")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PeoplePreview() {
  return (
    <div className="grid h-full grid-cols-[0.75fr_1.25fr] gap-3 p-4">
      <div>
        <span className="label-mono">TEAM</span>
        {["AM", "SK", "NO", "JD"].map((initials, index) => (
          <div
            key={initials}
            className={cn(
              "mt-2 flex items-center gap-2 rounded p-1.5 font-mono text-[8px]",
              index === 1 && "bg-primary/15 text-primary",
            )}
          >
            <span
              className={cn(
                "grid size-6 place-items-center rounded-full",
                index === 1 ? "bg-primary text-primary-foreground" : "bg-surface-muted",
              )}
            >
              {initials}
            </span>
            {["Ahmed", "Sara", "Noura", "John"][index]}
          </div>
        ))}
      </div>
      <div className="rounded border border-border bg-surface p-3">
        <div className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-full bg-primary font-display font-bold text-primary-foreground">
            SK
          </span>
          <div>
            <b className="font-display text-sm">Sara Khalid</b>
            <small className="block font-mono text-[7px] text-muted-foreground">
              Product Designer
            </small>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {[
            ["Reviews", "12"],
            ["Time off", "8d"],
          ].map(([label, value]) => (
            <div key={label} className="rounded bg-surface-muted p-2">
              <span className="font-mono text-[7px] text-muted-foreground">{label}</span>
              <b className="block font-display text-base">{value}</b>
            </div>
          ))}
        </div>
        <span className="mt-3 block rounded border border-border py-1.5 text-center font-mono text-[8px]">
          View profile
        </span>
      </div>
    </div>
  );
}

function FilmPreview() {
  return (
    <div className="grid h-full grid-cols-[0.7fr_1.3fr] bg-foreground p-4 text-background">
      <div className="border-e border-background/15 pe-3 font-mono text-[8px]">
        <span className="text-primary">SCENE 18B</span>
        <b className="mt-2 block font-display text-base">Night exterior</b>
        <div className="mt-4 space-y-2 text-background/60">
          <span className="block">CAST · 03</span>
          <span className="block">PROPS · 07</span>
          <span className="block">VFX · 02</span>
        </div>
      </div>
      <div className="ps-3 font-mono text-[8px]">
        <div className="mb-3 flex justify-between">
          <b>SHOT LIST</b>
          <span className="text-primary">6 / 9 READY</span>
        </div>
        {["A · Wide master", "B · Track left", "C · Insert detail"].map((shot, i) => (
          <div
            key={shot}
            className="mb-2 grid grid-cols-[16px_1fr_auto] items-center gap-2 rounded border border-background/15 p-2"
          >
            <span className="grid size-4 place-items-center rounded bg-primary text-primary-foreground">
              {i + 1}
            </span>
            <span>{shot}</span>
            <span className="text-background/45">{["35mm", "50mm", "85mm"][i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LiveEventPreview() {
  return (
    <div className="relative h-full overflow-hidden bg-foreground p-4 text-background">
      <div className="flex items-center justify-between font-mono text-[8px]">
        <b>STAGE A · LIVE</b>
        <span className="text-primary">T− 00:18:42</span>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-1">
        {[38, 64, 88, 52, 74].map((level, i) => (
          <div
            key={i}
            className="flex h-20 flex-col justify-end rounded border border-background/15 p-1"
          >
            <span className="rounded-sm bg-primary" style={{ height: `${level}%` }} />
            <small className="mt-1 text-center font-mono text-[6px]">CH {i + 1}</small>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-4 bottom-3 flex gap-1 font-mono text-[7px]">
        {["DOCK 2", "LINE CHECK", "DOORS"].map((item, i) => (
          <span
            key={item}
            className={cn(
              "flex-1 rounded px-2 py-1 text-center",
              i === 1 ? "bg-primary text-primary-foreground" : "bg-background/10",
            )}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ShelterPreview() {
  return (
    <div className="grid h-full grid-cols-[1fr_1.2fr] gap-3 p-4 font-mono text-[8px]">
      <div>
        <span className="label-mono">ARRIVALS</span>
        {[
          ["A12", "Priority"],
          ["B07", "Family"],
          ["C03", "Access"],
        ].map(([id, state], i) => (
          <div
            key={id}
            className={cn(
              "mt-2 rounded border p-2",
              i === 0 ? "border-primary bg-primary/10" : "border-border bg-surface",
            )}
          >
            <b>{id}</b>
            <span className="float-end text-muted-foreground">{state}</span>
          </div>
        ))}
      </div>
      <div className="rounded border border-border bg-surface p-3">
        <div className="flex justify-between">
          <b>BED MAP</b>
          <span className="text-primary">18 OPEN</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {Array.from({ length: 16 }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-5 rounded-sm",
                [2, 5, 6, 11].includes(i) ? "bg-primary" : "bg-surface-muted",
              )}
            />
          ))}
        </div>
        <span className="mt-3 block rounded bg-foreground py-1.5 text-center text-background">
          Assign household
        </span>
      </div>
    </div>
  );
}

function MuseumPreview() {
  return (
    <div className="grid h-full grid-cols-[1.25fr_0.75fr] gap-3 p-4">
      <div className="relative rounded border border-border bg-surface">
        <span className="absolute inset-x-4 top-4 h-px bg-border" />
        <span className="absolute bottom-4 left-1/2 h-20 w-16 -translate-x-1/2 rounded-t-full border border-primary/40 bg-primary/10" />
        <span className="absolute bottom-5 left-1/2 h-12 w-7 -translate-x-1/2 bg-foreground" />
        <span className="absolute bottom-2 left-2 font-mono text-[7px] text-muted-foreground">
          CASE 04 · SEALED
        </span>
      </div>
      <div className="font-mono text-[8px]">
        <span className="label-mono">OBJECT MOVE</span>
        {["Condition", "Escort", "Route", "Climate"].map((item, i) => (
          <div key={item} className="mt-2 flex items-center gap-2">
            <span
              className={cn(
                "grid size-4 place-items-center rounded-full",
                i < 3 ? "bg-primary text-primary-foreground" : "border border-border",
              )}
            >
              {i < 3 ? "✓" : ""}
            </span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function GeologyPreview() {
  const beds = [18, 9, 22, 13, 28];
  return (
    <div className="grid h-full grid-cols-[0.75fr_1.25fr] gap-3 p-4">
      <div className="flex flex-col-reverse rounded border border-border bg-surface p-2">
        {beds.map((h, i) => (
          <span
            key={i}
            className={cn(
              "border-t border-foreground/20",
              i % 2 ? "bg-primary/20" : "bg-accent/20",
            )}
            style={{ height: h }}
          />
        ))}
      </div>
      <div>
        <span className="label-mono">SECTION K−04</span>
        <b className="mt-2 block font-display text-lg">14.8 m logged</b>
        <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[8px]">
          {[
            ["Samples", "07"],
            ["Contacts", "05"],
            ["Strike", "064°"],
            ["Dip", "18°"],
          ].map(([label, value]) => (
            <span key={label} className="rounded bg-surface-muted p-2">
              <small className="text-muted-foreground">{label}</small>
              <b className="mt-1 block text-primary">{value}</b>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function LocalizationPreview() {
  return (
    <div className="h-full p-4 font-mono text-[8px]">
      <div className="mb-3 flex justify-between">
        <b>SEGMENT QA</b>
        <span className="text-primary">AR · 94%</span>
      </div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded border border-border bg-border">
        <div className="bg-surface p-3">
          <span className="text-muted-foreground">SOURCE</span>
          <p className="mt-2 font-sans text-[10px] leading-relaxed">
            Build products your customers will love.
          </p>
        </div>
        <div className="bg-surface p-3 text-end" dir="rtl">
          <span className="text-muted-foreground">الترجمة</span>
          <p className="mt-2 font-sans text-[10px] leading-relaxed">ابنِ منتجات يحبها عملاؤك.</p>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        {["Terminology", "Numbers", "RTL"].map((item, i) => (
          <span
            key={item}
            className={cn(
              "rounded px-2 py-1",
              i === 2 ? "bg-primary text-primary-foreground" : "bg-surface-muted",
            )}
          >
            {item} ✓
          </span>
        ))}
      </div>
    </div>
  );
}

function GarmentPreview() {
  return (
    <div className="grid h-full grid-cols-[0.8fr_1.2fr] gap-3 p-4">
      <div className="relative rounded bg-surface-muted">
        <span className="absolute left-1/2 top-3 h-24 w-16 -translate-x-1/2 [clip-path:polygon(22%_0,40%_12%,60%_12%,78%_0,100%_20%,82%_34%,77%_100%,23%_100%,18%_34%,0_20%)] bg-foreground" />
        <span className="absolute left-3 top-10 h-px w-16 rotate-6 bg-primary" />
        <span className="absolute bottom-3 left-3 font-mono text-[7px] text-muted-foreground">
          STYLE 2048
        </span>
      </div>
      <div className="font-mono text-[8px]">
        <div className="flex justify-between">
          <b>MEASUREMENTS</b>
          <span className="text-primary">SAMPLE 03</span>
        </div>
        {[
          ["Chest", "98.2", "+0.2"],
          ["Length", "71.0", "0.0"],
          ["Sleeve", "64.8", "−0.2"],
        ].map(([name, value, delta]) => (
          <div
            key={name}
            className="mt-2 grid grid-cols-[1fr_auto_auto] gap-2 border-b border-border pb-2"
          >
            <span>{name}</span>
            <b>{value}</b>
            <span className="text-primary">{delta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PublishingPreview() {
  return (
    <div className="grid h-full grid-cols-[1fr_1fr] gap-2 p-4">
      {["CHAPTER 04", "CHAPTER 05"].map((chapter, i) => (
        <div
          key={chapter}
          className="relative rounded-sm border border-border bg-surface p-3 shadow-sm"
        >
          <span className="font-mono text-[6px] text-muted-foreground">{chapter}</span>
          <h3 className="mt-2 font-display text-sm font-semibold">The shape of an idea</h3>
          <div className="mt-3 space-y-1">
            {[100, 92, 96, 70, 88].map((w, j) => (
              <span key={j} className="block h-1 bg-foreground/15" style={{ width: `${w}%` }} />
            ))}
          </div>
          {i === 0 && <span className="absolute end-2 top-14 size-2 rounded-full bg-primary" />}
          <small className="absolute bottom-2 end-2 font-mono text-[6px]">{48 + i}</small>
        </div>
      ))}
    </div>
  );
}

function LibraryPreview() {
  return (
    <div className="grid h-full grid-cols-[1.2fr_0.8fr] gap-3 p-4 font-mono text-[8px]">
      <div>
        <div className="flex justify-between">
          <b>CIRCULATION</b>
          <span className="text-primary">DESK 2</span>
        </div>
        {["The Silent Garden", "Atlas of Roads", "Paper Cities"].map((title, i) => (
          <div
            key={title}
            className="mt-2 flex items-center gap-2 rounded border border-border bg-surface p-2"
          >
            <span
              className={cn("h-8 w-6 rounded-sm", i === 1 ? "bg-accent/30" : "bg-primary/25")}
            />
            <span className="flex-1">
              {title}
              <small className="mt-1 block text-muted-foreground">
                Due {["SEP 28", "OCT 02", "OCT 09"][i]}
              </small>
            </span>
          </div>
        ))}
      </div>
      <div className="rounded bg-foreground p-3 text-background">
        <b>HOLDS</b>
        <div className="mt-3 space-y-2">
          {[
            ["A-14", "Ready"],
            ["B-02", "Shelf"],
            ["C-31", "Transit"],
          ].map(([id, state]) => (
            <div key={id} className="flex justify-between rounded bg-background/10 px-2 py-1.5">
              <span>{id}</span>
              <span className="text-primary">{state}</span>
            </div>
          ))}
        </div>
        <span className="mt-4 block rounded bg-primary py-1.5 text-center text-primary-foreground">
          Route picklist
        </span>
      </div>
    </div>
  );
}

function ObservatoryPreview() {
  return (
    <div className="relative h-full overflow-hidden bg-foreground p-4 font-mono text-[8px] text-background">
      <div className="flex justify-between">
        <b>NIGHT PLAN · 22:40</b>
        <span className="text-primary">CLEAR · 0.8″ SEEING</span>
      </div>
      <div className="pointer-events-none absolute inset-0">
        {[
          [18, 22],
          [34, 60],
          [52, 30],
          [68, 48],
          [82, 26],
          [44, 74],
          [74, 70],
        ].map(([x, y], i) => (
          <span
            key={i}
            className="absolute size-1 rounded-full bg-background/70"
            style={{ left: `${x}%`, top: `${y}%` }}
          />
        ))}
      </div>
      <div className="relative mt-4 space-y-2">
        {[
          ["T1 · Kepler-442b transit", "ACTIVE"],
          ["T2 · M31 spectrum", "QUEUED"],
          ["T3 · Lunar limb", "STANDBY"],
        ].map(([job, state], i) => (
          <div
            key={job}
            className={cn(
              "flex justify-between rounded border px-2 py-1.5",
              i === 0 ? "border-primary bg-primary/15" : "border-background/20",
            )}
          >
            <span>{job}</span>
            <span className={i === 0 ? "text-primary" : "text-background/50"}>{state}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BotanicPreview() {
  return (
    <div className="grid h-full grid-cols-[0.85fr_1.15fr] gap-3 p-4 font-mono text-[8px]">
      <div className="rounded border border-border bg-surface p-3">
        <span className="label-mono">LINEAGE</span>
        <b className="mt-1 block font-display text-sm">Ficus lyrata</b>
        {["Mother plant A", "Cutting · 06-12", "Bench 3 · Pot 18"].map((node, i) => (
          <div key={node} className="mt-2 flex items-center gap-2">
            <span
              className={cn(
                "grid size-4 place-items-center rounded-full",
                i < 2 ? "bg-primary text-primary-foreground" : "border border-border",
              )}
            >
              {i < 2 ? "✓" : ""}
            </span>
            {node}
          </div>
        ))}
      </div>
      <div>
        <div className="flex justify-between">
          <b>PROPAGATION BENCH</b>
          <span className="text-primary">84% ROOTED</span>
        </div>
        <div className="mt-3 grid grid-cols-6 gap-1.5">
          {Array.from({ length: 18 }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-5 rounded-sm",
                [1, 4, 9, 13, 16].includes(i) ? "bg-surface-muted" : "bg-primary/60",
              )}
            />
          ))}
        </div>
        <span className="mt-3 block rounded bg-foreground py-1.5 text-center text-background">
          Log watering
        </span>
      </div>
    </div>
  );
}

function AudioPreview() {
  const tracks: { name: string; bars: number[] }[] = [
    { name: "DRUMS", bars: [40, 70, 55, 90, 65, 80, 50, 75] },
    { name: "BASS", bars: [60, 45, 80, 55, 70, 40, 85, 60] },
    { name: "VOX", bars: [30, 85, 60, 40, 90, 55, 70, 45] },
  ];
  return (
    <div className="h-full bg-foreground p-4 font-mono text-[8px] text-background">
      <div className="flex justify-between border-b border-background/15 pb-2">
        <b>SESSION · 124 BPM</b>
        <span className="text-primary">● REC 03:12</span>
      </div>
      <div className="mt-3 space-y-2">
        {tracks.map((track) => (
          <div key={track.name} className="grid grid-cols-[44px_1fr] items-center gap-2">
            <span className="text-background/60">{track.name}</span>
            <div className="flex h-6 items-center gap-0.5 rounded bg-background/10 px-1">
              {track.bars.map((h, i) => (
                <span key={i} className="w-1 rounded-full bg-primary" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-1.5">
        {["PLAY", "LOOP", "MIX DOWN"].map((action, i) => (
          <span
            key={action}
            className={cn(
              "flex-1 rounded py-1 text-center",
              i === 2 ? "bg-primary text-primary-foreground" : "bg-background/10",
            )}
          >
            {action}
          </span>
        ))}
      </div>
    </div>
  );
}

function PodcastPreview() {
  const chapters = [
    ["00:00", "INTRO"],
    ["04:12", "GUEST"],
    ["21:40", "Q&A"],
    ["38:05", "OUTRO"],
  ];
  return (
    <div className="h-full bg-surface p-4 font-mono text-[8px]">
      <div className="flex justify-between border-b border-border pb-2">
        <b>EP 42 · EDIT</b>
        <span className="text-primary">48:20</span>
      </div>
      <div className="mt-3 flex h-8 items-end gap-0.5 rounded border border-border bg-background px-1 pb-1">
        {[30, 55, 40, 80, 60, 45, 90, 35, 70, 50, 85, 40, 65, 30, 75, 55].map((h, i) => (
          <span key={i} className="w-1 rounded-full bg-foreground/25" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="mt-3 space-y-1.5">
        {chapters.map(([time, label], i) => (
          <div
            key={label}
            className="flex items-center gap-2 rounded border border-border px-2 py-1"
          >
            <span className="text-muted-foreground">{time}</span>
            <span className="flex-1">{label}</span>
            <span className={i === 1 ? "text-primary" : "text-muted-foreground/50"}>
              {i === 1 ? "●" : "○"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PrintPreview() {
  const plates = [
    ["C", "bg-cyan-500"],
    ["M", "bg-fuchsia-500"],
    ["Y", "bg-yellow-400"],
    ["K", "bg-foreground"],
  ];
  return (
    <div className="h-full bg-background p-4 font-mono text-[8px]">
      <div className="flex justify-between border-b border-border pb-2">
        <b>JOB 1187 · PREPRESS</b>
        <span className="text-primary">PROOF ✓</span>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {plates.map(([plate, color]) => (
          <div key={plate} className="rounded border border-border p-1.5 text-center">
            <div className={`mx-auto size-6 rounded-sm ${color} opacity-80`} />
            <div className="mt-1 text-muted-foreground">{plate}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-4 gap-0.5 rounded border border-border p-1.5">
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="grid h-7 place-items-center rounded-sm bg-surface text-muted-foreground"
          >
            {i + 1}
          </div>
        ))}
      </div>
      <div className="mt-2 text-center text-muted-foreground">SIGNATURE · 8 PAGES</div>
    </div>
  );
}

function BroadcastPreview() {
  const channels = [
    ["CH 1", "ON AIR", true],
    ["CH 2", "STANDBY", false],
    ["CH 3", "PATCH", false],
  ] as const;
  return (
    <div className="h-full bg-foreground p-4 font-mono text-[8px] text-background">
      <div className="flex justify-between border-b border-background/15 pb-2">
        <b>MASTER CONTROL</b>
        <span className="text-primary">LIVE 19:30</span>
      </div>
      <div className="mt-3 space-y-1.5">
        {channels.map(([ch, state, live]) => (
          <div key={ch} className="flex items-center gap-2 rounded bg-background/10 px-2 py-1.5">
            <span>{ch}</span>
            <span className="flex-1 text-background/50">{state}</span>
            <span className={live ? "text-primary" : "text-background/30"}>
              {live ? "● ON AIR" : "○"}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex h-6 items-end gap-1 rounded bg-background/10 px-1.5 pb-1">
        {[50, 80, 35, 65, 90, 45, 70, 55, 85, 40].map((h, i) => (
          <span key={i} className="w-1.5 rounded-full bg-primary/80" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

function FieldworkPreview() {
  const rows = [
    ["SITE A", "12 OBS"],
    ["SITE B", "8 OBS"],
    ["SITE C", "21 OBS"],
  ];
  return (
    <div className="h-full bg-surface p-4 font-mono text-[8px]">
      <div className="flex justify-between border-b border-border pb-2">
        <b>TRANSECT · WEEK 14</b>
        <span className="text-primary">SPRING</span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-0.5">
        {Array.from({ length: 21 }, (_, i) => (
          <div
            key={i}
            className={`h-3 rounded-sm ${[2, 5, 9, 13, 17].includes(i) ? "bg-primary" : "bg-foreground/10"}`}
          />
        ))}
      </div>
      <div className="mt-3 space-y-1.5">
        {rows.map(([site, count]) => (
          <div
            key={site}
            className="flex items-center gap-2 rounded border border-border px-2 py-1"
          >
            <span className="flex-1">{site}</span>
            <span className="text-muted-foreground">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function JournalPreview() {
  return (
    <div className="h-full p-4" dir="rtl">
      <header className="flex justify-between border-b-2 border-foreground pb-2">
        <b>مدار · مجلة الأفكار</b>
        <small>العدد ٠٧</small>
      </header>
      <div className="mt-3 grid grid-cols-[1.4fr_1fr] gap-3">
        <div>
          <span className="label-mono text-primary">قراءة الأسبوع</span>
          <h3 className="mt-1 text-xl font-bold">ما وراء التفاصيل</h3>
          <p className="mt-2 text-[10px] text-muted-foreground">
            قصص ومقالات تمنح الأفكار منظورًا جديدًا.
          </p>
        </div>
        <div className="grid place-items-center bg-primary/15">
          <span className="size-16 rounded-full border-[10px] border-primary" />
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-[8px]">
        {["ثقافة", "تصميم", "مجتمع"].map((label) => (
          <span key={label} className="border-t border-border pt-1">
            {label} ←
          </span>
        ))}
      </div>
    </div>
  );
}

function ConferencePreview() {
  return (
    <div
      className="grid h-full grid-cols-[1fr_1.1fr] gap-3 bg-foreground p-4 text-background"
      dir="rtl"
    >
      <div>
        <span className="label-mono text-primary">ملتقى الإبداع</span>
        <h3 className="mt-2 text-xl font-bold">نلتقي لنصنع الغد</h3>
        <span className="mt-3 block rounded bg-primary px-2 py-1 text-center text-[9px] text-primary-foreground">
          احجز مقعدك
        </span>
      </div>
      <div className="rounded-xl border border-background/20 p-3">
        <b className="text-xs">برنامج اليوم</b>
        {[
          ["٠٩:٠٠", "الكلمة الافتتاحية"],
          ["١١:٠٠", "حوار المصممين"],
          ["١٤:٠٠", "ورشة الأفكار"],
        ].map(([time, title]) => (
          <div key={time} className="mt-2 border-t border-background/15 pt-2 text-[8px]">
            <span className="text-primary">{time}</span>
            <p>{title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortfolioPreview() {
  return (
    <div className="grid h-full grid-cols-[.65fr_1.35fr] gap-3 p-4" dir="rtl">
      <aside className="border-e border-border pe-3">
        <span className="mb-3 block size-9 rounded-full bg-primary" />
        <b className="text-sm">استوديو أثر</b>
        <p className="mt-2 text-[9px] text-muted-foreground">نصمم هويات تستحق التذكر.</p>
      </aside>
      <div className="grid grid-cols-2 gap-2">
        <div className="col-span-2 grid place-items-center rounded-lg bg-primary/15">
          <span className="text-3xl font-bold text-primary">أثر.</span>
        </div>
        <div className="grid place-items-center rounded-lg bg-foreground text-background">
          <span className="size-8 rotate-45 border-4 border-background" />
        </div>
        <div className="grid place-items-center rounded-lg border border-border bg-surface">
          <span className="text-xl font-bold">Aa</span>
        </div>
      </div>
    </div>
  );
}

const previews: Record<string, () => React.ReactElement> = {
  "tpl-journal": JournalPreview,
  "tpl-conference": ConferencePreview,
  "tpl-portfolio": PortfolioPreview,
  "tpl-saas": SaaSPreview,
  "tpl-console": ConsolePreview,
  "tpl-docs": DocsPreview,
  "tpl-store": StorePreview,
  "tpl-checkout": CheckoutPreview,
  "tpl-analytics": AnalyticsPreview,
  "tpl-support": SupportPreview,
  "tpl-devhub": DeveloperPreview,
  "tpl-finance": FinancePreview,
  "tpl-care": CarePreview,
  "tpl-learning": LearningPreview,
  "tpl-people": PeoplePreview,
  "tpl-film": FilmPreview,
  "tpl-live-event": LiveEventPreview,
  "tpl-shelter": ShelterPreview,
  "tpl-museum": MuseumPreview,
  "tpl-geology": GeologyPreview,
  "tpl-localization": LocalizationPreview,
  "tpl-garment": GarmentPreview,
  "tpl-publishing": PublishingPreview,
  "tpl-library": LibraryPreview,
  "tpl-observatory": ObservatoryPreview,
  "tpl-botanic": BotanicPreview,
  "tpl-audio": AudioPreview,
  "tpl-podcast": PodcastPreview,
  "tpl-print": PrintPreview,
  "tpl-broadcast": BroadcastPreview,
  "tpl-fieldwork": FieldworkPreview,
};

export function TemplatePreview({ templateId }: TemplatePreviewProps) {
  const Preview = previews[templateId] ?? SaaSPreview;
  return (
    <div className="h-[180px] overflow-hidden bg-surface-muted text-foreground" dir="ltr">
      <Preview />
    </div>
  );
}
