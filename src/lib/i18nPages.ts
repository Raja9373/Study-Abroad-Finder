import type { SupportedLocale } from '@/src/types/education';

export interface CountryDetailStrings {
  home: string;
  countries: string;
  h1: (countryName: string) => string;
  dataCoverage: string;
  lastVerified: string;
  pendingInitialAudit: string;
  awaitingVerificationTitle: string;
  awaitingVerificationBody: string;
  officialRegulator: string;
  officialImmigration: string;
  nationalStudyPortal: string;
  officialSite: string;
  visaPortal: string;
  openPortal: string;
  checkRouteTitle: (countryName: string) => string;
  structuredIntelligenceTitle: string;
  sectionTitles: [string, string, string, string, string, string, string];
  verifiedInstitutionsTitle: string;
  officialScholarshipsTitle: string;
  cityLivingTitle: string;
  officialCitationsTitle: string;
  guidesClusterTitle: string;
}

const COUNTRY_DETAIL_STRINGS: Record<SupportedLocale, CountryDetailStrings> = {
  en: {
    home: 'Home',
    countries: 'Countries',
    h1: (c) => `Study in ${c} for International Students (2026–2027)`,
    dataCoverage: 'Data Coverage',
    lastVerified: 'Last verified',
    pendingInitialAudit: 'Pending initial audit',
    awaitingVerificationTitle: 'Awaiting Official Verification',
    awaitingVerificationBody:
      'This jurisdiction is currently indexed at ISO-3166 baseline level. Under our zero-fabrication policy, we do not publish estimated tuition, deadlines, or visa thresholds until verified against primary government sources.',
    officialRegulator: 'Official Education Regulator',
    officialImmigration: 'Official Immigration Authority',
    nationalStudyPortal: 'National Study Portal',
    officialSite: 'Official Site',
    visaPortal: 'Visa Portal',
    openPortal: 'Open Portal',
    checkRouteTitle: (c) => `Check Student Visa Route to ${c}`,
    structuredIntelligenceTitle: 'Structured Country Intelligence',
    sectionTitles: [
      '1. Education System & Accreditation',
      '2. Qualification Framework',
      '3. Tuition & Cost Overview',
      '4. Student Visa Summary',
      '5. Work Rights While Studying',
      '6. Post-Study Work Options',
      '7. Study-to-PR & Long-Term Pathways',
    ],
    verifiedInstitutionsTitle: 'Verified Public & National Institutions',
    officialScholarshipsTitle: 'Official Government & National Scholarships',
    cityLivingTitle: 'Student City Living Cost Benchmarks',
    officialCitationsTitle: 'Verified Official Source Citations',
    guidesClusterTitle: 'Recommended Official Preparation Guides',
  },
  hi: {
    home: 'होम',
    countries: 'देश',
    h1: (c) => `अंतर्राष्ट्रीय छात्रों के लिए ${c} में अध्ययन (2026–2027)`,
    dataCoverage: 'डेटा कवरेज',
    lastVerified: 'अंतिम सत्यापन',
    pendingInitialAudit: 'प्रारंभिक ऑडिट लंबित',
    awaitingVerificationTitle: 'आधिकारिक सत्यापन की प्रतीक्षा',
    awaitingVerificationBody:
      'यह क्षेत्र वर्तमान में ISO-3166 आधार स्तर पर सूचीबद्ध है। जब तक प्राथमिक सरकारी स्रोतों से पुष्टि नहीं हो जाती, हम अनुमानित शुल्क या वीज़ा नियम प्रकाशित नहीं करते।',
    officialRegulator: 'आधिकारिक शिक्षा नियामक',
    officialImmigration: 'आधिकारिक आव्रजन प्राधिकरण',
    nationalStudyPortal: 'राष्ट्रीय अध्ययन पोर्टल',
    officialSite: 'आधिकारिक वेबसाइट',
    visaPortal: 'वीज़ा पोर्टल',
    openPortal: 'पोर्टल खोलें',
    checkRouteTitle: (c) => `${c} के लिए छात्र वीज़ा मार्ग जांचें`,
    structuredIntelligenceTitle: 'संरचित देश जानकारी',
    sectionTitles: [
      '1. शिक्षा प्रणाली और मान्यता',
      '2. योग्यता ढांचा',
      '3. ट्यूशन और लागत विवरण',
      '4. छात्र वीज़ा सारांश',
      '5. पढ़ाई के दौरान कार्य अधिकार',
      '6. अध्ययन के बाद कार्य विकल्प',
      '7. स्थायी निवास (PR) और दीर्घकालिक मार्ग',
    ],
    verifiedInstitutionsTitle: 'सत्यापित सार्वजनिक और राष्ट्रीय विश्वविद्यालय',
    officialScholarshipsTitle: 'आधिकारिक सरकारी और राष्ट्रीय छात्रवृत्तियाँ',
    cityLivingTitle: 'छात्र शहर जीवन लागत मानक',
    officialCitationsTitle: 'सत्यापित आधिकारिक स्रोत संदर्भ',
    guidesClusterTitle: 'अनुशंसित आधिकारिक तैयारी गाइड',
  },
  ar: {
    home: 'الرئيسية',
    countries: 'الدول',
    h1: (c) => `الدراسة في ${c} للطلاب الدوليين (2026–2027)`,
    dataCoverage: 'نسبة تغطية البيانات',
    lastVerified: 'آخر تحقق',
    pendingInitialAudit: 'بانتظار المراجعة الأولية',
    awaitingVerificationTitle: 'بانتظار التحقق الرسمي',
    awaitingVerificationBody:
      'هذه الدولة مدرجة حالياً على المستوى الأساسي ISO-3166. وفق سياستنا الصارمة، لا ننشر رسوماً تقديرية أو شروط تأشيرة قبل التحقق من المصادر الحكومية الرسمية.',
    officialRegulator: 'الهيئة الرسمية للتعليم العالي',
    officialImmigration: 'هيئة الهجرة الرسمية',
    nationalStudyPortal: 'بوابة الدراسة الوطنية',
    officialSite: 'الموقع الرسمي',
    visaPortal: 'بوابة التأشيرة',
    openPortal: 'فتح البوابة',
    checkRouteTitle: (c) => `تحقق من مسار تأشيرة الطالب إلى ${c}`,
    structuredIntelligenceTitle: 'الدليل الأكاديمي والهيكلي للدولة',
    sectionTitles: [
      '1. نظام التعليم والاعتماد الأكاديمي',
      '2. إطار المؤهلات الوطنية',
      '3. نظرة عامة على الرسوم الدراسية والتكاليف',
      '4. ملخص تأشيرة الطالب',
      '5. حقوق العمل أثناء الدراسة',
      '6. خيارات العمل بعد التخرج',
      '7. مسارات الإقامة الدائمة والهجرة طويلة الأمد',
    ],
    verifiedInstitutionsTitle: 'الجامعات والمؤسسات الوطنية الموثقة',
    officialScholarshipsTitle: 'المنح الحكومية والوطنية الرسمية',
    cityLivingTitle: 'معايير تكاليف المعيشة الطلابية في المدن',
    officialCitationsTitle: 'مصادر واستشهادات رسمية موثقة',
    guidesClusterTitle: 'أدلة التحضير الرسمية الموصى بها',
  },
  fr: {
    home: 'Accueil',
    countries: 'Pays',
    h1: (c) => `Étudier en ${c} pour les étudiants internationaux (2026–2027)`,
    dataCoverage: 'Couverture des données',
    lastVerified: 'Dernière vérification',
    pendingInitialAudit: 'Audit initial en attente',
    awaitingVerificationTitle: 'En attente de vérification officielle',
    awaitingVerificationBody:
      'Cette juridiction est indexée au niveau de référence ISO-3166. Nous ne publions aucun frais estimé ni règle de visa sans source gouvernementale primaire.',
    officialRegulator: 'Régulateur officiel de l’enseignement',
    officialImmigration: 'Autorité officielle d’immigration',
    nationalStudyPortal: 'Portail national d’études',
    officialSite: 'Site officiel',
    visaPortal: 'Portail visa',
    openPortal: 'Ouvrir le portail',
    checkRouteTitle: (c) => `Vérifier le visa étudiant vers : ${c}`,
    structuredIntelligenceTitle: 'Informations structurées par pays',
    sectionTitles: [
      '1. Système éducatif et accréditation',
      '2. Cadre des qualifications',
      '3. Frais de scolarité et coûts',
      '4. Résumé du visa étudiant',
      '5. Droit au travail pendant les études',
      '6. Travail post-études',
      '7. Voies vers la résidence permanente',
    ],
    verifiedInstitutionsTitle: 'Établissements publics et nationaux vérifiés',
    officialScholarshipsTitle: 'Bourses gouvernementales et nationales officielles',
    cityLivingTitle: 'Coût de la vie étudiante par ville',
    officialCitationsTitle: 'Sources officielles vérifiées',
    guidesClusterTitle: 'Guides officiels recommandés',
  },
  es: {
    home: 'Inicio',
    countries: 'Países',
    h1: (c) => `Estudiar en ${c} para estudiantes internacionales (2026–2027)`,
    dataCoverage: 'Cobertura de datos',
    lastVerified: 'Última verificación',
    pendingInitialAudit: 'Auditoría inicial pendiente',
    awaitingVerificationTitle: 'Pendiente de verificación oficial',
    awaitingVerificationBody:
      'Esta jurisdicción está indexada en nivel base ISO-3166. No publicamos matrículas estimadas ni requisitos de visado sin verificar fuentes gubernamentales oficiales.',
    officialRegulator: 'Regulador oficial de educación',
    officialImmigration: 'Autoridad oficial de inmigración',
    nationalStudyPortal: 'Portal nacional de estudios',
    officialSite: 'Sitio oficial',
    visaPortal: 'Portal de visas',
    openPortal: 'Abrir portal',
    checkRouteTitle: (c) => `Consultar ruta de visa de estudiante a ${c}`,
    structuredIntelligenceTitle: 'Información estructurada del país',
    sectionTitles: [
      '1. Sistema educativo y acreditación',
      '2. Marco de cualificaciones',
      '3. Resumen de matrículas y costos',
      '4. Resumen de visa de estudiante',
      '5. Derechos de trabajo durante los estudios',
      '6. Opciones de trabajo post-estudio',
      '7. Residencia permanente y vías a largo plazo',
    ],
    verifiedInstitutionsTitle: 'Instituciones públicas y nacionales verificadas',
    officialScholarshipsTitle: 'Becas gubernamentales y nacionales oficiales',
    cityLivingTitle: 'Costo de vida estudiantil por ciudad',
    officialCitationsTitle: 'Citas de fuentes oficiales verificadas',
    guidesClusterTitle: 'Guías oficiales recomendadas',
  },
  de: {
    home: 'Startseite',
    countries: 'Länder',
    h1: (c) => `Studieren in ${c} für internationale Studierende (2026–2027)`,
    dataCoverage: 'Datenabdeckung',
    lastVerified: 'Zuletzt geprüft',
    pendingInitialAudit: 'Erstprüfung ausstehend',
    awaitingVerificationTitle: 'Offizielle Prüfung ausstehend',
    awaitingVerificationBody:
      'Dieses Land ist derzeit auf ISO-3166-Basisniveau erfasst. Wir veröffentlichen keine geschätzten Gebühren oder Visaregeln ohne amtliche Primärquelle.',
    officialRegulator: 'Offizielle Bildungsbehörde',
    officialImmigration: 'Offizielle Einwanderungsbehörde',
    nationalStudyPortal: 'Nationales Studienportal',
    officialSite: 'Offizielle Website',
    visaPortal: 'Visaportal',
    openPortal: 'Portal öffnen',
    checkRouteTitle: (c) => `Studentenvisum-Route nach ${c} prüfen`,
    structuredIntelligenceTitle: 'Strukturierte Länderinformationen',
    sectionTitles: [
      '1. Bildungssystem & Akkreditierung',
      '2. Qualifikationsrahmen',
      '3. Studiengebühren & Kostenübersicht',
      '4. Studentenvisum-Zusammenfassung',
      '5. Arbeitserlaubnis während des Studiums',
      '6. Arbeitsmöglichkeiten nach dem Studium',
      '7. Daueraufenthalt & Langzeitperspektiven',
    ],
    verifiedInstitutionsTitle: 'Geprüfte öffentliche und nationale Hochschulen',
    officialScholarshipsTitle: 'Offizielle staatliche Stipendien',
    cityLivingTitle: 'Lebenshaltungskosten für Studierende nach Stadt',
    officialCitationsTitle: 'Verifizierte amtliche Quellenangaben',
    guidesClusterTitle: 'Empfohlene offizielle Leitfäden',
  },
  pt: {
    home: 'Início',
    countries: 'Países',
    h1: (c) => `Estudar em ${c} para estudantes internacionais (2026–2027)`,
    dataCoverage: 'Cobertura de dados',
    lastVerified: 'Última verificação',
    pendingInitialAudit: 'Auditoria inicial pendente',
    awaitingVerificationTitle: 'Aguardando verificação oficial',
    awaitingVerificationBody:
      'Esta jurisdição está indexada no nível base ISO-3166. Não publicamos propinas estimadas nem regras de visto sem confirmação em fontes governamentais.',
    officialRegulator: 'Regulador oficial de ensino',
    officialImmigration: 'Autoridade oficial de imigração',
    nationalStudyPortal: 'Portal nacional de estudos',
    officialSite: 'Site oficial',
    visaPortal: 'Portal de vistos',
    openPortal: 'Abrir portal',
    checkRouteTitle: (c) => `Verificar visto de estudante para ${c}`,
    structuredIntelligenceTitle: 'Informações estruturadas do país',
    sectionTitles: [
      '1. Sistema educacional e acreditação',
      '2. Quadro de qualificações',
      '3. Resumo de propinas e custos',
      '4. Resumo do visto de estudante',
      '5. Direitos de trabalho durante o estudo',
      '6. Opções de trabalho pós-estudo',
      '7. Caminhos para residência permanente',
    ],
    verifiedInstitutionsTitle: 'Instituições públicas e nacionais verificadas',
    officialScholarshipsTitle: 'Bolsas governamentais e nacionais oficiais',
    cityLivingTitle: 'Custo de vida estudantil por cidade',
    officialCitationsTitle: 'Citações oficiais verificadas',
    guidesClusterTitle: 'Guias oficiais recomendados',
  },
  'zh-CN': {
    home: '首页',
    countries: '国家',
    h1: (c) => `2026–2027 ${c} 国际学生留学指南`,
    dataCoverage: '数据覆盖率',
    lastVerified: '最近核验',
    pendingInitialAudit: '等待首次审核',
    awaitingVerificationTitle: '等待官方核验',
    awaitingVerificationBody:
      '该地区目前按 ISO-3166 基础索引收录。在经官方教育与移民部门核实前，我们不发布任何估算学费或签证门槛。',
    officialRegulator: '官方高等教育监管机构',
    officialImmigration: '官方移民与签证部门',
    nationalStudyPortal: '国家留学官方门户',
    officialSite: '官方网站',
    visaPortal: '签证官网',
    openPortal: '打开门户',
    checkRouteTitle: (c) => `查询前往 ${c} 的学生签证路径`,
    structuredIntelligenceTitle: '国家留学结构化信息',
    sectionTitles: [
      '1. 教育体系与学历认证',
      '2. 资历架构等级',
      '3. 学费与费用概览',
      '4. 学生签证摘要',
      '5. 在读期间打工政策',
      '6. 毕业后工作签证',
      '7. 永久居留与长期路径',
    ],
    verifiedInstitutionsTitle: '官方认证公立与国立大学',
    officialScholarshipsTitle: '官方政府与国家奖学金',
    cityLivingTitle: '学生城市生活成本参考',
    officialCitationsTitle: '官方来源引用',
    guidesClusterTitle: '推荐官方留学指南',
  },
  'zh-TW': {
    home: '首頁',
    countries: '國家',
    h1: (c) => `2026–2027 ${c} 國際學生留學指南`,
    dataCoverage: '資料覆蓋率',
    lastVerified: '最近核驗',
    pendingInitialAudit: '等待首次審核',
    awaitingVerificationTitle: '等待官方核驗',
    awaitingVerificationBody:
      '該地區目前按 ISO-3166 基礎索引收錄。在經官方教育與移民部門核實前，我們不發布任何估算學費或簽證門檻。',
    officialRegulator: '官方高等教育監管機構',
    officialImmigration: '官方移民與簽證部門',
    nationalStudyPortal: '國家留學官方入口',
    officialSite: '官方網站',
    visaPortal: '簽證官網',
    openPortal: '開啟入口',
    checkRouteTitle: (c) => `查詢前往 ${c} 的學生簽證路徑`,
    structuredIntelligenceTitle: '國家留學結構化資訊',
    sectionTitles: [
      '1. 教育體系與學歷認證',
      '2. 資歷架構等級',
      '3. 學費與費用概覽',
      '4. 學生簽證摘要',
      '5. 在學期間工讀政策',
      '6. 畢業後工作簽證',
      '7. 永久居留與長期路徑',
    ],
    verifiedInstitutionsTitle: '官方認證公立與國立大學',
    officialScholarshipsTitle: '官方政府與國家獎學金',
    cityLivingTitle: '學生城市生活成本參考',
    officialCitationsTitle: '官方來源引用',
    guidesClusterTitle: '推薦官方留學指南',
  },
  no: {
    home: 'Hjem',
    countries: 'Land',
    h1: (c) => `Studere i ${c} for internasjonale studenter (2026–2027)`,
    dataCoverage: 'Datadekning',
    lastVerified: 'Sist verifisert',
    pendingInitialAudit: 'Venter på første revisjon',
    awaitingVerificationTitle: 'Venter på offisiell bekreftelse',
    awaitingVerificationBody:
      'Dette området er indeksert på ISO-3166-basisnivå. Vi publiserer ikke estimerte skolepenger eller visumkrav før offisielle myndighetskilder er bekreftet.',
    officialRegulator: 'Offisiell utdanningsmyndighet',
    officialImmigration: 'Offisiell utlendingsmyndighet',
    nationalStudyPortal: 'Nasjonal studieportal',
    officialSite: 'Offisielt nettsted',
    visaPortal: 'Visumportal',
    openPortal: 'Åpne portal',
    checkRouteTitle: (c) => `Sjekk studentvisumrute til ${c}`,
    structuredIntelligenceTitle: 'Strukturert landinformasjon',
    sectionTitles: [
      '1. Utdanningssystem og akkreditering',
      '2. Kvalifikasjonsrammeverk',
      '3. Skolepenger og kostnadsoversikt',
      '4. Sammendrag av studentvisum',
      '5. Arbeidsrettigheter under studiene',
      '6. Arbeidsmuligheter etter studiene',
      '7. Permanent opphold og langsiktige veier',
    ],
    verifiedInstitutionsTitle: 'Verifiserte offentlige og nasjonale institusjoner',
    officialScholarshipsTitle: 'Offisielle statlige stipend',
    cityLivingTitle: 'Levekostnader for studenter per by',
    officialCitationsTitle: 'Verifiserte offisielle kilder',
    guidesClusterTitle: 'Anbefalte offisielle studieveiledere',
  },
  da: {
    home: 'Hjem',
    countries: 'Lande',
    h1: (c) => `Studer i ${c} for internationale studerende (2026–2027)`,
    dataCoverage: 'Datadækning',
    lastVerified: 'Sidst verificeret',
    pendingInitialAudit: 'Afventer første gennemgang',
    awaitingVerificationTitle: 'Afventer officiel verifikation',
    awaitingVerificationBody:
      'Dette område er indekseret på ISO-3166-basisniveau. Vi offentliggør ikke estimerede studieafgifter eller visumkrav uden officielle myndighedskilder.',
    officialRegulator: 'Officiel uddannelsesmyndighed',
    officialImmigration: 'Officiel udlændingemyndighed',
    nationalStudyPortal: 'National studieportal',
    officialSite: 'Officiel hjemmeside',
    visaPortal: 'Visumportal',
    openPortal: 'Åbn portal',
    checkRouteTitle: (c) => `Tjek studentervisum-rute til ${c}`,
    structuredIntelligenceTitle: 'Struktureret landeoversigt',
    sectionTitles: [
      '1. Uddannelsessystem og akkreditering',
      '2. Kvalifikationsramme',
      '3. Studieafgifter og omkostninger',
      '4. Oversigt over studentervisum',
      '5. Arbejdsrettigheder under studiet',
      '6. Arbejdsmuligheder efter studiet',
      '7. Permanent ophold og langsigtede veje',
    ],
    verifiedInstitutionsTitle: 'Verificerede offentlige og nationale institutioner',
    officialScholarshipsTitle: 'Officielle statslige legater',
    cityLivingTitle: 'Studerendes leveomkostninger per by',
    officialCitationsTitle: 'Verificerede officielle kilder',
    guidesClusterTitle: 'Anbefalede officielle studievejledninger',
  },
  sv: {
    home: 'Hem',
    countries: 'Länder',
    h1: (c) => `Studera i ${c} för internationella studenter (2026–2027)`,
    dataCoverage: 'Datatäckning',
    lastVerified: 'Senast verifierad',
    pendingInitialAudit: 'Inväntar första granskning',
    awaitingVerificationTitle: 'Inväntar officiell verifiering',
    awaitingVerificationBody:
      'Denna jurisdiktion är indexerad på ISO-3166-basnivå. Vi publicerar inga uppskattade studieavgifter eller visumkrav utan officiella myndighetskällor.',
    officialRegulator: 'Officiell utbildningsmyndighet',
    officialImmigration: 'Officiell migrationsmyndighet',
    nationalStudyPortal: 'Nationell studieportal',
    officialSite: 'Officiell webbplats',
    visaPortal: 'Visumportal',
    openPortal: 'Öppna portal',
    checkRouteTitle: (c) => `Kontrollera studentvisumrutt till ${c}`,
    structuredIntelligenceTitle: 'Strukturerad landsinformation',
    sectionTitles: [
      '1. Utbildningssystem och ackreditering',
      '2. Kvalifikationsramverk',
      '3. Studieavgifter och kostnadsöversikt',
      '4. Sammanfattning av studentvisum',
      '5. Arbetsrätt under studietiden',
      '6. Arbete efter examen',
      '7. Permanent uppehållstillstånd och långsiktiga vägar',
    ],
    verifiedInstitutionsTitle: 'Verifierade offentliga och nationella lärosäten',
    officialScholarshipsTitle: 'Officiella statliga stipendier',
    cityLivingTitle: 'Studenters levnadskostnader per stad',
    officialCitationsTitle: 'Verifierade officiella källhänvisningar',
    guidesClusterTitle: 'Rekommenderade officiella studieguider',
  },
};

