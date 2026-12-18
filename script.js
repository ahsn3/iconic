/* ==========================================================
   ICONIC TÜRKİYE — interactions & animations
   ========================================================== */

/* ---------------- Translations ---------------- */
const I18N = {
    en: {
        'nav.home': 'Home', 'nav.services': 'Services', 'nav.process': 'Process', 'nav.about': 'About', 'nav.contact': 'Contact',
        'hero.badge': 'Creative agency · Türkiye',
        'hero.title1': 'We make brands',
        'hero.words': ['iconic', 'viral', 'unforgettable', 'grow'],
        'hero.desc': 'Social media, design, video, websites and apps — crafted in Türkiye for brands that refuse to blend in.',
        'hero.cta1': 'See our services', 'hero.cta2': 'Contact us',
        'services.eyebrow': 'What we do', 'services.title': 'Our Services',
        'services.subtitle': 'Everything your brand needs to own the feed — under one roof.',
        's1.title': 'Social Media Marketing', 's1.desc': 'Strategy, content calendars, community management and paid campaigns that grow real audiences.',
        's2.title': 'Branding & Graphic Design', 's2.desc': 'Logos, visual identities and scroll-stopping social graphics that make you instantly recognisable.',
        's3.title': 'Video Production & Editing', 's3.desc': 'Reels, commercials, product films and event coverage — shot, cut and colour-graded in-house.',
        's4.title': 'Website Development', 's4.desc': 'Fast, beautiful websites and e-commerce stores built to turn visitors into customers.',
        's5.title': 'iOS & Android Apps', 's5.desc': 'Native and cross-platform mobile apps, from idea and design to App Store launch.',
        's6.title': 'Ads & Performance', 's6.desc': 'Meta & Google ad campaigns with clear targeting, testing and reporting you can actually read.',
        'process.eyebrow': 'How we work', 'process.title': 'From idea to iconic',
        'p1.title': 'Discover', 'p1.desc': 'We learn your brand, your audience and your goals.',
        'p2.title': 'Strategise', 'p2.desc': 'A clear plan: platforms, tone, content pillars and KPIs.',
        'p3.title': 'Create', 'p3.desc': 'Design, shoot, edit and build — every detail on-brand.',
        'p4.title': 'Grow', 'p4.desc': 'Launch, measure, optimise and scale what works.',
        'about.eyebrow': 'Who we are', 'about.title': 'Not just media… it\'s Iconic',
        'about.p1': 'Iconic is a creative agency based in Türkiye. We help brands stand out with bold strategy, stunning design and content people actually stop to watch.',
        'about.p2': 'Our team blends marketing thinking with artistic craft — from startups to established companies, we treat every brand like it\'s our own.',
        'stats.projects': 'Projects', 'stats.clients': 'Happy clients', 'stats.years': 'Years',
        'family.eyebrow': 'The Iconic family', 'family.title': 'Something new is coming',
        'family.desc': 'A new brand is growing under the Iconic umbrella. Stay tuned — we\'re building it together.',
        'family.soon': 'Coming soon',
        'contact.eyebrow': 'Let\'s talk', 'contact.title1': 'Ready to make your brand',
        'contact.sub': 'No forms, no waiting. Message us directly and we\'ll get back to you fast.',
        'contact.wa': 'Chat on WhatsApp', 'contact.ig': 'Follow on Instagram', 'contact.call': 'Call us',
        'contact.waMsg': 'Hi Iconic! I\'d like to talk about a project.',
        'footer.tag': 'Social media & creative agency in Türkiye.', 'footer.links': 'Quick links', 'footer.contact': 'Contact',
        'footer.rights': 'All rights reserved.',
        'meta.title': 'Iconic Türkiye - Social Media Marketing & Creative Agency'
    },
    tr: {
        'nav.home': 'Ana Sayfa', 'nav.services': 'Hizmetler', 'nav.process': 'Süreç', 'nav.about': 'Hakkımızda', 'nav.contact': 'İletişim',
        'hero.badge': 'Kreatif ajans · Türkiye',
        'hero.title1': 'Markaları',
        'hero.words': ['ikonik yapıyoruz', 'viral yapıyoruz', 'unutulmaz yapıyoruz', 'büyütüyoruz'],
        'hero.desc': 'Sosyal medya, tasarım, video, web sitesi ve mobil uygulama — kalabalıkta kaybolmak istemeyen markalar için Türkiye\'den.',
        'hero.cta1': 'Hizmetlerimizi görün', 'hero.cta2': 'Bize ulaşın',
        'services.eyebrow': 'Neler yapıyoruz', 'services.title': 'Hizmetlerimiz',
        'services.subtitle': 'Markanızın akışta öne çıkması için gereken her şey — tek çatı altında.',
        's1.title': 'Sosyal Medya Yönetimi', 's1.desc': 'Strateji, içerik takvimi, topluluk yönetimi ve gerçek kitle büyüten reklam kampanyaları.',
        's2.title': 'Marka & Grafik Tasarım', 's2.desc': 'Logo, kurumsal kimlik ve kaydırmayı durduran sosyal medya tasarımları.',
        's3.title': 'Video Prodüksiyon & Kurgu', 's3.desc': 'Reels, reklam filmleri, ürün videoları ve etkinlik çekimleri — çekim, kurgu ve renk düzenleme bizde.',
        's4.title': 'Web Sitesi Geliştirme', 's4.desc': 'Ziyaretçiyi müşteriye dönüştüren hızlı ve şık web siteleri ve e-ticaret mağazaları.',
        's5.title': 'iOS & Android Uygulamalar', 's5.desc': 'Fikirden tasarıma, App Store yayınına kadar native ve cross-platform mobil uygulamalar.',
        's6.title': 'Reklam & Performans', 's6.desc': 'Net hedefleme, test ve anlaşılır raporlarla Meta & Google reklam kampanyaları.',
        'process.eyebrow': 'Nasıl çalışıyoruz', 'process.title': 'Fikirden ikoniğe',
        'p1.title': 'Keşfet', 'p1.desc': 'Markanızı, kitlenizi ve hedeflerinizi tanıyoruz.',
        'p2.title': 'Planla', 'p2.desc': 'Net bir plan: platformlar, dil, içerik başlıkları ve KPI\'lar.',
        'p3.title': 'Üret', 'p3.desc': 'Tasarla, çek, kurgula, geliştir — her detay markaya uygun.',
        'p4.title': 'Büyü', 'p4.desc': 'Yayınla, ölç, optimize et ve işe yarayanı büyüt.',
        'about.eyebrow': 'Biz kimiz', 'about.title': 'Sadece medya değil… bu Iconic',
        'about.p1': 'Iconic, Türkiye merkezli bir kreatif ajanstır. Cesur stratejiler, etkileyici tasarımlar ve insanların durup izlediği içeriklerle markaların öne çıkmasını sağlıyoruz.',
        'about.p2': 'Ekibimiz pazarlama aklını sanatsal üretimle birleştirir — girişimlerden köklü şirketlere kadar her markaya kendi markamız gibi yaklaşırız.',
        'stats.projects': 'Proje', 'stats.clients': 'Mutlu müşteri', 'stats.years': 'Yıl',
        'family.eyebrow': 'Iconic ailesi', 'family.title': 'Yeni bir şey geliyor',
        'family.desc': 'Iconic çatısı altında yeni bir marka büyüyor. Takipte kalın — birlikte inşa ediyoruz.',
        'family.soon': 'Çok yakında',
        'contact.eyebrow': 'Konuşalım', 'contact.title1': 'Markanızı ikonikleştirmeye',
        'contact.sub': 'Form yok, bekleme yok. Bize doğrudan yazın, hızlıca dönüş yapalım.',
        'contact.wa': 'WhatsApp\'tan yazın', 'contact.ig': 'Instagram\'da takip edin', 'contact.call': 'Bizi arayın',
        'contact.waMsg': 'Merhaba Iconic! Bir proje hakkında konuşmak istiyorum.',
        'footer.tag': 'Türkiye\'de sosyal medya ve kreatif ajans.', 'footer.links': 'Hızlı bağlantılar', 'footer.contact': 'İletişim',
        'footer.rights': 'Tüm hakları saklıdır.',
        'meta.title': 'Iconic Türkiye - Sosyal Medya ve Kreatif Ajans'
    },
    ar: {
        'nav.home': 'الرئيسية', 'nav.services': 'الخدمات', 'nav.process': 'طريقتنا', 'nav.about': 'من نحن', 'nav.contact': 'تواصل',
        'hero.badge': 'وكالة إبداعية · تركيا',
        'hero.title1': 'نجعل علامتك',
        'hero.words': ['أيقونية', 'منتشرة', 'لا تُنسى', 'تنمو'],
        'hero.desc': 'سوشيال ميديا، تصميم، فيديو، مواقع وتطبيقات — من تركيا لعلامات تجارية ترفض أن تكون عادية.',
        'hero.cta1': 'شاهد خدماتنا', 'hero.cta2': 'تواصل معنا',
        'services.eyebrow': 'ماذا نقدم', 'services.title': 'خدماتنا',
        'services.subtitle': 'كل ما تحتاجه علامتك لتتصدر المشهد — تحت سقف واحد.',
        's1.title': 'التسويق عبر السوشيال ميديا', 's1.desc': 'استراتيجية، خطط محتوى، إدارة المجتمع وحملات ممولة تبني جمهوراً حقيقياً.',
        's2.title': 'الهوية والتصميم الجرافيكي', 's2.desc': 'شعارات، هويات بصرية وتصاميم سوشيال ميديا تجعلك مميزاً من النظرة الأولى.',
        's3.title': 'إنتاج ومونتاج الفيديو', 's3.desc': 'ريلز، إعلانات، فيديوهات منتجات وتغطية فعاليات — تصوير ومونتاج وتلوين داخل الفريق.',
        's4.title': 'تطوير المواقع', 's4.desc': 'مواقع ومتاجر إلكترونية سريعة وجميلة تحول الزوار إلى عملاء.',
        's5.title': 'تطبيقات iOS و Android', 's5.desc': 'تطبيقات أصلية ومتعددة المنصات، من الفكرة والتصميم حتى الإطلاق على المتجر.',
        's6.title': 'الإعلانات والأداء', 's6.desc': 'حملات Meta و Google باستهداف واضح، اختبار مستمر وتقارير مفهومة.',
        'process.eyebrow': 'كيف نعمل', 'process.title': 'من الفكرة إلى الأيقونة',
        'p1.title': 'نكتشف', 'p1.desc': 'نتعرف على علامتك وجمهورك وأهدافك.',
        'p2.title': 'نخطط', 'p2.desc': 'خطة واضحة: المنصات، النبرة، محاور المحتوى والمؤشرات.',
        'p3.title': 'نبدع', 'p3.desc': 'تصميم، تصوير، مونتاج وبرمجة — كل تفصيل يعبر عنك.',
        'p4.title': 'ننمو', 'p4.desc': 'نطلق، نقيس، نحسن ونكبر ما ينجح.',
        'about.eyebrow': 'من نحن', 'about.title': 'ليست مجرد ميديا… إنها Iconic',
        'about.p1': 'Iconic وكالة إبداعية مقرها تركيا. نساعد العلامات التجارية على التميز باستراتيجيات جريئة وتصاميم مذهلة ومحتوى يتوقف الناس لمشاهدته.',
        'about.p2': 'فريقنا يجمع بين التفكير التسويقي والحس الفني — من الشركات الناشئة إلى الشركات الكبرى، نتعامل مع كل علامة وكأنها علامتنا.',
        'stats.projects': 'مشروع', 'stats.clients': 'عميل سعيد', 'stats.years': 'سنوات',
        'family.eyebrow': 'عائلة Iconic', 'family.title': 'شيء جديد قادم',
        'family.desc': 'علامة جديدة تنمو تحت مظلة Iconic. ترقبوا — نبنيها معاً.',
        'family.soon': 'قريباً',
        'contact.eyebrow': 'لنتحدث', 'contact.title1': 'جاهز لتجعل علامتك',
        'contact.sub': 'بدون نماذج وبدون انتظار. راسلنا مباشرة وسنرد عليك بسرعة.',
        'contact.wa': 'راسلنا على واتساب', 'contact.ig': 'تابعنا على إنستغرام', 'contact.call': 'اتصل بنا',
        'contact.waMsg': 'مرحباً Iconic! أريد التحدث عن مشروع.',
        'footer.tag': 'وكالة سوشيال ميديا وإبداع في تركيا.', 'footer.links': 'روابط سريعة', 'footer.contact': 'تواصل',
        'footer.rights': 'جميع الحقوق محفوظة.',
        'meta.title': 'Iconic تركيا - وكالة تسويق وإبداع'
    }
};
// Word that sits in the gold "iconic?" spot of the CTA title, per language
const CTA_WORD = { en: 'iconic?', tr: 'hazır mısınız?', ar: 'أيقونية؟' };

