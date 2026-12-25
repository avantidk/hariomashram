// Trust & legal pages: FAQ, Privacy Policy, Terms of Use, Donation & Refund Policy.
// Written from facts already on the site. Have them reviewed by the trust before relying on them legally.
import { ORG } from './config.mjs';
import { icon } from './helpers.mjs';
import { cta } from './blocks.mjs';

export const LEGAL_UPDATED = '2026-12-25';
const fmt = (d, lang) => new Date(d).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
const updated = L => `<p class="updated">${L('Last updated: ' + fmt(LEGAL_UPDATED, 'en'), 'अंतिम अद्यतन: ' + fmt(LEGAL_UPDATED, 'hi'))}</p>`;
const wa = L => `<a href="${ORG.whatsapp}" target="_blank" rel="noopener">${L('WhatsApp', 'WhatsApp')} ${ORG.whatsappDisplay}</a>`;
const contactBlock = L => `<div class="box legal-contact"><h2>${L('Contact us', 'संपर्क करें')}</h2><p><strong>${L(ORG.name.en, ORG.name.hi)}</strong><br>${L(ORG.addr.en, ORG.addr.hi)}<br>${L('Phone', 'फोन')}: ${ORG.phones.map(p => `<a href="tel:${p.tel}">${p.display}</a>`).join(', ')}<br>${wa(L)}<br>${L('Email', 'ईमेल')}: <a href="mailto:${ORG.email}">${ORG.email}</a></p></div>`;

// sections: [[enHeading, hiHeading, [[enPara, hiPara], ...]], ...]  A paragraph starting with "- " becomes a list item.
const prose = (L, sections) => sections.map(([eh, hh, paras]) => {
  let out = `<h2>${L(eh, hh)}</h2>`, list = [];
  const flush = () => { if (list.length) { out += `<ul>${list.join('')}</ul>`; list = []; } };
  for (const [e, h] of paras) {
    if (e.startsWith('- ')) list.push(`<li>${L(e.slice(2), h.slice(2))}</li>`);
    else { flush(); out += `<p>${L(e, h)}</p>`; }
  }
  flush();
  return out;
}).join('');

const legalPage = (L, u, intro, sections) => `<div class="container prose">${updated(L)}<p class="lead-d">${L(intro[0], intro[1])}</p>${prose(L, sections)}${contactBlock(L)}</div>`;

