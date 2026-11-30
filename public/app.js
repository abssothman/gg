const CONTACT_EMAIL = '';
const CONTACT_WHATSAPP = '';

const navRoutes = {
  '/': 'Home',
  '/about': 'About | Kuhusu Sisi',
  '/learn-ai': 'Learn AI | Jifunze AI',
  '/students': 'For Students | Kwa Wanafunzi',
  '/organizations': 'For Organizations | Kwa Mashirika',
  '/consultancy': 'Consultancy | Ushauri wa AI',
  '/glossary': 'AI Glossary | Kamusi ya AI',
  '/contact': 'Contact | Wasiliana Nasi'
};

const content = {
  '/about': {
    label: 'About', swLabel: 'Kuhusu Sisi',
    title: 'About us', swTitle: 'Kuhusu Sisi',
    intro: 'Our mission is to help Swahili-speaking people understand, use and apply AI to real-world problems.',
    swIntro: 'Dhamira yetu ni kuwasaidia wazungumzaji wa Kiswahili kuelewa AI, kuitumia na kuiweka katika vitendo ili kutatua changamoto za maisha halisi.',
    blocks: [
      ['Our mission', 'Dhamira Yetu', 'Practical AI education in Swahili, alongside AI consultancy for individuals and organizations.', 'Elimu ya AI kwa vitendo kwa Kiswahili, pamoja na ushauri wa AI kwa watu binafsi na mashirika.'],
      ['Our approach', 'Mbinu Yetu', 'We focus on understanding AI, using AI tools and applying AI thoughtfully to real-world needs.', 'Tunaweka mkazo katika kuelewa AI, kutumia zana za AI na kuitumia kwa uangalifu kutatua mahitaji ya maisha halisi.']
    ]
  },
  '/learn-ai': {
    label: 'Learn AI', swLabel: 'Jifunze AI',
    title: 'Learn AI', swTitle: 'Jifunze AI',
    intro: 'Build practical understanding of AI, explore AI tools and learn about responsible use.',
    swIntro: 'Jenga uelewa wa vitendo wa AI, chunguza zana za AI na ujifunze kuhusu matumizi yenye uwajibikaji.',
    cards: [
      ['AI basics', 'Misingi ya AI', 'An introduction to AI and the ideas behind it.', 'Utangulizi wa AI na mawazo yaliyo nyuma yake.'],
      ['Using AI tools', 'Kutumia zana za AI', 'Learn about prompts and ways to use AI tools.', 'Jifunze kuhusu prompts na namna za kutumia zana za AI.'],
      ['Responsible use', 'Matumizi yenye uwajibikaji', 'Consider how to use AI honestly and thoughtfully.', 'Fikiria jinsi ya kutumia AI kwa uaminifu na uangalifu.']
    ],
    coming: true
  },
  '/students': {
    label: 'For Students', swLabel: 'Kwa Wanafunzi',
    title: 'For students', swTitle: 'Kwa Wanafunzi',
    intro: 'Use AI to study and understand topics better—honestly and responsibly.',
    swIntro: 'Tumia AI kujifunza na kuelewa mada vizuri zaidi—kwa uaminifu na uwajibikaji.',
    blocks: [
      ['Study with understanding', 'Jifunze kwa kuelewa', 'Explore ways AI can support your studies and help you understand topics better.', 'Chunguza namna AI inavyoweza kusaidia masomo yako na kukusaidia kuelewa mada vizuri zaidi.'],
      ['Use AI responsibly', 'Tumia AI kwa uwajibikaji', 'Use AI honestly and responsibly as you learn.', 'Tumia AI kwa uaminifu na uwajibikaji unapojifunza.']
    ],
    cta: {text:'Ask for guidance', sw:'Omba mwongozo', href:'/contact'}
  },
  '/organizations': {
    label: 'For Organizations', swLabel: 'Kwa Mashirika',
    title: 'For organizations', swTitle: 'Kwa Mashirika',
    intro: 'Practical AI training for organizations that want to train their employees.',
    swIntro: 'Mafunzo ya AI kwa vitendo kwa mashirika yanayotaka kuwafundisha wafanyakazi wao.',
    blocks: [
      ['AI training for employees', 'Mafunzo ya AI kwa wafanyakazi', 'Training to help employees understand and use AI in their work.', 'Mafunzo ya kuwasaidia wafanyakazi kuelewa na kutumia AI katika kazi zao.']
    ],
    cta: {text:'Request Training', sw:'Omba Mafunzo', href:'/contact'}
  },
  '/consultancy': {
    label: 'Consultancy', swLabel: 'Ushauri wa AI',
    title: 'AI consultancy', swTitle: 'Ushauri wa AI',
    intro: 'Get advice on applying AI to real problems for individuals and organizations.',
    swIntro: 'Pata ushauri kuhusu namna ya kutumia AI kutatua changamoto halisi kwa watu binafsi na mashirika.',
    blocks: [
      ['Practical advice', 'Ushauri wa vitendo', 'Discuss how AI could be applied to a real-world problem.', 'Jadili jinsi AI inavyoweza kutumika kutatua changamoto ya maisha halisi.'],
      ['Book a consultation', 'Omba ushauri', 'Contact us to ask about a consultation. Availability and pricing have not been provided.', 'Wasiliana nasi kuuliza kuhusu ushauri. Taarifa za upatikanaji na bei hazijatolewa.']
    ],
    cta: {text:'Book a Consultation', sw:'Omba Ushauri', href:'/contact'}
  }
};