// Strings used by the service pages, the cards and the WhatsApp popup
Object.assign(I18N.en, {
    'card.explore': 'Explore', 'sp.back': 'All services', 'sp.included': 'What\'s included', 'sp.includedTitle': 'Everything you get',
    'sp.cta': 'Talk to us on WhatsApp', 'sp.others': 'Explore other services', 'sp.ctaTitle': 'Let\'s make it iconic',
    'sp.ctaSub': 'Tell us about your project — we\'ll reply fast.',
    'wa.title': 'Let\'s talk on WhatsApp', 'wa.sub': 'We usually reply within minutes.', 'wa.contact': 'Contact now', 'wa.copy': 'Copy', 'wa.copied': 'Copied!'
});
Object.assign(I18N.tr, {
    'card.explore': 'Keşfet', 'sp.back': 'Tüm hizmetler', 'sp.included': 'Neler dahil', 'sp.includedTitle': 'Alacağınız her şey',
    'sp.cta': 'WhatsApp\'tan konuşalım', 'sp.others': 'Diğer hizmetlerimiz', 'sp.ctaTitle': 'Hadi ikonik yapalım',
    'sp.ctaSub': 'Projenizi anlatın — hızlıca dönüş yapalım.',
    'wa.title': 'WhatsApp\'tan konuşalım', 'wa.sub': 'Genellikle birkaç dakika içinde yanıt veriyoruz.', 'wa.contact': 'Şimdi yaz', 'wa.copy': 'Kopyala', 'wa.copied': 'Kopyalandı!'
});
Object.assign(I18N.ar, {
    'card.explore': 'اكتشف', 'sp.back': 'كل الخدمات', 'sp.included': 'ماذا يشمل', 'sp.includedTitle': 'كل ما تحصل عليه',
    'sp.cta': 'تحدث معنا على واتساب', 'sp.others': 'خدمات أخرى', 'sp.ctaTitle': 'لنجعلها أيقونية',
    'sp.ctaSub': 'أخبرنا عن مشروعك — وسنرد بسرعة.',
    'wa.title': 'لنتحدث على واتساب', 'wa.sub': 'عادةً نرد خلال دقائق.', 'wa.contact': 'تواصل الآن', 'wa.copy': 'نسخ', 'wa.copied': 'تم النسخ!'
});