// ---------------- FAQ ----------------
const faqs = [
  ['What is Hariom Ashram Kadwapani?', 'हरिओम आश्रम कड़वापानी क्या है?',
   'Hariom Ashram is a not-for-profit organisation at Kadwapani, Karbari Grant, Dehradun, founded in 2006 by Mahant Anupamanand Giri Ji Maharaj. It runs gaushalas for rescued cows, a gurukul for underprivileged children and environment work such as tree plantation.',
   'हरिओम आश्रम कड़वापानी, करबारी ग्रांट, देहरादून स्थित एक गैर-लाभकारी संस्था है, जिसकी स्थापना 2006 में महंत अनुपमानंद गिरि जी महाराज ने की। यह रेस्क्यू की गई गायों के लिए गौशालाएँ, वंचित बच्चों के लिए गुरुकुल और वृक्षारोपण जैसे पर्यावरण कार्य करता है।'],
  ['How can I donate?', 'मैं दान कैसे कर सकता/सकती हूँ?',
   'Click any Donate button on this website to pay online through Razorpay, our secure payment partner, using UPI, card, net banking or wallet. You can also donate by bank transfer to the ashram’s account (details are on the Donate and Transparency pages).',
   'इस वेबसाइट के किसी भी “दान करें” बटन पर क्लिक करके हमारे सुरक्षित भुगतान साझेदार Razorpay से UPI, कार्ड, नेट बैंकिंग या वॉलेट द्वारा ऑनलाइन दान करें। आप आश्रम के बैंक खाते में ट्रांसफर करके भी दान कर सकते हैं (विवरण दान और पारदर्शिता पृष्ठ पर हैं)।'],
  ['Is my donation tax-exempt?', 'क्या मेरा दान कर-मुक्त है?',
   'Yes. Donations to Hariom Ashram Kadwapani are tax exempted under section 80G(5)(iii) of the Income Tax Act, registration number AABTH0927L22LK01. Please share your name, address and PAN with your payment details so the receipt can carry them.',
   'हाँ। हरिओम आश्रम कड़वापानी को दिया गया दान आयकर अधिनियम की धारा 80G(5)(iii) के अंतर्गत कर-मुक्त है, पंजीकरण संख्या AABTH0927L22LK01। कृपया भुगतान विवरण के साथ अपना नाम, पता और PAN भेजें, ताकि रसीद में ये शामिल हो सकें।'],
  ['How will I get my donation receipt?', 'मुझे दान की रसीद कैसे मिलेगी?',
   'Online payments get an instant payment confirmation from Razorpay by email or SMS. For your 80G receipt, send the payment screenshot or transaction reference with your name, address and PAN on WhatsApp at ' + ORG.whatsappDisplay + ' or by email to ' + ORG.email + '.',
   'ऑनलाइन भुगतान की पुष्टि Razorpay से तुरंत ईमेल या SMS द्वारा मिलती है। 80G रसीद के लिए भुगतान का स्क्रीनशॉट या ट्रांज़ैक्शन संदर्भ अपने नाम, पते और PAN के साथ WhatsApp ' + ORG.whatsappDisplay + ' पर या ईमेल ' + ORG.email + ' पर भेजें।'],
  ['Where is the ashram located?', 'आश्रम कहाँ स्थित है?',
   'The ashram is at Kadwapani, Karbari Grant, Dehradun, Uttarakhand 248171, India. You can find it on Google Maps from our Contact page.',
   'आश्रम कड़वापानी, करबारी ग्रांट, देहरादून, उत्तराखंड 248171, भारत में स्थित है। संपर्क पृष्ठ से आप इसे गूगल मैप्स पर देख सकते हैं।'],
  ['Can I visit the ashram or volunteer?', 'क्या मैं आश्रम आ सकता/सकती हूँ या स्वयंसेवा कर सकता/सकती हूँ?',
   'Yes, visitors and volunteers are welcome. Please message us on WhatsApp before you come so we can plan your visit or seva.',
   'हाँ, आगंतुकों और स्वयंसेवकों का स्वागत है। आने से पहले कृपया WhatsApp पर संदेश भेजें, ताकि हम आपकी यात्रा या सेवा की योजना बना सकें।'],
  ['What does a Cow Fodder Kit include?', 'गौ चारा किट में क्या शामिल है?',
   'A Cow Fodder Kit includes Dry Husk 5 Kg, Green Fodder 5 Kg, Grains & Pulses 5 Kg and Gur (Jaggery) 3 Kg, used to feed the rescued cows at our gaushala.',
   'गौ चारा किट में सूखा भूसा 5 किग्रा, हरा चारा 5 किग्रा, अनाज एवं दालें 5 किग्रा और गुड़ 3 किग्रा शामिल हैं, जिनसे हमारी गौशाला की रेस्क्यू की गई गायों को भोजन मिलता है।'],
  ['Can companies partner with the ashram under CSR?', 'क्या कंपनियाँ CSR के अंतर्गत आश्रम के साथ जुड़ सकती हैं?',
   'Yes. Companies can support animal welfare, education and environment projects through CSR. See our CSR page or contact us to discuss a partnership.',
   'हाँ। कंपनियाँ CSR के माध्यम से पशु कल्याण, शिक्षा और पर्यावरण परियोजनाओं में सहयोग कर सकती हैं। हमारा CSR पृष्ठ देखें या साझेदारी के लिए संपर्क करें।'],
  ['Can I donate on a birthday, anniversary or in memory of a loved one?', 'क्या मैं जन्मदिन, सालगिरह या किसी प्रियजन की स्मृति में दान कर सकता/सकती हूँ?',
   'Yes. Our Celebrate With Us campaign lets you mark special days by feeding the cows and children at the ashram.',
   'हाँ। हमारे “हमारे साथ उत्सव मनाएँ” अभियान से आप विशेष दिनों पर आश्रम की गायों और बच्चों को भोजन कराकर उन्हें यादगार बना सकते हैं।']
];

