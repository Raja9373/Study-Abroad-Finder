import type { CountryRecord, WorldRegion } from '@/src/types/education';
import { TIER_2_BATCH_1_VERIFIED } from './tier2Batch1';
import { TIER_2_BATCH_2_VERIFIED } from './tier2Batch2';
import { TIER_2_BATCH_3_SEEDS, TIER_2_BATCH_3_VERIFIED } from './tier2Batch3';
import { TIER_2_BATCH_4_SEEDS, TIER_2_BATCH_4_VERIFIED } from './tier2Batch4';

interface Tier2Seed {
  id: string;
  alpha3: string;
  slug: string;
  name: string;
  region: WorldRegion;
  subregion: string;
  currencyCode: string;
  currencySymbol: string;
  officialLanguages: string[];
  regulatorName: string;
  regulatorUrl: string | null;
  immigrationName: string;
  immigrationUrl: string | null;
  portalName: string | null;
  portalUrl: string | null;
}

const TIER_2_SEEDS: Tier2Seed[] = [
  {
    id: 'AT', alpha3: 'AUT', slug: 'austria', name: 'Austria', region: 'Europe', subregion: 'Western Europe',
    currencyCode: 'EUR', currencySymbol: '€', officialLanguages: ['German'],
    regulatorName: 'Federal Ministry of Education, Science and Research (BMBWF)', regulatorUrl: 'https://www.bmbwf.gv.at/en.html',
    immigrationName: 'OeAD & Austrian Migration Portal', immigrationUrl: 'https://www.migration.gv.at/en/',
    portalName: 'Study in Austria (OeAD)', portalUrl: 'https://studyinaustria.at/en/',
  },
  {
    id: 'BE', alpha3: 'BEL', slug: 'belgium', name: 'Belgium', region: 'Europe', subregion: 'Western Europe',
    currencyCode: 'EUR', currencySymbol: '€', officialLanguages: ['Dutch', 'French', 'German'],
    regulatorName: 'Flemish Ministry of Education & Wallonia-Brussels Federation', regulatorUrl: 'https://www.vlaanderen.be/en/education-and-training',
    immigrationName: 'Immigration Office Belgium (IBZ)', immigrationUrl: 'https://dofi.ibz.be/en',
    portalName: 'Study in Flanders / Study in Belgium', portalUrl: 'https://www.studyinflanders.be/',
  },
  {
    id: 'DK', alpha3: 'DNK', slug: 'denmark', name: 'Denmark', region: 'Europe', subregion: 'Northern Europe',
    currencyCode: 'DKK', currencySymbol: 'kr', officialLanguages: ['Danish'],
    regulatorName: 'Danish Agency for Higher Education and Science (UFM)', regulatorUrl: 'https://ufm.dk/en',
    immigrationName: 'SIRI — New to Denmark', immigrationUrl: 'https://www.nyidanmark.dk/en-GB/You-want-to-apply/Study',
    portalName: 'Study in Denmark', portalUrl: 'https://studyindenmark.dk/',
  },
  {
    id: 'FI', alpha3: 'FIN', slug: 'finland', name: 'Finland', region: 'Europe', subregion: 'Northern Europe',
    currencyCode: 'EUR', currencySymbol: '€', officialLanguages: ['Finnish', 'Swedish'],
    regulatorName: 'Finnish National Agency for Education (EDUFI)', regulatorUrl: 'https://www.oph.fi/en',
    immigrationName: 'Finnish Immigration Service (Migri)', immigrationUrl: 'https://migri.fi/en/studying-in-finland',
    portalName: 'Studyinfo.fi / Study in Finland', portalUrl: 'https://www.studyinfinland.fi/',
  },
  {
    id: 'NO', alpha3: 'NOR', slug: 'norway', name: 'Norway', region: 'Europe', subregion: 'Northern Europe',
    currencyCode: 'NOK', currencySymbol: 'kr', officialLanguages: ['Norwegian'],
    regulatorName: 'HK-dir & NOKUT', regulatorUrl: 'https://www.nokut.no/en/',
    immigrationName: 'Norwegian Directorate of Immigration (UDI)', immigrationUrl: 'https://www.udi.no/en/want-to-apply/studies/',
    portalName: 'Study in Norway', portalUrl: 'https://studyinnorway.no/',
  },
  {
    id: 'PL', alpha3: 'POL', slug: 'poland', name: 'Poland', region: 'Europe', subregion: 'Eastern Europe',
    currencyCode: 'PLN', currencySymbol: 'zł', officialLanguages: ['Polish'],
    regulatorName: 'Ministry of Science and Higher Education & NAWA', regulatorUrl: 'https://nawa.gov.pl/en/',
    immigrationName: 'Office for Foreigners (Urząd do Spraw Cudzoziemców)', immigrationUrl: 'https://www.gov.pl/web/udsc-en',
    portalName: 'Study in Poland / Ready, Study, Go! Poland', portalUrl: 'https://study.gov.pl/',
  },
  {
    id: 'PT', alpha3: 'PRT', slug: 'portugal', name: 'Portugal', region: 'Europe', subregion: 'Southern Europe',
    currencyCode: 'EUR', currencySymbol: '€', officialLanguages: ['Portuguese'],
    regulatorName: 'DGES — Directorate-General for Higher Education', regulatorUrl: 'https://www.dges.gov.pt/en',
    immigrationName: 'AIMA & Ministry of Foreign Affairs Visas', immigrationUrl: 'https://vistos.mne.gov.pt/en/',
    portalName: 'Study & Research in Portugal', portalUrl: 'https://www.study-research.pt/en/',
  },
  {
    id: 'CZ', alpha3: 'CZE', slug: 'czechia', name: 'Czechia', region: 'Europe', subregion: 'Eastern Europe',
    currencyCode: 'CZK', currencySymbol: 'Kč', officialLanguages: ['Czech'],
    regulatorName: 'Ministry of Education, Youth and Sports (MŠMT)', regulatorUrl: 'https://www.msmt.cz/?lang=2',
    immigrationName: 'Ministry of the Interior — Information Portal for Foreigners', immigrationUrl: 'https://ipc.gov.cz/en/',
    portalName: 'Study in Czechia (DZS)', portalUrl: 'https://www.studyin.cz/',
  },
  {
    id: 'HU', alpha3: 'HUN', slug: 'hungary', name: 'Hungary', region: 'Europe', subregion: 'Eastern Europe',
    currencyCode: 'HUF', currencySymbol: 'Ft', officialLanguages: ['Hungarian'],
    regulatorName: 'Educational Authority (Oktatási Hivatal) & Tempus Public Foundation', regulatorUrl: 'https://tka.hu/english',
    immigrationName: 'National Directorate-General for Aliens Policing (OIF)', immigrationUrl: 'http://www.bmbah.hu/index.php?lang=en',
    portalName: 'Study in Hungary', portalUrl: 'https://studyinhungary.hu/',
  },
  {
    id: 'GR', alpha3: 'GRC', slug: 'greece', name: 'Greece', region: 'Europe', subregion: 'Southern Europe',
    currencyCode: 'EUR', currencySymbol: '€', officialLanguages: ['Greek'],
    regulatorName: 'Hellenic Authority for Higher Education (HAHE)', regulatorUrl: 'https://www.ethaae.gr/en',
    immigrationName: 'Ministry of Migration and Asylum', immigrationUrl: 'https://migration.gov.gr/en/',
    portalName: 'Study in Greece', portalUrl: 'https://studyingreece.edu.gr/',
  },
  {
    id: 'TR', alpha3: 'TUR', slug: 'turkiye', name: 'Türkiye', region: 'Asia', subregion: 'Western Asia',
    currencyCode: 'TRY', currencySymbol: '₺', officialLanguages: ['Turkish'],
    regulatorName: 'Council of Higher Education (YÖK)', regulatorUrl: 'https://www.yok.gov.tr/en',
    immigrationName: 'Presidency of Migration Management (Göç İdaresi)', immigrationUrl: 'https://en.goc.gov.tr/',
    portalName: 'Study in Türkiye (YÖK)', portalUrl: 'https://www.studyinturkiye.gov.tr/',
  },
  {
    id: 'IN', alpha3: 'IND', slug: 'india', name: 'India', region: 'Asia', subregion: 'Southern Asia',
    currencyCode: 'INR', currencySymbol: '₹', officialLanguages: ['Hindi', 'English'],
    regulatorName: 'University Grants Commission (UGC) & Ministry of Education', regulatorUrl: 'https://www.ugc.gov.in/',
    immigrationName: 'Bureau of Immigration (Ministry of Home Affairs)', immigrationUrl: 'https://boi.gov.in/',
    portalName: 'Study in India (Ministry of Education)', portalUrl: 'https://www.studyinindia.gov.in/',
  },
  {
    id: 'TW', alpha3: 'TWN', slug: 'taiwan', name: 'Taiwan', region: 'Asia', subregion: 'Eastern Asia',
    currencyCode: 'TWD', currencySymbol: 'NT$', officialLanguages: ['Mandarin Chinese'],
    regulatorName: 'Ministry of Education (Taiwan)', regulatorUrl: 'https://english.moe.gov.tw/',
    immigrationName: 'National Immigration Agency (NIA)', immigrationUrl: 'https://www.immigration.gov.tw/5475/',
    portalName: 'Study in Taiwan (FICHET)', portalUrl: 'https://www.studyintaiwan.org/',
  },
  {
    id: 'HK', alpha3: 'HKG', slug: 'hong-kong', name: 'Hong Kong', region: 'Asia', subregion: 'Eastern Asia',
    currencyCode: 'HKD', currencySymbol: 'HK$', officialLanguages: ['Chinese', 'English'],
    regulatorName: 'Education Bureau (EDB) & UGC Hong Kong', regulatorUrl: 'https://www.ugc.edu.hk/eng/ugc/',
    immigrationName: 'Immigration Department (GovHK)', immigrationUrl: 'https://www.immd.gov.hk/eng/services/visas/study.html',
    portalName: 'Study in Hong Kong', portalUrl: 'https://www.studyinhongkong.edu.hk/',
  },
  {
    id: 'TH', alpha3: 'THA', slug: 'thailand', name: 'Thailand', region: 'Asia', subregion: 'South-Eastern Asia',
    currencyCode: 'THB', currencySymbol: '฿', officialLanguages: ['Thai'],
    regulatorName: 'Ministry of Higher Education, Science, Research and Innovation (MHESI)', regulatorUrl: 'https://www.mhesi.go.th/',
    immigrationName: 'Immigration Bureau of Thailand', immigrationUrl: 'https://www.immigration.go.th/',
    portalName: null, portalUrl: null,
  },
  {
    id: 'ID', alpha3: 'IDN', slug: 'indonesia', name: 'Indonesia', region: 'Asia', subregion: 'South-Eastern Asia',
    currencyCode: 'IDR', currencySymbol: 'Rp', officialLanguages: ['Indonesian'],
    regulatorName: 'Ministry of Higher Education, Science, and Technology (Kemdiktisaintek)', regulatorUrl: 'https://www.kemdikbud.go.id/',
    immigrationName: 'Directorate General of Immigration', immigrationUrl: 'https://www.imigrasi.go.id/',
    portalName: null, portalUrl: null,
  },
  {
    id: 'VN', alpha3: 'VNM', slug: 'vietnam', name: 'Vietnam', region: 'Asia', subregion: 'South-Eastern Asia',
    currencyCode: 'VND', currencySymbol: '₫', officialLanguages: ['Vietnamese'],
    regulatorName: 'Ministry of Education and Training (MOET)', regulatorUrl: 'https://moet.gov.vn/',
    immigrationName: 'Vietnam Immigration Department', immigrationUrl: 'https://xuatnhapcanh.gov.vn/',
    portalName: null, portalUrl: null,
  },
  {
    id: 'PH', alpha3: 'PHL', slug: 'philippines', name: 'Philippines', region: 'Asia', subregion: 'South-Eastern Asia',
    currencyCode: 'PHP', currencySymbol: '₱', officialLanguages: ['Filipino', 'English'],
    regulatorName: 'Commission on Higher Education (CHED)', regulatorUrl: 'https://ched.gov.ph/',
    immigrationName: 'Bureau of Immigration Philippines', immigrationUrl: 'https://immigration.gov.ph/',
    portalName: null, portalUrl: null,
  },
  {
    id: 'SA', alpha3: 'SAU', slug: 'saudi-arabia', name: 'Saudi Arabia', region: 'Asia', subregion: 'Western Asia',
    currencyCode: 'SAR', currencySymbol: 'SAR', officialLanguages: ['Arabic'],
    regulatorName: 'Ministry of Education — Saudi Arabia', regulatorUrl: 'https://moe.gov.sa/en/pages/default.aspx',
    immigrationName: 'Study in Saudi Arabia Official Platform', immigrationUrl: 'https://studyinsaudi.moe.gov.sa/',
    portalName: 'Study in Saudi Arabia', portalUrl: 'https://studyinsaudi.moe.gov.sa/',
  },
  {
    id: 'QA', alpha3: 'QAT', slug: 'qatar', name: 'Qatar', region: 'Asia', subregion: 'Western Asia',
    currencyCode: 'QAR', currencySymbol: 'QAR', officialLanguages: ['Arabic'],
    regulatorName: 'Ministry of Education and Higher Education (Qatar)', regulatorUrl: 'https://www.edu.gov.qa/en/',
    immigrationName: 'Ministry of Interior — Visa Services', immigrationUrl: 'https://portal.moi.gov.qa/',
    portalName: null, portalUrl: null,
  },
  {
    id: 'EG', alpha3: 'EGY', slug: 'egypt', name: 'Egypt', region: 'Africa', subregion: 'Northern Africa',
    currencyCode: 'EGP', currencySymbol: 'E£', officialLanguages: ['Arabic'],
    regulatorName: 'Ministry of Higher Education and Scientific Research', regulatorUrl: 'https://mohesr.gov.eg/en-us/',
    immigrationName: 'Study in Egypt (Official Government Portal)', immigrationUrl: 'https://admission.study-in-egypt.gov.eg/',
    portalName: 'Study in Egypt', portalUrl: 'https://admission.study-in-egypt.gov.eg/',
  },
  {
    id: 'ZA', alpha3: 'ZAF', slug: 'south-africa', name: 'South Africa', region: 'Africa', subregion: 'Southern Africa',
    currencyCode: 'ZAR', currencySymbol: 'R', officialLanguages: ['English', 'Zulu', 'Xhosa', 'Afrikaans'],
    regulatorName: 'Department of Higher Education and Training (DHET) & SAQA', regulatorUrl: 'https://www.dhet.gov.za/',
    immigrationName: 'Department of Home Affairs (Study Visa)', immigrationUrl: 'https://www.dha.gov.za/',
    portalName: 'IEASA — Study South Africa', portalUrl: null,
  },
  {
    id: 'MA', alpha3: 'MAR', slug: 'morocco', name: 'Morocco', region: 'Africa', subregion: 'Northern Africa',
    currencyCode: 'MAD', currencySymbol: 'MAD', officialLanguages: ['Arabic', 'Tamazight'],
    regulatorName: 'Ministry of Higher Education, Scientific Research and Innovation', regulatorUrl: 'https://www.enssup.gov.ma/',
    immigrationName: 'AMCI — Moroccan Agency for International Cooperation', immigrationUrl: 'https://www.amci.ma/',
    portalName: null, portalUrl: null,
  },
  {
    id: 'KE', alpha3: 'KEN', slug: 'kenya', name: 'Kenya', region: 'Africa', subregion: 'Eastern Africa',
    currencyCode: 'KES', currencySymbol: 'KSh', officialLanguages: ['English', 'Swahili'],
    regulatorName: 'Commission for University Education (CUE)', regulatorUrl: 'https://www.cue.or.ke/',
    immigrationName: 'Directorate of Immigration Services (eFNS)', immigrationUrl: 'https://fns.immigration.go.ke/',
    portalName: null, portalUrl: null,
  },
  {
    id: 'GH', alpha3: 'GHA', slug: 'ghana', name: 'Ghana', region: 'Africa', subregion: 'Western Africa',
    currencyCode: 'GHS', currencySymbol: 'GH₵', officialLanguages: ['English'],
    regulatorName: 'Ghana Tertiary Education Commission (GTEC)', regulatorUrl: 'https://gtec.edu.gh/',
    immigrationName: 'Ghana Immigration Service', immigrationUrl: 'https://home.gis.gov.gh/',
    portalName: null, portalUrl: null,
  },
  {
    id: 'BR', alpha3: 'BRA', slug: 'brazil', name: 'Brazil', region: 'Americas', subregion: 'South America',
    currencyCode: 'BRL', currencySymbol: 'R$', officialLanguages: ['Portuguese'],
    regulatorName: 'Ministry of Education (MEC) & CAPES', regulatorUrl: 'https://www.gov.br/mec/pt-br',
    immigrationName: 'Ministry of Foreign Affairs & Federal Police', immigrationUrl: 'https://www.gov.br/mre/en',
    portalName: null, portalUrl: null,
  },
  {
    id: 'MX', alpha3: 'MEX', slug: 'mexico', name: 'Mexico', region: 'Americas', subregion: 'Central America',
    currencyCode: 'MXN', currencySymbol: 'MX$', officialLanguages: ['Spanish'],
    regulatorName: 'Secretariat of Public Education (SEP)', regulatorUrl: 'https://www.gob.mx/sep',
    immigrationName: 'National Institute of Migration (INM)', immigrationUrl: 'https://www.gob.mx/inm',
    portalName: null, portalUrl: null,
  },
  {
    id: 'AR', alpha3: 'ARG', slug: 'argentina', name: 'Argentina', region: 'Americas', subregion: 'South America',
    currencyCode: 'ARS', currencySymbol: 'AR$', officialLanguages: ['Spanish'],
    regulatorName: 'Ministry of Human Capital — Education & CONEAU', regulatorUrl: 'https://www.coneau.gob.ar/',
    immigrationName: 'National Directorate of Migration (DNM)', immigrationUrl: 'https://www.argentina.gob.ar/interior/migraciones',
    portalName: null, portalUrl: null,
  },
  {
    id: 'CL', alpha3: 'CHL', slug: 'chile', name: 'Chile', region: 'Americas', subregion: 'South America',
    currencyCode: 'CLP', currencySymbol: 'CL$', officialLanguages: ['Spanish'],
    regulatorName: 'Ministry of Education — Subsecretaría de Educación Superior', regulatorUrl: 'https://educacionsuperior.mineduc.cl/',
    immigrationName: 'Servicio Nacional de Migraciones', immigrationUrl: 'https://serviciomigraciones.cl/',
    portalName: null, portalUrl: null,
  },
  {
    id: 'CO', alpha3: 'COL', slug: 'colombia', name: 'Colombia', region: 'Americas', subregion: 'South America',
    currencyCode: 'COP', currencySymbol: 'CO$', officialLanguages: ['Spanish'],
    regulatorName: 'Ministry of National Education (MEN) & SNIES', regulatorUrl: 'https://www.mineducacion.gov.co/',
    immigrationName: 'Cancillería — Visas Colombia', immigrationUrl: 'https://www.cancilleria.gov.co/tramites_servicios/visa',
    portalName: null, portalUrl: null,
  },
];

