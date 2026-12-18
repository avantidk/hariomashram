// Static site generator: node build.mjs  ->  writes the site to the repo root (English at /, Hindi at /hi/)
import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL, ORG } from './src/config.mjs';
import { posts } from './src/posts.mjs';
import { esc, img, icon, webpSize } from './src/helpers.mjs';
import { taxNote, bankBox, qrBox, footPay, workCards, cta } from './src/blocks.mjs';
import contentPages from './src/content.mjs';
import legalPages from './src/legal.mjs';
import { campaigns, campaignPages } from './src/campaigns.mjs';

const OUT = '.';
// L(en, hi): picks the text for the language being rendered. Every page is built twice: English at /path/, Hindi at /hi/path/.
let L = en => en;
const fmtDate = (d, lang) => new Date(d).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

// ---------- page bodies: (L, u) => html.  L(en,hi) picks language, u(path) builds a language-aware URL ----------
const donateCards = (L) => `
<div class="cards donate-cards">
  <article class="card donate"><h3>${L('Token Gift', 'सांकेतिक भेंट')}</h3><p class="amt">₹101</p><p>${L('A small gesture of support.', 'सहयोग की एक छोटी भावना।')}</p><button class="btn btn-primary" data-donate data-amount="101" data-purpose="token">${icon("heart")} ${L("Donate", "दान करें")}</button></article>
  <article class="card donate"><h3>${L('Fodder Kit', 'चारा किट')}</h3><p class="amt">₹501</p><p>${L('Feeds cows for a day.', 'एक दिन गायों को भोजन।')}</p><button class="btn btn-primary" data-donate data-amount="501" data-purpose="fodder">${icon("heart")} ${L("Donate", "दान करें")}</button></article>
  <article class="card donate"><h3>${L('Medical Aid Kit', 'चिकित्सा किट')}</h3><p class="amt">₹2,100</p><p>${L('Treatment for injured cows.', 'घायल गायों का उपचार।')}</p><button class="btn btn-primary" data-donate data-amount="2100" data-purpose="medical">${icon("heart")} ${L("Donate", "दान करें")}</button></article>
  <article class="card donate"><h3>${L('Any Amount', 'कोई भी राशि')}</h3><label class="amt-input">₹ <input id="custom-amount" type="number" min="1" inputmode="numeric" placeholder="${L('Amount', 'राशि')}" aria-label="${L('Amount in rupees', 'राशि (रुपये)')}"></label><p>${L('Give what you wish.', 'अपनी इच्छानुसार दें।')}</p><button class="btn btn-primary" data-donate data-custom data-purpose="custom">${icon("heart")} ${L("Donate", "दान करें")}</button></article>
</div>
<p id="donate-msg" class="note" role="status" data-invalid="${L('Please enter a valid amount.', 'कृपया सही राशि दर्ज करें।')}"></p>`;