const faqPage = {
  key: 'faq', path: 'faq/', title: ['Frequently Asked Questions', 'अक्सर पूछे जाने वाले प्रश्न'],
  desc: ['Answers about donating to Hariom Ashram Kadwapani, 80G tax exemption, receipts, visiting the ashram, volunteering and CSR partnerships.', 'हरिओम आश्रम कड़वापानी को दान, 80G कर-छूट, रसीद, आश्रम आने, स्वयंसेवा और CSR साझेदारी से जुड़े प्रश्नों के उत्तर।'],
  body: (L, u) => `<div class="container prose"><div class="faq-list">${faqs.map(([eq, hq, ea, ha], i) => `<details class="faq"${i === 0 ? ' open' : ''}><summary><h2>${L(eq, hq)}</h2><span class="faq-i" aria-hidden="true">${icon('chevron')}</span></summary><p>${L(ea, ha)}</p></details>`).join('')}</div>
  <div class="box legal-contact"><h2>${L('Still have a question?', 'अभी भी कोई प्रश्न है?')}</h2><p>${L('Message us on WhatsApp and we will be happy to help.', 'WhatsApp पर संदेश भेजें, हम सहायता करेंगे।')}</p><a class="btn btn-primary" href="${ORG.whatsapp}" target="_blank" rel="noopener">${icon('whatsapp-f')} ${L('Chat on WhatsApp', 'WhatsApp पर बात करें')}</a> <a class="btn btn-ghost dark" href="${u('contact/')}">${L('Contact page', 'संपर्क पृष्ठ')}</a></div></div>${cta(L, u)}`,
  ld: L => [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([eq, hq, ea, ha]) => ({ '@type': 'Question', name: L(eq, hq), acceptedAnswer: { '@type': 'Answer', text: L(ea, ha) } })) }]
};