export function getCountryDetailStrings(locale: SupportedLocale): CountryDetailStrings {
  return COUNTRY_DETAIL_STRINGS[locale] ?? COUNTRY_DETAIL_STRINGS.en;
}

export interface EntityUiStrings {
  home: string;
  universities: string;
  courses: string;
  scholarships: string;
  visaFinder: string;
  guides: string;
  knowledgeCentre: string;
  cityCosts: string;
  universitySubtitle: (name: string, city: string, country: string) => string;
  scholarshipSubtitle: (name: string, provider: string, country: string) => string;
  courseSubtitle: (title: string, institution: string) => string;
  routeH1: (origin: string, dest: string) => string;
  routeSubtitle: string;
  cityCostH1: (city: string, country: string) => string;
  guidePrefix: (num: number) => string;
}

const ENTITY_UI_STRINGS: Record<SupportedLocale, EntityUiStrings> = {
  en: {
    home: 'Home',
    universities: 'Universities',
    courses: 'Courses',
    scholarships: 'Scholarships',
    visaFinder: 'Visa Finder',
    guides: 'Evergreen Study Guides',
    knowledgeCentre: 'Knowledge Centre',
    cityCosts: 'City Living Costs',
    universitySubtitle: (n, city, c) => `${n} (${city}, ${c}) — Official Tuition Fees, Admissions & Scholarships 2026–2027`,
    scholarshipSubtitle: (n, p, c) => `${n} by ${p} in ${c} — Eligibility, Stipend & Deadline 2026–2027`,
    courseSubtitle: (t, inst) => `${t} at ${inst} — Fees, Eligibility & Intake Schedule`,
    routeH1: (o, d) => `${o} to ${d} Student Visa Requirements & Route Guide`,
    routeSubtitle: 'Part of the 249 × 248 (61,752 route) architecture separating Nationality, Country of Current Residence, Study Destination, and Study Level.',
    cityCostH1: (city, c) => `Student Cost of Living in ${city}, ${c}`,
    guidePrefix: (num) => `Guide #${num}`,
  },
  hi: {
    home: 'होम',
    universities: 'विश्वविद्यालय',
    courses: 'कोर्स',
    scholarships: 'छात्रवृत्ति',
    visaFinder: 'वीज़ा खोजक',
    guides: 'अध्ययन गाइड',
    knowledgeCentre: 'ज्ञान केंद्र',
    cityCosts: 'शहर जीवन लागत',
    universitySubtitle: (n, city, c) => `${n} (${city}, ${c}) — 2026–2027 ट्यूशन फीस, प्रवेश आवश्यकताएँ और छात्रवृत्ति`,
    scholarshipSubtitle: (n, p, c) => `${n} (${p}, ${c}) — 2026–2027 पात्रता, स्टाइपेंड और अंतिम तिथि`,
    courseSubtitle: (t, inst) => `${inst} में ${t} — शुल्क, पात्रता और प्रवेश सत्र`,
    routeH1: (o, d) => `${o} से ${d} छात्र वीज़ा आवश्यकताएँ और मार्ग गाइड`,
    routeSubtitle: 'राष्ट्रीयता, वर्तमान निवास देश, अध्ययन गंतव्य और डिग्री स्तर को अलग करने वाला 249 × 248 (61,752 मार्ग) ढांचा।',
    cityCostH1: (city, c) => `${city}, ${c} में छात्र जीवन लागत`,
    guidePrefix: (num) => `गाइड #${num}`,
  },
  ar: {
    home: 'الرئيسية',
    universities: 'الجامعات',
    courses: 'التخصصات',
    scholarships: 'المنح الدراسية',
    visaFinder: 'باحث التأشيرات',
    guides: 'أدلة الدراسة',
    knowledgeCentre: 'مركز المعرفة',
    cityCosts: 'تكاليف المعيشة في المدن',
    universitySubtitle: (n, city, c) => `${n} (${city}، ${c}) — الرسوم الدراسية الرسمية وشروط القبول والمنح 2026–2027`,
    scholarshipSubtitle: (n, p, c) => `${n} من ${p} في ${c} — شروط الأهلية والراتب والموعد النهائي 2026–2027`,
    courseSubtitle: (t, inst) => `${t} في ${inst} — الرسوم وشروط القبول ومواعيد التقديم`,
    routeH1: (o, d) => `متطلبات تأشيرة الطالب ومسار الدراسة من ${o} إلى ${d}`,
    routeSubtitle: 'ضمن بنية 249 × 248 (61,752 مساراً) التي تفصل بين الجنسية وبلد الإقامة ووجهة الدراسة والمستوى الأكاديمي.',
    cityCostH1: (city, c) => `تكلفة المعيشة للطلاب في ${city}، ${c}`,
    guidePrefix: (num) => `دليل رقم ${num}`,
  },
  fr: {
    home: 'Accueil',
    universities: 'Universités',
    courses: 'Formations',
    scholarships: 'Bourses',
    visaFinder: 'Recherche Visa',
    guides: 'Guides d’études',
    knowledgeCentre: 'Centre de connaissances',
    cityCosts: 'Coût de la vie',
    universitySubtitle: (n, city, c) => `${n} (${city}, ${c}) — Frais de scolarité officiels, admission et bourses 2026–2027`,
    scholarshipSubtitle: (n, p, c) => `${n} par ${p} (${c}) — Éligibilité, allocation et date limite 2026–2027`,
    courseSubtitle: (t, inst) => `${t} à ${inst} — Frais, prérequis et rentrées`,
    routeH1: (o, d) => `Visa étudiant de ${o} vers ${d} : exigences et guide officiel`,
    routeSubtitle: 'Architecture 249 × 248 (61 752 itinéraires) distinguant nationalité, pays de résidence, destination et niveau d’études.',
    cityCostH1: (city, c) => `Coût de la vie étudiante à ${city}, ${c}`,
    guidePrefix: (num) => `Guide n°${num}`,
  },
  es: {
    home: 'Inicio',
    universities: 'Universidades',
    courses: 'Cursos',
    scholarships: 'Becas',
    visaFinder: 'Buscador de Visas',
    guides: 'Guías de Estudio',
    knowledgeCentre: 'Centro de Conocimiento',
    cityCosts: 'Costo de Vida',
    universitySubtitle: (n, city, c) => `${n} (${city}, ${c}) — Matrícula oficial, requisitos de admisión y becas 2026–2027`,
    scholarshipSubtitle: (n, p, c) => `${n} por ${p} en ${c} — Elegibilidad, estipendio y fechas límite 2026–2027`,
    courseSubtitle: (t, inst) => `${t} en ${inst} — Tasas, elegibilidad y convocatorias`,
    routeH1: (o, d) => `Requisitos de visa de estudiante de ${o} a ${d}`,
    routeSubtitle: 'Arquitectura de 249 × 248 (61.752 rutas) que separa nacionalidad, país de residencia, destino y nivel de estudios.',
    cityCostH1: (city, c) => `Costo de vida estudiantil en ${city}, ${c}`,
    guidePrefix: (num) => `Guía #${num}`,
  },
  de: {
    home: 'Startseite',
    universities: 'Hochschulen',
    courses: 'Studiengänge',
    scholarships: 'Stipendien',
    visaFinder: 'Visafinder',
    guides: 'Studienleitfäden',
    knowledgeCentre: 'Wissenszentrum',
    cityCosts: 'Lebenshaltungskosten',
    universitySubtitle: (n, city, c) => `${n} (${city}, ${c}) — Offizielle Studiengebühren, Zulassung & Stipendien 2026–2027`,
    scholarshipSubtitle: (n, p, c) => `${n} von ${p} in ${c} — Voraussetzungen, Stipendium & Fristen 2026–2027`,
    courseSubtitle: (t, inst) => `${t} an der ${inst} — Gebühren, Zulassung & Semestertermine`,
    routeH1: (o, d) => `Studentenvisum von ${o} nach ${d}: Anforderungen & Leitfaden`,
    routeSubtitle: 'Teil der 249 × 248 Architektur (61.752 Routen) nach Staatsangehörigkeit, Wohnsitzland, Studienland und Abschlussgrad.',
    cityCostH1: (city, c) => `Lebenshaltungskosten für Studierende in ${city}, ${c}`,
    guidePrefix: (num) => `Leitfaden #${num}`,
  },
  pt: {
    home: 'Início',
    universities: 'Universidades',
    courses: 'Cursos',
    scholarships: 'Bolsas',
    visaFinder: 'Pesquisa de Visto',
    guides: 'Guias de Estudo',
    knowledgeCentre: 'Centro de Conhecimento',
    cityCosts: 'Custo de Vida',
    universitySubtitle: (n, city, c) => `${n} (${city}, ${c}) — Propinas oficiais, admissão e bolsas 2026–2027`,
    scholarshipSubtitle: (n, p, c) => `${n} por ${p} em ${c} — Elegibilidade, estipêndio e prazo 2026–2027`,
    courseSubtitle: (t, inst) => `${t} na ${inst} — Propinas, elegibilidade e ingressos`,
    routeH1: (o, d) => `Requisitos de visto de estudante de ${o} para ${d}`,
    routeSubtitle: 'Parte da arquitetura 249 × 248 (61.752 rotas) separando nacionalidade, país de residência, destino e nível de estudo.',
    cityCostH1: (city, c) => `Custo de vida estudantil em ${city}, ${c}`,
    guidePrefix: (num) => `Guia #${num}`,
  },
  'zh-CN': {
    home: '首页',
    universities: '大学',
    courses: '课程',
    scholarships: '奖学金',
    visaFinder: '签证查询',
    guides: '留学指南',
    knowledgeCentre: '知识中心',
    cityCosts: '城市生活费',
    universitySubtitle: (n, city, c) => `${n}（${city}, ${c}）— 2026–2027 官方学费、录取要求与奖学金`,
    scholarshipSubtitle: (n, p, c) => `${n}（${p} · ${c}）— 2026–2027 申请资格、津贴与截止日期`,
    courseSubtitle: (t, inst) => `${inst} ${t} — 学费、入学条件与开学季`,
    routeH1: (o, d) => `从 ${o} 前往 ${d} 的学生签证要求与路径指南`,
    routeSubtitle: '249 × 248（61,752 条路径）三维留学签证架构，区分国籍、现居住国、留学目的地与学位层次。',
    cityCostH1: (city, c) => `${city}（${c}）学生生活费标准`,
    guidePrefix: (num) => `指南 #${num}`,
  },
  'zh-TW': {
    home: '首頁',
    universities: '大學',
    courses: '課程',
    scholarships: '獎學金',
    visaFinder: '簽證查詢',
    guides: '留學指南',
    knowledgeCentre: '知識中心',
    cityCosts: '城市生活費',
    universitySubtitle: (n, city, c) => `${n}（${city}, ${c}）— 2026–2027 官方學費、錄取要求與獎學金`,
    scholarshipSubtitle: (n, p, c) => `${n}（${p} · ${c}）— 2026–2027 申請資格、津貼與截止日期`,
    courseSubtitle: (t, inst) => `${inst} ${t} — 學費、入學條件與開學季`,
    routeH1: (o, d) => `從 ${o} 前往 ${d} 的學生簽證要求與路徑指南`,
    routeSubtitle: '249 × 248（61,752 條路徑）三維留學簽證架構，區分國籍、現居住國、留學目的地與學位層次。',
    cityCostH1: (city, c) => `${city}（${c}）學生生活費標準`,
    guidePrefix: (num) => `指南 #${num}`,
  },
  no: {
    home: 'Hjem',
    universities: 'Universiteter',
    courses: 'Studier',
    scholarships: 'Stipend',
    visaFinder: 'Visumsøk',
    guides: 'Studieveiledere',
    knowledgeCentre: 'Kunnskapssenter',
    cityCosts: 'Bylevekostnader',
    universitySubtitle: (n, city, c) => `${n} (${city}, ${c}) — Offisielle skolepenger, opptak og stipend 2026–2027`,
    scholarshipSubtitle: (n, p, c) => `${n} fra ${p} i ${c} — Krav, stipendbeløp og frister 2026–2027`,
    courseSubtitle: (t, inst) => `${t} ved ${inst} — Skolepenger, opptakskrav og opptak`,
    routeH1: (o, d) => `Krav til studentvisum fra ${o} til ${d}`,
    routeSubtitle: 'Del av 249 × 248-arkitekturen (61 752 ruter) som skiller statsborgerskap, bostedsland, studieland og studienivå.',
    cityCostH1: (city, c) => `Levekostnader for studenter i ${city}, ${c}`,
    guidePrefix: (num) => `Veileder #${num}`,
  },
  da: {
    home: 'Hjem',
    universities: 'Universiteter',
    courses: 'Uddannelser',
    scholarships: 'Legater',
    visaFinder: 'Visumsøgning',
    guides: 'Studievejledninger',
    knowledgeCentre: 'Videnscenter',
    cityCosts: 'Byleveomkostninger',
    universitySubtitle: (n, city, c) => `${n} (${city}, ${c}) — Officielle studieafgifter, optagelse og legater 2026–2027`,
    scholarshipSubtitle: (n, p, c) => `${n} fra ${p} i ${c} — Adgangskrav, legatbeløb og frister 2026–2027`,
    courseSubtitle: (t, inst) => `${t} på ${inst} — Studieafgifter, krav og studiestart`,
    routeH1: (o, d) => `Krav til studentervisum fra ${o} til ${d}`,
    routeSubtitle: 'En del af 249 × 248-arkitekturen (61.752 ruter), der adskiller nationalitet, bopælsland, studiedestination og niveau.',
    cityCostH1: (city, c) => `Leveomkostninger for studerende i ${city}, ${c}`,
    guidePrefix: (num) => `Vejledning #${num}`,
  },
  sv: {
    home: 'Hem',
    universities: 'Universitet',
    courses: 'Program',
    scholarships: 'Stipendier',
    visaFinder: 'Visumsök',
    guides: 'Studieguider',
    knowledgeCentre: 'Kunskapscenter',
    cityCosts: 'Levnadskostnader',
    universitySubtitle: (n, city, c) => `${n} (${city}, ${c}) — Officiella studieavgifter, antagning och stipendier 2026–2027`,
    scholarshipSubtitle: (n, p, c) => `${n} från ${p} i ${c} — Behörighet, stipendiebelopp och tidsfrister 2026–2027`,
    courseSubtitle: (t, inst) => `${t} vid ${inst} — Studieavgifter, behörighet och antagning`,
    routeH1: (o, d) => `Krav för studentvisum från ${o} till ${d}`,
    routeSubtitle: 'Del av 249 × 248-arkitekturen (61 752 rutter) som skiljer medborgarskap, bosättningsland, studieland och utbildningsnivå.',
    cityCostH1: (city, c) => `Levnadskostnader för studenter i ${city}, ${c}`,
    guidePrefix: (num) => `Guide #${num}`,
  },
};

