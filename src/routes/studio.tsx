import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Copy,
  Download,
  ExternalLink,
  LayoutTemplate,
  Monitor,
  Play,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { TemplatePreview } from "@/components/library/TemplatePreview";
import { StudioLivePreview } from "@/components/library/StudioLivePreview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useLocale } from "@/lib/locale";
import {
  arabicStudioFonts,
  buildStudioDocument,
  initialStudioDraft,
  studioAnimationLabel,
  studioAnimations,
  studioTemplates,
  type StudioDraft,
  type StudioTemplateId,
} from "@/lib/studio";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "استوديو النموذج العربي — FABRIK" },
      {
        name: "description",
        content:
          "ادمج خطًا عربيًا وحركة وقالبًا ونصوصك في نموذج ويب كامل، ثم افتحه أو انسخ HTML مستقلًا.",
      },
      { property: "og:title", content: "استوديو النموذج العربي — FABRIK" },
      {
        property: "og:description",
        content: "كوّن صفحة عربية كاملة من عناصر مكتبة FABRIK وشاهد النتيجة مباشرة.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Studio,
});

interface GeneratedStudioPage {
  document: string;
  templateId: StudioTemplateId;
}

function StudioPicker({
  value,
  onChange,
  label,
  choices,
  rtl,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  choices: readonly { value: string; label: string }[];
  rtl: boolean;
}) {
  return (
    <>
      <select
        aria-label={label}
        dir={rtl ? "rtl" : "ltr"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full min-w-0 rounded-md border border-input bg-background px-3 text-base text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
      >
        {choices.map((choice) => (
          <option key={choice.value} value={choice.value}>
            {choice.label}
          </option>
        ))}
      </select>
      <div className="hidden min-w-0 lg:block">
        <Select value={value} onValueChange={onChange} dir={rtl ? "rtl" : "ltr"}>
          <SelectTrigger aria-label={label} className="min-w-0 bg-background">
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            position="popper"
            className="max-h-[min(24rem,50dvh)] max-w-[calc(100vw-2rem)]"
          >
            {choices.map((choice) => (
              <SelectItem
                key={choice.value}
                value={choice.value}
                className="min-h-11 whitespace-normal break-words"
              >
                {choice.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </>
  );
}

function Studio() {
  const { locale, t } = useLocale();
  const ar = locale === "ar";
  const [draft, setDraft] = useState<StudioDraft>(initialStudioDraft);
  const [generated, setGenerated] = useState<GeneratedStudioPage | null>(null);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [mobilePanel, setMobilePanel] = useState<"content" | "design" | "preview">("content");

  const selectedTemplate =
    studioTemplates.find((template) => template.id === draft.templateId) ?? studioTemplates[0];
  const selectedFont =
    arabicStudioFonts.find((font) => font.id === draft.fontId) ?? arabicStudioFonts[0];
  const canGenerate =
    draft.projectName.trim().length > 0 &&
    draft.title.trim().length > 0 &&
    draft.description.trim().length > 0 &&
    draft.cta.trim().length > 0;

  const update = <Key extends keyof StudioDraft>(key: Key, value: StudioDraft[Key]) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const generate = useCallback(() => {
    if (!canGenerate) return;
    const document = buildStudioDocument(draft);
    setGenerated((current) =>
      current?.document === document ? current : { document, templateId: draft.templateId },
    );
  }, [canGenerate, draft]);

  useEffect(() => {
    const timeout = window.setTimeout(generate, 350);
    return () => window.clearTimeout(timeout);
  }, [generate]);

  const copyHtml = async () => {
    if (!generated || !navigator.clipboard) {
      toast.error(t("asset.copyFailed"));
      return;
    }
    try {
      await navigator.clipboard.writeText(generated.document);
      toast.success(t("studio.copied"));
    } catch {
      toast.error(t("asset.copyFailed"));
    }
  };

  const downloadHtml = () => {
    if (!generated) return;
    const blob = new Blob([generated.document], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = window.document.createElement("a");
    anchor.href = url;
    anchor.download = `fabrik-${generated.templateId}.html`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const openHtml = () => {
    if (!generated) return;
    const blob = new Blob([generated.document], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  return (
    <PageBody>
      <PageHeader
        eyebrow={t("studio.eyebrow")}
        title={t("studio.title")}
        description={t("studio.description")}
        actions={
          <span className="label-mono w-fit rounded-full border border-border bg-surface px-3 py-1.5">
            HTML · RTL
          </span>
        }
      />

      <div
        role="group"
        aria-label={ar ? "أقسام الاستوديو" : "Studio views"}
        className="sticky top-14 z-20 grid grid-cols-3 gap-1 border-b border-border bg-background py-2 lg:hidden"
      >
        <Button
          type="button"
          variant={mobilePanel === "content" ? "secondary" : "ghost"}
          className="min-h-11 min-w-0 px-2"
          aria-pressed={mobilePanel === "content"}
          onClick={() => setMobilePanel("content")}
        >
          {ar ? "النص" : "Text"}
        </Button>
        <Button
          type="button"
          variant={mobilePanel === "design" ? "secondary" : "ghost"}
          className="min-h-11 min-w-0 px-2"
          aria-pressed={mobilePanel === "design"}
          onClick={() => setMobilePanel("design")}
        >
          {ar ? "التصميم" : "Design"}
        </Button>
        <Button
          type="button"
          variant={mobilePanel === "preview" ? "secondary" : "ghost"}
          className="min-h-11 min-w-0 px-2"
          aria-pressed={mobilePanel === "preview"}
          onClick={() => setMobilePanel("preview")}
        >
          {ar ? "المعاينة" : "Preview"}
        </Button>
      </div>

      <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
        <form
          className={cn(
            "min-w-0 overflow-hidden rounded-lg border border-border bg-surface lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto",
            mobilePanel === "preview" ? "hidden lg:block" : "block",
          )}
          onSubmit={(event) => {
            event.preventDefault();
            generate();
            setMobilePanel("preview");
          }}
        >
          <div className="border-b border-border px-4 py-3">
            <h2 className="font-display text-sm font-semibold">{t("studio.configuration")}</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {t("studio.configurationHint")}
            </p>
          </div>

          <div className="space-y-5 p-4">
            <div className={cn("space-y-5", mobilePanel !== "design" && "hidden lg:block")}>
              <section aria-labelledby="studio-template-label" className="min-w-0 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <label id="studio-template-label" className="text-xs font-semibold">
                    {t("studio.template")}
                  </label>
                  <span className="label-mono">01</span>
                </div>
                <StudioPicker
                  value={draft.templateId}
                  onChange={(value) => {
                    const template = studioTemplates.find((item) => item.id === value);
                    if (template) update("templateId", template.id);
                  }}
                  label={t("studio.template")}
                  rtl={ar}
                  choices={studioTemplates.map((template) => ({
                    value: template.id,
                    label: ar ? template.name : template.englishName,
                  }))}
                />
                {selectedTemplate && (
                  <div className="overflow-hidden rounded-md border border-border bg-surface-muted">
                    <div className="border-b border-border">
                      <TemplatePreview templateId={selectedTemplate.id} />
                    </div>
                    <p className="p-2.5 text-[11px] leading-relaxed text-muted-foreground">
                      {ar ? selectedTemplate.description : selectedTemplate.englishDescription}
                    </p>
                  </div>
                )}
              </section>

              <section
                aria-labelledby="studio-font-label"
                className="space-y-2 border-t border-border pt-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <label id="studio-font-label" className="text-xs font-semibold">
                    {t("studio.font")}
                  </label>
                  <span className="label-mono">02</span>
                </div>
                <StudioPicker
                  value={draft.fontId}
                  onChange={(value) => update("fontId", value)}
                  label={t("studio.font")}
                  rtl={ar}
                  choices={arabicStudioFonts.map((font) => ({
                    value: font.id,
                    label: `${font.name} · ${font.displayFont}`,
                  }))}
                />
                {selectedFont && (
                  <p
                    dir="rtl"
                    className="rounded-md bg-surface-muted px-3 py-2 text-lg leading-relaxed"
                    style={{ fontFamily: selectedFont.displayStack }}
                  >
                    {selectedFont.sample}
                  </p>
                )}
              </section>

              <section
                aria-labelledby="studio-motion-label"
                className="space-y-2 border-t border-border pt-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <label id="studio-motion-label" className="text-xs font-semibold">
                    {t("studio.animation")}
                  </label>
                  <span className="label-mono">03</span>
                </div>
                <StudioPicker
                  value={draft.animationSlug}
                  onChange={(value) => update("animationSlug", value)}
                  label={t("studio.animation")}
                  rtl={ar}
                  choices={studioAnimations.map((animation) => ({
                    value: animation.slug,
                    label: `${studioAnimationLabel(animation, locale)} · ${animation.duration}`,
                  }))}
                />
              </section>
            </div>

            <fieldset
              className={cn(
                "min-w-0 space-y-4 lg:border-t lg:border-border lg:pt-4",
                mobilePanel !== "content" && "hidden lg:block",
              )}
            >
              <legend className="mb-3 flex w-full items-center justify-between text-xs font-semibold">
                <span>{t("studio.content")}</span>
                <span className="label-mono">04</span>
              </legend>
              <label className="block space-y-1.5 text-xs font-medium">
                <span>{t("studio.projectName")}</span>
                <Input
                  dir="rtl"
                  value={draft.projectName}
                  onChange={(event) => update("projectName", event.target.value)}
                  maxLength={50}
                  required
                  className="h-12 text-base lg:h-9 lg:text-sm"
                />
              </label>
              <label className="block space-y-1.5 text-xs font-medium">
                <span>{t("studio.headline")}</span>
                <Input
                  dir="rtl"
                  value={draft.title}
                  onChange={(event) => update("title", event.target.value)}
                  maxLength={100}
                  required
                  className="h-12 text-base lg:h-9 lg:text-sm"
                />
              </label>
              <label className="block space-y-1.5 text-xs font-medium">
                <span>{t("studio.body")}</span>
                <Textarea
                  dir="rtl"
                  value={draft.description}
                  onChange={(event) => update("description", event.target.value)}
                  maxLength={360}
                  required
                  className="min-h-32 resize-y text-base leading-relaxed lg:min-h-24 lg:text-sm"
                />
              </label>
              <label className="block space-y-1.5 text-xs font-medium">
                <span>{t("studio.cta")}</span>
                <Input
                  dir="rtl"
                  value={draft.cta}
                  onChange={(event) => update("cta", event.target.value)}
                  maxLength={45}
                  required
                  className="h-12 text-base lg:h-9 lg:text-sm"
                />
              </label>
            </fieldset>
          </div>

          <div className="border-t border-border p-4">
            <Button type="submit" size="lg" className="w-full" disabled={!canGenerate}>
              <Play />
              {generated ? t("studio.regenerate") : t("studio.generate")}
            </Button>
          </div>
        </form>

        <section
          aria-labelledby="studio-preview-title"
          className={cn(
            "min-w-0 overflow-hidden rounded-lg border border-border bg-surface",
            mobilePanel !== "preview" && "hidden lg:block",
          )}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b border-border px-3 py-2.5 sm:flex">
            <h2 id="studio-preview-title" className="sr-only">
              {t("studio.preview")}
            </h2>
            <div
              dir="ltr"
              className="min-w-0 flex-1 truncate rounded-md bg-surface-muted px-3 py-1.5 text-left font-mono text-[10px] text-muted-foreground"
            >
              {generated ? `fabrik.local/${generated.templateId}` : "about:blank"}
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button
                type="button"
                size="icon"
                className="size-11"
                variant={device === "desktop" ? "secondary" : "ghost"}
                onClick={() => setDevice("desktop")}
                aria-pressed={device === "desktop"}
                aria-label={t("studio.desktop")}
                title={t("studio.desktop")}
              >
                <Monitor />
              </Button>
              <Button
                type="button"
                size="icon"
                className="size-11"
                variant={device === "mobile" ? "secondary" : "ghost"}
                onClick={() => setDevice("mobile")}
                aria-pressed={device === "mobile"}
                aria-label={t("studio.mobile")}
                title={t("studio.mobile")}
              >
                <Smartphone />
              </Button>
            </div>
          </div>

          <div className="flex items-start justify-center overflow-x-hidden bg-surface-muted p-0 lg:p-4">
            {generated ? (
              <StudioLivePreview
                title={t("studio.preview")}
                document={generated.document}
                className={cn(
                  "h-[65dvh] min-h-[360px] max-h-[720px] border-0 bg-surface shadow-panel lg:h-[720px]",
                  device === "mobile" ? "w-[390px] max-w-full shrink-0" : "w-full",
                )}
              />
            ) : (
              <div className="relative grid h-[65dvh] min-h-[360px] w-full place-items-center overflow-hidden rounded-md border border-dashed border-border-strong bg-background px-6 text-center lg:h-[720px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
                    backgroundSize: "36px 36px",
                  }}
                />
                <div className="relative max-w-sm">
                  <span className="mx-auto grid size-12 place-items-center rounded-xl border border-border bg-surface text-muted-foreground">
                    <LayoutTemplate className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold">
                    {t("studio.emptyTitle")}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t("studio.emptyDescription")}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 border-t border-border p-3 sm:flex sm:flex-wrap">
            <span
              className="col-span-3 min-w-0 px-1 text-xs leading-relaxed text-muted-foreground sm:me-auto"
              role="status"
            >
              {generated ? t("studio.ready") : t("studio.waiting")}
            </span>
            <Button
              type="button"
              size="sm"
              className="min-h-11 min-w-0"
              variant="outline"
              disabled={!generated}
              onClick={openHtml}
            >
              <ExternalLink />
              <span className="truncate">{t("studio.open")}</span>
            </Button>
            <Button
              type="button"
              size="icon"
              className="size-11"
              variant="outline"
              disabled={!generated}
              onClick={() => void copyHtml()}
              aria-label={t("studio.copy")}
              title={t("studio.copy")}
            >
              <Copy />
            </Button>
            <Button
              type="button"
              size="icon"
              className="size-11"
              variant="outline"
              disabled={!generated}
              onClick={downloadHtml}
              aria-label={t("studio.download")}
              title={t("studio.download")}
            >
              <Download />
            </Button>
          </div>
        </section>
      </div>
    </PageBody>
  );
}
