/* ============================================================
   DIESEL PRO CENTER — script.js
   Bilingual AR/EN | localStorage | Scroll FX | Mobile Menu
   ============================================================ */
let lenis;
let isLenisReady = false;

/* ============================================================
   LENIS — one smooth-scroll engine for the whole website
   ============================================================ */
function updateNavbarState(scrollY = window.scrollY) {
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.toggle('scrolled', scrollY > 50);
}

function updateActiveNav(scrollY = window.scrollY) {
  const links = document.querySelectorAll('.nav-links a, .mobile-nav a');
  const sections = document.querySelectorAll('main section[id]');

  let currentId = '';
  const navOffset = 130;

  sections.forEach(section => {
    const top = section.offsetTop - navOffset;
    const bottom = top + section.offsetHeight;
    if (scrollY >= top && scrollY < bottom) currentId = section.id;
  });

  links.forEach(link => {
    const isActive = link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('nav-active', isActive);
  });
}

function initLenis() {
  if (typeof Lenis === 'undefined') {
    updateNavbarState();
    updateActiveNav();
    window.addEventListener('scroll', () => {
      updateNavbarState();
      updateActiveNav();
      if (typeof window.__processTick === 'function') window.__processTick();
    }, { passive: true });
    return;
  }

  lenis = new Lenis({
    duration: 1.65,
    easing: t => 1 - Math.pow(1 - t, 4),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.9,
    smoothTouch: false,
    touchMultiplier: 1.8,
    infinite: false
  });

  window.__lenis = lenis;
  isLenisReady = true;

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  lenis.on('scroll', ({ scroll }) => {
    updateNavbarState(scroll);
    updateActiveNav(scroll);
    if (typeof window.__processTick === 'function') window.__processTick(scroll);
  });

  updateNavbarState();
  updateActiveNav();
}