const pages = [
{ key: 'donate', path: 'donate/', title: ['Donate', 'दान करें'],
  desc: ['Donate to Hariom Ashram Kadwapani for cow care, gurukul education and the environment. 80G tax benefit available.', 'गौसेवा, गुरुकुल शिक्षा और पर्यावरण के लिए हरिओम आश्रम कड़वापानी को दान करें। 80G कर-लाभ उपलब्ध।'],
  body: (L, u) => `<div class="container">${donateCards(L)}${taxNote(L)}<div class="two-col pay-cols" style="margin-top:32px">${qrBox(L)}${bankBox(L)}</div></div>` },

{ key: 'transparency', path: 'transparency/', title: ['Transparency & Bank Details', 'पारदर्शिता एवं बैंक विवरण'],
  desc: ['Bank account details and 80G tax exemption registration of Hariom Ashram Kadwapani.', 'हरिओम आश्रम कड़वापानी के बैंक खाते का विवरण और 80G कर-छूट पंजीकरण।'],
  body: (L, u) => `<div class="container"><div class="two-col pay-cols">${qrBox(L)}${bankBox(L)}</div><div class="two-col" style="margin-top:32px"><div class="box"><h3>${L('Tax Exemption (80G)', 'कर-छूट (80G)')}</h3><p>${L(ORG.tax80g, 'आयकर अधिनियम की धारा 80G(5)(iii) के अंतर्गत कर-मुक्त, पंजीकरण संख्या AABTH0927L22LK01')}</p><p class="note">${L('Other certificates and registrations can be listed here.', 'अन्य प्रमाणपत्र और पंजीकरण यहाँ सूचीबद्ध किए जा सकते हैं।')}</p></div></div></div>` },

{ key: 'blog', path: 'blog/', title: ['Blog', 'ब्लॉग'],
  desc: ['News, stories and updates from Hariom Ashram Kadwapani: cow care, gurukul and environment.', 'हरिओम आश्रम कड़वापानी की खबरें, कहानियाँ और अपडेट: गौसेवा, गुरुकुल और पर्यावरण।'],
  body: (L, u) => `<div class="container"><div class="cards">${postCards(L, u, posts)}</div></div>` },

{ key: 'thank-you', path: 'thank-you/', noindex: true, gate: true, title: ['Thank You', 'धन्यवाद'],
  desc: ['Thank you for your donation to Hariom Ashram Kadwapani.', 'हरिओम आश्रम कड़वापानी को दान देने के लिए धन्यवाद।'],
  body: (L, u) => `<div class="container ty" id="ty" data-lang="${L('en', 'hi')}" data-loc="${L('en-IN', 'hi-IN')}" data-home="${u('')}">
  <div class="ty-alert" role="alert">
    <strong>${L('Important: save your receipt now', 'ज़रूरी: अभी अपनी रसीद सहेजें')}</strong>
    <p>${L('This page is shown only once, right after your payment. Once you close it or leave, you cannot open it again. Please download or share your receipt before you go.', 'यह पृष्ठ भुगतान के तुरंत बाद केवल एक बार दिखता है। इसे बंद करने या छोड़ने के बाद आप इसे दोबारा नहीं खोल सकेंगे। जाने से पहले कृपया अपनी रसीद डाउनलोड या साझा कर लें।')}</p>
  </div>
  <section class="ty-hero">
    <span class="ty-check" aria-hidden="true">${icon('heart')}</span>
    <h2 class="ty-title">${L('Thank you', 'धन्यवाद')}<span id="ty-name"></span>!</h2>
    <p class="ty-lead" id="ty-lead" data-with="${L('Your donation of ₹{amt} has been received.', 'आपका ₹{amt} का दान प्राप्त हो गया है।')}" data-without="${L('Your donation has been received.', 'आपका दान प्राप्त हो गया है।')}"></p>
    <p class="ty-hari">${L('Hari Om 🙏', 'हरि ॐ 🙏')}</p>
  </section>
  <div class="ty-grid">
    <section class="ty-msg">
      <p>${L('From everyone at Hariom Ashram Kadwapani, thank you from the bottom of our hearts.', 'हरिओम आश्रम कड़वापानी के सभी सदस्यों की ओर से आपका हृदय से आभार।')}</p>
      <p>${L('Your gift reaches us in the foothills near Dehradun, where it turns into fodder and medicine for rescued cows, meals and learning for our gurukul children, and saplings for the hills. You are now part of that care, and we are truly grateful.', 'आपका दान देहरादून के पास पहाड़ की तलहटी में हम तक पहुँचता है, जहाँ यह रेस्क्यू की गई गायों के चारे और दवा, गुरुकुल के बच्चों के भोजन और शिक्षा, तथा पहाड़ों में नए पौधों में बदल जाता है। अब आप भी इस सेवा का हिस्सा हैं, और हम सच में आभारी हैं।')}</p>
      <h3>${L('What happens next', 'आगे क्या होगा')}</h3>
      <ul class="ty-list">
        <li>${L('Razorpay will send a payment confirmation to your phone or email shortly.', 'Razorpay शीघ्र ही आपके फोन या ईमेल पर भुगतान की पुष्टि भेजेगा।')}</li>
        <li>${L('Download or share your receipt now. This page cannot be reopened later.', 'अपनी रसीद अभी डाउनलोड या साझा करें। यह पृष्ठ बाद में दोबारा नहीं खुलेगा।')}</li>
        <li>${L('Any question? WhatsApp us on', 'कोई प्रश्न? हमें WhatsApp करें:')} <a href="${ORG.whatsapp}" target="_blank" rel="noopener">${ORG.whatsappDisplay}</a>.</li>
      </ul>
      <p class="ty-quote">${L('Gau seva is the highest seva. May your kindness return to you many times over.', 'गौसेवा सर्वश्रेष्ठ सेवा है। आपकी यह दया आपके जीवन में कई गुना होकर लौटे।')}</p>
      <p class="ty-actions"><a class="btn btn-ghost dark" href="${u('')}">${L('Back to home', 'होम पर जाएँ')}</a> <a class="btn btn-ghost dark" href="${u('our-work/')}">${L('See our work', 'हमारा कार्य देखें')}</a></p>
    </section>
    <aside class="ty-receipt-wrap">
      <article class="ty-receipt" id="ty-receipt" hidden>
        <header><strong>${L(ORG.name.en, ORG.name.hi)}</strong><small>${L(ORG.addr.en, ORG.addr.hi)}</small><span class="ty-badge">${L('Donation receipt', 'दान रसीद')}</span></header>
        <dl>
          <div><dt>${L('Amount', 'राशि')}</dt><dd id="r-amt"></dd></div>
          <div id="r-name-row"><dt>${L('Donor', 'दानदाता')}</dt><dd id="r-name"></dd></div>
          <div><dt>${L('Date', 'दिनांक')}</dt><dd id="r-date"></dd></div>
          <div><dt>${L('Payment ID', 'भुगतान ID')}</dt><dd id="r-id"></dd></div>
          <div><dt>${L('Status', 'स्थिति')}</dt><dd>${L('Received with thanks', 'धन्यवाद सहित प्राप्त')}</dd></div>
        </dl>
        <footer>${ORG.email} · ${ORG.whatsappDisplay}</footer>
      </article>
      <div class="ty-share" id="ty-share" hidden data-subject="${L('My donation to Hariom Ashram Kadwapani', 'हरिओम आश्रम कड़वापानी को मेरा दान')}"
        data-text="${L('I donated ₹{amt} to Hariom Ashram Kadwapani (cows, gurukul and environment).\\nPayment ID: {id}\\nDate: {date}\\nYou can give too:', 'मैंने हरिओम आश्रम कड़वापानी (गौसेवा, गुरुकुल और पर्यावरण) को ₹{amt} दान किए।\\nभुगतान ID: {id}\\nदिनांक: {date}\\nआप भी दान कर सकते हैं:')}"
        data-copied="${L('Copied to clipboard', 'क्लिपबोर्ड पर कॉपी हो गया')}" data-saved="${L('Done. Your receipt is saved. Thank you!', 'हो गया। आपकी रसीद सहेज ली गई है। धन्यवाद!')}" data-leave="${L('You have not saved your receipt yet. It cannot be opened again.', 'आपने अभी रसीद नहीं सहेजी है। यह दोबारा नहीं खुल सकेगी।')}">
        <button type="button" class="btn btn-primary ty-dl" data-share="download"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v3h16v-3"/></svg> ${L('Download receipt', 'रसीद डाउनलोड करें')}</button>
        <h3>${L('Or share it', 'या साझा करें')}</h3>
        <button type="button" class="ty-ic wa" data-share="wa" aria-label="WhatsApp" title="WhatsApp">${icon('whatsapp-f')}</button>
        <button type="button" class="ty-ic" data-share="mail" aria-label="${L('Email', 'ईमेल')}" title="${L('Email', 'ईमेल')}">${icon('mail')}</button>
        <button type="button" class="ty-ic" data-share="print" aria-label="${L('Print', 'प्रिंट')}" title="${L('Print / Save PDF', 'प्रिंट / PDF सहेजें')}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg></button>
        <button type="button" class="ty-ic" data-share="more" aria-label="${L('Share', 'साझा करें')}" title="${L('More ways to share', 'साझा करने के अन्य तरीके')}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg></button>
        <p class="note" id="ty-share-msg" role="status"></p>
      </div>
    </aside>
  </div></div>` },

{ key: 'contact', path: 'contact/', title: ['Contact Us', 'संपर्क करें'],
  desc: ['Contact Hariom Ashram Kadwapani, Karbari Grant, Dehradun 248171: phone, WhatsApp, email hoaddun@gmail.com, social media and map.', 'हरिओम आश्रम कड़वापानी, करबारी ग्रांट, देहरादून, उत्तराखंड 248171 से संपर्क करें। WhatsApp, सोशल मीडिया और मानचित्र।'],
  body: (L, u) => `<div class="container two-col"><div>
  <address><p class="row">${icon('home')}<strong>${L(ORG.name.en, ORG.name.hi)}</strong></p><p class="row">${icon('pin')}<span>${L(ORG.addr.en, ORG.addr.hi)}</span></p>${ORG.phones.map(p => `<p class="row">${icon(p.whatsapp ? 'whatsapp-f' : 'phone')}<span><a href="tel:${p.tel}">${p.display}</a>${p.whatsapp ? ` · <a href="${ORG.whatsapp}" target="_blank" rel="noopener">${L('WhatsApp', 'WhatsApp')}</a>` : ''}</span></p>`).join('')}<p class="row">${icon('mail')}<a href="mailto:${ORG.email}">${ORG.email}</a></p></address>
  <p class="social">${socialLinks()}</p>
  <a class="btn btn-ghost dark" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Kadwapani+Karbari+Grant+Dehradun+248171">${L('Open in Google Maps', 'गूगल मैप्स में खोलें')}</a></div>
  <form id="contact-form" class="form" novalidate data-fill="${L('Please fill all fields.', 'कृपया सभी फ़ील्ड भरें।')}" data-email="${ORG.email}" data-subject="${L('Message from the website', 'वेबसाइट से संदेश')}" data-sent="${L('Your email app has opened with the message. Please press Send there. You can also write to us on WhatsApp.', 'आपका ईमेल ऐप संदेश के साथ खुल गया है। कृपया वहाँ भेजें दबाएँ। आप WhatsApp पर भी लिख सकते हैं।')}">
  <label><span>${L('Your name', 'आपका नाम')}</span><input name="name" required autocomplete="name"></label>
  <label><span>${L('Email or phone', 'ईमेल या फोन')}</span><input name="contact" required></label>
  <label><span>${L('Message', 'संदेश')}</span><textarea name="message" rows="4" required></textarea></label>
  <button class="btn btn-primary" type="submit">${icon('mail')} ${L('Send Message', 'संदेश भेजें')}</button><p id="form-msg" class="note" role="status"></p></form></div>` }
];

