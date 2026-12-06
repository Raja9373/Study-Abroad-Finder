import type { ProofOfFundsRecord, Tier1VisaProfileRecord } from '@/src/types/education';

export const TIER_2_BATCH_2_VISA_PROFILES: Tier1VisaProfileRecord[] = [
  {
    id: 'visa-t2-gr',
    countryId: 'GR',
    visaSubclassOrName: 'National Long-Stay Student Visa (Type D.4.1) + Student Residence Permit (Law 5038/2023)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: '€90 Consular Visa D.4.1 + €150 Residence Permit Fee (+ €16 electronic card)',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Comprehensive private or Greek public student medical insurance valid in Greece covering inpatient/outpatient care and repatriation prior to permit issuance.',
    biometricsAndMedical:
      'Consular interview in country of residence + medical fitness certificate confirming absence of listed communicable public-health diseases + Greek biometrics appointment for residence card.',
    policeClearanceRule:
      'Criminal record extract (apostilled/legalized + certified Greek translation) required for Visa D.4.1 consular filing.',
    stepByStepChecklist: [
      'Obtain unconditional admission certificate from an accredited Greek Higher Education Institution (AEI).',
      'Secure medical certificate, apostilled police clearance, and proof of €650/month (€7,800/year) subsistence.',
      'Attend Visa D.4.1 consular interview at the competent Greek Embassy or Consulate.',
      'Enter Greece on Visa D.4.1 and apply online via Ministry of Migration and Asylum (migration.gov.gr) before D-visa expiry.',
      'Submit digital biometrics at your decentralized Alien & Migration Directorate to collect your e-Residence Card.',
    ],
    officialVisaUrl: 'https://migration.gov.gr/en/gas/diadikasies/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-in',
    countryId: 'IN',
    visaSubclassOrName: 'Indian Student Visa (S-1 Regular Degree) + Mandatory e-FRRO Registration',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'Varies by bilateral nationality schedule (typically $75–$118 USD + IVAC service fee)',
    visaFeeCurrency: 'INR',
    healthInsuranceRequirement:
      'Mandatory university or international comprehensive medical insurance policy covering hospitalization across India; Yellow Fever vaccination certificate required if arriving from endemic countries.',
    biometricsAndMedical:
      'Biometric enrollment (facial photo & fingerprints) at the Indian Visa Application Centre (IVAC) or Indian Mission abroad during application.',
    policeClearanceRule:
      'No universal police clearance certificate mandated across all nationalities; Indian missions may request background verification depending on country of residence.',
    stepByStepChecklist: [
      'Receive formal admission letter from a UGC/AICTE-recognized university or Institute of National Importance (e.g., via Study in India / university portal).',
      'Prepare liquid financial ability proof and educational transcripts.',
      'Submit online Student Visa (S-1) application via indianvisaonline.gov.in and book biometrics at IVAC/Mission.',
      'Enter India and register online with e-FRRO within 14 days of arrival if stay exceeds 180 days.',
    ],
    officialVisaUrl: 'https://boi.gov.in/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-th',
    countryId: 'TH',
    visaSubclassOrName: 'Non-Immigrant Visa Category "ED" (Education) + 90-Day Immigration Reporting',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'THB 2,000 Single-Entry Non-Immigrant ED (check Royal Thai Embassy local currency equivalent)',
    visaFeeCurrency: 'THB',
    healthInsuranceRequirement:
      'Comprehensive health insurance covering inpatient/outpatient medical expenses in Thailand (mandatory per most Thai university enrollment rules).',
    biometricsAndMedical:
      'Passport/photo submission via official Thai E-Visa portal or Thai Embassy; biometric entry capture at Thai international port of entry.',
    policeClearanceRule:
      'Police clearance certificate required primarily for specific short-course applicants or embassy discretion; regular degree applicants submit university letter & MoE/university endorsement.',
    stepByStepChecklist: [
      'Receive formal admission letter and Ministry/University visa endorsement letter from your Thai university.',
      'Apply online via thaievisa.go.th (or competent Royal Thai Embassy) for Non-Immigrant Visa Category ED.',
      'Enter Thailand with an initial 90-day stay stamp.',
      'Extend stay for up to 1 year at the Thai Immigration Bureau with university enrollment confirmation and file TM.47 address reporting every 90 days.',
    ],
    officialVisaUrl: 'https://www.thaievisa.go.th/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-id',
    countryId: 'ID',
    visaSubclassOrName: 'Student Limited Stay Visa & Permit (Index E30 / ITAS Belajar) + Study Permit',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'IDR 2,500,000–3,000,000+ E30 Visa & ITAS PNBP Statutory Tariff (check evisa.imigrasi.go.id)',
    visaFeeCurrency: 'IDR',
    healthInsuranceRequirement:
      'Mandatory international health & evacuation insurance covering the duration of stay in Indonesia plus university medical check requirements.',
    biometricsAndMedical:
      'Statement of good health / medical certificate for Study Permit (Izin Belajar) + mandatory biometric photo & fingerprints upon entry or local Kantor Imigrasi ITAS issuance.',
    policeClearanceRule:
      'Sponsoring university requires a clean conduct / non-involvement declaration and academic integrity pledge for Kemdiktisaintek Izin Belajar.',
    stepByStepChecklist: [
      'Secure formal admission from a BAN-PT accredited Indonesian university (e.g., UI or ITB).',
      'Submit documents to university international office to secure Ministry Study Permit (Izin Belajar).',
      'University sponsors your E30 Student Visa electronically through evisa.imigrasi.go.id.',
      'Receive E30 e-Visa PDF, enter Indonesia, and complete ITAS biometric registration with Kantor Imigrasi.',
    ],
    officialVisaUrl: 'https://evisa.imigrasi.go.id/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-vn',
    countryId: 'VN',
    visaSubclassOrName: 'Vietnam Student Visa (Category DH) + DH Temporary Residence Card (TRC)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '$25–$135 USD Visa Stamping / TRC Statutory Tariff (depends on duration)',
    visaFeeCurrency: 'VND',
    healthInsuranceRequirement:
      'Compulsory Vietnamese national student health insurance (BHYT) or accredited comprehensive international medical policy upon university enrollment.',
    biometricsAndMedical:
      'Medical health certificate required by admitting Vietnamese universities; residence registration with local ward police upon arrival.',
    policeClearanceRule:
      'Criminal record check required for certain MOET scholarship tracks or when converting to long-term work permits later.',
    stepByStepChecklist: [
      'Receive official admission and Immigration Pre-Approval Letter (Công văn nhập cảnh Category DH) arranged by your Vietnamese university.',
      'Collect DH visa stamp at designated Vietnamese Embassy/Consulate abroad (or authorized port).',
      'Register local residential address with ward police (via landlord/dormitory) within 24 hours of arrival.',
      'Apply through your university international office for a multi-year DH Temporary Residence Card (TRC).',
    ],
    officialVisaUrl: 'https://xuatnhapcanh.gov.vn/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-ph',
    countryId: 'PH',
    visaSubclassOrName: 'Philippine Student Visa 9(f) + ACR I-Card (Alien Certificate of Registration)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'Check Bureau of Immigration Fee Schedule (~PHP 9,700+ conversion/ACR I-Card statutory fees)',
    visaFeeCurrency: 'PHP',
    healthInsuranceRequirement:
      'University-required international student health insurance covering hospitalization in the Philippines plus mandatory medical quarantine clearance (BOQ).',
    biometricsAndMedical:
      'Bureau of Quarantine (BOQ) medical examination clearance + National Bureau of Investigation (NBI) clearance (if converting onshore) + ACR I-Card biometric capture.',
    policeClearanceRule:
      'Apostilled/authenticated national police clearance certificate from country of origin required for 9(f) Student Visa issuance.',
    stepByStepChecklist: [
      'Secure Notice of Acceptance (NOA) and CHED Certificate of Eligibility for Admission (if medicine/dentistry) from an authorized school.',
      'Authenticate academic transcripts, birth certificate, and police clearance via Apostille or Philippine Embassy.',
      'Apply for 9(f) Student Visa at the Philippine Embassy abroad (or convert authorized entry status onshore via Bureau of Immigration).',
      'Complete BOQ medical clearance and obtain your Bureau of Immigration ACR I-Card (with annual reporting each Jan–Mar).',
    ],
    officialVisaUrl: 'https://immigration.gov.ph/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-eg',
    countryId: 'EG',
    visaSubclassOrName: 'Egyptian Study Entry Visa + Study Residence Permit (Wafideen / Passport Administration)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'Check Egyptian Consulate Entry Fee ($25–$60) + Local Study Residence Card Fee',
    visaFeeCurrency: 'EGP',
    healthInsuranceRequirement:
      'University clinic coverage and/or comprehensive private health insurance policy recommended/required by private institutions like AUC.',
    biometricsAndMedical:
      'HIV-negative medical certificate required by Egyptian immigration regulations for long-term residence permits + passport registration within 7 days of arrival.',
    policeClearanceRule:
      'Security clearance form submitted electronically through Study in Egypt / university international office during enrollment.',
    stepByStepChecklist: [
      'Apply and receive final acceptance via the official Study in Egypt (Wafideen) portal or accredited university (e.g., AUC).',
      'Obtain Egyptian Entry Visa via Egyptian Consulate abroad (or eligible visa category per nationality).',
      'Register passport at local police/passport office within 7 days of entry and submit HIV test certificate.',
      'Apply through your university international office for your renewable 1-year Study Residence Card.',
    ],
    officialVisaUrl: 'https://admission.study-in-egypt.gov.eg/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-ma',
    countryId: 'MA',
    visaSubclassOrName: 'Long-Stay Student Visa (Type D) + Carte d’Immatriculation (Carte de Séjour – Étudiant)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'Consular Long-Stay Visa Fee (~MAD 200–300 equivalent) + MAD 100/year Residence Card Stamp',
    visaFeeCurrency: 'MAD',
    healthInsuranceRequirement:
      'Mandatory international/Moroccan student health and repatriation insurance (AMCI provides statutory coverage for scholarship holders; private/self-funded students enroll in university insurance).',
    biometricsAndMedical:
      'Medical certificate confirming good physical health + biometric photo/fingerprint registration at local Moroccan Police Prefecture (DGSN / Service des Étrangers).',
    policeClearanceRule:
      'Official criminal record certificate (Casier Judiciaire) required both for consular visa (where visa-required) and mandatory 90-day Carte de Séjour filing.',
    stepByStepChecklist: [
      'Obtain official attestation of inscription / admission from an accredited Moroccan university (or AMCI scholarship letter).',
      'If visa-required, submit Long-Stay Student Visa dossier to the Moroccan Consulate.',
      'Within 90 days of arriving in Morocco (even for visa-exempt nationals), file Carte d’Immatriculation (Étudiant) with local DGSN Police Prefecture.',
      'Renew Student Carte de Séjour annually before expiry with university re-enrollment certificate.',
    ],
    officialVisaUrl: 'https://www.consulat.ma/en',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-ke',
    countryId: 'KE',
    visaSubclassOrName: 'Kenya Student Pass (eFNS Form 30) + Kenya eTA + Foreign National Certificate',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'KES 5,000/year Student Pass Statutory Fee (+ Kenya eTA entry fee & Alien Card KES 1,000/yr)',
    visaFeeCurrency: 'KES',
    healthInsuranceRequirement:
      'Mandatory medical insurance coverage (Social Health Authority / SHIF registration or university-approved private student medical cover) required for registration.',
    biometricsAndMedical:
      'Biometric fingerprints and photograph taken at Nyayo House / Directorate of Immigration Services in Nairobi for the Foreign National Certificate (Alien Card).',
    policeClearanceRule:
      'Police clearance certificate required for specific clinical placements or long-term permit renewals; Form 30 must be duly signed & stamped by admitting university.',
    stepByStepChecklist: [
      'Obtain admission letter from a CUE-accredited Kenyan university.',
      'Apply online for Kenya Electronic Travel Authorisation (eTA) before travel.',
      'Create an account on fns.immigration.go.ke, generate Form 30, and have your host university endorse it.',
      'Pay the statutory Student Pass fee online, submit biometrics at Immigration, and collect your Alien Card.',
    ],
    officialVisaUrl: 'https://fns.immigration.go.ke/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-gh',
    countryId: 'GH',
    visaSubclassOrName: 'Ghana Entry Visa + GIS Student Permit + Non-Citizen Ghana Card',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'Check GIS Student Permit Tariff (ECOWAS vs Non-ECOWAS) + Non-Citizen Card ($120 USD)',
    visaFeeCurrency: 'GHS',
    healthInsuranceRequirement:
      'Compulsory Ghana National Health Insurance Scheme (NHIS) registration or university clinic medical insurance + mandatory Yellow Fever vaccination certificate for entry.',
    biometricsAndMedical:
      'Compulsory medical examination (including Chest X-ray & routine screening at designated GIS clinic) + biometric enrollment for Non-Citizen Ghana Card (NIA).',
    policeClearanceRule:
      'No blanket home-country police clearance required for standard undergraduate Student Permits; institutional clearance letter required.',
    stepByStepChecklist: [
      'Accept formal admission offer from a GTEC-accredited Ghanaian university (e.g., UG Legon or KNUST).',
      'Ensure valid Yellow Fever vaccination card and obtain Ghana Entry Visa from nearest Mission (non-ECOWAS).',
      'Complete NIA Non-Citizen Ghana Card biometric registration upon arrival.',
      'Submit GIS medical examination and university endorsement through International Programmes Office for your annual Student Permit.',
    ],
    officialVisaUrl: 'https://home.gis.gov.gh/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-br',
    countryId: 'BR',
    visaSubclassOrName: 'Temporary Visa IV — Study (VITEM IV) + Polícia Federal CRNM Registration',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'BRL 204.77 CRNM Card Issuance Fee (Polícia Federal) + Consular VITEM IV Reciprocity Fee',
    visaFeeCurrency: 'BRL',
    healthInsuranceRequirement:
      'Comprehensive international medical insurance covering Brazil (valid ≥ 12 months or duration of course); once registered with CRNM/CPF, students can access Brazil’s public SUS system.',
    biometricsAndMedical:
      'Consular document & photo check + mandatory in-person fingerprint biometrics at Brazilian Federal Police (Polícia Federal) within 90 days of arrival.',
    policeClearanceRule:
      'Apostilled/legalized criminal background certificate issued within the past 90 days (for applicants aged 18+) mandatory for VITEM IV.',
    stepByStepChecklist: [
      'Secure official enrollment/acceptance confirmation from a MEC-accredited Brazilian university.',
      'Apostille birth certificate and national police clearance certificate.',
      'Apply for VITEM IV via e-Consular at the competent Brazilian Consulate.',
      'Within 90 days of entering Brazil, book Polícia Federal appointment to receive your CRNM National Migration Card and apply for CPF tax ID.',
    ],
    officialVisaUrl: 'https://www.gov.br/pf/pt-br/assuntos/imigracao',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-mx',
    countryId: 'MX',
    visaSubclassOrName: 'Visa de Residente Temporal Estudiante + INM Tarjeta de Residente Temporal (Canje)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: '~$53 USD Consular Visa + MXN ~5,328 INM 1-Year Resident Card Fee (check INM annual Ley Federal de Derechos)',
    visaFeeCurrency: 'MXN',
    healthInsuranceRequirement:
      'Comprehensive private medical insurance covering hospitalization and repatriation in Mexico mandatory per major university enrollment rules (or IMSS voluntary student enrollment).',
    biometricsAndMedical:
      'Consular interview outside Mexico + mandatory INM biometric fingerprints, signature, and photographs during the 30-day onshore Canje process.',
    policeClearanceRule:
      'No universal federal police clearance required for standard Student Temporary Resident consular filing (unless requested by specific mission).',
    stepByStepChecklist: [
      'Obtain official acceptance letter from a SEP-recognized Mexican institution stating programme dates and tuition.',
      'Prepare proof of economic solvency (bank statements or scholarship letter) and book appointment via MiConsulado.',
      'Receive Visa de Residente Temporal Estudiante in passport and enter Mexico within 180 days.',
      'Complete INM "Canje" procedure within 30 calendar days of arrival to obtain your Tarjeta de Residente Temporal Estudiante.',
    ],
    officialVisaUrl: 'https://www.gob.mx/inm',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-ar',
    countryId: 'AR',
    visaSubclassOrName: 'Residencia Temporaria por Estudios (Art. 23 inc. m Ley 25.871) via RaDEX + DNI',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'Check DNM RaDEX Current Fee Schedule (differentiated Mercosur vs Non-Mercosur ARS tariff + DNI fee)',
    visaFeeCurrency: 'ARS',
    healthInsuranceRequirement:
      'Valid travel/private health insurance strongly recommended for entry; Temporary Residents with DNI can register for university/social health coverage or private Obras Sociales.',
    biometricsAndMedical:
      'Digital document upload on DNM RaDEX followed by in-person DNM biometric photo and fingerprint appointment for Argentine DNI issuance.',
    policeClearanceRule:
      'Apostilled criminal background check from country of citizenship and countries lived in for 1+ year in the past 3 years + Argentine Certificado de Antecedentes Penales.',
    stepByStepChecklist: [
      'Secure electronic enrollment certificate (Constancia de Inscripción Electrónica) from a CONEAU-accredited Argentine university registered in RENURE.',
      'Apostille birth certificate and home-country criminal record certificate.',
      'Enter Argentina legally and submit Residencia Temporaria (Art. 23m) online through DNM’s RaDEX portal.',
      'Attend biometric verification appointment to receive your Precaria (interim authorization) followed by your Argentine DNI card.',
    ],
    officialVisaUrl: 'https://www.argentina.gob.ar/interior/migraciones',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-cl',
    countryId: 'CL',
    visaSubclassOrName: 'Permiso de Residencia Temporal — Subcategoría Estudiante (Ley 21.325) + Chilean Cédula',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'Reciprocity-based Statutory Tariff via Servicio Nacional de Migraciones (check serviciomigraciones.cl calculator)',
    visaFeeCurrency: 'CLP',
    healthInsuranceRequirement:
      'Private international student health insurance required for arrival; Temporary Residents with RUN/Cédula may join FONASA (public) or ISAPRE (private).',
    biometricsAndMedical:
      'Online application from abroad (no consular sticker needed); post-arrival registration with PDI and Registro Civil biometrics for Cédula de Identidad.',
    policeClearanceRule:
      'Apostilled national criminal background certificate (Antecedentes Penales) from country of origin/residence mandatory for online SERMIG submission.',
    stepByStepChecklist: [
      'Receive official enrollment/acceptance certificate from a recognized Chilean higher education institution.',
      'Apostille criminal record certificate and financial support documentation.',
      'Apply online BEFORE traveling to Chile at tramites.serviciomigraciones.cl (Residencia Temporal – Estudiante).',
      'Upon approval and entry into Chile, register Estampado Electrónico, file with PDI, and book Registro Civil for your Chilean Cédula de Identidad.',
    ],
    officialVisaUrl: 'https://serviciomigraciones.cl/residencia-temporal/estudiante/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-co',
    countryId: 'CO',
    visaSubclassOrName: 'Visa de Visitante (V) Estudiante (Resolución 5477/2022) + Cédula de Extranjería',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '~$54 USD Visa Study Fee + ~$18–$92 USD Issuance Tariff (plus Cédula de Extranjería COP fee)',
    visaFeeCurrency: 'COP',
    healthInsuranceRequirement:
      'Mandatory comprehensive health policy covering hospitalization, emergencies, and repatriation across Colombia for the entire study period.',
    biometricsAndMedical:
      'Online Cancillería SITAC filing; upon visa approval (> 3 months validity), mandatory in-person biometrics at Migración Colombia within 15 days for Cédula de Extranjería.',
    policeClearanceRule:
      'Apostilled bank/academic documents; criminal record check not universally required for standard V-Estudiante unless requested by Cancillería.',
    stepByStepChecklist: [
      'Secure formal admission certificate from a MEN/SNIES-accredited Colombian university.',
      'Assemble 6-month bank statements showing financial solvency + comprehensive Colombian health insurance policy.',
      'Submit electronic Visa V (Estudiante) application via Cancillería SITAC portal and pay study/issuance fees.',
      'Upon e-visa issuance/entry, register with Migración Colombia within 15 calendar days to receive your Cédula de Extranjería.',
    ],
    officialVisaUrl: 'https://www.cancilleria.gov.co/tramites_servicios/visa/estudiantes',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
];

export const TIER_2_BATCH_2_PROOF_OF_FUNDS: ProofOfFundsRecord[] = [
  {
    id: 'pof-gr',
    countryId: 'GR',
    schemeName: 'Law 5038/2023 Student Financial Means Standard (€650/month Statutory Minimum)',
    officialMinimumAmount: 7800,
    currency: 'EUR',
    officialMinimumLabel: '€650/month (€7,800 for 12 Months) + Paid Tuition Fees',
    officialMinimumNote:
      'Under Greek Law 5038/2023 and Ministerial Decision 4000/3/10, non-EU students applying for Visa D.4.1 / Student Residence Permit must prove liquid financial means of at least €650/month (€7,800/year) for living expenses.',
    practicalLivingEstimateNote:
      'Athens and Thessaloniki student housing plus utilities typically cost €680–€1,150/month depending on private studio vs shared apartment.',
    acceptedDocuments: [
      'Official bank account balance certificate in the applicant’s or verified sponsor’s name',
      'Official Greek state, EU (Erasmus+), or university scholarship award certificate',
      'University receipt confirming payment of applicable international tuition',
    ],
    holdingPeriodRule:
      'Bank statements must be recently issued (within 30 days) and authenticated/translated for consular and migration review.',
    sponsorRules:
      'Parents/legal guardians may act as sponsors via signed notarized/apostilled financial support affidavit accompanied by bank statements.',
    officialSourceUrl: 'https://migration.gov.gr/en/gas/diadikasies/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-in',
    countryId: 'IN',
    schemeName: 'Indian Mission Student Financial Sufficiency Proof',
    officialMinimumAmount: null,
    currency: 'INR',
    officialMinimumLabel: 'University Tuition + Sufficient Living Support (Verified Case-by-Case by Indian Mission)',
    officialMinimumNote:
      'India does not publish a single nationwide statutory bank-balance figure; Indian diplomatic missions require documentary evidence covering full tuition plus local living costs (or ICCR / Study in India scholarship award).',
    practicalLivingEstimateNote:
      'Campus hostel life at IIT Bombay or IISc Bengaluru is highly subsidized (practical living budgets typically INR 18,000–38,000/month including mess meals, higher for off-campus Mumbai rentals).',
    acceptedDocuments: [
      'Recent bank account statements of applicant or parent/guardian',
      'ICCR, Study in India (SII), or host institute fellowship/assistantship sanction letter',
      'Official bank education loan sanction letter',
    ],
    holdingPeriodRule:
      'Submit 3–6 months of recent stamped bank statements matching embassy/IVAC jurisdiction checklist.',
    sponsorRules:
      'Parents or legal guardians accepted with signed financial sponsorship undertaking and passport/ID copy.',
    officialSourceUrl: 'https://boi.gov.in/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-th',
    countryId: 'TH',
    schemeName: 'Non-Immigrant ED Consular Financial Requirement (Check Local Thai Mission)',
    officialMinimumAmount: null,
    currency: 'THB',
    officialMinimumLabel: 'THB 20,000–200,000+ Consular Threshold (Varies by Issuing Thai Embassy & Degree Level)',
    officialMinimumNote:
      'Statutory entry cash/bank balance rules vary by Thai Embassy/Consulate (some missions require THB 20,000 equivalent for entry plus 3–6 months bank statements covering tuition and Bangkok living expenses).',
    practicalLivingEstimateNote:
      'Practical student living expenses in Bangkok typically average THB 20,000–38,000/month.',
    acceptedDocuments: [
      'Recent 3–6 months personal or sponsor bank statement showing liquid balance',
      'Official Thai university scholarship or Royal Thai Government award letter',
      'Tuition fee payment receipt issued by Chulalongkorn, Mahidol, or admitting university',
    ],
    holdingPeriodRule:
      'Consulates generally inspect 3–6 consecutive months of bank statement history issued within 30 days.',
    sponsorRules:
      'Parents/guardians may sponsor using a signed sponsorship letter, relationship document, and sponsor bank statements.',
    officialSourceUrl: 'https://www.thaievisa.go.th/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-id',
    countryId: 'ID',
    schemeName: 'Direktorat Jenderal Imigrasi E30 Financial Solvency Proof ($2,000+ USD Baseline)',
    officialMinimumAmount: null,
    currency: 'IDR',
    officialMinimumLabel: 'Min. USD $2,000 Equivalent Bank Balance (Imigrasi) + Full Tuition / Scholarship Guarantee',
    officialMinimumNote:
      'Indonesian e-Visa rules (E30 Student) require proof of living expenses of at least USD $2,000 equivalent in liquid bank statements alongside institutional Study Permit (Izin Belajar) sponsorship or scholarship guarantee.',
    practicalLivingEstimateNote:
      'Practical monthly living expenses in Depok/Jakarta or Bandung typically range from IDR 6,000,000 to IDR 12,000,000/month.',
    acceptedDocuments: [
      'Recent 3-month bank statement in USD or convertible currency showing at least $2,000 equivalent balance',
      'Official Indonesian Government (KNB / Beasiswa) or host university scholarship letter',
      'Signed financial guarantee statement from parent/sponsor',
    ],
    holdingPeriodRule:
      '3 consecutive months of bank statements required at evisa.imigrasi.go.id upload stage.',
    sponsorRules:
      'Parent/guardian or institutional sponsor (via KNB/university scholarship) accepted with signed declaration.',
    officialSourceUrl: 'https://evisa.imigrasi.go.id/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-vn',
    countryId: 'VN',
    schemeName: 'University Financial Guarantee & Scholarship Proof (MOET / VNU)',
    officialMinimumAmount: null,
    currency: 'VND',
    officialMinimumLabel: 'Self-Funded Financial Declaration or MOET / University Scholarship Decision',
    officialMinimumNote:
      'Vietnam’s DH visa relies primarily on the host university’s Immigration Pre-Approval sponsorship; universities verify tuition deposit and proof of living support before issuing Công văn nhập cảnh.',
    practicalLivingEstimateNote:
      'Practical monthly student living budgets in Hanoi typically range from VND 10,000,000 to VND 19,000,000/month.',
    acceptedDocuments: [
      'Bank balance confirmation covering first-year tuition and basic living costs',
      'Official MOET bilateral scholarship or VNU/HUST fellowship letter',
      'Tuition fee wire receipt for first semester/year',
    ],
    holdingPeriodRule:
      'Verify exact bank certificate recency with your admitting Vietnamese university international office.',
    sponsorRules:
      'Parental sponsorship or government scholarship guarantee accepted at university admissions screening.',
    officialSourceUrl: 'https://xuatnhapcanh.gov.vn/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-ph',
    countryId: 'PH',
    schemeName: '9(f) Student Visa Proof of Financial Capability (DFA / Bureau of Immigration)',
    officialMinimumAmount: null,
    currency: 'PHP',
    officialMinimumLabel: 'Apostilled Affidavit of Support + Liquid Bank Proof Covering Tuition & Stay',
    officialMinimumNote:
      'Philippine Foreign Service Posts and the Bureau of Immigration evaluate financial capability case-by-case via notarized/apostilled Affidavit of Support and bank statements covering tuition and living costs.',
    practicalLivingEstimateNote:
      'Practical living costs in Quezon City / Metro Manila typically range from PHP 26,000 to PHP 52,000/month.',
    acceptedDocuments: [
      'Original stamped bank statement / bank certification of applicant or sponsor',
      'Apostilled Affidavit of Support and Guarantee (for parent/relative sponsors)',
      'Official scholarship or institutional grant confirmation letter',
    ],
    holdingPeriodRule:
      'Bank certification typically issued within 30 days prior to 9(f) consular/BI filing and apostilled where executed abroad.',
    sponsorRules:
      'Parents or close relatives may act as sponsors via an apostilled Affidavit of Support with employment/income evidence.',
    officialSourceUrl: 'https://immigration.gov.ph/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-eg',
    countryId: 'EG',
    schemeName: 'Egyptian University / Wafideen Tuition Payment & Financial Proof',
    officialMinimumAmount: null,
    currency: 'EGP',
    officialMinimumLabel: 'Wafideen Registration + Tuition Receipt & Living Funds Proof (Private/Public Rates Vary)',
    officialMinimumNote:
      'Public universities verify Wafideen registration and tuition fee payment via Study in Egypt; private universities (such as AUC) and consular missions verify bank statements covering annual tuition and Cairo living costs.',
    practicalLivingEstimateNote:
      'Practical monthly living outlays in Greater Cairo / New Cairo typically range from EGP 18,000 to EGP 42,000/month depending on accommodation tier.',
    acceptedDocuments: [
      'Official Study in Egypt tuition payment voucher / university enrollment receipt',
      'Personal or parent bank statement (3–6 months) where requested by embassy or AUC',
      'Government or institutional scholarship award letter',
    ],
    holdingPeriodRule:
      'Confirm consular statement recency (typically within 30 days) when applying for a pre-entry visa.',
    sponsorRules:
      'Parents/guardians or national scholarship ministries accepted with official guarantee letters.',
    officialSourceUrl: 'https://admission.study-in-egypt.gov.eg/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-ma',
    countryId: 'MA',
    schemeName: 'DGSN Carte de Séjour & Consular Means of Subsistence (Attestation de Prise en Charge)',
    officialMinimumAmount: null,
    currency: 'MAD',
    officialMinimumLabel: 'Consular / DGSN Bank Solvency Proof or Official AMCI Scholarship Certificate',
    officialMinimumNote:
      'Both Moroccan consular visa posts and local DGSN Police Prefectures require proof of regular monthly financial means (bank balance, parental transfer commitment, or AMCI government grant).',
    practicalLivingEstimateNote:
      'Practical student living expenses in Rabat typically range from MAD 4,500 to MAD 8,500/month.',
    acceptedDocuments: [
      'Official AMCI / institutional scholarship attestation (Attestation de Bourse)',
      'Notarized/legalized Prise en Charge (parental financial commitment) + bank statements',
      'Moroccan bank account statement showing available living balance for Carte de Séjour renewal',
    ],
    holdingPeriodRule:
      '3 months of recent bank statements standard for consular visa and DGSN renewal.',
    sponsorRules:
      'Parents or bilateral scholarship agencies (AMCI) accepted with legalized commitment.',
    officialSourceUrl: 'https://www.consulat.ma/en',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-ke',
    countryId: 'KE',
    schemeName: 'eFNS Student Pass Form 30 Financial Commitment & Sponsorship',
    officialMinimumAmount: null,
    currency: 'KES',
    officialMinimumLabel: 'University Tuition Receipt + Sponsor Financial Commitment Letter & Bank Statements',
    officialMinimumNote:
      'Kenya Directorate of Immigration Services requires a signed financial commitment from a verified sponsor (or scholarship body) together with bank statements showing capacity to fund tuition and Nairobi living costs.',
    practicalLivingEstimateNote:
      'Practical student living expenses in Nairobi typically average KES 45,000–95,000/month.',
    acceptedDocuments: [
      'Signed commitment letter from parent/guardian/sponsor + copy of sponsor passport/ID',
      'Official 3–6 month bank statement of sponsor or applicant',
      'Scholarship award letter or fee clearance receipt from Kenyan university',
    ],
    holdingPeriodRule:
      'Recent 3-month certified bank statement uploaded to the eFNS portal.',
    sponsorRules:
      'Parents, Kenyan or foreign sponsors, or recognized scholarship organizations accepted with signed undertaking.',
    officialSourceUrl: 'https://fns.immigration.go.ke/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-gh',
    countryId: 'GH',
    schemeName: 'Ghana Immigration Service Student Permit Financial Support Proof',
    officialMinimumAmount: null,
    currency: 'GHS',
    officialMinimumLabel: 'University Fee Payment Evidence + Sponsor Bank Statement / Financial Guarantee',
    officialMinimumNote:
      'GIS requires evidence of fee payment or institutional clearance alongside a sponsor financial guarantee and bank statement demonstrating ability to sustain study in Accra or Kumasi.',
    practicalLivingEstimateNote:
      'Practical monthly living expenses in Accra/Kumasi vary widely by hostel vs off-campus rentals (typically GHS 4,500–9,500/month equivalent).',
    acceptedDocuments: [
      'Official university tuition payment receipt and admission letter',
      'Sponsor financial support letter + certified recent bank statement',
      'Government or institutional scholarship award letter',
    ],
    holdingPeriodRule:
      'Submit certified 3-month bank statement issued prior to GIS Student Permit filing.',
    sponsorRules:
      'Parents, legal guardians, or bilateral sponsors accepted with ID verification.',
    officialSourceUrl: 'https://home.gis.gov.gh/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-br',
    countryId: 'BR',
    schemeName: 'VITEM IV Consular Financial Maintenance Proof (Check Issuing Brazilian Consulate)',
    officialMinimumAmount: null,
    currency: 'BRL',
    officialMinimumLabel: 'Consular Proof of Subsistence (Tuition-Free Public Universities; Local Living Support Required)',
    officialMinimumNote:
      'Brazilian Consulates verify financial ability to reside in Brazil without burdening public assistance (exact monthly USD/BRL reference depends on the issuing Brazilian Embassy or CAPES/CNPq scholarship rate).',
    practicalLivingEstimateNote:
      'Practical monthly living costs in São Paulo typically range from BRL 2,800 to BRL 5,600/month (public university tuition is zero).',
    acceptedDocuments: [
      'Personal or parental bank statements (last 3 months) + signed notarized Affidavit of Support',
      'CAPES / CNPq / PEC-G / FAPESP scholarship award letter',
      'Proof of steady sponsor income/tax return per consular checklist',
    ],
    holdingPeriodRule:
      'Last 3 consecutive months of statements checked at e-Consular VITEM IV screening.',
    sponsorRules:
      'Parents/legal guardians may sponsor with notarized declaration and income/bank proof.',
    officialSourceUrl: 'https://www.gov.br/mre/en',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-mx',
    countryId: 'MX',
    schemeName: 'SRE Consular Economic Solvency for Students (UMA / Minimum Wage Statutory Multiplier)',
    officialMinimumAmount: null,
    currency: 'MXN',
    officialMinimumLabel: 'Statutory SRE Consular Bank Balance (~1,000× UMA) or Monthly Income (~100× UMA)',
    officialMinimumNote:
      'Under Mexico’s SRE guidelines, Student Temporary Resident Visa applicants demonstrate either average bank savings over 3 months (~1,000× daily UMA) OR steady monthly income/scholarship over 3 months (~100× daily UMA) — confirm current MXN/USD threshold on your specific Mexican Consulate’s site.',
    practicalLivingEstimateNote:
      'Practical student living budgets in Mexico City or Monterrey typically range from MXN 14,000 to MXN 27,000/month.',
    acceptedDocuments: [
      'Original stamped bank/investment statements for the last 3 months in applicant’s or parents’ name (if under age 25)',
      'CONAHCYT / SRE / university scholarship award letter specifying monthly stipend',
      'Employment/pension pay slips for the past 3 months (if qualifying via income)',
    ],
    holdingPeriodRule:
      'Strict 3-month historical average balance / income check at consular interview.',
    sponsorRules:
      'UnderSRE rules, parental sponsorship is generally accepted strictly for applicants under age 25 (with birth certificate); applicants 25+ normally must prove solvency in their own name or via scholarship.',
    officialSourceUrl: 'https://www.gob.mx/inm',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-ar',
    countryId: 'AR',
    schemeName: 'DNM / Consular Economic Solvency Requirement (Art. 23 inc. m Ley 25.871)',
    officialMinimumAmount: null,
    currency: 'ARS',
    officialMinimumLabel: 'Consular / DNM Financial Means Proof (Undergraduate Tuition Free at National Public Universities)',
    officialMinimumNote:
      'DNM RaDEX filings emphasize RENURE electronic enrollment, apostilled criminal records, and lawful entry; non-Mercosur pre-entry visa applications at Argentine Consulates additionally require proof of sufficient living funds for Buenos Aires or Córdoba.',
    practicalLivingEstimateNote:
      'Verify inflation-adjusted ARS/USD living equivalents closely; practical Buenos Aires student budgets typically align with ~$650–$1,150 USD equivalent/month.',
    acceptedDocuments: [
      'Personal or sponsor bank statements / international card credit lines (consular stage)',
      'Official scholarship or fellowship grant letter',
      'RENURE Constancia de Inscripción Electrónica from CONEAU-recognized university',
    ],
    holdingPeriodRule:
      'Check exact bank recency with the competent Argentine Consulate if visa-required; onshore RaDEX centers on RENURE registration.',
    sponsorRules:
      'Parental financial affidavits (apostilled & translated into Spanish) accepted by Argentine Consulates.',
    officialSourceUrl: 'https://www.argentina.gob.ar/interior/migraciones',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-cl',
    countryId: 'CL',
    schemeName: 'SERMIG Sustento Económico Requirement (Subcategoría Estudiante, Ley 21.325)',
    officialMinimumAmount: null,
    currency: 'CLP',
    officialMinimumLabel: 'Apostilled Bank Statements, Income, or Scholarship Proving Sustento Económico (SERMIG)',
    officialMinimumNote:
      'Chile’s Servicio Nacional de Migraciones requires foreign students filing online under Ley 21.325 to attach notarized/apostilled proof of sufficient economic means ("Sustento Económico") covering housing, food, and healthcare for Santiago or regional living.',
    practicalLivingEstimateNote:
      'Practical monthly student living expenses in Santiago typically range from CLP 620,000 to CLP 1,100,000/month.',
    acceptedDocuments: [
      'Official ANID, university, or foreign government scholarship certificate',
      'Notarized & apostilled financial maintenance declaration from parent/sponsor with 3–6 months bank statements',
      'Personal liquid bank savings statements translated into Spanish',
    ],
    holdingPeriodRule:
      'Recent 3–6 month statements uploaded digitally during Trámites Digitales submission.',
    sponsorRules:
      'Parents or legal sponsors accepted with apostilled declaration of economic support (Declaración Jurada de Expensas) translated into Spanish.',
    officialSourceUrl: 'https://serviciomigraciones.cl/residencia-temporal/estudiante/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-co',
    countryId: 'CO',
    schemeName: 'Cancillería Visa V (Estudiante) 6-Month Bank Solvency Standard (Resolución 5477/2022)',
    officialMinimumAmount: null,
    currency: 'COP',
    officialMinimumLabel: '6 Months Bank Statements Showing Monthly Means (≥ 10× SMLMV Benchmark Reference)',
    officialMinimumNote:
      'Under Colombia Resolution 5477/2022, Visa V (Estudiante) applicants submit the last 6 months of bank statements of the student or sponsor (referencing Colombia’s statutory SMLMV solvency benchmark) alongside comprehensive health insurance.',
    practicalLivingEstimateNote:
      'Practical monthly student living costs in Bogotá typically range from COP 2,600,000 to COP 4,800,000/month.',
    acceptedDocuments: [
      'Last 6 months of bank statements in the student’s or responsible sponsor’s name',
      'Signed letter of financial responsibility (Carta de Responsabilidad Económica) + relationship proof',
      'ICETEX or host university scholarship certificate',
    ],
    holdingPeriodRule:
      'Strict 6 full consecutive months of bank statements required on Cancillería SITAC upload.',
    sponsorRules:
      'Parents or close relatives accepted with signed financial responsibility letter and ID/kinship document.',
    officialSourceUrl: 'https://www.cancilleria.gov.co/tramites_servicios/visa/estudiantes',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
];