/* ---- TRANSLATIONS ---- */
const translations = {
  ar: {
    /* NAV */
    nav_home:      'الرئيسية',
    nav_services:  'الخدمات',
    nav_brands:    'البراندات',
    nav_about:     'من نحن',
    nav_contact:   'تواصل معنا',
    /* HERO */
    hero_badge:    'مركز متخصص لصيانة أنظمة الديزل',
    hero_title:    'صيانة احترافية لطرمبات الديزل والبخاخات',
    hero_subtitle: 'نقدم خدمات فحص وصيانة وإصلاح ومعايرة طرمبات الديزل والبخاخات وأنظمة الكومن ريل باستخدام أجهزة تشخيص ومعايرة متقدمة.',
    hero_btn1:     'اطلب الخدمة',
    hero_btn2:     'عرض الخدمات',
    stat1:         'سنوات خبرة',
    stat2:         'أجهزة فحص متقدمة',
    stat3:         'تشخيص سريع',
    /* SERVICES */
    services_tag:  'ما نقدمه',
    services_title:'خدماتنا المتخصصة',
    services_desc: 'نغطي جميع احتياجات أنظمة الوقود بمعايير تقنية عالمية عالية',
    s1_title: 'إصلاح طرمبات الديزل',
    s1_desc:  'فك وإصلاح وتركيب جميع أنواع طرمبات الديزل الميكانيكية والإلكترونية بدقة عالية.',
    s2_title: 'فحص بخاخات الديزل',
    s2_desc:  'فحص شامل للبخاخات باستخدام أحدث أجهزة الاختبار لضمان أداء مثالي.',
    s3_title: 'تشخيص أنظمة الكومن ريل',
    s3_desc:  'تشخيص دقيق لأعطال نظام الكومن ريل بأجهزة تشخيص رقمية متطورة.',
    s4_title: 'المعايرة والبرمجة',
    s4_desc:  'معايرة ضغط الحقن وبرمجة وحدات التحكم وفق مواصفات الشركة الصانعة.',
    s5_title: 'أنظمة وقود المحركات الثقيلة',
    s5_desc:  'صيانة شاملة لأنظمة وقود الشاحنات والمعدات الثقيلة والمعدات الزراعية.',
    s6_title: 'الصيانة الوقائية',
    s6_desc:  'برامج صيانة دورية وقائية للحفاظ على كفاءة منظومة الوقود وإطالة عمرها.',
    /* ABOUT */
    about_tag:   'من نحن',
    about_title: 'لماذا تختار Diesel Pro Center؟',
    about_text:  'نجمع بين الخبرة الفنية، وأجهزة الفحص المتقدمة، ومعايير المعايرة الدقيقة لتقديم خدمات موثوقة لصيانة أنظمة وقود الديزل للسيارات والشاحنات والمعدات الثقيلة.',
    badge_years: 'سنوات من الخبرة',
    f1: 'أجهزة تشخيص ومعايرة متقدمة',
    f2: 'فنيون متخصصون',
    f3: 'خدمة دقيقة وسريعة',
    f4: 'قطع غيار بجودة عالية',
    f5: 'تقارير واضحة وأسعار شفافة',
    /* BRANDS */
    brands_tag:   'شركاء التميز',
    brands_title: 'البراندات التي نخدمها',
    /* PROCESS */
    process_tag:  'منهجيتنا',
    process_title:'آلية العمل',
    process_desc: 'أربع خطوات منظمة لضمان أعلى جودة خدمة',
    p1_title: 'الاستلام والفحص',
    p1_desc:  'استلام الوحدة وإجراء فحص أولي شامل لتحديد نطاق العمل المطلوب.',
    p2_title: 'تشخيص العطل',
    p2_desc:  'تشخيص دقيق باستخدام أحدث أجهزة القياس الرقمية وتحليل النتائج.',
    p3_title: 'الإصلاح والمعايرة',
    p3_desc:  'إصلاح كامل واستبدال القطع التالفة ومعايرة دقيقة وفق المواصفات.',
    p4_title: 'الاختبار النهائي والتسليم',
    p4_desc:  'اختبار نهائي شامل والتأكد من الأداء المثالي قبل التسليم مع تقرير فني.',
    /* CTA */
    cta_title: 'هل تحتاج إلى صيانة احترافية لطرمبات الديزل أو البخاخات؟',
    cta_sub:   'تواصل معنا الآن لطلب الفحص والصيانة.',
    cta_call:  'اتصل الآن',
    cta_wa:    'واتساب',
    /* CONTACT */
    contact_tag:     'نحن هنا',
    contact_title:   'تواصل معنا',
    c_phone_label:   'الهاتف',
    c_email_label:   'البريد الإلكتروني',
    c_loc_label:     'الموقع',
    c_loc:           'الرياض، المملكة العربية السعودية',
    c_hours_label:   'مواعيد العمل',
    c_hours:         'السبت – الخميس، 8:00 صباحًا – 8:00 مساءً',
    /* FOOTER */
    footer_desc:     'مركزك المتخصص لصيانة وإصلاح طرمبات الديزل والبخاخات وأنظمة الكومن ريل بأعلى معايير الجودة.',
    footer_quick:    'روابط سريعة',
    footer_services: 'خدماتنا',
    footer_contact:  'تواصل معنا',
    footer_copy:     '© 2025 Diesel Pro Center. جميع الحقوق محفوظة.',
  },

  en: {
    /* NAV */
    nav_home:      'Home',
    nav_services:  'Services',
    nav_brands:    'Brands',
    nav_about:     'About',
    nav_contact:   'Contact',
    /* HERO */
    hero_badge:    'Certified Diesel Service Center',
    hero_title:    'Expert Diesel Pump & Injector Maintenance',
    hero_subtitle: 'Professional testing, repair, calibration, and maintenance services for diesel pumps, injectors, and common rail systems with advanced diagnostic equipment.',
    hero_btn1:     'Request Service',
    hero_btn2:     'View Services',
    stat1:         'Years Experience',
    stat2:         'Advanced Testing Equipment',
    stat3:         'Fast Diagnosis',
    /* SERVICES */
    services_tag:  'What We Offer',
    services_title:'Our Specialized Services',
    services_desc: 'Covering all fuel system needs to the highest global technical standards.',
    s1_title: 'Diesel Pump Repair',
    s1_desc:  'Full disassembly, repair, and reassembly of all mechanical and electronic diesel pump types with precision.',
    s2_title: 'Diesel Injector Testing',
    s2_desc:  'Comprehensive injector testing using the latest equipment to guarantee optimal performance.',
    s3_title: 'Common Rail Diagnosis',
    s3_desc:  'Accurate diagnosis of common rail system faults using advanced digital diagnostic tools.',
    s4_title: 'Calibration & Programming',
    s4_desc:  'Injection pressure calibration and ECU programming according to OEM specifications.',
    s5_title: 'Heavy-Duty Engine Fuel Systems',
    s5_desc:  'Complete fuel system maintenance for trucks, heavy equipment, and agricultural machinery.',
    s6_title: 'Preventive Maintenance',
    s6_desc:  'Scheduled preventive maintenance programs to preserve fuel system efficiency and extend service life.',
    /* ABOUT */
    about_tag:   'About Us',
    about_title: 'Why Choose Diesel Pro Center?',
    about_text:  'We combine technical expertise, advanced diagnostic tools, and precise calibration standards to deliver reliable diesel fuel system maintenance for vehicles, trucks, and heavy-duty equipment.',
    badge_years: 'Years of Experience',
    f1: 'Advanced diagnostic and calibration equipment',
    f2: 'Experienced specialist technicians',
    f3: 'Fast and accurate service',
    f4: 'Original-quality spare parts',
    f5: 'Clear reports and transparent pricing',
    /* BRANDS */
    brands_tag:   'Partners in Excellence',
    brands_title: 'Brands We Service',
    /* PROCESS */
    process_tag:  'Our Methodology',
    process_title:'How We Work',
    process_desc: 'Four organised steps to guarantee the highest service quality.',
    p1_title: 'Receive & Inspect',
    p1_desc:  'Receive the unit and carry out a full initial inspection to determine the scope of work.',
    p2_title: 'Diagnose the Issue',
    p2_desc:  'Precise diagnosis using the latest digital measurement instruments and result analysis.',
    p3_title: 'Repair & Calibrate',
    p3_desc:  'Full repair, faulty-part replacement, and precise calibration to specification.',
    p4_title: 'Final Testing & Delivery',
    p4_desc:  'Comprehensive final testing to verify optimal performance before delivery with a technical report.',
    /* CTA */
    cta_title: 'Need professional diesel pump or injector service?',
    cta_sub:   'Contact us today for inspection and maintenance.',
    cta_call:  'Call Now',
    cta_wa:    'WhatsApp',
    /* CONTACT */
    contact_tag:     'We\'re Here',
    contact_title:   'Contact Us',
    c_phone_label:   'Phone',
    c_email_label:   'Email',
    c_loc_label:     'Location',
    c_loc:           'Riyadh, Saudi Arabia',
    c_hours_label:   'Working Hours',
    c_hours:         'Saturday – Thursday, 8:00 AM – 8:00 PM',
    /* FOOTER */
    footer_desc:     'Your specialist center for diesel pump, injector, and common rail maintenance to the highest quality standards.',
    footer_quick:    'Quick Links',
    footer_services: 'Services',
    footer_contact:  'Contact',
    footer_copy:     '© 2025 Diesel Pro Center. All rights reserved.',
  }
};