// ---------------- Privacy Policy ----------------
const privacyPage = {
  key: 'privacy', path: 'privacy-policy/', title: ['Privacy Policy', 'गोपनीयता नीति'],
  desc: ['How Hariom Ashram Kadwapani collects, uses and protects the personal information of donors, volunteers and website visitors.', 'हरिओम आश्रम कड़वापानी दानदाताओं, स्वयंसेवकों और वेबसाइट आगंतुकों की व्यक्तिगत जानकारी कैसे एकत्र, उपयोग और सुरक्षित करता है।'],
  body: (L, u) => legalPage(L, u,
    ['Hariom Ashram Kadwapani (“the ashram”, “we”, “us”) respects your privacy. This policy explains what information we collect when you visit hariomashram.org, donate or contact us, and how we use it.', 'हरिओम आश्रम कड़वापानी (“आश्रम”, “हम”) आपकी गोपनीयता का सम्मान करता है। यह नीति बताती है कि hariomashram.org पर आने, दान करने या हमसे संपर्क करने पर हम कौन-सी जानकारी लेते हैं और उसका उपयोग कैसे करते हैं।'],
    [
      ['Information we collect', 'हम कौन-सी जानकारी लेते हैं', [
        ['- Information you give us: your name, phone number or email, postal address, PAN (for 80G receipts) and any message you send us through the contact form, WhatsApp or other channels.', '- आपके द्वारा दी गई जानकारी: नाम, फोन नंबर या ईमेल, डाक पता, PAN (80G रसीद के लिए) और संपर्क फ़ॉर्म, WhatsApp या अन्य माध्यमों से भेजा गया कोई भी संदेश।'],
        ['- Donation details: the amount, date, purpose and payment reference of your donation. Online payments are processed by Razorpay, our payment partner; we never see or store your card, UPI PIN or bank login details.', '- दान विवरण: आपके दान की राशि, तिथि, उद्देश्य और भुगतान संदर्भ। ऑनलाइन भुगतान हमारे भुगतान साझेदार Razorpay द्वारा संसाधित होता है; हम आपके कार्ड, UPI PIN या बैंक लॉगिन विवरण न देखते हैं, न संग्रहीत करते हैं।'],
        ['- Technical information: like most websites, our hosting provider may record basic technical data such as your IP address, browser type and the pages you visit, for security and to keep the site working.', '- तकनीकी जानकारी: अधिकांश वेबसाइटों की तरह, हमारा होस्टिंग प्रदाता सुरक्षा और साइट के संचालन के लिए आपका IP पता, ब्राउज़र का प्रकार और देखे गए पृष्ठ जैसी बुनियादी जानकारी दर्ज कर सकता है।']]],
      ['How we use your information', 'हम आपकी जानकारी का उपयोग कैसे करते हैं', [
        ['- To process your donation and issue receipts, including 80G receipts.', '- आपका दान संसाधित करने और 80G सहित रसीद जारी करने के लिए।'],
        ['- To reply to your questions and coordinate visits, volunteering or CSR partnerships.', '- आपके प्रश्नों का उत्तर देने और यात्रा, स्वयंसेवा या CSR साझेदारी के समन्वय के लिए।'],
        ['- To share updates about our work, if you have asked to receive them. You can ask us to stop at any time.', '- यदि आपने अनुरोध किया है, तो हमारे कार्य की जानकारी भेजने के लिए। आप कभी भी इसे बंद करने को कह सकते हैं।'],
        ['- To meet our legal, tax and audit obligations.', '- कानूनी, कर और ऑडिट दायित्वों को पूरा करने के लिए।']]],
      ['Sharing your information', 'जानकारी साझा करना', [
        ['We do not sell, rent or trade your personal information. We share it only when needed: with the Income Tax Department for donation reporting, with payment providers to complete a payment, with an email service that delivers your contact form message to us, or when required by law.', 'हम आपकी व्यक्तिगत जानकारी बेचते, किराये पर देते या उसका व्यापार नहीं करते। हम इसे केवल आवश्यकता होने पर साझा करते हैं: दान की रिपोर्टिंग के लिए आयकर विभाग के साथ, भुगतान पूरा करने के लिए भुगतान प्रदाताओं के साथ, संपर्क फ़ॉर्म का संदेश हम तक पहुँचाने वाली ईमेल सेवा के साथ, या कानून द्वारा आवश्यक होने पर।']]],
      ['Cookies and local storage', 'कुकीज़ और लोकल स्टोरेज', [
        ['This website does not use advertising or tracking cookies. It saves only your language choice (English or Hindi) in your browser so the site opens in that language next time. Fonts are loaded from Google Fonts, which may receive your IP address.', 'यह वेबसाइट विज्ञापन या ट्रैकिंग कुकीज़ का उपयोग नहीं करती। यह केवल आपकी भाषा का चुनाव (अंग्रेज़ी या हिंदी) आपके ब्राउज़र में सहेजती है, ताकि अगली बार साइट उसी भाषा में खुले। फ़ॉन्ट Google Fonts से लोड होते हैं, जिसे आपका IP पता मिल सकता है।']]],
      ['Third-party links', 'अन्य वेबसाइटों के लिंक', [
        ['Online donations are made on Razorpay’s payment page, and our site links to WhatsApp, Facebook, Instagram, YouTube and Google Maps. Those services have their own privacy policies, which apply when you use them.', 'ऑनलाइन दान Razorpay के भुगतान पृष्ठ पर होता है, और हमारी साइट WhatsApp, Facebook, Instagram, YouTube और Google Maps से जुड़ी है। इन सेवाओं की अपनी गोपनीयता नीतियाँ हैं, जो उनके उपयोग पर लागू होती हैं।']]],
      ['How long we keep information and how we protect it', 'जानकारी कितने समय तक रखी जाती है और कैसे सुरक्षित है', [
        ['We keep donation records for as long as Indian tax and accounting law requires, and other information only as long as it is needed. Access is limited to the people who need it to do their work, and we take reasonable care to keep it safe.', 'हम दान रिकॉर्ड उतने समय तक रखते हैं जितना भारतीय कर और लेखा कानून के अनुसार आवश्यक है, और अन्य जानकारी केवल आवश्यकता तक। जानकारी तक पहुँच केवल उन्हीं लोगों तक सीमित है जिन्हें कार्य के लिए इसकी आवश्यकता है, और हम इसे सुरक्षित रखने का उचित ध्यान रखते हैं।']]],
      ['Your choices and rights', 'आपके विकल्प और अधिकार', [
        ['You can ask us to see, correct or delete the personal information we hold about you, or to stop sending you updates, by contacting us using the details below. Some donation records must be kept to meet legal requirements.', 'आप नीचे दिए विवरण से संपर्क करके हमारे पास मौजूद अपनी व्यक्तिगत जानकारी देखने, सुधारने या हटाने, या अपडेट भेजना बंद करने का अनुरोध कर सकते हैं। कानूनी आवश्यकताओं के कारण कुछ दान रिकॉर्ड रखना अनिवार्य है।']]],
      ['Children', 'बच्चे', [
        ['This website is meant for adults. We do not knowingly collect personal information from children through it. Photographs of gurukul children are published with the consent of the ashram’s management, who are responsible for their care.', 'यह वेबसाइट वयस्कों के लिए है। हम जानबूझकर इसके माध्यम से बच्चों की व्यक्तिगत जानकारी नहीं लेते। गुरुकुल के बच्चों की तस्वीरें उनकी देखभाल के लिए उत्तरदायी आश्रम प्रबंधन की सहमति से प्रकाशित की जाती हैं।']]],
      ['Changes to this policy', 'इस नीति में बदलाव', [
        ['We may update this policy from time to time. The date at the top of this page shows when it was last changed.', 'हम समय-समय पर इस नीति को अपडेट कर सकते हैं। इस पृष्ठ के ऊपर दी गई तिथि अंतिम बदलाव दर्शाती है।']]]
    ])
};