export const TIER_2_COUNTRIES: CountryRecord[] = [
  ...TIER_2_SEEDS,
  ...TIER_2_BATCH_3_SEEDS,
  ...TIER_2_BATCH_4_SEEDS,
].map((s) => {
  const base: CountryRecord = {
    id: s.id,
    alpha3: s.alpha3,
    slug: s.slug,
    name: s.name,
    region: s.region,
    subregion: s.subregion,
    tier: 2,
    currencyCode: s.currencyCode,
    currencySymbol: s.currencySymbol,
    officialLanguages: s.officialLanguages,
    educationRegulator: {
      name: s.regulatorName,
      url: s.regulatorUrl,
      verificationStatus: s.regulatorUrl ? 'SECONDARY_VERIFIED' : 'AWAITING_VERIFICATION',
    },
    immigrationAuthority: {
      name: s.immigrationName,
      url: s.immigrationUrl,
      verificationStatus: s.immigrationUrl ? 'SECONDARY_VERIFIED' : 'AWAITING_VERIFICATION',
    },
    officialStudyPortal: s.portalName
      ? {
          name: s.portalName,
          url: s.portalUrl,
          verificationStatus: s.portalUrl ? 'SECONDARY_VERIFIED' : 'AWAITING_VERIFICATION',
        }
      : null,
    verificationStatus: 'SECONDARY_VERIFIED',
    lastVerifiedDate: '2026-11-10',
    dataCoveragePercent: s.portalUrl ? 48 : 36,
    educationSystem: {
      summary: `Baseline national regulator and official authority links are indexed for ${s.name}. Full program-level accreditation audit is scheduled in Phase 2.`,
      verificationStatus: 'SECONDARY_VERIFIED',
      officialGuidanceUrl: s.regulatorUrl,
    },
    qualificationFramework: {
      summary: `Awaiting Official Verification — consult ${s.regulatorName} for national degree equivalency tables.`,
      verificationStatus: 'AWAITING_VERIFICATION',
      officialGuidanceUrl: s.regulatorUrl,
    },
    tuitionOverview: {
      summary: 'Awaiting Official Verification — consult official university fee schedules and national study portals for exact current tuition brackets.',
      verificationStatus: 'AWAITING_VERIFICATION',
      officialGuidanceUrl: s.portalUrl ?? s.regulatorUrl,
    },
    visaSummary: {
      summary: `Student entry and residence permits for ${s.name} are administered by ${s.immigrationName}. Check official embassy guidance for your nationality and country of residence.`,
      verificationStatus: 'SECONDARY_VERIFIED',
      officialGuidanceUrl: s.immigrationUrl,
    },
    workRights: {
      summary: 'Awaiting Official Verification — student work-hour limits vary by permit type and are published by the national immigration authority.',
      verificationStatus: 'AWAITING_VERIFICATION',
      officialGuidanceUrl: s.immigrationUrl,
    },
    postStudyWork: {
      summary: 'Awaiting Official Verification — post-graduation job-search permits and work transitions must be confirmed on the official immigration portal.',
      verificationStatus: 'AWAITING_VERIFICATION',
      officialGuidanceUrl: s.immigrationUrl,
    },
    prPathways: {
      summary: 'Awaiting Official Verification — long-term residency pathways depend on employment sponsorship and statutory residence years.',
      verificationStatus: 'AWAITING_VERIFICATION',
      officialGuidanceUrl: s.immigrationUrl,
    },
    faqs: [],
  };

  const verifiedOverride =
    TIER_2_BATCH_1_VERIFIED[s.id] ??
    TIER_2_BATCH_2_VERIFIED[s.id] ??
    TIER_2_BATCH_3_VERIFIED[s.id] ??
    TIER_2_BATCH_4_VERIFIED[s.id];
  return verifiedOverride ? { ...base, ...verifiedOverride } : base;
});