/* ---- LANGUAGE MANAGEMENT ---- */
let currentLang = localStorage.getItem('siteLanguage') || 'ar';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('siteLanguage', lang);

  const html = document.documentElement;
  html.lang = lang;
  html.dir  = lang === 'ar' ? 'rtl' : 'ltr';

  document.body.classList.toggle('lang-en', lang === 'en');

  /* Update all translatable elements */
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (translations[lang][key] !== undefined) {
      /* Preserve inner icons for buttons */
      const icon = el.querySelector('i');
      if (icon) {
        el.innerHTML = '';
        el.appendChild(icon);
        el.append(' ' + translations[lang][key]);
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });

  /* Language button labels */
  const label = lang === 'ar' ? 'EN' : 'AR';
  document.getElementById('langLabel').textContent       = label;
  document.getElementById('mobileLangLabel').textContent = label;

  /* SEO: update meta description */
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.content = lang === 'ar'
      ? 'Diesel Pro Center – مركز صيانة طرمبات وبخاخات الديزل في الرياض. فحص، إصلاح، معايرة.'
      : 'Diesel Pro Center – Professional diesel pump and injector repair, testing, and calibration. Riyadh, Saudi Arabia.';
  }
}

/* Initial load */
applyLanguage(currentLang);

/* Toggle */
function toggleLanguage() {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
}
document.getElementById('langBtn').addEventListener('click', toggleLanguage);
document.getElementById('mobileLangBtn').addEventListener('click', () => {
  toggleLanguage();
  closeMobileMenu();
});

/* ---- MOBILE MENU ---- */
const hamburger    = document.getElementById('hamburger');
const mobileMenu   = document.getElementById('mobileMenu');
const mobileClose  = document.getElementById('mobileClose');
const mobileOverlay= document.getElementById('mobileOverlay');

function openMobileMenu() {
  mobileMenu.classList.add('open');
  mobileOverlay.classList.add('active');
  hamburger.classList.add('active');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  mobileOverlay.classList.remove('active');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMobileMenu() : openMobileMenu();
});
mobileClose.addEventListener('click', closeMobileMenu);
mobileOverlay.addEventListener('click', closeMobileMenu);

/* Close mobile menu when a nav link is clicked */
document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

/* Escape key */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMobileMenu();
});

/* ---- SCROLL ANIMATIONS (IntersectionObserver) ---- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      /* Stagger siblings */
      const siblings = entry.target.parentElement.querySelectorAll('.animate-up');
      siblings.forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 100);
      });
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.animate-up').forEach(el => observer.observe(el));

/* ---- ACTIVE NAV LINK ---- */
const navLinks  = document.querySelectorAll('.nav-links a, .mobile-nav a');