const glossaryEntries = [];
const esc = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const paired = (english, swahili, className='') => `<span class="${className}">${english}<span>${swahili}</span></span>`;
const button = (english, swahili, href, kind='') => `<a class="button ${kind}" href="${href}"><span>${english}<span>${swahili}</span></span><span class="button-arrow" aria-hidden="true">→</span></a>`;

function renderHome() {
  return `<section class="hero"><div class="hero-grid"><div><p class="eyebrow">${paired('Practical learning','Kujifunza kwa vitendo')}</p><h1>Practical AI education in Swahili.<span class="translation">Elimu ya AI kwa vitendo, kwa Kiswahili.</span></h1><p class="hero-copy">Helping Swahili-speaking people understand, use and apply artificial intelligence to solve real-world problems.<span class="sw-copy">Tunawasaidia wazungumzaji wa Kiswahili kuelewa AI, kuitumia na kuiweka katika vitendo ili kutatua changamoto za maisha halisi.</span></p><div class="hero-actions">${button('Start Learning','Anza Kujifunza','/learn-ai')}${button('Book a Consultation','Omba Ushauri','/consultancy','button-secondary')}</div></div><div class="hero-art" aria-hidden="true"><div class="orbit"><span class="orbit-dot"></span><span class="orbit-core">AI</span><span class="orbit-label">Human understanding<span>Uelewa wa binadamu</span></span></div></div></div></section>
  <section class="band"><div class="page-shell"><div class="section-heading"><p class="eyebrow">${paired('Choose your path','Chagua njia yako')}</p><h2>Practical AI, for your goals.<span class="translation">AI kwa vitendo, kwa malengo yako.</span></h2><p>Learning and guidance for individuals—including students, employees, content creators and anyone—and organizations.<span class="sw-copy">Kujifunza na mwongozo kwa watu binafsi—wanafunzi, wafanyakazi, wabunifu wa maudhui na mtu yeyote—pamoja na mashirika.</span></p></div><div class="path-grid"><a class="path-card" href="/students"><span class="path-card-top"><span class="path-icon" aria-hidden="true">01</span><span class="card-arrow" aria-hidden="true">↗</span></span><span><h3>For Students<small>Kwa Wanafunzi</small></h3><p>Use AI to study and understand topics better, honestly and responsibly.<span class="sw-copy">Tumia AI kujifunza na kuelewa mada vizuri zaidi, kwa uaminifu na uwajibikaji.</span></p><span class="text-link">Explore the student path <span>Gundua njia ya wanafunzi</span> →</span></span></a><a class="path-card" href="/organizations"><span class="path-card-top"><span class="path-icon" aria-hidden="true">02</span><span class="card-arrow" aria-hidden="true">↗</span></span><span><h3>For Organizations<small>Kwa Mashirika</small></h3><p>AI training for organizations that want to train their employees.<span class="sw-copy">Mafunzo ya AI kwa mashirika yanayotaka kuwafundisha wafanyakazi wao.</span></p><span class="text-link">Explore organization training <span>Gundua mafunzo ya mashirika</span> →</span></span></a></div></div></section>
  <section class="band band-tint"><div class="page-shell"><div class="consult-strip"><div><h2>AI consultancy<span>Ushauri wa AI</span></h2><p>Advice on applying AI to real problems for individuals and organizations.<span>Ushauri wa kutumia AI kutatua changamoto halisi kwa watu binafsi na mashirika.</span></p></div>${button('Explore Consultancy','Gundua Ushauri','/consultancy','button-light')}</div></div></section>`;
}

