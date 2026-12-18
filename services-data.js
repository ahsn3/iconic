/* ==========================================================
   ICONIC TÜRKİYE — service pages content (TR / EN / AR)
   Order here = order on the home page (01 … 06).
   ========================================================== */
window.SERVICES = [
{
    slug: 'social-media', icon: 'fa-hashtag', accent: '#e1306c',
    featIcons: ['fa-magnifying-glass-chart', 'fa-calendar-days', 'fa-wand-magic-sparkles', 'fa-comments', 'fa-user-group', 'fa-chart-line'],
    t: {
        en: { name: 'Social Media Marketing', tagline: 'We run your feed like a brand, not a bulletin board.',
            intro: 'From strategy to daily posting, we plan, create and manage content that builds a real community around your brand — and turns followers into customers.',
            f: [['Strategy & audit', 'We study your audience, competitors and current accounts.'], ['Content calendar', 'A monthly plan of posts, reels and stories, approved before it goes live.'], ['Content creation', 'Designs, captions, reels and stories made in-house.'], ['Community management', 'Comments and DMs answered in your brand voice.'], ['Influencer collaborations', 'We find and manage creators who fit your brand.'], ['Monthly reports', 'Reach, engagement, growth and next steps — in clear numbers.']] },
        tr: { name: 'Sosyal Medya Yönetimi', tagline: 'Hesabınızı ilan panosu gibi değil, bir marka gibi yönetiyoruz.',
            intro: 'Stratejiden günlük paylaşımlara kadar; markanızın etrafında gerçek bir topluluk kuran ve takipçileri müşteriye dönüştüren içerikleri planlıyor, üretiyor ve yönetiyoruz.',
            f: [['Strateji & analiz', 'Kitlenizi, rakiplerinizi ve mevcut hesaplarınızı inceliyoruz.'], ['İçerik takvimi', 'Yayına girmeden önce onaylanan aylık gönderi, reels ve hikâye planı.'], ['İçerik üretimi', 'Tasarımlar, metinler, reels ve hikâyeler ekibimizden.'], ['Topluluk yönetimi', 'Yorumlar ve mesajlar markanızın diliyle yanıtlanır.'], ['Influencer işbirlikleri', 'Markanıza uygun içerik üreticilerini bulup yönetiyoruz.'], ['Aylık raporlar', 'Erişim, etkileşim, büyüme ve sonraki adımlar — net rakamlarla.']] },
        ar: { name: 'التسويق عبر السوشيال ميديا', tagline: 'ندير حساباتك كعلامة تجارية، لا كلوحة إعلانات.',
            intro: 'من الاستراتيجية إلى النشر اليومي، نخطط وننتج وندير محتوى يبني مجتمعاً حقيقياً حول علامتك ويحوّل المتابعين إلى عملاء.',
            f: [['الاستراتيجية والتحليل', 'ندرس جمهورك ومنافسيك وحساباتك الحالية.'], ['خطة المحتوى', 'خطة شهرية للمنشورات والريلز والستوري تُعتمد قبل النشر.'], ['صناعة المحتوى', 'تصاميم ونصوص وريلز وستوري من فريقنا.'], ['إدارة المجتمع', 'الرد على التعليقات والرسائل بصوت علامتك.'], ['التعاون مع المؤثرين', 'نختار صناع المحتوى المناسبين وندير التعاون.'], ['تقارير شهرية', 'الوصول والتفاعل والنمو والخطوة التالية بأرقام واضحة.']] }
    },
    visual: `
<div class="v v-social">
  <div class="vs-phone">
    <div class="vs-notch"></div>
    <div class="vs-top"><span class="vs-logo">iconic</span><i class="far fa-heart"></i></div>
    <div class="vs-stories"><span></span><span></span><span></span><span></span><span></span></div>
    <div class="vs-feed"><div class="vs-feed-track">
      ${[1,2,3,4,1,2,3,4].map(n => `<div class="vs-post"><div class="vs-head"><span class="vs-av g${n}"></span><span class="vs-line"></span></div><div class="vs-img g${n}"><i class="fas fa-heart vs-pop"></i></div><div class="vs-act"><i class="fas fa-heart"></i><i class="far fa-comment"></i><i class="far fa-paper-plane"></i><i class="far fa-bookmark"></i></div><span class="vs-line short"></span></div>`).join('')}
    </div></div>
  </div>
  <div class="vs-chip c1"><i class="fas fa-heart"></i> <b class="vs-likes">12,480</b></div>
  <div class="vs-chip c2"><i class="fas fa-user-plus"></i> +318</div>
  <div class="vs-chip c3"><i class="fas fa-comment"></i> 96</div>
  <div class="vs-hearts"></div>
</div>`
},
{
    slug: 'branding', icon: 'fa-pen-nib', accent: '#9b7bff',
    featIcons: ['fa-pen-nib', 'fa-palette', 'fa-book-open', 'fa-layer-group', 'fa-box-open', 'fa-arrows-rotate'],
    t: {
        en: { name: 'Branding & Graphic Design', tagline: 'A face people remember at first glance.',
            intro: 'We build identities from the ground up — logo, colours, typography and every touchpoint — so your brand looks consistent and confident everywhere it appears.',
            f: [['Logo design', 'Distinctive marks, with several concepts and revisions.'], ['Visual identity', 'Colour palette, typography and graphic language.'], ['Brand guidelines', 'A clear book so everyone uses your brand correctly.'], ['Social media kit', 'Templates for posts, stories and highlight covers.'], ['Print & packaging', 'Business cards, menus, brochures, labels and packaging.'], ['Rebranding', 'Refreshing your brand without losing what works.']] },
        tr: { name: 'Marka & Grafik Tasarım', tagline: 'İlk bakışta akılda kalan bir yüz.',
            intro: 'Logo, renkler, tipografi ve tüm temas noktalarıyla kimliğinizi sıfırdan kuruyoruz; markanız göründüğü her yerde tutarlı ve güçlü durur.',
            f: [['Logo tasarımı', 'Farklı konseptler ve revizyonlarla özgün işaretler.'], ['Kurumsal kimlik', 'Renk paleti, tipografi ve görsel dil.'], ['Marka kılavuzu', 'Markanızın doğru kullanılması için net bir rehber.'], ['Sosyal medya kiti', 'Gönderi, hikâye ve öne çıkan kapakları için şablonlar.'], ['Baskı & ambalaj', 'Kartvizit, menü, broşür, etiket ve ambalaj.'], ['Yeniden markalama', 'İşe yarayanı kaybetmeden markanızı tazeliyoruz.']] },
        ar: { name: 'الهوية والتصميم الجرافيكي', tagline: 'وجه يتذكره الناس من النظرة الأولى.',
            intro: 'نبني هويتك من الصفر — الشعار والألوان والخطوط وكل نقطة تواصل — لتظهر علامتك متناسقة وواثقة في كل مكان.',
            f: [['تصميم الشعار', 'شعارات مميزة مع عدة أفكار وتعديلات.'], ['الهوية البصرية', 'لوحة الألوان والخطوط واللغة البصرية.'], ['دليل الهوية', 'مرجع واضح لاستخدام علامتك بشكل صحيح.'], ['حزمة السوشيال ميديا', 'قوالب للمنشورات والستوري وأغلفة الهايلايت.'], ['المطبوعات والتغليف', 'كروت، منيو، بروشورات، ملصقات وتغليف.'], ['إعادة الهوية', 'تجديد علامتك دون خسارة ما ينجح فيها.']] }
    },
    visual: `
<div class="v v-brand">
  <div class="vb-board">
    <svg class="vb-mark" viewBox="0 0 200 200">
      <g class="vb-guides">
        <circle cx="100" cy="100" r="80"/><circle cx="100" cy="100" r="50"/><circle cx="70" cy="80" r="30"/><circle cx="130" cy="120" r="30"/>
        <line x1="0" y1="100" x2="200" y2="100"/><line x1="100" y1="0" x2="100" y2="200"/><line x1="20" y1="20" x2="180" y2="180"/>
      </g>
      <path class="vb-draw" d="M100 30 L160 100 L100 170 L40 100 Z"/>
      <path class="vb-draw d2" d="M100 62 L128 100 L100 138 L72 100 Z"/>
      <circle class="vb-draw d3" cx="100" cy="100" r="9"/>
    </svg>
    <span class="vb-handle h1"></span><span class="vb-handle h2"></span><span class="vb-handle h3"></span><span class="vb-handle h4"></span>
  </div>
  <div class="vb-swatches"><span style="--c:#c4924c">#C4924C</span><span style="--c:#0a0806">#0A0806</span><span style="--c:#f5f1ea">#F5F1EA</span><span style="--c:#9b7bff">#9B7BFF</span></div>
  <div class="vb-type"><span class="vb-aa">Aa</span><span class="vb-font">Poppins</span></div>
</div>`
},
{
    slug: 'video', icon: 'fa-clapperboard', accent: '#ff4d4d',
    featIcons: ['fa-lightbulb', 'fa-video', 'fa-mobile-screen-button', 'fa-film', 'fa-shapes', 'fa-sliders'],
    t: {
        en: { name: 'Video Production & Editing', tagline: 'Stories that stop the scroll.',
            intro: 'Concept, shoot, edit, colour and sound — we produce reels, commercials and brand films that look cinematic and perform on every platform.',
            f: [['Concept & script', 'Ideas and storyboards built around your goal.'], ['Filming', 'Professional cameras, lighting, drones and crew.'], ['Reels & short-form', 'Vertical edits made for Instagram trends.'], ['Commercials', 'Ads and brand films with cinematic quality.'], ['Motion graphics', 'Animated titles, logos and explainers.'], ['Colour & sound', 'Colour grading, music and sound design.']] },
        tr: { name: 'Video Prodüksiyon & Kurgu', tagline: 'Kaydırmayı durduran hikâyeler.',
            intro: 'Konsept, çekim, kurgu, renk ve ses — sinematik görünen ve her platformda performans gösteren reels, reklam ve marka filmleri üretiyoruz.',
            f: [['Konsept & senaryo', 'Hedefinize göre fikir ve storyboard.'], ['Çekim', 'Profesyonel kamera, ışık, drone ve ekip.'], ['Reels & kısa video', 'Instagram trendlerine uygun dikey kurgular.'], ['Reklam filmleri', 'Sinematik kalitede reklam ve marka filmleri.'], ['Motion graphics', 'Animasyonlu başlıklar, logolar ve anlatım videoları.'], ['Renk & ses', 'Renk düzenleme, müzik ve ses tasarımı.']] },
        ar: { name: 'إنتاج ومونتاج الفيديو', tagline: 'قصص توقف التمرير.',
            intro: 'الفكرة، التصوير، المونتاج، الألوان والصوت — ننتج ريلز وإعلانات وأفلاماً للعلامات بجودة سينمائية تنجح على كل منصة.',
            f: [['الفكرة والسيناريو', 'أفكار وستوري بورد مبنية على هدفك.'], ['التصوير', 'كاميرات احترافية وإضاءة ودرون وفريق عمل.'], ['ريلز وفيديو قصير', 'مونتاج عمودي يواكب ترندات إنستغرام.'], ['الإعلانات', 'إعلانات وأفلام للعلامات بجودة سينمائية.'], ['موشن جرافيك', 'عناوين وشعارات متحركة وفيديوهات شرح.'], ['الألوان والصوت', 'تصحيح الألوان والموسيقى وتصميم الصوت.']] }
    },
    visual: `
<div class="v v-video">
  <div class="vv-frame">
    <div class="vv-scene"><span class="vv-sun"></span><span class="vv-hill h1"></span><span class="vv-hill h2"></span><span class="vv-bird"></span></div>
    <span class="vv-c tl"></span><span class="vv-c tr"></span><span class="vv-c bl"></span><span class="vv-c br"></span>
    <div class="vv-rec"><span class="rec-dot"></span>REC <span class="timecode">00:00:00:00</span></div>
    <div class="vv-meta">4K · 60fps · f/1.8</div>
    <div class="vv-focus"></div>
    <div class="vv-battery"><i class="fas fa-battery-three-quarters"></i></div>
  </div>
  <div class="vv-timeline">
    <div class="vv-track"><span style="--w:28%;--c:#ff4d4d"></span><span style="--w:18%;--c:#c4924c"></span><span style="--w:34%;--c:#ff4d4d"></span><span style="--w:20%;--c:#e8c27f"></span></div>
    <div class="vv-track"><span style="--w:40%;--c:#6fd3ff"></span><span style="--w:25%;--c:#9b7bff"></span><span style="--w:35%;--c:#6fd3ff"></span></div>
    <div class="vv-wave">${Array.from({length: 48}, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
    <div class="vv-playhead"></div>
  </div>
</div>`
},
{
    slug: 'web', icon: 'fa-code', accent: '#4da3ff',
    featIcons: ['fa-object-group', 'fa-code', 'fa-cart-shopping', 'fa-magnifying-glass', 'fa-language', 'fa-server'],
    t: {
        en: { name: 'Website Development', tagline: 'Websites that work as hard as you do.',
            intro: 'We design and build fast, responsive websites and online stores — easy to manage, ready for Google, and designed to turn visitors into customers.',
            f: [['UI/UX design', 'Layouts designed around your customer\'s journey.'], ['Custom development', 'Clean code, fast loading, every screen size.'], ['E-commerce', 'Online stores with payments, shipping and stock.'], ['SEO', 'Built to be found on Google from day one.'], ['Multi-language', 'Turkish, English, Arabic and more.'], ['Hosting & care', 'Domain, hosting, updates and support.']] },
        tr: { name: 'Web Sitesi Geliştirme', tagline: 'Sizin kadar çalışkan web siteleri.',
            intro: 'Hızlı, mobil uyumlu web siteleri ve e-ticaret mağazaları tasarlayıp geliştiriyoruz — yönetimi kolay, Google\'a hazır ve ziyaretçiyi müşteriye dönüştürmek için tasarlanmış.',
            f: [['UI/UX tasarım', 'Müşterinizin yolculuğuna göre tasarlanmış arayüzler.'], ['Özel geliştirme', 'Temiz kod, hızlı açılış, her ekran boyutu.'], ['E-ticaret', 'Ödeme, kargo ve stok yönetimli online mağazalar.'], ['SEO', 'İlk günden Google\'da bulunmak için hazır.'], ['Çoklu dil', 'Türkçe, İngilizce, Arapça ve fazlası.'], ['Barındırma & bakım', 'Alan adı, hosting, güncelleme ve destek.']] },
        ar: { name: 'تطوير المواقع', tagline: 'مواقع سريعة وأنيقة تعمل لأجلك على مدار الساعة.',
            intro: 'نصمم ونبني مواقع ومتاجر إلكترونية سريعة ومتجاوبة — سهلة الإدارة، جاهزة لجوجل، ومصممة لتحويل الزوار إلى عملاء.',
            f: [['تصميم UI/UX', 'واجهات مصممة حول رحلة عميلك.'], ['برمجة مخصصة', 'كود نظيف وتحميل سريع ولكل الشاشات.'], ['المتاجر الإلكترونية', 'متاجر مع الدفع والشحن وإدارة المخزون.'], ['تحسين محركات البحث', 'جاهز للظهور على جوجل من اليوم الأول.'], ['تعدد اللغات', 'التركية والإنجليزية والعربية وغيرها.'], ['الاستضافة والدعم', 'الدومين والاستضافة والتحديثات والدعم.']] }
    },
    visual: `
<div class="v v-web">
  <div class="vw-browser">
    <div class="vw-bar"><span></span><span></span><span></span><div class="vw-url"><i class="fas fa-lock"></i> yourbrand.com</div></div>
    <div class="vw-body">
      <pre class="vw-code"></pre>
      <div class="vw-preview">
        <div class="vw-b vw-nav"><i></i><i></i><i></i></div>
        <div class="vw-b vw-hero"><i></i><i class="s"></i><b></b></div>
        <div class="vw-b vw-cards"><i></i><i></i><i></i></div>
        <div class="vw-cursor"><i class="fas fa-arrow-pointer"></i></div>
      </div>
    </div>
  </div>
  <div class="vw-score"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15"/><circle class="arc" cx="18" cy="18" r="15"/></svg><b>100</b><small>Speed</small></div>
</div>`
},
{
    slug: 'apps', icon: 'fa-mobile-screen', accent: '#3ddc84',
    featIcons: ['fa-diagram-project', 'fa-swatchbook', 'fa-mobile-screen', 'fa-database', 'fa-store', 'fa-screwdriver-wrench'],
    t: {
        en: { name: 'iOS & Android Apps', tagline: 'Your brand, one tap away.',
            intro: 'From idea to App Store, we design and develop mobile apps that feel smooth, look beautiful and keep users coming back.',
            f: [['Product planning', 'Features, user flows and a clear roadmap.'], ['App design', 'Interfaces users understand instantly.'], ['iOS & Android', 'Native or cross-platform — whatever fits best.'], ['Backend & APIs', 'Accounts, databases, payments and notifications.'], ['Store launch', 'App Store and Google Play publishing and optimisation.'], ['Maintenance', 'Updates, fixes and new features after launch.']] },
        tr: { name: 'iOS & Android Uygulamalar', tagline: 'Markanız bir dokunuş uzağınızda.',
            intro: 'Fikirden App Store\'a kadar; akıcı, şık ve kullanıcıları tekrar tekrar geri getiren mobil uygulamalar tasarlıyor ve geliştiriyoruz.',
            f: [['Ürün planlama', 'Özellikler, kullanıcı akışları ve net bir yol haritası.'], ['Uygulama tasarımı', 'Kullanıcıların anında anladığı arayüzler.'], ['iOS & Android', 'Native ya da cross-platform, ihtiyaca göre.'], ['Backend & API', 'Üyelik, veritabanı, ödeme ve bildirimler.'], ['Mağaza yayını', 'App Store ve Google Play yayını ve optimizasyonu.'], ['Bakım', 'Yayın sonrası güncellemeler, düzeltmeler ve yeni özellikler.']] },
        ar: { name: 'تطبيقات iOS و Android', tagline: 'علامتك على بعد لمسة.',
            intro: 'من الفكرة حتى المتجر، نصمم ونطور تطبيقات سلسة وجميلة تجعل المستخدمين يعودون دائماً.',
            f: [['تخطيط المنتج', 'المزايا ومسارات المستخدم وخارطة طريق واضحة.'], ['تصميم التطبيق', 'واجهات يفهمها المستخدم فوراً.'], ['iOS و Android', 'أصلية أو متعددة المنصات حسب الحاجة.'], ['الخوادم والـ API', 'الحسابات وقواعد البيانات والدفع والإشعارات.'], ['النشر على المتاجر', 'النشر والتحسين على App Store و Google Play.'], ['الصيانة', 'تحديثات وإصلاحات ومزايا جديدة بعد الإطلاق.']] }
    },
    visual: `
<div class="v v-apps">
  <div class="va-phone back"><div class="va-screen va-s-list"><i></i><i></i><i></i><i></i></div></div>
  <div class="va-phone front">
    <div class="va-notch"></div>
    <div class="va-slides">
      <div class="va-screen va-s1"><div class="va-hero"></div><div class="va-row"><i></i><i></i></div><div class="va-row"><i></i><i></i></div></div>
      <div class="va-screen va-s2"><div class="va-avatar"></div><i class="va-l"></i><i class="va-l s"></i><div class="va-grid"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
      <div class="va-screen va-s3"><div class="va-card"></div><i class="va-l"></i><i class="va-l s"></i><div class="va-pay"><i class="fas fa-check"></i></div></div>
    </div>
    <div class="va-dots"><i></i><i></i><i></i></div>
  </div>
  <div class="va-notif"><span class="va-ic"></span><div><b>Iconic App</b><small>Your order is on the way 🚀</small></div></div>
  <div class="va-store"><i class="fab fa-apple"></i><i class="fab fa-google-play"></i><span>★★★★★</span></div>
</div>`
},
{
    slug: 'ads', icon: 'fa-bullseye', accent: '#ff9f43',
    featIcons: ['fa-chess', 'fa-crosshairs', 'fa-image', 'fa-flask', 'fa-code-branch', 'fa-file-invoice'],
    t: {
        en: { name: 'Ads & Performance', tagline: 'Every lira spent, measured.',
            intro: 'We plan, launch and optimise paid campaigns on Meta and Google — reaching the right people and reporting results you can actually read.',
            f: [['Campaign strategy', 'Goals, budget and funnel planned before spending.'], ['Audience targeting', 'Interests, lookalikes and retargeting done right.'], ['Ad creatives', 'Visuals and videos designed to convert.'], ['A/B testing', 'We test, learn and scale the winners.'], ['Tracking setup', 'Pixel, conversions and analytics set up properly.'], ['Clear reporting', 'ROAS, cost per lead and next steps every month.']] },
        tr: { name: 'Reklam & Performans', tagline: 'Harcanan her lira ölçülür.',
            intro: 'Meta ve Google\'da reklam kampanyalarını planlıyor, yayınlıyor ve optimize ediyoruz — doğru kişilere ulaşıp anlaşılır sonuçlar raporluyoruz.',
            f: [['Kampanya stratejisi', 'Harcamadan önce hedef, bütçe ve funnel planı.'], ['Hedef kitle', 'İlgi alanları, benzer kitleler ve yeniden hedefleme.'], ['Reklam kreatifleri', 'Dönüşüm için tasarlanmış görseller ve videolar.'], ['A/B testleri', 'Test ediyor, öğreniyor ve kazananları büyütüyoruz.'], ['Ölçüm kurulumu', 'Pixel, dönüşümler ve analitik doğru kurulur.'], ['Net raporlama', 'Her ay ROAS, lead başı maliyet ve sonraki adımlar.']] },
        ar: { name: 'الإعلانات والأداء', tagline: 'كل ليرة تُصرف، تُقاس.',
            intro: 'نخطط ونطلق ونحسّن الحملات الممولة على Meta و Google — نصل إلى الأشخاص المناسبين ونقدم نتائج تفهمها.',
            f: [['استراتيجية الحملة', 'الأهداف والميزانية والقمع قبل الإنفاق.'], ['استهداف الجمهور', 'الاهتمامات والجماهير المشابهة وإعادة الاستهداف.'], ['تصاميم الإعلانات', 'صور وفيديوهات مصممة للتحويل.'], ['اختبارات A/B', 'نختبر ونتعلم ونكبّر الأفضل.'], ['إعداد التتبع', 'البكسل والتحويلات والتحليلات بشكل صحيح.'], ['تقارير واضحة', 'العائد وتكلفة العميل والخطوة التالية كل شهر.']] }
    },
    visual: `
<div class="v v-ads">
  <div class="vd-radar">
    <span class="vd-ring r1"></span><span class="vd-ring r2"></span><span class="vd-ring r3"></span>
    <span class="vd-sweep"></span>
    ${[[22,30],[68,24],[75,62],[35,70],[52,44],[18,55],[60,80],[82,40]].map(([x, y], i) => `<span class="vd-dot" style="left:${x}%;top:${y}%;--i:${i}"></span>`).join('')}
    <span class="vd-target"><i class="fas fa-crosshairs"></i></span>
  </div>
  <div class="vd-panel">
    <div class="vd-head"><span>ROAS</span><b class="vd-roas">4.8x</b></div>
    <div class="vd-bars">${[30,45,38,60,52,74,68,92].map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join('')}</div>
    <svg class="vd-line" viewBox="0 0 100 40" preserveAspectRatio="none"><polyline points="0,34 14,28 28,30 42,20 56,22 70,12 84,14 100,3"/></svg>
  </div>
</div>`
}
];