export function getEntityUiStrings(locale: SupportedLocale): EntityUiStrings {
  return ENTITY_UI_STRINGS[locale] ?? ENTITY_UI_STRINGS.en;
}

export function buildLocalizedCourseSeo(params: {
  title: string;
  institutionName: string;
  countryName: string;
  locale: SupportedLocale;
  englishTitle: string;
  englishDescription: string;
}): { title: string; description: string } {
  const { title, institutionName, countryName, locale, englishTitle, englishDescription } = params;
  if (locale === 'en') return { title: englishTitle, description: englishDescription };

  const titles: Record<Exclude<SupportedLocale, 'en'>, string> = {
    hi: `${institutionName} में ${title} – फीस, पात्रता और प्रवेश | StudyAbroadFinder.com`,
    ar: `${title} في ${institutionName} – الرسوم الدراسية وشروط القبول | StudyAbroadFinder.com`,
    fr: `${title} à ${institutionName} – Frais, éligibilité et rentrées | StudyAbroadFinder.com`,
    es: `${title} en ${institutionName} – Matrícula, requisitos y fechas | StudyAbroadFinder.com`,
    de: `${title} an ${institutionName} – Gebühren, Zulassung & Fristen | StudyAbroadFinder.com`,
    pt: `${title} na ${institutionName} – Propinas, requisitos e ingressos | StudyAbroadFinder.com`,
    'zh-CN': `${institutionName} ${title} – 学费、申请条件与入学时间 | StudyAbroadFinder.com`,
    'zh-TW': `${institutionName} ${title} – 學費、申請條件與入學時間 | StudyAbroadFinder.com`,
    no: `${title} ved ${institutionName} – Skolepenger og opptakskrav | StudyAbroadFinder.com`,
    da: `${title} på ${institutionName} – Studieafgifter og optagelseskrav | StudyAbroadFinder.com`,
    sv: `${title} vid ${institutionName} – Studieavgifter och behörighet | StudyAbroadFinder.com`,
  };
  const descs: Record<Exclude<SupportedLocale, 'en'>, string> = {
    hi: `${institutionName} (${countryName}) में ${title}: अंतर्राष्ट्रीय ट्यूशन फीस, शैक्षणिक और अंग्रेजी पात्रता तथा प्रवेश सत्र।`,
    ar: `${title} في ${institutionName} (${countryName}): الرسوم الدراسية للطلاب الدوليين، شروط القبول واللغة ومواعيد التقديم.`,
    fr: `${title} à ${institutionName} (${countryName}) : frais de scolarité internationaux, conditions d’admission, langue et calendrier.`,
    es: `${title} en ${institutionName} (${countryName}): tasas internacionales, requisitos académicos y de idioma, y convocatorias.`,
    de: `${title} an der ${institutionName} (${countryName}): internationale Studiengebühren, Zulassungsvoraussetzungen und Bewerbungsfristen.`,
    pt: `${title} na ${institutionName} (${countryName}): propinas internacionais, critérios acadêmicos e de idioma e períodos de ingresso.`,
    'zh-CN': `${institutionName}（${countryName}）${title}：国际学生学费、学术与语言录取要求及开学时间。`,
    'zh-TW': `${institutionName}（${countryName}）${title}：國際學生學費、學術與語言錄取要求及開學時間。`,
    no: `${title} ved ${institutionName} (${countryName}): internasjonale skolepenger, opptakskrav, språkkrav og søknadsfrister.`,
    da: `${title} på ${institutionName} (${countryName}): internationale studieafgifter, optagelseskrav, sprogkrav og ansøgningsfrister.`,
    sv: `${title} vid ${institutionName} (${countryName}): internationella studieavgifter, antagningskrav, språkkrav och ansökningsperioder.`,
  };
  return { title: titles[locale], description: descs[locale] };
}

