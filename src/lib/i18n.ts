import type { DisplayCurrency, SupportedLocale } from '@/src/types/education';

export interface LocaleConfig {
  code: SupportedLocale;
  label: string;
  nativeLabel: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LOCALES: LocaleConfig[] = [
  { code: 'en', label: 'English', nativeLabel: 'EN', dir: 'ltr' },
  { code: 'es', label: 'Spanish', nativeLabel: 'ES', dir: 'ltr' },
  { code: 'de', label: 'German', nativeLabel: 'DE', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeLabel: 'FR', dir: 'ltr' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'HI', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'AR', dir: 'rtl' },
];

export const CURRENCY_OPTIONS: Array<{
  code: DisplayCurrency;
  symbol: string;
  approxPerUsd: number;
}> = [
  { code: 'USD', symbol: '$', approxPerUsd: 1 },
  { code: 'EUR', symbol: '€', approxPerUsd: 0.92 },
  { code: 'GBP', symbol: '£', approxPerUsd: 0.79 },
  { code: 'AUD', symbol: 'A$', approxPerUsd: 1.53 },
  { code: 'CAD', symbol: 'CA$', approxPerUsd: 1.39 },
  { code: 'INR', symbol: '₹', approxPerUsd: 84.5 },
];

export interface UiStrings {
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  searchAction: string;
  navCountries: string;
  navUniversities: string;
  navCourses: string;
  navScholarships: string;
  navAdmissionsVisa: string;
  navCostsWork: string;
  navCompare: string;
  navFreeTools: string;
  entryUniversitiesTitle: string;
  entryUniversitiesDesc: string;
  entryScholarshipsTitle: string;
  entryScholarshipsDesc: string;
  entryCountriesTitle: string;
  entryCountriesDesc: string;
  priorityDestinationsTitle: string;
  modulesHubTitle: string;
  trustBannerTitle: string;
  trustBannerBody: string;
  awaitingVerification: string;
  officiallyVerified: string;
  secondaryVerified: string;
}

const TRANSLATIONS: Record<SupportedLocale, UiStrings> = {
  en: {
    tagline: 'Find Your Future. Anywhere in the World.',
    heroTitle: 'Find Your Future. Anywhere in the World.',
    heroSubtitle:
      'Public, non-commercial study abroad intelligence across all 249 countries and territories. Direct links to official education regulators, immigration portals, and verified universities.',
    searchPlaceholder: 'Search countries, universities, courses, or scholarships...',
    searchAction: 'Search',
    navCountries: 'Countries',
    navUniversities: 'Universities',
    navCourses: 'Courses',
    navScholarships: 'Scholarships',
    navAdmissionsVisa: 'Admissions & Visa',
    navCostsWork: 'Costs & Work',
    navCompare: 'Compare',
    navFreeTools: 'Free Tools',
    entryUniversitiesTitle: 'Find Universities & Courses',
    entryUniversitiesDesc: 'Verify official national accreditation registers and browse public degree catalogs.',
    entryScholarshipsTitle: 'Find Scholarships',
    entryScholarshipsDesc: 'Explore verified government and bilateral fellowships with official application links.',
    entryCountriesTitle: 'Explore Countries',
    entryCountriesDesc: 'Browse all 249 ISO-3166 countries and territories with transparent verification status.',
    priorityDestinationsTitle: 'Priority Destinations (Tier 1)',
    modulesHubTitle: '20 Integrated Study Intelligence Modules',
    trustBannerTitle: 'Public Information & Zero-Fabrication Policy',
    trustBannerBody:
      'StudyAbroadFinder.com is an independent, non-commercial public reference. We never invent universities, tuition fees, deadlines, or visa rules. Unaudited modules display "Awaiting Official Verification" and link strictly to official government and regulator portals.',
    awaitingVerification: 'Awaiting Official Verification',
    officiallyVerified: 'Officially Verified',
    secondaryVerified: 'Secondary Verified',
  },
  es: {
    tagline: 'Encuentra tu futuro. En cualquier lugar del mundo.',
    heroTitle: 'Encuentra tu futuro. En cualquier lugar del mundo.',
    heroSubtitle:
      'Información pública y transparente para estudiar en el extranjero en 249 países y territorios, con enlaces directos a reguladores oficiales y portales de visado.',
    searchPlaceholder: 'Buscar países, universidades, cursos o becas...',
    searchAction: 'Buscar',
    navCountries: 'Países',
    navUniversities: 'Universidades',
    navCourses: 'Cursos',
    navScholarships: 'Becas',
    navAdmissionsVisa: 'Admisión y Visas',
    navCostsWork: 'Costos y Trabajo',
    navCompare: 'Comparar',
    navFreeTools: 'Herramientas',
    entryUniversitiesTitle: 'Universidades y Cursos',
    entryUniversitiesDesc: 'Consulta registros oficiales de acreditación y catálogos universitarios públicos.',
    entryScholarshipsTitle: 'Encontrar Becas',
    entryScholarshipsDesc: 'Explora becas gubernamentales verificadas con enlaces oficiales de solicitud.',
    entryCountriesTitle: 'Explorar Países',
    entryCountriesDesc: 'Directorio completo de 249 países y territorios ISO-3166.',
    priorityDestinationsTitle: 'Destinos Prioritarios (Nivel 1)',
    modulesHubTitle: '20 Módulos Integrados de Información',
    trustBannerTitle: 'Política de Transparencia y Fuentes Oficiales',
    trustBannerBody:
      'StudyAbroadFinder.com es una guía pública independiente. Nunca inventamos tasas ni requisitos. Los módulos sin auditoría muestran "Awaiting Official Verification".',
    awaitingVerification: 'Pendiente de Verificación Oficial',
    officiallyVerified: 'Verificado Oficialmente',
    secondaryVerified: 'Verificación Secundaria',
  },
  de: {
    tagline: 'Finde deine Zukunft. Überall auf der Welt.',
    heroTitle: 'Finde deine Zukunft. Überall auf der Welt.',
    heroSubtitle:
      'Öffentliche, unabhängige Studieninformationen für alle 249 Länder und Territorien mit direkten Links zu Bildungsministerien und Einwanderungsbehörden.',
    searchPlaceholder: 'Länder, Hochschulen, Studiengänge oder Stipendien suchen...',
    searchAction: 'Suchen',
    navCountries: 'Länder',
    navUniversities: 'Hochschulen',
    navCourses: 'Studiengänge',
    navScholarships: 'Stipendien',
    navAdmissionsVisa: 'Zulassung & Visum',
    navCostsWork: 'Kosten & Arbeit',
    navCompare: 'Vergleichen',
    navFreeTools: 'Rechner',
    entryUniversitiesTitle: 'Hochschulen & Studiengänge',
    entryUniversitiesDesc: 'Offizielle Akkreditierungsregister und staatliche Hochschulportale prüfen.',
    entryScholarshipsTitle: 'Stipendien finden',
    entryScholarshipsDesc: 'Geprüfte staatliche Stipendienprogramme mit direkten Bewerbungslinks.',
    entryCountriesTitle: 'Länder entdecken',
    entryCountriesDesc: 'Vollständiges Verzeichnis aller 249 ISO-3166-Länder und Territorien.',
    priorityDestinationsTitle: 'Prioritätsziele (Tier 1)',
    modulesHubTitle: '20 Integrierte Informationsmodule',
    trustBannerTitle: 'Transparenz & Offizielle Quellen',
    trustBannerBody:
      'StudyAbroadFinder.com erfindet keine Gebühren, Fristen oder Visaregeln. Nicht geprüfte Bereiche sind transparent gekennzeichnet.',
    awaitingVerification: 'Offizielle Prüfung ausstehend',
    officiallyVerified: 'Offiziell geprüft',
    secondaryVerified: 'Sekundär geprüft',
  },
  fr: {
    tagline: 'Trouvez votre avenir. Partout dans le monde.',
    heroTitle: 'Trouvez votre avenir. Partout dans le monde.',
    heroSubtitle:
      'Information publique et transparente sur les études à l’étranger dans 249 pays et territoires, avec liens directs vers les ministères et autorités de visa.',
    searchPlaceholder: 'Rechercher pays, universités, formations ou bourses...',
    searchAction: 'Rechercher',
    navCountries: 'Pays',
    navUniversities: 'Universités',
    navCourses: 'Formations',
    navScholarships: 'Bourses',
    navAdmissionsVisa: 'Admission & Visa',
    navCostsWork: 'Coûts & Travail',
    navCompare: 'Comparer',
    navFreeTools: 'Outils gratuits',
    entryUniversitiesTitle: 'Universités & Formations',
    entryUniversitiesDesc: 'Vérifiez les registres officiels d’accréditation et les catalogues publics.',
    entryScholarshipsTitle: 'Trouver des Bourses',
    entryScholarshipsDesc: 'Explorez les bourses gouvernementales vérifiées avec liens officiels.',
    entryCountriesTitle: 'Explorer les Pays',
    entryCountriesDesc: 'Répertoire complet des 249 pays et territoires ISO-3166.',
    priorityDestinationsTitle: 'Destinations Prioritaires (Niveau 1)',
    modulesHubTitle: '20 Modules d’Information Intégrés',
    trustBannerTitle: 'Transparence et Sources Officielles',
    trustBannerBody:
      'StudyAbroadFinder.com est un annuaire public indépendant. Aucune donnée n’est inventée ; les sections en attente indiquent clairement leur statut.',
    awaitingVerification: 'En attente de vérification officielle',
    officiallyVerified: 'Vérifié officiellement',
    secondaryVerified: 'Vérifié (source secondaire)',
  },
  hi: {
    tagline: 'अपना भविष्य खोजें। दुनिया में कहीं भी।',
    heroTitle: 'अपना भविष्य खोजें। दुनिया में कहीं भी।',
    heroSubtitle:
      'सभी 249 देशों और क्षेत्रों के लिए सार्वजनिक, पारदर्शी विदेश अध्ययन जानकारी — आधिकारिक शिक्षा नियामकों और वीज़ा पोर्टलों के सीधे लिंक के साथ।',
    searchPlaceholder: 'देश, विश्वविद्यालय, कोर्स या छात्रवृत्ति खोजें...',
    searchAction: 'खोजें',
    navCountries: 'देश',
    navUniversities: 'विश्वविद्यालय',
    navCourses: 'कोर्स',
    navScholarships: 'छात्रवृत्ति',
    navAdmissionsVisa: 'प्रवेश व वीज़ा',
    navCostsWork: 'लागत व कार्य',
    navCompare: 'तुलना करें',
    navFreeTools: 'मुफ़्त टूल',
    entryUniversitiesTitle: 'विश्वविद्यालय और कोर्स खोजें',
    entryUniversitiesDesc: 'आधिकारिक मान्यता रजिस्टर और सार्वजनिक विश्वविद्यालय पोर्टल देखें।',
    entryScholarshipsTitle: 'छात्रवृत्ति खोजें',
    entryScholarshipsDesc: 'आधिकारिक आवेदन लिंक के साथ सत्यापित सरकारी छात्रवृत्तियाँ देखें।',
    entryCountriesTitle: 'देश देखें',
    entryCountriesDesc: 'सभी 249 ISO-3166 देशों और क्षेत्रों की पूरी निर्देशिका।',
    priorityDestinationsTitle: 'प्रमुख गंतव्य (टियर 1)',
    modulesHubTitle: '20 एकीकृत अध्ययन मॉड्यूल',
    trustBannerTitle: 'सार्वजनिक जानकारी और शून्य-कल्पना नीति',
    trustBannerBody:
      'StudyAbroadFinder.com एक स्वतंत्र सार्वजनिक संदर्भ है। हम कभी भी नकली शुल्क या वीज़ा नियम नहीं बनाते।',
    awaitingVerification: 'आधिकारिक सत्यापन की प्रतीक्षा',
    officiallyVerified: 'आधिकारिक रूप से सत्यापित',
    secondaryVerified: 'द्वितीयक सत्यापित',
  },
  ar: {
    tagline: 'اكتشف مستقبلك. في أي مكان في العالم.',
    heroTitle: 'اكتشف مستقبلك. في أي مكان في العالم.',
    heroSubtitle:
      'دليل عام وشفاف للدراسة في الخارج يغطي 249 دولة وإقليماً، مع روابط مباشرة للهيئات التعليمية الرسمية وبوابات التأشيرات.',
    searchPlaceholder: 'ابحث عن الدول، الجامعات، التخصصات، أو المنح الدراسية...',
    searchAction: 'بحث',
    navCountries: 'الدول',
    navUniversities: 'الجامعات',
    navCourses: 'التخصصات',
    navScholarships: 'المنح الدراسية',
    navAdmissionsVisa: 'القبول والتأشيرات',
    navCostsWork: 'التكاليف والعمل',
    navCompare: 'مقارنة',
    navFreeTools: 'أدوات مجانية',
    entryUniversitiesTitle: 'ابحث عن الجامعات والتخصصات',
    entryUniversitiesDesc: 'تحقق من سجلات الاعتماد الرسمية وبوابات الجامعات الحكومية.',
    entryScholarshipsTitle: 'ابحث عن المنح الدراسية',
    entryScholarshipsDesc: 'استكشف المنح الحكومية الموثقة مع روابط التقديم الرسمية.',
    entryCountriesTitle: 'استكشف الدول',
    entryCountriesDesc: 'تصفح الدليل الكامل لجميع الدول والأقاليم الـ 249.',
    priorityDestinationsTitle: 'الوجهات ذات الأولوية (الفئة 1)',
    modulesHubTitle: '20 وحدة معلومات دراسية متكاملة',
    trustBannerTitle: 'سياسة الشفافية والمصادر الرسمية',
    trustBannerBody:
      'StudyAbroadFinder.com مرجع عام مستقل. لا نقوم باختراع أي رسوم أو قواعد تأشيرات غير موثقة.',
    awaitingVerification: 'بانتظار التحقق الرسمي',
    officiallyVerified: 'موثق رسمياً',
    secondaryVerified: 'تحقق ثانوي',
  },
};

export function getUiStrings(locale: SupportedLocale): UiStrings {
  return TRANSLATIONS[locale] ?? TRANSLATIONS.en;
}

export function getLocaleConfig(locale: SupportedLocale): LocaleConfig {
  return SUPPORTED_LOCALES.find((l) => l.code === locale) ?? SUPPORTED_LOCALES[0];
}
