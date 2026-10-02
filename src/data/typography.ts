export interface FontPairing {
  id: string;
  slug: string;
  name: string;
  displayFont: string;
  bodyFont: string;
  displayStack: string;
  bodyStack: string;
  mood: string;
  tags: string[];
  sample: string;
  bodySample?: string;
  direction?: "ltr" | "rtl";
}

export interface TypeScaleStep {
  token: string;
  size: string;
  lineHeight: string;
  tracking: string;
  usage: string;
}

export const fontPairings: FontPairing[] = [
  {
    id: "typ-console",
    slug: "console",
    name: "Console",
    displayFont: "Space Grotesk",
    bodyFont: "Inter",
    displayStack: "'Space Grotesk', system-ui, sans-serif",
    bodyStack: "Inter, system-ui, sans-serif",
    mood: "Precise, technical, developer-tool default.",
    tags: ["saas", "dashboard"],
    sample: "Build the interface, not the boilerplate.",
  },
  {
    id: "typ-editorial",
    slug: "editorial",
    name: "Editorial",
    displayFont: "Georgia",
    bodyFont: "Inter",
    displayStack: "Georgia, 'Times New Roman', serif",
    bodyStack: "Inter, system-ui, sans-serif",
    mood: "Long-form authority with a neutral reading body.",
    tags: ["blog", "docs"],
    sample: "A quiet serif carries a long argument.",
  },
  {
    id: "typ-mono-brut",
    slug: "mono-brut",
    name: "Mono Brut",
    displayFont: "JetBrains Mono",
    bodyFont: "Inter",
    displayStack: "'JetBrains Mono', ui-monospace, monospace",
    bodyStack: "Inter, system-ui, sans-serif",
    mood: "Terminal-forward headings for infra and API products.",
    tags: ["devtool", "bold"],
    sample: "SHIP_IT --no-ceremony",
  },
  {
    id: "typ-system",
    slug: "system",
    name: "System Native",
    displayFont: "system-ui",
    bodyFont: "system-ui",
    displayStack: "system-ui, -apple-system, sans-serif",
    bodyStack: "system-ui, -apple-system, sans-serif",
    mood: "Zero font payload, native feel on every platform.",
    tags: ["minimal", "fast"],
    sample: "Nothing to download, nothing to shift.",
  },
  {
    id: "typ-arabic-editorial",
    slug: "arabic-editorial",
    name: "تحرير عربي",
    displayFont: "Amiri",
    bodyFont: "Noto Sans Arabic",
    displayStack: "Amiri, serif",
    bodyStack: "'Noto Sans Arabic', sans-serif",
    mood: "طابع تحريري رصين للعناوين والمقالات العربية الطويلة.",
    tags: ["عربي", "تحريري", "مقالات"],
    sample: "للكلمة العربية إيقاعها الخاص",
    bodySample: "توليفة تجمع بين حضور العنوان ووضوح النص، وتحافظ على راحة القراءة في المقالات والواجهات الغنية بالمحتوى.",
    direction: "rtl",
  },
  {
    id: "typ-arabic-product",
    slug: "arabic-product",
    name: "منتج عربي",
    displayFont: "IBM Plex Sans Arabic",
    bodyFont: "IBM Plex Sans Arabic",
    displayStack: "'IBM Plex Sans Arabic', sans-serif",
    bodyStack: "'IBM Plex Sans Arabic', sans-serif",
    mood: "هندسي ومتوازن للوحات التحكم والمنتجات الرقمية المهنية.",
    tags: ["عربي", "منتج", "لوحة تحكم"],
    sample: "كل قرار يبدأ من واجهة واضحة",
    bodySample: "حروف عملية بأوزان متوازنة تناسب البيانات، النماذج، القوائم، وتجارب الاستخدام اليومية.",
    direction: "rtl",
  },
  {
    id: "typ-arabic-modern",
    slug: "arabic-modern",
    name: "حداثة عربية",
    displayFont: "Cairo",
    bodyFont: "Tajawal",
    displayStack: "Cairo, sans-serif",
    bodyStack: "Tajawal, sans-serif",
    mood: "حضور معاصر وودود للمتاجر والخدمات والمنصات الجماهيرية.",
    tags: ["عربي", "حديث", "تجاري"],
    sample: "صمّم تجربة تبقى في الذاكرة",
    bodySample: "عنوان قوي بنسب هندسية مع نص مرن وخفيف يجعل الرسائل التسويقية والمحتوى اليومي أكثر وضوحًا.",
    direction: "rtl",
  },
  {
    id: "typ-arabic-kufi",
    slug: "arabic-kufi",
    name: "كوفي تقني",
    displayFont: "Noto Kufi Arabic",
    bodyFont: "Noto Sans Arabic",
    displayStack: "'Noto Kufi Arabic', sans-serif",
    bodyStack: "'Noto Sans Arabic', sans-serif",
    mood: "عناوين كوفية دقيقة تناسب الأدوات التقنية ومنتجات المطورين.",
    tags: ["عربي", "كوفي", "تقني"],
    sample: "أدوات دقيقة لمنتجات أسرع",
    bodySample: "نظام بصري واضح للواجهات التقنية، يجمع بين صرامة العنوان وسهولة قراءة التفاصيل والأرقام.",
    direction: "rtl",
  },
  {
    id: "typ-arabic-expressive",
    slug: "arabic-expressive",
    name: "عربي تعبيري",
    displayFont: "Changa",
    bodyFont: "Tajawal",
    displayStack: "Changa, sans-serif",
    bodyStack: "Tajawal, sans-serif",
    mood: "شخصية بصرية مرحة للحملات والفعاليات والتجارب الشبابية.",
    tags: ["عربي", "تعبيري", "فعاليات"],
    sample: "الفكرة الجريئة تستحق صوتًا جريئًا",
    bodySample: "تباين واضح بين عنوان نابض ونص هادئ، مناسب للواجهات التي تحتاج إلى طاقة دون التضحية بالقراءة.",
    direction: "rtl",
  },
  {
    id: "typ-arabic-news",
    slug: "arabic-news",
    name: "صحافة عربية",
    displayFont: "Noto Kufi Arabic",
    bodyFont: "Amiri",
    displayStack: "'Noto Kufi Arabic', sans-serif",
    bodyStack: "Amiri, serif",
    mood: "تباين صحفي بين عناوين ثابتة ونص عربي مريح للقراءة المطولة.",
    tags: ["عربي", "صحافة", "قراءة"],
    sample: "المشهد يتغير والتفاصيل تصنع الخبر",
    bodySample: "بنية مناسبة للصحافة الرقمية والتقارير، تمنح العنوان وضوحًا بصريًا وتمنح المتن إيقاعًا طبيعيًا.",
    direction: "rtl",
  },
];

export const typeScale: TypeScaleStep[] = [
  {
    token: "display",
    size: "44px",
    lineHeight: "1.05",
    tracking: "-0.03em",
    usage: "Hero headline",
  },
  { token: "h1", size: "34px", lineHeight: "1.1", tracking: "-0.02em", usage: "Page title" },
  { token: "h2", size: "24px", lineHeight: "1.2", tracking: "-0.015em", usage: "Section title" },
  { token: "h3", size: "18px", lineHeight: "1.3", tracking: "-0.01em", usage: "Card title" },
  { token: "body", size: "14px", lineHeight: "1.65", tracking: "0", usage: "Paragraph copy" },
  { token: "small", size: "12.5px", lineHeight: "1.5", tracking: "0", usage: "Metadata, captions" },
  { token: "mono", size: "11px", lineHeight: "1.4", tracking: "0.12em", usage: "Labels, eyebrows" },
];
