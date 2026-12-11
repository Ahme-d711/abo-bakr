import type { Branch } from "@/types";

export const mockBranches: Branch[] = [
  {
    id: "al-souq",
    slug: "al-souq",
    nameAr: "فرع السوق",
    nameEn: "Al Souq Branch",
    taglineAr: "احتياجات البيت اليومية من أجود السلع الغذائية",
    taglineEn: "Everyday pantry essentials & trusted Egyptian groceries",
    descriptionAr:
      "وجهتك اليومية لجميع أساسيات المطبخ المصري: أجود أنواع الأرز، الزيوت النقية، السمن البلدي، المكرونة، البقوليات، العسل الطبيعي، ومستلزمات البيت المختارة بعناية.",
    descriptionEn:
      "Your daily destination for Egyptian kitchen staples: premium white and basmati rice, pure cooking and olive oils, baladi ghee, artisan pasta, legumes, raw honey, and household essentials.",
    addressAr: "شارع التحرير الرئيسي — بجوار ميدان السوق، القاهرة",
    addressEn: "Main El-Tahrir St., Next to Al Souq Square, Cairo",
    phone: "+20 100 245 8891",
    whatsapp: "201002458891",
    hoursAr: "يومياً من ٨:٣٠ ص حتى ١٢:٠٠ منتصف الليل",
    hoursEn: "Daily 8:30 AM – 12:00 AM",
    deliveryTimeAr: "٦٠ – ٩٠ دقيقة داخل نطاق التغطية",
    deliveryTimeEn: "60 – 90 mins within delivery zones",
    image: "/images/branches/al-souq.jpg",
    accentToken: "souq",
    highlightsAr: [
      "أرز وبقوليات منقاة ومعبأة بعناية",
      "زيوت معصورة على البارد وسمن بلدي طبيعي",
      "تغليف آمن ومناسب لطلبات الأسرة الشهرية",
    ],
    highlightsEn: [
      "Carefully graded Egyptian rice & pantry legumes",
      "Cold-pressed olive oils & authentic baladi ghee",
      "Secure packaging tailored for weekly & monthly family orders",
    ],
    isActive: true,
  },
  {
    id: "al-atara",
    slug: "al-atara",
    nameAr: "فرع العطارة",
    nameEn: "Al Atara Branch",
    taglineAr: "أصالة التوابل المطحونة طازجاً والأعشاب والمكسرات",
    taglineEn: "Freshly ground spices, botanical herbs & roasted nuts",
    descriptionAr:
      "بيت العطارة الأصيل في سوق أبو بكر: توابل وبهارات مطحونة يومياً، خلطات شرقية خاصة، أعشاب طبيعية، تمور فاخرة، ومكسرات محمصة طازجة تحتفظ بكامل نكهتها.",
    descriptionEn:
      "Abo Bakr Souq's heritage spice house: daily stone-ground spices, signature Middle Eastern blends, botanical herbs, Medjool dates, and freshly roasted nuts packed for peak aroma.",
    addressAr: "شارع العطارين الجديد — عمارة أبو بكر، القاهرة",
    addressEn: "New El-Attarin St., Abo Bakr Building, Cairo",
    phone: "+20 100 245 8892",
    whatsapp: "201002458892",
    hoursAr: "يومياً من ٩:٣٠ ص حتى ١١:٣٠ مساءً",
    hoursEn: "Daily 9:30 AM – 11:30 PM",
    deliveryTimeAr: "٦٠ – ٩٠ دقيقة داخل نطاق التغطية",
    deliveryTimeEn: "60 – 90 mins within delivery zones",
    image: "/images/branches/al-atara.jpg",
    accentToken: "atara",
    highlightsAr: [
      "طحن طازج للتوابل والبهارات قبل التغليف",
      "خلطات سبع بهارات وحواوشي وشاورما أصلية",
      "مكسرات محمصة وأعشاب طبيعية مختارة بعناية",
    ],
    highlightsEn: [
      "Spices freshly ground prior to airtight packing",
      "Signature Seven Spices, Hawawshi & Levantine blends",
      "Roasted nuts, premium dates & pure botanical herbs",
    ],
    isActive: true,
  },
];
