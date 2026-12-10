import type { DisplayCurrency, SupportedLocale } from '@/src/types/education';

export interface LocaleConfig {
  code: SupportedLocale;
  label: string;
  nativeLabel: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LOCALES: LocaleConfig[] = [
  { code: 'en', label: 'English', nativeLabel: 'EN', dir: 'ltr' },
  { code: 'zh-CN', label: 'Chinese (Simplified)', nativeLabel: '简体', dir: 'ltr' },
  { code: 'zh-TW', label: 'Chinese (Traditional)', nativeLabel: '繁體', dir: 'ltr' },
  { code: 'es', label: 'Spanish', nativeLabel: 'ES', dir: 'ltr' },
  { code: 'de', label: 'German', nativeLabel: 'DE', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'AR', dir: 'rtl' },
  { code: 'pt', label: 'Portuguese', nativeLabel: 'PT', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeLabel: 'FR', dir: 'ltr' },
  { code: 'no', label: 'Norwegian', nativeLabel: 'NO', dir: 'ltr' },
  { code: 'da', label: 'Danish', nativeLabel: 'DA', dir: 'ltr' },
  { code: 'sv', label: 'Swedish', nativeLabel: 'SV', dir: 'ltr' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'HI', dir: 'ltr' },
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
      'StudyAbroadFinder.com is an independent, non-commercial public reference. We never invent universities, tuition fees, deadlines, or visa rules. All 249 ISO-3166 jurisdictions link strictly to official government and regulator portals.',
    awaitingVerification: 'Awaiting Official Verification',
    officiallyVerified: 'Officially Verified',
    secondaryVerified: 'Secondary Verified',
  },
  'zh-CN': {
    tagline: '探索全球留学之路 · 249个国家与地区官方认证目录',
    heroTitle: '探索您的全球未来 · 权威留学信息指南',
    heroSubtitle:
      '涵盖全球 249 个 ISO-3166 国家与地区的公共留学参考平台。直连各国教育部认证名录、移民局学生签证官网、大学学费标准与政府全额奖学金。',
    searchPlaceholder: '搜索国家、大学学费、专业课程或奖学金...',
    searchAction: '搜索',
    navCountries: '留学国家',
    navUniversities: '认证大学',
    navCourses: '学位课程',
    navScholarships: '奖学金',
    navAdmissionsVisa: '录取与学生签证',
    navCostsWork: '学费与打工政策',
    navCompare: '对比',
    navFreeTools: '留学计算器',
    entryUniversitiesTitle: '查询大学学费与录取要求',
    entryUniversitiesDesc: '核验各国教育部官方认证大学名录、学费明细及全英文授课专业。',
    entryScholarshipsTitle: '申请政府与大学奖学金',
    entryScholarshipsDesc: '查看 2026–2027 全额奖学金、每月生活津贴标准与官方网申入口。',
    entryCountriesTitle: '浏览 249 个国家与地区',
    entryCountriesDesc: '全面覆盖学生签证资金证明、语言豁政策与毕业后工作签证。',
    priorityDestinationsTitle: '热门留学目的地 (Tier 1)',
    modulesHubTitle: '20 项全球留学核心数据模块',
    trustBannerTitle: '公共透明与零虚构数据承诺',
    trustBannerBody:
      'StudyAbroadFinder.com 是独立的公共高等教育参考名录。所有学费、奖学金津贴与学生签证要求均引自各国政府与大学官方网站。',
    awaitingVerification: '待官方核验',
    officiallyVerified: '官方已认证',
    secondaryVerified: '二级认证',
  },
  'zh-TW': {
    tagline: '探索全球留學之路 · 249個國家與地區官方認證目錄',
    heroTitle: '探索您的全球未來 · 權威留學資訊指南',
    heroSubtitle:
      '涵蓋全球 249 個 ISO-3166 國家與地區的公共留學參考平台。直連各國教育部認證名錄、移民局學生簽證官網、大學學費標準與政府全額獎學金。',
    searchPlaceholder: '搜尋國家、大學學費、學位課程或獎學金...',
    searchAction: '搜尋',
    navCountries: '留學國家',
    navUniversities: '認證大學',
    navCourses: '學位課程',
    navScholarships: '獎學金',
    navAdmissionsVisa: '錄取與學生簽證',
    navCostsWork: '學費與工讀政策',
    navCompare: '比較',
    navFreeTools: '留學計算器',
    entryUniversitiesTitle: '查詢大學學費與錄取要求',
    entryUniversitiesDesc: '核驗各國教育部官方認證大學名錄、學費明細及全英文授課學程。',
    entryScholarshipsTitle: '申請政府與大學獎學金',
    entryScholarshipsDesc: '查看 2026–2027 全額獎學金、每月生活津貼標準與官方網申入口。',
    entryCountriesTitle: '瀏覽 249 個國家與地區',
    entryCountriesDesc: '全面覆蓋學生簽證財力證明、語言豁免政策與畢業後工作簽證。',
    priorityDestinationsTitle: '熱門留學目的地 (Tier 1)',
    modulesHubTitle: '20 項全球留學核心資料模組',
    trustBannerTitle: '公共透明與零虛構資料承諾',
    trustBannerBody:
      'StudyAbroadFinder.com 是獨立的公共高等教育參考名錄。所有學費、獎學金津貼與學生簽證要求均引自各國政府與大學官方網站。',
    awaitingVerification: '待官方核驗',
    officiallyVerified: '官方已認證',
    secondaryVerified: '二級認證',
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
      'StudyAbroadFinder.com es una guía pública independiente. Nunca inventamos tasas de matrícula, becas ni requisitos de visa de estudiante.',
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
    entryUniversitiesDesc: 'Offizielle Akkreditierungsregister, Studiengebühren und staatliche Hochschulportale prüfen.',
    entryScholarshipsTitle: 'Stipendien finden',
    entryScholarshipsDesc: 'Geprüfte staatliche Stipendienprogramme mit direkten Bewerbungslinks.',
    entryCountriesTitle: 'Länder entdecken',
    entryCountriesDesc: 'Vollständiges Verzeichnis aller 249 ISO-3166-Länder und Territorien.',
    priorityDestinationsTitle: 'Prioritätsziele (Tier 1)',
    modulesHubTitle: '20 Integrierte Informationsmodule',
    trustBannerTitle: 'Transparenz & Offizielle Quellen',
    trustBannerBody:
      'StudyAbroadFinder.com erfindet keine Studiengebühren, Stipendienfristen oder Studentenvisum-Regeln.',
    awaitingVerification: 'Offizielle Prüfung ausstehend',
    officiallyVerified: 'Offiziell geprüft',
    secondaryVerified: 'Sekundär geprüft',
  },
  ar: {
    tagline: 'اكتشف مستقبلك. في أي مكان في العالم.',
    heroTitle: 'اكتشف مستقبلك. في أي مكان في العالم.',
    heroSubtitle:
      'دليل عام وشفاف للدراسة في الخارج يغطي 249 دولة وإقليماً، مع روابط مباشرة للهيئات التعليمية الرسمية، الرسوم الدراسية، المنح الدراسية وبوابات تأشيرة الطالب.',
    searchPlaceholder: 'ابحث عن الدول، الجامعات، التخصصات، أو المنح الدراسية...',
    searchAction: 'بحث',
    navCountries: 'الدول',
    navUniversities: 'الجامعات',
    navCourses: 'التخصصات',
    navScholarships: 'المنح الدراسية',
    navAdmissionsVisa: 'القبول وتأشيرة الطالب',
    navCostsWork: 'الرسوم الدراسية والعمل',
    navCompare: 'مقارنة',
    navFreeTools: 'أدوات مجانية',
    entryUniversitiesTitle: 'ابحث عن الجامعات والرسوم الدراسية',
    entryUniversitiesDesc: 'تحقق من سجلات الاعتماد الرسمية، الرسوم الدراسية وبوابات الجامعات الحكومية.',
    entryScholarshipsTitle: 'ابحث عن المنح الدراسية',
    entryScholarshipsDesc: 'استكشف المنح الحكومية الموثقة لعام 2026–2027 مع روابط التقديم الرسمية.',
    entryCountriesTitle: 'استكشف الدول',
    entryCountriesDesc: 'تصفح الدليل الكامل لجميع الدول والأقاليم الـ 249.',
    priorityDestinationsTitle: 'الوجهات ذات الأولوية (الفئة 1)',
    modulesHubTitle: '20 وحدة معلومات دراسية متكاملة',
    trustBannerTitle: 'سياسة الشفافية والمصادر الرسمية',
    trustBannerBody:
      'StudyAbroadFinder.com مرجع عام مستقل. جميع الرسوم الدراسية والمنح الدراسية وشروط تأشيرة الطالب موثقة من المصادر الحكومية الرسمية.',
    awaitingVerification: 'بانتظار التحقق الرسمي',
    officiallyVerified: 'موثق رسمياً',
    secondaryVerified: 'تحقق ثانوي',
  },
  pt: {
    tagline: 'Encontre o seu futuro. Em qualquer lugar do mundo.',
    heroTitle: 'Encontre o seu futuro. Em qualquer lugar do mundo.',
    heroSubtitle:
      'Diretório público de estudos no exterior cobrindo 249 países e territórios com links oficiais para propinas universitárias, bolsas de estudo e visto de estudante.',
    searchPlaceholder: 'Pesquisar países, universidades, cursos ou bolsas de estudo...',
    searchAction: 'Pesquisar',
    navCountries: 'Países',
    navUniversities: 'Universidades',
    navCourses: 'Cursos',
    navScholarships: 'Bolsas',
    navAdmissionsVisa: 'Admissão e Visto',
    navCostsWork: 'Propinas e Trabalho',
    navCompare: 'Comparar',
    navFreeTools: 'Calculadoras',
    entryUniversitiesTitle: 'Universidades e Propinas',
    entryUniversitiesDesc: 'Verifique acreditações oficiais, propinas anuais e cursos ministrados em inglês.',
    entryScholarshipsTitle: 'Bolsas de Estudo 2026–2027',
    entryScholarshipsDesc: 'Explore bolsas governamentais completas com valores de estipêndio e prazos oficiais.',
    entryCountriesTitle: 'Explorar 249 Países',
    entryCountriesDesc: 'Regras oficiais de visto de estudante, comprovação financeira e trabalho pós-estudo.',
    priorityDestinationsTitle: 'Destinos Prioritários (Tier 1)',
    modulesHubTitle: '20 Módulos de Inteligência Acadêmica',
    trustBannerTitle: 'Transparência Pública e Fontes Oficiais',
    trustBannerBody:
      'StudyAbroadFinder.com é uma referência pública independente. Todas as propinas, bolsas de estudo e regras de visto de estudante provêm de portais governamentais.',
    awaitingVerification: 'Aguardando Verificação Oficial',
    officiallyVerified: 'Verificado Oficialmente',
    secondaryVerified: 'Verificação Secundária',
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
    entryUniversitiesDesc: 'Vérifiez les registres officiels d’accréditation et les frais de scolarité publics.',
    entryScholarshipsTitle: 'Trouver des Bourses',
    entryScholarshipsDesc: 'Explorez les bourses gouvernementales vérifiées avec liens officiels.',
    entryCountriesTitle: 'Explorer les Pays',
    entryCountriesDesc: 'Répertoire complet des 249 pays et territoires ISO-3166.',
    priorityDestinationsTitle: 'Destinations Prioritaires (Niveau 1)',
    modulesHubTitle: '20 Modules d’Information Intégrés',
    trustBannerTitle: 'Transparence et Sources Officielles',
    trustBannerBody:
      'StudyAbroadFinder.com est un annuaire public indépendant. Aucune donnée sur les frais de scolarité, bourses ou visas étudiants n’est inventée.',
    awaitingVerification: 'En attente de vérification officielle',
    officiallyVerified: 'Vérifié officiellement',
    secondaryVerified: 'Vérifié (source secondaire)',
  },
  no: {
    tagline: 'Finn din fremtid. Hvor som helst i verden.',
    heroTitle: 'Finn din fremtid. Hvor som helst i verden.',
    heroSubtitle:
      'Offentlig oppslagsverk for studier i utlandet i alle 249 land og territorier — med offisielle lenker til skolepenger, stipend og studentvisum.',
    searchPlaceholder: 'Søk etter land, universiteter, studier eller stipend...',
    searchAction: 'Søk',
    navCountries: 'Land',
    navUniversities: 'Universiteter',
    navCourses: 'Studier',
    navScholarships: 'Stipend',
    navAdmissionsVisa: 'Opptak & Studentvisum',
    navCostsWork: 'Skolepenger & Arbeid',
    navCompare: 'Sammenlign',
    navFreeTools: 'Kalkulatorer',
    entryUniversitiesTitle: 'Universiteter og Skolepenger',
    entryUniversitiesDesc: 'Sjekk offisiell akkreditering, skolepenger og engelskspråklige grader.',
    entryScholarshipsTitle: 'Stipend 2026–2027',
    entryScholarshipsDesc: 'Utforsk verifiserte statlige stipend med offisielle søknadsfrister.',
    entryCountriesTitle: 'Utforsk 249 Land',
    entryCountriesDesc: 'Full oversikt over studentvisum, finansieringsbevis og arbeidstillatelse.',
    priorityDestinationsTitle: 'Prioriterte Studieland (Tier 1)',
    modulesHubTitle: '20 Integrerte Studiemoduler',
    trustBannerTitle: 'Offentlig Informasjon og Offisielle Kilder',
    trustBannerBody:
      'StudyAbroadFinder.com er en uavhengig offentlig katalog. Alle skolepenger, stipend og visumregler lenker direkte til offisielle myndigheter.',
    awaitingVerification: 'Venter på offisiell bekreftelse',
    officiallyVerified: 'Offisielt verifisert',
    secondaryVerified: 'Sekundært verifisert',
  },
  da: {
    tagline: 'Find din fremtid. Hvor som helst i verden.',
    heroTitle: 'Find din fremtid. Hvor som helst i verden.',
    heroSubtitle:
      'Offentlig vejledning til studier i udlandet på tværs af 249 lande og territorier med officielle links til studieafgifter, legater og studentervisum.',
    searchPlaceholder: 'Søg efter lande, universiteter, uddannelser eller legater...',
    searchAction: 'Søg',
    navCountries: 'Lande',
    navUniversities: 'Universiteter',
    navCourses: 'Uddannelser',
    navScholarships: 'Legater',
    navAdmissionsVisa: 'Optagelse & Visum',
    navCostsWork: 'Studieafgifter & Job',
    navCompare: 'Sammenlign',
    navFreeTools: 'Værktøjer',
    entryUniversitiesTitle: 'Universiteter og Studieafgifter',
    entryUniversitiesDesc: 'Kontrollér officiel akkreditering, studieafgifter og engelsksprogede uddannelser.',
    entryScholarshipsTitle: 'Legater & Stipendier 2026–2027',
    entryScholarshipsDesc: 'Udforsk officielle statslige legater med direkte ansøgningslinks.',
    entryCountriesTitle: 'Udforsk 249 Lande',
    entryCountriesDesc: 'Komplet katalog over studentervisum, økonomi og arbejdstilladelse.',
    priorityDestinationsTitle: 'Prioriterede Studielande (Tier 1)',
    modulesHubTitle: '20 Integrerede Studiemoduler',
    trustBannerTitle: 'Offentlig Gennemsigtighed & Officielle Kilder',
    trustBannerBody:
      'StudyAbroadFinder.com er et uafhængigt offentligt opslagsværk med direkte links til uddannelsesministerier og immigrationsmyndigheder.',
    awaitingVerification: 'Afventer officiel verifikation',
    officiallyVerified: 'Officielt verificeret',
    secondaryVerified: 'Sekundært verificeret',
  },
  sv: {
    tagline: 'Hitta din framtid. Var som helst i världen.',
    heroTitle: 'Hitta din framtid. Var som helst i världen.',
    heroSubtitle:
      'Offentlig vägledning för utlandsstudier i 249 länder och territorier med direkta länkar till studieavgifter, stipendier och studentvisum.',
    searchPlaceholder: 'Sök länder, universitet, program eller stipendier...',
    searchAction: 'Sök',
    navCountries: 'Länder',
    navUniversities: 'Universitet',
    navCourses: 'Program',
    navScholarships: 'Stipendier',
    navAdmissionsVisa: 'Antagning & Visum',
    navCostsWork: 'Studieavgifter & Arbete',
    navCompare: 'Jämför',
    navFreeTools: 'Kalkylatorer',
    entryUniversitiesTitle: 'Universitet och Studieavgifter',
    entryUniversitiesDesc: 'Kontrollera officiell ackreditering, studieavgifter och engelskspråkiga program.',
    entryScholarshipsTitle: 'Stipendier 2026–2027',
    entryScholarshipsDesc: 'Utforska verifierade statliga stipendier med officiella ansökningslänkar.',
    entryCountriesTitle: 'Utforska 249 Länder',
    entryCountriesDesc: 'Fullständig katalog över studentvisum, levnadskostnader och arbetstillstånd.',
    priorityDestinationsTitle: 'Prioriterade Studieländer (Tier 1)',
    modulesHubTitle: '20 Integrerade Studiemoduler',
    trustBannerTitle: 'Offentlig Transparens & Officiella Källor',
    trustBannerBody:
      'StudyAbroadFinder.com är en oberoende offentlig referens. Alla studieavgifter, stipendier och regler för studentvisum kommer från officiella myndigheter.',
    awaitingVerification: 'Inväntar officiell verifiering',
    officiallyVerified: 'Officiellt verifierad',
    secondaryVerified: 'Sekundärt verifierad',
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
};

export function getUiStrings(locale: SupportedLocale): UiStrings {
  return TRANSLATIONS[locale] ?? TRANSLATIONS.en;
}

export function getLocaleConfig(locale: SupportedLocale): LocaleConfig {
  return SUPPORTED_LOCALES.find((l) => l.code === locale) ?? SUPPORTED_LOCALES[0];
}

export function resolveSupportedLocale(raw?: string | null): SupportedLocale {
  if (!raw) return 'en';
  const trimmed = raw.trim();
  const exact = SUPPORTED_LOCALES.find(
    (l) => l.code.toLowerCase() === trimmed.toLowerCase()
  );
  if (exact) return exact.code;
  if (trimmed.toLowerCase().startsWith('zh-tw') || trimmed.toLowerCase().startsWith('zh-hk')) {
    return 'zh-TW';
  }
  if (trimmed.toLowerCase().startsWith('zh')) {
    return 'zh-CN';
  }
  if (trimmed.toLowerCase() === 'nb' || trimmed.toLowerCase() === 'nn') {
    return 'no';
  }
  return 'en';
}

/**
 * Generates high-CTR localized SEO <title> and <meta name="description"> snippets
 * translating high-intent terms (Tuition Fees, Scholarships, Student Visa) into
 * Simplified/Traditional Chinese, Spanish, German, Arabic (RTL), Portuguese, French,
 * Hindi, and Nordic languages (Norwegian, Danish, Swedish).
 */
export function buildLocalizedEntitySeo(params: {
  kind: 'university' | 'country' | 'scholarship';
  name: string;
  locale: SupportedLocale;
  englishTitle: string;
  englishDescription: string;
}): { title: string; description: string } {
  const { kind, name, locale, englishTitle, englishDescription } = params;
  if (locale === 'en') {
    return { title: englishTitle, description: englishDescription };
  }

  if (kind === 'university') {
    const titleByLocale: Record<Exclude<SupportedLocale, 'en'>, string> = {
      'zh-CN': `${name} 学费 (Tuition Fees)、录取要求与奖学金 (Scholarships) 2026–2027`,
      'zh-TW': `${name} 學費 (Tuition Fees)、錄取要求與獎學金 (Scholarships) 2026–2027`,
      es: `${name}: Tasas de Matrícula, Requisitos de Admisión y Becas 2026–2027`,
      de: `${name}: Studiengebühren, Zulassungsvoraussetzungen & Stipendien 2026–2027`,
      ar: `${name}: الرسوم الدراسية، شروط القبول والمنح الدراسية 2026–2027`,
      pt: `${name}: Propinas, Requisitos de Admissão e Bolsas de Estudo 2026–2027`,
      fr: `${name} : Frais de Scolarité, Conditions d’Admission et Bourses 2026–2027`,
      no: `${name}: Skolepenger, Opptakskrav og Stipend 2026–2027`,
      da: `${name}: Studieafgifter, Optagelseskrav og Legater 2026–2027`,
      sv: `${name}: Studieavgifter, Antagningskrav och Stipendier 2026–2027`,
      hi: `${name} ट्यूशन फीस, प्रवेश आवश्यकताएँ और छात्रवृत्ति 2026–2027`,
    };
    const descByLocale: Record<Exclude<SupportedLocale, 'en'>, string> = {
      'zh-CN': `官方核验 ${name} 2026–2027 国际学生学费明细、4年总留学费用估算 (USD/INR)、本科与硕士录取要求、奖学金及学生签证指南。`,
      'zh-TW': `官方核驗 ${name} 2026–2027 國際學生學費明細、4年總留學費用估算 (USD/INR)、大學與研究所錄取要求、獎學金及學生簽證指南。`,
      es: `Consulta las tasas de matrícula 2026–2027, estimación de costos de 4 años, requisitos de admisión, becas y visa de estudiante en ${name}.`,
      de: `Offizielle Studiengebühren 2026–2027, 4-Jahres-Gesamtkostenrechner, Zulassungsvoraussetzungen, Stipendien und Studentenvisum für ${name}.`,
      ar: `تعرف على الرسوم الدراسية لعام 2026–2027، تقدير التكلفة الإجمالية لمدة 4 سنوات، شروط القبول، المنح الدراسية وتأشيرة الطالب في ${name}.`,
      pt: `Verifique propinas 2026–2027, estimativa de custo total para 4 anos, requisitos de admissão, bolsas de estudo e visto de estudante em ${name}.`,
      fr: `Consultez les frais de scolarité 2026–2027, le coût total sur 4 ans, les conditions d’admission, les bourses et le visa étudiant à ${name}.`,
      no: `Se offisielle skolepenger 2026–2027, 4-årig kostnadsoverslag, opptakskrav, stipend og studentvisum ved ${name}.`,
      da: `Se officielle studieafgifter 2026–2027, 4-årigt omkostningsestimat, optagelseskrav, legater og studentervisum på ${name}.`,
      sv: `Se officiella studieavgifter 2026–2027, 4-årig kostnadskalkyl, antagningskrav, stipendier och studentvisum vid ${name}.`,
      hi: `${name} के लिए 2026–2027 ट्यूशन फीस, 4-वर्षीय कुल लागत अनुमान (USD और INR लाख में), प्रवेश आवश्यकताएँ, छात्रवृत्ति और छात्र वीज़ा।`,
    };
    return { title: titleByLocale[locale], description: descByLocale[locale] };
  }

  if (kind === 'country') {
    const titleByLocale: Record<Exclude<SupportedLocale, 'en'>, string> = {
      'zh-CN': `2026–2027 ${name}留学指南：学生签证 (Student Visa)、学费与奖学金`,
      'zh-TW': `2026–2027 ${name}留學指南：學生簽證 (Student Visa)、學費與獎學金`,
      es: `Estudiar en ${name} para Estudiantes Internacionales 2026–2027: Visa de Estudiante, Tasas y Becas`,
      de: `Studieren in ${name} für Internationale Studierende 2026–2027: Studentenvisum, Studiengebühren & Stipendien`,
      ar: `الدراسة في ${name} للطلاب الدوليين 2026–2027: تأشيرة الطالب، الرسوم الدراسية والمنح الدراسية`,
      pt: `Estudar em ${name} para Estudantes Internacionais 2026–2027: Visto de Estudante, Propinas e Bolsas`,
      fr: `Étudier en ${name} pour Étudiants Internationaux 2026–2027 : Visa Étudiant, Frais de Scolarité et Bourses`,
      no: `Studere i ${name} for Internasjonale Studenter 2026–2027: Studentvisum, Skolepenger og Stipend`,
      da: `Studer i ${name} for Internationale Studerende 2026–2027: Studentervisum, Studieafgifter og Legater`,
      sv: `Studera i ${name} för Internationella Studenter 2026–2027: Studentvisum, Studieavgifter och Stipendier`,
      hi: `अंतर्राष्ट्रीय छात्रों के लिए ${name} में अध्ययन 2026–2027: छात्र वीज़ा, ट्यूशन फीस और छात्रवृत्ति`,
    };
    const descByLocale: Record<Exclude<SupportedLocale, 'en'>, string> = {
      'zh-CN': `${name} 2026–2027 官方留学指南：学生签证申请与资金证明、认证大学学费、全额奖学金、兼职打工政策及毕业后工作签证。`,
      'zh-TW': `${name} 2026–2027 官方留學指南：學生簽證申請與財力證明、認證大學學費、全額獎學金、兼職工讀政策及畢業後工作簽證。`,
      es: `Guía oficial para estudiar en ${name} (2026–2027): requisitos de visa de estudiante, tasas de matrícula, becas gubernamentales y permiso de trabajo.`,
      de: `Offizieller Studienführer für ${name} (2026–2027): Studentenvisum, Finanzierungsnachweis, Studiengebühren, Stipendien und Arbeitserlaubnis.`,
      ar: `الدليل الرسمي للدراسة في ${name} (2026–2027): متطلبات تأشيرة الطالب، إثبات القدرة المالية، الرسوم الدراسية، المنح الدراسية وحقوق العمل.`,
      pt: `Guia oficial para estudar em ${name} (2026–2027): requisitos de visto de estudante, propinas universitárias, bolsas de estudo e direitos de trabalho.`,
      fr: `Guide officiel pour étudier en ${name} (2026–2027) : visa étudiant, preuve de fonds, frais de scolarité, bourses et droits au travail.`,
      no: `Offisiell studieguide for ${name} (2026–2027): krav til studentvisum, skolepenger, stipend, levekostnader og arbeidstillatelse.`,
      da: `Officiel studieguide til ${name} (2026–2027): krav til studentervisum, studieafgifter, legater, leveomkostninger og arbejdstilladelse.`,
      sv: `Officiell studieguide för ${name} (2026–2027): krav för studentvisum, studieavgifter, stipendier, levnadskostnader och arbetstillstånd.`,
      hi: `${name} में अध्ययन (2026–2027): छात्र वीज़ा नियम, फंड का प्रमाण, विश्वविद्यालय ट्यूशन फीस, सरकारी छात्रवृत्ति और वर्क परमिट।`,
    };
    return { title: titleByLocale[locale], description: descByLocale[locale] };
  }

  // kind === 'scholarship'
  const titleByLocale: Record<Exclude<SupportedLocale, 'en'>, string> = {
    'zh-CN': `${name} 2026–2027 奖学金 (Scholarship)：申请条件、生活津贴金额与截止日期`,
    'zh-TW': `${name} 2026–2027 獎學金 (Scholarship)：申請條件、生活津貼金額與截止日期`,
    es: `Beca ${name} 2026–2027: Requisitos de Elegibilidad, Monto del Estipendio y Fecha Límite`,
    de: `${name} Stipendium 2026–2027: Voraussetzungen, Stipendienhöhe & Bewerbungsfrist`,
    ar: `منحة ${name} 2026–2027: شروط الأهلية، قيمة الراتب الشهري وموعد التقديم النهائي`,
    pt: `Bolsa ${name} 2026–2027: Elegibilidade, Valor do Estipêndio e Prazo de Candidatura`,
    fr: `Bourse ${name} 2026–2027 : Critères d’Éligibilité, Montant de l’Allocation et Date Limite`,
    no: `${name} Stipend 2026–2027: Opptakskrav, Stipendbeløp og Søknadsfrist`,
    da: `${name} Legat 2026–2027: Adgangskrav, Stipendiebeløb og Ansøgningsfrist`,
    sv: `${name} Stipendium 2026–2027: Behörighet, Stipendiebelopp och Sista Ansökningsdag`,
    hi: `${name} 2026–2027: पात्रता, स्टाइपेंड राशि और आवेदन की अंतिम तिथि`,
  };
  const descByLocale: Record<Exclude<SupportedLocale, 'en'>, string> = {
    'zh-CN': `${name} 2026–2027 官方申请指南：全额学费豁免、每月生活津贴标准、国籍与GPA要求、申请截止日期及官方网申入口。`,
    'zh-TW': `${name} 2026–2027 官方申請指南：全額學費豁免、每月生活津貼標準、國籍與GPA要求、申請截止日期及官方網申入口。`,
    es: `Guía oficial de la beca ${name} (2026–2027): cobertura de matrícula, estipendio mensual, requisitos de elegibilidad, plazos y portal oficial.`,
    de: `Offizielle Informationen zum ${name} (2026–2027): Studiengebührenbefreiung, monatliches Stipendium, Bewerbungsvoraussetzungen und Fristen.`,
    ar: `تفاصيل منحة ${name} الرسمية لعام 2026–2027: تغطية الرسوم الدراسية، الراتب الشهري، شروط القبول، مواعيد التقديم ورابط التقديم الرسمي.`,
    pt: `Detalhes oficiais da bolsa ${name} (2026–2027): isenção de propinas, estipêndio mensal, critérios de seleção, prazos e portal oficial de candidatura.`,
    fr: `Détails officiels de la bourse ${name} (2026–2027) : exonération des frais de scolarité, allocation mensuelle, éligibilité, dates limites et lien officiel.`,
    no: `Offisiell oversikt over ${name} (2026–2027): dekning av skolepenger, månedlig stipendbeløp, søknadskrav, frister og offisiell søknadsportal.`,
    da: `Officiel oversigt over ${name} (2026–2027): dækning af studieafgifter, månedligt legatbeløb, adgangskrav, ansøgningsfrister og officiel portal.`,
    sv: `Officiell översikt över ${name} (2026–2027): täckning av studieavgifter, månatligt stipendiebelopp, behörighetskrav, tidsfrister och ansökningsportal.`,
    hi: `${name} (2026–2027) आधिकारिक विवरण: ट्यूशन फीस कवरेज, मासिक स्टाइपेंड राशि, पात्रता नियम, आवेदन की अंतिम तिथि और आधिकारिक पोर्टल लिंक।`,
  };
  return { title: titleByLocale[locale], description: descByLocale[locale] };
}

export {
  getCountryDetailStrings,
  getEntityUiStrings,
  buildLocalizedCourseSeo,
  buildLocalizedRouteSeo,
  buildLocalizedCitySeo,
  getHomeSeoMeta,
  getLocalizedHubMeta,
  type CountryDetailStrings,
  type EntityUiStrings,
  type HubKey,
} from './i18nPages';

