const CONTACT_EMAIL = '';
const CONTACT_WHATSAPP = '';
const NEWSLETTER_FORM_ENDPOINT = '';

const routes = {
  '/': { en: 'Home', sw: 'Mwanzo' },
  '/about': { en: 'About', sw: 'Kuhusu Sisi' },
  '/audiences': { en: 'Explore by audience', sw: 'Gundua kulingana na hadhira' },
  '/organizations': { en: 'Organizations', sw: 'Mashirika' },
  '/individuals': { en: 'Individuals', sw: 'Watu Binafsi' },
  '/students': { en: 'Students', sw: 'Wanafunzi' },
  '/employees': { en: 'Employees', sw: 'Wafanyakazi' },
  '/content-creators': { en: 'Content Creators', sw: 'Wabunifu wa Maudhui' },
  '/other': { en: 'Other', sw: 'Wengine' },
  '/newsletter': { en: 'Newsletter', sw: 'Jarida' },
  '/contact': { en: 'Contact', sw: 'Wasiliana Nasi' }
};
const SITE_BASE = document.querySelector('meta[name="site-base"]')?.content.replace(/\/$/, '') || '';
const routeHref = path => `${SITE_BASE}${path === '/' ? '/' : path}`;
const incomingUrl = new URL(window.location.href);
const restoredPath = incomingUrl.searchParams.get('p');
let requestPath = restoredPath || incomingUrl.pathname;
if (!restoredPath && SITE_BASE && (requestPath === SITE_BASE || requestPath.startsWith(`${SITE_BASE}/`))) requestPath = requestPath.slice(SITE_BASE.length) || '/';
const currentPath = requestPath.replace(/\/$/, '') || '/';
if (restoredPath) {
  const preservedQuery = incomingUrl.searchParams.get('q') || '';
  const preservedHash = incomingUrl.searchParams.get('h') || '';
  history.replaceState(null, '', `${routeHref(currentPath)}${preservedQuery}${preservedHash}`);
}
let language = localStorage.getItem('site-language') === 'sw' ? 'sw' : 'en';
let menuController;
const main = document.querySelector('#main');
const t = (en, sw) => language === 'en' ? en : sw;
const esc = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const button = (label, href, kind='') => `<a class="button ${kind}" href="${routeHref(href)}">${label}<span class="button-arrow" aria-hidden="true">→</span></a>`;

function pageIntro(eyebrow, title, intro) {
  return `<section class="page-intro"><div class="page-intro-inner"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${intro}</p></div></section>`;
}
function card(href, number, title, copy, linkLabel) {
  return `<a class="path-card" href="${routeHref(href)}"><span class="path-card-top"><span class="path-icon" aria-hidden="true">${number}</span><span class="card-arrow" aria-hidden="true">↗</span></span><div class="path-card-content"><h2>${title}</h2><p>${copy}</p><span class="text-link">${linkLabel} →</span></div></a>`;
}
function contentBlock(title, copy) {
  return `<section class="prose"><h2>${title}</h2><p>${copy}</p></section>`;
}
function comingSoon() {
  return `<p class="notice">${t('Coming soon.','Inakuja hivi karibuni.')}</p>`;
}

