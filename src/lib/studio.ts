import { animationAssets } from "@/data/animations";
import { fontPairings } from "@/data/typography";
import type { AnimationAsset } from "@/data/types";
import { studioMotionFrames } from "@/data/studio-motion";

export interface StudioTemplate {
  id: string;
  sourceName: string;
  name: string;
  englishName: string;
  description: string;
  englishDescription: string;
}

export const studioTemplates = [
  {
    id: "tpl-journal",
    sourceName: "Editorial Journal",
    name: "مجلة تحريرية",
    englishName: "Editorial journal",
    description: "قصة بارزة وفهرس مقالات بأسلوب تحريري واسع.",
    englishDescription: "A featured story and spacious editorial article index.",
  },
  {
    id: "tpl-conference",
    sourceName: "Creative Conference",
    name: "مؤتمر الإبداع",
    englishName: "Creative conference",
    description: "بطاقة حضور وبرنامج زمني ومتحدثون في واجهة داكنة.",
    englishDescription: "A dark event page with a pass, agenda, and speakers.",
  },
  {
    id: "tpl-portfolio",
    sourceName: "Design Portfolio",
    name: "معرض أعمال",
    englishName: "Design portfolio",
    description: "هوية جانبية وشبكة مشروعات متفاوتة الأحجام.",
    englishDescription: "A sidebar identity and asymmetric project grid.",
  },
  {
    id: "tpl-saas",
    sourceName: "SaaS Launch",
    name: "إطلاق منتج رقمي",
    englishName: "SaaS launch",
    description: "واجهة تسويقية ببطل واضح ولوحة منتج وبطاقات مزايا.",
    englishDescription: "A marketing page with a clear hero, product panel, and feature cards.",
  },
  {
    id: "tpl-console",
    sourceName: "Operator Console",
    name: "لوحة عمليات",
    englishName: "Operations console",
    description: "مساحة عمل كثيفة بمؤشرات ورسم بياني وسجل نشاط.",
    englishDescription: "A dense workspace with metrics, a chart, and an activity log.",
  },
  {
    id: "tpl-learning",
    sourceName: "Learning Studio",
    name: "منصة تعلّم",
    englishName: "Learning platform",
    description: "صفحة دورة عربية بتقدّم واضح وقائمة دروس مرتبة.",
    englishDescription: "An Arabic course page with clear progress and ordered lessons.",
  },
  {
    id: "tpl-library",
    sourceName: "Public Library",
    name: "مكتبة معرفية",
    englishName: "Knowledge library",
    description: "فهرس تحريري للبحث واستعراض الكتب والموضوعات.",
    englishDescription: "An editorial catalog for search, books, and subjects.",
  },
  {
    id: "tpl-audio",
    sourceName: "Audio Studio",
    name: "استوديو صوتي",
    englishName: "Audio studio",
    description: "تجربة داكنة للبودكاست مع مقاطع وقوائم تشغيل.",
    englishDescription: "A dark podcast experience with episodes and a playlist.",
  },
  {
    id: "tpl-store",
    sourceName: "Storefront",
    name: "واجهة متجر",
    englishName: "Storefront",
    description: "متجر تحريري بمنتج بارز وشبكة مشتريات مختارة.",
    englishDescription: "An editorial shop with a featured product and curated grid.",
  },
] as const satisfies readonly StudioTemplate[];

export type StudioTemplateId = (typeof studioTemplates)[number]["id"];

const studioAnimationSlugs = [
  "ink-rise",
  "aperture-open",
  "ribbon-drop",
  "soft-land",
  "fade-up",
  "blur-reveal",
  "scale-in",
  "slide-in-side",
  "flip-in",
  "floating-motion",
  "tilt-glare",
  "unfold-letter",
  "stack-fan",
  "blur-focus-words",
  "drifting-embers",
  "slide-overlap",
] as const;

export const studioAnimations = studioAnimationSlugs.flatMap((slug) => {
  const asset = animationAssets.find((item) => item.slug === slug);
  return asset ? [asset] : [];
});

export const arabicStudioFonts = fontPairings.filter((font) => font.direction === "rtl");

export interface StudioDraft {
  templateId: StudioTemplateId;
  fontId: string;
  animationSlug: string;
  projectName: string;
  title: string;
  description: string;
  cta: string;
}

export const initialStudioDraft: StudioDraft = {
  templateId: "tpl-saas",
  fontId: "typ-arabic-modern",
  animationSlug: "fade-up",
  projectName: "مساحة",
  title: "أفكارك تستحق مساحة تنمو فيها",
  description:
    "منصة عربية تساعدك على تحويل الخطط اليومية إلى مشروعات واضحة، من الفكرة الأولى حتى لحظة الإطلاق.",
  cta: "ابدأ رحلتك الآن",
};

interface SafeContent {
  projectName: string;
  title: string;
  description: string;
  cta: string;
}

const motionLabels: Record<string, { ar: string; en: string }> = {
  "ink-rise": { ar: "صعود الحبر", en: "Ink rise" },
  "aperture-open": { ar: "فتح العدسة", en: "Aperture open" },
  "ribbon-drop": { ar: "هبوط الشرائط", en: "Ribbon drop" },
  "soft-land": { ar: "استقرار مرن", en: "Soft land" },
  "fade-up": { ar: "ظهور متدرج", en: "Fade up" },
  "blur-reveal": { ar: "وضوح تدريجي", en: "Blur reveal" },
  "scale-in": { ar: "دخول بالحجم", en: "Scale in" },
  "slide-in-side": { ar: "انزلاق جانبي", en: "Side slide" },
  "flip-in": { ar: "انقلاب البطاقات", en: "Card flip" },
  "floating-motion": { ar: "طفو هادئ", en: "Gentle float" },
  "tilt-glare": { ar: "ميلان ولمعان", en: "Tilt glare" },
  "unfold-letter": { ar: "فتح الرسالة", en: "Unfold letter" },
  "stack-fan": { ar: "انتشار المروحة", en: "Stack fan" },
  "blur-focus-words": { ar: "تركيز الكلمات", en: "Focus words" },
  "drifting-embers": { ar: "شرارات عائمة", en: "Drifting embers" },
  "slide-overlap": { ar: "انتقال متراكب", en: "Slide overlap" },
};

export function studioAnimationLabel(asset: AnimationAsset, locale: "ar" | "en"): string {
  const label = motionLabels[asset.slug];
  return label ? label[locale] : asset.name;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character] ?? character;
  });
}

