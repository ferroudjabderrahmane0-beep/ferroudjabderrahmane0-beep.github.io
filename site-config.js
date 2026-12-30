/**
 * ============================================================
 *  إعدادات الموقع الرئيسية — SITE CONFIGURATION
 * ============================================================
 *  عدّل هذا الملف فقط لتغيير اسم مشروعك، رقم الواتساب،
 *  البريد الإلكتروني، الروابط، والأسعار بكل سهولة.
 */

window.SITE_CONFIG = {
  // اسم الاستوديو / مشروعك (يظهر في الشعار والعنوان والفوتر)
  brand: {
    ar: "عبد الرحمان ويب",
    en: "Abderrahmane Web",
    mark: "AW",
    tagline: {
      ar: "استوديو تصميم مواقع سريعة وحديثة",
      en: "Modern & Fast Static Web Studio"
    }
  },

  // رقم الواتساب بالصيغة الدولية بدون علامة + أو مسافات
  // مثال لمصر: "201012345678" | السعودية: "966501234567" | الإمارات: "971501234567"
  whatsappNumber: "213795723574",

  // بريدك الإلكتروني (اتركه فارغاً "" لإخفائه)
  email: "ferroudjabderrahmane0@gmail.com",

  // روابط التواصل الاجتماعي (اترك أي رابط فارغاً "" ليتم إخفاؤه تلقائياً)
  socials: {
    github: "https://github.com/ferroudjabderrahmane0-beep",
    instagram: "",
    x: "",
    telegram: ""
  },

  // اللغة الافتراضية: "ar" أو "en"
  defaultLang: "ar",

  // المظهر الافتراضي: "dark" أو "light"
  defaultTheme: "dark",

  // حالة التوفر لاستقبال مشاريع جديدة
  availableForWork: true,

  // إظهار شارة "قريباً / نموذج تصميم" للأعمال التي ليس لها رابط demoUrl حقيقي
  // عند إضافة رابط حقيقي في projects.js ستتحول تلقائياً لزر "معاينة حية"
  showConceptBadgeWhenNoUrl: true,

  // إحصائيات شريط الثقة تحت قسم البداية (Hero)
  highlights: [
    {
      value: "99+",
      label: { ar: "سرعة وأداء فائق", en: "Performance Score" }
    },
    {
      value: "100%",
      label: { ar: "متجاوب مع كل الشاشات", en: "Mobile Responsive" }
    },
    {
      value: "24–72h",
      label: { ar: "تسليم سريع ومرن", en: "Fast Turnaround" }
    },
    {
      value: "$0",
      label: { ar: "جاهز لاستضافة GitHub المجانية", en: "GitHub Pages Ready" }
    }
  ],

  // الباقات والخدمات (عدّل الأسعار والعملة كما يناسبك)
  packages: [
    {
      id: "template",
      featured: false,
      badge: { ar: "الأسرع", en: "Fastest" },
      name: { ar: "قالب جاهز مخصّص لك", en: "Ready-Made Template" },
      description: {
        ar: "مثالي للانطلاق السريع بأقل تكلفة: نختار قالباً جاهزاً ونعدّل النصوص والألوان والصور والتواصل لهويتك.",
        en: "Best for launching fast on a smart budget: pick a ready design and we tailor copy, colors, images, and contact links."
      },
      price: { ar: "$49", en: "$49" },
      priceNote: { ar: "دفعة واحدة — قابل للتعديل", en: "One-time — customizable" },
      delivery: { ar: "التسليم خلال 24 ساعة", en: "Delivery in 24 hours" },
      features: {
        ar: [
          "تصميم متجاوب 100% للجوال والكمبيوتر",
          "تخصيص الألوان والشعار والنصوص",
          "ربط مباشر بأزرار واتساب وحساباتك",
          "ملفات نظيفة جاهزة لـ GitHub Pages",
          "جولة تعديل واحدة مجانية"
        ],
        en: [
          "100% responsive for mobile & desktop",
          "Custom colors, logo & copywriting",
          "Direct WhatsApp & social links",
          "Clean GitHub Pages ready files",
          "One free revision round"
        ]
      }
    },
    {
      id: "custom",
      featured: true,
      badge: { ar: "الأكثر طلباً", en: "Most Popular" },
      name: { ar: "موقع مخصّص بالكامل", en: "Custom Website" },
      description: {
        ar: "تصميم مبني من الصفر ليناسب نشاطك التجاري بدقة، بدعم كامل للغتين العربية والإنجليزية وأداء ممتاز.",
        en: "Bespoke design crafted from scratch for your brand, with optional Arabic/English switching and top speed."
      },
      price: { ar: "$149", en: "$149" },
      priceNote: { ar: "دفعة واحدة — حسب حجم الموقع", en: "One-time — scope based" },
      delivery: { ar: "التسليم خلال 3–5 أيام", en: "Delivery in 3–5 days" },
      features: {
        ar: [
          "تصميم حصري يعكس هوية مشروعك",
          "دعم عربي وإنجليزي (RTL / LTR)",
          "تهيئة أولية لمحركات البحث (SEO)",
          "سرعة تحميل عالية وحركات ناعمة",
          "دليل رفع سريع على GitHub Pages أو Cloudflare",
          "3 جولات تعديل مجانية"
        ],
        en: [
          "Exclusive design tailored to your brand",
          "Bilingual Arabic & English (RTL / LTR)",
          "Foundational on-page SEO setup",
          "Fast load times & smooth animations",
          "Deploy guide for GitHub Pages / Cloudflare",
          "Three free revision rounds"
        ]
      }
    },
    {
      id: "business",
      featured: false,
      badge: { ar: "للشركات والعلامات", en: "Full Brand Pack" },
      name: { ar: "باقة الأعمال المتكاملة", en: "Complete Business Pack" },
      description: {
        ar: "حل متكامل يشمل موقعاً متعدد الأقسام أو الصفحات، تجهيز النشر الكامل، ربط الدومين، ودعم بعد الإطلاق.",
        en: "End-to-end solution with multi-page architecture, full deployment setup, custom domain assistance, and launch support."
      },
      price: { ar: "$279", en: "$279" },
      priceNote: { ar: "دفعة واحدة — عرض مخصص متاح", en: "One-time — custom quote available" },
      delivery: { ar: "التسليم خلال 5–7 أيام", en: "Delivery in 5–7 days" },
      features: {
        ar: [
          "موقع كامل متعدد الصفحات أو الأقسام",
          "عربي وإنجليزي + وضع داكن وفاتح",
          "رفع الموقع على الاستضافة وربط الدومين",
          "تحسين SEO ومشاركة روابط السوشيال (OG)",
          "تعديلات مفتوحة خلال مرحلة المراجعة",
          "دعم فني مجاني لمدة 14 يوماً بعد التسليم"
        ],
        en: [
          "Full multi-page or multi-section site",
          "Bilingual + dark & light themes",
          "Hosting deployment & domain setup help",
          "SEO & social sharing metadata (OpenGraph)",
          "Flexible revisions during review phase",
          "14 days free post-launch support"
        ]
      }
    }
  ],

  // خطوات العمل
  steps: [
    {
      number: "01",
      title: { ar: "اختر فكرتك أو قالباً", en: "Pick a Template or Idea" },
      text: {
        ar: "تصفح النماذج أو أرسل لنا وصف مشروعك على واتساب مع أي مواقع تعجبك.",
        en: "Browse showcase designs or message us on WhatsApp with your idea and references."
      }
    },
    {
      number: "02",
      title: { ar: "التصميم والتطوير السريع", en: "Fast Design & Build" },
      text: {
        ar: "نبني موقعك بكود نظيف وخفيف متوافق تماماً مع الجوال وGitHub Pages.",
        en: "We craft your site with clean, lightweight code optimized for mobile and GitHub Pages."
      }
    },
    {
      number: "03",
      title: { ar: "المراجعة والتعديل", en: "Review & Refine" },
      text: {
        ar: "تستعرض النسخة التجريبية مباشرة وتطلب أي تعديل على الألوان أو النصوص أو الترتيب.",
        en: "Preview the live version and request tweaks to copy, colors, or layout."
      }
    },
    {
      number: "04",
      title: { ar: "التسليم والرفع الفوري", en: "Deliver & Launch" },
      text: {
        ar: "تستلم كامل الملفات جاهزة للنشر، ونساعدك في رفعه ليصبح متاحاً للزوار فوراً.",
        en: "Receive all clean source files ready to deploy, with launch support so visitors can reach it right away."
      }
    }
  ],

  // مزايا المواقع الثابتة (لإقناع العميل)
  advantages: [
    {
      icon: "bolt",
      title: { ar: "سرعة تحميل فورية", en: "Instant Load Speed" },
      text: {
        ar: "بدون قواعد بيانات ثقيلة؛ موقعك يفتح خلال أجزاء من الثانية ويحافظ على الزوار.",
        en: "No heavy database queries; pages open in a fraction of a second and keep visitors engaged."
      }
    },
    {
      icon: "shield",
      title: { ar: "أمان عالٍ ومستقر", en: "Rock-Solid Security" },
      text: {
        ar: "ملفات ثابتة تعني مساحة أقل بكثير للثغرات أو الأعطال المفاجئة مقارنة بالسكربتات المعقدة.",
        en: "Static architecture drastically cuts attack surface and prevents unexpected server crashes."
      }
    },
    {
      icon: "globe",
      title: { ar: "رفع سريع وتكلفة شبه صفرية", en: "Effortless Hosting" },
      text: {
        ar: "يعمل بسلاسة على GitHub Pages وCloudflare Pages وNetlify مع شهادة SSL مجانية.",
        en: "Runs seamlessly on GitHub Pages, Cloudflare Pages, and Netlify with free HTTPS."
      }
    },
    {
      icon: "code",
      title: { ar: "ملكية كاملة وسهولة تعديل", en: "Full Code Ownership" },
      text: {
        ar: "تستلم الملفات كاملة ومنظمة لتعديل الأسعار والصور والمشاريع في دقائق بدون اشتراكات مقيدة.",
        en: "You own all clean source files—update prices, photos, or projects anytime with zero lock-in."
      }
    }
  ],

  // الأسئلة الشائعة
  faqs: [
    {
      q: {
        ar: "هل أحتاج لدفع اشتراك استضافة شهري؟",
        en: "Do I need to pay for monthly hosting?"
      },
      a: {
        ar: "لا! جميع مواقعنا ثابتة (Static) وتعمل مباشرة على استضافات مجانية وسريعة مثل GitHub Pages أو Cloudflare Pages أو Netlify (يمكنك فقط شراء دومين خاص باسمك إذا رغبت).",
        en: "No! All our websites are static and deploy directly to fast free tiers like GitHub Pages, Cloudflare Pages, or Netlify. You only pay if you choose to buy a custom domain name."
      }
    },
    {
      q: {
        ar: "هل يمكنني تعديل النصوص والأسعار لاحقاً بنفسي؟",
        en: "Can I edit text, prices, and projects later myself?"
      },
      a: {
        ar: "نعم بالتأكيد. نبني ملفات منظمة ومشروحة (مثل ملف إعدادات واحد للنصوص والأسعار) بحيث يمكنك أو لأي مطور تعديلها خلال دقائق.",
        en: "Yes. We organize content cleanly (such as a single config file for text, prices, and items) so you or any developer can update it in minutes."
      }
    },
    {
      q: {
        ar: "ما الفرق بين القالب الجاهز والموقع المخصّص؟",
        en: "What is the difference between a ready template and a custom site?"
      },
      a: {
        ar: "القالب الجاهز يكون مصمماً مسبقاً فنعدل بياناتك وألوانك فقط ويُسلَّم خلال 24 ساعة بسعر اقتصادي. أما الموقع المخصّص فيُبنى بالكامل حسب فكرة وهوية مشروعك وتفاصيله.",
        en: "A ready template uses an existing layout customized with your branding for 24h delivery at a lower price. A custom website is designed from scratch around your exact brand and goals."
      }
    },
    {
      q: {
        ar: "هل الموقع يعمل بشكل ممتاز على الهاتف؟",
        en: "Will my website look great on mobile phones?"
      },
      a: {
        ar: "بالتأكيد. نصمم كل موقع بمنهجية Mobile-First ليعمل بسلاسة ووضوح على الجوال، التابلت، والشاشات الكبيرة بالاتجاهين العربي (RTL) والإنجليزي (LTR).",
        en: "Absolutely. Every website is built mobile-first so it looks crisp and works smoothly across phones, tablets, and desktops in both RTL and LTR."
      }
    },
    {
      q: {
        ar: "كيف يتم الطلب والدفع؟",
        en: "How do ordering and payment work?"
      },
      a: {
        ar: "تضغط على زر واتساب في الموقع لتُرسَل رسالة جاهزة بالتفاصيل. نتفق على النطاق والسعر ومدة التسليم، ثم نبدأ العمل مباشرة بعد تأكيد الاتفاق.",
        en: "Click any WhatsApp button to send a pre-filled order message. We confirm scope, pricing, and delivery timeline, then start right away once agreed."
      }
    },
    {
      q: {
        ar: "هل يمكن ربط موقعي بمتجر أو نموذج طلب بدون سيرفر؟",
        en: "Can customers send orders or messages without a backend server?"
      },
      a: {
        ar: "نعم! يمكن ربط الأزرار مباشرة بواتساب برسالة جاهزة، أو نماذج بريد إلكتروني مجانية مثل Formspree، أو روابط دفع خارجية مثل Gumroad وPayPal.",
        en: "Yes! We connect directly to pre-filled WhatsApp orders, serverless forms like Formspree, or external payment links such as Gumroad and PayPal."
      }
    }
  ]
};
