import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, LoaderCircle, Copy, RotateCcw, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AssetCard } from "./AssetCard";
import { PreviewRenderer } from "./PreviewRenderer";
import { componentAssets } from "@/data/components";
import { animationAssets, animationPrompt } from "@/data/animations";
import { fontPairings } from "@/data/typography";
import { recommendProjectAssets } from "@/lib/recommendations.functions";
import type { Recommendation, RecommendationKind } from "@/lib/recommendations";
import { useLocale } from "@/lib/locale";

export function ProjectRecommendations() {
  const { locale, t } = useLocale();
  const ar = locale === "ar";
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ summary: string; items: Recommendation[] } | null>(null);
  const recommend = useServerFn(recommendProjectAssets);
  const labels: Record<RecommendationKind, string> = {
    component: ar ? "المكونات المقترحة" : "Suggested components",
    typography: ar ? "الخطوط المقترحة" : "Suggested typography",
    animation: ar ? "الحركات المقترحة" : "Suggested animations",
  };
  const submit = async () => {
    if (loading) return;
    setLoading(true);
    setError("");
    try {
      const response = await recommend({ data: { description, locale } });
      if (response.ok) setResult({ summary: response.summary, items: response.items });
      else {
        setError(
          response.error === "payment_required"
            ? ar
              ? "رصيد الذكاء الاصطناعي غير كافٍ. أضف رصيدًا ثم حاول مجددًا."
              : "AI credits are insufficient. Add credits before trying again."
            : response.error === "rate_limited"
              ? ar
                ? "طلبات كثيرة حاليًا. انتظر قليلًا قبل المحاولة مجددًا."
                : "Too many requests. Please wait before trying again."
              : ar
                ? "تعذر الحصول على الاقتراحات الآن. وصفك والنتائج السابقة محفوظة هنا."
                : "Recommendations are unavailable right now. Your description and previous results are preserved.",
        );
      }
    } catch {
      setError(
        ar
          ? "تعذر الاتصال. حاول مجددًا عندما يعود الاتصال."
          : "Connection failed. Try again when your connection is restored.",
      );
    } finally {
      setLoading(false);
    }
  };
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(t("asset.promptCopied"));
    } catch {
      toast.error(t("asset.copyFailed"));
    }
  };

  return (
    <section
      dir={ar ? "rtl" : "ltr"}
      className="space-y-6 border-y border-border py-6"
      aria-labelledby="project-recommendations-title"
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
        className="grid gap-4 lg:grid-cols-[1fr_2fr]"
      >
        <div>
          <h2
            id="project-recommendations-title"
            className="flex items-center gap-2 font-display text-xl font-semibold"
          >
            <Sparkles className="size-5 text-primary" />
            {ar ? "اختيارات لمشروعك" : "Project picks"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {ar ? "وصف المشروع" : "Project brief"}
          </p>
        </div>
        <div className="space-y-3">
          <label htmlFor="project-description" className="sr-only">
            {ar ? "وصف المشروع" : "Project description"}
          </label>
          <Textarea
            id="project-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={2000}
            minLength={10}
            required
            disabled={loading}
            className="min-h-24 resize-y"
            placeholder={
              ar
                ? "متجر عربي للأثاث، بطابع هادئ، مع تصفية المنتجات وسلة شراء وحركات خفيفة…"
                : "An Arabic furniture store with a calm visual style, product filters, a cart, and subtle motion…"
            }
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs tabular-nums text-muted-foreground">
              {description.length} / 2000
            </span>
            <div className="flex gap-2">
              {result && (
                <Button
                  type="button"
                  variant="ghost"
                  disabled={loading}
                  onClick={() => {
                    setResult(null);
                    setError("");
                  }}
                >
                  {ar ? "مسح النتائج" : "Clear results"}
                </Button>
              )}
              <Button type="submit" disabled={loading || description.trim().length < 10}>
                {loading ? (
                  <LoaderCircle className="animate-spin motion-reduce:animate-none" />
                ) : (
                  <Sparkles />
                )}
                {loading
                  ? ar
                    ? "جارٍ اختيار العناصر…"
                    : "Selecting assets…"
                  : ar
                    ? "اقترح عناصر مناسبة"
                    : "Find matching assets"}
              </Button>
            </div>
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </div>
      </form>
      <div aria-live="polite" aria-busy={loading}>
        {result && (
          <div className="space-y-7" data-testid="project-results">
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {result.summary}
            </p>
            {(["component", "typography", "animation"] as const).map((kind) => {
              const items = result.items.filter((item) => item.kind === kind);
              if (!items.length) return null;
              return (
                <section key={kind} className="space-y-3" aria-label={labels[kind]}>
                  <h3 className="font-display text-lg font-semibold">{labels[kind]}</h3>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {items.map((item) => (
                      <div key={item.id} className="min-w-0 space-y-2">
                        <RecommendedPreview item={item} copy={copy} ar={ar} />
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {item.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function RecommendedPreview({
  item,
  copy,
  ar,
}: {
  item: Recommendation;
  copy: (text: string) => Promise<void>;
  ar: boolean;
}) {
  const [playKey, setPlayKey] = useState(0);
  if (item.kind === "component") {
    const asset = componentAssets.find((asset) => asset.id === item.id);
    return asset ? <AssetCard asset={asset} /> : null;
  }
  if (item.kind === "animation") {
    const asset = animationAssets.find((asset) => asset.id === item.id);
    if (!asset) return null;
    return (
      <article className="overflow-hidden rounded-lg border border-border bg-surface">
        <div className="grid h-44 place-items-center overflow-hidden bg-surface-muted px-4">
          <PreviewRenderer kind={asset.preview} playKey={playKey} />
        </div>
        <div className="space-y-3 border-t border-border p-4">
          <h4 className="font-display font-semibold">{asset.name}</h4>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => void copy(animationPrompt(asset))}>
              <Copy />
              {ar ? "نسخ البرومبت" : "Copy prompt"}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              title={ar ? "إعادة الحركة" : "Replay"}
              aria-label={ar ? "إعادة الحركة" : "Replay"}
              onClick={() => setPlayKey((key) => key + 1)}
            >
              <RotateCcw />
            </Button>
          </div>
        </div>
      </article>
    );
  }
  const font = fontPairings.find((font) => font.id === item.id);
  if (!font) return null;
  return (
    <article
      dir={font.direction ?? "ltr"}
      className="overflow-hidden rounded-lg border border-border bg-surface"
    >
      <div className="flex min-h-44 flex-col justify-center gap-3 bg-surface-muted p-5">
        <p
          className="break-words text-2xl leading-relaxed"
          style={{ fontFamily: font.displayStack }}
        >
          {font.sample}
        </p>
        <p
          className="text-sm leading-relaxed text-muted-foreground"
          style={{ fontFamily: font.bodyStack }}
        >
          {font.bodySample ?? font.mood}
        </p>
      </div>
      <div className="space-y-3 border-t border-border p-4">
        <h4 className="font-display font-semibold">{font.name}</h4>
        <p className="text-xs text-muted-foreground">
          {font.displayFont} / {font.bodyFont}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              void copy(
                `:root {\n  --font-display: ${font.displayStack};\n  --font-body: ${font.bodyStack};\n}\n${font.direction === "rtl" ? "[dir=rtl] { letter-spacing: 0; }" : ""}`,
              )
            }
          >
            <Copy />
            {ar ? "نسخ إعدادات الخط" : "Copy font settings"}
          </Button>
          <Button asChild size="sm" variant="ghost">
            <Link to="/typography">
              <ArrowUpRight />
              {ar ? "الخطوط" : "Typography"}
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