const PHONE = '905013450175';
const PHONE_PRETTY = '+90 501 345 01 75';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

let currentLang = 'en';

function detectLang() {
    try {
        const saved = localStorage.getItem('iconic-lang');
        if (saved && I18N[saved]) return saved;
    } catch (e) {}
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return I18N[nav] ? nav : 'en';
}

function waUrl() {
    return `https://wa.me/${PHONE}?text=${encodeURIComponent(I18N[currentLang]['contact.waMsg'])}`;
}

function setLang(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = 'ltr';   // layout never mirrors; only the words change
    $$('[data-i18n]').forEach(el => {
        const val = dict[el.dataset.i18n];
        if (typeof val === 'string') el.textContent = val;
    });
    $$('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    const gold = $('.contact .cta-title .gold-text');
    if (gold) gold.textContent = CTA_WORD[lang];
    document.title = dict['meta.title'];

    $$('[data-wa]').forEach(a => a.href = waUrl());
    const go = $('#waGo'); if (go) go.href = waUrl();

    try { localStorage.setItem('iconic-lang', lang); } catch (e) {}
    positionLangPill();
    if ($('#rotator')) startRotator();
    renderService(lang);
    $$('.scrub').forEach(splitWords);
    $$('.split').forEach(splitTitle);
}

/* Split helpers: words, never letters (Arabic letters must stay joined) */
function splitWords(el) {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
}
function splitTitle(el) {
    el.innerHTML = el.textContent.trim().split(/\s+/)
        .map((w, i) => `<span class="wm"><span class="wi" style="--i:${i}">${w}</span></span>`).join(' ');
}

/* ---------------- Rotating hero word ---------------- */
let rotatorTimer = null, rotatorRun = 0;
function startRotator() {
    const el = $('#rotator');
    const words = I18N[currentLang]['hero.words'];
    let i = 0;
    const run = ++rotatorRun;
    el.classList.remove('out', 'in');
    el.textContent = words[0];
    clearInterval(rotatorTimer);
    if (reduceMotion) return;
    rotatorTimer = setInterval(() => {
        i = (i + 1) % words.length;
        el.classList.add('out');
        setTimeout(() => {
            if (run !== rotatorRun) return;
            el.textContent = words[i];
            el.classList.remove('out');
            el.classList.add('in');
            void el.offsetWidth;
            el.classList.remove('in');
        }, 350);
    }, 2600);
}

/* ---------------- Camera shutter ----------------
   A disc with a hexagonal opening; each blade edge extends one side of the
   hexagon out to the rim, giving the pinwheel look of the logo's aperture.
   cut = true  → the opening is truly transparent (full-screen transition)
   cut = false → the opening is filled dark (decorative, About section)    */
function makeShutter(g, R, cut) {
    const NS = 'http://www.w3.org/2000/svg', C = 50, N = 6;
    const mk = (tag, cls) => { const e = document.createElementNS(NS, tag); e.setAttribute('class', cls); g.appendChild(e); return e; };
    let disc, hole;
    if (cut) { disc = mk('path', 'blades'); disc.setAttribute('fill-rule', 'evenodd'); }
    else {
        disc = mk('circle', 'disc'); disc.setAttribute('cx', C); disc.setAttribute('cy', C); disc.setAttribute('r', R);
        hole = mk('polygon', 'hole');
    }
    const edges = Array.from({ length: N }, () => mk('line', 'edge'));
    const circle = `M${C - R},${C}a${R},${R} 0 1,0 ${2 * R},0a${R},${R} 0 1,0 ${-2 * R},0Z`;

    function setOpen(r, rot = 0) {
        r = Math.max(0.01, r);
        const pts = Array.from({ length: N }, (_, i) => {
            const a = (i / N) * Math.PI * 2 - Math.PI / 2 + rot;
            return [C + r * Math.cos(a), C + r * Math.sin(a)];
        });
        const poly = pts.map(p => p.map(v => v.toFixed(3)).join(',')).join(' ');
        if (cut) disc.setAttribute('d', circle + 'M' + poly.replace(/ /g, 'L') + 'Z');
        else hole.setAttribute('points', poly);
        pts.forEach((p, i) => {
            const q = pts[(i + 1) % N], e = edges[i];
            const fx = q[0] - C, fy = q[1] - C;
            if (fx * fx + fy * fy >= R * R) {           // fully open: hide this edge
                ['x1', 'x2'].forEach(k => e.setAttribute(k, q[0])); ['y1', 'y2'].forEach(k => e.setAttribute(k, q[1]));
                return;
            }
            let dx = q[0] - p[0], dy = q[1] - p[1];
            const len = Math.hypot(dx, dy); dx /= len; dy /= len;
            const b = fx * dx + fy * dy, c = fx * fx + fy * fy - R * R;
            const t = -b + Math.sqrt(b * b - c);
            e.setAttribute('x1', p[0]); e.setAttribute('y1', p[1]);
            e.setAttribute('x2', q[0] + dx * t); e.setAttribute('y2', q[1] + dy * t);
        });
    }
    return { setOpen };
}

function animateValue(from, to, dur, onUpdate, done, ease = k => 1 - Math.pow(1 - k, 4)) {
    const t0 = performance.now();
    (function step(now) {
        const k = Math.min(1, (now - t0) / dur);
        onUpdate(from + (to - from) * ease(k), k);
        if (k < 1) requestAnimationFrame(step); else if (done) done();
    })(t0);
}

/* ---------------- Page shutter: open on arrival, close on leaving ---------------- */
const SO_R = 72, SO_OPEN = SO_R * 1.17;
let pageShutter = null;

function shutterTo(from, to, dur, done, ease) {
    animateValue(from, to, dur, r => pageShutter.setOpen(r, (1 - r / SO_OPEN) * 1.05), done, ease);
}

function initPageShutter() {
    const overlay = $('.shutter-overlay');
    pageShutter = makeShutter($('#soShutter'), SO_R, true);
    pageShutter.setOpen(0, 1.05);

    let fromNav = false;
    try { fromNav = sessionStorage.getItem('iconic-nav') === '1'; sessionStorage.removeItem('iconic-nav'); } catch (e) {}

    const reveal = () => {
        document.body.classList.remove('is-loading');
        if (location.hash) {
            const t = document.querySelector(location.hash);
            if (t) t.scrollIntoView({ behavior: 'instant' });
        }
        document.body.classList.add('loaded');
    };
    if (reduceMotion) { reveal(); overlay.classList.add('hidden'); return; }

    if (fromNav) {
        reveal();
        setTimeout(() => shutterTo(0, SO_OPEN, 900, () => overlay.classList.add('hidden')), 120);
    } else {
        // First visit: shutter "focuses" — a small peek, a flicker, then it opens wide
        setTimeout(() => shutterTo(0, 7, 700, null, k => 1 - Math.pow(1 - k, 3)), 250);
        setTimeout(() => shutterTo(7, 3, 220), 1050);
        setTimeout(() => {
            reveal();
            shutterTo(3, SO_OPEN, 1000, () => overlay.classList.add('hidden'));
        }, 1350);
    }

    window.addEventListener('pageshow', e => {
        if (e.persisted) { pageShutter.setOpen(SO_OPEN); overlay.classList.add('hidden'); }
    });
}

function leaveTo(href) {
    if (reduceMotion) { location.href = href; return; }
    try { sessionStorage.setItem('iconic-nav', '1'); } catch (e) {}
    const overlay = $('.shutter-overlay');
    overlay.classList.remove('hidden');
    shutterTo(SO_OPEN, 0, 650, () => { location.href = href; }, k => k * k * (3 - 2 * k));
}

const samePage = (a, b) => a.replace(/(index)?(\.html)?$/, '') === b.replace(/(index)?(\.html)?$/, '');

/* ---------------- Click routing: WhatsApp popup, hash scroll, page transitions ---------------- */
function initLinks() {
    document.addEventListener('click', e => {
        const a = e.target.closest('a');
        if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

        if (a.hasAttribute('data-wa')) {
            e.preventDefault();
            openWaModal(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
            return;
        }
        if (a.target === '_blank') return;
        const url = new URL(a.getAttribute('href'), location.href);
        if (url.origin !== location.origin || !/^https?:|^file:/.test(url.protocol)) return;

        if (samePage(url.pathname, location.pathname)) {
            if (!url.hash) return;
            const t = document.querySelector(url.hash);
            if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); history.replaceState(null, '', url.hash); }
            return;
        }
        e.preventDefault();
        leaveTo(url.href);
    });
}