function socialLinks() {
  const ic = { Facebook: 'facebook-f', Instagram: 'instagram-f', YouTube: 'youtube-f' };
  return Object.entries(ORG.social).map(([n, h]) => `<a class="soc" href="${h}" target="_blank" rel="noopener me" aria-label="${n}" title="${n}">${icon(ic[n])}</a>`).join('') +
    `<a class="soc" href="${ORG.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">${icon('whatsapp-f')}</a>`;
}
function postCards(L, u, list) {
  return list.map(p => `<a class="card link" href="${u('blog/' + p.slug + '/')}">${img(p.img, L(p.title.en, p.title.hi), 560, 560)}<time datetime="${p.date}">${L(fmtDate(p.date, 'en'), fmtDate(p.date, 'hi'))}</time><h3>${L(p.title.en, p.title.hi)}</h3><p>${L(p.excerpt.en, p.excerpt.hi)}</p></a>`).join('');
}

pages.splice(0, 0, ...contentPages, ...campaignPages);
pages.push(...legalPages);
// blog posts become pages too
for (const p of posts) {
  pages.push({ key: 'post-' + p.slug, path: `blog/${p.slug}/`, crumbs: ['blog'], post: p, title: [p.title.en, p.title.hi], desc: [`${p.excerpt.en} Stories and updates from Hariom Ashram Kadwapani, Dehradun.`, `${p.excerpt.hi} हरिओम आश्रम कड़वापानी, देहरादून से कहानियाँ और समाचार।`],
    body: (L, u) => `<article class="container article"><time datetime="${p.date}">${L(fmtDate(p.date, 'en'), fmtDate(p.date, 'hi'))}</time>${img(p.img, L(p.title.en, p.title.hi), 560, 560, 'fetchpriority="high" loading="eager"')}${p.body.en.map((t, i) => `<p>${L(t, p.body.hi[i])}</p>`).join('')}<p><a class="btn btn-primary" href="${u('donate/')}">${L('Support our work', 'हमारे कार्य में सहयोग करें')}</a></p></article>` });
}
const byKey = Object.fromEntries(pages.map(p => [p.key, p]));