function renderStandardPage(route) {
  const page = content[route];
  const blocks = page.blocks ? `<div class="content-narrow">${page.blocks.map(([heading, swHeading, text, swText]) => `<section class="prose"><h2>${heading}<span class="translation">${swHeading}</span></h2><p>${text}<span>${swText}</span></p></section>`).join('')}</div>` : '';
  const cards = page.cards ? `<div class="content-grid">${page.cards.map(([heading, swHeading, text, swText], index) => `<article class="card"><span class="card-number">0${index+1}</span><h2>${heading}<small>${swHeading}</small></h2><p>${text}<span class="sw-copy">${swText}</span></p>${page.coming ? '<span class="coming">Coming soon<span>Inakuja hivi karibuni</span></span>' : ''}</article>`).join('')}</div>` : '';
  const cta = page.cta ? `<div class="cta-row">${button(page.cta.text, page.cta.sw, page.cta.href)}</div>` : '';
  return `<section class="page-intro"><div class="page-intro-inner"><p class="eyebrow">${paired(esc(page.label),esc(page.swLabel))}</p><h1>${page.title}<span class="translation">${page.swTitle}</span></h1><p>${page.intro}<span class="sw-copy">${page.swIntro}</span></p></div></section><section class="content-section"><div class="page-shell">${blocks}${cards}${page.coming ? '<p class="notice" style="margin-top:24px">Lesson content is being prepared. <span>Maudhui ya masomo yanaandaliwa.</span></p>' : ''}${cta}</div></section>`;
}

function renderGlossary() {
  return `<section class="page-intro"><div class="page-intro-inner"><p class="eyebrow">${paired('Learn the language of AI','Jifunze lugha ya AI')}</p><h1>AI glossary<span class="translation">Kamusi ya AI</span></h1><p>Search English AI terms and read simple explanations in Swahili.<span class="sw-copy">Tafuta istilahi za AI kwa Kiingereza na usome maelezo rahisi kwa Kiswahili.</span></p></div></section><section class="content-section"><div class="page-shell"><div class="search-wrap"><label class="field"><span>Search terms <small>Tafuta istilahi</small></span><input id="glossary-search" class="search-box" type="search" placeholder="Search an English AI term… / Tafuta istilahi ya AI…" autocomplete="off"></label><p class="search-hint">Search by an English term. <span>Tafuta kwa kutumia istilahi ya Kiingereza.</span></p></div><div id="glossary-results" class="glossary-results" aria-live="polite"></div></div></section>`;
}

function renderContact() {
  const emailDisplay = CONTACT_EMAIL || '[email address]';
  const whatsappDisplay = CONTACT_WHATSAPP || '[WhatsApp number]';
  return `<section class="page-intro"><div class="page-intro-inner"><p class="eyebrow">${paired('Start a conversation','Anza mazungumzo')}</p><h1>Contact us<span class="translation">Wasiliana Nasi</span></h1><p>Tell us whether you are asking as a student, an organization or for another reason.<span class="sw-copy">Tuambie kama unauliza kama mwanafunzi, shirika au kwa sababu nyingine.</span></p></div></section><section class="content-section"><div class="page-shell form-layout"><form class="contact-form" id="contact-form" novalidate><div class="field"><label for="name">Name <small>Jina</small></label><input id="name" name="name" autocomplete="name" required></div><div class="field"><label for="email">Email <small>Barua pepe</small></label><input id="email" name="email" type="email" autocomplete="email" required></div><div class="field"><label for="phone">Phone <small>Nambari ya simu</small></label><input id="phone" name="phone" type="tel" autocomplete="tel"></div><div class="field"><label for="category">I am contacting as <small>Ninawasiliana kama</small></label><select id="category" name="category" required><option value="">Choose one / Chagua moja</option><option value="Student">Student / Mwanafunzi</option><option value="Organization">Organization / Shirika</option><option value="Other">Other / Nyingine</option></select></div><div class="field field-full"><label for="message">Message <small>Ujumbe</small></label><textarea id="message" name="message" required></textarea></div><button class="button field-full" type="submit"><span>Prepare message<span>Andaa ujumbe</span></span><span class="button-arrow" aria-hidden="true">→</span></button><p id="form-feedback" class="form-feedback" role="status" aria-live="polite"></p></form><aside class="contact-detail"><h2>Contact details<span>Maelezo ya mawasiliano</span></h2><p>Use the form to ask for student guidance, organization training or AI consultancy.<span class="sw-copy">Tumia fomu kuomba mwongozo wa wanafunzi, mafunzo kwa shirika au ushauri wa AI.</span></p><span class="contact-value">Email<small>Barua pepe</small>${esc(emailDisplay)}</span><span class="contact-value">WhatsApp<small>WhatsApp</small>${esc(whatsappDisplay)}</span><p class="notice">Form delivery needs a real email address and an email app, or a configured form-processing service. The destination has not been provided yet.<span>Ujumbe wa fomu unahitaji barua pepe halisi na programu ya barua pepe, au huduma ya kupokea fomu iliyosanidiwa. Bado hujatoa anwani ya kupokea ujumbe.</span></p></aside></div></section>`;
}

