/* ==========================================================
   ICONIC TÜRKİYE — interactions & animations
   ========================================================== */
const PHONE = '905013450175';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------------- Translations ---------------- */
const I18N = {
    en: {
        'nav.home': 'Home', 'nav.services': 'Services', 'nav.process': 'Process', 'nav.about': 'About', 'nav.contact': 'Contact',
        'hero.badge': 'Creative agency · Türkiye',
        'hero.title1': 'We make brands',
        'hero.words': ['iconic', 'viral', 'unforgettable', 'grow'],
        'hero.desc': 'Social media, design, video, websites and apps — crafted in Türkiye for brands that refuse to blend in.',
        'hero.cta1': 'Start your project', 'hero.cta2': 'Our services',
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
        'hero.cta1': 'Projene başla', 'hero.cta2': 'Hizmetlerimiz',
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
        'hero.cta1': 'ابدأ مشروعك', 'hero.cta2': 'خدماتنا',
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

let currentLang = 'en';
let rotatorTimer = null, rotatorRun = 0;

function detectLang() {
    const saved = localStorage.getItem('iconic-lang');
    if (saved && I18N[saved]) return saved;
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return I18N[nav] ? nav : 'en';
}

function setLang(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const val = dict[el.dataset.i18n];
        if (typeof val === 'string') el.textContent = val;
    });
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    document.querySelector('.cta-title .gold-text').textContent = CTA_WORD[lang];
    document.title = dict['meta.title'];

    // Prefilled WhatsApp message in the chosen language
    const wa = `https://wa.me/${PHONE}?text=${encodeURIComponent(dict['contact.waMsg'])}`;
    document.querySelectorAll('#waLink, #waFloat').forEach(a => a.href = wa);

    try { localStorage.setItem('iconic-lang', lang); } catch (e) {}
    startRotator();
}

/* ---------------- Rotating hero word ---------------- */
function startRotator() {
    const el = document.getElementById('rotator');
    const words = I18N[currentLang]['hero.words'];
    let i = 0;
    const run = ++rotatorRun;          // cancels pending swaps from a previous language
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
            void el.offsetWidth;            // restart transition
            el.classList.remove('in');
        }, 350);
    }, 2600);
}

/* ---------------- Camera shutter (like the logo's aperture) ----------------
   A gold disc with a dark hexagonal hole; each blade edge extends one side of
   the hexagon out to the rim, giving the pinwheel look. `setOpen(r)` changes
   the hole radius so the shutter really opens and closes. */
function makeShutter(g, R) {
    const NS = 'http://www.w3.org/2000/svg';
    const C = 50, N = 6;
    const mk = (tag, cls) => { const e = document.createElementNS(NS, tag); e.setAttribute('class', cls); g.appendChild(e); return e; };
    const disc = mk('circle', 'disc');
    disc.setAttribute('cx', C); disc.setAttribute('cy', C); disc.setAttribute('r', R);
    const hole = mk('polygon', 'hole');
    const edges = Array.from({ length: N }, () => mk('line', 'edge'));

    function setOpen(r) {
        r = Math.max(0.01, Math.min(R * 0.999, r));
        const pts = Array.from({ length: N }, (_, i) => {
            const a = (i / N) * Math.PI * 2 - Math.PI / 2;
            return [C + r * Math.cos(a), C + r * Math.sin(a)];
        });
        hole.setAttribute('points', pts.map(p => p.join(',')).join(' '));
        pts.forEach((p, i) => {
            const q = pts[(i + 1) % N];
            let dx = q[0] - p[0], dy = q[1] - p[1];
            const len = Math.hypot(dx, dy); dx /= len; dy /= len;
            // ray from q along (dx,dy) until it hits the rim
            const fx = q[0] - C, fy = q[1] - C;
            const b = fx * dx + fy * dy, c = fx * fx + fy * fy - R * R;
            const t = -b + Math.sqrt(b * b - c);
            const e = edges[i];
            e.setAttribute('x1', p[0]); e.setAttribute('y1', p[1]);
            e.setAttribute('x2', q[0] + dx * t); e.setAttribute('y2', q[1] + dy * t);
        });
    }
    return { setOpen };
}

function animateValue(from, to, dur, onUpdate, done) {
    const t0 = performance.now();
    const ease = k => 1 - Math.pow(1 - k, 4);
    (function step(now) {
        const k = Math.min(1, (now - t0) / dur);
        onUpdate(from + (to - from) * ease(k));
        if (k < 1) requestAnimationFrame(step); else if (done) done();
    })(t0);
}

function initAboutShutter() {
    const g = document.getElementById('aboutShutter');
    if (!g) return;
    const sh = makeShutter(g, 36);
    sh.setOpen(10);
    if (reduceMotion) return;
    // gently "breathe" open and closed while visible
    let visible = false, t0 = performance.now();
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(g.closest('svg'));
    function loop() {
        if (!visible) return;
        const t = (performance.now() - t0) / 1000;
        sh.setOpen(13 + Math.sin(t * 1.1) * 9);
        requestAnimationFrame(loop);
    }
}