export function buildLocalizedRouteSeo(params: {
  originName: string;
  destinationName: string;
  locale: SupportedLocale;
  englishTitle: string;
  englishDescription: string;
}): { title: string; description: string } {
  const { originName, destinationName, locale, englishTitle, englishDescription } = params;
  if (locale === 'en') return { title: englishTitle, description: englishDescription };

  const titles: Record<Exclude<SupportedLocale, 'en'>, string> = {
    hi: `${originName} से ${destinationName} छात्र वीज़ा आवश्यकताएँ, बैंक बैलेंस और प्रोसेसिंग | StudyAbroadFinder.com`,
    ar: `متطلبات تأشيرة الطالب من ${originName} إلى ${destinationName} وإثبات التمويل | StudyAbroadFinder.com`,
    fr: `Visa étudiant de ${originName} vers ${destinationName} : justificatifs financiers et délais | StudyAbroadFinder.com`,
    es: `Visa de estudiante de ${originName} a ${destinationName}: requisitos, fondos y guía | StudyAbroadFinder.com`,
    de: `Studentenvisum von ${originName} nach ${destinationName}: Finanzierungsnachweis & Leitfaden | StudyAbroadFinder.com`,
    pt: `Visto de estudante de ${originName} para ${destinationName}: requisitos e comprovação financeira | StudyAbroadFinder.com`,
    'zh-CN': `${originName}至${destinationName}学生签证要求、资金证明与办理指南 | StudyAbroadFinder.com`,
    'zh-TW': `${originName}至${destinationName}學生簽證要求、財力證明與辦理指南 | StudyAbroadFinder.com`,
    no: `Studentvisum fra ${originName} til ${destinationName}: krav og dokumentasjon | StudyAbroadFinder.com`,
    da: `Studentervisum fra ${originName} til ${destinationName}: krav og dokumentation | StudyAbroadFinder.com`,
    sv: `Studentvisum från ${originName} till ${destinationName}: krav och handläggning | StudyAbroadFinder.com`,
  };
  const descs: Record<Exclude<SupportedLocale, 'en'>, string> = {
    hi: `${originName} से ${destinationName} छात्र वीज़ा 2026–2027: आधिकारिक वीज़ा शुल्क, बैंक बैलेंस / फंड प्रमाण, निवास देश के अनुसार प्रोसेसिंग और दस्तावेज़ सूची।`,
    ar: `دليل تأشيرة الطالب من ${originName} إلى ${destinationName} (2026–2027): الرسوم الرسمية، إثبات القدرة المالية، وقائمة المستندات المعتمدة.`,
    fr: `Exigences de visa étudiant de ${originName} vers ${destinationName} (2026–2027) : frais officiels, preuve de fonds et liste de contrôle.`,
    es: `Requisitos de visa de estudiante de ${originName} a ${destinationName} (2026–2027): tasas oficiales, solvencia económica y lista de documentos.`,
    de: `Studentenvisum von ${originName} nach ${destinationName} (2026–2027): offizielle Visagebühren, Finanzierungsnachweis und Checkliste.`,
    pt: `Requisitos de visto de estudante de ${originName} para ${destinationName} (2026–2027): taxas oficiais, comprovação financeira e checklist.`,
    'zh-CN': `${originName}前往${destinationName} 2026–2027 学生签证要求：官方签证费、银行存款/资金证明、居住国受理周期及材料清单。`,
    'zh-TW': `${originName}前往${destinationName} 2026–2027 學生簽證要求：官方簽證費、銀行存款/財力證明、居住國受理週期及文件清單。`,
    no: `Studentvisum fra ${originName} til ${destinationName} (2026–2027): offisielle visumgebyrer, finansieringsbevis og sjekkliste.`,
    da: `Studentervisum fra ${originName} til ${destinationName} (2026–2027): officielle visumgebyrer, økonomisk dokumentation og tjekliste.`,
    sv: `Studentvisum från ${originName} till ${destinationName} (2026–2027): officiella avgifter, försörjningskrav och checklista.`,
  };
  return { title: titles[locale], description: descs[locale] };
}