/* ---------------- WhatsApp popup ---------------- */
let waCloseTimer = null;
function initWaModal() {
    const m = $('#waModal');
    if (!m) return;
    $('#waNumber').innerHTML = [...PHONE_PRETTY]
        .map((c, i) => c === ' ' ? '<span class="sp"></span>' : `<span class="dg" style="--i:${i}"><span>${c}</span></span>`).join('');
    m.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeWaModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) closeWaModal(); });
    const copy = $('#waCopy');
    copy.addEventListener('click', () => {
        const done = () => {
            copy.classList.add('copied');
            copy.querySelector('span').textContent = I18N[currentLang]['wa.copied'];
            copy.querySelector('i').className = 'fas fa-check';
            setTimeout(() => {
                copy.classList.remove('copied');
                copy.querySelector('span').textContent = I18N[currentLang]['wa.copy'];
                copy.querySelector('i').className = 'far fa-copy';
            }, 1800);
        };
        if (navigator.clipboard) navigator.clipboard.writeText('+' + PHONE).then(done, done); else done();
    });
}
function openWaModal(x, y) {
    const m = $('#waModal');
    clearTimeout(waCloseTimer);
    m.style.setProperty('--ox', x + 'px');
    m.style.setProperty('--oy', y + 'px');
    m.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('open')));
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('#waGo').focus({ preventScroll: true }), 400);
}
function closeWaModal() {
    const m = $('#waModal');
    m.classList.remove('open');
    m.classList.add('closing');
    document.body.style.overflow = '';
    waCloseTimer = setTimeout(() => { m.hidden = true; m.classList.remove('closing'); }, 550);
}

