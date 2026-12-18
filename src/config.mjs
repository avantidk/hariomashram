// Change SITE_URL to the real domain before launch (used for canonical URLs, sitemap, hreflang).
export const SITE_URL = process.env.SITE_URL || 'https://hariomashram.org';
export const ORG = {
  name: { en: 'Hariom Ashram Kadwapani', hi: 'हरिओम आश्रम कड़वापानी' },
  addr: {
    en: 'Kadwapani, Karbari Grant, Dehradun, Uttarakhand 248171, India',
    hi: 'कड़वापानी, करबारी ग्रांट, देहरादून, उत्तराखंड 248171, भारत'
  },
  whatsapp: 'https://api.whatsapp.com/send?phone=918193989452',
  whatsappDisplay: '+91 81939 89452',
  email: 'hoaddun@gmail.com',
  phones: [ // first is the main number; the WhatsApp one is marked
    { display: '+91 98975 04931', tel: '+919897504931' },
    { display: '+91 81939 89452', tel: '+918193989452', whatsapp: true }
  ],
  // Online donations: Razorpay.me page, opened in a pop-up on the site by every Donate button
  razorpay: 'https://razorpay.me/@hariomashram',
  // Supabase: public (publishable) key only; secrets live in Supabase Edge Function secrets
  supabaseUrl: 'https://wxkgqzjiluyuvaasltoa.supabase.co',
  supabaseKey: 'sb_publishable_PDEUlf_BxXfDKPIj2EeHHw_5vIHyJvD',
  social: {
    Facebook: 'https://www.facebook.com/hoaddun',
    Instagram: 'https://www.instagram.com/hoaddun',
    YouTube: 'https://www.youtube.com/@hoaddun'
  },
  bank: {
    bank: 'IDBI, Jhiverhedi, Dehradun',
    ifsc: 'IBKL0001768',
    name: 'HARI OM ASHRAM KADWAPANI',
    acc: '1768 1020 0000 0897'
  },
  bank2: {
    bank: 'HDFC Bank, Santosh Tower, Saharanpur Rd, Majra, Dehradun 248001',
    ifsc: 'HDFC0004879',
    name: 'HARIOM ASHRAM TIMLI',
    acc: '5020 0074 3855 48'
  },
  tax80g: 'Tax exempted under section 80G(5)(iii) of Income Tax Act vide registration No AABTH0927L22LK01'
};