/* ---- LAZY LOAD IMAGES ---- */
if ('loading' in HTMLImageElement.prototype) {
  /* Native lazy loading supported; nothing extra needed */
} else {
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  const imgObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        imgObserver.unobserve(img);
      }
    });
  });
  lazyImages.forEach(img => imgObserver.observe(img));
}

/* ============================================================
   PROCESS — smooth sequential loading + SVG line
   ============================================================ */
(function initProcess() {
  const section   = document.getElementById('process');
  const steps     = Array.from(document.querySelectorAll('.process-step'));
  const lineFill  = document.getElementById('processLineFill');
  const trackLine = document.getElementById('processLineTrack');
  const svgWrap   = document.querySelector('.process-svg-wrap');

  if (!section || !steps.length) return;

  let hasPlayed = false;
  let sequenceTimers = [];
  let lastScrollY = window.scrollY;

  function clearSequence() {
    sequenceTimers.forEach(timer => clearTimeout(timer));
    sequenceTimers = [];
  }

  function getStepCentres() {
    if (!svgWrap) return [];
    const svgRect = svgWrap.getBoundingClientRect();

    return steps.map(step => {
      const r = step.getBoundingClientRect();
      return (r.left + r.width / 2) - svgRect.left;
    });
  }

  function setupLine() {
    if (!lineFill || !trackLine || !svgWrap || window.innerWidth <= 768) return;

    const centres = getStepCentres();
    if (!centres.length) return;

    const first = centres[0];
    const last  = centres[centres.length - 1];

    trackLine.setAttribute('x1', first);
    trackLine.setAttribute('x2', last);
    lineFill.setAttribute('x1', first);
    lineFill.setAttribute('x2', first);
  }

  function drawLineToStep(index) {
    if (!lineFill || !svgWrap || window.innerWidth <= 768) return;

    const centres = getStepCentres();
    if (!centres.length) return;

    const target = centres[Math.max(0, Math.min(index, centres.length - 1))];
    lineFill.setAttribute('x2', target);
  }

  function resetProcess() {
    clearSequence();
    hasPlayed = false;
    steps.forEach(step => {
      step.classList.remove('visible', 'step-active', 'leaving');
    });
    setupLine();
  }

  function playProcessSequence() {
    if (hasPlayed) return;

    hasPlayed = true;
    clearSequence();
    setupLine();

    steps.forEach((step, index) => {
      const delay = 260 + (index * 520);

      sequenceTimers.push(setTimeout(() => {
        step.classList.add('visible');

        sequenceTimers.push(setTimeout(() => {
          step.classList.add('step-active');
          drawLineToStep(index);
        }, 160));
      }, delay));
    });
  }

  function processTick(scrollY = window.scrollY) {
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const direction = scrollY >= lastScrollY ? 'down' : 'up';
    lastScrollY = scrollY;

    const isInside = rect.top < vh * 0.72 && rect.bottom > vh * 0.18;

    if (isInside) {
      playProcessSequence();
      return;
    }

    /* Reset only when the section is clearly outside, so the animation can replay cleanly */
    if (rect.top > vh || rect.bottom < 0) {
      if (direction === 'up') {
        steps.forEach(step => step.classList.add('leaving'));
      }
      resetProcess();
    }
  }

  window.__processTick = processTick;

  window.addEventListener('resize', () => {
    setupLine();
    if (hasPlayed) drawLineToStep(steps.length - 1);
  }, { passive: true });

  setupLine();
  processTick();
})();

/* ============================================================
   BRANDS MARQUEE — pause on hover already handled by CSS,
   but we enhance with JS for RTL direction awareness
   ============================================================ */
(function initMarquee() {
  /* RTL: reverse marquee directions */
  const isRTL = () => document.documentElement.dir === 'rtl';

  function applyDirections() {
    document.querySelectorAll('.marquee-left .marquee-inner').forEach(el => {
      el.style.animationName  = isRTL() ? 'marqueeRight' : 'marqueeLeft';
    });
    document.querySelectorAll('.marquee-right .marquee-inner').forEach(el => {
      el.style.animationName  = isRTL() ? 'marqueeLeft' : 'marqueeRight';
    });
  }

  applyDirections();

  /* re-apply when language switches (RTL/LTR changes) */
  const langBtns = document.querySelectorAll('#langBtn, #mobileLangBtn');
  langBtns.forEach(btn => btn.addEventListener('click', () => setTimeout(applyDirections, 50)));
})();

/* ---- SMOOTH SCROLL for anchor links — powered by Lenis ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const offset = -82;

    if (window.__lenis && isLenisReady) {
      window.__lenis.scrollTo(target, {
        offset,
        duration: 1.45,
        easing: t => 1 - Math.pow(1 - t, 4)
      });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* Run after all DOM-based modules are defined */
initLenis();
