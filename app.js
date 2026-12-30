/**
 * ============================================================
 *  RASM Web — Interactive Logic (Vanilla JS, Zero Dependencies)
 * ============================================================
 */
(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];

  const STORAGE_LANG = "rw_lang";
  const STORAGE_THEME = "rw_theme";

  const UI = {
    ar: {
      pageTitleSuffix: "استوديو تصميم المواقع",
      navWork: "الأعمال",
      navServices: "الباقات والأسعار",
      navProcess: "كيف نعمل",
      navFaq: "الأسئلة",
      navCta: "اطلب موقعك",
      statusAvailable: "متاح لاستقبال مشاريع جديدة",
      statusBusy: "قائمة الانتظار مفتوحة للحجز",
      heroTitle: 'نصمم لك <span class="text-gradient">مواقع احترافية سريعة</span> تحوّل الزوار إلى عملاء',
      heroSubtitle:
        "قوالب جاهزة للانطلاق الفوري أو مواقع مخصّصة بالكامل لهويتك — خفيفة، متجاوبة، ومبنية لتعمل بسلاسة على GitHub Pages وأفضل الاستضافات العالمية.",
      heroPrimary: "تصفح الأعمال والقوالب",
      heroSecondary: "اطلب موقعك عبر واتساب",
      heroNote: "استلام الملفات كاملة • دعم عربي وإنجليزي • بدون اشتراكات استضافة إجبارية",
      floatSpeedTitle: "أداء فائق",
      floatDeployTitle: "جاهز للنشر السريع",
      workEyebrow: "معرض الأعمال والقوالب",
      workTitle: "نماذج جاهزة للتخصيص أو الإلهام",
      workDesc: "اختر قالباً جاهزاً لتسليم أسرع خلال 24 ساعة، أو أخبرنا بفكرتك لنبني لك موقعاً مخصّصاً بالكامل.",
      filterAll: "الكل",
      filterTemplate: "قوالب جاهزة",
      filterCustom: "تنفيذ مخصّص",
      filterRestaurant: "مطاعم وتجميل",
      filterClinic: "عيادات",
      filterBusiness: "شركات",
      filterLanding: "صفحات هبوط",
      filterPortfolio: "بورتفوليو",
      typeTemplate: "قالب جاهز",
      typeCustom: "تنفيذ مخصّص",
      conceptBadge: "نموذج للعرض",
      detailsBtn: "التفاصيل",
      liveDemo: "معاينة حية",
      orderNow: "اطلب الآن",
      customSlotTitle: "لديك فكرة موقع أخرى؟",
      customSlotDesc: "نبني لك أي تصميم خاص يناسب مشروعك — أرسل فكرتك على واتساب وسنجهز لك الخطة والسعر.",
      customSlotCta: "ناقش فكرتك الآن",
      emptyWorkTitle: "قريباً... أعمالنا الحقيقية هنا",
      emptyWorkDesc: "نُجهّز حالياً مجموعة من القوالب والمواقع الاحترافية لعرضها قريباً. ويمكنك من الآن طلب موقعك المخصّص مباشرة عبر واتساب!",
      emptyWorkCta: "اطلب موقعك الآن",
      servicesEyebrow: "الباقات والأسعار",
      servicesTitle: "خيارات واضحة تناسب كل ميزانية",
      servicesDesc: "دفعة واحدة بدون رسوم شهرية إجبارية. يمكنك طلب أي باقة مباشرة عبر واتساب وتخصيص التفاصيل حسب مشروعك.",
      orderPackage: "اطلب هذه الباقة",
      pricingFootnote: "هل تحتاج ميزة خاصة أو موقعاً بميزانية محددة؟ راسلنا على واتساب وسنرسل لك عرض سعر مخصّص خلال دقائق.",
      processEyebrow: "طريقة العمل",
      processTitle: "من الفكرة إلى رابط حي في 4 خطوات",
      processDesc: "إجراءات بسيطة وواضحة تضمن لك موقعاً أنيقاً وسريعاً بدون أي تعقيدات تقنية.",
      advTitle: "لماذا يفضّل عملاؤنا المواقع الثابتة؟",
      advDesc: "نفس الجودة العالمية التي تعتمدها أفضل الشركات لمواقعها التعريفية وصفحات الهبوط.",
      faqEyebrow: "أسئلة شائعة",
      faqTitle: "إجابات سريعة قبل أن تبدأ",
      ctaEyebrow: "ابدأ مشروعك اليوم",
      ctaTitle: "جاهز لإطلاق موقع احترافي يعكس قيمة عملك؟",
      ctaDesc: "أرسل لنا رسالة قصيرة على واتساب بنوع مشروعك (أو القالب الذي أعجبك) وسنرد عليك بالخطة والتكلفة والمدة فوراً.",
      ctaPrimary: "تحدث معنا على واتساب",
      footerDesc: "نصمم مواقع ثابتة سريعة وحديثة للشركات والمبدعين — سهلة الإدارة وجاهزة للنشر على GitHub Pages.",
      footerLinksTitle: "روابط سريعة",
      footerContactTitle: "التواصل",
      footerWhatsapp: "تواصل عبر واتساب",
      fabLabel: "اطلب عبر واتساب",
      modalFeaturesTitle: "أبرز المميزات",
      modalPriceLabel: "السعر التقديري",
      copyOrderMsg: "نسخ رسالة الطلب",
      orderThisDesign: "اطلب هذا التصميم",
      langToggleBtn: "EN",
      footerLangBtn: "English",
      copiedEmail: "تم نسخ البريد الإلكتروني!",
      copiedOrder: "تم نسخ رسالة الطلب بنجاح!",
      deliveryPrefix: "التسليم:",
      waGeneral: (brand) =>
        `مرحباً، أريد الاستفسار عن تصميم موقع عبر ${brand}. لدي فكرة مشروع وأود معرفة التفاصيل والسعر.`,
      waProject: (brand, title, price, typeLabel) =>
        `مرحباً ${brand}، أعجبني تصميم "${title}" (${typeLabel} - ${price}). أريد طلبه أو معرفة تفاصيل التخصيص والمدة.`,
      waPackage: (brand, pkgName, price) =>
        `مرحباً ${brand}، أريد طلب باقة "${pkgName}" (${price}). أخبرني بالخطوات التالية من فضلك.`,
      copyright: (year, brand) => `© ${year} ${brand}. جميع الحقوق محفوظة.`
    },
    en: {
      pageTitleSuffix: "Web Design Studio",
      navWork: "Work",
      navServices: "Pricing",
      navProcess: "Process",
      navFaq: "FAQ",
      navCta: "Order Site",
      statusAvailable: "Available for new projects",
      statusBusy: "Waitlist open for bookings",
      heroTitle: 'We craft <span class="text-gradient">fast, modern websites</span> that turn visitors into clients',
      heroSubtitle:
        "Ready-to-launch templates or fully custom sites tailored to your brand — lightweight, responsive, and built to deploy effortlessly on GitHub Pages and top static hosts.",
      heroPrimary: "Browse Work & Templates",
      heroSecondary: "Order on WhatsApp",
      heroNote: "Full source ownership • Arabic & English • No forced monthly hosting",
      floatSpeedTitle: "Blazing Fast",
      floatDeployTitle: "Deploy in Minutes",
      workEyebrow: "Showcase & Templates",
      workTitle: "Ready designs to customize or inspire",
      workDesc: "Choose a ready-made template for 24h delivery, or share your idea and we will build a custom website from scratch.",
      filterAll: "All",
      filterTemplate: "Templates",
      filterCustom: "Custom",
      filterRestaurant: "Café & Beauty",
      filterClinic: "Clinics",
      filterBusiness: "Business",
      filterLanding: "Landing Pages",
      filterPortfolio: "Portfolios",
      typeTemplate: "Template",
      typeCustom: "Custom Build",
      conceptBadge: "Concept Preview",
      detailsBtn: "Details",
      liveDemo: "Live Demo",
      orderNow: "Order Now",
      customSlotTitle: "Have a different website in mind?",
      customSlotDesc: "We design custom sites for any niche — send your idea on WhatsApp for a quick plan and quote.",
      customSlotCta: "Discuss Your Idea",
      emptyWorkTitle: "Real projects coming soon",
      emptyWorkDesc: "We are currently preparing fresh templates and websites to showcase here. You can still order your custom website directly on WhatsApp today!",
      emptyWorkCta: "Order Your Website",
      servicesEyebrow: "Packages & Pricing",
      servicesTitle: "Clear options for every budget",
      servicesDesc: "One-time pricing with zero forced monthly fees. Order any package directly on WhatsApp and customize the scope.",
      orderPackage: "Order This Package",
      pricingFootnote: "Need a custom feature or tailored quote? Message us on WhatsApp and we will reply within minutes.",
      processEyebrow: "How It Works",
      processTitle: "From idea to live link in 4 steps",
      processDesc: "A straightforward process that gives you a sharp, fast website without technical headaches.",
      advTitle: "Why clients love static websites",
      advDesc: "The same modern architecture top brands trust for landing pages, portfolios, and business sites.",
      faqEyebrow: "FAQ",
      faqTitle: "Quick answers before you start",
      ctaEyebrow: "Start Today",
      ctaTitle: "Ready to launch a website that actually sells?",
      ctaDesc: "Send us a quick WhatsApp message with your project type (or favorite template) and we will share the plan, price, and timeline.",
      ctaPrimary: "Chat on WhatsApp",
      footerDesc: "Fast, modern static websites for businesses and creators — easy to update and ready for GitHub Pages.",
      footerLinksTitle: "Quick Links",
      footerContactTitle: "Contact",
      footerWhatsapp: "Chat on WhatsApp",
      fabLabel: "Order on WhatsApp",
      modalFeaturesTitle: "Key Features",
      modalPriceLabel: "Estimated Price",
      copyOrderMsg: "Copy Order Message",
      orderThisDesign: "Order This Design",
      langToggleBtn: "عربي",
      footerLangBtn: "العربية",
      copiedEmail: "Email copied!",
      copiedOrder: "Order message copied!",
      deliveryPrefix: "Delivery:",
      waGeneral: (brand) =>
        `Hi! I'd like to inquire about a website from ${brand}. I have a project in mind and want to know pricing and timeline.`,
      waProject: (brand, title, price, typeLabel) =>
        `Hi ${brand}, I'm interested in "${title}" (${typeLabel} - ${price}). I'd like to order it or discuss customization details.`,
      waPackage: (brand, pkgName, price) =>
        `Hi ${brand}, I'd like to order the "${pkgName}" package (${price}). Please share the next steps.`,
      copyright: (year, brand) => `© ${year} ${brand}. All rights reserved.`
    }
  };

  const ICONS = {
    check:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    clock:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    plus:
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
    bolt:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    shield:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
    globe:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
    code:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    github:
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>',
    x:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M18.244 2H21.5l-7.11 8.13L22.75 22h-6.55l-5.13-6.71L5.2 22H1.94l7.6-8.69L1.5 2h6.72l4.64 6.13L18.24 2zm-1.15 18h1.8L7.2 3.9H5.26L17.09 20z"/></svg>',
    telegram:
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>'
  };

  let state = {
    lang: getInitialLang(),
    theme: getInitialTheme(),
    filter: "all",
    activeProject: null,
    lastOrderMsg: ""
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG);
      if (saved === "ar" || saved === "en") return saved;
    } catch (_) {}
    return config.defaultLang === "en" ? "en" : "ar";
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    return config.defaultTheme === "light" ? "light" : "dark";
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(val) {
    if (val && typeof val === "object") return val[state.lang] ?? val.ar ?? val.en ?? "";
    return val ?? "";
  }

  function getBrandName() {
    return t(config.brand) || "RASM Web";
  }

  function buildWhatsappUrl(message) {
    const cleanPhone = String(config.whatsappNumber || "").replace(/[^\d]/g, "");
    const encoded = encodeURIComponent(message);
    return cleanPhone ? `https://wa.me/${cleanPhone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch (_) {
      showToast(text);
    }
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#080b10" : "#f6f8fb");
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch (_) {}
  }

  function renderPreviewMedia(project) {
    if (project.image) {
      return `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(t(project.title))}" loading="lazy" />`;
    }
    const style = escapeHtml(project.mockupStyle || "emerald-agency");
    return `
      <div class="mockup-scene ${style}" aria-hidden="true">
        <div class="mockup-window">
          <div class="mw-top">
            <span class="mw-dots"><i></i><i></i><i></i></span>
            <span class="mw-pill"></span>
          </div>
          <div class="mw-content">
            <div class="mw-text">
              <span class="mw-bar"></span>
              <span class="mw-bar med"></span>
              <span class="mw-bar short"></span>
              <span class="mw-cta"></span>
            </div>
            <div class="mw-card"></div>
          </div>
        </div>
      </div>
    `;
  }

  function renderStaticCopy() {
    const dict = UI[state.lang];
    const brandName = getBrandName();
    const tagline = t(config.brand?.tagline);
    const mark = config.brand?.mark || "RW";

    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.title = `${brandName} | ${dict.pageTitleSuffix}`;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key in dict) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key in dict) el.innerHTML = dict[key];
    });

    ["brandMark", "footerBrandMark"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = mark;
    });
    ["brandName", "footerBrandName"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = brandName;
    });
    ["brandTagline", "footerTagline"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = tagline;
    });

    const langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.textContent = dict.langToggleBtn;
    const footerLang = document.getElementById("footerLangToggle");
    if (footerLang) footerLang.textContent = dict.footerLangBtn;

    const statusPill = document.getElementById("statusPill");
    if (statusPill) {
      const span = statusPill.querySelector("span:last-child");
      if (span) span.textContent = config.availableForWork ? dict.statusAvailable : dict.statusBusy;
    }

    const generalWa = buildWhatsappUrl(dict.waGeneral(brandName));
    ["navWhatsapp", "mobileWhatsapp", "heroWhatsapp", "finalWhatsapp", "fabWhatsapp"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = generalWa;
    });

    const copyEmailBtn = document.getElementById("copyEmailBtn");
    const copyEmailText = document.getElementById("copyEmailText");
    if (copyEmailBtn && copyEmailText) {
      if (config.email) {
        copyEmailBtn.hidden = false;
        copyEmailText.textContent = config.email;
      } else {
        copyEmailBtn.hidden = true;
      }
    }

    const year = new Date().getFullYear();
    const copyrightEl = document.getElementById("copyrightText");
    if (copyrightEl) copyrightEl.textContent = dict.copyright(year, brandName);
  }

  function renderHighlights() {
    const el = document.getElementById("highlightsBar");
    if (!el || !Array.isArray(config.highlights)) return;
    el.innerHTML = config.highlights
      .map(
        (h) => `
        <div class="highlight-item">
          <strong>${escapeHtml(h.value)}</strong>
          <span>${escapeHtml(t(h.label))}</span>
        </div>`
      )
      .join("");
  }

  function getFilters() {
    const dict = UI[state.lang];
    return [
      { id: "all", label: dict.filterAll },
      { id: "template", label: dict.filterTemplate },
      { id: "custom", label: dict.filterCustom },
      { id: "restaurant", label: dict.filterRestaurant },
      { id: "clinic", label: dict.filterClinic },
      { id: "business", label: dict.filterBusiness },
      { id: "landing", label: dict.filterLanding },
      { id: "portfolio", label: dict.filterPortfolio }
    ];
  }

  function renderFilters() {
    const bar = document.getElementById("filterBar");
    if (!bar) return;
    if (projects.length === 0) {
      bar.hidden = true;
      bar.innerHTML = "";
      return;
    }
    bar.hidden = false;
    bar.innerHTML = getFilters()
      .map(
        (f) => `
        <button type="button" role="tab" aria-selected="${state.filter === f.id}" class="filter-btn ${state.filter === f.id ? "active" : ""}" data-filter="${f.id}">
          ${escapeHtml(f.label)}
        </button>`
      )
      .join("");

    bar.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.getAttribute("data-filter");
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;
    const dict = UI[state.lang];
    const brandName = getBrandName();

    if (projects.length === 0) {
      const emptyWa = buildWhatsappUrl(dict.waGeneral(brandName));
      grid.classList.add("is-empty");
      grid.innerHTML = `
        <article class="empty-work-card">
          <div class="custom-slot-icon">${ICONS.plus}</div>
          <h3>${escapeHtml(dict.emptyWorkTitle)}</h3>
          <p>${escapeHtml(dict.emptyWorkDesc)}</p>
          <a href="${emptyWa}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">${escapeHtml(dict.emptyWorkCta)}</a>
        </article>
      `;
      return;
    }

    grid.classList.remove("is-empty");

    const filtered = projects.filter((p) => {
      if (state.filter === "all") return true;
      if (state.filter === "template" || state.filter === "custom") return p.type === state.filter;
      return p.category === state.filter;
    });

    const cardsHtml = filtered
      .map((p) => {
        const title = t(p.title);
        const typeLabel = p.type === "template" ? dict.typeTemplate : dict.typeCustom;
        const isConcept = !p.demoUrl && config.showConceptBadgeWhenNoUrl;
        const orderMsg = dict.waProject(brandName, title, p.price, typeLabel);
        const waHref = buildWhatsappUrl(orderMsg);
        const tagsHtml = (p.tags || [])
          .slice(0, 3)
          .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
          .join("");

        return `
          <article class="project-card">
            <div class="project-thumb" data-open-id="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="${escapeHtml(title)}">
              <div class="thumb-badges">
                <span class="pill-badge ${p.type === "template" ? "accent" : ""}">${escapeHtml(typeLabel)}</span>
                ${isConcept ? `<span class="pill-badge concept">${escapeHtml(dict.conceptBadge)}</span>` : ""}
              </div>
              ${renderPreviewMedia(p)}
            </div>
            <div class="project-body">
              <div class="project-top-row">
                <span>${escapeHtml(dict.deliveryPrefix)} ${escapeHtml(t(p.delivery))}</span>
                <span class="project-price">${escapeHtml(p.price)}</span>
              </div>
              <h3>${escapeHtml(title)}</h3>
              <p>${escapeHtml(t(p.summary))}</p>
              <div class="project-tags">${tagsHtml}</div>
              <div class="project-actions">
                <button type="button" class="btn btn-secondary" data-open-id="${escapeHtml(p.id)}">${escapeHtml(dict.detailsBtn)}</button>
                <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${escapeHtml(dict.orderNow)}</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const customSlotWa = buildWhatsappUrl(dict.waGeneral(brandName));
    const customSlotHtml = `
      <article class="custom-slot-card">
        <div class="custom-slot-icon">${ICONS.plus}</div>
        <h3>${escapeHtml(dict.customSlotTitle)}</h3>
        <p>${escapeHtml(dict.customSlotDesc)}</p>
        <a href="${customSlotWa}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escapeHtml(dict.customSlotCta)}</a>
      </article>
    `;

    grid.innerHTML = cardsHtml + customSlotHtml;

    grid.querySelectorAll("[data-open-id]").forEach((el) => {
      const open = () => openProjectModal(el.getAttribute("data-open-id"));
      el.addEventListener("click", open);
      if (el.getAttribute("role") === "button") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      }
    });
  }

  function openProjectModal(id) {
    const project = projects.find((p) => p.id === id);
    const modal = document.getElementById("projectModal");
    if (!project || !modal) return;

    state.activeProject = project;
    const dict = UI[state.lang];
    const brandName = getBrandName();
    const title = t(project.title);
    const typeLabel = project.type === "template" ? dict.typeTemplate : dict.typeCustom;
    const orderMsg = dict.waProject(brandName, title, project.price, typeLabel);
    state.lastOrderMsg = orderMsg;

    document.getElementById("modalPreview").innerHTML = renderPreviewMedia(project);
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalDesc").textContent = t(project.description) || t(project.summary);
    document.getElementById("modalPrice").textContent = project.price;

    const meta = document.getElementById("modalMeta");
    const isConcept = !project.demoUrl && config.showConceptBadgeWhenNoUrl;
    meta.innerHTML = `
      <span class="pill-badge ${project.type === "template" ? "accent" : ""}">${escapeHtml(typeLabel)}</span>
      <span class="pill-badge">${escapeHtml(dict.deliveryPrefix)} ${escapeHtml(t(project.delivery))}</span>
      ${isConcept ? `<span class="pill-badge concept">${escapeHtml(dict.conceptBadge)}</span>` : ""}
    `;

    const features = t(project.features) || [];
    document.getElementById("modalFeatures").innerHTML = features
      .map((f) => `<li>${ICONS.check}<span>${escapeHtml(f)}</span></li>`)
      .join("");

    const demoBtn = document.getElementById("modalDemoBtn");
    if (project.demoUrl) {
      demoBtn.hidden = false;
      demoBtn.href = project.demoUrl;
    } else {
      demoBtn.hidden = true;
    }

    document.getElementById("modalOrderBtn").href = buildWhatsappUrl(orderMsg);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("projectModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    state.activeProject = null;
    document.body.style.overflow = "";
  }

  function renderPricing() {
    const grid = document.getElementById("pricingGrid");
    if (!grid || !Array.isArray(config.packages)) return;
    const dict = UI[state.lang];
    const brandName = getBrandName();

    grid.innerHTML = config.packages
      .map((pkg) => {
        const name = t(pkg.name);
        const price = t(pkg.price);
        const features = t(pkg.features) || [];
        const waHref = buildWhatsappUrl(dict.waPackage(brandName, name, price));

        return `
          <article class="price-card ${pkg.featured ? "featured" : ""}">
            <span class="price-badge">${escapeHtml(t(pkg.badge))}</span>
            <h3>${escapeHtml(name)}</h3>
            <p class="price-desc">${escapeHtml(t(pkg.description))}</p>
            <div class="price-value-row">
              <strong class="price-value">${escapeHtml(price)}</strong>
            </div>
            <p class="price-note">${escapeHtml(t(pkg.priceNote))}</p>
            <span class="price-delivery">${ICONS.clock}${escapeHtml(t(pkg.delivery))}</span>
            <ul class="price-features">
              ${features.map((f) => `<li>${ICONS.check}<span>${escapeHtml(f)}</span></li>`).join("")}
            </ul>
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn ${pkg.featured ? "btn-primary" : "btn-secondary"}">
              ${escapeHtml(dict.orderPackage)}
            </a>
          </article>
        `;
      })
      .join("");
  }

  function renderStepsAndAdvantages() {
    const stepsEl = document.getElementById("stepsGrid");
    if (stepsEl && Array.isArray(config.steps)) {
      stepsEl.innerHTML = config.steps
        .map(
          (s) => `
          <article class="step-card">
            <div class="step-num">${escapeHtml(s.number)}</div>
            <h3>${escapeHtml(t(s.title))}</h3>
            <p>${escapeHtml(t(s.text))}</p>
          </article>`
        )
        .join("");
    }

    const advEl = document.getElementById("advantagesGrid");
    if (advEl && Array.isArray(config.advantages)) {
      advEl.innerHTML = config.advantages
        .map(
          (a) => `
          <div class="adv-item">
            <div class="adv-icon">${ICONS[a.icon] || ICONS.bolt}</div>
            <h4>${escapeHtml(t(a.title))}</h4>
            <p>${escapeHtml(t(a.text))}</p>
          </div>`
        )
        .join("");
    }
  }

  function renderFaqs() {
    const list = document.getElementById("faqList");
    if (!list || !Array.isArray(config.faqs)) return;

    list.innerHTML = config.faqs
      .map(
        (item, idx) => `
        <div class="faq-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="faq-q" aria-expanded="${idx === 0}">
            <span>${escapeHtml(t(item.q))}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-a">
            <p>${escapeHtml(t(item.a))}</p>
          </div>
        </div>`
      )
      .join("");

    list.querySelectorAll(".faq-item").forEach((item) => {
      const btn = item.querySelector(".faq-q");
      const panel = item.querySelector(".faq-a");
      if (item.classList.contains("open")) {
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
      btn.addEventListener("click", () => {
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
        panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : "0px";
      });
    });
  }

  function renderFooterContact() {
    const contactList = document.getElementById("footerContactList");
    const socialsRow = document.getElementById("socialsRow");
    const dict = UI[state.lang];
    const brandName = getBrandName();

    if (contactList) {
      const items = [
        `<li><a href="${buildWhatsappUrl(dict.waGeneral(brandName))}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.footerWhatsapp)}</a></li>`
      ];
      if (config.email) {
        items.push(`<li><a href="mailto:${escapeHtml(config.email)}">${escapeHtml(config.email)}</a></li>`);
      }
      contactList.innerHTML = items.join("");
    }

    if (socialsRow && config.socials) {
      const entries = Object.entries(config.socials).filter(([, url]) => Boolean(url));
      socialsRow.innerHTML = entries
        .map(
          ([key, url]) =>
            `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(key)}">${ICONS[key] || ""}</a>`
        )
        .join("");
    }
  }

  function renderAll() {
    renderStaticCopy();
    renderHighlights();
    renderFilters();
    renderProjects();
    renderPricing();
    renderStepsAndAdvantages();
    renderFaqs();
    renderFooterContact();
    if (state.activeProject) {
      openProjectModal(state.activeProject.id);
    }
  }

  function toggleLang() {
    state.lang = state.lang === "ar" ? "en" : "ar";
    try {
      localStorage.setItem(STORAGE_LANG, state.lang);
    } catch (_) {}
    renderAll();
  }

  function initEvents() {
    document.getElementById("langToggle")?.addEventListener("click", toggleLang);
    document.getElementById("footerLangToggle")?.addEventListener("click", toggleLang);

    document.getElementById("themeToggle")?.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    document.getElementById("copyEmailBtn")?.addEventListener("click", () => {
      if (config.email) copyText(config.email, UI[state.lang].copiedEmail);
    });

    document.getElementById("modalCopyBtn")?.addEventListener("click", () => {
      if (state.lastOrderMsg) copyText(state.lastOrderMsg, UI[state.lang].copiedOrder);
    });

    document.getElementById("modalClose")?.addEventListener("click", closeProjectModal);
    document.getElementById("projectModal")?.addEventListener("click", (e) => {
      if (e.target.id === "projectModal") closeProjectModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });

    // Mobile drawer
    const menuToggle = document.getElementById("menuToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    if (menuToggle && mobileDrawer) {
      const closeDrawer = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      };
      menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        mobileDrawer.hidden = expanded;
      });
      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeDrawer);
      });
    }

    // Sticky navbar visual state
    const navbar = document.getElementById("navbar");
    const onScroll = () => {
      if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Scroll reveal
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("visible"));
    }

    // Recompute FAQ height on resize
    window.addEventListener("resize", () => {
      document.querySelectorAll(".faq-item.open .faq-a").forEach((panel) => {
        panel.style.maxHeight = panel.scrollHeight + "px";
      });
    });
  }

  // Boot
  applyTheme(state.theme);
  renderAll();
  initEvents();
})();
