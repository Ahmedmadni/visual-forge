import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "ar";

const messages = {
  en: {
    "nav.explore": "Explore",
    "nav.studio": "Studio",
    "nav.components": "Components",
    "nav.sections": "Sections",
    "nav.animations": "Animations",
    "nav.icons": "Icons",
    "nav.colors": "Colors",
    "nav.typography": "Typography",
    "nav.effects": "Effects",
    "nav.templates": "Templates",
    "nav.collections": "Collections",
    "nav.colorLab": "Color Lab",
    "header.search": "Search the library…",
    "header.toggleTheme": "Toggle theme",
    "header.profile": "Profile",
    "header.openMenu": "Open menu",
    "header.closeMenu": "Close menu",
    "header.language": "العربية",
    "header.languageLabel": "Switch to Arabic",

    "home.catalogCount": "{count} component & section records",
    "home.verifiedCount": "{count} Verified Designs",
    "home.conceptCount": "{count} Concepts",
    "home.titleLine1": "The visual library for",
    "home.titleLine2": "building interfaces",
    "home.description":
      "Browse real running previews, curated examples and clearly labeled concept records. Copy verified code where it exists, or use an implementation prompt when code is not yet verified.",
    "home.search": "Search components, animations, icons, palettes…",
    "home.browse": "Browse",
    "home.categories": "Categories",
    "home.exploreEverything": "Explore everything",
    "home.curatedEyebrow": "Verified",
    "home.curatedTitle": "Verified implementations",
    "home.allComponents": "All components",

    "components.eyebrow": "Components",
    "components.title": "UI Components",
    "components.description":
      "Individual interface parts you can drop into an existing layout. Concept records are labeled clearly, while curated and production-backed assets keep their own implementation status.",
    "sections.eyebrow": "Sections",
    "sections.title": "Page Sections",
    "sections.description":
      "Larger compositions for page scaffolding. Concept records are clearly distinguished from assets with curated or production-backed implementations.",
    "explore.eyebrow": "Explore",
    "explore.title": "Everything in the local catalog",
    "explore.description":
      "Browse the local component, section and effect records in one place. Counts come directly from the loaded dataset; concept records and curated items are labeled separately.",
    "effects.eyebrow": "Effects",
    "effects.title": "Visual Effects",
    "effects.description":
      "Surface and motion treatments found in the current local catalog. Concept records are labeled as concepts instead of being presented as verified production code.",

    "animations.eyebrow": "Animations",
    "animations.title": "Animation Library",
    "animations.description":
      "Every card runs the actual animation data stored in this library. Durations and easings shown here come from the asset record.",
    "animations.category": "Category",
    "animations.count": "{count} animations",
    "animations.play": "Play",
    "animations.replay": "Replay",
    "animations.hoverMe": "Hover me",
    "animations.clickMe": "Click me",
    "animations.duration": "duration",
    "animations.easing": "easing",

    "icons.eyebrow": "Icons",
    "icons.title": "Animated Icons",
    "icons.description":
      "Hover a tile to see its stored motion treatment. Click to copy the JSX name used by the current icon record.",
    "icons.set": "Set",
    "icons.noMatches": "No icons match",
    "icons.noMatchesDescription": "Try a different name or switch the set.",
    "icons.copySuccess": "{name} icon copied",
    "icons.copyFailed": "Copy failed — copy the name manually",

    "typography.eyebrow": "Typography",
    "typography.title": "Pairings & Scale",
    "typography.description":
      "Pick a stored pairing and the specimen, scale table and generated tokens below update from that data.",
    "typography.specimen": "Specimen — {name}",
    "typography.typeScale": "Type scale",

    "templates.eyebrow": "Templates",
    "templates.title": "Templates & Design Systems",
    "templates.description":
      "Pre-assembled local page compositions made from existing FABRIK records. Each listed part links back to the exact record used.",
    "templates.screens": "{count} screens",

    "studio.eyebrow": "Composition studio",
    "studio.title": "Build a complete Arabic web draft",
    "studio.description":
      "Choose a template, Arabic type pairing, and library motion. Add your words, then generate a standalone page in the blank canvas.",
    "studio.configuration": "Composition ingredients",
    "studio.configurationHint": "Four choices become one downloadable HTML page.",
    "studio.template": "Page template",
    "studio.font": "Arabic font pairing",
    "studio.animation": "Motion treatment",
    "studio.content": "Your content",
    "studio.projectName": "Project name",
    "studio.headline": "Main headline",
    "studio.body": "Description",
    "studio.cta": "Action button text",
    "studio.generate": "Generate web draft",
    "studio.regenerate": "Apply changes & regenerate",
    "studio.preview": "Generated Arabic web page",
    "studio.emptyTitle": "Your web canvas is blank",
    "studio.emptyDescription":
      "Choose your ingredients and press Generate. Your complete page will appear here without leaving FABRIK.",
    "studio.desktop": "Desktop preview",
    "studio.mobile": "Mobile preview",
    "studio.ready": "Standalone HTML · RTL · reduced-motion ready",
    "studio.waiting": "No page generated yet",
    "studio.open": "Open in new tab",
    "studio.copy": "Copy HTML",
    "studio.download": "Download HTML",
    "studio.copied": "Standalone HTML copied",

    "collections.eyebrow": "Collections",
    "collections.title": "Saved assets",
    "collections.description":
      "Collections are stored locally in this browser session as a lightweight scratchpad for the assets you are assembling.",
    "collections.storageUnavailable":
      "Collections could not be saved in this browser session. Changes may be lost on reload.",
    "collections.newName": "New collection name",
    "collections.create": "Create",
    "collections.allSaved": "All saved",
    "collections.emptyTitle": "Nothing saved yet",
    "collections.emptyDescription":
      "Use the bookmark button on any card to add it to a collection.",
    "collections.browse": "Browse the library",
    "collections.remove": "Remove from collection",
    "collections.label.animation": "Animation",
    "collections.label.icon": "Icon",
    "collections.label.palette": "Palette",
    "collections.label.typePairing": "Type pairing",

    "filter.placeholder": "Filter by name, tag, framework…",
    "filter.type": "Type",
    "filter.category": "Category",
    "filter.framework": "Framework",
    "filter.style": "Style",
    "filter.sort": "Sort",
    "filter.all": "All",
    "filter.results": "{count} results",
    "sort.az": "A–Z",
    "sort.za": "Z–A",
    "browser.showing": "Showing {visible} of {total} matches",
    "browser.loadMore": "Load {count} more",
    "empty.title": "No matches",
    "empty.description": "Try loosening a filter or searching a different term.",

    "asset.open": "Open {name}",
    "asset.type.component": "component",
    "asset.type.section": "section",
    "asset.type.effect": "effect",
    "asset.animated": "Animated",
    "asset.concept": "Concept",
    "asset.verified": "Verified",
    "asset.curated": "Curated",
    "asset.promptOnly": "Prompt available",
    "asset.codeAvailable": "Code available",
    "asset.copyPrompt": "Copy prompt",
    "asset.promptCopied": "Prompt copied to clipboard",
    "asset.copyFailed": "Copy failed — open the asset and copy manually",
    "asset.copyUnavailable": "Clipboard is unavailable in this browser",
    "asset.codeLoading": "Loading the verified implementation…",
    "asset.codeLoadFailed": "The verified implementation could not be loaded.",
    "asset.details": "Details",
    "asset.category": "Category",
    "asset.style": "Style",
    "asset.frameworks": "Verified frameworks",
    "asset.promptTargets": "Prompt targets",
    "asset.implementation": "Implementation",
    "asset.customize": "Customize",
    "asset.fixedComposition":
      "This asset ships as a fixed composition. Edit it directly in copied code when verified code is available, or start from the implementation prompt.",
    "asset.related": "Related",
    "asset.pairsWell": "Pairs well with",
    "asset.noVerifiedFrameworks": "No verified framework implementation yet",
    "asset.origin": "Origin",
    "asset.originOriginal": "FABRIK original",
    "asset.originAdapted": "Adapted from open source",
    "asset.license": "License",
    "asset.provenance": "Functional family",

    "save.save": "Save",
    "save.saved": "Saved",
    "save.toCollection": "Save to collection",
    "save.newCollection": "New collection",
    "save.createCollection": "Create collection",

    "search.title": "Search the library",
    "search.placeholder": "Search components, animations, icons, palettes…",
    "search.noMatches": "No matches for “{query}”.",
    "search.group.Components": "Components",
    "search.group.Animations": "Animations",
    "search.group.Icons": "Icons",
    "search.group.Colors": "Colors",

    "footer.indexed": "{count} component & section records indexed",
    "footer.breakdown": "{verified} verified · {concepts} concepts",
    "error.notFound": "Page not found",
    "error.notFoundDescription": "The page you're looking for doesn't exist or has been moved.",
    "error.goHome": "Go home",
    "error.title": "This page didn't load",
    "error.description":
      "Something went wrong on our end. You can try refreshing or head back home.",
    "error.retry": "Try again",
  },
  ar: {
    "nav.explore": "استكشاف",
    "nav.studio": "الاستوديو",
    "nav.components": "المكوّنات",
    "nav.sections": "الأقسام",
    "nav.animations": "الحركات",
    "nav.icons": "الأيقونات",
    "nav.colors": "الألوان",
    "nav.typography": "الخطوط",
    "nav.effects": "المؤثرات",
    "nav.templates": "القوالب",
    "nav.collections": "المجموعات",
    "nav.colorLab": "مختبر الألوان",
    "header.search": "ابحث في المكتبة…",
    "header.toggleTheme": "تبديل المظهر",
    "header.profile": "الملف الشخصي",
    "header.openMenu": "فتح القائمة",
    "header.closeMenu": "إغلاق القائمة",
    "header.language": "EN",
    "header.languageLabel": "Switch to English",

    "home.catalogCount": "{count} سجل مكوّن وقسم",
    "home.verifiedCount": "{count} تصميم متحقق منه",
    "home.conceptCount": "{count} فكرة",
    "home.titleLine1": "المكتبة البصرية من أجل",
    "home.titleLine2": "بناء واجهات احترافية",
    "home.description":
      "تصفح معاينات حقيقية تعمل فعليًا، وأمثلة منسقة، وسجلات أفكار موضحة بصدق. انسخ الكود المتحقق منه عندما يكون متاحًا، أو استخدم برومبت التنفيذ عندما لا يكون الكود قد تم التحقق منه بعد.",
    "home.search": "ابحث عن مكوّنات أو حركات أو أيقونات أو لوحات ألوان…",
    "home.browse": "تصفح",
    "home.categories": "التصنيفات",
    "home.exploreEverything": "استكشف الكل",
    "home.curatedEyebrow": "متحقق منها",
    "home.curatedTitle": "تنفيذات متحقق منها",
    "home.allComponents": "كل المكوّنات",

    "components.eyebrow": "المكوّنات",
    "components.title": "مكوّنات واجهة المستخدم",
    "components.description":
      "عناصر واجهة مستقلة يمكنك إضافتها إلى أي تخطيط. يتم تمييز سجلات الأفكار بوضوح، بينما تحتفظ العناصر المنسقة والعناصر المرتبطة بالإنتاج بحالة التنفيذ الفعلية الخاصة بها.",
    "sections.eyebrow": "الأقسام",
    "sections.title": "أقسام الصفحات",
    "sections.description":
      "تكوينات أكبر لبناء هيكل الصفحات. يتم تمييز سجلات الأفكار بوضوح عن العناصر التي تحتوي على تنفيذ منسق أو مرتبط بالإنتاج.",
    "explore.eyebrow": "استكشاف",
    "explore.title": "كل ما في الكتالوج المحلي",
    "explore.description":
      "تصفح سجلات المكوّنات والأقسام والمؤثرات المحلية في مكان واحد. تُحسب الأعداد مباشرة من البيانات المحمّلة، ويتم تمييز سجلات الأفكار عن العناصر المنسقة بوضوح.",
    "effects.eyebrow": "المؤثرات",
    "effects.title": "المؤثرات البصرية",
    "effects.description":
      "معالجات السطح والحركة الموجودة حاليًا في الكتالوج المحلي. يتم عرض سجلات الأفكار بصفتها أفكارًا بدل تقديمها على أنها كود إنتاج متحقق منه.",

    "animations.eyebrow": "الحركات",
    "animations.title": "مكتبة الحركات",
    "animations.description":
      "كل بطاقة تشغّل بيانات الحركة الفعلية المخزنة في المكتبة. المدد ومنحنيات الحركة المعروضة مأخوذة من سجل العنصر نفسه.",
    "animations.category": "التصنيف",
    "animations.count": "{count} حركة",
    "animations.play": "تشغيل",
    "animations.replay": "إعادة",
    "animations.hoverMe": "مرّر المؤشر",
    "animations.clickMe": "انقر هنا",
    "animations.duration": "المدة",
    "animations.easing": "منحنى الحركة",

    "icons.eyebrow": "الأيقونات",
    "icons.title": "أيقونات متحركة",
    "icons.description":
      "مرّر المؤشر على أيقونة لمشاهدة الحركة المخزنة لها. انقر لنسخ اسم JSX المستخدم في سجل الأيقونة الحالي.",
    "icons.set": "المجموعة",
    "icons.noMatches": "لا توجد أيقونات مطابقة",
    "icons.noMatchesDescription": "جرّب اسمًا مختلفًا أو غيّر المجموعة.",
    "icons.copySuccess": "تم نسخ أيقونة {name}",
    "icons.copyFailed": "تعذر النسخ — انسخ الاسم يدويًا",

    "typography.eyebrow": "الخطوط",
    "typography.title": "التوليفات والمقاييس",
    "typography.description":
      "اختر توليفة خط مخزنة لتتحدث العينة وجدول الأحجام والتوكنز المولدة من بياناتها مباشرة.",
    "typography.specimen": "عينة — {name}",
    "typography.typeScale": "مقياس الخط",

    "templates.eyebrow": "القوالب",
    "templates.title": "القوالب وأنظمة التصميم",
    "templates.description":
      "تكوينات صفحات محلية مجمعة من سجلات FABRIK الموجودة. كل جزء مدرج يرتبط مباشرة بالسجل المستخدم فعليًا.",
    "templates.screens": "{count} شاشات",

    "studio.eyebrow": "استوديو التكوين",
    "studio.title": "ابنِ نموذج ويب عربيًا متكاملًا",
    "studio.description":
      "اختر قالبًا وتوليفة خط عربي وحركة من المكتبة، ثم أضف نصوصك ولّد صفحة مستقلة داخل مساحة الويب الفارغة.",
    "studio.configuration": "مكوّنات النموذج",
    "studio.configurationHint": "أربعة اختيارات تتحول إلى صفحة HTML جاهزة للتنزيل.",
    "studio.template": "قالب الصفحة",
    "studio.font": "توليفة الخط العربي",
    "studio.animation": "نمط الحركة",
    "studio.content": "نصوصك",
    "studio.projectName": "اسم المشروع",
    "studio.headline": "العنوان الرئيسي",
    "studio.body": "النص التعريفي",
    "studio.cta": "نص زر الإجراء",
    "studio.generate": "توليد النموذج مباشرة",
    "studio.regenerate": "تطبيق التغييرات وإعادة التوليد",
    "studio.preview": "صفحة الويب العربية المولّدة",
    "studio.emptyTitle": "مساحة الويب فارغة الآن",
    "studio.emptyDescription":
      "اختر العناصر واكتب نصوصك ثم اضغط «توليد النموذج مباشرة» لتظهر الصفحة الكاملة هنا دون مغادرة FABRIK.",
    "studio.desktop": "معاينة سطح المكتب",
    "studio.mobile": "معاينة الهاتف",
    "studio.ready": "HTML مستقل · RTL · يحترم تقليل الحركة",
    "studio.waiting": "لم يتم توليد صفحة بعد",
    "studio.open": "فتح في نافذة جديدة",
    "studio.copy": "نسخ HTML",
    "studio.download": "تنزيل HTML",
    "studio.copied": "تم نسخ صفحة HTML المستقلة",

    "collections.eyebrow": "المجموعات",
    "collections.title": "العناصر المحفوظة",
    "collections.description":
      "يتم حفظ المجموعات محليًا في جلسة المتصفح الحالية كمساحة خفيفة لتجميع العناصر التي تعمل عليها.",
    "collections.storageUnavailable":
      "تعذر حفظ المجموعات في جلسة المتصفح. قد تفقد التغييرات عند إعادة تحميل الصفحة.",
    "collections.newName": "اسم مجموعة جديدة",
    "collections.create": "إنشاء",
    "collections.allSaved": "كل المحفوظات",
    "collections.emptyTitle": "لا توجد عناصر محفوظة بعد",
    "collections.emptyDescription": "استخدم زر الإشارة المرجعية على أي بطاقة لإضافتها إلى مجموعة.",
    "collections.browse": "تصفح المكتبة",
    "collections.remove": "إزالة من المجموعة",
    "collections.label.animation": "حركة",
    "collections.label.icon": "أيقونة",
    "collections.label.palette": "لوحة ألوان",
    "collections.label.typePairing": "توليفة خطوط",

    "filter.placeholder": "صفِّ حسب الاسم أو الوسم أو إطار العمل…",
    "filter.type": "النوع",
    "filter.category": "التصنيف",
    "filter.framework": "إطار العمل",
    "filter.style": "النمط",
    "filter.sort": "الترتيب",
    "filter.all": "الكل",
    "filter.results": "{count} نتيجة",
    "sort.az": "أ–ي",
    "sort.za": "ي–أ",
    "browser.showing": "عرض {visible} من أصل {total} نتيجة",
    "browser.loadMore": "عرض {count} إضافية",
    "empty.title": "لا توجد نتائج",
    "empty.description": "جرّب تقليل عوامل التصفية أو استخدام عبارة بحث أخرى.",

    "asset.open": "فتح {name}",
    "asset.type.component": "مكوّن",
    "asset.type.section": "قسم",
    "asset.type.effect": "مؤثر",
    "asset.animated": "متحرك",
    "asset.concept": "فكرة",
    "asset.verified": "متحقق منه",
    "asset.curated": "منسق",
    "asset.promptOnly": "برومبت متاح",
    "asset.codeAvailable": "كود متاح",
    "asset.copyPrompt": "نسخ البرومبت",
    "asset.promptCopied": "تم نسخ البرومبت",
    "asset.copyFailed": "فشل النسخ — افتح العنصر وانسخ يدويًا",
    "asset.copyUnavailable": "الحافظة غير متاحة في هذا المتصفح",
    "asset.codeLoading": "جارٍ تحميل التنفيذ المتحقق منه…",
    "asset.codeLoadFailed": "تعذر تحميل التنفيذ المتحقق منه.",
    "asset.details": "التفاصيل",
    "asset.category": "التصنيف",
    "asset.style": "النمط",
    "asset.frameworks": "أطر العمل المتحقق منها",
    "asset.promptTargets": "أهداف البرومبت",
    "asset.implementation": "التنفيذ",
    "asset.customize": "التخصيص",
    "asset.fixedComposition":
      "هذا العنصر عبارة عن تكوين ثابت. عدّله مباشرة داخل الكود المنسوخ عندما يتوفر كود متحقق منه، أو ابدأ من برومبت التنفيذ.",
    "asset.related": "عناصر مرتبطة",
    "asset.pairsWell": "يتكامل مع",
    "asset.noVerifiedFrameworks": "لا يوجد تنفيذ متحقق منه لإطار عمل حتى الآن",
    "asset.origin": "الأصل",
    "asset.originOriginal": "تنفيذ أصلي من FABRIK",
    "asset.originAdapted": "مقتبس من مصدر مفتوح",
    "asset.license": "الترخيص",
    "asset.provenance": "العائلة الوظيفية",

    "save.save": "حفظ",
    "save.saved": "محفوظ",
    "save.toCollection": "حفظ في مجموعة",
    "save.newCollection": "مجموعة جديدة",
    "save.createCollection": "إنشاء مجموعة",

    "search.title": "البحث في المكتبة",
    "search.placeholder": "ابحث عن مكوّنات أو حركات أو أيقونات أو لوحات ألوان…",
    "search.noMatches": "لا توجد نتائج لعبارة «{query}».",
    "search.group.Components": "المكوّنات",
    "search.group.Animations": "الحركات",
    "search.group.Icons": "الأيقونات",
    "search.group.Colors": "الألوان",

    "footer.indexed": "تمت فهرسة {count} سجل مكوّن وقسم",
    "footer.breakdown": "{verified} متحقق منها · {concepts} فكرة",
    "error.notFound": "الصفحة غير موجودة",
    "error.notFoundDescription": "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
    "error.goHome": "العودة للرئيسية",
    "error.title": "تعذّر تحميل الصفحة",
    "error.description": "حدث خطأ من جانبنا. يمكنك إعادة المحاولة أو العودة إلى الصفحة الرئيسية.",
    "error.retry": "إعادة المحاولة",
  },
} as const;

export type TranslationKey = keyof (typeof messages)["en"];
type Replacements = Record<string, string | number>;

interface LocaleContextValue {
  locale: Locale;
  direction: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (key: TranslationKey, replacements?: Replacements) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const STORAGE_KEY = "fabrik-locale";

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "ar" || stored === "en") setLocaleState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const t = useCallback(
    (key: TranslationKey, replacements: Replacements = {}) =>
      Object.entries(replacements).reduce<string>(
        (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
        messages[locale][key],
      ),
    [locale],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      direction: locale === "ar" ? "rtl" : "ltr",
      setLocale,
      toggleLocale: () => setLocale(locale === "ar" ? "en" : "ar"),
      t,
    }),
    [locale, setLocale, t],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}
