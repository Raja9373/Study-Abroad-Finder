import { COUNTRIES_BY_SLUG } from '@/src/data/countries/registry';
import type {
  CountryRecord,
  ProofOfFundsRecord,
  Tier1VisaProfileRecord,
  VisaRuleRecord,
} from '@/src/types/education';
import { PROOF_OF_FUNDS_BY_COUNTRY_ID } from './proofOfFunds';
import { TIER_2_BATCH_1_VISA_PROFILES } from './tier2VisaAndPof';
import { TIER_2_BATCH_2_VISA_PROFILES } from './tier2Batch2VisaAndPof';

export const TIER_1_VISA_PROFILES: Tier1VisaProfileRecord[] = [
  {
    id: 'visa-t1-us',
    countryId: 'US',
    visaSubclassOrName: 'F-1 Student Visa (Academic) / J-1 Exchange Visitor',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '$185 MRV Visa Fee + $350 SEVIS I-901 Fee',
    visaFeeCurrency: 'USD',
    healthInsuranceRequirement:
      'No federal statutory F-1 plan, but U.S. universities mandate accredited institutional or compliant private health insurance; J-1 requires minimum federal medical & repatriation coverage.',
    biometricsAndMedical:
      'In-person consular interview and ten-fingerprint biometric capture at a U.S. Embassy/Consulate; medical exams only if flagged by post/institutional immunization rules.',
    policeClearanceRule:
      'Not routinely required unless prior criminal history or consular administrative review applies.',
    stepByStepChecklist: [
      'Receive admission from a SEVP-certified U.S. institution and obtain signed Form I-20 (or DS-2019 for J-1).',
      'Pay the SEVIS I-901 fee online and save the payment receipt.',
      'Complete Form DS-160 online with passport and I-20 SEVIS ID.',
      'Pay the $185 MRV nonimmigrant visa fee and schedule biometrics/interview in your country of residence.',
      'Attend consular interview with passport, DS-160 confirmation, I-20, academic transcripts, and liquid financial evidence.',
    ],
    officialVisaUrl: 'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-gb',
    countryId: 'GB',
    visaSubclassOrName: 'UK Student Route (formerly Tier 4 General)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '£490 (applying from outside the UK)',
    visaFeeCurrency: 'GBP',
    healthInsuranceRequirement:
      'Mandatory Immigration Health Surcharge (IHS) of £776 per year of granted stay, providing access to the UK National Health Service (NHS).',
    biometricsAndMedical:
      'Digital UKVI ID Check app or VFS/TLScontact biometric appointment; Tuberculosis (TB) test certificate mandatory for residents of listed countries staying over 6 months.',
    policeClearanceRule:
      'Criminal record disclosure on application; ATAS clearance certificate required for certain sensitive STEM/research postgraduate courses.',
    stepByStepChecklist: [
      'Receive an unconditional offer and Confirmation of Acceptance for Studies (CAS) reference number from a licensed UKVI sponsor.',
      'Check if ATAS certificate or approved TB clinic screening is required for your residence country and subject.',
      'Confirm financial maintenance funds held for at least 28 consecutive days (unless exempt under differential evidence rules).',
      'Submit online Student visa application, pay £490 fee plus £776/year IHS.',
      'Complete biometric enrollment / UK Immigration ID Check and receive eVisa decision.',
    ],
    officialVisaUrl: 'https://www.gov.uk/student-visa',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-ca',
    countryId: 'CA',
    visaSubclassOrName: 'Canadian Study Permit (+ eTA or TRV)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'CA$150 Study Permit + CA$85 Biometrics',
    visaFeeCurrency: 'CAD',
    healthInsuranceRequirement:
      'Provincial public healthcare eligibility varies by province; mandatory institutional health coverage (e.g., UHIP in Ontario) applies on arrival.',
    biometricsAndMedical:
      'Biometrics mandatory (valid 10 years); upfront or requested IME medical exam required for residents of designated countries or healthcare placements.',
    policeClearanceRule:
      'Police clearance certificates may be requested by the visa office depending on citizenship and residence history.',
    stepByStepChecklist: [
      'Obtain a Letter of Acceptance (LOA) from a Designated Learning Institution (DLI).',
      'Obtain a Provincial or Territorial Attestation Letter (PAL/TAL) where required (degree-level exemptions apply to Master’s and PhD students per IRCC rules).',
      'Assemble proof of financial support (tuition + IRCC living cost threshold) and ties to home country.',
      'Apply online via IRCC portal and pay CA$150 + CA$85 biometrics fee.',
      'Complete VAC biometrics and medical exam (if applicable), then submit passport for Port of Entry letter and TRV/eTA.',
    ],
    officialVisaUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-au',
    countryId: 'AU',
    visaSubclassOrName: 'Student Visa (Subclass 500)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'AU$1,600 Base Application Charge (check Home Affairs updates)',
    visaFeeCurrency: 'AUD',
    healthInsuranceRequirement:
      'Mandatory Overseas Student Health Cover (OSHC) purchased for the entire duration of the student visa prior to lodgement.',
    biometricsAndMedical:
      'Panel physician health examination (HAP ID) and biometric collection depending on country of passport/residence risk matrix.',
    policeClearanceRule:
      'Character declaration under s501; Australian Federal Police or overseas police certificates may be requested during assessment.',
    stepByStepChecklist: [
      'Accept university offer and receive electronic Confirmation of Enrolment (CoE) codes.',
      'Purchase compliant OSHC policy covering the full proposed visa window.',
      'Prepare Genuine Student (GS) responses and financial capacity documentation.',
      'Lodge Subclass 500 application via ImmiAccount and pay visa charge.',
      'Complete panel health check and biometrics via VFS/panel clinic if requested.',
    ],
    officialVisaUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-de',
    countryId: 'DE',
    visaSubclassOrName: 'National Visa (Type D) for Study Purposes (§ 16b AufenthG)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '€75 National Visa Fee (APS verification fee separate where applicable)',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Statutory German public health insurance (GKV, ~€125–€140/month under age 30) or recognized incoming travel + German student policy for enrolment.',
    biometricsAndMedical:
      'In-person embassy/VFS/TLS biometric fingerprint capture; APS academic certificate mandatory prior to visa booking for India, China, and Vietnam.',
    policeClearanceRule:
      'Not generally required at embassy stage unless requested for specific security clearances.',
    stepByStepChecklist: [
      'Obtain university admission letter (Zulassungsbescheid) or uni-assist confirmation; complete APS verification if from India, China, or Vietnam.',
      'Open a German Blocked Account (Sperrkonto) with €11,904 (or secure official scholarship/Verpflichtungserklärung).',
      'Arrange compliant German incoming health insurance.',
      'Book National Visa Type D appointment at the German Mission / Consular Service Portal in your country of residence.',
      'Attend biometrics appointment; register address (Anmeldung) and apply for eAT Residence Permit after arrival in Germany.',
    ],
    officialVisaUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/studying',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-fr',
    countryId: 'FR',
    visaSubclassOrName: 'VLS-TS Étudiant (Long-Stay Student Visa Valid as Residence Permit)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '€50 (via Campus France Études en France countries) or €99 standard',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Free registration with French national social security (Assurance Maladie / etudiant-etranger.ameli.fr) upon arrival; travel insurance for initial entry.',
    biometricsAndMedical:
      'Visa center biometrics (VFS/TLS/Capago); OFII medical check scheduled online after validation in France.',
    policeClearanceRule:
      'No general police certificate required for initial student visa unless requested by consulate.',
    stepByStepChecklist: [
      'Complete Études en France (EEF / Campus France) academic interview first if residing in an EEF-covered country.',
      'Pay CVEC (Contribution de Vie Étudiante et de Campus) before university enrolment.',
      'Complete France-Visas application with admission letter and €615/month proof of funds.',
      'Submit biometrics at embassy or authorized visa center.',
      'Validate VLS-TS online via ANEF portal within 3 months of arriving in France.',
    ],
    officialVisaUrl: 'https://france-visas.gouv.fr/en/web/france-visas/student',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-ie',
    countryId: 'IE',
    visaSubclassOrName: 'Long-Stay D Study Visa (Non-EEA) & IRP Stamp 2',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '€60 Single-Entry / €100 Multi-Entry (+ €300 IRP registration fee in Ireland)',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Private medical insurance mandatory (min coverage specified by ISD / college group scheme) at visa stage and IRP registration.',
    biometricsAndMedical:
      'Biometrics required in designated visa jurisdictions; no routine medical exam unless flagged.',
    policeClearanceRule:
      'Police clearance certificate required in several jurisdictions if requested by embassy/AVATS instructions.',
    stepByStepChecklist: [
      'Receive acceptance letter for an eligible ILEP-listed full-time programme and pay tuition deposit per ISD threshold.',
      'Assemble €10,000+ liquid proof of funds plus 6-month bank statement history.',
      'Purchase qualifying private medical insurance.',
      'Apply online through Irish AVATS portal and submit supporting dossier at VFS/embassy.',
      'Enter Ireland and register for Immigration Residence Permit (IRP Stamp 2) within 90 days.',
    ],
    officialVisaUrl: 'https://www.irishimmigration.ie/coming-to-study-in-ireland/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-nz',
    countryId: 'NZ',
    visaSubclassOrName: 'Fee Paying Student Visa',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'NZ$750 + NZ$100 IVL (verify current INZ fee calculator)',
    visaFeeCurrency: 'NZD',
    healthInsuranceRequirement:
      'Mandatory approved medical and travel insurance complying with New Zealand Education (Pastoral Care) Code for the full course.',
    biometricsAndMedical:
      'Panel physician General Medical & Chest X-ray certificate required for stays over 12 months (or 6 months from TB-high-incidence countries).',
    policeClearanceRule:
      'Police certificate(s) mandatory for applicants aged 17+ staying 24 months or longer from citizenship and 5-year residence countries.',
    stepByStepChecklist: [
      'Obtain an Offer of Place from an NZQA-approved New Zealand institution.',
      'Complete panel medical / chest X-ray and obtain police certificates if stay ≥ 24 months.',
      'Prepare NZ$20,000/year living evidence (or NZ$1,667/month) and tuition payment/evidence.',
      'Apply online via Immigration New Zealand (RealMe).',
      'Pay tuition invoice once visa is Approved in Principle (AIP) to receive eVisa.',
    ],
    officialVisaUrl: 'https://www.immigration.govt.nz/new-zealand-visas/visas/visa/fee-paying-student-visa',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-nl',
    countryId: 'NL',
    visaSubclassOrName: 'MVV + Residence Permit (TEV Study Procedure via University Sponsor)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '€228 IND Study Residence Permit Fee (collected by host university)',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Mandatory comprehensive health insurance; students working part-time must switch to Dutch basic public insurance (Basisverzekering).',
    biometricsAndMedical:
      'Embassy MVV passport collection & biometrics; TB test at GGD in the Netherlands required for non-exempt nationalities within 3 months of arrival.',
    policeClearanceRule:
      'Antecedents certificate signed as part of IND university-sponsored application.',
    stepByStepChecklist: [
      'Receive unconditional admission from a recognized Dutch IND sponsor university.',
      'Transfer tuition + IND living subsistence deposit to your host university (or provide approved scholarship letter).',
      'University submits the combined TEV (MVV + Residence Permit) application to IND on your behalf.',
      'Collect MVV entry sticker at Dutch Embassy/Consulate in country of residence (if nationality requires MVV).',
      'Register at local municipality (BRP/BSN), take TB test if required, and collect IND residence card.',
    ],
    officialVisaUrl: 'https://ind.nl/en/residence-permits/study/student-residence-permit-for-university-or-higher-professional-education',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-it',
    countryId: 'IT',
    visaSubclassOrName: 'National Study Visa (Type D) + Permesso di Soggiorno per Studio',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '€50 Study Visa Fee (+ ~€110–€130 post-arrival Permesso di Soggiorno costs)',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Valid private travel/health insurance for initial visa; post-arrival registration with Italian SSN (€700/year student rate check) or private INA/Generali policy.',
    biometricsAndMedical:
      'Consular biometrics via VFS/TLS/Embassy; Questura fingerprinting in Italy for Permesso di Soggiorno.',
    policeClearanceRule:
      'Not routinely required unless specifically requested by the Italian diplomatic post.',
    stepByStepChecklist: [
      'Complete pre-enrolment application on the official Italian Ministry Universitaly portal.',
      'Obtain Declaration of Value (DoV) or CIMEA Statement of Comparability for prior foreign degree/diploma.',
      'Secure accommodation confirmation and proof of financial means (€467.65/month minimum reference).',
      'Book Type D Study Visa appointment at the Italian Embassy/VFS in your country of residence.',
      'Within 8 working days of arrival in Italy, submit Permesso di Soggiorno kit at Poste Italiane.',
    ],
    officialVisaUrl: 'https://vistoperitalia.esteri.it/home/en',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-es',
    countryId: 'ES',
    visaSubclassOrName: 'Estancia por Estudios (Long-Term Study Visa Type D + TIE)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '€80 General Schengen/National Study Visa Fee (reciprocity varies for US/CA)',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Full private medical insurance (Sin copagos / zero deductibles, zero waiting periods, full hospitalization & repatriation) from an insurer authorized in Spain.',
    biometricsAndMedical:
      'Medical certificate confirming absence of WHO IHR 2005 quarantine diseases (for stays > 6 months); biometric TIE card capture in Spain.',
    policeClearanceRule:
      'Apostilled/legalized criminal record certificate (from all residence countries in past 5 years) mandatory for stays over 180 days.',
    stepByStepChecklist: [
      'Obtain admission to an official full-time Spanish institution (RUCT-listed for work authorization).',
      'Obtain apostilled criminal record certificate (last 5 years) and medical certificate (for stays > 6 months), translated into Spanish by sworn translator.',
      'Purchase zero-copay Spanish health insurance and prepare 100% IPREM financial proof.',
      'Submit visa application in person at Spanish Consulate/BLS in country of residence.',
      'Apply for TIE (Tarjeta de Identidad de Extranjero) at Spanish police station within 30 days of entry.',
    ],
    officialVisaUrl: 'https://www.exteriores.gob.es/en/ServiciosAlCiudadano/InformacionParaExtranjeros/Paginas/Estudios.aspx',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-jp',
    countryId: 'JP',
    visaSubclassOrName: 'Student Visa (Ryugaku) via Certificate of Eligibility (COE)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'JPY 3,000 Single-Entry (exempt for several nationalities; check embassy)',
    visaFeeCurrency: 'JPY',
    healthInsuranceRequirement:
      'Mandatory enrolment in Japanese National Health Insurance (Kokumin Kenko Hoken) at local municipal office after landing.',
    biometricsAndMedical:
      'Port-of-entry fingerprinting/photo; TB pre-entry screening phased in for designated high-burden nationalities per MHLW.',
    policeClearanceRule:
      'Not normally required for standard university student COE filings.',
    stepByStepChecklist: [
      'Receive official university admission and submit COE sponsorship packet to university.',
      'University applies to Immigration Services Agency (ISA) Japan for Certificate of Eligibility (COE).',
      'Receive digital or paper COE from your host university.',
      'Apply for Student Visa at Japanese Embassy/Consulate/VFS in country of residence using COE.',
      'Receive Residence Card (Zairyu Card) on arrival and register municipal address + NHI within 14 days.',
    ],
    officialVisaUrl: 'https://www.mofa.go.jp/j_info/visit/visa/long/visa6.html',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-kr',
    countryId: 'KR',
    visaSubclassOrName: 'D-2 Student Visa (Degree) / D-4-1 Korean Language Visa',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '$60–$90 USD Equivalent (single/multi-entry reciprocity varies)',
    visaFeeCurrency: 'USD',
    healthInsuranceRequirement:
      'Automatic mandatory enrolment in Korean National Health Insurance Service (NHIS) upon Foreigner Registration.',
    biometricsAndMedical:
      'TB medical certificate required from designated countries; ARC fingerprint registration at Korean immigration office post-arrival.',
    policeClearanceRule:
      'Apostilled/consularized degree & financial documents required; criminal record generally not required for degree D-2 unless specified.',
    stepByStepChecklist: [
      'Receive Standard Admission Letter (Certificate of Admission) issued by a Korean IEQAS/accredited university.',
      'Prepare apostilled final academic diplomas/transcripts and liquid USD $20,000+ bank balance (or Seoul/regional threshold).',
      'Apply at Korean Embassy/Consulate/KVAC in your country of residence.',
      'Complete TB check if required by nationality.',
      'Apply for Residence Card (ARC) in South Korea within 90 days of entry.',
    ],
    officialVisaUrl: 'https://www.visa.go.kr/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-ae',
    countryId: 'AE',
    visaSubclassOrName: 'UAE Student Residence Visa (1-Year Renewable or 5/10-Year Golden Visa)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'AED 2,000–3,500+ (university sponsorship + Emirates ID + medical)',
    visaFeeCurrency: 'AED',
    healthInsuranceRequirement:
      'Mandatory comprehensive UAE medical insurance required by Emirate health authorities (DOH Abu Dhabi / DHA Dubai) prior to visa stamping.',
    biometricsAndMedical:
      'In-country UAE medical fitness test (blood test & chest X-ray) and Emirates ID biometrics after entering on Entry Permit.',
    policeClearanceRule:
      'Not routinely required for standard 1-year university-sponsored student visas; good conduct checks only if specified.',
    stepByStepChecklist: [
      'Accept formal offer at a UAE CAA-accredited institution and confirm university visa sponsorship.',
      'Submit passport copy, photo, and deposit to university visa office to issue Entry Permit.',
      'Enter UAE on Student Entry Permit.',
      'Complete UAE medical fitness screening and Emirates ID biometric capture.',
      'Receive digital UAE Residence Visa and Emirates ID.',
    ],
    officialVisaUrl: 'https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-studying-in-the-uae',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-sg',
    countryId: 'SG',
    visaSubclassOrName: 'ICA Student’s Pass (STP) via SOLAR Portal',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'S$45 Processing Fee + S$60/S$90 Issuance Fee',
    visaFeeCurrency: 'SGD',
    healthInsuranceRequirement:
      'Universities mandate institutional hospitalization & surgical insurance plans as part of compulsory student miscellaneous fees.',
    biometricsAndMedical:
      'In-principle approval (IPA) medical examination (HIV + chest X-ray) required for courses ≥ 6 months; ICA biometrics on STP collection.',
    policeClearanceRule:
      'Not routinely required; strict declarations on immigration history inside eForm 16.',
    stepByStepChecklist: [
      'Receive formal admission from an Autonomous University or EduTrust-certified Singapore institution.',
      'Institution registers you in ICA SOLAR system and provides SOLAR application reference.',
      'Submit eForm 16 online and pay S$45 processing fee.',
      'Receive In-Principle Approval (IPA) letter (doubles as single-entry visa if required).',
      'Complete medical checkup and ICA formalisation appointment in Singapore to receive Digital Student’s Pass.',
    ],
    officialVisaUrl: 'https://www.ica.gov.sg/reside/STP',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-my',
    countryId: 'MY',
    visaSubclassOrName: 'Student Pass via EMGS (Visa Approval Letter — VAL)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'MYR 1,000+ EMGS Processing/Insurance Package + Single Entry Visa Fee',
    visaFeeCurrency: 'MYR',
    healthInsuranceRequirement:
      'Mandatory Malaysian medical insurance arranged directly through EMGS or university-approved insurer prior to VAL approval.',
    biometricsAndMedical:
      'Pre-arrival health declaration plus mandatory post-arrival EMGS clinic medical screening within 7 days of landing.',
    policeClearanceRule:
      'Not generally required; some programmes/countries require academic verification.',
    stepByStepChecklist: [
      'Receive formal offer letter from a Malaysian MQA-accredited institution.',
      'Submit passport, transcripts, and health declaration through university to EMGS portal (eVAL).',
      'Receive electronic Visa Approval Letter (eVAL) from Immigration Department of Malaysia.',
      'Apply for Single-Entry Visa (eVisa/SEV) if your nationality requires entry clearance.',
      'Complete post-arrival EMGS medical checkup and submit passport for Student Pass sticker.',
    ],
    officialVisaUrl: 'https://visa.educationmalaysia.gov.my/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-cn',
    countryId: 'CN',
    visaSubclassOrName: 'X1 Visa (>180 Days) + Foreigner Residence Permit for Study',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'Varies by bilateral reciprocity (typically $30–$140 USD equivalent)',
    visaFeeCurrency: 'USD',
    healthInsuranceRequirement:
      'Mandatory comprehensive insurance (typically RMB 800/year group policy compliant with Chinese Ministry of Education rules) required on registration.',
    biometricsAndMedical:
      'Foreigner Physical Examination Form required at visa/residence permit stage; embassy fingerprint biometrics at Visa Center.',
    policeClearanceRule:
      'Non-criminal record certificate increasingly requested by top Chinese universities during admission or scholarship application.',
    stepByStepChecklist: [
      'Obtain university Admission Notice and official JW201 (scholarship) or JW202 (self-funded) Visa Application Form.',
      'Complete Foreigner Physical Examination Record at an approved hospital.',
      'Submit X1 Visa application via Chinese Visa Application Service Center (CVASC) / Embassy in residence country.',
      'Enter China and register temporary residence with local police within 24 hours.',
      'Apply for Residence Permit for Study at local Exit-Entry Administration (PSB) within 30 days of arrival.',
    ],
    officialVisaUrl: 'https://en.nia.gov.cn/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-ru',
    countryId: 'RU',
    visaSubclassOrName: 'Russian Student Visa (Single Entry Extendable via MVD)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: '$80–$160 USD Equivalent (varies by country/processing speed)',
    visaFeeCurrency: 'USD',
    healthInsuranceRequirement:
      'Mandatory Voluntary Medical Insurance (VMI / DMS) policy valid across the Russian Federation from day of arrival.',
    biometricsAndMedical:
      'HIV-negative certificate (valid 3 months) mandatory for visa; mandatory post-arrival fingerprinting, photo, and medical checkup within 90 days.',
    policeClearanceRule:
      'Not routinely required for university student visa, though apostilled/legalized academic certificates are required.',
    stepByStepChecklist: [
      'Receive university admission and Official Visa Invitation issued via Ministry of Internal Affairs (MVD) / MFA.',
      'Obtain HIV-negative test certificate and medical insurance.',
      'Apply for initial 90-day Student Visa at Russian Consulate or Visa Center in country of residence.',
      'Register migration card via university international office within 7 working days of arrival.',
      'Complete mandatory MVD fingerprinting and medical check within 90 days and extend multi-entry student visa.',
    ],
    officialVisaUrl: 'https://russia-edu.minobrnauki.gov.ru/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-se',
    countryId: 'SE',
    visaSubclassOrName: 'Swedish Residence Permit for Higher Education Studies',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'SEK 1,500 Application Fee',
    visaFeeCurrency: 'SEK',
    healthInsuranceRequirement:
      'Students admitted for ≥ 1 year can register for Swedish personal identity number (Personnummer) & public healthcare; <1 year requires comprehensive private insurance.',
    biometricsAndMedical:
      'Digital passport verification + biometric UT-card photo/fingerprints at a Swedish Embassy/Consulate abroad (for visa-required nationals) or in Sweden.',
    policeClearanceRule:
      'No routine police clearance certificate required.',
    stepByStepChecklist: [
      'Receive official Notification of Selection Results from Universityadmissions.se and pay first tuition instalment (if fee-paying).',
      'Assemble proof of financial support (SEK 10,584/month for the permit duration) and comprehensive insurance (if <1 year).',
      'Submit Residence Permit application online to Migrationsverket and pay SEK 1,500.',
      'Verify passport and provide biometrics at designated Swedish Embassy if requested.',
      'Receive Residence Permit Card (UT-kort) before travel.',
    ],
    officialVisaUrl: 'https://www.migrationsverket.se/English/Private-individuals/Studying-in-Sweden.html',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t1-ch',
    countryId: 'CH',
    visaSubclassOrName: 'Cantonal National Visa (Type D) + B Residence Permit for Study',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'CHF 88 / €88 Consular Fee (+ cantonal B-permit issuance fee on arrival)',
    visaFeeCurrency: 'CHF',
    healthInsuranceRequirement:
      'Mandatory Swiss basic health insurance (LAMal/KVG) within 3 months of arrival (or official cantonal exemption if holding equivalent coverage).',
    biometricsAndMedical:
      'Consular personal interview/submission in residence country + biometric residence permit appointment at cantonal immigration office after arrival.',
    policeClearanceRule:
      'Criminal record check rarely required unless requested by cantonal migration authority.',
    stepByStepChecklist: [
      'Receive unconditional admission letter from an accredited Swiss university.',
      'Prepare Swiss financial proof (~CHF 21,000/year in an accepted FINMA-supervised bank or canton-approved statement).',
      'Submit National Visa (Type D) application in person at Swiss Embassy/Consulate in residence country (allow 8–12 weeks for cantonal SEM approval).',
      'Register at local Swiss municipality (Einwohnerkontrolle) within 14 days of arrival.',
      'Provide biometrics at cantonal office and enroll in LAMal health insurance within 3 months.',
    ],
    officialVisaUrl: 'https://www.sem.admin.ch/sem/en/home/themen/aufenthalt/nicht_eu_efta/ausbildung.html',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  ...TIER_2_BATCH_1_VISA_PROFILES,
  ...TIER_2_BATCH_2_VISA_PROFILES,
];

export const TIER_1_VISA_BY_COUNTRY_ID: Record<string, Tier1VisaProfileRecord> = Object.fromEntries(
  TIER_1_VISA_PROFILES.map((p) => [p.countryId, p])
);

export interface ResolvedRouteIntelligence {
  origin: CountryRecord;
  destination: CountryRecord;
  residence: CountryRecord;
  rule: VisaRuleRecord;
  tier1Profile: Tier1VisaProfileRecord | null;
  proofOfFunds: ProofOfFundsRecord | null;
  routeSlug: string;
}

export function resolveRouteIntelligence(
  originSlug: string,
  destinationSlug: string,
  residenceSlug?: string
): ResolvedRouteIntelligence | null {
  const origin = COUNTRIES_BY_SLUG[originSlug.toLowerCase()];
  const destination = COUNTRIES_BY_SLUG[destinationSlug.toLowerCase()];

  if (!origin || !destination || origin.id === destination.id) {
    return null;
  }

  const residence =
    (residenceSlug ? COUNTRIES_BY_SLUG[residenceSlug.toLowerCase()] : undefined) ?? origin;

  const tier1Profile = TIER_1_VISA_BY_COUNTRY_ID[destination.id] ?? null;
  const proofOfFunds = PROOF_OF_FUNDS_BY_COUNTRY_ID[destination.id] ?? null;
  const isVerifiedDestination =
    destination.verificationStatus === 'OFFICIALLY_VERIFIED';
  const isTier2 = destination.tier === 2 && !isVerifiedDestination;

  const sameJurisdiction = origin.id === residence.id;

  const bilateralSpecialNotes: Record<string, string> = {
    'PK-IN':
      'Cross-Border Regional Eligibility Fact (Pakistan → India): Pakistani nationals applying for an Indian Student Visa (S-1) fall under the Indian Ministry of Home Affairs (MHA) Prior Reference Category (PRC). Applications must be submitted at least 60–90 days in advance to the High Commission of India in Islamabad with a confirmed offer from a UGC/AICTE-recognized institution (or SAARC / ICCR track), requires prior MHA security clearance, port-of-entry restrictions (designated airports/Attari Check Post), and mandatory registration with the local FRRO/FRO within 14 days of arrival.',
    'IN-DE':
      'Bilateral Corridor Rule (India → Germany): Indian degree/diploma holders must obtain an Academic Evaluation Centre (APS India — aps-india.de) certificate BEFORE booking a German National Student Visa (§16b AufenthG) appointment at VFS Global / German Missions in India, alongside a €11,904/year (€992/month) German Blocked Account (Sperrkonto).',
    'QA-DE':
      'Bilateral Corridor Rule (Qatar → Germany): Applications are filed via the German Embassy Doha / VFS Global Doha for a §16b AufenthG National Student Visa with a €11,904/year (€992/month) Sperrkonto Blocked Account or official Qatari Ministry of Education / Amiri Scholarship guarantee letter.',
    'QA-NZ':
      'Bilateral Corridor Rule (Qatar → New Zealand): Applications are submitted online via Immigration New Zealand (INZ RealMe) for a Fee Paying Student Visa, requiring an Offer of Place from an NZQA-registered provider, NZ$20,000/year living maintenance proof, and approved student medical/travel insurance.',
    'QA-IE':
      'Bilateral Corridor Rule (Qatar → Ireland): Non-EEA residents/nationals in Qatar apply online via AVATS and submit biometrics at VFS Global Doha for an Irish Long Stay D Study Visa, demonstrating €10,000/year living funds, at least €6,000 tuition payment, and private medical insurance prior to IRP card registration.',
    'BD-AE':
      'Bilateral Corridor Rule (Bangladesh → UAE): Admitted students receive a 1-year renewable UAE Student Residence Visa sponsored directly by their CAA/KHDA-accredited UAE university via ICP or GDRFA Dubai, subject to Emirates ID biometrics and UAE medical fitness screening upon arrival.',
    'PH-JP':
      'Bilateral Corridor Rule (Philippines → Japan): The admitting Japanese university applies to the Immigration Services Agency (ISA) of Japan for a Certificate of Eligibility (CoE); once issued, Filipino students submit the CoE via accredited agencies to the Embassy of Japan in Manila for Student Visa issuance.',
    'PH-SG':
      'Bilateral Corridor Rule (Philippines → Singapore): Admitted students receive a SOLAR registration number from their Singapore Institute of Higher Learning (IHL) and apply online to the Immigration & Checkpoints Authority (ICA) for a Student’s Pass (STP).',
    'PK-KR':
      'Bilateral Corridor Rule (Pakistan → South Korea): Admitted students apply for a D-2 Degree Student Visa (or D-4-1 Language Visa) at the Embassy of the Republic of Korea in Islamabad with a Certificate of Admission, US$20,000 bank balance certificate, and HEC + MOFA Apostille academic verification.',
    'PK-AU':
      'Bilateral Corridor Rule (Pakistan → Australia): Pakistani applicants apply online via ImmiAccount for an Australian Student Visa (Subclass 500) using an electronic Confirmation of Enrolment (CoE), Genuine Student (GS) statement, Overseas Student Health Cover (OSHC), and AU$29,710/year statutory living funds proof.',
    'IN-ES':
      'Bilateral Corridor Rule (India → Spain): Indian students apply via BLS International Spain centers in India for a National Long-Stay Student Visa (Visado de Estudios >180 days), providing 100% IPREM (~€600/month = €7,200/year) financial proof, MEA Hague Apostilled PCC, and medical certificate.',
    'BR-NL':
      'Bilateral Corridor Rule (Brazil → Netherlands): Brazilian citizens are exempt from the provisional entry visa (MVV), while their Dutch host university sponsors the VVR Study Residence Permit directly with the IND upon proof of the €1,225+/month (~€14,700/year) IND study living norm.',
  };

  const corridorKey = `${origin.id}-${destination.id}`;
  const specialNote = bilateralSpecialNotes[corridorKey];

  const baseProcessingNote = sameJurisdiction
    ? `Applying from your country of citizenship (${origin.name}): consular jurisdiction, local visa application center (VFS/TLS/BLS), and bank statement legalization fall under ${destination.name}'s mission accredited to ${origin.name}.`
    : `Cross-border filing (${origin.name} passport residing in ${residence.name}): nationality governs visa exemptions and bilateral treaties, while lawful residence in ${residence.name} (valid residence permit required) governs which embassy processes biometrics, medicals, and local financial proof.`;

  const rule: VisaRuleRecord = {
    id: `route-${origin.id}-${residence.id}-${destination.id}`,
    nationalityCountryId: origin.id,
    residenceCountryId: residence.id,
    destinationCountryId: destination.id,
    visaCategoryName: tier1Profile
      ? tier1Profile.visaSubclassOrName
      : isVerifiedDestination
        ? `${destination.name} Student Visa & Study Residence Permit (${destination.immigrationAuthority.name})`
        : `${destination.name} Student Entry Authorization (Awaiting Official Verification)`,
    officialVisaPortalUrl: tier1Profile?.officialVisaUrl ?? destination.immigrationAuthority.url,
    financialRequirementNote: proofOfFunds
      ? `${proofOfFunds.officialMinimumLabel} — ${proofOfFunds.officialMinimumNote}`
      : isVerifiedDestination
        ? `${destination.tuitionOverview.summary} ${destination.visaSummary.summary}`
        : 'Awaiting Official Verification — consult the official consular portal of the destination country for exact proof-of-funds amounts.',
    workPermissionNote: destination.workRights.summary,
    processingNote: specialNote ? `${specialNote} ${baseProcessingNote}` : baseProcessingNote,
    verificationStatus: isVerifiedDestination
      ? 'OFFICIALLY_VERIFIED'
      : isTier2
        ? 'SECONDARY_VERIFIED'
        : 'AWAITING_VERIFICATION',
    lastVerifiedDate: tier1Profile?.lastCheckedDate ?? destination.lastVerifiedDate,
  };

  return {
    origin,
    destination,
    residence,
    rule,
    tier1Profile,
    proofOfFunds,
    routeSlug: `${origin.slug}-to-${destination.slug}`,
  };
}