export function buildLocalizedCitySeo(params: {
  city: string;
  countryName: string;
  monthlyTotalRange: string;
  locale: SupportedLocale;
  englishTitle: string;
  englishDescription: string;
}): { title: string; description: string } {
  const { city, countryName, monthlyTotalRange, locale, englishTitle, englishDescription } = params;
  if (locale === 'en') return { title: englishTitle, description: englishDescription };

  const titles: Record<Exclude<SupportedLocale, 'en'>, string> = {
    hi: `${city}, ${countryName} में छात्र जीवन लागत (${monthlyTotalRange}/माह) — StudyAbroadFinder.com`,
    ar: `تكلفة المعيشة للطلاب في ${city}، ${countryName} (${monthlyTotalRange}/شهرياً) — StudyAbroadFinder.com`,
    fr: `Coût de la vie étudiante à ${city}, ${countryName} (${monthlyTotalRange}/mois) — StudyAbroadFinder.com`,
    es: `Costo de vida estudiantil en ${city}, ${countryName} (${monthlyTotalRange}/mes) — StudyAbroadFinder.com`,
    de: `Lebenshaltungskosten für Studierende in ${city}, ${countryName} (${monthlyTotalRange}/Monat) — StudyAbroadFinder.com`,
    pt: `Custo de vida estudantil em ${city}, ${countryName} (${monthlyTotalRange}/mês) — StudyAbroadFinder.com`,
    'zh-CN': `${city}（${countryName}）学生每月生活费用 (${monthlyTotalRange}) — StudyAbroadFinder.com`,
    'zh-TW': `${city}（${countryName}）學生每月生活費用 (${monthlyTotalRange}) — StudyAbroadFinder.com`,
    no: `Levekostnader for studenter i ${city}, ${countryName} (${monthlyTotalRange}/mnd) — StudyAbroadFinder.com`,
    da: `Leveomkostninger for studerende i ${city}, ${countryName} (${monthlyTotalRange}/md.) — StudyAbroadFinder.com`,
    sv: `Levnadskostnader för studenter i ${city}, ${countryName} (${monthlyTotalRange}/mån) — StudyAbroadFinder.com`,
  };
  return { title: titles[locale], description: englishDescription };
}

export function getHomeSeoMeta(locale: SupportedLocale): {
  title: string;
  description: string;
  eyebrow: string;
  countriesCountLabel: string;
  verifiedDestLabel: string;
  routesCountLabel: string;
  viewAuditLabel: string;
} {
  const map: Record<
    SupportedLocale,
    {
      title: string;
      description: string;
      eyebrow: string;
      countriesCountLabel: string;
      verifiedDestLabel: string;
      routesCountLabel: string;
      viewAuditLabel: string;
    }
  > = {
    en: {
      title: 'StudyAbroadFinder.com — Find Your Future. Anywhere in the World.',
      description:
        'Public, non-commercial study abroad intelligence across all 249 ISO-3166 countries and territories. Official regulators, visas, universities, and scholarships.',
      eyebrow: 'Public International Education Index · 249 Countries & Territories · Zero Agencies',
      countriesCountLabel: 'ISO-3166 Countries',
      verifiedDestLabel: 'Officially Verified Destinations',
      routesCountLabel: 'Origin-to-Destination Routes',
      viewAuditLabel: 'View Public Data Audit',
    },
    hi: {
      title: 'StudyAbroadFinder.com — अपना भविष्य खोजें। दुनिया में कहीं भी।',
      description:
        'सभी 249 ISO-3166 देशों और क्षेत्रों के लिए सार्वजनिक, पारदर्शी विदेश अध्ययन निर्देशिका — आधिकारिक नियामक, छात्र वीज़ा, विश्वविद्यालय और छात्रवृत्तियाँ।',
      eyebrow: 'सार्वजनिक अंतर्राष्ट्रीय शिक्षा सूचकांक · 249 देश और क्षेत्र · शून्य एजेंसियाँ',
      countriesCountLabel: 'ISO-3166 देश',
      verifiedDestLabel: 'आधिकारिक रूप से सत्यापित गंतव्य',
      routesCountLabel: 'मूल-से-गंतव्य मार्ग',
      viewAuditLabel: 'सार्वजनिक डेटा ऑडिट देखें',
    },
    ar: {
      title: 'StudyAbroadFinder.com — اكتشف مستقبلك. في أي مكان في العالم.',
      description:
        'دليل عام وشفاف للدراسة في الخارج يغطي 249 دولة وإقليماً مع روابط مباشرة للهيئات الرسمية، تأشيرات الطلاب، الجامعات والمنح الدراسية.',
      eyebrow: 'مؤشر التعليم الدولي العام · 249 دولة وإقليماً · بدون وسطاء',
      countriesCountLabel: 'دولة وإقليم ISO-3166',
      verifiedDestLabel: 'وجهات موثقة رسمياً',
      routesCountLabel: 'مساراً دراسياً دولياً',
      viewAuditLabel: 'عرض تدقيق البيانات العام',
    },
    fr: {
      title: 'StudyAbroadFinder.com — Trouvez votre avenir. Partout dans le monde.',
      description:
        'Information publique et indépendante sur les études à l’étranger dans 249 pays et territoires : régulateurs officiels, visas étudiants, universités et bourses.',
      eyebrow: 'Index public de l’enseignement international · 249 pays · Zéro agence',
      countriesCountLabel: 'Pays ISO-3166',
      verifiedDestLabel: 'Destinations vérifiées officiellement',
      routesCountLabel: 'Itinéraires origine-destination',
      viewAuditLabel: 'Voir l’audit public des données',
    },
    es: {
      title: 'StudyAbroadFinder.com — Encuentra tu futuro. En cualquier lugar del mundo.',
      description:
        'Información pública e independiente para estudiar en el extranjero en 249 países y territorios: reguladores oficiales, visas de estudiante, universidades y becas.',
      eyebrow: 'Índice Público de Educación Internacional · 249 Países · Cero Agencias',
      countriesCountLabel: 'Países ISO-3166',
      verifiedDestLabel: 'Destinos verificados oficialmente',
      routesCountLabel: 'Rutas origen-destino',
      viewAuditLabel: 'Ver auditoría pública de datos',
    },
    de: {
      title: 'StudyAbroadFinder.com — Finde deine Zukunft. Überall auf der Welt.',
      description:
        'Öffentliche, unabhängige Studieninformationen für alle 249 ISO-3166-Länder und Territorien: Bildungsbehörden, Studentenvisa, Hochschulen und Stipendien.',
      eyebrow: 'Öffentlicher Hochschul-Index · 249 Länder & Territorien · Ohne Agenturen',
      countriesCountLabel: 'ISO-3166-Länder',
      verifiedDestLabel: 'Offiziell geprüfte Zielländer',
      routesCountLabel: 'Herkunfts-Ziel-Routen',
      viewAuditLabel: 'Öffentliches Datenaudit ansehen',
    },
    pt: {
      title: 'StudyAbroadFinder.com — Encontre o seu futuro. Em qualquer lugar do mundo.',
      description:
        'Diretório público e independente de estudos no exterior em 249 países e territórios: reguladores oficiais, vistos de estudante, universidades e bolsas.',
      eyebrow: 'Índice Público de Educação Internacional · 249 Países · Sem Agências',
      countriesCountLabel: 'Países ISO-3166',
      verifiedDestLabel: 'Destinos verificados oficialmente',
      routesCountLabel: 'Rotas origem-destino',
      viewAuditLabel: 'Ver auditoria pública de dados',
    },
    'zh-CN': {
      title: 'StudyAbroadFinder.com — 探索您的全球未来 · 249个国家留学官方目录',
      description:
        '覆盖全球 249 个 ISO-3166 国家与地区的公共留学信息参考：各国教育部认证名录、学生签证、大学学费与政府奖学金。',
      eyebrow: '公共国际教育索引 · 249 个国家与地区 · 零中介机构',
      countriesCountLabel: 'ISO-3166 国家与地区',
      verifiedDestLabel: '官方已认证目的地',
      routesCountLabel: '出国留学路径',
      viewAuditLabel: '查看公开数据审计',
    },
    'zh-TW': {
      title: 'StudyAbroadFinder.com — 探索您的全球未來 · 249個國家留學官方目錄',
      description:
        '涵蓋全球 249 個 ISO-3166 國家與地區的公共留學資訊參考：各國教育部認證名錄、學生簽證、大學學費與政府獎學金。',
      eyebrow: '公共國際教育索引 · 249 個國家與地區 · 零仲介機構',
      countriesCountLabel: 'ISO-3166 國家與地區',
      verifiedDestLabel: '官方已認證目的地',
      routesCountLabel: '出國留學路徑',
      viewAuditLabel: '查看公開資料稽核',
    },
    no: {
      title: 'StudyAbroadFinder.com — Finn din fremtid. Hvor som helst i verden.',
      description:
        'Offentlig, uavhengig oppslagsverk for studier i utlandet i alle 249 ISO-3166-land: offisielle myndigheter, studentvisum, universiteter og stipend.',
      eyebrow: 'Offentlig internasjonal utdanningsindeks · 249 land · Null byråer',
      countriesCountLabel: 'ISO-3166-land',
      verifiedDestLabel: 'Offisielt verifiserte studieland',
      routesCountLabel: 'Studieruter',
      viewAuditLabel: 'Se offentlig datarevisjon',
    },
    da: {
      title: 'StudyAbroadFinder.com — Find din fremtid. Hvor som helst i verden.',
      description:
        'Offentlig, uafhængig studievejledning for alle 249 ISO-3166-lande og territorier: officielle myndigheder, studentervisum, universiteter og legater.',
      eyebrow: 'Offentligt internationalt uddannelsesindeks · 249 lande · Ingen bureauer',
      countriesCountLabel: 'ISO-3166-lande',
      verifiedDestLabel: 'Officielt verificerede destinationer',
      routesCountLabel: 'Studieruter',
      viewAuditLabel: 'Se offentlig datarevision',
    },
    sv: {
      title: 'StudyAbroadFinder.com — Hitta din framtid. Var som helst i världen.',
      description:
        'Oberoende offentlig vägledning för utlandsstudier i alla 249 ISO-3166-länder och territorier: myndigheter, studentvisum, universitet och stipendier.',
      eyebrow: 'Offentligt internationellt utbildningsindex · 249 länder · Inga förmedlare',
      countriesCountLabel: 'ISO-3166-länder',
      verifiedDestLabel: 'Officiellt verifierade studieländer',
      routesCountLabel: 'Studierutter',
      viewAuditLabel: 'Visa offentlig datagranskning',
    },
  };
  return map[locale] ?? map.en;
}