// ---------------- Terms of Use ----------------
const termsPage = {
  key: 'terms', path: 'terms-and-conditions/', title: ['Terms & Conditions', 'नियम एवं शर्तें'],
  desc: ['Terms and conditions for using the Hariom Ashram Kadwapani website and making donations to the ashram.', 'हरिओम आश्रम कड़वापानी की वेबसाइट के उपयोग और आश्रम को दान देने के नियम एवं शर्तें।'],
  body: (L, u) => legalPage(L, u,
    ['By using hariomashram.org you agree to these terms. If you do not agree, please do not use the website.', 'hariomashram.org का उपयोग करके आप इन शर्तों से सहमत होते हैं। यदि आप सहमत नहीं हैं, तो कृपया वेबसाइट का उपयोग न करें।'],
    [
      ['About us', 'हमारे बारे में', [
        ['This website is run by Hariom Ashram Kadwapani, a not-for-profit organisation at Kadwapani, Karbari Grant, Dehradun, Uttarakhand 248171, India.', 'यह वेबसाइट हरिओम आश्रम कड़वापानी द्वारा संचालित है, जो कड़वापानी, करबारी ग्रांट, देहरादून, उत्तराखंड 248171, भारत स्थित एक गैर-लाभकारी संस्था है।']]],
      ['Donations', 'दान', [
        ['- Donations are voluntary contributions to the ashram’s charitable work and are not payment for any goods or services.', '- दान आश्रम के धर्मार्थ कार्यों के लिए स्वैच्छिक योगदान है और यह किसी वस्तु या सेवा का भुगतान नहीं है।'],
        ['- Campaign items such as fodder kits or medical aid kits describe how your gift is used. The ashram may use a donation for a similar need where it is most required, for example if a campaign is already fully funded.', '- चारा किट या चिकित्सा किट जैसी अभियान वस्तुएँ बताती हैं कि आपका दान कैसे उपयोग होगा। यदि कोई अभियान पहले ही पूरा हो चुका हो, तो आश्रम दान को सबसे आवश्यक समान कार्य में लगा सकता है।'],
        ['- Please make sure the details you give us (name, address, PAN) are correct, as they are used for your 80G receipt.', '- कृपया सुनिश्चित करें कि आपके द्वारा दिए गए विवरण (नाम, पता, PAN) सही हों, क्योंकि ये आपकी 80G रसीद में उपयोग होते हैं।'],
        ['- Refunds are covered by our Donation & Refund Policy.', '- धनवापसी हमारी दान एवं धनवापसी नीति के अनुसार होती है।']]],
      ['Use of the website', 'वेबसाइट का उपयोग', [
        ['You agree to use this website only for lawful purposes and not to misuse it, attempt to break its security, or send false information through its forms.', 'आप सहमत हैं कि इस वेबसाइट का उपयोग केवल वैध उद्देश्यों के लिए करेंगे, इसका दुरुपयोग नहीं करेंगे, इसकी सुरक्षा भंग करने का प्रयास नहीं करेंगे और इसके फ़ॉर्म से गलत जानकारी नहीं भेजेंगे।']]],
      ['Content and photographs', 'सामग्री और तस्वीरें', [
        ['The text, logo and photographs on this website belong to Hariom Ashram Kadwapani unless stated otherwise. You may share links to our pages, but please ask us before reusing our photographs or content elsewhere.', 'इस वेबसाइट का पाठ, लोगो और तस्वीरें, जब तक अन्यथा न बताया गया हो, हरिओम आश्रम कड़वापानी की हैं। आप हमारे पृष्ठों के लिंक साझा कर सकते हैं, पर हमारी तस्वीरें या सामग्री अन्यत्र उपयोग करने से पहले कृपया हमसे पूछें।']]],
      ['Accuracy of information', 'जानकारी की सटीकता', [
        ['We try to keep the information on this website accurate and up to date, but it is provided “as is”. Figures such as the number of animals or children served are approximate and may change.', 'हम इस वेबसाइट की जानकारी को सटीक और अद्यतन रखने का प्रयास करते हैं, पर यह “जैसी है” उपलब्ध कराई जाती है। सेवा किए गए पशुओं या बच्चों की संख्या जैसे आँकड़े अनुमानित हैं और बदल सकते हैं।']]],
      ['Links to other websites', 'अन्य वेबसाइटों के लिंक', [
        ['We are not responsible for the content or practices of other websites we link to, such as social media or maps.', 'हम सोशल मीडिया या मानचित्र जैसी अन्य वेबसाइटों की सामग्री या कार्यप्रणाली के लिए उत्तरदायी नहीं हैं।']]],
      ['Governing law', 'लागू कानून', [
        ['These terms are governed by the laws of India. Any dispute is subject to the jurisdiction of the courts at Dehradun, Uttarakhand.', 'ये शर्तें भारत के कानूनों के अधीन हैं। किसी भी विवाद का क्षेत्राधिकार देहरादून, उत्तराखंड के न्यायालयों का होगा।']]],
      ['Changes', 'बदलाव', [
        ['We may update these terms from time to time. Continued use of the website means you accept the updated terms.', 'हम समय-समय पर इन शर्तों को अपडेट कर सकते हैं। वेबसाइट का उपयोग जारी रखने का अर्थ है कि आप अद्यतन शर्तें स्वीकार करते हैं।']]]
    ])
};

