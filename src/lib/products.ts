import carpet1 from "@/assets/product-carpet-1.jpg";
import carpet2 from "@/assets/product-carpet-2.jpg";
import carpet3 from "@/assets/product-carpet-3.jpg";
import felt1 from "@/assets/product-felt-1.jpg";
import felt2 from "@/assets/product-felt-2.jpg";
import felt3 from "@/assets/product-felt-3.jpg";

export type ProductCategory = "carpet" | "felt";

export type Product = {
  id: string;
  slug: string;
  category: ProductCategory;
  name: { en: string; uz: string };
  shortDesc: { en: string; uz: string };
  longDesc: { en: string; uz: string };
  materials: { en: string; uz: string };
  process: { en: string; uz: string };
  price: number; // USD
  image: string;
};

export const products: Product[] = [
  {
    id: "p1",
    slug: "fergana-medallion",
    category: "carpet",
    name: { en: "Fergana Medallion Carpet", uz: "Fargʻona medalonli gilam" },
    shortDesc: {
      en: "Hand-knotted wool carpet with classical medallion motif.",
      uz: "Klassik medalon naqshli qoʻlda toʻqilgan jundan gilam.",
    },
    longDesc: {
      en: "A timeless centerpiece featuring a deep red medallion framed by indigo borders. Knotted on a traditional vertical loom over six weeks.",
      uz: "Toʻq qizil medalon va indigo chegaralar bilan bezatilgan abadiy asar. Anʼanaviy vertikal dastgohda olti hafta davomida toʻqilgan.",
    },
    materials: { en: "100% hand-spun sheep wool, natural plant dyes.", uz: "100% qoʻlda yigirilgan qoʻy juni, tabiiy oʻsimlik boʻyoqlari." },
    process: {
      en: "Single-knot Persian technique, approximately 80,000 knots per square meter.",
      uz: "Bir tugunli forsiy texnika, har kvadrat metrda taxminan 80 000 tugun.",
    },
    price: 480,
    image: carpet1,
  },
  {
    id: "p2",
    slug: "tree-of-life",
    category: "carpet",
    name: { en: "Tree of Life Tapestry", uz: "Hayot daraxti gilami" },
    shortDesc: { en: "Silk-blend carpet depicting the sacred tree of life.", uz: "Muqaddas hayot daraxti tasvirlangan ipak aralash gilam." },
    longDesc: {
      en: "A soulful piece woven in saffron and burgundy, the tree of life is a symbol of fertility, renewal, and protection in Central Asian textile heritage.",
      uz: "Zafaron va sharob rangida toʻqilgan ruhli asar; hayot daraxti — Markaziy Osiyo toʻqimachilik merosida unumdorlik, yangilanish va himoya ramzi.",
    },
    materials: { en: "Wool warp with mulberry silk weft.", uz: "Jun asos, tut ipagi arqoq." },
    process: { en: "Hand-woven over 8 weeks by a single master weaver.", uz: "Yagona usta tomonidan 8 hafta davomida qoʻlda toʻqilgan." },
    price: 720,
    image: carpet2,
  },
  {
    id: "p3",
    slug: "kilim-runner",
    category: "carpet",
    name: { en: "Tribal Kilim Runner", uz: "Qabilaviy kilim yoʻlak" },
    shortDesc: { en: "Flat-woven runner with bold geometric stripes.", uz: "Yorqin geometrik chiziqli tekis toʻqilgan yoʻlak." },
    longDesc: {
      en: "A versatile runner perfect for hallways and entryways. Features traditional ram horn motifs symbolizing strength.",
      uz: "Yoʻlaklar va kirish uchun ideal koʻp qirrali yoʻlak. Kuchni anglatuvchi anʼanaviy qoʻchqor shoxi naqshlari bilan.",
    },
    materials: { en: "Hand-spun wool, natural madder and indigo dyes.", uz: "Qoʻlda yigirilgan jun, tabiiy roʻyan va indigo boʻyoqlari." },
    process: { en: "Slit-tapestry kilim technique, approx. 4 weeks.", uz: "Tirqishli kilim texnikasi, taxminan 4 hafta." },
    price: 290,
    image: carpet3,
  },
  {
    id: "p4",
    slug: "ramhorn-felt-rug",
    category: "felt",
    name: { en: "Ram Horn Felt Rug (Kigiz)", uz: "Qoʻchqor shoxli kigiz" },
    shortDesc: { en: "Classic kigiz with appliquéd ram horn motifs.", uz: "Qoʻchqor shoxi naqshlari bilan klassik kigiz." },
    longDesc: {
      en: "Made by wet-felting layers of wool, then hand-stitching contrasting motifs. Soft, durable, and naturally insulating.",
      uz: "Jun qatlamlarini ho‘l kigiz qilib, keyin qoʻlda turli xil naqshlar tikilgan. Yumshoq, mustahkam va tabiiy issiqlik saqlovchi.",
    },
    materials: { en: "Pure wool, natural dyes.", uz: "Toza jun, tabiiy boʻyoqlar." },
    process: { en: "Wet-felting technique passed down for 7 generations.", uz: "7 avloddan beri davom etayotgan ho‘l kigiz texnikasi." },
    price: 220,
    image: felt1,
  },
  {
    id: "p5",
    slug: "tulip-felt-slippers",
    category: "felt",
    name: { en: "Tulip Felt Slippers", uz: "Lola naqshli kigiz oyoq kiyim" },
    shortDesc: { en: "Hand-embroidered felt slippers in saffron wool.", uz: "Zafaron rangidagi qoʻlda kashta tikilgan kigiz oyoq kiyim." },
    longDesc: {
      en: "Cozy slippers featuring traditional tulip embroidery — a symbol of spring and rebirth in Uzbek folklore.",
      uz: "Anʼanaviy lola kashtasi bilan qulay oyoq kiyim — oʻzbek xalq ogʻzaki ijodida bahor va qayta tugʻilish ramzi.",
    },
    materials: { en: "Felted wool exterior, leather sole.", uz: "Kigiz tashqi qismi, charm taglik." },
    process: { en: "Hand-felted and embroidered in 3 days.", uz: "3 kun ichida qoʻlda kigizlangan va kashta tikilgan." },
    price: 65,
    image: felt2,
  },
  {
    id: "p6",
    slug: "pomegranate-wallhanging",
    category: "felt",
    name: { en: "Pomegranate Wall Hanging", uz: "Anor naqshli devor bezagi" },
    shortDesc: { en: "Felt tapestry with pomegranate and bird motifs.", uz: "Anor va qush naqshli kigiz pano." },
    longDesc: {
      en: "The pomegranate symbolizes abundance and the bird represents the soul's journey. A meaningful piece for any home.",
      uz: "Anor — moʻl-koʻlchilik ramzi, qush — qalb sayohati ramzi. Har qanday uy uchun maʼnoli asar.",
    },
    materials: { en: "Felted wool with hand-stitched details.", uz: "Qoʻlda tikilgan tafsilotlar bilan kigiz." },
    process: { en: "Layered felting with appliqué — 2 weeks.", uz: "Qatlamli kigizlash va applikatsiya — 2 hafta." },
    price: 180,
    image: felt3,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