export type HubKey =
  | 'countries'
  | 'universities'
  | 'courses'
  | 'scholarships'
  | 'scholarships-fully-funded'
  | 'scholarships-eligibility'
  | 'deadlines'
  | 'compare'
  | 'tools'
  | 'finder'
  | 'admissions-eligibility'
  | 'visa'
  | 'proof-of-funds'
  | 'language-requirements'
  | 'costs'
  | 'student-life'
  | 'post-study-work'
  | 'jobs-salaries'
  | 'pr-pathways'
  | 'citizenship-family'
  | 'degree-recognition'
  | 'exchange-research'
  | 'knowledge-centre'
  | 'guides'
  | 'data-audit'
  | 'about'
  | 'methodology'
  | 'privacy-policy'
  | 'terms-of-use'
  | 'affiliate-disclosure'
  | 'contact';

const HUB_TITLES: Record<HubKey, Record<Exclude<SupportedLocale, 'en'>, string>> = {
  countries: {
    hi: 'सभी 249 देश और क्षेत्र — अंतर्राष्ट्रीय अध्ययन निर्देशिका',
    ar: 'دليل جميع الدول والأقاليم (249 وجهة دراسية)',
    fr: 'Annuaire mondial des 249 pays et territoires d’études',
    es: 'Directorio global de 249 países y territorios para estudiar',
    de: 'Weltweites Länderverzeichnis: Alle 249 Studienziele',
    pt: 'Diretório global de 249 países e territórios de estudo',
    'zh-CN': '全球 249 个国家与地区留学目录',
    'zh-TW': '全球 249 個國家與地區留學目錄',
    no: 'Alle 249 land og territorier — Studiekatalog',
    da: 'Alle 249 lande og territorier — Studiekatalog',
    sv: 'Alla 249 länder och territorier — Studiekatalog',
  },
  universities: {
    hi: 'वैश्विक विश्वविद्यालय निर्देशिका — आधिकारिक मान्यता प्राप्त संस्थान',
    ar: 'دليل الجامعات العالمية الموثقة والمعتمدة رسمياً',
    fr: 'Annuaire mondial des universités accréditées',
    es: 'Directorio global de universidades acreditadas oficialmente',
    de: 'Weltweites Hochschulverzeichnis — Akkreditierte Universitäten',
    pt: 'Diretório global de universidades oficialmente acreditadas',
    'zh-CN': '全球官方认证大学名录',
    'zh-TW': '全球官方認證大學名錄',
    no: 'Global universitetskatalog — Akkrediterte læresteder',
    da: 'Global universitetskatalog — Akkrediterede universiteter',
    sv: 'Global universitetskatalog — Ackrediterade lärosäten',
  },
  courses: {
    hi: 'वैश्विक डिग्री कोर्स और कार्यक्रम खोजक',
    ar: 'باحث التخصصات والبرامج الدراسية الدولية',
    fr: 'Moteur de recherche des diplômes et formations',
    es: 'Buscador de programas y grados universitarios',
    de: 'Studiengangs- und Abschlussfinder weltweit',
    pt: 'Pesquisa de cursos e diplomas internacionais',
    'zh-CN': '全球学位课程与专业检索',
    'zh-TW': '全球學位課程與專業檢索',
    no: 'Søk etter internasjonale studieprogrammer',
    da: 'Søgning efter internationale uddannelser',
    sv: 'Sök internationella utbildningsprogram',
  },
  scholarships: {
    hi: 'वैश्विक छात्रवृत्ति और सरकारी फ़ेलोशिप (2026–2027)',
    ar: 'المنح الدراسية الحكومية والدولية الموثقة (2026–2027)',
    fr: 'Bourses internationales et gouvernementales 2026–2027',
    es: 'Becas internacionales y gubernamentales 2026–2027',
    de: 'Internationale & staatliche Stipendien 2026–2027',
    pt: 'Bolsas de estudo internacionais e governamentais 2026–2027',
    'zh-CN': '2026–2027 全球政府与大学奖学金名录',
    'zh-TW': '2026–2027 全球政府與大學獎學金名錄',
    no: 'Globale og statlige stipend 2026–2027',
    da: 'Globale og statslige legater 2026–2027',
    sv: 'Globala och statliga stipendier 2026–2027',
  },
  'scholarships-fully-funded': {
    hi: 'पूर्ण वित्तपोषित (Fully Funded) अंतर्राष्ट्रीय छात्रवृत्तियाँ 2026–2027',
    ar: 'المنح الدراسية الممولة بالكامل للطلاب الدوليين 2026–2027',
    fr: 'Bourses entièrement financées pour étudiants internationaux 2026–2027',
    es: 'Becas totalmente financiadas para estudiantes internacionales 2026–2027',
    de: 'Vollstipendien für internationale Studierende 2026–2027',
    pt: 'Bolsas totalmente financiadas para estudantes internacionais 2026–2027',
    'zh-CN': '2026–2027 国际学生全额奖学金汇总',
    'zh-TW': '2026–2027 國際學生全額獎學金彙總',
    no: 'Fullfinansierte stipend for internasjonale studenter 2026–2027',
    da: 'Fuldt finansierede legater for internationale studerende 2026–2027',
    sv: 'Helfinansierade stipendier för internationella studenter 2026–2027',
  },
  'scholarships-eligibility': {
    hi: 'छात्रवृत्ति पात्रता और फंडिंग तुलना टूल',
    ar: 'فحص أهلية المنح الدراسية ومقارنة التمويل',
    fr: 'Éligibilité aux bourses et comparaison de financement',
    es: 'Elegibilidad de becas y comparador de financiamiento',
    de: 'Stipendien-Eignungsprüfung & Fördervergleich',
    pt: 'Elegibilidade para bolsas e comparação de financiamento',
    'zh-CN': '奖学金申请资格评估与资助对比',
    'zh-TW': '獎學金申請資格評估與資助對比',
    no: 'Stipendkvalifisering og finansieringssammenligning',
    da: 'Legatkvalifikation og finansieringssammenligning',
    sv: 'Stipendiebehörighet och finansieringsjämförelse',
  },
  deadlines: {
    hi: 'वैश्विक प्रवेश और छात्रवृत्ति समय-सीमा कैलेंडर 2026–2027',
    ar: 'تقويم مواعيد التقديم للمنح والجامعات 2026–2027',
    fr: 'Calendrier des dates limites d’admission et de bourses 2026–2027',
    es: 'Calendario de plazos de admisión y becas 2026–2027',
    de: 'Bewerbungsfristen für Studium & Stipendien 2026–2027',
    pt: 'Calendário de prazos de admissão e bolsas 2026–2027',
    'zh-CN': '2026–2027 全球大学录取与奖学金截止日期日历',
    'zh-TW': '2026–2027 全球大學錄取與獎學金截止日期日曆',
    no: 'Søknadsfrister for opptak og stipend 2026–2027',
    da: 'Ansøgningsfrister for optagelse og legater 2026–2027',
    sv: 'Ansökningsdatum för antagning och stipendier 2026–2027',
  },
  compare: {
    hi: 'देशों, विश्वविद्यालयों और पाठ्यक्रमों की तुलना केंद्र',
    ar: 'مركز المقارنة بين الدول والجامعات والتخصصات',
    fr: 'Comparateur de pays, universités et formations',
    es: 'Comparador de países, universidades y programas',
    de: 'Vergleichs-Hub für Länder, Hochschulen & Studiengänge',
    pt: 'Comparador de países, universidades e cursos',
    'zh-CN': '国家、大学与学位课程横向对比中心',
    'zh-TW': '國家、大學與學位課程橫向對比中心',
    no: 'Sammenligning av land, universiteter og studier',
    da: 'Sammenligning af lande, universiteter og uddannelser',
    sv: 'Jämförelse av länder, universitet och program',
  },
  tools: {
    hi: '15 निःशुल्क सार्वजनिक विदेश अध्ययन कैलकुलेटर और टूल',
    ar: '15 أداة وحاسبة مجانية للدراسة في الخارج',
    fr: '15 calculateurs et outils gratuits pour étudier à l’étranger',
    es: '15 calculadoras y herramientas gratuitas para estudiar en el extranjero',
    de: '15 kostenlose Studien-Rechner & Planungstools',
    pt: '15 calculadoras e ferramentas gratuitas de estudo no exterior',
    'zh-CN': '15 款免费留学费用与规划计算器',
    'zh-TW': '15 款免費留學費用與規劃計算器',
    no: '15 gratis studiekalkulatorer og planleggingsverktøy',
    da: '15 gratis studiekalkulatorer og planlægningsværktøjer',
    sv: '15 gratis studiekalkylatorer och planeringsverktyg',
  },
  finder: {
    hi: 'वैश्विक विदेश अध्ययन देश खोजक',
    ar: 'باحث وجهات الدراسة العالمية',
    fr: 'Moteur de recherche des destinations d’études',
    es: 'Buscador global de destinos de estudio',
    de: 'Globaler Studienziel-Finder',
    pt: 'Buscador global de destinos de estudo',
    'zh-CN': '全球留学目的地检索器',
    'zh-TW': '全球留學目的地檢索器',
    no: 'Global søkemotor for studieland',
    da: 'Global søgemaskine for studielande',
    sv: 'Global sökmotor för studieländer',
  },
  'admissions-eligibility': {
    hi: 'प्रवेश पात्रता, GPA रूपांतरण और दस्तावेज़ जांचकर्ता',
    ar: 'أهلية القبول الجامعي وتحويل المعدل والمستندات',
    fr: 'Éligibilité d’admission, équivalence GPA et documents',
    es: 'Elegibilidad de admisión, equivalencia GPA y documentos',
    de: 'Zulassungsvoraussetzungen, Notenumrechnung & Dokumente',
    pt: 'Elegibilidade de admissão, conversão de notas e documentos',
    'zh-CN': '大学录取资格评估与成绩换算工具',
    'zh-TW': '大學錄取資格評估與成績換算工具',
    no: 'Opptakskvalifikasjon, karakteromregning og dokumenter',
    da: 'Optagelseskvalifikation, karakteromregning og dokumenter',
    sv: 'Behörighet, betygsomvandling och dokumentkrav',
  },
  visa: {
    hi: 'वैश्विक छात्र वीज़ा और आव्रजन पथ खोजक (249 × 248)',
    ar: 'باحث تأشيرات الطلاب ومسارات الهجرة العالمية (249 × 248)',
    fr: 'Recherche de visa étudiant et parcours d’immigration (249 × 248)',
    es: 'Buscador global de visas de estudiante y rutas migratorias',
    de: 'Globaler Studentenvisum- und Routenfinder (249 × 248)',
    pt: 'Buscador global de vistos de estudante e rotas (249 × 248)',
    'zh-CN': '全球学生签证与路径查询中心（249 × 248）',
    'zh-TW': '全球學生簽證與路徑查詢中心（249 × 248）',
    no: 'Global studentvisum- og rutesøker (249 × 248)',
    da: 'Global studentervisum- og rutesøger (249 × 248)',
    sv: 'Global studentvisum- och rutsökare (249 × 248)',
  },
  'proof-of-funds': {
    hi: 'वैधानिक छात्र वीज़ा फंड प्रमाण (Proof of Funds) जांचकर्ता',
    ar: 'أداة التحقق من إثبات القدرة المالية لتأشيرة الطالب',
    fr: 'Vérificateur officiel de preuve de fonds pour visa étudiant',
    es: 'Verificador oficial de solvencia económica para visa estudiantil',
    de: 'Offizieller Finanzierungsnachweis-Prüfer für Studentenvisa',
    pt: 'Verificador oficial de comprovação financeira para visto',
    'zh-CN': '各国学生签证官方资金证明（存款要求）查询',
    'zh-TW': '各國學生簽證官方財力證明（存款要求）查詢',
    no: 'Sjekk av lovpålagt finansieringsbevis for studentvisum',
    da: 'Tjek af lovpligtigt økonomisk bevis for studentervisum',
    sv: 'Kontroll av lagstadgat försörjningskrav för studentvisum',
  },
  'language-requirements': {
    hi: 'अंग्रेजी और भाषा प्रवीणता आवश्यकताएँ (IELTS / TOEFL / MOI छूट)',
    ar: 'متطلبات اللغة الإنجليزية (IELTS / TOEFL وإعفاءات MOI)',
    fr: 'Exigences linguistiques (IELTS / TOEFL / dispenses MOI)',
    es: 'Requisitos de idioma (IELTS / TOEFL / exenciones MOI)',
    de: 'Sprachanforderungen (IELTS / TOEFL / MOI-Befreiungen)',
    pt: 'Requisitos de idioma (IELTS / TOEFL / isenções MOI)',
    'zh-CN': '各国留学语言要求（IELTS / TOEFL / 英文授课豁免）',
    'zh-TW': '各國留學語言要求（IELTS / TOEFL / 英文授課豁免）',
    no: 'Språkkrav (IELTS / TOEFL / MOI-fritak)',
    da: 'Sprogkrav (IELTS / TOEFL / MOI-fritagelse)',
    sv: 'Språkkrav (IELTS / TOEFL / MOI-undantag)',
  },
  costs: {
    hi: 'शहर-दर-शहर छात्र जीवन लागत तुलनाकर्ता',
    ar: 'مقارن تكاليف المعيشة الطلابية حسب المدينة',
    fr: 'Comparateur du coût de la vie étudiante par ville',
    es: 'Comparador del costo de vida estudiantil por ciudad',
    de: 'Städtevergleich der Lebenshaltungskosten für Studierende',
    pt: 'Comparador do custo de vida estudantil por cidade',
    'zh-CN': '全球主要留学城市生活成本对比',
    'zh-TW': '全球主要留學城市生活成本對比',
    no: 'Sammenligning av studenters levekostnader per by',
    da: 'Sammenligning af studerendes leveomkostninger per by',
    sv: 'Jämförelse av studenters levnadskostnader per stad',
  },
  'student-life': {
    hi: 'अध्ययन के दौरान छात्र कार्य अधिकार और अंशकालिक रोजगार नियम',
    ar: 'حقوق العمل للطلاب والوظائف الجزئية أثناء الدراسة',
    fr: 'Droits au travail des étudiants pendant les études',
    es: 'Derechos laborales estudiantiles durante los estudios',
    de: 'Arbeitsrechte für Studierende während des Studiums',
    pt: 'Direitos de trabalho para estudantes durante os estudos',
    'zh-CN': '各国留学生在读期间兼职打工政策与工时规定',
    'zh-TW': '各國留學生在學期間兼職工讀政策與工時規定',
    no: 'Arbeidsrettigheter for studenter under studiene',
    da: 'Arbejdsrettigheder for studerende under studiet',
    sv: 'Arbetsrätt för studenter under studietiden',
  },
  'post-study-work': {
    hi: 'वैश्विक पोस्ट-स्टडी वर्क वीज़ा (PSW) निर्देशिका',
    ar: 'دليل تأشيرات العمل بعد التخرج حول العالم',
    fr: 'Annuaire mondial des permis de travail post-études',
    es: 'Directorio global de permisos de trabajo post-estudio',
    de: 'Globales Verzeichnis der Arbeitserlaubnisse nach dem Studium',
    pt: 'Diretório global de vistos de trabalho pós-estudo',
    'zh-CN': '全球毕业后工作签证（PSW）政策目录',
    'zh-TW': '全球畢業後工作簽證（PSW）政策目錄',
    no: 'Global oversikt over arbeidstillatelse etter studier',
    da: 'Global oversigt over arbejdstilladelse efter studier',
    sv: 'Global katalog över arbetstillstånd efter examen',
  },
  'jobs-salaries': {
    hi: 'स्नातक रोजगार और प्रारंभिक वेतन मानक',
    ar: 'وظائف الخريجين ومعايير الرواتب الأولية',
    fr: 'Emploi des diplômés et repères salariaux',
    es: 'Empleo para graduados y referencias salariales',
    de: 'Berufseinstieg & Gehaltsrichtwerte für Absolventen',
    pt: 'Emprego para graduados e referências salariais',
    'zh-CN': '全球毕业生就业与起薪参考标准',
    'zh-TW': '全球畢業生就業與起薪參考標準',
    no: 'Jobbmuligheter og lønnsnivå for nyutdannede',
    da: 'Jobmuligheder og lønniveau for nyuddannede',
    sv: 'Jobb och löneläge för nyutexaminerade',
  },
  'pr-pathways': {
    hi: 'अध्ययन से स्थायी निवास (Study-to-PR) और कुशल आव्रजन मार्ग',
    ar: 'مسارات الدراسة إلى الإقامة الدائمة والهجرة الماهرة',
    fr: 'Parcours études vers résidence permanente (RP)',
    es: 'Rutas de estudio a residencia permanente',
    de: 'Wege vom Studium zum Daueraufenthalt (Niederlassung)',
    pt: 'Caminhos do estudo para residência permanente',
    'zh-CN': '全球留学转移民与永久居留（PR）官方路径',
    'zh-TW': '全球留學轉移民與永久居留（PR）官方路徑',
    no: 'Veier fra studier til permanent oppholdstillatelse',
    da: 'Veje fra studier til permanent opholdstilladelse',
    sv: 'Vägar från studier till permanent uppehållstillstånd',
  },
  'citizenship-family': {
    hi: 'नागरिकता समय-सीमा और आश्रित (परिवार) वीज़ा नियम',
    ar: 'جداول الجنسية وسياسات تأشيرات العائلة والمعالين',
    fr: 'Délais de naturalisation et visas pour conjoints/famille',
    es: 'Plazos de ciudadanía y políticas de visa familiar',
    de: 'Einbürgerungsfristen & Familiennachzug im Studium',
    pt: 'Prazos de cidadania e vistos para dependentes/família',
    'zh-CN': '入籍年限与留学生配偶/家属陪读签证政策',
    'zh-TW': '入籍年限與留學生配偶/家屬陪讀簽證政策',
    no: 'Statsborgerskap og regler for familieinnvandring',
    da: 'Statsborgerskab og regler for familiesammenføring',
    sv: 'Medborgarskap och regler för medföljande familj',
  },
  'degree-recognition': {
    hi: 'विदेशी डिग्री मान्यता और एनआईसी/एनएआरआईसी (ENIC-NARIC) पोर्टल',
    ar: 'الاعتراف بالشهادات الأجنبية وبوابات التقييم الرسمية',
    fr: 'Reconnaissance des diplômes et portails ENIC-NARIC',
    es: 'Reconocimiento y homologación de títulos internacionales',
    de: 'Anerkennung ausländischer Abschlüsse (anabin / ENIC-NARIC)',
    pt: 'Reconhecimento de diplomas internacionais e portais ENIC-NARIC',
    'zh-CN': '海外学历认证与官方学历互认机构（ENIC-NARIC）',
    'zh-TW': '海外學歷認證與官方學歷互認機構（ENIC-NARIC）',
    no: 'Godkjenning av utenlandsk utdanning',
    da: 'Anerkendelse af udenlandske uddannelser',
    sv: 'Erkännande av utländska examina',
  },
  'exchange-research': {
    hi: 'द्विपक्षीय छात्र विनिमय और डॉक्टोरल अनुसंधान कार्यक्रम',
    ar: 'برامج التبادل الطلابي الثنائية وأبحاث الدكتوراه',
    fr: 'Programmes d’échange universitaire et recherche doctorale',
    es: 'Programas de intercambio académico e investigación doctoral',
    de: 'Austauschprogramme & Promotionsforschung weltweit',
    pt: 'Programas de intercâmbio acadêmico e pesquisa doutoral',
    'zh-CN': '国际交换生项目与博士联合培养计划',
    'zh-TW': '國際交換生計畫與博士聯合培養計畫',
    no: 'Utvekslingsprogrammer og doktorgradsforskning',
    da: 'Udvekslingsprogrammer og ph.d.-forskning',
    sv: 'Utbytesprogram och forskarutbildning',
  },
  'knowledge-centre': {
    hi: 'छात्र ज्ञान केंद्र — वीज़ा, छात्रवृत्ति और प्रवेश गाइड',
    ar: 'مركز معرفة الطلاب — أدلة التأشيرات والمنح والقبول',
    fr: 'Centre de connaissances — Guides visas, bourses et admission',
    es: 'Centro de Conocimiento — Guías de visas, becas y admisión',
    de: 'Wissenszentrum — Leitfäden zu Visum, Stipendien & Zulassung',
    pt: 'Centro de Conhecimento — Guias de vistos, bolsas e admissão',
    'zh-CN': '留学生知识中心 — 签证、奖学金与申请实操指南',
    'zh-TW': '留學生知識中心 — 簽證、獎學金與申請實操指南',
    no: 'Kunnskapssenter for studenter — Visum, stipend og opptak',
    da: 'Videnscenter for studerende — Visum, legater og optagelse',
    sv: 'Kunskapscenter för studenter — Visum, stipendier och antagning',
  },
  guides: {
    hi: 'आधिकारिक-स्रोत सदाबहार अध्ययन गाइड (2026–2027)',
    ar: 'أدلة الدراسة الرسمية الموثقة (2026–2027)',
    fr: 'Guides d’études officiels de référence (2026–2027)',
    es: 'Guías oficiales de estudio en el extranjero (2026–2027)',
    de: 'Offizielle Studien-Ratgeber & Vergleiche (2026–2027)',
    pt: 'Guias oficiais de estudo no exterior (2026–2027)',
    'zh-CN': '官方权威留学深度指南（2026–2027）',
    'zh-TW': '官方權威留學深度指南（2026–2027）',
    no: 'Offisielle studieveiledere (2026–2027)',
    da: 'Officielle studievejledninger (2026–2027)',
    sv: 'Officiella studieguider (2026–2027)',
  },
  'data-audit': {
    hi: 'सार्वजनिक डेटा सत्यापन और लिंक स्वास्थ्य ऑडिट (249 देश)',
    ar: 'تدقيق البيانات العام وفحص صحة الروابط الرسمية (249 دولة)',
    fr: 'Audit public des données et vérification des liens (249 pays)',
    es: 'Auditoría pública de datos y estado de enlaces (249 países)',
    de: 'Öffentliches Datenaudit & Link-Prüfung (249 Länder)',
    pt: 'Auditoria pública de dados e verificação de links (249 países)',
    'zh-CN': '公开数据质量审计与官方链接健康检测（249国）',
    'zh-TW': '公開資料品質稽核與官方連結健康檢測（249國）',
    no: 'Offentlig datarevisjon og lenkekontroll (249 land)',
    da: 'Offentlig datarevision og linkkontrol (249 lande)',
    sv: 'Offentlig datagranskning och länkkontroll (249 länder)',
  },
  about: {
    hi: 'StudyAbroadFinder.com के बारे में',
    ar: 'عن StudyAbroadFinder.com',
    fr: 'À propos de StudyAbroadFinder.com',
    es: 'Acerca de StudyAbroadFinder.com',
    de: 'Über StudyAbroadFinder.com',
    pt: 'Sobre a StudyAbroadFinder.com',
    'zh-CN': '关于 StudyAbroadFinder.com',
    'zh-TW': '關於 StudyAbroadFinder.com',
    no: 'Om StudyAbroadFinder.com',
    da: 'Om StudyAbroadFinder.com',
    sv: 'Om StudyAbroadFinder.com',
  },
  methodology: {
    hi: 'सत्यापन पद्धति और आधिकारिक स्रोत नीति',
    ar: 'منهجية التحقق وسياسة المصادر الرسمية',
    fr: 'Méthodologie de vérification et sources officielles',
    es: 'Metodología de verificación y fuentes oficiales',
    de: 'Prüfmethodik & Politik der offiziellen Quellen',
    pt: 'Metodologia de verificação e fontes oficiais',
    'zh-CN': '数据核验方法论与官方来源规范',
    'zh-TW': '資料核驗方法論與官方來源規範',
    no: 'Verifiseringsmetodikk og offisielle kilder',
    da: 'Verifikationsmetodik og officielle kilder',
    sv: 'Verifieringsmetodik och officiella källor',
  },
  'privacy-policy': {
    hi: 'गोपनीयता नीति — StudyAbroadFinder.com',
    ar: 'سياسة الخصوصية — StudyAbroadFinder.com',
    fr: 'Politique de confidentialité — StudyAbroadFinder.com',
    es: 'Política de privacidad — StudyAbroadFinder.com',
    de: 'Datenschutzerklärung — StudyAbroadFinder.com',
    pt: 'Política de privacidade — StudyAbroadFinder.com',
    'zh-CN': '隐私政策 — StudyAbroadFinder.com',
    'zh-TW': '隱私權政策 — StudyAbroadFinder.com',
    no: 'Personvernerklæring — StudyAbroadFinder.com',
    da: 'Privatlivspolitik — StudyAbroadFinder.com',
    sv: 'Integritetspolicy — StudyAbroadFinder.com',
  },
  'terms-of-use': {
    hi: 'उपयोग की शर्तें — StudyAbroadFinder.com',
    ar: 'شروط الاستخدام — StudyAbroadFinder.com',
    fr: 'Conditions d’utilisation — StudyAbroadFinder.com',
    es: 'Términos de uso — StudyAbroadFinder.com',
    de: 'Nutzungsbedingungen — StudyAbroadFinder.com',
    pt: 'Termos de utilização — StudyAbroadFinder.com',
    'zh-CN': '使用条款 — StudyAbroadFinder.com',
    'zh-TW': '使用條款 — StudyAbroadFinder.com',
    no: 'Bruksvilkår — StudyAbroadFinder.com',
    da: 'Vilkår for brug — StudyAbroadFinder.com',
    sv: 'Användarvillkor — StudyAbroadFinder.com',
  },
  'affiliate-disclosure': {
    hi: 'विज्ञापन और संबद्ध प्रकटीकरण — StudyAbroadFinder.com',
    ar: 'إفصاح الإعلانات والشراكات — StudyAbroadFinder.com',
    fr: 'Divulgation publicitaire — StudyAbroadFinder.com',
    es: 'Divulgación publicitaria — StudyAbroadFinder.com',
    de: 'Werbe- und Partnerhinweis — StudyAbroadFinder.com',
    pt: 'Divulgação publicitária — StudyAbroadFinder.com',
    'zh-CN': '广告与合作披露声明 — StudyAbroadFinder.com',
    'zh-TW': '廣告與合作揭露聲明 — StudyAbroadFinder.com',
    no: 'Annonse- og partneropplysning — StudyAbroadFinder.com',
    da: 'Annonce- og partneroplysning — StudyAbroadFinder.com',
    sv: 'Annons- och partnerupplysning — StudyAbroadFinder.com',
  },
  contact: {
    hi: 'संपर्क और डेटा सुधार — StudyAbroadFinder.com',
    ar: 'اتصل بنا وتصحيح البيانات — StudyAbroadFinder.com',
    fr: 'Contact et corrections — StudyAbroadFinder.com',
    es: 'Contacto y correcciones — StudyAbroadFinder.com',
    de: 'Kontakt & Datenkorrekturen — StudyAbroadFinder.com',
    pt: 'Contacto e correções — StudyAbroadFinder.com',
    'zh-CN': '联系我们与数据纠错 — StudyAbroadFinder.com',
    'zh-TW': '聯絡我們與資料糾錯 — StudyAbroadFinder.com',
    no: 'Kontakt og datarettelser — StudyAbroadFinder.com',
    da: 'Kontakt og datarettelser — StudyAbroadFinder.com',
    sv: 'Kontakt och datakorrigeringar — StudyAbroadFinder.com',
  },
};