function renderHome() {
  return `<section class="hero"><div class="hero-grid"><div><p class="eyebrow">${t('Practical learning','Kujifunza kwa vitendo')}</p><h1>${t('Practical AI education in Swahili.','Elimu ya AI kwa vitendo, kwa Kiswahili.')}</h1><p class="hero-copy">${t('Helping Swahili-speaking people understand, use and apply artificial intelligence to solve real-world problems.','Tunawasaidia wazungumzaji wa Kiswahili kuelewa AI, kuitumia na kuiweka katika vitendo ili kutatua changamoto za maisha halisi.')}</p><div class="hero-actions">${button(t('Explore by audience','Gundua kulingana na hadhira'),'/audiences')}${button(t('Contact us','Wasiliana nasi'),'/contact','button-secondary')}</div></div><div class="hero-art" aria-hidden="true"><div class="orbit"><span class="orbit-dot"></span><span class="orbit-core">AI</span><span class="orbit-label">${t('Human understanding','Uelewa wa binadamu')}</span></div></div></div></section>
  <section class="band"><div class="page-shell"><div class="section-heading"><p class="eyebrow">${t('Choose your path','Chagua njia yako')}</p><h2>${t('Explore by audience','Gundua kulingana na hadhira')}</h2><p>${t('Practical AI education and guidance for individuals and organizations.','Elimu ya AI kwa vitendo na mwongozo kwa watu binafsi na mashirika.')}</p></div><div class="path-grid">${card('/organizations','01',t('Organizations','Mashirika'),t('AI training and information for organizations.','Mafunzo na taarifa za AI kwa mashirika.'),t('Explore organizations','Gundua mashirika'))}${card('/individuals','02',t('Individuals','Watu Binafsi'),t('Explore pages for students, employees, content creators and others.','Gundua kurasa za wanafunzi, wafanyakazi, wabunifu wa maudhui na wengine.'),t('Explore individual paths','Gundua njia za watu binafsi'))}</div></div></section>
  <section class="band band-tint"><div class="page-shell"><div class="feature-strip"><div><h2>${t('Learning and practical guidance','Kujifunza na mwongozo wa vitendo')}</h2><p>${t('The site brings AI education together with guidance on applying AI to real-world needs.','Tovuti inaunganisha elimu ya AI na mwongozo wa kutumia AI kwa mahitaji halisi.')}</p></div>${button(t('About us','Kuhusu sisi'),'/about','button-light')}</div></div></section>`;
}
function renderAbout() {
  return `${pageIntro(t('About','Kuhusu Sisi'),t('About us','Kuhusu Sisi'),t('Our mission is to help Swahili-speaking people understand, use and apply AI to real-world problems.','Dhamira yetu ni kuwasaidia wazungumzaji wa Kiswahili kuelewa AI, kuitumia na kuiweka katika vitendo ili kutatua changamoto za maisha halisi.'))}<section class="content-section"><div class="page-shell content-narrow">${contentBlock(t('Our mission','Dhamira Yetu'),t('We bring practical AI education and guidance together for individuals and organizations.','Tunaunganisha elimu ya AI kwa vitendo na mwongozo kwa watu binafsi na mashirika.'))}${contentBlock(t('Our approach','Mbinu Yetu'),t('We focus on understanding AI, using AI tools and applying AI thoughtfully to real-world needs.','Tunaweka mkazo katika kuelewa AI, kutumia zana za AI na kuitumia kwa uangalifu kutatua mahitaji ya maisha halisi.'))}</div></section>`;
}
function renderAudiences() {
  return `${pageIntro(t('Explore by audience','Gundua kulingana na hadhira'),t('Explore by audience','Gundua kulingana na hadhira'),t('Choose the path that best describes you or your organization.','Chagua njia inayoeleza vizuri zaidi wewe au shirika lako.'))}<section class="content-section"><div class="page-shell"><div class="path-grid">${card('/organizations','01',t('Organizations','Mashirika'),t('Explore AI training for organizations and employees.','Gundua mafunzo ya AI kwa mashirika na wafanyakazi.'),t('For organizations','Kwa mashirika'))}${card('/individuals','02',t('Individuals','Watu Binafsi'),t('Choose from student, employee, content creator or other pages.','Chagua ukurasa wa mwanafunzi, mfanyakazi, mbunifu wa maudhui au wengine.'),t('For individuals','Kwa watu binafsi'))}</div></div></section>`;
}
function renderOrganizations() {
  return `${pageIntro(t('Explore by audience','Gundua kulingana na hadhira'),t('For organizations','Kwa Mashirika'),t('AI training and guidance for organizations that want to help employees understand and use AI.','Mafunzo na mwongozo wa AI kwa mashirika yanayotaka kuwasaidia wafanyakazi kuelewa na kutumia AI.'))}<section class="content-section"><div class="page-shell content-narrow">${comingSoon()}<div class="cta-row">${button(t('Contact us','Wasiliana nasi'),'/contact')}</div></div></section>`;
}
function renderIndividuals() {
  const options = [
    ['/students','01',t('Students','Wanafunzi'),t('Explore using AI to study and understand topics better.','Gundua matumizi ya AI katika kujifunza na kuelewa mada vizuri zaidi.'),t('For students','Kwa wanafunzi')],
    ['/employees','02',t('Employees','Wafanyakazi'),t('Explore practical AI learning for employees.','Gundua elimu ya AI kwa vitendo kwa wafanyakazi.'),t('For employees','Kwa wafanyakazi')],
    ['/content-creators','03',t('Content creators','Wabunifu wa maudhui'),t('Explore practical AI learning for content creators.','Gundua elimu ya AI kwa vitendo kwa wabunifu wa maudhui.'),t('For content creators','Kwa wabunifu wa maudhui')],
    ['/other','04',t('Other','Wengine'),t('A path for other individual learners.','Njia kwa watu wengine wanaotaka kujifunza.') ,t('For other learners','Kwa wanafunzi wengine')]
  ];
  return `${pageIntro(t('Explore by audience','Gundua kulingana na hadhira'),t('For individuals','Kwa Watu Binafsi'),t('Choose the page that best fits you.','Chagua ukurasa unaokufaa zaidi.'))}<section class="content-section"><div class="page-shell"><div class="path-grid">${options.map(([href,num,title,copy,label])=>card(href,num,title,copy,label)).join('')}</div></div></section>`;
}
function renderIndividualType(path) {
  const pages = {
    '/students': {en:'For students',sw:'Kwa Wanafunzi',introEn:'Use AI to study and understand topics better—honestly and responsibly.',introSw:'Tumia AI kujifunza na kuelewa mada vizuri zaidi—kwa uaminifu na uwajibikaji.',blockEn:'Study with understanding',blockSw:'Jifunze kwa kuelewa',copyEn:'Explore ways AI can support your studies and help you understand topics better.',copySw:'Chunguza namna AI inavyoweza kusaidia masomo yako na kukusaidia kuelewa mada vizuri zaidi.'},
    '/employees': {en:'For employees',sw:'Kwa Wafanyakazi',introEn:'Explore practical AI learning for employees.',introSw:'Gundua elimu ya AI kwa vitendo kwa wafanyakazi.',blockEn:'AI in the workplace',blockSw:'AI mahali pa kazi',copyEn:'Information and learning for employees is coming soon.',copySw:'Taarifa na mafunzo kwa wafanyakazi yanakuja hivi karibuni.'},
    '/content-creators': {en:'For content creators',sw:'Kwa Wabunifu wa Maudhui',introEn:'Explore practical AI learning for content creators.',introSw:'Gundua elimu ya AI kwa vitendo kwa wabunifu wa maudhui.',blockEn:'AI and content creation',blockSw:'AI na ubunifu wa maudhui',copyEn:'Information and learning for content creators is coming soon.',copySw:'Taarifa na mafunzo kwa wabunifu wa maudhui yanakuja hivi karibuni.'},
    '/other': {en:'For other learners',sw:'Kwa Wanafunzi Wengine',introEn:'A path for anyone who does not see themselves in the other audience pages.',introSw:'Njia kwa mtu yeyote asiyepata kundi lake katika kurasa nyingine za hadhira.',blockEn:'Learning for your interests',blockSw:'Kujifunza kulingana na mambo yanayokuvutia',copyEn:'Tell us what you would like to learn about AI.',copySw:'Tuambie ungependa kujifunza nini kuhusu AI.'}
  };
  const page = pages[path];
  return `${pageIntro(t('For individuals','Kwa watu binafsi'),t(page.en,page.sw),t(page.introEn,page.introSw))}<section class="content-section"><div class="page-shell content-narrow">${contentBlock(t(page.blockEn,page.blockSw),t(page.copyEn,page.copySw))}${path !== '/students' ? comingSoon() : `<div class="notice">${t('Use AI honestly and responsibly as you learn.','Tumia AI kwa uaminifu na uwajibikaji unapojifunza.')}</div>`}<div class="cta-row">${button(t('Ask for guidance','Omba mwongozo'),'/contact')}</div></div></section>`;
}
function renderContact() {
  return `${pageIntro(t('Get in touch','Wasiliana nasi'),t('Contact us','Wasiliana Nasi'),t('Send a question or ask for guidance.','Tuma swali au omba mwongozo.'))}<section class="content-section"><div class="page-shell form-layout"><form class="contact-form" id="contact-form" novalidate><div class="field"><label for="name">${t('Name','Jina')}</label><input id="name" name="name" autocomplete="name" required></div><div class="field"><label for="email">${t('Email','Barua pepe')}</label><input id="email" name="email" type="email" autocomplete="email" required></div><div class="field"><label for="phone">${t('Phone','Nambari ya simu')}</label><input id="phone" name="phone" type="tel" autocomplete="tel"></div><div class="field"><label for="category">${t('I am contacting as','Ninawasiliana kama')}</label><select id="category" name="category" required><option value="">${t('Choose one','Chagua moja')}</option><option value="Student">${t('Student','Mwanafunzi')}</option><option value="Employee">${t('Employee','Mfanyakazi')}</option><option value="Content creator">${t('Content creator','Mbunifu wa maudhui')}</option><option value="Organization">${t('Organization','Shirika')}</option><option value="Other">${t('Other','Nyingine')}</option></select></div><div class="field field-full"><label for="message">${t('Message','Ujumbe')}</label><textarea id="message" name="message" required></textarea></div><button class="button field-full" type="submit">${t('Prepare message','Andaa ujumbe')}<span class="button-arrow" aria-hidden="true">→</span></button><p id="form-feedback" class="form-feedback" role="status" aria-live="polite"></p></form><aside class="contact-detail"><h2>${t('Contact details','Maelezo ya mawasiliano')}</h2><p>${t('Use this form to contact us.','Tumia fomu hii kuwasiliana nasi.')}</p><span class="contact-value">${t('Email','Barua pepe')}<br>${esc(CONTACT_EMAIL || (language === 'en' ? '[email address]' : '[anwani ya barua pepe]'))}</span><span class="contact-value">WhatsApp<br>${esc(CONTACT_WHATSAPP || (language === 'en' ? '[WhatsApp number]' : '[nambari ya WhatsApp]'))}</span><p class="notice">${t('Form delivery needs a real email address and an email app, or a configured form service.','Kutuma fomu kunahitaji anwani halisi ya barua pepe na programu ya barua pepe, au huduma ya fomu iliyosanidiwa.')}</p></aside></div></section>`;
}
function renderNewsletter() {
  return `${pageIntro(t('Stay in touch','Endelea kuwasiliana'),t('Newsletter','Jarida'),t('Get updates about practical AI learning in Swahili.','Pata taarifa kuhusu kujifunza AI kwa vitendo kwa Kiswahili.'))}<section class="content-section"><div class="page-shell content-narrow"><p class="notice">${t('Newsletter sign-up is coming soon. Subscription delivery has not been set up yet.','Usajili wa jarida unakuja hivi karibuni. Mfumo wa kutuma jarida bado haujawekwa.')}</p><form id="newsletter-form" class="contact-form newsletter-form"><div class="field field-full"><label for="newsletter-email">${t('Email','Barua pepe')}</label><input id="newsletter-email" type="email" name="email" autocomplete="email" required></div><button class="button field-full" type="submit">${t('Sign up','Jisajili')}<span class="button-arrow" aria-hidden="true">→</span></button><p id="newsletter-feedback" class="form-feedback" role="status" aria-live="polite"></p></form></div></section>`;
}
function renderNotFound() {
  return `${pageIntro(t('Page not found','Ukurasa haupatikani'),t('This page is not available.','Ukurasa huu haupatikani.'),t('Return to the home page.','Rudi kwenye ukurasa wa mwanzo.'))}<section class="content-section"><div class="page-shell">${button(t('Home','Mwanzo'),'/')}</div></section>`;
}
function updateChrome() {
  document.documentElement.lang = language === 'sw' ? 'sw' : 'en';
  document.querySelector('#language-toggle-label').textContent = language === 'en' ? 'Kiswahili' : 'English';
  document.querySelector('#language-toggle').setAttribute('aria-label', language === 'en' ? 'Switch language to Kiswahili' : 'Badilisha lugha kwenda Kiingereza');
  document.querySelectorAll('a.brand').forEach(link => { link.href = routeHref('/'); link.setAttribute('aria-label',t('r1dak labs home','r1dak labs ukurasa wa mwanzo')); });
  document.querySelector('#brand-tagline').textContent = t('AI, made practical','AI kwa vitendo');
  document.querySelector('#footer-tagline').textContent = t('AI, made practical','AI kwa vitendo');
  document.querySelector('#skip-link').textContent = t('Skip to content','Ruka hadi kwenye maudhui');
  document.querySelector('#menu-toggle-label').textContent = t('Menu','Menyu');
  document.querySelector('.menu-toggle').setAttribute('aria-label',t('Open menu','Fungua menyu'));
  document.querySelector('#primary-nav').setAttribute('aria-label',t('Main navigation','Urambazaji mkuu'));
  const menuOrder = ['/', '/newsletter', '/about', '/contact'];
  const topLinks = menuOrder.map((path, index) => `<a class="nav-link" href="${routeHref(path)}"><span>${routes[path][language]}</span><span class="nav-index">0${index + 1}</span></a>`).join('');
  const audienceLinks = ['/organizations', '/individuals'].map((path, index) => `<a class="nav-sublink" href="${routeHref(path)}"><span>${routes[path][language]}</span><span class="nav-index">0${index + 1}</span></a>`).join('');
  document.querySelector('#primary-nav').innerHTML = `<div class="nav-links">${topLinks}<div class="nav-audience"><a class="nav-link" href="${routeHref('/audiences')}"><span>${routes['/audiences'][language]}</span><span class="nav-chevron" aria-hidden="true">↘</span></a><div class="nav-submenu" aria-label="${routes['/audiences'][language]}">${audienceLinks}</div></div></div>`;
  document.querySelector('#footer-description').textContent = t('Practical AI education in Swahili.','Elimu ya AI kwa vitendo, kwa Kiswahili.');
  document.querySelector('#footer-explore-heading').textContent = t('Explore by audience','Gundua kulingana na hadhira');
  document.querySelector('#footer-audience-links').innerHTML = ['/organizations','/individuals'].map(path=>`<a href="${routeHref(path)}">${routes[path][language]}</a>`).join('');
  document.querySelector('#footer-contact-heading').textContent = t('Get in touch','Wasiliana nasi');
  document.querySelector('#footer-contact-link').textContent = t('Contact','Wasiliana nasi');
  document.querySelector('#footer-contact-link').href = routeHref('/contact');
  document.querySelector('.contact-placeholder').innerHTML = language === 'en' ? '[email address]<br>[WhatsApp number]' : '[anwani ya barua pepe]<br>[nambari ya WhatsApp]';
  document.querySelector('#footer-motto').textContent = t('Learn clearly. Apply thoughtfully.','Jifunze kwa uwazi. Tumia kwa uangalifu.');
}
function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const feedback = document.querySelector('#form-feedback');
    if (!CONTACT_EMAIL || !CONTACT_EMAIL.includes('@')) {
      feedback.className = 'form-feedback error';
      feedback.textContent = t('The form is ready, but delivery is not configured. Add the real email address or connect a form service.','Fomu iko tayari, lakini mfumo wa kutuma haujawekwa. Weka anwani halisi ya barua pepe au unganisha huduma ya fomu.');
      return;
    }
    const values = new FormData(form);
    const subject = encodeURIComponent(`Website enquiry — ${values.get('category')}`);
    const body = encodeURIComponent(`Name: ${values.get('name')}\nEmail: ${values.get('email')}\nPhone: ${values.get('phone') || ''}\nCategory: ${values.get('category')}\n\nMessage:\n${values.get('message')}`);
    window.location.href = `mailto:${encodeURIComponent(CONTACT_EMAIL)}?subject=${subject}&body=${body}`;
  });
}
function initNewsletterForm() {
  const form = document.querySelector('#newsletter-form');
  if (!form) return;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const feedback = document.querySelector('#newsletter-feedback');
    if (!NEWSLETTER_FORM_ENDPOINT) {
      feedback.className = 'form-feedback error';
      feedback.textContent = t('Sign-ups are not connected yet. A newsletter provider and subscription endpoint are still needed.','Usajili bado haujaunganishwa. Bado tunahitaji huduma ya jarida na anwani ya usajili.');
      return;
    }
    try {
      const response = await fetch(NEWSLETTER_FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:form.elements.email.value})});
      if (!response.ok) throw new Error('Subscription failed');
      feedback.className = 'form-feedback success';
      feedback.textContent = t('You are subscribed.','Umejisajili.');
      form.reset();
    } catch {
      feedback.className = 'form-feedback error';
      feedback.textContent = t('We could not complete the sign-up. Please try again later.','Hatukuweza kukamilisha usajili. Tafadhali jaribu tena baadaye.');
    }
  });
}
function initMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  menuController?.abort();
  menuController = new AbortController();
  const { signal } = menuController;
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded',String(!open));
    nav.classList.toggle('is-open',!open);
  }, { signal });
  const closeMenu = () => { toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label',t('Open menu','Fungua menyu')); nav.classList.remove('is-open'); };
  toggle.addEventListener('click', () => toggle.setAttribute('aria-label', toggle.getAttribute('aria-expanded') === 'true' ? t('Close menu','Funga menyu') : t('Open menu','Fungua menyu')), { signal });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click', closeMenu, { signal }));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); }, { signal });
  document.addEventListener('click', event => { if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu(); }, { signal });
}
function preserveValues() {
  const values = {};
  document.querySelectorAll('input[name],textarea[name],select[name]').forEach(field=>{values[field.name]=field.value;});
  return values;
}
function restoreValues(values) {
  Object.entries(values).forEach(([name,value])=>{
    const field=document.querySelector(`[name="${CSS.escape(name)}"]`);
    if(field) field.value=value;
  });
}
function render() {
  if(currentPath === '/') main.innerHTML = renderHome();
  else if(currentPath === '/about') main.innerHTML = renderAbout();
  else if(currentPath === '/audiences') main.innerHTML = renderAudiences();
  else if(currentPath === '/organizations') main.innerHTML = renderOrganizations();
  else if(currentPath === '/individuals') main.innerHTML = renderIndividuals();
  else if(['/students','/employees','/content-creators','/other'].includes(currentPath)) main.innerHTML = renderIndividualType(currentPath);
  else if(currentPath === '/contact') main.innerHTML = renderContact();
  else if(currentPath === '/newsletter') main.innerHTML = renderNewsletter();
  else main.innerHTML = renderNotFound();
  document.title = `${routes[currentPath]?.[language] || t('Page not found','Ukurasa haupatikani')} | r1dak labs`;
  updateChrome();
  initMenu();
  initContactForm();
  initNewsletterForm();
  document.querySelector('#year').textContent = new Date().getFullYear();
}
document.querySelector('#language-toggle').addEventListener('click',()=>{
  const values=preserveValues();
  language=language === 'en' ? 'sw' : 'en';
  localStorage.setItem('site-language',language);
  render();
  restoreValues(values);
});
render();