function safeContent(draft: StudioDraft): SafeContent {
  return {
    projectName: escapeHtml(draft.projectName.trim() || "مشروعي"),
    title: escapeHtml(draft.title.trim() || "عنوان مشروعك هنا"),
    description: escapeHtml(
      draft.description.trim() || "اكتب وصفًا واضحًا للقيمة التي يقدمها مشروعك.",
    ),
    cta: escapeHtml(draft.cta.trim() || "ابدأ الآن"),
  };
}

const themes: Record<StudioTemplateId, string> = {
  "tpl-journal":
    "--page:oklch(.97 .02 85);--surface:oklch(.99 .008 85);--ink:oklch(.24 .025 45);--muted:oklch(.5 .02 50);--line:oklch(.83 .03 75);--accent:oklch(.48 .15 30);--on-accent:oklch(.99 0 0);--soft:oklch(.9 .05 70);",
  "tpl-conference":
    "--page:oklch(.17 .035 280);--surface:oklch(.23 .04 280);--ink:oklch(.97 .015 90);--muted:oklch(.73 .02 280);--line:oklch(.36 .04 280);--accent:oklch(.85 .17 115);--on-accent:oklch(.2 .03 280);--soft:oklch(.3 .07 285);",
  "tpl-portfolio":
    "--page:oklch(.98 .005 240);--surface:oklch(1 0 0);--ink:oklch(.22 .02 260);--muted:oklch(.52 .02 260);--line:oklch(.87 .01 240);--accent:oklch(.5 .2 265);--on-accent:oklch(.99 0 0);--soft:oklch(.92 .04 265);",
  "tpl-saas":
    "--page:oklch(.975 .008 240);--surface:oklch(1 0 0);--ink:oklch(.22 .025 255);--muted:oklch(.53 .018 255);--line:oklch(.88 .015 245);--accent:oklch(.62 .17 40);--on-accent:oklch(.99 0 0);--soft:oklch(.94 .025 40);",
  "tpl-console":
    "--page:oklch(.19 .018 255);--surface:oklch(.235 .02 255);--ink:oklch(.96 .006 240);--muted:oklch(.72 .015 245);--line:oklch(.34 .02 255);--accent:oklch(.76 .13 165);--on-accent:oklch(.18 .02 180);--soft:oklch(.28 .025 190);",
  "tpl-learning":
    "--page:oklch(.97 .018 85);--surface:oklch(.995 .008 85);--ink:oklch(.25 .04 55);--muted:oklch(.52 .035 60);--line:oklch(.87 .035 80);--accent:oklch(.57 .16 35);--on-accent:oklch(.99 0 0);--soft:oklch(.92 .06 80);",
  "tpl-library":
    "--page:oklch(.965 .025 85);--surface:oklch(.99 .014 85);--ink:oklch(.27 .035 45);--muted:oklch(.5 .035 50);--line:oklch(.82 .04 75);--accent:oklch(.43 .09 145);--on-accent:oklch(.98 .01 90);--soft:oklch(.9 .055 90);",
  "tpl-audio":
    "--page:oklch(.16 .025 290);--surface:oklch(.21 .035 290);--ink:oklch(.96 .015 85);--muted:oklch(.7 .025 290);--line:oklch(.34 .035 290);--accent:oklch(.78 .17 85);--on-accent:oklch(.2 .03 290);--soft:oklch(.29 .07 300);",
  "tpl-store":
    "--page:oklch(.97 .012 55);--surface:oklch(.995 .005 55);--ink:oklch(.23 .025 35);--muted:oklch(.5 .02 45);--line:oklch(.85 .02 55);--accent:oklch(.46 .12 25);--on-accent:oklch(.99 0 0);--soft:oklch(.91 .035 50);",
};

function navigation(content: SafeContent, className = "studio-nav"): string {
  return `<nav class="${className}"><a class="studio-brand" href="#top">${content.projectName}</a><div class="studio-links"><a href="#content">استكشف</a><a href="#details">التفاصيل</a></div><a class="studio-button studio-small" href="#content">${content.cta}</a></nav>`;
}

function saasTemplate(content: SafeContent): string {
  return `<main id="top" class="studio-page saas-page">${navigation(content)}<section class="saas-hero"><div class="studio-title"><span class="studio-kicker">منتج رقمي · إصدار جديد</span><h1>${content.title}</h1><p>${content.description}</p><div class="studio-actions"><a class="studio-button" href="#content">${content.cta}</a><a class="studio-text-link" href="#details">شاهد كيف يعمل ←</a></div><div class="saas-proof"><span>✓ إعداد في دقائق</span><span>✓ دعم عربي كامل</span></div></div><div class="saas-dashboard studio-visual studio-cards"><div class="saas-panel-head"><b>نظرة عامة</b><span>هذا الأسبوع</span></div><div class="saas-metric"><small>معدل الإنجاز</small><strong>٨٤٪</strong><i>+١٢٪</i></div><div class="saas-chart">${[42, 65, 48, 82, 60, 92, 74].map((height) => `<i style="height:${height}%"></i>`).join("")}</div><div class="saas-mini-grid"><span>المشروعات النشطة <b>٢٤</b></span><span>مهام مكتملة <b>١٤٨</b></span></div></div></section><section id="content" class="saas-features studio-cards"><article><i>01</i><h2>مساحة مرتبة</h2><p>اجمع التفاصيل والمهام في مكان واحد دون تشتيت.</p></article><article><i>02</i><h2>تقدّم واضح</h2><p>تابع ما تحقق وما يحتاج إلى انتباهك بنظرة سريعة.</p></article><article><i>03</i><h2>عمل مشترك</h2><p>شارك فريقك الخطوات والقرارات في سياقها الصحيح.</p></article></section><footer id="details" class="studio-footer">${content.projectName} · صُمم للعربية من البداية</footer></main>`;
}

