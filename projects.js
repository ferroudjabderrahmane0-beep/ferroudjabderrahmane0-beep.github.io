/**
 * ============================================================
 *  قائمة الأعمال والقوالب — PROJECTS & TEMPLATES
 * ============================================================
 *  كيف تضيف مشروعاً جديداً خلال 30 ثانية؟
 *  1) انسخ أحد العناصر { ... } بالأسفل والصقه في بداية القائمة.
 *  2) غيّر id و العنوان والوصف والسعر.
 *  3) عند رفع ديمو المشروع على مستودع GitHub Pages منفصل:
 *     ضع الرابط في حقل demoUrl وسيتحول زر البطاقة تلقائياً إلى "معاينة حية"!
 *  4) إذا أردت وضع صورة لقطة شاشة حقيقية للمشروع:
 *     ارفع الصورة مباشرة بجانب باقي الملفات واكتب اسمها في image: "./my-shot.png"
 *     (إذا تركت image فارغاً "" سيظهر تصميم معاينة تلقائي أنيق).
 *
 *  ملاحظة: العناصر الحالية هي نماذج عرض أولية (demoUrl فارغ) حتى
 *  نضيف مشاريعك الحقيقية معاً لاحقاً. يمكنك حذفها أو استبدالها في أي وقت.
 */

