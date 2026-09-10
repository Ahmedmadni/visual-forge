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
    "components.eyebrow": "Components",
    "components.title": "UI Components",
    "components.description":
      "Individual interface parts you can drop into an existing layout. Every card is a real, interactive render — hover it before you open the workspace.",
    "filter.placeholder": "Filter by name, tag, framework…",
    "filter.type": "Type",
    "filter.category": "Category",
    "filter.framework": "Framework",
    "filter.style": "Style",
    "filter.sort": "Sort",
    "filter.all": "All",
    "filter.results": "{count} results",
    "sort.trending": "Trending",
    "sort.newest": "Newest",
    "sort.popular": "Most saved",
    "sort.az": "A–Z",
    "browser.showing": "Showing {visible} of {total} matches",
    "browser.loadMore": "Load {count} more",
    "empty.title": "No matches",
    "empty.description": "Try loosening a filter or searching a different term.",
    "asset.open": "Open {name}",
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
    "footer.indexed": "{count} assets indexed",
    "error.notFound": "Page not found",
    "error.notFoundDescription": "The page you're looking for doesn't exist or has been moved.",
    "error.goHome": "Go home",
    "error.title": "This page didn't load",
    "error.description": "Something went wrong on our end. You can try refreshing or head back home.",
    "error.retry": "Try again",
  },
  ar: {
    "nav.explore": "استكشاف",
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
    "components.eyebrow": "المكوّنات",
    "components.title": "مكوّنات واجهة المستخدم",
    "components.description":
      "عناصر واجهة مستقلة يمكنك إضافتها مباشرة إلى أي تخطيط. كل بطاقة تعرض نموذجًا حقيقيًا وتفاعليًا يمكنك تجربته قبل فتح مساحة العمل.",
    "filter.placeholder": "صفِّ حسب الاسم أو الوسم أو إطار العمل…",
    "filter.type": "النوع",
    "filter.category": "التصنيف",
    "filter.framework": "إطار العمل",
    "filter.style": "النمط",
    "filter.sort": "الترتيب",
    "filter.all": "الكل",
    "filter.results": "{count} نتيجة",
    "sort.trending": "الرائجة",
    "sort.newest": "الأحدث",
    "sort.popular": "الأكثر حفظًا",
    "sort.az": "أ–ي",
    "browser.showing": "عرض {visible} من أصل {total} نتيجة",
    "browser.loadMore": "عرض {count} إضافية",
    "empty.title": "لا توجد نتائج",
    "empty.description": "جرّب تقليل عوامل التصفية أو استخدام عبارة بحث أخرى.",
    "asset.open": "فتح {name}",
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
    "footer.indexed": "تمت فهرسة {count} أصل",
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
      Object.entries(replacements).reduce(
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