function consoleTemplate(content: SafeContent): string {
  return `<main id="top" class="studio-page console-page"><aside class="console-sidebar"><a class="studio-brand" href="#top">${content.projectName}</a><span class="console-workspace">مساحة العمل الرئيسية</span><div class="console-menu"><a class="active" href="#content">نظرة عامة <b>٨</b></a><a href="#content">المشروعات <b>٢٤</b></a><a href="#content">المهام <b>١٦</b></a><a href="#details">التقارير</a><a href="#details">الفريق</a></div><div class="console-user"><i>م</i><span>مدير المشروع<small>متصل الآن</small></span></div></aside><section class="console-main"><header class="console-head"><div class="studio-title"><span class="studio-kicker">مركز العمليات</span><h1>${content.title}</h1><p>${content.description}</p></div><a class="studio-button" href="#content">${content.cta}</a></header><section id="content" class="console-stats studio-cards"><article><span>المشروعات النشطة</span><strong>٢٤</strong><small>↑ ٨٪ هذا الشهر</small></article><article><span>معدل الإنجاز</span><strong>٨٤٪</strong><small>↑ ١٢٪ هذا الأسبوع</small></article><article><span>متوسط الاستجابة</span><strong>١٫٨ س</strong><small>ضمن المعدل المستهدف</small></article></section><section class="console-data"><div class="console-chart studio-visual"><div class="studio-section-head"><h2>أداء الفريق</h2><span>آخر ٧ أيام</span></div><div class="console-bars">${[35, 58, 48, 76, 63, 91, 82, 96, 72, 88].map((height) => `<i style="height:${height}%"></i>`).join("")}</div><div class="console-axis"><span>السبت</span><span>الثلاثاء</span><span>الجمعة</span></div></div><div class="console-activity studio-cards"><div class="studio-section-head"><h2>آخر النشاطات</h2><span>مباشر</span></div>${["اكتملت مراجعة الواجهة", "أضيف مشروع جديد", "تم تحديث خطة الإطلاق"].map((item, index) => `<article><i>${index + 1}</i><span>${item}<small>منذ ${index + 2} ساعات</small></span></article>`).join("")}</div></section><footer id="details" class="studio-footer">آخر مزامنة: الآن · جميع الأنظمة تعمل</footer></section></main>`;
}

function learningTemplate(content: SafeContent): string {
  return `<main id="top" class="studio-page learning-page">${navigation(content)}<section class="learning-hero"><div class="studio-title"><span class="studio-kicker">مسار تعلّم عربي</span><h1>${content.title}</h1><p>${content.description}</p><div class="studio-actions"><a class="studio-button" href="#content">${content.cta}</a><span class="learning-meta">١٢ درسًا · ٤ ساعات</span></div></div><div class="learning-progress studio-visual"><div class="learning-ring"><strong>٦٨٪</strong><span>مكتمل</span></div><h2>تقدّمك هذا الأسبوع</h2><p>أكملت ٨ دروس من أصل ١٢</p><div class="learning-line"><i></i></div></div></section><section id="content" class="learning-content"><div class="studio-section-head"><div><span class="studio-kicker">محتوى المسار</span><h2>دروس مصممة خطوة بخطوة</h2></div><span>٣ وحدات</span></div><div class="learning-lessons studio-cards">${[
    ["01", "أساسيات التجربة", "٢٥ دقيقة"],
    ["02", "بناء نظام واضح", "٤٠ دقيقة"],
    ["03", "مشروع التخرج", "٦٠ دقيقة"],
  ]
    .map(
      ([number, title, time]) =>
        `<article><i>${number}</i><div><h3>${title}</h3><p>شرح عملي وتطبيق مباشر على مشروعك.</p></div><span>${time}</span><b>←</b></article>`,
    )
    .join(
      "",
    )}</div></section><footer id="details" class="studio-footer">تعلّم بوتيرتك، واحتفظ بتقدّمك دائمًا.</footer></main>`;
}

function libraryTemplate(content: SafeContent): string {
  const books = [
    ["رحلة في المعرفة", "أدب وفكر"],
    ["مدن عربية", "تاريخ وعمران"],
    ["فن القراءة", "مهارات"],
    ["حكايات المكان", "سير وذكريات"],
  ];
  return `<main id="top" class="studio-page library-page"><header class="library-masthead"><a class="studio-brand" href="#top">${content.projectName}</a><span>المكتبة العربية المفتوحة</span><a class="studio-text-link" href="#content">الفهرس ←</a></header><section class="library-hero"><div class="studio-title"><span class="studio-kicker">اقرأ · اكتشف · شارك</span><h1>${content.title}</h1><p>${content.description}</p><form class="library-search"><input aria-label="ابحث في المكتبة" placeholder="ابحث عن كتاب أو موضوع…"/><button class="studio-button" type="submit">${content.cta}</button></form></div><aside class="library-note studio-visual"><span>اختيار المحرر</span><blockquote>«في كل كتاب نافذة، وفي كل قراءة بداية جديدة.»</blockquote><small>ملاحظة هذا الأسبوع</small></aside></section><section id="content" class="library-collection"><div class="studio-section-head"><h2>وصل حديثًا إلى الرفوف</h2><a href="#details">عرض الفهرس الكامل ←</a></div><div class="library-books studio-cards">${books.map(([title, category], index) => `<article><div class="library-cover cover-${index + 1}"><span>${content.projectName}</span><b>${title}</b><i></i></div><small>${category}</small><h3>${title}</h3><p>نسخة متاحة للاستعارة</p></article>`).join("")}</div></section><footer id="details" class="studio-footer">المعرفة حق للجميع · أوقات الزيارة يوميًا من ٩ إلى ٩</footer></main>`;
}

function audioTemplate(content: SafeContent): string {
  return `<main id="top" class="studio-page audio-page">${navigation(content)}<section class="audio-hero"><div class="studio-title"><span class="studio-kicker">بودكاست · الموسم الثاني</span><h1>${content.title}</h1><p>${content.description}</p><div class="studio-actions"><a class="studio-button" href="#content">▶ ${content.cta}</a><span class="learning-meta">حلقة جديدة كل ثلاثاء</span></div></div><div class="audio-player studio-visual"><div class="audio-disc"><i></i></div><div class="audio-now"><small>يُعرض الآن</small><h2>حديث عن صناعة التفاصيل</h2><p>الحلقة ١٨ · ٤٢ دقيقة</p><div class="audio-equalizer">${[28, 58, 42, 80, 52, 92, 65, 36, 76, 48, 86, 56, 32, 70].map((height) => `<i style="height:${height}%"></i>`).join("")}</div><div class="audio-timeline"><i></i></div><div class="audio-time"><span>١٨:٢٤</span><span>٤٢:١٠</span></div></div></div></section><section id="content" class="audio-episodes"><div class="studio-section-head"><h2>أحدث الحلقات</h2><span>٢٤ حلقة</span></div><div class="audio-list studio-cards">${[
    ["١٨", "صناعة التفاصيل", "٤٢ د"],
    ["١٧", "صوت المدينة", "٣٦ د"],
    ["١٦", "حوار مع صانع", "٥١ د"],
  ]
    .map(
      ([number, title, time]) =>
        `<article><b>${number}</b><div><h3>${title}</h3><p>حوار صريح وتجارب تستحق السماع.</p></div><span>${time}</span><i>▶</i></article>`,
    )
    .join(
      "",
    )}</div></section><footer id="details" class="studio-footer">استمع على منصتك المفضلة · ${content.projectName}</footer></main>`;
}

