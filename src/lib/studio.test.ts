import { describe, expect, it } from "vitest";
import {
  arabicStudioFonts,
  buildStudioDocument,
  initialStudioDraft,
  studioAnimations,
  studioTemplates,
  type StudioDraft,
} from "./studio";

function draft(overrides: Partial<StudioDraft> = {}): StudioDraft {
  return { ...initialStudioDraft, ...overrides };
}

describe("Arabic studio document builder", () => {
  it("combines the exact Arabic font, animation, template, and user text", () => {
    const font = arabicStudioFonts.find((item) => item.id === "typ-arabic-product");
    const animation = studioAnimations.find((item) => item.slug === "blur-focus-words");
    if (!font || !animation) throw new Error("Expected studio catalog records");
    const document = buildStudioDocument(
      draft({
        templateId: "tpl-learning",
        fontId: font.id,
        animationSlug: animation.slug,
        projectName: "مدرستي",
        title: "تعلّم بلا حدود",
        description: "وصف عربي مخصص للدورة.",
        cta: "سجّل الآن",
      }),
    );
    expect(document).toContain('data-layout="tpl-learning"');
    expect(document).toContain('data-motion="blur-focus-words"');
    expect(document).toContain(`--display:${font.displayStack}`);
    expect(document).toContain(`--body:${font.bodyStack}`);
    expect(document).toContain(animation.duration);
    expect(document).toContain("تعلّم بلا حدود");
    expect(document).toContain("وصف عربي مخصص للدورة.");
    expect(document).toContain("سجّل الآن");
    expect(document).toContain('dir="rtl"');
    expect(document).toContain("prefers-reduced-motion:reduce");
  });

  it("escapes user-authored markup instead of injecting it into the page", () => {
    const document = buildStudioDocument(
      draft({
        projectName: "مشروع <b>آمن</b>",
        title: "</title><script>alert('x')</script>",
        description: "نص <img src=x onerror=alert(1)> واضح",
      }),
    );
    expect(document).not.toContain("<script>alert('x')</script>");
    expect(document).not.toContain("<img src=x onerror=alert(1)>");
    expect(document).toContain("&lt;script&gt;");
    expect(document).toContain("مشروع &lt;b&gt;آمن&lt;/b&gt;");
  });

  it("provides nine distinct real template layouts with unique output", () => {
    const documents = studioTemplates.map((template) =>
      buildStudioDocument(draft({ templateId: template.id })),
    );
    expect(studioTemplates.map((template) => template.id)).toEqual([
      "tpl-journal",
      "tpl-conference",
      "tpl-portfolio",
      "tpl-saas",
      "tpl-console",
      "tpl-learning",
      "tpl-library",
      "tpl-audio",
      "tpl-store",
    ]);
    expect(new Set(documents).size).toBe(9);
    const uniqueLayoutMarkers = [
      'class="journal-index studio-cards"',
      'class="conference-agenda studio-cards"',
      'class="portfolio-projects studio-cards"',
      'class="saas-hero"',
      'class="console-sidebar"',
      'class="learning-progress studio-visual"',
      'class="library-books studio-cards"',
      'class="audio-equalizer"',
      'class="store-product studio-visual"',
    ];
    for (const [index, template] of studioTemplates.entries()) {
      expect(documents[index]).toContain(`data-layout="${template.id}"`);
      expect(documents[index]).toContain(uniqueLayoutMarkers[index]);
    }
  });

  it.each(["ink-rise", "aperture-open", "ribbon-drop", "soft-land"])(
    "supports the new %s motion with every new layout",
    (animationSlug) => {
      for (const templateId of ["tpl-journal", "tpl-conference", "tpl-portfolio"] as const) {
        const document = buildStudioDocument(draft({ templateId, animationSlug }));
        expect(document).toContain(`data-motion="${animationSlug}"`);
        expect(document).toContain("@keyframes studio-motion{");
        expect(document).toContain("prefers-reduced-motion:reduce");
        expect(document).not.toContain("<script");
      }
    },
  );

  it("rejects identifiers outside the curated catalog", () => {
    expect(() => buildStudioDocument(draft({ fontId: "invented-font" }))).toThrow(
      "Unknown Arabic studio font",
    );
    expect(() => buildStudioDocument(draft({ animationSlug: "invented-motion" }))).toThrow(
      "Unknown studio animation",
    );
  });
});