// ---------- layout ----------
let u = p => '/' + p;
const LANGS = ['en', 'hi'];
const prefix = lang => lang === 'hi' ? '/hi/' : '/';
function render(page, lang = 'en') {
  L = lang === 'hi' ? (en, hi) => hi : en => en;
  u = p => prefix(lang) + p;
  const hi = lang === 'hi', other = hi ? 'en' : 'hi';
  const url = SITE_URL + prefix(lang) + page.path;
  const isNotFound = page.key === 'notfound';
  const altPath = prefix(other) + (isNotFound ? '' : page.path);
  const alternates = isNotFound ? '' : LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE_URL + prefix(l) + page.path}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/${page.path}">`;
  const T = L(page.title[0], page.title[1]);
  const D = L(page.desc[0], page.desc[1]);
  const full = page.key === 'home' ? L(`${ORG.name.en} | ${page.title[0]}`, `${ORG.name.hi} | ${page.title[1]}`) : L(`${page.title[0]} | ${ORG.name.en}`, `${page.title[1]} | ${ORG.name.hi}`);
  const body = page.body(L, u);
  const isCur = p => p && (page.path === p || page.path.startsWith(p));
  const lnk = (p, t, cls = '') => `<a href="${u(p)}"${cls ? ` class="${cls}"` : ''}${isCur(p) ? ' aria-current="page"' : ''}>${t}</a>`;
  // dropdown item: icon badge, title, one-line description
  const ddItem = (p, ic, t, d) => `<a href="${u(p)}"${page.path === p ? ' aria-current="page"' : ''}><span class="dd-ic">${icon(ic)}</span><span class="dd-tx"><strong>${t}</strong><small>${d}</small></span></a>`;
  const ddGroup = (p, label, menuLabel, active, items, allLabel) => `<div class="dd"><a class="nav-link" href="${u(p)}"${active ? ' aria-current="page"' : ''}>${label}<span class="caret" aria-hidden="true">${icon('chevron')}</span></a><button type="button" class="dd-toggle" aria-expanded="false" aria-label="${menuLabel}">${icon('chevron')}</button><div class="dd-menu">${items}<a class="dd-all" href="${u(p)}">${allLabel} ${icon('arrow')}</a></div></div>`;
  const workItems = [
    ['animal-rescue/', 'heart', L('Animal Rescue', 'पशु रक्षा'), L('Rescue and treatment of injured animals', 'घायल पशुओं का रेस्क्यू और उपचार')],
    ['gaushalas-cow-shelters/', 'home', L('Gaushalas', 'गौशालाएँ'), L('Shelter, fodder and care for cows', 'गायों के लिए आश्रय, चारा और देखभाल')],
    ['gurukul/', 'book', L('Gurukul', 'गुरुकुल'), L('Education and care for children', 'बच्चों की शिक्षा और देखभाल')],
    ['environment/', 'tree', L('Environment', 'पर्यावरण'), L('Tree plantation and river clean-up', 'वृक्षारोपण और नदी स्वच्छता')]];
  const campDesc = {
    'cow-fodder-kit': ['Feed rescued cows for a day', 'रेस्क्यू की गई गायों को एक दिन का भोजन'],
    'cow-medical-aid-kit': ['Treatment for injured cows', 'घायल गायों का उपचार'],
    'meal-for-children': ['Meals for gurukul children and Gausevaks', 'गुरुकुल के बच्चों और गौसेवकों को भोजन'],
    'celebrate-with-us': ['Mark a special day with seva', 'विशेष दिन को सेवा से मनाएँ'],
    'token-support-for-gaushala': ['A small gift for daily care', 'दैनिक देखभाल के लिए छोटा सहयोग']};
  const workDD = ddGroup('our-work/', L('Our Work', 'हमारा कार्य'), L('Show Our Work menu', 'हमारा कार्य मेनू खोलें'), page.key === 'work' || (page.crumbs || []).includes('work'),
    workItems.map(w => ddItem(...w)).join(''), L('All our work', 'हमारे सभी कार्य'));
  const campDD = ddGroup('campaigns/', L('Campaigns', 'अभियान'), L('Show campaign menu', 'अभियान मेनू खोलें'), page.path.startsWith('campaigns/'),
    campaigns.map(c => ddItem(`campaigns/${c.slug}/`, c.icon, L(c.title.en, c.title.hi), campDesc[c.slug] ? L(...campDesc[c.slug]) : '')).join(''), L('View all campaigns', 'सभी अभियान देखें'));
  const nav = lnk('about-hariom-ashram/', L('About', 'हमारे बारे में'), 'nav-link') + workDD + campDD + lnk('csr/', L('CSR', 'CSR'), 'nav-link') + lnk('blog/', L('Blog', 'ब्लॉग'), 'nav-link') + lnk('contact/', L('Contact', 'संपर्क'), 'nav-link');
  const fcol = (title, links) => `<nav class="foot-col" aria-label="${title}"><h2 class="foot-h">${title}</h2><ul>${links.map(([p, t]) => `<li>${lnk(p, t)}</li>`).join('')}</ul></nav>`;
  const crumbs = `<nav class="crumbs" aria-label="${L('Breadcrumb', 'ब्रेडक्रंब')}"><a href="${u('')}">${L('Home', 'होम')}</a> › ${(page.crumbs || []).map(k => `<a href="${u(byKey[k].path)}">${L(byKey[k].title[0], byKey[k].title[1])}</a> › `).join('')}<span aria-current="page">${T}</span></nav>`;
  const head = page.key === 'home' ? '' : `<header class="page-head"><div class="container">${crumbs}<h1>${T}</h1></div></header>`;
  const ogName = page.post ? page.post.img : (page.og || 'cows-in-shed');
  const ogImg = SITE_URL + `/assets/img/${ogName}.webp`;
  const [ogW, ogH] = webpSize(`assets/img/${ogName}.webp`);
  const ld = [{ '@context': 'https://schema.org', '@type': 'NGO', '@id': SITE_URL + '/#org', name: ORG.name.en, alternateName: 'Hariom Ashram', url: SITE_URL + '/', logo: SITE_URL + '/assets/logo-large.webp', image: ogImg, foundingDate: '2006',
    description: 'Gaushala, gurukul and environment work at Kadwapani, Karbari Grant, Dehradun, Uttarakhand.', sameAs: Object.values(ORG.social), areaServed: 'Uttarakhand, India', knowsLanguage: ['en', 'hi'],
    email: ORG.email, telephone: ORG.phones[0].tel,
    contactPoint: ORG.phones.map(p => ({ '@type': 'ContactPoint', telephone: p.tel, email: ORG.email, contactType: 'customer support', availableLanguage: ['en', 'hi'] })),
    address: { '@type': 'PostalAddress', streetAddress: 'Kadwapani, Karbari Grant', addressLocality: 'Dehradun', addressRegion: 'Uttarakhand', postalCode: '248171', addressCountry: 'IN' } },
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE_URL + '/#website', name: ORG.name.en, alternateName: [ORG.name.hi, 'Hariom Ashram'], url: SITE_URL + '/', inLanguage: ['en', 'hi'], publisher: { '@id': SITE_URL + '/#org' } },
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url, name: full, description: D, inLanguage: lang, isPartOf: { '@id': SITE_URL + '/#website' }, primaryImageOfPage: ogImg }];
  if (page.key !== 'home' && !isNotFound) {
    const i = hi ? 1 : 0;
    const trail = [[L('Home', 'होम'), SITE_URL + prefix(lang)], ...(page.crumbs || []).map(k => [byKey[k].title[i], SITE_URL + prefix(lang) + byKey[k].path]), [page.title[i], url]];
    ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: trail.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
  }
  if (page.ld) ld.push(...page.ld(L));
  if (page.post) ld.push({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: T, description: D, inLanguage: lang, datePublished: page.post.date, dateModified: page.post.date, image: ogImg, mainEntityOfPage: url, author: { '@type': 'Organization', name: ORG.name.en }, publisher: { '@id': SITE_URL + '/#org' } });
  const btnLabel = L('हिंदी', 'English');
  const langSwitch = `<a class="lang-switch" href="${altPath}" hreflang="${other}" lang="${other}" data-lang-toggle="${other}">${btnLabel}</a>`;
  const footName = L(ORG.name.en, ORG.name.hi), footAddr = L(ORG.addr.en, ORG.addr.hi);
  const footer = `<footer class="site-footer">
  ${footPay(L)}
  <div class="container foot-grid">
    <div class="foot-brand"><a class="foot-logo" href="${u('')}"><span class="foot-logo-img"><img src="/assets/logo.webp" alt="" width="${LOGO_W}" height="64" loading="lazy" decoding="async"></span><span><strong>${footName}</strong><small>गौशाला । गुरुकुल । पर्यावरण</small></span></a>
      <p>${L('A not-for-profit ashram serving cows, children and the environment near Dehradun since 2006.', '2006 से देहरादून के पास गौमाता, बच्चों और पर्यावरण की सेवा करने वाला एक गैर-लाभकारी आश्रम।')}</p>
      <ul class="foot-contact"><li>${icon('pin')}<span>${footAddr}</span></li><li>${icon('phone')}<span>${ORG.phones.map(p => `<a href="tel:${p.tel}">${p.display}</a>`).join('<br>')}</span></li><li>${icon('whatsapp-f')}<a href="${ORG.whatsapp}" target="_blank" rel="noopener">WhatsApp ${ORG.whatsappDisplay}</a></li><li>${icon('mail')}<a href="mailto:${ORG.email}">${ORG.email}</a></li><li>${icon('shield')}<span>${taxShort(L)}</span></li></ul>
      <p class="social">${socialLinks()}</p></div>
    ${fcol(L('Our Work', 'हमारा कार्य'), [['animal-rescue/', L('Animal Rescue', 'पशु रक्षा')], ['gaushalas-cow-shelters/', L('Gaushalas', 'गौशालाएँ')], ['gurukul/', L('Gurukul', 'गुरुकुल')], ['environment/', L('Environment', 'पर्यावरण')], ['our-work/', L('All our work', 'हमारे सभी कार्य')]])}
    ${fcol(L('Get Involved', 'जुड़ें'), [['donate/', L('Donate', 'दान करें')], ['campaigns/', L('Campaigns', 'अभियान')], ['csr/', L('CSR Partnership', 'CSR साझेदारी')], ['contact/', L('Visit or Volunteer', 'आश्रम आएँ या स्वयंसेवा करें')], ['faq/', L('FAQ', 'सामान्य प्रश्न')]])}
    ${fcol(L('Organisation', 'संस्था'), [['about-hariom-ashram/', L('About Us', 'हमारे बारे में')], ['transparency/', L('Transparency', 'पारदर्शिता')], ['blog/', L('Blog', 'ब्लॉग')], ['contact/', L('Contact Us', 'संपर्क करें')]])}
  </div>
  <div class="foot-bottom"><div class="container"><p>© ${new Date().getFullYear()} ${footName}. ${L('All rights reserved.', 'सर्वाधिकार सुरक्षित।')}</p>
    <nav class="legal-links" aria-label="${L('Legal', 'कानूनी')}">${lnk('privacy-policy/', L('Privacy Policy', 'गोपनीयता नीति'))}${lnk('terms-and-conditions/', L('Terms & Conditions', 'नियम एवं शर्तें'))}${lnk('refund-policy/', L('Refund Policy', 'धनवापसी नीति'))}</nav></div></div>
</footer>`;
  const skip = L('Skip to content', 'मुख्य सामग्री पर जाएँ'), menuLbl = L('Menu', 'मेनू'), donate = L('Donate', 'दान करें');
  const brandTitle = L('Hariom Ashram', 'हरिओम आश्रम');
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(D)}">
${isNotFound ? '' : `<link rel="canonical" href="${url}">`}${alternates}
<meta property="og:type" content="${page.post ? 'article' : 'website'}"><meta property="og:site_name" content="${esc(ORG.name.en)}"><meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(D)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${ogImg}"><meta property="og:image:type" content="image/webp"><meta property="og:image:width" content="${ogW}"><meta property="og:image:height" content="${ogH}"><meta property="og:image:alt" content="${esc(T)}"><meta property="og:locale" content="${hi ? 'hi_IN' : 'en_IN'}"><meta property="og:locale:alternate" content="${hi ? 'en_IN' : 'hi_IN'}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(full)}"><meta name="twitter:description" content="${esc(D)}"><meta name="twitter:image" content="${ogImg}"><meta name="twitter:image:alt" content="${esc(T)}">
<meta name="robots" content="${page.noindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large'}"><meta name="author" content="${esc(ORG.name.en)}"><meta name="geo.region" content="IN-UT"><meta name="geo.placename" content="Dehradun">
<meta name="theme-color" content="#2E7D32">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/assets/favicon-32.png" type="image/png" sizes="32x32"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
${page.gate ? `<script>try{if(!sessionStorage.getItem('hariomReceipt'))location.replace('${u('donate/')}')}catch(e){location.replace('${u('donate/')}')}</script>` : ''}
${hi || isNotFound ? '' : `<script>try{if(localStorage.getItem('lang')==='hi')location.replace('${altPath}'+location.search+location.hash)}catch(e){}</script>`}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">${skip}</a>
<div class="topbar"><div class="container">${icon('shield')} <span>${L('All donations are tax exempted under section 80G(5)(iii) of Income Tax Act', 'सभी दान आयकर अधिनियम की धारा 80G(5)(iii) के अंतर्गत कर-मुक्त हैं')}</span></div></div>
<header class="site-header"><div class="container nav">
  <a class="brand" href="${u('')}"><img src="/assets/logo.webp" alt="" width="${LOGO_W}" height="64"><span><strong>${brandTitle}</strong><small>गौशाला । गुरुकुल । पर्यावरण</small></span></a>
  <nav id="menu" class="menu" aria-label="${L('Main', 'मुख्य')}">${nav}
    <a class="btn btn-primary menu-donate" href="${u('donate/')}">${icon('heart')} ${donate}</a></nav>
  <div class="nav-right">
    ${langSwitch}
    <a class="btn btn-primary nav-donate" href="${u('donate/')}">${icon('heart')} ${donate}</a>
    <button type="button" class="menu-btn" aria-label="${menuLbl}" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button></div></div></header>
