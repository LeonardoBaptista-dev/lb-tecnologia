(function () {
  'use strict';

  var root = document.documentElement;

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* armazenamento indisponível */ }
  }

  /* ---------- Textos em inglês (o português está no HTML) ---------- */
  var EN = {
    skip: 'Skip to content',
    homeLabel: 'LB Tecnologia, home',
    navLabel: 'Sections',
    navProducts: 'Products',
    navServices: 'Services',
    navWork: 'Portfolio',
    navMethod: 'How we work',
    navContact: 'Contact',
    langShort: 'PT',
    langLabel: 'Ler em português',
    langAttr: 'pt-BR',

    badge: 'Software, app and systems development',
    heroTitle: 'From the problem <span>to a live&nbsp;product.</span>',
    pitch: 'LB Tecnologia builds its own products and develops custom AI-powered systems for companies that want technology tied to business results.',
    ctaTalk: 'Talk about a project',
    ctaProducts: 'See products',
    foundedBy: 'Founded by',
    shelfTitle: 'Platforms we built',
    shCp: 'IoT and AI to certify storage',
    live: 'Live',
    shBf: 'Film production management',
    shMa: 'Local real estate intelligence',
    shPl: 'Online school and corporate wellbeing',
    chipClient: 'Client',
    shGl: 'ERP for small businesses',
    shIas: 'Surf social network, web and app',
    shIar: 'Running social network, web and app',
    shelfFoot: 'Delivering software to clients since 2021.',

    prodTitle: 'Our own products',
    prodIntro: 'Building and running our own products is what guarantees the quality we deliver to clients: every decision here has already been tested in production.',
    cpTag: 'In production',
    cpDesc: 'IoT monitoring and certification for the storage of medicinal plants. Sensors track temperature and humidity around the clock, AI writes the technical report, and growers receive a certificate verifiable by QR code to negotiate with demanding buyers.',
    cpLink: 'Open certphyto.com',
    cpF1t: 'Origin',
    cpF1d: 'Thesis at IFPR, graded 9.5',
    cpF2t: 'Innovation',
    cpF2d: 'IFTech 2025 and 2026',
    cpAlt: 'CertPhyto home page, with a temperature and humidity panel for a drying batch',
    glKind: 'Management SaaS',
    glDesc: 'Cloud ERP for micro and small businesses, from quote to invoice. Customers approve quotes by link, the sale becomes a work order and the invoice is issued in the background. It adapts to each segment: auto shops, distributors, landscaping, service providers.',
    iarKind: 'Running social network and app',
    iarDesc: 'Social network for runners, on the web and as an iOS and Android app. It records runs live by GPS, shows who you crossed paths with on the route, and has challenges, badges and rankings, running events and groups, plus a space for photographers to sell race photos.',
    iasKind: 'Social network and app',
    iasDesc: 'Social network for surfers, on the web and as a native iOS and Android app: feed, profiles, followers and direct messages, with a single API serving both.',

    srvTitle: 'What we build for you',
    srvIntro: 'The same standard as our own products, applied to your business. From requirements to deployment, with one person accountable from start to finish.',
    s1t: 'Web systems and SaaS',
    s1d: 'Custom platforms, admin dashboards and multi-company products, with secure login and role-based access control.',
    s2t: 'Applied artificial intelligence',
    s2d: 'Assistants and agents built on LLMs, AI-generated reports, and automated customer service and prospecting on WhatsApp.',
    s3t: 'Automation and integrations',
    s3d: 'Python routines that take manual work off your team and connect systems: Google Drive, SharePoint, Power BI and APIs.',
    s4t: 'IoT and data',
    s4d: 'Cloud-connected sensors, dashboards, real-time alerts and data analysis with machine learning.',
    s5t: 'Mobile apps',
    s5d: 'iOS and Android apps with React Native, sharing the same API as the web system.',
    s6t: 'Websites and online presence',
    s6d: 'Fast websites that look great on phones and are easy to find on Google, in Portuguese and English when needed.',

    pfTitle: 'Portfolio',
    pfIntro: 'Systems we build and run in production, from requirements to deployment. Data from those who trust us with their projects stays protected.',
    visit: 'Visit site',
    caAlt: 'Canto da Aracuã guesthouse website, with an aerial photo of Praia do Rosa',
    caKind: 'We build websites too',
    caDesc: 'Website for the guesthouse at Praia do Rosa, Santa Catarina, on its own domain: cabins, things to do, guest area and bookings.',
    bfTag: 'Client: Beija Flor Filmes, film production company',
    bfTitle: 'Production management from budget to wrap',
    bfDesc: 'Custom system for the production company to run every film in one place. In production, evolving in rounds with the client, each one checked live.',
    bf1t: 'Budgets and contracts',
    bf1d: 'Line-item budgets, cast, crew and location contracts with day rates and amendments, e-signature and invoice requests.',
    bf2t: 'Production finance',
    bf2d: 'Payments with attached documents, freelancer receipts with withheld taxes and tax slips, on-set petty cash and bank statement reconciliation imported from OFX or PDF.',
    pfOwn: 'Our own platforms, from idea to production',
    syCpK: 'IoT and AI',
    syCpD: 'Real-time sensor readings through the Tuya cloud, variation alerts, technical reports written by Google Gemini and a QR code certificate any buyer can verify. Multi-company, in production.',
    syIarK: 'Social network and app',
    syIarD: 'Live GPS run recording in the app and on the web, detection of who crossed your route with privacy controls, maps, challenges, badges and rankings, plus a marketplace for photographers to sell race photos.',
    syIasK: 'Social network and app',
    syIasD: 'Social network for surfers with feed, stories, reels, direct messages and push notifications. A single API serves the website and the native iOS and Android app.',
    maTag: 'Client: Casagrande Imóveis, Curitiba',
    maTitle: 'myapê: neighborhood real estate intelligence',
    maDesc: 'Organizes buildings, apartments and listings in the Cabral, Ahú and Juvevê neighborhoods in a single database. We took on technical responsibility: we brought the platform live and prepared the client’s team to evolve the product with AI.',
    ma1t: 'For buyers and sellers',
    ma1d: 'Calculator that estimates apartment values for owners, buyers and brokers. A showcase that brings listings of the same property into one record, with a buyer area followed by the broker.',
    ma2t: 'AI operating safely',
    ma2d: 'The client develops alongside us with an AI agent. We created the skills that guide that agent and a protected release process: each version is checked, monitored and rolled back automatically if something fails. Underneath, a role-based panel, its own API and PostgreSQL.',
    plTag: 'Client: Plantê, natural practices and workplace wellbeing',
    plTitle: 'Two platforms for one business',
    plDesc: 'From the online school to on-site services for companies, the client runs the whole business on custom systems we built, deployed and maintain.',
    pl1t: 'Online school',
    pl1d: 'Course platform with a student area, a store for e-books and products, Mercado Pago payments, lead capture and an admin dashboard with real sales and student metrics.',
    pl2t: 'Plantê Corporativa',
    pl2d: 'Management of workplace wellbeing services for companies: scheduling, portals for admins, therapists, employees and company managers, anonymous QR code feedback and improvement reports on pain, stress and sleep that help renew contracts. AI support assistant and privacy designed around Brazil’s LGPD.',
    slTag: 'AI for sales, since 2024',
    slTitle: 'AI-powered sales intelligence platforms',
    slDesc: 'Ongoing development for a sales solutions company: confidential projects, described here by category only.',
    slList:
      '<li>AI sales coaching assistant, on web and mobile.</li>' +
      '<li>Multi-company assessment for hiring salespeople, with automated reports.</li>' +
      '<li>B2B and B2C sales methodology generator using generative AI.</li>' +
      '<li>SDR agents on WhatsApp, with lead reactivation.</li>' +
      '<li>Sales management and training platforms, revenue dashboards and BI.</li>',
    o3t: 'Law firm automation',
    o3d: 'Bot that looks up cases by bar registration number and emails a ready spreadsheet.',
    o4t: 'Clinic management',
    o4d: 'Naturo Lab: patients, practitioner area, client area and chat.',
    o5t: 'Data science',
    o5d: 'Sales forecasting with machine learning and credit card churn analysis.',
    code: 'Code',

    mtTitle: 'How a project moves',
    st1t: 'Understand the business',
    st1d: 'Before the tool, the math: who uses it, what is stuck today and what solving it is worth.',
    st2t: 'Prove it fast',
    st2d: 'A clickable prototype in a few days, so you decide with something concrete in hand.',
    st3t: 'Build and ship',
    st3d: 'Short deliveries, versioned code and automatic deployment. You follow everything live.',
    st4t: 'Monitor and evolve',
    st4d: 'Monitoring, adjustments and new features as real usage shows the way.',

    photoAlt: 'Portrait of Leonardo Baptista, founder of LB Tecnologia',
    whoTag: 'Who builds it',
    whoTitle: 'Business first, code second',
    whoBody:
      '<p>LB Tecnologia is the company of Leonardo Baptista, an AI and full stack software developer with a degree in Systems Analysis and Development from IFPR.</p>' +
      '<p>Before writing code, he spent ten years running his own company. That is why every project starts with what drives results: selling more, spending less time, delivering with more confidence.</p>',
    w1t: 'Business owner',
    w1d: '10 years running a company',
    w2t: 'Clients',
    w2d: 'Since 2021',
    w3t: 'AI in production',
    w3d: 'Since 2024',
    whoLink: 'Meet Leonardo',

    ctTitle: 'Have a project in mind?',
    ctText: 'Tell us the problem. You get back a possible path and a time estimate, with no commitment.',
    personalSite: 'Founder’s personal website',
    footPersonal: 'Leonardo Baptista, founder',

    docTitle: 'LB Tecnologia | Software, app and systems development',
    docDesc: 'LB Tecnologia, software, app and systems development in Curitiba, Brazil. Own products and custom AI-powered systems: web platforms, automation, IoT, apps and websites.'
  };

  var PT = { langShort: 'EN', langLabel: 'Read in English', langAttr: 'en' };

  var textNodes = document.querySelectorAll('[data-i18n]');
  var attrNodes = document.querySelectorAll('[data-i18n-attr]');
  var meta = document.querySelector('meta[name="description"]');

  // Guarda o português original do HTML
  textNodes.forEach(function (el) { el._pt = el.innerHTML; });
  attrNodes.forEach(function (el) {
    el._ptAttr = {};
    el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
      var name = pair.split(':')[0];
      el._ptAttr[name] = el.getAttribute(name);
    });
  });
  PT.docTitle = document.title;
  PT.docDesc = meta ? meta.getAttribute('content') : '';

  function applyLang(lang) {
    var en = lang === 'en';
    root.setAttribute('lang', en ? 'en' : 'pt-BR');
    root.classList.toggle('is-en', en);

    textNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (en && EN[key] != null) el.innerHTML = EN[key];
      else if (!en && PT[key] != null) el.innerHTML = PT[key];
      else el.innerHTML = el._pt;
    });

    attrNodes.forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        var name = parts[0], key = parts[1];
        var value = en ? EN[key] : (PT[key] != null ? PT[key] : el._ptAttr[name]);
        if (value != null) el.setAttribute(name, value);
      });
    });

    document.title = en ? EN.docTitle : PT.docTitle;
    if (meta) meta.setAttribute('content', en ? EN.docDesc : PT.docDesc);
    updateThemeLabel();
  }

  /* ---------- Tema ---------- */
  var themeBtn = document.getElementById('themeBtn');

  function updateThemeLabel() {
    var light = root.getAttribute('data-theme') === 'light';
    var en = root.classList.contains('is-en');
    var label = light
      ? (en ? 'Switch to dark theme' : 'Usar tema escuro')
      : (en ? 'Switch to light theme' : 'Usar tema claro');
    themeBtn.setAttribute('aria-label', label);
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', light ? '#eef1ea' : '#0f1f1b');
  }

  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    store('theme', next);
    updateThemeLabel();
  });

  /* ---------- Idioma ---------- */
  document.getElementById('langBtn').addEventListener('click', function () {
    var next = root.classList.contains('is-en') ? 'pt' : 'en';
    store('lang', next);
    applyLang(next);
  });

  /* ---------- Menu no celular ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  menuBtn.addEventListener('click', function () {
    setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- Borda da barra ao rolar ---------- */
  var bar = document.querySelector('.bar');
  function onScroll() { bar.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  applyLang(root.classList.contains('is-en') ? 'en' : 'pt');
})();