function storeTemplate(content: SafeContent): string {
  const products = [
    ["حقيبة يومية", "٣٨٠ ر.س"],
    ["مصباح طاولة", "٢٤٠ ر.س"],
    ["دفتر ملاحظات", "٦٥ ر.س"],
  ];
  return `<main id="top" class="studio-page store-page">${navigation(content)}<section class="store-hero"><div class="store-product studio-visual"><span class="store-orbit"></span><div class="store-object"><i></i><b></b></div><small>تفصيلة مصممة لتدوم</small></div><div class="studio-title"><span class="studio-kicker">مجموعة مختارة بعناية</span><h1>${content.title}</h1><p>${content.description}</p><div class="store-price">ابتداءً من <strong>٦٥ ر.س</strong></div><a class="studio-button" href="#content">${content.cta}</a><div class="store-swatches"><i></i><i></i><i></i><span>ثلاث درجات متاحة</span></div></div></section><section id="content" class="store-collection"><div class="studio-section-head"><h2>اختيارات هذا الأسبوع</h2><a href="#details">تسوّق المجموعة ←</a></div><div class="store-grid studio-cards">${products.map(([name, price], index) => `<article><div class="store-thumb thumb-${index + 1}"><i></i><span>جديد</span></div><h3>${name}</h3><p>خامات طبيعية · صناعة محلية</p><strong>${price}</strong></article>`).join("")}</div></section><footer id="details" class="studio-footer">شحن مجاني للطلبات فوق ٣٠٠ ر.س · إرجاع خلال ١٤ يومًا</footer></main>`;
}

function journalTemplate(content: SafeContent): string {
  return `<main id="top" class="studio-page journal-page"><header class="journal-masthead"><a class="studio-brand" href="#top">${content.projectName}</a><span>مجلة الأفكار · العدد ٠٧</span><a href="#content">تصفّح المقالات ←</a></header><section class="journal-lead"><div class="studio-title"><span class="studio-kicker">قصة العدد · قراءة في التفاصيل</span><h1>${content.title}</h1><p>${content.description}</p><div class="studio-actions"><a class="studio-button" href="#content">${content.cta}</a><span>٨ دقائق للقراءة</span></div></div><div class="journal-art studio-visual" aria-label="رسم تجريدي تحريري"><i></i><b>فكرة<br/>تفتح أفقًا</b><small>رؤية · ٠٧</small></div></section><section id="content" class="journal-index studio-cards">${["حين تصبح التفاصيل قصة", "لغة التصميم اليومية", "مساحات للحوار"].map((title, i) => `<article><small>٠${i + 1} · مقال مختار</small><h2>${title}</h2><p>منظور جديد للتفاصيل التي نمر بها كل يوم.</p><a href="#details">اقرأ الملخص ←</a></article>`).join("")}</section><footer id="details" class="studio-footer">${content.projectName} · نموذج مجلة بمحتوى توضيحي</footer></main>`;
}

function conferenceTemplate(content: SafeContent): string {
  return `<main id="top" class="studio-page conference-page">${navigation(content)}<section class="conference-intro"><div class="studio-title"><span class="studio-kicker">ملتقى الإبداع · الرياض</span><h1>${content.title}</h1><p>${content.description}</p><div class="studio-actions"><a class="studio-button" href="#content">${content.cta}</a><span>لقاءات · حوارات · ورش</span></div></div><aside class="conference-pass studio-visual"><small>بطاقة حضور · نموذج</small><strong>نلتقي<br/>لنصنع الغد.</strong><div class="conference-ticket"><span>قاعة الأفكار</span><b>PASS / 001</b></div></aside></section><section id="content" class="conference-program"><div class="studio-section-head"><h2>برنامج اللقاء</h2><span>أوقات توضيحية</span></div><div class="conference-agenda studio-cards">${[
    ["٠٩:٠٠", "الكلمة الافتتاحية", "مستقبل الصناعات الإبداعية"],
    ["١١:٠٠", "حوار المصممين", "من الفكرة إلى التجربة"],
    ["١٤:٠٠", "ورشة الأفكار", "مساحة تطبيق وتجريب"],
  ]
    .map(
      ([time, title, subtitle]) =>
        `<article><time>${time}</time><div><h3>${title}</h3><p>${subtitle}</p></div><span>←</span></article>`,
    )
    .join(
      "",
    )}</div><div class="conference-speakers studio-cards">${["التصميم", "التقنية", "ريادة الأعمال"].map((name, i) => `<article><i>٠${i + 1}</i><h3>حوار ${name}</h3><p>جلسة مع صناع التجربة</p></article>`).join("")}</div></section><footer id="details" class="studio-footer">${content.projectName} · نموذج ملتقى، لا تُحجز مقاعد فعلية</footer></main>`;
}

function portfolioTemplate(content: SafeContent): string {
  return `<main id="top" class="studio-page portfolio-page"><aside class="portfolio-identity"><a class="studio-brand" href="#top">${content.projectName}</a><span class="portfolio-mark">أثر.</span><div class="studio-title"><span class="studio-kicker">استوديو تصميم مستقل</span><h1>${content.title}</h1><p>${content.description}</p><div class="studio-actions"><a class="studio-button" href="#content">${content.cta}</a></div></div><a href="#details">عن الاستوديو ←</a></aside><section id="content" class="portfolio-projects studio-cards"><article class="portfolio-feature"><div class="portfolio-poster studio-visual"><b>أثر<br/>يبقى.</b><i></i></div><div><h2>هوية ثقافية</h2><small>هوية بصرية · اتجاه فني</small></div></article><article><div class="portfolio-symbol"><i></i></div><h2>لغة الشكل</h2><small>نظام تصميم · تجربة رقمية</small></article><article><div class="portfolio-type"><b>أبجد</b><span>Aa / 01</span></div><h2>حروف ومساحات</h2><small>تصميم تحريري · خطوط</small></article><footer id="details" class="studio-footer">${content.projectName} · مشروعات توضيحية قابلة للتخصيص</footer></section></main>`;
}

const templateRenderers: Record<StudioTemplateId, (content: SafeContent) => string> = {
  "tpl-journal": journalTemplate,
  "tpl-conference": conferenceTemplate,
  "tpl-portfolio": portfolioTemplate,
  "tpl-saas": saasTemplate,
  "tpl-console": consoleTemplate,
  "tpl-learning": learningTemplate,
  "tpl-library": libraryTemplate,
  "tpl-audio": audioTemplate,
  "tpl-store": storeTemplate,
};