/* ---------------- Navigation & scroll-linked effects ---------------- */
function initNav() {
    const hamburger = $('.hamburger');
    const menu = $('.nav-menu');
    const navbar = $('.navbar');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        menu.classList.toggle('active');
        navbar.classList.remove('hide');
        document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });
    $$('.nav-link').forEach(l => l.addEventListener('click', () => {
        hamburger.classList.remove('active');
        menu.classList.remove('active');
        document.body.style.overflow = '';
    }));
    $$('.lang-btn').forEach(b => b.addEventListener('click', () => switchLang(b.dataset.lang)));

    if (!document.body.classList.contains('service-page')) {
        const links = $$('.nav-link');
        const sectionObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        $$('section[id]').forEach(s => sectionObs.observe(s));
    }

    const progress = $('.scroll-progress');
    const toTop = $('.scroll-to-top');
    const waFloat = $('#waFloat');
    const processLine = $('.process-line');
    const steps = $$('.step');
    const scrubs = () => $$('.scrub');
    const bignum = $('.sp-bignum');
    let lastY = 0, ticking = false;

    const onScroll = () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - innerHeight;
        navbar.classList.toggle('scrolled', y > 40);
        navbar.classList.toggle('hide', y > lastY && y > 400 && !menu.classList.contains('active'));
        lastY = y;
        if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        toTop.classList.toggle('show', y > 500);
        if (waFloat) waFloat.classList.toggle('show', y > 300);

        if (processLine) {
            const r = processLine.getBoundingClientRect();
            const p = clamp((innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.25), 0, 1);
            processLine.style.setProperty('--p', p);
            steps.forEach((s, i) => s.classList.toggle('lit',
                p >= (i / (steps.length - 1)) * 0.98 || (innerWidth <= 860 && s.getBoundingClientRect().top < innerHeight * 0.7)));
        }
        // words light up one by one as the paragraph scrolls through the screen
        scrubs().forEach(el => {
            const r = el.getBoundingClientRect();
            const p = clamp((innerHeight * 0.9 - r.top) / (r.height + innerHeight * 0.35), 0, 1);
            const words = el.querySelectorAll('.w');
            const n = Math.round(p * words.length);
            words.forEach((w, i) => w.classList.toggle('on', i < n));
        });
        if (bignum) bignum.style.transform = `translateY(${y * 0.35}px)`;
        ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------------- Scroll reveal & counters ---------------- */