/* ---------------- Preloader ---------------- */
function runPreloader() {
    const pre = document.querySelector('.preloader');
    const count = document.getElementById('loadCount');
    const shutter = makeShutter(document.getElementById('preShutter'), 44);
    shutter.setOpen(0);
    let n = 0;
    const finish = () => {
        count.textContent = '100';
        if (!reduceMotion) animateValue(14, 44, 650, r => shutter.setOpen(r));
        setTimeout(() => {
            pre.classList.add('done');
            document.body.classList.remove('is-loading');
            document.body.classList.add('loaded');
        }, reduceMotion ? 0 : 550);
    };
    if (reduceMotion) return finish();
    const tick = setInterval(() => {
        n = Math.min(100, n + Math.ceil(Math.random() * 9));
        count.textContent = n;
        shutter.setOpen(n * 0.14);
        if (n >= 100) { clearInterval(tick); finish(); }
    }, 28);
}

/* ---------------- Navigation ---------------- */
function initNav() {
    const hamburger = document.querySelector('.hamburger');
    const menu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        menu.classList.toggle('active');
        navbar.classList.remove('hide');
        document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });
    document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
        hamburger.classList.remove('active');
        menu.classList.remove('active');
        document.body.style.overflow = '';
    }));
    document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

    // Active link highlighting
    const links = [...document.querySelectorAll('.nav-link')];
    const sectionObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[id]').forEach(s => sectionObs.observe(s));

    // Scroll: navbar style, hide on scroll-down, progress bar, floating buttons, process line
    const progress = document.querySelector('.scroll-progress');
    const toTop = document.querySelector('.scroll-to-top');
    const waFloat = document.getElementById('waFloat');
    const processLine = document.querySelector('.process-line');
    const steps = [...document.querySelectorAll('.step')];
    let lastY = 0, ticking = false;

    const onScroll = () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - innerHeight;
        navbar.classList.toggle('scrolled', y > 40);
        navbar.classList.toggle('hide', y > lastY && y > 400 && !menu.classList.contains('active'));
        lastY = y;
        progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        toTop.classList.toggle('show', y > 500);
        waFloat.classList.toggle('show', y > 300);

        const r = processLine.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.25)));
        processLine.style.setProperty('--p', p);
        steps.forEach((s, i) => s.classList.toggle('lit', p >= (i / (steps.length - 1)) * 0.98 || (window.innerWidth <= 860 && s.getBoundingClientRect().top < innerHeight * 0.7)));
        ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    onScroll();
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------------- Scroll reveal & counters ---------------- */
function initReveal() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

    const counterObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const el = e.target, target = +el.dataset.target, dur = 1800, t0 = performance.now();
            const step = now => {
                const k = Math.min(1, (now - t0) / dur);
                el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
                if (k < 1) requestAnimationFrame(step);
            };
            reduceMotion ? (el.textContent = target) : requestAnimationFrame(step);
            counterObs.unobserve(el);
        });
    }, { threshold: 0.6 });
    document.querySelectorAll('.counter').forEach(c => counterObs.observe(c));
}

/* ---------------- Pointer effects: cursor, tilt, magnetic, glow ---------------- */
function initPointer() {
    if (!finePointer || reduceMotion) return;
    document.body.classList.add('has-cursor');
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });
    (function loop() {
        rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
        ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
        requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a, button, .service-card').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });

    // 3D tilt + spotlight
    document.querySelectorAll('.tilt').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
            card.style.setProperty('--x', `${x * 100}%`);
            card.style.setProperty('--y', `${y * 100}%`);
            card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-6px)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });

    // Magnetic buttons
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const r = btn.getBoundingClientRect();
            const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
            btn.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });

    // Hero glow follows mouse
    const hero = document.querySelector('.hero');
    const glow = document.querySelector('.hero-glow');
    hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        glow.style.setProperty('--mx', `${(e.clientX - r.width / 2) * 0.15}px`);
        glow.style.setProperty('--my', `${(e.clientY - r.top - r.height / 2) * 0.15}px`);
    });
}

/* ---------------- Gold particle field (hero) ---------------- */
function initParticles() {
    const canvas = document.getElementById('particles');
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
    new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) draw(); }).observe(hero);

    function draw() {
        if (!running) return;
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < parts.length; i++) {
            const p = parts[i];
            const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
            if (d < 120) { p.vx += dx / d * .05; p.vy += dy / d * .05; }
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
}

/* ---------------- Boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();
    setLang(detectLang());
    initNav();
    initReveal();
    initPointer();
    initParticles();
    initAboutShutter();
    runPreloader();
});