const motionTargets: Record<string, string> = {
  "ink-rise": ".studio-title h1",
  "aperture-open": ".studio-visual",
  "ribbon-drop": ".studio-cards > *",
  "soft-land": ".studio-visual",
  "fade-up": ".studio-title > *",
  "blur-reveal": ".studio-title h1",
  "scale-in": ".studio-visual",
  "slide-in-side": ".studio-title",
  "flip-in": ".studio-cards > *",
  "floating-motion": ".studio-visual",
  "tilt-glare": ".studio-visual",
  "unfold-letter": ".studio-visual",
  "stack-fan": ".studio-cards > *",
  "blur-focus-words": ".studio-title h1",
  "drifting-embers": ".studio-ambient i",
  "slide-overlap": ".studio-page",
};

const motionKeyframes: Record<string, string> = {
  ...studioMotionFrames,
  "fade-up": "from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}",
  "blur-reveal": "from{opacity:0;filter:blur(12px)}to{opacity:1;filter:blur(0)}",
  "scale-in": "from{opacity:0;transform:scale(.86)}to{opacity:1;transform:scale(1)}",
  "slide-in-side":
    "from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:translateX(0)}",
  "flip-in":
    "from{opacity:0;transform:perspective(800px) rotateX(-65deg)}to{opacity:1;transform:perspective(800px) rotateX(0)}",
  "floating-motion": "0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}",
  "tilt-glare":
    "0%{transform:perspective(900px) rotateX(0) rotateY(0);filter:brightness(1)}45%{transform:perspective(900px) rotateX(4deg) rotateY(-6deg);filter:brightness(1.18)}100%{transform:perspective(900px) rotateX(0) rotateY(0);filter:brightness(1)}",
  "unfold-letter":
    "from{opacity:0;transform:perspective(900px) rotateX(-80deg);transform-origin:top}to{opacity:1;transform:perspective(900px) rotateX(0);transform-origin:top}",
  "stack-fan":
    "from{opacity:0;transform:translateY(28px) rotate(-5deg)}to{opacity:1;transform:translateY(0) rotate(0)}",
  "blur-focus-words": "0%{opacity:.25;filter:blur(9px)}60%,100%{opacity:1;filter:blur(0)}",
  "drifting-embers":
    "0%{opacity:0;transform:translate(0,0) scale(.6)}15%{opacity:.85}100%{opacity:0;transform:translate(45px,-85vh) scale(1.3)}",
  "slide-overlap":
    "from{opacity:.4;transform:translateX(100%)}to{opacity:1;transform:translateX(0)}",
};

function motionCss(animation: AnimationAsset): string {
  const target = motionTargets[animation.slug];
  const keyframes = motionKeyframes[animation.slug];
  if (!target || !keyframes) throw new Error(`Motion is not configured for ${animation.slug}`);
  const looping = animation.slug === "floating-motion" || animation.slug === "drifting-embers";
  return `@keyframes studio-motion{${keyframes}}${target}{animation:studio-motion ${animation.duration} ${animation.easing} ${looping ? "infinite" : "both"}}${animation.slug === "fade-up" || animation.slug === "flip-in" || animation.slug === "stack-fan" || animation.slug === "ribbon-drop" ? `${target}:nth-child(2){animation-delay:100ms}${target}:nth-child(3){animation-delay:200ms}${target}:nth-child(4){animation-delay:300ms}` : ""}${animation.slug === "drifting-embers" ? ".studio-ambient i:nth-child(2){animation-delay:1.4s}.studio-ambient i:nth-child(3){animation-delay:2.8s}" : ""}`;
}

const baseCss = `*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--page);color:var(--ink);font-family:var(--body);letter-spacing:0;line-height:1.7}a{color:inherit;text-decoration:none}h1,h2,h3,p{margin:0}h1,h2,h3,.studio-brand{font-family:var(--display);letter-spacing:0}button,input{font:inherit;letter-spacing:0}.studio-page{min-height:100vh;position:relative;z-index:1}.studio-ambient{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:0}.studio-ambient i{position:absolute;bottom:-10px;width:6px;height:6px;border-radius:50%;background:var(--accent);opacity:0}.studio-ambient i:nth-child(1){left:15%}.studio-ambient i:nth-child(2){left:48%}.studio-ambient i:nth-child(3){left:78%}.studio-brand{font-size:22px;font-weight:800}.studio-nav{max-width:1180px;margin:auto;padding:24px 32px;display:flex;align-items:center;justify-content:space-between;gap:24px}.studio-links{display:flex;gap:26px;color:var(--muted);font-size:13px}.studio-button{display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:10px;background:var(--accent);color:var(--on-accent);padding:13px 22px;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 8px 24px color-mix(in oklch,var(--accent) 22%,transparent)}.studio-small{padding:9px 16px;font-size:12px}.studio-kicker{display:block;color:var(--accent);font-size:12px;font-weight:800;margin-bottom:14px}.studio-title h1{font-size:clamp(34px,4.4vw,62px);line-height:1.3;font-weight:800;max-width:760px}.studio-title>p{color:var(--muted);font-size:16px;line-height:2;max-width:620px;margin-top:18px}.studio-actions{display:flex;align-items:center;flex-wrap:wrap;gap:20px;margin-top:28px}.studio-text-link{color:var(--accent);font-size:13px;font-weight:700}.studio-footer{padding:28px 32px;border-top:1px solid var(--line);text-align:center;color:var(--muted);font-size:12px}.studio-section-head{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:22px}.studio-section-head h2{font-size:24px}.studio-section-head>span,.studio-section-head>a{color:var(--muted);font-size:12px}.learning-meta{color:var(--muted);font-size:13px}@media(max-width:720px){.studio-nav{padding:18px}.studio-links{display:none}.studio-title h1{font-size:34px}.studio-title>p{font-size:14px}.studio-section-head{align-items:start;flex-direction:column}.studio-button{padding:12px 17px}.studio-footer{padding:22px 18px}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}`;