function initGlossary() {
  const search = document.querySelector('#glossary-search');
  const results = document.querySelector('#glossary-results');
  if (!search || !results) return;
  const draw = () => {
    const query = search.value.trim().toLocaleLowerCase();
    const matches = glossaryEntries.filter(entry => entry.term.toLocaleLowerCase().includes(query));
    if (!glossaryEntries.length) {
      results.innerHTML = `<p class="notice">Glossary entries are coming soon. <span>Maingizo ya kamusi yanakuja hivi karibuni.</span></p>`;
      return;
    }
    if (!matches.length) {
      results.innerHTML = `<p class="notice">No matching terms. <span>Hakuna istilahi zinazolingana.</span></p>`;
      return;
    }
    results.innerHTML = matches.map(entry => `<article class="glossary-item"><h2>${esc(entry.term)}</h2><p>${esc(entry.swExplanation)}</p></article>`).join('');
  };
  search.addEventListener('input', draw);
  draw();
}

function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const feedback = document.querySelector('#form-feedback');
    if (!form.reportValidity()) return;
    if (!CONTACT_EMAIL || !CONTACT_EMAIL.includes('@')) {
      feedback.className = 'form-feedback error';
      feedback.textContent = 'The form is ready, but delivery is not configured yet. Add a real [email address] in the site settings, or connect a form service. / Fomu iko tayari, lakini bado haijasanidiwa kutuma. Weka [email address] halisi kwenye mipangilio ya tovuti, au unganisha huduma ya fomu.';
      return;
    }
    const values = new FormData(form);
    const subject = encodeURIComponent(`Website enquiry — ${values.get('category')}`);
    const body = encodeURIComponent(`Name: ${values.get('name')}\nEmail: ${values.get('email')}\nPhone: ${values.get('phone') || 'Not provided'}\nCategory: ${values.get('category')}\n\nMessage:\n${values.get('message')}`);
    feedback.className = 'form-feedback success';
    feedback.textContent = 'Opening your email app with the message prepared. / Programu yako ya barua pepe inafunguliwa na ujumbe ulioandaliwa.';
    window.location.href = `mailto:${encodeURIComponent(CONTACT_EMAIL)}?subject=${subject}&body=${body}`;
  });
}

const path = window.location.pathname.replace(/\/$/, '') || '/';
const main = document.querySelector('#main');
if (path === '/') {
  main.innerHTML = renderHome();
} else if (content[path]) {
  main.innerHTML = renderStandardPage(path);
  document.title = navRoutes[path] + ' | [Business Name]';
} else if (path === '/glossary') {
  main.innerHTML = renderGlossary();
  document.title = navRoutes[path] + ' | [Business Name]';
} else if (path === '/contact') {
  main.innerHTML = renderContact();
  document.title = navRoutes[path] + ' | [Business Name]';
} else {
  main.innerHTML = `<section class="page-intro"><div class="page-intro-inner"><h1>Page not found<span class="translation">Ukurasa haupatikani</span></h1><p>The page you’re looking for isn’t here.<span class="sw-copy">Ukurasa unaoutafuta haupo hapa.</span></p><div class="cta-row">${button('Return home','Rudi mwanzo','/')}</div></div></section>`;
  document.title = 'Page not found | [Business Name]';
}

document.querySelector('#year').textContent = new Date().getFullYear();
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('is-open', !expanded);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}));
initGlossary();
initContactForm();