<main id="main">${head}<div class="${page.key === 'home' ? '' : 'section'}">${body}</div></main>
${footer}
<div class="pay-modal" id="pay-modal" hidden data-src="${ORG.razorpay}" data-sb-url="${ORG.supabaseUrl}" data-sb-key="${ORG.supabaseKey}" data-amt="${L('Amount you chose: ₹{amt}. Please enter this amount on the payment page.', 'आपकी चुनी राशि: ₹{amt}। कृपया भुगतान पृष्ठ पर यही राशि दर्ज करें।')}" data-any="${L('Enter any amount you wish on the payment page.', 'भुगतान पृष्ठ पर अपनी इच्छानुसार कोई भी राशि दर्ज करें।')}">
  <div class="pay-box" role="dialog" aria-modal="true" aria-labelledby="pay-title">
    <div class="pay-head"><div><h2 id="pay-title">${icon('heart')} ${L('Donate to Hariom Ashram', 'हरिओम आश्रम को दान करें')}</h2><p id="pay-amt"></p></div><button type="button" class="pay-close" data-pay-close aria-label="${L('Close', 'बंद करें')}">${icon('close')}</button></div>
    <div class="pay-frame"><p class="pay-loading">${L('Loading the secure payment page…', 'सुरक्षित भुगतान पृष्ठ लोड हो रहा है…')}</p><iframe title="${L('Razorpay payment page', 'Razorpay भुगतान पृष्ठ')}" allow="payment" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
    <div class="pay-foot"><span>${icon('lock')} ${L('Secured by Razorpay · UPI, cards, net banking · 80G receipt on request', 'Razorpay द्वारा सुरक्षित · UPI, कार्ड, नेट बैंकिंग · अनुरोध पर 80G रसीद')}</span><a href="${ORG.razorpay}" target="_blank" rel="noopener" data-pay-new>${L('Page not loading? Open in a new window', 'पृष्ठ नहीं खुल रहा? नई विंडो में खोलें')} ${icon('external')}</a></div>
  </div>