// ---------------- Donation & Refund Policy ----------------
const refundPage = {
  key: 'refund', path: 'refund-policy/', title: ['Donation & Refund Policy', 'दान एवं धनवापसी नीति'],
  desc: ['Donation, receipt, cancellation and refund policy of Hariom Ashram Kadwapani, including how to request a refund for a mistaken donation.', 'हरिओम आश्रम कड़वापानी की दान, रसीद, रद्दीकरण और धनवापसी नीति, जिसमें गलती से हुए दान की वापसी का अनुरोध करने का तरीका भी शामिल है।'],
  body: (L, u) => legalPage(L, u,
    ['Thank you for supporting Hariom Ashram Kadwapani. This policy explains how donations, receipts, cancellations and refunds are handled.', 'हरिओम आश्रम कड़वापानी का सहयोग करने के लिए धन्यवाद। यह नीति बताती है कि दान, रसीद, रद्दीकरण और धनवापसी कैसे संभाले जाते हैं।'],
    [
      ['Donations', 'दान', [
        ['All donations are voluntary and are used for the ashram’s charitable work: cow care, the gurukul and the environment. Because donations are put to use quickly, they are generally not refundable once received.', 'सभी दान स्वैच्छिक हैं और आश्रम के धर्मार्थ कार्यों में उपयोग होते हैं: गौसेवा, गुरुकुल और पर्यावरण। चूँकि दान शीघ्र उपयोग में आ जाता है, इसलिए प्राप्त होने के बाद सामान्यतः यह वापस नहीं किया जाता।']]],
      ['Mistaken or duplicate donations', 'गलती से या दोहरा दान', [
        ['If you donated by mistake, for example a wrong amount or a duplicate payment, contact us within 7 days of the donation with the payment reference. We will review your request and, if it is valid, refund the amount to the original payment method, usually within 7 to 10 working days of approval.', 'यदि आपने गलती से दान किया है, जैसे गलत राशि या दोहरा भुगतान, तो दान के 7 दिनों के भीतर भुगतान संदर्भ के साथ हमसे संपर्क करें। हम आपके अनुरोध की जाँच करेंगे और उचित होने पर स्वीकृति के बाद सामान्यतः 7 से 10 कार्य दिवसों में राशि मूल भुगतान माध्यम में वापस कर देंगे।'],
        ['If an 80G receipt has already been issued for the donation, it will be cancelled when the refund is made.', 'यदि उस दान की 80G रसीद पहले ही जारी हो चुकी है, तो धनवापसी के साथ वह रद्द कर दी जाएगी।']]],
      ['Failed transactions', 'असफल लेनदेन', [
        ['If money is deducted from your account but the payment fails, it is normally reversed automatically by your bank or the payment provider. If it is not reversed within 7 working days, please contact us with the details and we will help.', 'यदि आपके खाते से राशि कट जाए पर भुगतान असफल हो, तो सामान्यतः आपका बैंक या भुगतान प्रदाता उसे स्वतः वापस कर देता है। यदि 7 कार्य दिवसों में राशि वापस न आए, तो विवरण के साथ हमसे संपर्क करें, हम सहायता करेंगे।']]],
      ['Receipts and 80G', 'रसीद और 80G', [
        ['Donations are tax exempted under section 80G(5)(iii) of the Income Tax Act (registration number AABTH0927L22LK01). After donating, send the payment screenshot or reference on WhatsApp along with your name, address and PAN, and we will send your receipt.', 'दान आयकर अधिनियम की धारा 80G(5)(iii) के अंतर्गत कर-मुक्त है (पंजीकरण संख्या AABTH0927L22LK01)। दान के बाद भुगतान का स्क्रीनशॉट या संदर्भ अपने नाम, पते और PAN के साथ WhatsApp पर भेजें, हम आपकी रसीद भेज देंगे।']]],
      ['Cancellations', 'रद्दीकरण', [
        ['Since the ashram does not sell products or services, there is nothing to ship or cancel. If you set up a recurring donation in future, you can stop it at any time by contacting us.', 'चूँकि आश्रम कोई उत्पाद या सेवा नहीं बेचता, इसलिए भेजने या रद्द करने के लिए कुछ नहीं है। भविष्य में यदि आप नियमित दान शुरू करते हैं, तो हमसे संपर्क करके उसे कभी भी रोक सकते हैं।']]],
      ['How to request a refund', 'धनवापसी का अनुरोध कैसे करें', [
        ['Message us on WhatsApp at ' + ORG.whatsappDisplay + ' or email ' + ORG.email + ' with your name, the date and amount of the donation, the payment reference (Razorpay payment ID or bank UTR) and the reason for your request.', 'WhatsApp ' + ORG.whatsappDisplay + ' या ईमेल ' + ORG.email + ' पर अपना नाम, दान की तिथि और राशि, भुगतान संदर्भ (Razorpay पेमेंट ID या बैंक UTR) और अनुरोध का कारण भेजें।']]]
    ])
};

export default [faqPage, privacyPage, termsPage, refundPage];
