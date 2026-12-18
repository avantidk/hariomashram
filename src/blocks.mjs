import { ORG } from './config.mjs';
import { img, icon } from './helpers.mjs';

export const taxNote = L => `<div class="tax">${icon('shield')} <span>${L(ORG.tax80g, 'आयकर अधिनियम की धारा 80G(5)(iii) के अंतर्गत कर-मुक्त, पंजीकरण संख्या AABTH0927L22LK01')}</span></div>`;

const bankDl = (L, b) => `<dl>
<dt>${L('Bank', 'बैंक')}</dt><dd>${b.bank}</dd>
<dt>IFSC</dt><dd>${b.ifsc}</dd>
<dt>${L('Account name', 'खाते का नाम')}</dt><dd>${b.name}</dd>
<dt>${L('Account number', 'खाता संख्या')}</dt><dd>${b.acc}</dd></dl>`;
const qrImg = (L, w) => img('upi-qr', L('UPI QR code of Hariom Ashram Kadwapani — scan and pay with any UPI app', 'हरिओम आश्रम कड़वापानी का UPI QR कोड — किसी भी UPI ऐप से स्कैन करके भुगतान करें'), w);

export const bankBox = L => `<div class="box"><h3>${icon('file')} ${L('Bank Transfer', 'बैंक ट्रांसफर')}</h3>
<div class="bank-opt"><h4>A. ${L('Account 1', 'खाता 1')}</h4>${bankDl(L, ORG.bank)}</div>
<div class="bank-opt"><h4>B. ${L('Account 2', 'खाता 2')}</h4>${bankDl(L, ORG.bank2)}</div>
<p class="note">${L('After transferring, please send the payment screenshot on WhatsApp for your receipt.', 'ट्रांसफर के बाद रसीद के लिए कृपया भुगतान का स्क्रीनशॉट WhatsApp पर भेजें।')}</p>
<a class="btn btn-ghost dark" target="_blank" rel="noopener" href="${ORG.whatsapp}">${icon('whatsapp-f')} ${L('Send on WhatsApp', 'WhatsApp पर भेजें')}</a></div>`;

export const qrBox = L => `<div class="box qr-box"><h3>${L('Scan & Pay (UPI)', 'स्कैन करें और भुगतान करें (UPI)')}</h3>${qrImg(L, 300)}<p class="note">${L('Scan with Google Pay, PhonePe, Paytm or any UPI app.', 'Google Pay, PhonePe, Paytm या किसी भी UPI ऐप से स्कैन करें।')}</p></div>`;

export const footPay = L => `<div class="foot-pay"><div class="container foot-pay-in">
  <div class="foot-qr">${qrImg(L, 160)}</div>
  <div class="foot-banks"><h2 class="foot-h">${L('Contribute · UPI & Bank Transfer', 'योगदान · UPI एवं बैंक ट्रांसफर')}</h2>
   <div class="foot-bank-grid">
    <div><strong>A. ${ORG.bank.name}</strong><br>${ORG.bank.bank}<br>${L('A/c', 'खाता')} ${ORG.bank.acc} · IFSC ${ORG.bank.ifsc}</div>
    <div><strong>B. ${ORG.bank2.name}</strong><br>${ORG.bank2.bank}<br>${L('A/c', 'खाता')} ${ORG.bank2.acc} · IFSC ${ORG.bank2.ifsc}</div>
   </div>
   <p>${L('Scan the QR with any UPI app, or transfer to either account and WhatsApp the screenshot for your receipt.', 'किसी भी UPI ऐप से QR स्कैन करें, या किसी भी खाते में ट्रांसफर करके रसीद के लिए स्क्रीनशॉट WhatsApp करें।')}</p></div>
</div></div>`;

export const workCards = (L, u) => `<div class="cards">
 <a class="card link" href="${u('animal-rescue/')}">${img('calves-protected-enclosure', L('Injured calves resting in a protected netted enclosure', 'सुरक्षित जालीदार बाड़े में आराम करते घायल बछड़े'), 640, 360)}<h3>${icon('heart')} ${L('Animal Rescue', 'पशु रक्षा')}</h3><p>${L('Rescue, treatment and care for injured and abandoned animals.', 'घायल और परित्यक्त पशुओं का रेस्क्यू, उपचार और देखभाल।')}</p></a>
 <a class="card link" href="${u('gaushalas-cow-shelters/')}">${img('fodder-shed-seva', L('Workers handling green fodder in the fodder shed', 'चारा शेड में हरा चारा संभालते कार्यकर्ता'), 640, 360)}<h3>${icon('home')} ${L('Gaushalas', 'गौशालाएँ')}</h3><p>${L('Three gaushalas giving shelter, fodder and medical care to cows.', 'तीन गौशालाएँ जो गायों को आश्रय, चारा और चिकित्सा देती हैं।')}</p></a>
 <a class="card link" href="${u('gurukul/')}">${img('gurukul-children-prasad', L('Gurukul children praying before a meal', 'भोजन से पहले प्रार्थना करते गुरुकुल के बच्चे'), 560, 560)}<h3>${icon('book')} ${L('Gurukul', 'गुरुकुल')}</h3><p>${L('Education, meals, shelter and care for underprivileged children.', 'वंचित बच्चों के लिए शिक्षा, भोजन, आश्रय और देखभाल।')}</p></a>
 <a class="card link" href="${u('environment/')}"><div class="icon">${icon('tree')}</div><h3>${L('Environment', 'पर्यावरण')}</h3><p>${L('Tree plantation, organic farming and river cleanliness drives.', 'वृक्षारोपण, जैविक खेती और नदी स्वच्छता अभियान।')}</p></a>
</div>`;

export const cta = (L, u) => `<section class="join"><div class="container"><h2>${L('Be part of the seva', 'सेवा से जुड़ें')}</h2><p>${L('Donate, volunteer or visit the ashram.', 'दान करें, स्वयंसेवक बनें या आश्रम आएँ।')}</p><a class="btn btn-light" href="${u('donate/')}">${icon('heart')} ${L('Donate Now', 'अभी दान करें')}</a> <a class="btn btn-ghost" href="${u('contact/')}">${icon('mail')} ${L('Contact Us', 'संपर्क करें')}</a></div></section>`;

// feature grid: [[iconName, enTitle, hiTitle, enText, hiText], ...]
export const features = (L, items) => `<div class="feat-grid">${items.map(([i, et, ht, ed, hd]) => `<div class="feat"><span class="badge">${icon(i)}</span><h3>${L(et, ht)}</h3>${ed ? `<p>${L(ed, hd)}</p>` : ''}</div>`).join('')}</div>`;
// check list: [[en, hi], ...]
export const checks = (L, items) => `<ul class="checks">${items.map(([e, h]) => `<li>${icon('check')}<span>${L(e, h)}</span></li>`).join('')}</ul>`;
// numbered steps: [[enTitle, hiTitle, enText, hiText], ...]
export const steps = (L, items) => `<ol class="steps">${items.map(([et, ht, ed, hd]) => `<li><div><h3>${L(et, ht)}</h3><p>${L(ed, hd)}</p></div></li>`).join('')}</ol>`;
export const section = (cls, inner) => `<section class="blk ${cls}"><div class="container">${inner}</div></section>`;
