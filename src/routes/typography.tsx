import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { CodePanel } from "@/components/library/CodePanel";
import { SaveButton } from "@/components/library/SaveButton";
import { fontPairings, typeScale } from "@/data/typography";
import { useLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/typography")({
  head: () => ({
    meta: [
      { title: "Typography Pairings & Scale — FABRIK" },
      {
        name: "description",
        content:
          "Preview the stored font pairings, inspect the current type scale and copy generated CSS or Tailwind tokens.",
      },
      { property: "og:title", content: "Typography Pairings & Scale — FABRIK" },
      {
        property: "og:description",
        content: "Stored font pairings, a working type scale and generated tokens.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Typography,
});

function Typography() {
  const [activeSlug, setActiveSlug] = useState(fontPairings[0]!.slug);
  const active = fontPairings.find((pairing) => pairing.slug === activeSlug) ?? fontPairings[0]!;
  const { t, locale } = useLocale();
  const isArabicPairing = active.direction === "rtl";

  const cssTokens = `:root {\n  --font-display: ${active.displayStack};\n  --font-body: ${active.bodyStack};\n${typeScale
    .map((step) => `  --text-${step.token}: ${step.size};`)
    .join("\n")}\n}`;

  const tailwindTokens = `@theme {\n  --font-display: ${active.displayStack};\n  --font-sans: ${active.bodyStack};\n${typeScale
    .map(
      (step) =>
        `  --text-${step.token}: ${step.size};\n  --text-${step.token}--line-height: ${step.lineHeight};`,
    )
    .join("\n")}\n}`;

  return (
    <PageBody>
      <PageHeader
        eyebrow={t("typography.eyebrow")}
        title={t("typography.title")}
        description={t("typography.description")}
      />

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {fontPairings.map((pairing) => (
          <button
            key={pairing.id}
            type="button"
            onClick={() => setActiveSlug(pairing.slug)}
            dir={pairing.direction}
            className={cn(
              "focus-ring min-h-20 rounded-md border px-3 py-2 text-start transition-colors",
              pairing.slug === active.slug
                ? "border-foreground/40 bg-surface-muted"
                : "border-border hover:bg-surface-muted",
            )}
          >
            <span className="block text-[13px] font-medium">{pairing.name}</span>
            <span className="label-mono">
              {pairing.displayFont} / {pairing.bodyFont}
            </span>
          </button>
        ))}
      </div>

      <section className="panel p-6 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <p className="label-mono">{t("typography.specimen", { name: active.name })}</p>
          <SaveButton assetId={active.id} />
        </div>
        <div dir={active.direction ?? (locale === "ar" ? "rtl" : "ltr")}>
          <h2
            className="mt-4 text-[34px] font-semibold leading-[1.35] sm:text-[44px]"
            style={{ fontFamily: active.displayStack }}
          >
            {active.sample}
          </h2>
          <p
            className="mt-4 max-w-2xl text-[15px] leading-[1.9] text-muted-foreground"
            style={{ fontFamily: active.bodyStack }}
          >
            {active.bodySample ??
              `${active.mood} Body copy sets at 15px with a 1.65 line height so dense documentation stays readable across long scrolls — the quick brown fox jumps over the lazy dog, 0123456789.`}
          </p>
          {isArabicPairing && (
            <div className="mt-7 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
              {["أبجد هوز حطي كلمن", "١٢٣٤٥٦٧٨٩٠", "واجهة عربية واضحة"].map((sample, index) => (
                <div key={sample} className="rounded-md border border-border bg-surface-muted p-4">
                  <span className="label-mono block">
                    {index === 0 ? "الحروف" : index === 1 ? "الأرقام" : "واجهة"}
                  </span>
                  <span
                    className="mt-3 block text-lg"
                    style={{ fontFamily: index === 0 ? active.displayStack : active.bodyStack }}
                  >
                    {sample}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="overflow-hidden rounded-lg border border-border bg-surface">
        <header className="border-b border-border bg-chrome/25 px-4 py-2.5">
          <p className="label-mono">{t("typography.typeScale")}</p>
        </header>
        <div className="divide-y divide-border">
          {typeScale.map((step) => (
            <div key={step.token} className="flex flex-wrap items-baseline gap-4 px-4 py-4">
              <span className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {step.token}
              </span>
              <span
                className="min-w-0 flex-1 truncate font-semibold"
                style={{
                  fontFamily: step.token === "mono" ? "var(--font-mono)" : active.displayStack,
                  fontSize: step.size,
                  lineHeight: step.lineHeight,
                  letterSpacing: isArabicPairing ? "0" : step.tracking,
                }}
              >
                {isArabicPairing ? "نظام بصري متوازن" : "Precision parts"}
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                {step.size} / {step.lineHeight} / {step.tracking}
              </span>
              <span className="w-40 text-end text-[12.5px] text-muted-foreground">
                {step.usage}
              </span>
            </div>
          ))}
        </div>
      </section>

      <CodePanel
        samples={[
          { framework: "html", label: "CSS Variables", language: "css", code: cssTokens },
          { framework: "tailwind", label: "Tailwind Theme", language: "css", code: tailwindTokens },
          {
            framework: "prompt",
            label: "Implementation Prompt",
            language: "markdown",
            code: `Use the "${active.name}" type pairing: ${active.displayFont} for display/headings and ${active.bodyFont} for body text. Apply this scale: ${typeScale
              .map((step) => `${step.token} ${step.size}/${step.lineHeight}`)
              .join(", ")}. Headings use tight negative tracking, body stays at 0.`,
          },
        ]}
      />
    </PageBody>
  );
}