let revealObs;
function initReveal() {
    revealObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    $$('.reveal').forEach(el => revealObs.observe(el));

    const counterObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const el = e.target, target = +el.dataset.target;
            if (reduceMotion) el.textContent = target;
            else animateValue(0, target, 1800, v => el.textContent = Math.round(v), null, k => 1 - Math.pow(1 - k, 3));
            counterObs.unobserve(el);
        });
    }, { threshold: 0.6 });
    $$('.counter').forEach(c => counterObs.observe(c));
}

/* ---------------- Marquee: always moving, speeds up & leans with your scroll ---------------- */
function initMarquee() {
    const track = $('.marquee-track');
    if (!track || reduceMotion) return;
    track.classList.add('js');
    let x = 0, v = 0, lastY = scrollY, half = track.scrollWidth / 2, visible = true;
    window.addEventListener('resize', () => { half = track.scrollWidth / 2; });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(track.parentElement);
    (function loop() {
        const dy = scrollY - lastY; lastY = scrollY;
        v += (dy - v) * 0.12;
        if (visible) {
            const dir = document.documentElement.dir === 'rtl' ? 1 : -1;
            x += dir * (0.8 + Math.min(Math.abs(v) * 0.6, 30));
            x = ((x % half) - half) % half;
            const skew = clamp(-v * 0.35, -14, 14);
            track.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`;
        }
        requestAnimationFrame(loop);
    })();
}

/* ---------------- Hover effects (mouse only): card tilt + spotlight, hero glow ---------------- */
function initPointer() {
    if (!finePointer || reduceMotion) return;
    $$('.tilt').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
            card.style.setProperty('--x', `${x * 100}%`);
            card.style.setProperty('--y', `${y * 100}%`);
            card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-8px)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
    const hero = $('.hero');
    const glow = $('.hero-glow');
    if (hero && glow) hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        glow.style.setProperty('--mx', `${(e.clientX - r.width / 2) * 0.15}px`);
        glow.style.setProperty('--my', `${(e.clientY - r.top - r.height / 2) * 0.15}px`);
    });
}

/* ---------------- Running camera timecodes (hero HUD, video page) ---------------- */
function initTimecodes() {
    const els = $$('.timecode');
    if (!els.length) return;
    const t0 = performance.now();
    const pad = n => String(n).padStart(2, '0');
    setInterval(() => {
        const ms = performance.now() - t0, f = Math.floor(ms / 1000 * 25);
        const s = Math.floor(f / 25), tc = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f % 25)}`;
        els.forEach(el => el.textContent = tc);
    }, 40);
}

/* ---------------- Gold particle field (hero) ---------------- */
function initParticles() {
    const canvas = $('#particles');
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    let w, h, dpr, parts = [], mouse = { x: -9999, y: -9999 }, running = true;
    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = hero.clientWidth; h = hero.clientHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.round(Math.min(90, (w * h) / 16000));
        parts = Array.from({ length: count }, () => ({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3,
            r: Math.random() * 1.6 + .4, a: Math.random() * .5 + .2
        }));
    }
    hero.addEventListener('mousemove', e => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener('mouseleave', () => { mouse.x = mouse.y = -9999; });
    new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was) draw(); }).observe(hero);
    function draw() {
        if (!running) return;
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < parts.length; i++) {
            const p = parts[i];
            const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
            if (d < 120 && d > 0) { p.vx += dx / d * .05; p.vy += dy / d * .05; }
            p.vx *= .99; p.vy *= .99;
            p.x += p.vx + .02; p.y += p.vy - .05;
            if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
            if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(232, 194, 127, ${p.a})`; ctx.fill();
            for (let j = i + 1; j < parts.length; j++) {
                const q = parts[j], dd = Math.hypot(p.x - q.x, p.y - q.y);
                if (dd < 110) {
                    ctx.strokeStyle = `rgba(196, 146, 76, ${(1 - dd / 110) * .18})`;
                    ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }
    window.addEventListener('resize', resize);
    resize();
    draw();
}

/* ---------------- About section shutter that breathes ---------------- */
function initAboutShutter() {
    const g = $('#aboutShutter');
    if (!g) return;
    const sh = makeShutter(g, 36, false);
    sh.setOpen(10);
    if (reduceMotion) return;
    let visible = false;
    const t0 = performance.now();
    new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) loop(); }).observe(g.closest('svg'));
    function loop() {
        if (!visible) return;
        const t = (performance.now() - t0) / 1000;
        sh.setOpen(13 + Math.sin(t * 1.1) * 9, Math.sin(t * 0.55) * 0.5);
        requestAnimationFrame(loop);
    }
}

/* ---------------- Service pages ---------------- */
let svcBuilt = false;
function renderService(lang) {
    const slug = document.body.dataset.service;
    if (!slug || !window.SERVICES) return;
    const list = window.SERVICES;
    const idx = list.findIndex(s => s.slug === slug);
    const s = list[idx], t = s.t[lang] || s.t.en;

    if (!svcBuilt) {
        svcBuilt = true;
        document.body.style.setProperty('--accent', s.accent);
        $('#spVisual').innerHTML = s.visual;
        $('#spFeatures').innerHTML = t.f.map((_, i) => `
            <article class="feat reveal tilt" style="--d:${(i % 3) * 0.08}s">
                <span class="vf" aria-hidden="true"></span>
                <span class="feat-num">0${i + 1}</span>
                <div class="feat-icon"><i class="fas ${s.featIcons[i]}"></i></div>
                <h3></h3><p></p>
            </article>`).join('');
        const others = list.map((o, i) => ({ o, i })).filter(x => x.i !== idx);
        $('#spOthers').innerHTML = others.map(({ o, i }) => `
            <li class="reveal" style="--d:${0}s"><a class="other-row" href="${o.slug}.html" style="--c:${o.accent}">
                <span class="o-num">0${i + 1}</span>
                <span class="o-icon"><i class="fas ${o.icon}"></i></span>
                <span class="o-name" data-slug="${o.slug}"></span>
                <i class="fas fa-arrow-right o-arrow"></i>
            </a></li>`).join('');
        initVisual(slug);
    }
    $('#spTitle').textContent = t.name;
    $('#spTagline').textContent = t.tagline;
    $('#spIntro').textContent = t.intro;
    $$('#spFeatures .feat').forEach((el, i) => {
        el.querySelector('h3').textContent = t.f[i][0];
        el.querySelector('p').textContent = t.f[i][1];
    });
    $$('#spOthers .o-name').forEach(el => {
        const o = list.find(x => x.slug === el.dataset.slug);
        el.textContent = (o.t[lang] || o.t.en).name;
    });
    document.title = `${t.name} | Iconic Türkiye`;
}

function initVisual(slug) {
    if (reduceMotion) return;
    const root = $('#spVisual');
    if (slug === 'social-media') {
        const box = root.querySelector('.vs-hearts');
        const likes = root.querySelector('.vs-likes');
        let n = 12480;
        setInterval(() => {
            const h = document.createElement('i');
            h.className = 'fas fa-heart vs-heart';
            h.style.left = (55 + Math.random() * 35) + '%';
            h.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
            h.style.setProperty('--s', (0.7 + Math.random() * 0.9).toFixed(2));
            box.appendChild(h);
            h.addEventListener('animationend', () => h.remove());
            n += Math.floor(Math.random() * 7) + 1;
            likes.textContent = n.toLocaleString('en-US');
        }, 520);
    }
    if (slug === 'branding') {
        const fonts = [['Poppins', 'Poppins'], ['Georgia, serif', 'Serif'], ['"Courier New", monospace', 'Mono'], ['Cairo, sans-serif', 'Cairo'], ['Impact, sans-serif', 'Display'], ['"Brush Script MT", cursive', 'Script']];
        const aa = root.querySelector('.vb-aa'), name = root.querySelector('.vb-font');
        let i = 0;
        setInterval(() => {
            i = (i + 1) % fonts.length;
            aa.classList.add('swap');
            setTimeout(() => { aa.style.fontFamily = fonts[i][0]; name.textContent = fonts[i][1]; aa.classList.remove('swap'); }, 250);
        }, 1600);
    }
    if (slug === 'web') {
        const code = root.querySelector('.vw-code');
        const lines = [
            '<span class="k">&lt;header&gt;</span>', '  <span class="t">&lt;nav</span> <span class="a">class</span>=<span class="s">"menu"</span><span class="t">/&gt;</span>',
            '<span class="k">&lt;/header&gt;</span>', '<span class="k">&lt;section</span> <span class="a">id</span>=<span class="s">"hero"</span><span class="k">&gt;</span>',
            '  <span class="t">&lt;h1&gt;</span>Your brand<span class="t">&lt;/h1&gt;</span>', '  <span class="t">&lt;button&gt;</span>Buy now<span class="t">&lt;/button&gt;</span>',
            '<span class="k">&lt;/section&gt;</span>', '<span class="c">// cards.grid(3)</span>', '<span class="a">render</span>(<span class="s">products</span>);'
        ];
        let li = 0;
        const tick = () => {
            if (li === 0) { code.innerHTML = ''; root.querySelector('.v-web').className = 'v v-web'; }
            if (li < lines.length) {
                const div = document.createElement('div');
                div.className = 'ln'; div.innerHTML = lines[li];
                code.appendChild(div);
                li++;
                root.querySelector('.v-web').classList.add('st' + li);
                setTimeout(tick, 420);
            } else { li = 0; setTimeout(tick, 2600); }
        };
        tick();
    }
    if (slug === 'ads') {
        const roas = root.querySelector('.vd-roas');
        const run = () => animateValue(1, 4.8, 2600, v => roas.textContent = v.toFixed(1) + 'x', () => setTimeout(run, 2400));
        run();
    }
}

/* ---------------- Language switch: pill slides, text pulls out of / back into focus ---------------- */
let pillReady = false;
function positionLangPill() {
    const sw = $('.language-switcher'), pill = $('.lang-pill'), btn = $('.lang-btn.active');
    if (!sw || !pill || !btn) return;
    sw.classList.add('has-pill');
    if (!pillReady) pill.classList.add('no-anim');
    pill.style.left = btn.offsetLeft + 'px';
    pill.style.width = btn.offsetWidth + 'px';
    if (!pillReady) { void pill.offsetWidth; pill.classList.remove('no-anim'); pillReady = true; }
}

let langBusy = false;
function switchLang(lang) {
    if (lang === currentLang || langBusy) return;
    if (reduceMotion) { setLang(lang); return; }
    langBusy = true;
    const body = document.body;
    // a soft light flare sweeps across in the reading direction of the new language
    const flare = document.createElement('div');
    flare.className = 'lang-flare';
    body.appendChild(flare);
    flare.addEventListener('animationend', () => flare.remove());
    body.classList.add('lang-fx', 'lang-out');
    // slide the pill right away, before the text swaps
    const target = $(`.lang-btn[data-lang="${lang}"]`), pill = $('.lang-pill');
    if (target && pill) { pill.style.left = target.offsetLeft + 'px'; pill.style.width = target.offsetWidth + 'px'; }
    setTimeout(() => {
        setLang(lang);
        body.classList.remove('lang-out');
        body.classList.add('lang-in');
        setTimeout(() => { body.classList.remove('lang-in', 'lang-fx'); langBusy = false; }, 560);
    }, 260);
}

/* ---------------- Light / dark theme ---------------- */
function applyTheme(theme) {
    const root = document.documentElement;
    if (theme === 'light') root.dataset.theme = 'light'; else delete root.dataset.theme;
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'light' ? '#f6f1e8' : '#0a0806';
    try { localStorage.setItem('iconic-theme', theme); } catch (e) {}
}

function initTheme() {
    const btn = $('.theme-toggle');
    if (!btn) return;
    applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
    btn.addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
        const r = btn.getBoundingClientRect();
        const x = r.left + r.width / 2, y = r.top + r.height / 2;

        if (reduceMotion || !document.startViewTransition) {
            document.documentElement.classList.add('theme-fade');
            applyTheme(next);
            setTimeout(() => document.documentElement.classList.remove('theme-fade'), 650);
            return;
        }
        // The new theme opens through a rotating hexagon — the same shutter shape as the logo
        const vt = document.startViewTransition(() => applyTheme(next));
        vt.ready.then(() => {
            const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
            const R = far / Math.cos(Math.PI / 6) * 1.05;             // hexagon must fully cover the screen
            const hex = (rad, rot) => 'polygon(' + Array.from({ length: 6 }, (_, i) => {
                const a = (i / 6) * Math.PI * 2 + rot;
                return `${(x + rad * Math.cos(a)).toFixed(1)}px ${(y + rad * Math.sin(a)).toFixed(1)}px`;
            }).join(', ') + ')';
            const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
            const frames = Array.from({ length: 25 }, (_, i) => {
                const k = i / 24, e = ease(k);
                return { clipPath: hex(Math.max(0.5, R * e), (1 - e) * -Math.PI * 0.9) };
            });
            document.documentElement.animate(frames, { duration: 950, easing: 'linear', pseudoElement: '::view-transition-new(root)' });
        });
    });
}

/* ---------------- Boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
    const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
    setLang(detectLang());
    initPageShutter();
    initLinks();
    initWaModal();
    initNav();
    initReveal();
    initMarquee();
    initPointer();
    initTimecodes();
    initParticles();
    initAboutShutter();
    initTheme();
    window.addEventListener('resize', positionLangPill);
    if (document.fonts) document.fonts.ready.then(positionLangPill);
});
