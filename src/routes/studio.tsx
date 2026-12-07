import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Copy, Download, ExternalLink, LayoutTemplate, Monitor, Play, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { TemplatePreview } from "@/components/library/TemplatePreview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
        content: "ادمج خطًا عربيًا وحركة وقالبًا ونصوصك في نموذج ويب كامل، ثم افتحه أو انسخ HTML مستقلًا.",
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
  version: number;
}

function Studio() {
  const { locale, t } = useLocale();
  const ar = locale === "ar";
  const [draft, setDraft] = useState<StudioDraft>(initialStudioDraft);
  const [generated, setGenerated] = useState<GeneratedStudioPage | null>(null);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const previewRef = useRef<HTMLElement>(null);

  const selectedTemplate = studioTemplates.find((template) => template.id === draft.templateId) ?? studioTemplates[0];
  const selectedFont = arabicStudioFonts.find((font) => font.id === draft.fontId) ?? arabicStudioFonts[0];
  const canGenerate = draft.projectName.trim().length > 0 && draft.title.trim().length > 0 && draft.description.trim().length > 0 && draft.cta.trim().length > 0;

  const update = <Key extends keyof StudioDraft>(key: Key, value: StudioDraft[Key]) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const generate = () => {
    if (!canGenerate) return;
    const document = buildStudioDocument(draft);
    setGenerated((current) => ({
      document,
      templateId: draft.templateId,
      version: (current?.version ?? 0) + 1,
    }));
    window.requestAnimationFrame(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      previewRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    });
  };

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
        actions={<span className="label-mono w-fit rounded-full border border-border bg-surface px-3 py-1.5">HTML · RTL</span>}
      />

      <div className="grid items-start gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
        <form
          className="overflow-hidden rounded-lg border border-border bg-surface lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto"
          onSubmit={(event) => {
            event.preventDefault();
            generate();
          }}
        >
          <div className="border-b border-border px-4 py-3">
            <h2 className="font-display text-sm font-semibold">{t("studio.configuration")}</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("studio.configurationHint")}</p>
          </div>

          <div className="space-y-5 p-4">
            <section aria-labelledby="studio-template-label" className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <label id="studio-template-label" className="text-xs font-semibold">{t("studio.template")}</label>
                <span className="label-mono">01</span>
              </div>
              <Select value={draft.templateId} onValueChange={(value) => update("templateId", value as StudioTemplateId)}>
                <SelectTrigger aria-label={t("studio.template")} className="bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {studioTemplates.map((template) => (
                    <SelectItem key={template.id} value={template.id}>{ar ? template.name : template.englishName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedTemplate && (
                <div className="overflow-hidden rounded-md border border-border bg-surface-muted">
                  <div className="border-b border-border"><TemplatePreview templateId={selectedTemplate.id} /></div>
                  <p className="p-2.5 text-[11px] leading-relaxed text-muted-foreground">{ar ? selectedTemplate.description : selectedTemplate.englishDescription}</p>
                </div>
              )}
            </section>

            <section aria-labelledby="studio-font-label" className="space-y-2 border-t border-border pt-4">
              <div className="flex items-center justify-between gap-3">
                <label id="studio-font-label" className="text-xs font-semibold">{t("studio.font")}</label>
                <span className="label-mono">02</span>
              </div>
              <Select value={draft.fontId} onValueChange={(value) => update("fontId", value)}>
                <SelectTrigger aria-label={t("studio.font")} className="bg-background"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {arabicStudioFonts.map((font) => (
                    <SelectItem key={font.id} value={font.id}>
                      <span dir="rtl">{font.name} · {font.displayFont}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedFont && (
                <p dir="rtl" className="rounded-md bg-surface-muted px-3 py-2 text-lg leading-relaxed" style={{ fontFamily: selectedFont.displayStack }}>
                  {selectedFont.sample}
                </p>
              )}
            </section>

            <section aria-labelledby="studio-motion-label" className="space-y-2 border-t border-border pt-4">
              <div className="flex items-center justify-between gap-3">
                <label id="studio-motion-label" className="text-xs font-semibold">{t("studio.animation")}</label>
                <span className="label-mono">03</span>
              </div>
              <Select value={draft.animationSlug} onValueChange={(value) => update("animationSlug", value)}>
                <SelectTrigger aria-label={t("studio.animation")} className="bg-background"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {studioAnimations.map((animation) => (
                    <SelectItem key={animation.id} value={animation.slug}>
                      <span className="flex w-full items-center justify-between gap-3">
                        <span>{studioAnimationLabel(animation, locale)}</span>
                        <span dir="ltr" className="font-mono text-[10px] text-muted-foreground">{animation.duration}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </section>

            <fieldset className="space-y-3 border-t border-border pt-4">
              <legend className="mb-3 flex w-full items-center justify-between text-xs font-semibold">
                <span>{t("studio.content")}</span><span className="label-mono">04</span>
              </legend>
              <label className="block space-y-1.5 text-xs font-medium">
                <span>{t("studio.projectName")}</span>
                <Input dir="rtl" value={draft.projectName} onChange={(event) => update("projectName", event.target.value)} maxLength={50} required />
              </label>
              <label className="block space-y-1.5 text-xs font-medium">
                <span>{t("studio.headline")}</span>
                <Input dir="rtl" value={draft.title} onChange={(event) => update("title", event.target.value)} maxLength={100} required />
              </label>
              <label className="block space-y-1.5 text-xs font-medium">
                <span>{t("studio.body")}</span>
                <Textarea dir="rtl" value={draft.description} onChange={(event) => update("description", event.target.value)} maxLength={360} required className="min-h-24 resize-y leading-relaxed" />
              </label>
              <label className="block space-y-1.5 text-xs font-medium">
                <span>{t("studio.cta")}</span>
                <Input dir="rtl" value={draft.cta} onChange={(event) => update("cta", event.target.value)} maxLength={45} required />
              </label>
            </fieldset>
          </div>

          <div className="border-t border-border p-4">
            <Button type="submit" size="lg" className="w-full" disabled={!canGenerate}>
              <Play />{generated ? t("studio.regenerate") : t("studio.generate")}
            </Button>
          </div>
        </form>

        <section ref={previewRef} aria-labelledby="studio-preview-title" className="min-w-0 scroll-mt-20 overflow-hidden rounded-lg border border-border bg-surface">
          <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2.5">
            <div className="me-1 flex gap-1.5" aria-hidden="true"><i className="size-2 rounded-full bg-border-strong" /><i className="size-2 rounded-full bg-border-strong" /><i className="size-2 rounded-full bg-border-strong" /></div>
            <h2 id="studio-preview-title" className="sr-only">{t("studio.preview")}</h2>
            <div dir="ltr" className="min-w-0 flex-1 truncate rounded-md bg-surface-muted px-3 py-1.5 text-left font-mono text-[10px] text-muted-foreground">
              {generated ? `fabrik.local/${generated.templateId}` : "about:blank"}
            </div>
            <div className="flex items-center gap-1">
              <Button type="button" size="icon" variant={device === "desktop" ? "secondary" : "ghost"} onClick={() => setDevice("desktop")} aria-label={t("studio.desktop")} title={t("studio.desktop")}><Monitor /></Button>
              <Button type="button" size="icon" variant={device === "mobile" ? "secondary" : "ghost"} onClick={() => setDevice("mobile")} aria-label={t("studio.mobile")} title={t("studio.mobile")}><Smartphone /></Button>
            </div>
          </div>

          <div className="flex min-h-[640px] items-start justify-center overflow-auto bg-surface-muted p-0 sm:p-4">
            {generated ? (
              <iframe
                key={generated.version}
                data-testid="studio-generated-preview"
                title={t("studio.preview")}
                srcDoc={generated.document}
                sandbox="allow-same-origin allow-forms"
                className={cn("h-[720px] border-0 bg-surface shadow-panel transition-[width]", device === "mobile" ? "w-[390px] max-w-full shrink-0" : "w-full")}
              />
            ) : (
              <div className="relative grid min-h-[608px] w-full place-items-center overflow-hidden rounded-md border border-dashed border-border-strong bg-background px-6 text-center">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
                <div className="relative max-w-sm">
                  <span className="mx-auto grid size-12 place-items-center rounded-xl border border-border bg-surface text-muted-foreground"><LayoutTemplate className="size-5" /></span>
                  <h3 className="mt-4 font-display text-lg font-semibold">{t("studio.emptyTitle")}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("studio.emptyDescription")}</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-border p-3">
            <span className="me-auto px-1 text-xs text-muted-foreground">{generated ? t("studio.ready") : t("studio.waiting")}</span>
            <Button type="button" size="sm" variant="outline" disabled={!generated} onClick={openHtml}><ExternalLink />{t("studio.open")}</Button>
            <Button type="button" size="sm" variant="outline" disabled={!generated} onClick={() => void copyHtml()}><Copy />{t("studio.copy")}</Button>
            <Button type="button" size="sm" variant="outline" disabled={!generated} onClick={downloadHtml}><Download />{t("studio.download")}</Button>
          </div>
        </section>
      </div>
    </PageBody>
  );
}