</div>
<script src="/js/main.js" defer></script>
</body></html>`;
}
const taxShort = L => L('80G tax exempted · Reg. No AABTH0927L22LK01', '80G कर-मुक्त · पंजीकरण संख्या AABTH0927L22LK01');
const LOGO_W = 60;

// ---------- write ----------
fs.mkdirSync(OUT + '/css', { recursive: true }); fs.mkdirSync(OUT + '/js', { recursive: true });
// If the site lives under a sub-path (e.g. github.io/hariomashram), prefix every root-relative link with it.
const BASE = new URL(SITE_URL).pathname.replace(/\/$/, '');
const fix = html => html.replace(/(href|src)="\/(?!\/)/g, `$1="${BASE}/`);
fs.writeFileSync(OUT + '/css/style.css', fs.readFileSync('src/style.css', 'utf8') + '\n' + fs.readFileSync('src/style-extra.css', 'utf8') + '\n' + fs.readFileSync('src/style-nav.css', 'utf8')); fs.copyFileSync('src/main.js', OUT + '/js/main.js');
fs.writeFileSync(OUT + '/manifest.webmanifest', fs.readFileSync('src/manifest.webmanifest', 'utf8').replaceAll('"/', `"${BASE}/`));
fs.writeFileSync(OUT + '/.nojekyll', '');
const urls = [];
for (const lang of LANGS) for (const page of pages) {
  const dir = path.join(OUT, prefix(lang), page.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), fix(render(page, lang)));
  if (!page.noindex) urls.push([lang, page]);
}
// lastmod: the newest post date for blog pages, otherwise the date of the last git commit (stable between rebuilds)
let siteDate = new Date().toISOString().slice(0, 10);
try { siteDate = (await import('node:child_process')).execSync('git log -1 --format=%cs', { encoding: 'utf8' }).trim() || siteDate; } catch {}
const lastmod = page => page.post ? page.post.date : siteDate;
const alt = page => LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL + prefix(l) + page.path}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/${page.path}"/>`;
fs.writeFileSync(OUT + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map(([l, p]) => `<url><loc>${SITE_URL + prefix(l) + p.path}</loc><lastmod>${lastmod(p)}</lastmod>${alt(p)}</url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(OUT + '/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
fs.writeFileSync(OUT + '/404.html', fix(render({ key: 'notfound', path: '404.html', title: ['Page not found', 'पृष्ठ नहीं मिला'], desc: ['Page not found', 'पृष्ठ नहीं मिला'], body: L => `<div class="container"><p>${L('Sorry, that page does not exist.', 'क्षमा करें, यह पृष्ठ मौजूद नहीं है।')} <a href="/">${L('Go home', 'होम पर जाएँ')}</a></p></div>` })).replace('index,follow,max-image-preview:large', 'noindex'));
console.log(`Built ${urls.length} pages (${pages.length} x ${LANGS.length} languages) into ${OUT}/`);