window.PROJECTS = [
  {
    id: "roast-cafe",
    type: "template", // "template" (قالب جاهز) أو "custom" (تنفيذ مخصّص)
    category: "restaurant", // restaurant | clinic | business | portfolio | landing
    mockupStyle: "amber-cafe", // amber-cafe | teal-clinic | indigo-saas | emerald-agency | rose-beauty | slate-portfolio
    image: "", // اختياري: "./roast-cafe.png"
    demoUrl: "", // ضع رابط المعاينة الحية هنا لاحقاً، مثلاً: "https://username.github.io/roast-cafe/"
    price: "$49",
    delivery: { ar: "24 ساعة", en: "24h" },
    title: {
      ar: "مقهى ومطعم — قَهوَة بلس",
      en: "Café & Menu — Qahwa Plus"
    },
    summary: {
      ar: "صفحة هبوط أنيقة للمقاهي والمطاعم مع منيو رقمي سريع التصنيف وزر حجز/طلب عبر واتساب.",
      en: "Warm landing page for cafés and restaurants featuring a filterable digital menu and WhatsApp ordering."
    },
    description: {
      ar: "قالب مثالي للمقاهي والمخابز والمطاعم المحلية. يعرض المنيو بأسلوب بصري جذاب ومرتب حسب الفئات، مع ساعات العمل والموقع على الخريطة وزر طلب فوري على واتساب.",
      en: "Ideal for specialty cafés, bakeries, and local restaurants. Showcases categories visually alongside opening hours, map directions, and instant WhatsApp order CTAs."
    },
    tags: ["HTML/CSS/JS", "Digital Menu", "WhatsApp"],
    features: {
      ar: [
        "منيو رقمي مصنّف وسهل التحديث من ملف واحد",
        "متوافق مع رمز QR للطاولات",
        "متجاوب 100% وسريع على بيانات الجوال",
        "جاهز للرفع المباشر على GitHub Pages"
      ],
      en: [
        "Categorized menu easy to edit in one file",
        "QR-table friendly mobile experience",
        "Ultra-fast on mobile connections",
        "Ready to deploy on GitHub Pages"
      ]
    }
  },
  {
    id: "care-clinic",
    type: "custom",
    category: "clinic",
    mockupStyle: "teal-clinic",
    image: "",
    demoUrl: "",
    price: "$129",
    delivery: { ar: "3 أيام", en: "3 days" },
    title: {
      ar: "عيادة طبية — رعاية كلينيك",
      en: "Medical Clinic — Riaya Care"
    },
    summary: {
      ar: "موقع موثوق للعيادات ومراكز التجميل والأسنان يعرض التخصصات والأطباء وحجز المواعيد بواتساب.",
      en: "Trust-focused clinic website showcasing specialties, doctors, testimonials, and WhatsApp booking."
    },
    description: {
      ar: "تصميم هادئ يعكس الاحترافية والثقة الطبية، مناسب لعيادات الأسنان والجلدية والتخصصات الخاصة، مع قسم للأسئلة الشائعة وموقع العيادة وزر حجز سريع.",
      en: "Clean, calming design built to instill patient trust. Suited for dental, dermatology, and private clinics with FAQ, location details, and direct booking."
    },
    tags: ["Bilingual", "RTL/LTR", "Booking CTA"],
    features: {
      ar: [
        "عرض منظم للتخصصات وملفات الأطباء",
        "زر حجز موعد سريع يرسل اسم الخدمة على واتساب",
        "تصميم مريح للعين باللغتين العربية والإنجليزية",
        "تهيئة أولية للظهور في بحث جوجل"
      ],
      en: [
        "Structured specialties & doctor profiles",
        "Booking button pre-fills chosen service on WhatsApp",
        "Clean bilingual RTL/LTR experience",
        "Foundational local SEO structure"
      ]
    }
  },
  {
    id: "nexus-agency",
    type: "custom",
    category: "business",
    mockupStyle: "emerald-agency",
    image: "",
    demoUrl: "",
    price: "$149",
    delivery: { ar: "4 أيام", en: "4 days" },
    title: {
      ar: "موقع شركة وخدمات — آفاق بيزنس",
      en: "Corporate Site — Afaq Business"
    },
    summary: {
      ar: "هوية رقمية متكاملة للشركات والمكاتب الاستشارية ومقدمي الخدمات مع عرض مشاريع وباقات واضحة.",
      en: "Modern corporate website for agencies, consultancies, and service firms with clear packages."
    },
    description: {
      ar: "موقع احترافي يقنع العملاء الجدد من أول نظرة: قسم خدمات واضح، مؤشرات ثقة، معرض أعمال، أسئلة شائعة، ودعوة مباشرة لطلب عرض سعر.",
      en: "Designed to convert visitors into qualified leads with crisp service breakdowns, trust highlights, case studies, FAQs, and quote CTAs."
    },
    tags: ["Dark/Light", "SEO Ready", "Corporate"],
    features: {
      ar: [
        "قسم خدمات وباقات مصمم لرفع المبيعات",
        "تبديل فوري بين الوضع الداكن والفاتح",
        "بنية سريعة وآمنة بدون خوادم معقدة",
        "سهل الربط بدومين الشركة الرسمي"
      ],
      en: [
        "Conversion-focused services & pricing",
        "Instant dark and light mode switch",
        "Fast, serverless static architecture",
        "Easy custom domain connection"
      ]
    }
  },
  {
    id: "launch-product",
    type: "template",
    category: "landing",
    mockupStyle: "indigo-saas",
    image: "",
    demoUrl: "",
    price: "$59",
    delivery: { ar: "24 ساعة", en: "24h" },
    title: {
      ar: "صفحة هبوط لمنتج رقمي أو تطبيق",
      en: "Digital Product Launch Page"
    },
    summary: {
      ar: "صفحة إطلاق عالية التحويل للتطبيقات والكورسات والمنتجات الرقمية مع تسعير ومقارنة مزايا.",
      en: "High-converting launch page for apps, courses, and digital products with pricing tiers."
    },
    description: {
      ar: "مثالية للمسوقين وصناع المحتوى وأصحاب الكورسات والمنتجات الرقمية. تركز الانتباه على القيمة الأساسية وتوجه الزائر مباشرة للشراء أو الاشتراك.",
      en: "Built for creators, educators, and indie makers. Keeps focus sharp on value propositions and guides visitors cleanly to checkout or WhatsApp."
    },
    tags: ["High Conversion", "Static", "Fast"],
    features: {
      ar: [
        "قسم تسعير ومقارنة خطط احترافي",
        "جاهز للربط بـ Gumroad أو واتساب",
        "تأثيرات حركة ناعمة بدون إبطاء الصفحة",
        "مناسب للحملات الإعلانية على الجوال"
      ],
      en: [
        "Polished pricing & feature comparison",
        "Ready for Gumroad or WhatsApp checkout",
        "Smooth lightweight scroll animations",
        "Optimized for mobile ad traffic"
      ]
    }
  },
  {
    id: "creator-folio",
    type: "template",
    category: "portfolio",
    mockupStyle: "slate-portfolio",
    image: "",
    demoUrl: "",
    price: "$39",
    delivery: { ar: "24 ساعة", en: "24h" },
    title: {
      ar: "بورتفوليو شخصي للمبدعين والمستقلين",
      en: "Personal Portfolio — Freelancer"
    },
    summary: {
      ar: "معرض أعمال بسيط وفخم للمصممين والمصورين والمبرمجين والمحررين لجذب عملاء جدد.",
      en: "Minimal, refined portfolio tailored for designers, photographers, developers, and editors."
    },
    description: {
      ar: "يبرز أعمالك بدون تشتيت مع نبذة مختصرة، خبرات، تصفية للمشاريع، وزر تواصل مباشر لتحويل زوار حساباتك إلى عملاء فعليين.",
      en: "Puts your work front and center with a concise bio, category filtering, and direct contact links to turn profile visitors into clients."
    },
    tags: ["Minimal", "Filterable", "GitHub Ready"],
    features: {
      ar: [
        "تصفية أعمال سلسة حسب التخصص",
        "إضافة المشاريع الجديدة خلال دقيقة واحدة",
        "دعم ممتاز لمشاركة الرابط على لينكدإن وX",
        "مناسب تماماً للاستضافة المجانية على GitHub"
      ],
      en: [
        "Smooth category filtering",
        "Add new projects in under a minute",
        "Clean social link preview metadata",
        "Built for free GitHub Pages hosting"
      ]
    }
  },
  {
    id: "glow-studio",
    type: "template",
    category: "restaurant",
    mockupStyle: "rose-beauty",
    image: "",
    demoUrl: "",
    price: "$59",
    delivery: { ar: "24–48 ساعة", en: "24–48h" },
    title: {
      ar: "صالون وتجميل — غلو ستوديو",
      en: "Beauty & Spa — Glow Studio"
    },
    summary: {
      ar: "موقع أنيق لصالونات التجميل والعطور والمتاجر المحلية مع قائمة خدمات وعروض وحجز واتساب.",
      en: "Chic showcase for salons, spas, and boutique brands with service menus and instant booking."
    },
    description: {
      ar: "تصميم بصري راقٍ يعرض الباقات والخدمات والعروض الموسمية وصور الأعمال بأناقة، مع أزرار حجز واستفسار سريعة عبر واتساب وإنستغرام.",
      en: "Editorial aesthetic showcasing treatments, packages, seasonal offers, and galleries with effortless WhatsApp and Instagram inquiry links."
    },
    tags: ["Boutique", "Services Menu", "Mobile First"],
    features: {
      ar: [
        "عرض أنيق للباقات والأسعار والعروض",
        "ربط مباشر بواتساب وإنستغرام",
        "تجربة تصفح مذهلة على الهواتف الذكية",
        "سهولة تغيير الصور والعروض بأي وقت"
      ],
      en: [
        "Elegant packages, pricing & offers list",
        "Direct WhatsApp & Instagram integration",
        "Crisp smartphone-first browsing",
        "Effortless updates for seasonal promos"
      ]
    }
  }
];
