import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "en" | "uz";

type Dict = Record<string, { en: string; uz: string }>;

export const dict: Dict = {
  // Nav
  "nav.home": { en: "Home", uz: "Bosh sahifa" },
  "nav.products": { en: "Products", uz: "Mahsulotlar" },
  "nav.about": { en: "About", uz: "Biz haqimizda" },
  "nav.achievements": { en: "Achievements", uz: "Yutuqlarimiz" },
  "nav.contact": { en: "Contact", uz: "Aloqa" },
  "nav.cart": { en: "Cart", uz: "Savatcha" },

  // Hero
  "hero.eyebrow": { en: "Since 2012 · Handmade in Uzbekistan", uz: "2012-yildan beri · Oʻzbekistonda qoʻlda toʻqilgan" },
  "hero.title": { en: "Threads of Heritage,\nWoven by Hand", uz: "Meros iplari,\nqoʻlda toʻqilgan" },
  "hero.subtitle": {
    en: "Handcrafted Uzbek carpets and felt artistry — preserving centuries of weaving tradition, one knot at a time.",
    uz: "Qoʻlda yasalgan oʻzbek gilamlari va kigiz sanʼati — har bir tugun bilan asrlar anʼanasini saqlab qolamiz.",
  },
  "hero.ctaShop": { en: "Explore Collection", uz: "Kolleksiyani koʻrish" },
  "hero.ctaStory": { en: "Our Story", uz: "Bizning hikoyamiz" },

  // Sections
  "section.featured": { en: "Featured Pieces", uz: "Tanlangan mahsulotlar" },
  "section.featured.sub": { en: "A curated selection from our atelier", uz: "Ustaxonamizdan tanlangan asarlar" },
  "section.about": { en: "Our Story", uz: "Hikoyamiz" },
  "section.achievements": { en: "Recognition", uz: "Eʼtiroflar" },
  "section.viewAll": { en: "View all products", uz: "Barcha mahsulotlar" },

  // About
  "about.body1": {
    en: "Founded in 2012, our atelier is rooted in the ancient weaving traditions of the Fergana Valley. Each carpet and felt piece is born from natural wool, hand-dyed with botanical pigments, and shaped over weeks — sometimes months — at the loom.",
    uz: "2012-yilda tashkil etilgan ustaxonamiz Fargʻona vodiysining qadimiy toʻqimachilik anʼanalariga asoslangan. Har bir gilam va kigiz tabiiy jundan, oʻsimlik boʻyoqlari bilan boʻyalib, dastgohda haftalar — baʼzan oylar davomida tayyorlanadi.",
  },
  "about.body2": {
    en: "We work with master craftswomen whose families have practiced this art for generations. Our pieces are not products — they are stories, geometry, and prayer made tactile.",
    uz: "Biz bilan asrlar davomida ushbu sanʼatni avloddan-avlodga oʻtkazib kelayotgan usta ayollar ishlaydi. Mahsulotlarimiz — bu shunchaki buyum emas, balki hissiy tarzda ifodalangan hikoyalar, geometriya va duo.",
  },

  // Achievements
  "ach.1.title": { en: "Mo'tabar Ayol", uz: "Moʻtabar Ayol" },
  "ach.1.desc": { en: "National recognition for women contributing to cultural heritage and traditional crafts.", uz: "Madaniy meros va anʼanaviy hunarmandchilikka hissa qoʻshgan ayollar uchun davlat eʼtirofi." },
  "ach.2.title": { en: "Mehnat Faxriysi", uz: "Mehnat Faxriysi" },
  "ach.2.desc": { en: "Honored title for distinguished service and lifelong dedication to handicraft mastery.", uz: "Hunarmandchilikka umrbod bagʻishlangan xizmatlar uchun faxriy unvon." },
  "ach.3.title": { en: "Export Excellence", uz: "Eksport Yutugʻi" },
  "ach.3.desc": { en: "Our pieces grace homes across Europe, Asia, and the Americas.", uz: "Asarlarimiz Yevropa, Osiyo va Amerikadagi uylarni bezab turibdi." },

  // Products
  "products.title": { en: "The Collection", uz: "Kolleksiya" },
  "products.subtitle": { en: "Every piece is one of a kind", uz: "Har bir asar — yagona" },
  "filter.all": { en: "All", uz: "Hammasi" },
  "filter.carpet": { en: "Carpets", uz: "Gilamlar" },
  "filter.felt": { en: "Felt", uz: "Kigiz" },
  "product.addToCart": { en: "Add to Cart", uz: "Savatga qoʻshish" },
  "product.outOfStock": { en: "Made to order", uz: "Buyurtma asosida" },
  "product.materials": { en: "Materials", uz: "Materiallar" },
  "product.process": { en: "Craftsmanship", uz: "Hunarmandchilik" },
  "product.quantity": { en: "Quantity", uz: "Miqdor" },
  "product.total": { en: "Total", uz: "Jami" },
  "product.back": { en: "Back to collection", uz: "Kolleksiyaga qaytish" },
  "product.notFound": { en: "Product not found", uz: "Mahsulot topilmadi" },

  // Cart
  "cart.title": { en: "Your Cart", uz: "Savatchangiz" },
  "cart.empty": { en: "Your cart is quiet for now.", uz: "Savatchangiz hozircha boʻsh." },
  "cart.continue": { en: "Continue shopping", uz: "Xaridni davom ettirish" },
  "cart.subtotal": { en: "Subtotal", uz: "Oraliq jami" },
  "cart.total": { en: "Total", uz: "Jami" },
  "cart.checkout": { en: "Proceed to Order", uz: "Buyurtmani rasmiylashtirish" },
  "cart.remove": { en: "Remove", uz: "Olib tashlash" },

  // Order modal
  "order.title": { en: "Place Your Order", uz: "Buyurtma berish" },
  "order.subtitle": { en: "We'll contact you to confirm details.", uz: "Tafsilotlarni tasdiqlash uchun siz bilan bogʻlanamiz." },
  "order.fullName": { en: "Full Name", uz: "Ism familiya" },
  "order.phone": { en: "Phone Number", uz: "Telefon raqam" },
  "order.address": { en: "Delivery Address", uz: "Yetkazib berish manzili" },
  "order.oferta": {
    en: "I agree to the terms of offer (oferta) and personal data processing.",
    uz: "Men oferta shartlari va shaxsiy maʼlumotlarni qayta ishlashga roziman.",
  },
  "order.submit": { en: "Place Order", uz: "Buyurtma berish" },
  "order.submitting": { en: "Sending…", uz: "Yuborilmoqda…" },
  "order.success": { en: "Order received! We'll be in touch shortly.", uz: "Buyurtma qabul qilindi! Tez orada siz bilan bogʻlanamiz." },
  "order.error": { en: "Something went wrong. Please try again.", uz: "Xatolik yuz berdi. Qayta urinib koʻring." },

  // Validation
  "v.nameMin": { en: "Name must be at least 2 characters", uz: "Ism kamida 2 ta harfdan iborat boʻlishi kerak" },
  "v.phoneMin": { en: "Please enter a valid phone number", uz: "Toʻgʻri telefon raqam kiriting" },
  "v.addressMin": { en: "Please enter a delivery address", uz: "Yetkazib berish manzilini kiriting" },
  "v.oferta": { en: "Please accept the terms to continue", uz: "Davom etish uchun shartlarga rozi boʻling" },

  // Contact
  "contact.title": { en: "Get in Touch", uz: "Biz bilan bogʻlaning" },
  "contact.subtitle": { en: "We'd love to hear from you", uz: "Sizdan xabar olishdan xursand boʻlamiz" },
  "contact.name": { en: "Your name", uz: "Ismingiz" },
  "contact.email": { en: "Your email", uz: "Email" },
  "contact.message": { en: "Message", uz: "Xabar" },
  "contact.send": { en: "Send message", uz: "Xabar yuborish" },
  "contact.sent": { en: "Thank you — we'll reply soon.", uz: "Rahmat — tez orada javob beramiz." },
  "contact.address": { en: "Workshop", uz: "Ustaxona" },
  "contact.hours": { en: "Hours", uz: "Ish vaqti" },
  "contact.hoursValue": { en: "Mon–Sat · 9:00–18:00", uz: "Du–Sha · 9:00–18:00" },

  // Footer
  "footer.tagline": { en: "Heritage, woven for the world.", uz: "Dunyo uchun toʻqilgan meros." },
  "footer.rights": { en: "All rights reserved.", uz: "Barcha huquqlar himoyalangan." },
};

type I18nCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof typeof dict | string) => string;
};

const I18nContext = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved === "en" || saved === "uz") setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (key: string) => {
    const entry = dict[key];
    if (!entry) return key;
    return entry[lang];
  };

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
