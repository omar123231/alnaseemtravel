export type Language = "ar" | "en";
export type Bilingual = { ar: string; en: string };
export const text = (value: Bilingual, language: Language) => value[language];
export const contact = {
  whatsapp: "https://wa.me/97338718880",
  phone: "tel:+97317470003",
  phoneDisplay: "+973 1747 0003",
  whatsappDisplay: "+973 3871 8880",
  instagram: "https://www.instagram.com/alnaseem_travel/",
  address: null,
  hours: null,
  tiktok: null,
};
export const destinationContent = [
  {
    id: "egypt",
    name: { ar: "مصر", en: "Egypt" },
    cities: { ar: "القاهرة والإسكندرية", en: "Cairo & Alexandria" },
    description: {
      ar: "بين سحر النيل وجمال البحر المتوسط، اكتشف وجهًا جديدًا لمصر.",
      en: "Discover Egypt, from the timeless Nile to the Mediterranean coast.",
    },
    available: false,
  },
  {
    id: "iran",
    name: { ar: "إيران", en: "Iran" },
    cities: { ar: "مشهد وقم", en: "Mashhad & Qom" },
    description: {
      ar: "وجهات تجمع روحانية الزيارة وجمال العمارة والتراث.",
      en: "Discover spiritual destinations, Persian architecture and cultural heritage.",
    },
    available: false,
  },
  {
    id: "iraq",
    name: { ar: "العراق", en: "Iraq" },
    cities: { ar: "كربلاء", en: "Karbala" },
    description: {
      ar: "اكتشف كربلاء، وجهة تحمل تاريخًا عريقًا ومكانة روحانية.",
      en: "Explore Karbala, a destination of rich history and spiritual significance.",
    },
    available: false,
  },
] as const;
export type Destination = (typeof destinationContent)[number];
// Only publish confirmed package records. Missing trip terms stay null, not invented.
export type Trip = {
  id: string;
  destinationId: string;
  name: Bilingual;
  active: boolean;
  featured: boolean;
  departureDate: string | null;
  duration: Bilingual | null;
  departureCity: Bilingual | null;
  hotel: Bilingual | null;
  airline: Bilingual | null;
  price: number | null;
  currency: string | null;
  itinerary: Bilingual | null;
  included: Bilingual | null;
  excluded: Bilingual | null;
  notes: Bilingual | null;
};
export const trips: Trip[] = [];
export type Review = {
  id: string;
  name: string;
  rating: number;
  review: Bilingual;
  approved: boolean;
};
export const reviews: Review[] = [];
export const publishedReviews = (items: Review[]) => items.filter((item) => item.approved);
export const activeTrips = (items: Trip[]) => items.filter((item) => item.active);
export const services = [
  {
    id: "groups",
    title: { ar: "الرحلات الجماعية", en: "Group trips" },
    short: { ar: "تجارب تستحق المشاركة", en: "Experiences to share" },
    description: {
      ar: "استمتع باكتشاف وجهات جديدة ضمن رحلات جماعية نرتب تفاصيلها بعناية.",
      en: "Discover new destinations with carefully arranged group travel experiences.",
    },
  },
  {
    id: "flights",
    title: { ar: "حجوزات الطيران", en: "Flight reservations" },
    short: { ar: "إلى وجهتك القادمة", en: "Your next destination" },
    description: {
      ar: "نساعدك في العثور على خيارات الطيران المناسبة لوجهتك واحتياجاتك.",
      en: "Find flight options suited to your destination and travel needs.",
    },
  },
  {
    id: "hotels",
    title: { ar: "حجوزات الفنادق", en: "Hotel reservations" },
    short: { ar: "إقامة تناسب رحلتك", en: "A stay that suits you" },
    description: {
      ar: "خيارات إقامة متنوعة تساعدك على التخطيط لرحلة أكثر راحة.",
      en: "Explore accommodation options for a more comfortable journey.",
    },
  },
  {
    id: "visas",
    title: { ar: "المساعدة في التأشيرات", en: "Visa assistance" },
    short: { ar: "خطوة أقرب للسفر", en: "One step closer" },
    description: {
      ar: "نساعدك في التعرف على متطلبات التأشيرة وإجراءاتها حسب وجهتك.",
      en: "Get assistance understanding visa requirements and procedures for your destination.",
    },
  },
];
export const faqs = [
  {
    q: { ar: "كيف يمكنني حجز رحلة؟", en: "How can I book a trip?" },
    a: {
      ar: "تواصل معنا عبر واتساب على الرقم ‎+973 3871 8880 للاستفسار عن الرحلة والتفاصيل والتوفر قبل تأكيد الحجز.",
      en: "Contact us on WhatsApp at +973 3871 8880 to confirm trip details and availability before booking.",
    },
  },
  {
    q: { ar: "ماذا تشمل باقات السفر؟", en: "What is included in a travel package?" },
    a: {
      ar: "تختلف التفاصيل من رحلة لأخرى. تواصل مع فريقنا لمعرفة الإقامة والطيران والخدمات المشمولة وغير المشمولة في الرحلة التي تهمك.",
      en: "Inclusions vary by trip. Ask our team to confirm accommodation, flights, included services and exclusions for your chosen trip.",
    },
  },
  {
    q: {
      ar: "هل يمكنني حجز تذاكر الطيران بشكل منفصل؟",
      en: "Can I book flight tickets separately?",
    },
    a: {
      ar: "نعم، حجوزات الطيران من خدماتنا. تواصل معنا بوجهتك وتواريخ السفر المطلوبة للاستفسار عن الخيارات.",
      en: "Yes, flight reservations are one of our services. Contact us with your destination and preferred travel dates.",
    },
  },
  {
    q: { ar: "هل تقدمون حجوزات الفنادق؟", en: "Do you offer hotel reservations?" },
    a: {
      ar: "نعم، نساعدك في حجوزات الفنادق. أخبرنا بوجهتك واحتياجات الإقامة للاستفسار عن الخيارات المتاحة.",
      en: "Yes, we assist with hotel reservations. Share your destination and accommodation needs to explore options.",
    },
  },
  {
    q: { ar: "هل تساعدون في إجراءات التأشيرة؟", en: "Do you assist with visa applications?" },
    a: {
      ar: "نقدم المساعدة في إجراءات التأشيرات. تختلف المتطلبات حسب الوجهة وجنسية المسافر، ويخضع إصدار التأشيرة للجهات المختصة.",
      en: "We offer visa assistance. Requirements depend on your destination and nationality; issuing visas is the responsibility of the relevant authorities.",
    },
  },
  {
    q: {
      ar: "هل جميع الوجهات المعروضة متاحة للحجز؟",
      en: "Are all displayed destinations available to book?",
    },
    a: {
      ar: "الوجهات المعروضة للاستكشاف ولا تعني توفر رحلة حالية. يرجى التواصل معنا للتحقق من الرحلات والمواعيد المتاحة.",
      en: "Displayed destinations are for exploration and do not imply a currently available departure. Contact us to check current trips and dates.",
    },
  },
];
