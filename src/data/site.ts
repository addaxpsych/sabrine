// Single place for every fact about the clinic that appears on the site.
//
// Anything marked NEEDED is waiting on the doctor. Leave it empty: the
// components that show it hide themselves cleanly, and nothing is invented.

const WHATSAPP_NUMBER = '201111808200';
const WHATSAPP_GREETING = 'السلام عليكم، عايزة أحجز موعد مع د. صبرين';

export const site = {
  nameAr: 'د. صبرين بدر الديب',
  nameEn: 'Dr. Sabrin Badr Aldeeb',
  shortNameEn: 'Dr. Sabrin Badr',
  titleAr: 'استشاري النساء والتوليد',
  titleEn: 'Consultant of Obstetrics & Gynecology',
  clinicAr: 'عيادة د. صبرين بدر الديب',
  taglineAr: 'رعاية واهتمام بصحة المرأة في كل مرحلة من حياتها',
  areaAr: 'مدينة 15 مايو',

  phone: {
    local: '01111808200',
    intl: '+201111808200',
    href: 'tel:+201111808200',
  },
  whatsapp: {
    number: WHATSAPP_NUMBER,
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING)}`,
  },

  address: {
    ar: 'مدينة 15 مايو، مجاورة 3، كمبوند وسط البلد، عمارة C، الدور الثاني',
    streetAr: 'مجاورة 3، كمبوند وسط البلد، عمارة C، الدور الثاني',
    en: '15th of May City, Neighbourhood 3, Wust El-Balad Compound, Building C, 2nd floor, Cairo, Egypt',
    streetEn: 'Neighbourhood 3, Wust El-Balad Compound, Building C, 2nd floor',
    localityAr: 'مدينة 15 مايو',
    localityEn: '15th of May City',
    regionAr: 'القاهرة',
    regionEn: 'Cairo',
    country: 'EG',
  },

  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61594297468992',
    facebookReels: 'https://www.facebook.com/profile.php?id=61594297468992&sk=reels_tab',
    instagram: 'https://www.instagram.com/dr.sabrin.badr.aldeeb',
  },

  // NEEDED: working days and hours. Example entry:
  // { labelAr: 'السبت إلى الأربعاء', opens: '17:00', closes: '21:00',
  //   days: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'] }
  hours: [] as { labelAr: string; opens: string; closes: string; days: string[] }[],

  // NEEDED: Google Maps pin. mapsUrl is the share link, mapsEmbedUrl is the
  // "Embed a map" iframe src, geo is the latitude and longitude of the pin.
  mapsUrl: '',
  mapsEmbedUrl: '',
  geo: null as null | { lat: number; lng: number },

  // NEEDED: email address.
  email: '',

  // NEEDED: short bio and credentials (degrees, university, memberships,
  // hospitals). Do not write years of experience or any credential until the
  // doctor supplies them.
  bioAr: [] as string[],
  credentialsAr: [] as string[],

  analytics: {
    // Google Analytics 4 measurement ID (G-XXXXXXX). When set, clicks on the
    // call, WhatsApp and address buttons are sent as events.
    gaMeasurementId: '',
  },
} as const;

export const nav = [
  { href: '/services/', label: 'الخدمات' },
  { href: '/about/', label: 'عن الدكتورة' },
  { href: '/articles/', label: 'المكتبة الصحية' },
  { href: '/faq/', label: 'أسئلة شائعة' },
  { href: '/contact/', label: 'العنوان والحجز' },
] as const;

export const trustItems = [
  {
    icon: 'care-heart',
    label: 'رعاية واهتمام',
    text: 'متابعة تناسب احتياجات كل حالة، لأن كل حالة ليها ظروفها.',
  },
  {
    icon: 'safety',
    label: 'أمان وخصوصية',
    text: 'خصوصيتك محفوظة في كل زيارة وكل استشارة.',
  },
  {
    icon: 'checkup',
    label: 'متابعة في كل مرحلة',
    text: 'من قبل الزواج، للحمل والولادة، ولكل مرحلة بعدها.',
  },
] as const;

// Section 7 of the brief: when to book a visit.
export const visitChecklist = [
  'تغيرات ملحوظة في الدورة أو عدم انتظامها بشكل متكرر',
  'نزيف أغزر من المعتاد أو نزيف بين مواعيد الدورة',
  'ألم شديد أثناء الدورة بيأثر على يومك',
  'تأخر في حدوث الحمل',
  'أعراض غير معتادة أثناء الحمل',
  'أي عرض مستمر أو مقلق',
] as const;

export const disclaimerAr = 'المعلومات دي للتوعية ومش بديل عن الكشف الطبي.';

// Known reel topics, from the published covers.
export const reelTopics = ['قصة الحمل على الأعشاب', 'الرحم المقلوب', 'الورم الليفي'] as const;