const HUB_DESC_SUFFIX: Record<Exclude<SupportedLocale, 'en'>, string> = {
  hi: 'StudyAbroadFinder.com पर आधिकारिक सरकारी और विश्वविद्यालय स्रोतों से सत्यापित 2026–2027 अंतर्राष्ट्रीय शिक्षा डेटा देखें।',
  ar: 'استعرض بيانات التعليم الدولي الموثقة لعام 2026–2027 من المصادر الحكومية والجامعية الرسمية على StudyAbroadFinder.com.',
  fr: 'Consultez les données officielles 2026–2027 vérifiées auprès des ministères et universités sur StudyAbroadFinder.com.',
  es: 'Consulta datos oficiales 2026–2027 verificados con ministerios y universidades en StudyAbroadFinder.com.',
  de: 'Geprüfte offizielle Hochschul-, Stipendien- und Visadaten 2026–2027 auf StudyAbroadFinder.com.',
  pt: 'Consulte dados oficiais 2026–2027 verificados junto de ministérios e universidades em StudyAbroadFinder.com.',
  'zh-CN': '在 StudyAbroadFinder.com 查看经各国教育部、移民局与大学官网核验的 2026–2027 权威留学数据。',
  'zh-TW': '在 StudyAbroadFinder.com 查看經各國教育部、移民局與大學官網核驗的 2026–2027 權威留學資料。',
  no: 'Utforsk offisielt verifiserte utdannings-, stipend- og visumdata for 2026–2027 på StudyAbroadFinder.com.',
  da: 'Udforsk officielt verificerede uddannelses-, legat- og visumdata for 2026–2027 på StudyAbroadFinder.com.',
  sv: 'Utforska officiellt verifierade studie-, stipendie- och visumdata för 2026–2027 på StudyAbroadFinder.com.',
};

export function getLocalizedHubMeta(
  hubKey: HubKey,
  locale: SupportedLocale,
  english: { title: string; description: string; h1: string; subtitle?: string }
): { title: string; description: string; h1: string; subtitle?: string } {
  if (locale === 'en') return english;
  const localizedHeading = HUB_TITLES[hubKey]?.[locale] ?? english.h1;
  const descSuffix = HUB_DESC_SUFFIX[locale];
  return {
    title: `${localizedHeading} — StudyAbroadFinder.com`,
    description: `${localizedHeading}. ${descSuffix}`,
    h1: localizedHeading,
    subtitle: english.subtitle ? `${localizedHeading} — ${descSuffix}` : undefined,
  };
}