const templateCss = `
.journal-masthead{max-width:1160px;margin:auto;padding:24px 28px;display:flex;justify-content:space-between;gap:20px;border-bottom:3px solid var(--ink)}.journal-masthead span,.journal-masthead>a:last-child{font-size:12px}.journal-lead{max-width:1160px;margin:auto;padding:60px 28px;display:grid;grid-template-columns:1.4fr 1fr;gap:50px;align-items:center}.journal-art{min-height:330px;background:var(--accent);color:var(--on-accent);padding:30px;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:end}.journal-art i{position:absolute;width:230px;height:230px;border:45px solid var(--soft);border-radius:50%;top:-55px;left:-30px}.journal-art b{position:relative;font:800 42px/1.4 var(--display)}.journal-art small{margin-top:24px}.journal-index{max-width:1104px;margin:0 auto 60px;display:grid;grid-template-columns:repeat(3,1fr);gap:30px}.journal-index article{border-top:2px solid var(--ink);padding-top:20px}.journal-index small,.journal-index a{color:var(--accent);font-size:12px}.journal-index h2{font-size:24px;margin:14px 0}.journal-index p{color:var(--muted);font-size:14px;margin-bottom:18px}
.conference-intro{max-width:1160px;margin:auto;display:grid;grid-template-columns:1.3fr 1fr;gap:70px;align-items:center;padding:70px 32px}.conference-pass{background:var(--accent);color:var(--on-accent);padding:32px;border-radius:24px 24px 0 0;transform:rotate(-3deg)}.conference-pass strong{display:block;font:800 48px/1.35 var(--display);margin:30px 0}.conference-ticket{display:flex;justify-content:space-between;gap:16px;border-top:2px dashed currentColor;padding-top:24px;font-size:12px}.conference-program{max-width:1096px;margin:0 auto 70px}.conference-agenda article{display:grid;grid-template-columns:90px 1fr 24px;align-items:center;gap:20px;border-top:1px solid var(--line);padding:24px 0}.conference-agenda time{font-weight:800;color:var(--accent)}.conference-agenda p,.conference-speakers p{color:var(--muted);font-size:13px}.conference-speakers{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:35px}.conference-speakers article{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:24px}.conference-speakers i{display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:var(--soft);color:var(--accent);font-style:normal;margin-bottom:20px}
.portfolio-page{display:grid;grid-template-columns:340px 1fr;max-width:1440px;margin:auto}.portfolio-identity{position:sticky;top:0;align-self:start;padding:36px 30px;display:flex;flex-direction:column;gap:26px}.portfolio-mark{font:800 72px var(--display);color:var(--accent)}.portfolio-identity h1{font-size:32px}.portfolio-identity p{font-size:14px}.portfolio-identity>a:last-child{font-size:12px;color:var(--muted)}.portfolio-projects{padding:36px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;border-right:1px solid var(--line);min-width:0}.portfolio-feature{grid-column:1/-1}.portfolio-poster{min-height:360px;background:var(--accent);color:var(--on-accent);display:flex;align-items:center;justify-content:space-between;padding:40px;overflow:hidden}.portfolio-poster b{font:800 64px/1.3 var(--display)}.portfolio-poster i{width:180px;height:180px;border:32px solid currentColor;border-radius:50%;flex-shrink:0}.portfolio-projects h2{font-size:20px;margin-top:14px}.portfolio-projects small{color:var(--muted);font-size:12px}.portfolio-symbol,.portfolio-type{height:240px;display:grid;place-content:center;background:var(--ink);color:var(--on-accent)}.portfolio-symbol i{width:95px;height:95px;border:22px solid currentColor;transform:rotate(45deg)}.portfolio-type{background:var(--soft);color:var(--accent)}.portfolio-type b{font:800 48px var(--display)}.portfolio-type span{font-size:12px;text-align:center}.portfolio-projects footer{grid-column:1/-1}
@media(max-width:850px){.journal-masthead{padding:18px}.journal-masthead span{display:none}.journal-lead,.conference-intro{grid-template-columns:1fr;padding:40px 20px;gap:35px}.journal-index{grid-template-columns:1fr;margin:0 20px 45px}.conference-pass{transform:none}.conference-program{margin:0 20px 45px}.conference-speakers{grid-template-columns:1fr}.conference-agenda article{grid-template-columns:60px 1fr;gap:12px}.conference-agenda article>span{display:none}.portfolio-page{grid-template-columns:1fr}.portfolio-identity{position:static;padding:24px 20px}.portfolio-mark{font-size:48px}.portfolio-projects{padding:20px;border:0;gap:20px;grid-template-columns:1fr}.portfolio-poster{min-height:300px;padding:24px}.portfolio-poster b{font-size:48px}.portfolio-poster i{width:90px;height:90px;border-width:18px}.journal-art{min-height:280px}}

.saas-hero{max-width:1180px;margin:auto;padding:70px 32px 88px;display:grid;grid-template-columns:1.08fr .92fr;align-items:center;gap:64px}.saas-proof{display:flex;gap:22px;margin-top:24px;color:var(--muted);font-size:12px}.saas-dashboard{background:var(--surface);border:1px solid var(--line);border-radius:22px;padding:24px;box-shadow:0 30px 80px color-mix(in oklch,var(--ink) 10%,transparent);transform:rotate(-2deg)}.saas-panel-head,.saas-metric{display:flex;align-items:center;justify-content:space-between}.saas-panel-head{padding-bottom:18px;border-bottom:1px solid var(--line);font-size:13px}.saas-panel-head span{color:var(--muted);font-size:11px}.saas-metric{margin-top:22px}.saas-metric small{color:var(--muted)}.saas-metric strong{font:800 36px var(--display)}.saas-metric i{font-style:normal;color:var(--accent);font-size:12px}.saas-chart{height:150px;display:flex;align-items:end;gap:9px;padding:22px 0 12px;border-bottom:1px solid var(--line)}.saas-chart i{flex:1;border-radius:5px 5px 0 0;background:var(--soft);border-top:3px solid var(--accent)}.saas-chart i:nth-child(6){background:var(--accent)}.saas-mini-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px}.saas-mini-grid span{background:var(--page);padding:12px;border-radius:9px;color:var(--muted);font-size:11px}.saas-mini-grid b{display:block;color:var(--ink);font-size:20px}.saas-features{max-width:1116px;margin:0 auto 80px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.saas-features article{padding:28px;background:var(--surface);border:1px solid var(--line);border-radius:14px}.saas-features i{font-style:normal;color:var(--accent);font:700 12px var(--body)}.saas-features h2{font-size:19px;margin:18px 0 8px}.saas-features p{color:var(--muted);font-size:13px}@media(max-width:800px){.saas-hero{grid-template-columns:1fr;padding:42px 20px;gap:42px}.saas-dashboard{transform:none}.saas-features{grid-template-columns:1fr;margin:0 20px 48px}.saas-proof{flex-direction:column;gap:5px}}
.console-page{display:grid;grid-template-columns:230px 1fr;background:var(--page)}.console-sidebar{position:sticky;top:0;height:100vh;padding:28px 20px;background:var(--surface);border-left:1px solid var(--line);display:flex;flex-direction:column}.console-workspace{color:var(--muted);font-size:10px;margin:6px 0 30px}.console-menu{display:grid;gap:6px}.console-menu a{display:flex;justify-content:space-between;padding:10px 12px;border-radius:8px;color:var(--muted);font-size:13px}.console-menu a.active{background:var(--soft);color:var(--accent)}.console-menu b{font-size:10px}.console-user{margin-top:auto;border-top:1px solid var(--line);padding-top:18px;display:flex;gap:10px;align-items:center;font-size:12px}.console-user>i{display:grid;place-items:center;width:34px;height:34px;background:var(--soft);border-radius:50%;font-style:normal}.console-user small{display:block;color:var(--muted);font-size:9px}.console-main{min-width:0;padding:34px}.console-head{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-bottom:30px}.console-head h1{font-size:32px}.console-head p{font-size:13px;margin-top:8px;max-width:650px}.console-head .studio-kicker{margin-bottom:5px}.console-head>.studio-button{flex-shrink:0}.console-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.console-stats article{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:18px}.console-stats span,.console-stats small{display:block;color:var(--muted);font-size:11px}.console-stats strong{display:block;font:800 30px var(--display);margin:8px 0}.console-stats small{color:var(--accent)}.console-data{display:grid;grid-template-columns:1.5fr .9fr;gap:14px;margin:14px 0 28px}.console-chart,.console-activity{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px}.console-bars{height:180px;display:flex;align-items:end;gap:8px;padding-top:20px}.console-bars i{flex:1;background:var(--soft);border-radius:4px 4px 0 0}.console-bars i:nth-child(6),.console-bars i:nth-child(8){background:var(--accent)}.console-axis{display:flex;justify-content:space-between;color:var(--muted);font-size:9px}.console-activity article{display:flex;gap:10px;padding:15px 0;border-bottom:1px solid var(--line);font-size:12px}.console-activity article>i{display:grid;place-items:center;flex-shrink:0;width:26px;height:26px;border-radius:7px;background:var(--soft);color:var(--accent);font-style:normal}.console-activity small{display:block;color:var(--muted);font-size:9px}@media(max-width:850px){.console-page{grid-template-columns:1fr}.console-sidebar{position:static;height:auto;padding:16px 20px}.console-workspace,.console-user{display:none}.console-menu{display:flex;overflow:auto;margin-top:14px}.console-menu a{white-space:nowrap}.console-main{padding:22px 16px}.console-head{align-items:start;flex-direction:column}.console-head h1{font-size:28px}.console-stats{grid-template-columns:1fr}.console-data{grid-template-columns:1fr}}
.learning-hero{max-width:1120px;margin:auto;padding:64px 32px 70px;display:grid;grid-template-columns:1.4fr .6fr;gap:60px;align-items:center}.learning-progress{background:var(--surface);border:1px solid var(--line);border-radius:50% 50% 16px 16px;padding:42px 28px 28px;text-align:center;box-shadow:10px 12px 0 var(--soft)}.learning-ring{width:140px;height:140px;margin:0 auto 22px;border-radius:50%;display:grid;place-content:center;background:radial-gradient(circle at center,var(--surface) 58%,transparent 60%),conic-gradient(var(--accent) 68%,var(--soft) 0)}.learning-ring strong{font:800 30px var(--display)}.learning-ring span{color:var(--muted);font-size:11px}.learning-progress h2{font-size:17px}.learning-progress p{color:var(--muted);font-size:12px}.learning-line{height:5px;background:var(--soft);margin-top:18px;border-radius:9px;overflow:hidden}.learning-line i{display:block;width:68%;height:100%;background:var(--accent)}.learning-content{max-width:1056px;margin:0 auto 70px}.learning-lessons{display:grid;gap:10px}.learning-lessons article{display:grid;grid-template-columns:44px 1fr auto 24px;gap:16px;align-items:center;background:var(--surface);border:1px solid var(--line);padding:18px 20px;border-radius:12px}.learning-lessons article>i{font-style:normal;color:var(--accent);font-weight:800}.learning-lessons h3{font-size:16px}.learning-lessons p,.learning-lessons article>span{color:var(--muted);font-size:11px}.learning-lessons article>b{color:var(--accent)}@media(max-width:760px){.learning-hero{grid-template-columns:1fr;padding:40px 20px;gap:40px}.learning-progress{max-width:320px;width:100%;margin:auto}.learning-content{margin:0 20px 50px}.learning-lessons article{grid-template-columns:34px 1fr auto}.learning-lessons article>b{display:none}}
.library-masthead{max-width:1180px;margin:auto;padding:22px 32px;border-bottom:2px solid var(--ink);display:flex;align-items:center;justify-content:space-between;gap:20px}.library-masthead>span{color:var(--muted);font-size:12px}.library-hero{max-width:1116px;margin:auto;padding:65px 0 60px;display:grid;grid-template-columns:1.5fr .5fr;gap:60px;align-items:end}.library-title{}.library-hero h1{font-size:clamp(38px,5vw,68px)}.library-search{display:flex;gap:8px;margin-top:28px;padding:6px;background:var(--surface);border:1px solid var(--line);border-radius:10px}.library-search input{min-width:0;flex:1;border:0;outline:0;background:transparent;color:var(--ink);padding:10px 14px}.library-note{background:var(--accent);color:var(--on-accent);padding:26px;transform:rotate(2deg);box-shadow:8px 8px 0 var(--soft)}.library-note>span,.library-note small{font-size:10px;opacity:.75}.library-note blockquote{margin:18px 0;font:700 21px/1.9 var(--display)}.library-collection{max-width:1116px;margin:0 auto 70px}.library-books{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}.library-cover{height:240px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;background:var(--accent);color:var(--on-accent);box-shadow:6px 7px 0 var(--line);margin-bottom:18px}.library-cover>span{font-size:9px}.library-cover>b{font:700 25px/1.6 var(--display)}.library-cover>i{width:36px;height:3px;background:currentColor}.library-cover.cover-2{background:oklch(.5 .1 45)}.library-cover.cover-3{background:oklch(.55 .09 75)}.library-cover.cover-4{background:oklch(.35 .05 220)}.library-books article>small{color:var(--accent);font-size:10px}.library-books h3{font-size:16px}.library-books p{color:var(--muted);font-size:11px}@media(max-width:850px){.library-masthead{padding:18px}.library-masthead>span{display:none}.library-hero{grid-template-columns:1fr;padding:40px 20px;gap:40px}.library-note{max-width:340px}.library-collection{margin:0 20px 50px}.library-books{grid-template-columns:repeat(2,1fr)}.library-cover{height:200px}}
.audio-hero{max-width:1160px;margin:auto;padding:60px 32px 70px;display:grid;grid-template-columns:.9fr 1.1fr;gap:60px;align-items:center}.audio-page{background:radial-gradient(circle at 85% 5%,var(--soft),transparent 35%),var(--page)}.audio-player{display:grid;grid-template-columns:150px 1fr;gap:26px;background:color-mix(in oklch,var(--surface) 88%,transparent);border:1px solid var(--line);border-radius:24px;padding:26px;box-shadow:0 30px 100px oklch(0 0 0 / 30%)}.audio-disc{width:150px;height:150px;border-radius:50%;display:grid;place-items:center;background:repeating-radial-gradient(circle,var(--soft) 0 3px,var(--page) 4px 7px);box-shadow:0 0 0 10px color-mix(in oklch,var(--accent) 8%,transparent)}.audio-disc i{width:48px;height:48px;border-radius:50%;background:var(--accent);border:14px solid var(--ink)}.audio-now small{color:var(--accent);font-size:10px}.audio-now h2{font-size:20px;margin-top:4px}.audio-now p{color:var(--muted);font-size:11px}.audio-equalizer{height:65px;display:flex;align-items:center;gap:4px;margin:16px 0}.audio-equalizer i{flex:1;background:var(--accent);border-radius:4px;opacity:.8}.audio-timeline{height:3px;background:var(--line)}.audio-timeline i{display:block;width:43%;height:100%;background:var(--accent)}.audio-time{display:flex;justify-content:space-between;color:var(--muted);font-size:9px}.audio-episodes{max-width:1096px;margin:0 auto 60px}.audio-list{display:grid;gap:8px}.audio-list article{display:grid;grid-template-columns:44px 1fr auto 40px;align-items:center;gap:16px;padding:16px 20px;border:1px solid var(--line);background:var(--surface);border-radius:12px}.audio-list article>b{color:var(--accent);font-size:20px}.audio-list h3{font-size:15px}.audio-list p,.audio-list article>span{color:var(--muted);font-size:10px}.audio-list article>i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--soft);color:var(--accent);font-style:normal}@media(max-width:800px){.audio-hero{grid-template-columns:1fr;padding:40px 20px}.audio-player{grid-template-columns:1fr}.audio-disc{margin:auto}.audio-episodes{margin:0 20px 45px}.audio-list article{grid-template-columns:30px 1fr auto}.audio-list article>i{display:none}}
.store-hero{max-width:1160px;margin:auto;padding:50px 32px 80px;display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}.store-product{height:470px;background:var(--soft);position:relative;display:grid;place-items:center;overflow:hidden}.store-orbit{position:absolute;width:360px;height:360px;border:1px solid color-mix(in oklch,var(--accent) 35%,transparent);border-radius:50%}.store-orbit:after{content:"";position:absolute;inset:38px;border:1px solid color-mix(in oklch,var(--accent) 30%,transparent);border-radius:50%}.store-object{position:relative;width:180px;height:230px;background:var(--accent);border-radius:80px 80px 22px 22px;box-shadow:25px 28px 0 color-mix(in oklch,var(--ink) 10%,transparent)}.store-object i{position:absolute;width:90px;height:70px;border:12px solid var(--accent);border-bottom:0;border-radius:50px 50px 0 0;top:-60px;left:33px}.store-object b{position:absolute;width:34px;height:5px;background:var(--on-accent);top:45px;left:73px}.store-product>small{position:absolute;bottom:20px;right:24px;color:var(--accent)}.store-price{margin:24px 0;color:var(--muted);font-size:13px}.store-price strong{color:var(--ink);font-size:22px;margin-right:8px}.store-swatches{display:flex;align-items:center;gap:8px;margin-top:24px}.store-swatches i{width:20px;height:20px;border-radius:50%;background:var(--accent);border:3px solid var(--page);outline:1px solid var(--line)}.store-swatches i:nth-child(2){background:var(--ink)}.store-swatches i:nth-child(3){background:var(--soft)}.store-swatches span{color:var(--muted);font-size:11px;margin-right:6px}.store-collection{max-width:1096px;margin:0 auto 80px}.store-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.store-thumb{height:250px;background:var(--soft);position:relative;display:grid;place-items:center;overflow:hidden}.store-thumb>i{width:100px;height:130px;background:var(--accent);border-radius:50px 50px 12px 12px;transform:rotate(-8deg)}.store-thumb.thumb-2>i{width:120px;height:80px;border-radius:50% 50% 12px 12px;background:var(--ink);transform:none}.store-thumb.thumb-3>i{width:130px;height:170px;border-radius:2px;background:var(--surface);border:8px solid var(--accent);transform:rotate(5deg)}.store-thumb>span{position:absolute;top:14px;right:14px;background:var(--surface);padding:4px 10px;font-size:9px}.store-grid h3{font-size:17px;margin-top:14px}.store-grid p{color:var(--muted);font-size:11px}.store-grid strong{font-size:13px}@media(max-width:800px){.store-hero{grid-template-columns:1fr;padding:30px 20px 50px;gap:40px}.store-product{height:360px}.store-collection{margin:0 20px 50px}.store-grid{grid-template-columns:1fr}.store-thumb{height:220px}}
`;

function fontStylesheet(displayFont: string, bodyFont: string): string {
  const families = [...new Set([displayFont, bodyFont])]
    .map(
      (family) =>
        `family=${encodeURIComponent(family).replaceAll("%20", "+")}:wght@400;500;600;700;800`,
    )
    .join("&");
  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}

export function buildStudioDocument(draft: StudioDraft): string {
  const template = studioTemplates.find((item) => item.id === draft.templateId);
  const font = arabicStudioFonts.find((item) => item.id === draft.fontId);
  const animation = studioAnimations.find((item) => item.slug === draft.animationSlug);
  if (!template) throw new Error(`Unknown studio template: ${String(draft.templateId)}`);
  if (!font) throw new Error(`Unknown Arabic studio font: ${draft.fontId}`);
  if (!animation) throw new Error(`Unknown studio animation: ${draft.animationSlug}`);

  const content = safeContent(draft);
  const body = templateRenderers[template.id](content);
  const fontUrl = fontStylesheet(font.displayFont, font.bodyFont);
  const theme = themes[template.id];
  const title = `${draft.projectName.trim() || "مشروعي"} — ${draft.title.trim() || "نموذج ويب"}`;

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>${escapeHtml(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link rel="stylesheet" href="${fontUrl}"/>
<style>:root{${theme};--display:${font.displayStack};--body:${font.bodyStack}}${baseCss}${templateCss}${motionCss(animation)}</style>
</head>
<body data-studio="fabrik" data-layout="${template.id}" data-motion="${animation.slug}">
<div class="studio-ambient" aria-hidden="true"><i></i><i></i><i></i></div>
${body}
</body>
</html>`;
}
