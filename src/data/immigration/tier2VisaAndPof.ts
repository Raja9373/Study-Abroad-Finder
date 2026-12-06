import type { ProofOfFundsRecord, Tier1VisaProfileRecord } from '@/src/types/education';

export const TIER_2_BATCH_1_VISA_PROFILES: Tier1VisaProfileRecord[] = [
  {
    id: 'visa-t2-at',
    countryId: 'AT',
    visaSubclassOrName: 'Residence Permit — Student (Aufenthaltsbewilligung – Student) + Visa D',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: '€160 Residence Permit Fee (+ Type D entry visa fee if applicable)',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Compulsory comprehensive travel health insurance for entry plus statutory Austrian public student health insurance (ÖGK Selbstversicherung für Studierende) upon enrollment.',
    biometricsAndMedical:
      'In-person fingerprint biometrics at the Austrian Embassy/Consulate or Magistrate (MA 35 in Vienna) upon collection; no universal medical exam.',
    policeClearanceRule:
      'Police clearance certificate (no older than 3 months, apostilled/legalized + German translation) mandatory for first-time residence permit applicants.',
    stepByStepChecklist: [
      'Secure formal admission letter from an accredited Austrian university or Fachhochschule.',
      'Obtain criminal record certificate, birth certificate, and legalized financial proof.',
      'Submit Residence Permit — Student application in person at your competent Austrian Embassy/Consulate.',
      'Upon approval, apply for Entry Visa D (if visa-required) to travel to Austria.',
      'Register residence (Meldezettel) within 3 days of arrival, enroll at university, and collect residence card.',
    ],
    officialVisaUrl: 'https://oead.at/en/to-austria/entry-and-residence/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-be',
    countryId: 'BE',
    visaSubclassOrName: 'Long-Stay Student Visa (Type D) + Municipal Residence Card (Type A)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: '€180 Consular Visa D + Administrative Immigration Fee (redevance — varies by public/private institution)',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Travel health insurance covering entry plus mandatory registration with a Belgian health insurance fund (mutualité/ziekenfonds) after municipal registration.',
    biometricsAndMedical:
      'Standard medical certificate confirming absence of listed public health diseases issued by an embassy-approved physician; biometric capture at VFS/Embassy and Belgian commune.',
    policeClearanceRule:
      'Official criminal record certificate covering the past year (apostilled/legalized) required for applicants aged 18+.',
    stepByStepChecklist: [
      'Receive official university admission/pre-enrollment confirmation.',
      'Pay IBZ administrative contribution (redevance) and obtain financial proof (university blocked account or Annex 32).',
      'Complete embassy-approved medical exam and gather legalized criminal record extract.',
      'Lodge Long-Stay Visa Type D application at Belgian Embassy/VFS in residence country.',
      'Register at your local Belgian municipal office (commune/gemeente) within 8 days of arrival for your A card.',
    ],
    officialVisaUrl: 'https://dofi.ibz.be/en/themes/ressortissants-dun-pays-tiers/etudes',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-dk',
    countryId: 'DK',
    visaSubclassOrName: 'SIRI Residence Permit for Higher Education (ST1)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'DKK 2,490 SIRI Processing Fee (plus VFS/embassy biometric service fee)',
    visaFeeCurrency: 'DKK',
    healthInsuranceRequirement:
      'Full coverage under the Danish National Health Insurance (Sygesikring) immediately upon obtaining a Danish CPR number and address registration.',
    biometricsAndMedical:
      'Mandatory facial photograph and fingerprint biometrics at a VFS/Danish mission within 14 days of online ST1 submission.',
    policeClearanceRule:
      'No blanket police clearance required at standard ST1 stage unless specifically requested by SIRI.',
    stepByStepChecklist: [
      'Accept unconditional admission offer and pay first-year/semester tuition fee to Danish university.',
      'Complete Part 1 of the ST1 application initiated by your host university via New to Denmark.',
      'Pay SIRI processing fee and submit bank balance / scholarship proof.',
      'Record biometrics at an authorized VFS centre or Danish diplomatic mission.',
      'Upon arrival in Denmark, register address with Borgerservice to receive your CPR number and yellow health card.',
    ],
    officialVisaUrl: 'https://www.nyidanmark.dk/en-GB/You-want-to-apply/Study/Higher-education',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-fi',
    countryId: 'FI',
    visaSubclassOrName: 'Continuous (A) Residence Permit for Studies (Enter Finland)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: '€350 Electronic Application (Enter Finland) / €480 Paper Application',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Mandatory comprehensive private international student health insurance covering medical expenses up to €40,000 (for courses ≥ 2 years) or €120,000 (for courses < 2 years) valid upon entry; degree students also pay FSHS/YTHS student healthcare fee.',
    biometricsAndMedical:
      'In-person identity and fingerprint verification at a Finnish mission or VFS Global centre after Enter Finland submission.',
    policeClearanceRule:
      'No blanket criminal record certificate required at initial Migri student submission.',
    stepByStepChecklist: [
      'Receive official degree acceptance via Studyinfo.fi and confirm study place.',
      'Pay first-year tuition (if applicable) and arrange €9,600/year liquid personal funds in your own bank account.',
      'Purchase Migri-compliant student health insurance policy.',
      'Submit Residence Permit application on Enter Finland and book embassy/VFS biometrics appointment.',
      'Receive residence permit card before departure and register personal identity code via DVV after arrival.',
    ],
    officialVisaUrl: 'https://migri.fi/en/residence-permit-application-for-studies',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-no',
    countryId: 'NO',
    visaSubclassOrName: 'UDI Study Permit (Oppholdstillatelse for studier)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'NOK 5,400 UDI Application Fee (exemptions for certain treaty/scholarship categories)',
    visaFeeCurrency: 'NOK',
    healthInsuranceRequirement:
      'Automatic membership in the Norwegian National Insurance Scheme (Folketrygden) upon registering for stays exceeding 12 months; short-term travel insurance needed until registration.',
    biometricsAndMedical:
      'Hand-in documents & facial/fingerprint biometrics at VFS Global / Norwegian Embassy abroad; tuberculosis screening upon arrival for applicants from designated countries.',
    policeClearanceRule:
      'No routine criminal record required for general higher education unless pursuing specific childcare/health placements.',
    stepByStepChecklist: [
      'Receive formal full-time admission to an accredited Norwegian university or college.',
      'Transfer tuition and statutory living subsistence funds into the university’s designated deposit account (or approved loan/scholarship proof).',
      'Apply online on the UDI Application Portal and pay the NOK 5,400 fee.',
      'Attend VFS/Embassy appointment to submit passport and biometrics.',
      'After arrival in Norway, complete local police appointment to collect Residence Card and register with Skatteetaten.',
    ],
    officialVisaUrl: 'https://www.udi.no/en/want-to-apply/studies/studietillatelse/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-pl',
    countryId: 'PL',
    visaSubclassOrName: 'Polish National Visa (Type D — Study) + Karta Pobytu (Temporary Residence)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: '€135 Standard National Visa Type D Fee (+ PLN 340 Karta Pobytu upon in-country extension)',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Comprehensive travel/medical insurance (min. €30,000 coverage) for visa entry; in Poland, non-EU students may enroll voluntarily in NFZ public health insurance.',
    biometricsAndMedical:
      'Biometric photo and fingerprint collection at visa application center and later at the Polish Voivodeship Office (Urząd Wojewódzki).',
    policeClearanceRule:
      'Check specific embassy checklist (most consulates focus on verified secondary/degree apostille, admission, and solvency rather than criminal record at initial Type D stage).',
    stepByStepChecklist: [
      'Receive official Certificate of Admission (Zaświadczenie) on the statutory Polish ministry template.',
      'Legalize/apostille prior diploma and obtain recognition/NAWA confirmation if required.',
      'Confirm accommodation booking, €30,000 medical insurance, and statutory financial solvency.',
      'Submit National Visa Type D application via Polish Consulate / e-Konsulat / VFS.',
      'Obtain PESEL number in Poland and apply for a Temporary Residence Card before Type D expires.',
    ],
    officialVisaUrl: 'https://www.gov.pl/web/udsc-en/temporary-residence-permit---studies',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-pt',
    countryId: 'PT',
    visaSubclassOrName: 'Portuguese Residence Visa for Higher Education (Type D4) + AIMA Card',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: '€90 Consular Residence Visa Fee (check VFS handling + AIMA card issuance fee)',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Valid travel medical insurance (min. €30,000) for entry; once holding an AIMA residence card and SNS user number, students access Portugal’s public SNS healthcare.',
    biometricsAndMedical:
      'Biometrics captured at visa lodgement (VFS/Consulate) and again at the scheduled AIMA residence permit appointment in Portugal.',
    policeClearanceRule:
      'Criminal record certificate from country of citizenship and any country resided in for 1+ year (apostilled/legalized, issued within 90 days) required.',
    stepByStepChecklist: [
      'Secure unconditional acceptance letter and pay enrollment deposit at a Portuguese higher education institution.',
      'Gather criminal record certificate (apostilled), accommodation confirmation, and proof of means of subsistence.',
      'Submit Residence Visa (D4) application at Portuguese Consulate or VFS Global.',
      'Enter Portugal with D4 visa and attend pre-scheduled AIMA appointment for biometrics and Residence Card issuance.',
    ],
    officialVisaUrl: 'https://vistos.mne.gov.pt/en/national-visas/necessary-documentation/residency',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-cz',
    countryId: 'CZ',
    visaSubclassOrName: 'Long-Term Visa / Residence Permit for Study (Codes 23/24)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'CZK 2,500 Long-Term Residence / Visa Application Fee (Student Mode exemptions check with Embassy)',
    visaFeeCurrency: 'CZK',
    healthInsuranceRequirement:
      'Comprehensive Czech health insurance (minimum €400,000 coverage) from a Czech-licensed insurer for stays > 90 days required prior to visa sticker issuance.',
    biometricsAndMedical:
      'Embassy interview/submission abroad followed by mandatory MOI biometrics appointment within 3 working days of arrival in Czechia (for residence permits).',
    policeClearanceRule:
      'Criminal history extract from country of citizenship and countries of residence (>6 months in past 3 years), apostilled/superlegalized and officially translated into Czech.',
    stepByStepChecklist: [
      'Receive official Czech-language Confirmation of Study from an accredited university.',
      'Secure original Proof of Accommodation and certified Czech-translated bank statement + debit card.',
      'Obtain apostilled & translated criminal record extract.',
      'Book Embassy slot (or Student Mode facilitation where offered by university) and submit application.',
      'Purchase Czech comprehensive health insurance upon approval, collect visa, and complete Foreign Police / MOI biometrics in Czechia.',
    ],
    officialVisaUrl: 'https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permit/study/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-hu',
    countryId: 'HU',
    visaSubclassOrName: 'Residence Permit for the Purpose of Studies (D Visa Entry)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: '€110 Consular Fee (Stipendium Hungaricum awardees are exempt from visa fee)',
    visaFeeCurrency: 'EUR',
    healthInsuranceRequirement:
      'Comprehensive private health insurance valid in Hungary (or TAJ social health coverage for Stipendium Hungaricum scholarship holders).',
    biometricsAndMedical:
      'Biometrics and consular interview at the Hungarian Embassy/Consulate abroad; residence permit plastic card collected at OIF in Hungary.',
    policeClearanceRule:
      'Generally not required at standard OIF student submission unless requested by consular officer.',
    stepByStepChecklist: [
      'Receive Final Admission Letter and Tuition Payment Confirmation (or Stipendium Hungaricum Letter of Award).',
      'Prepare housing lease/dormitory certificate, health insurance, and liquid bank statements.',
      'Submit Residence Permit for Study application in person at the Hungarian Consulate in your residence country.',
      'Enter Hungary on the Type D single-entry visa and collect your Residence Permit Card from the National Directorate-General for Aliens Policing (OIF).',
    ],
    officialVisaUrl: 'https://oif.gov.hu/index.php?option=com_k2&view=item&layout=item&id=2227&Itemid=2452&lang=en',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-hk',
    countryId: 'HK',
    visaSubclassOrName: 'Hong Kong Student Visa / Entry Permit (University Sponsored)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'HK$230 ImmD Visa Issuance Fee (+ university courier/handling if applicable)',
    visaFeeCurrency: 'HKD',
    healthInsuranceRequirement:
      'University-mandated student health and travel/medical insurance (enrolled students receive campus clinic access and public Hospital Authority subsidized care with a valid HKID).',
    biometricsAndMedical:
      'No pre-departure embassy biometric queue; students staying > 180 days must register for a Hong Kong Identity Card (HKID) at ImmD within 30 days of arrival.',
    policeClearanceRule:
      'Not required for standard Hong Kong Student Visa applications.',
    stepByStepChecklist: [
      'Accept formal offer from a UGC-funded or locally accredited Hong Kong higher education institution.',
      'Submit ID 995A application form, passport copy, financial proof, and sponsorship fee to your admitting university’s visa office (which acts as local sponsor).',
      'University submits sponsorship package directly to the Hong Kong Immigration Department (allow 6–10 weeks).',
      'Download approved e-Visa upon issuance and activate Student status on arrival in Hong Kong.',
      'Book HKID smart card registration within 30 days of landing.',
    ],
    officialVisaUrl: 'https://www.immd.gov.hk/eng/services/visas/study.html',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-tw',
    countryId: 'TW',
    visaSubclassOrName: 'Resident Visa for Study (FS) + Alien Resident Certificate (ARC)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'US$66 Single-Entry Resident Visa (US$132 U.S. reciprocal) + NT$1,000/yr ARC Fee',
    visaFeeCurrency: 'TWD',
    healthInsuranceRequirement:
      'Student must hold entry medical insurance for the first 6 months of residence in Taiwan, then mandatory enrollment in Taiwan’s National Health Insurance (NHI) after 6 continuous months.',
    biometricsAndMedical:
      'Designated Health Certificate for Residence Application (Form B) completed at an approved hospital (including chest X-ray/serology) prior to Resident Visa issuance.',
    policeClearanceRule:
      'Not routinely required for standard Resident Visa for Study unless specified by mission.',
    stepByStepChecklist: [
      'Receive official Admission Notice from a Taiwan Ministry of Education accredited university.',
      'Complete Health Certificate (Form B) medical exam and authenticate prior diplomas/transcripts at TECO.',
      'Apply for Resident Visa (FS) via BOCA online form and submit documents to your nearest Taiwan Mission / TECO.',
      'Enter Taiwan and apply online via NIA within 30 days for your Alien Resident Certificate (ARC).',
    ],
    officialVisaUrl: 'https://www.immigration.gov.tw/5475/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-tr',
    countryId: 'TR',
    visaSubclassOrName: 'Turkish Student Visa + Student Residence Permit (Öğrenci İkamet İzni)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'Varies by nationality (Embassy Visa) + Residence Permit Card Fee (approx. TRY 565–810 updated annually)',
    visaFeeCurrency: 'TRY',
    healthInsuranceRequirement:
      'Mandatory Turkish health insurance — students may register for General Health Insurance (GSS / SGK) within 3 months of enrollment or submit qualifying private Turkish health insurance.',
    biometricsAndMedical:
      'Passport/photo submission at Consulate/VFS; fingerprints and e-ikamet file verified in Turkey via university international office (joint Göç İdaresi protocol).',
    policeClearanceRule:
      'Not required for standard university student residence permits.',
    stepByStepChecklist: [
      'Obtain official Acceptance Letter from a YÖK-recognized Turkish university (and YÖK equivalency / Denklik where applicable).',
      'Apply for a Student Visa at the Turkish Embassy/Consulate or authorized visa application center.',
      'Enter Türkiye and apply on e-ikamet (Göç İdaresi) within 30 days, submitting your dossier to your university’s International Office.',
      'Enroll in SGK (GSS) or approved private health insurance covering the full permit period.',
    ],
    officialVisaUrl: 'https://en.goc.gov.tr/residence-permit-types',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-sa',
    countryId: 'SA',
    visaSubclassOrName: 'Saudi Educational Visa (Long-Term Academic Study Visa)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate', 'Language / Foundation'],
    visaFeeLocal: 'Issued electronically via Study in Saudi Arabia / MOFA (varies by embassy/medical center fees)',
    visaFeeCurrency: 'SAR',
    healthInsuranceRequirement:
      'University-provided healthcare or approved Saudi medical insurance required for Iqama issuance upon arrival.',
    biometricsAndMedical:
      'Mandatory Wafid / GAMCA accredited medical fitness screening and biometric capture at Tasheer / VFS Tasheel visa center in country of residence.',
    policeClearanceRule:
      'Police clearance certificate attested by home ministry and Saudi Embassy required by many missions for long-term educational visas.',
    stepByStepChecklist: [
      'Receive official university admission and Ministry of Education visa authorization number (via Study in Saudi Arabia or KAUST/KSU).',
      'Complete medical fitness test at an approved clinic and secure criminal record attestation if requested.',
      'Submit passport and biometrics via Tasheer / VFS center or MOFA Visa Portal.',
      'Arrive in Saudi Arabia and complete university-sponsored Resident Identity (Iqama) issuance.',
    ],
    officialVisaUrl: 'https://studyinsaudi.moe.gov.sa/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-qa',
    countryId: 'QA',
    visaSubclassOrName: 'University-Sponsored Student Entry Permit & Residence Permit (QID)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'QAR 200 Entry Visa + QAR 500/year Student Residence Permit (often covered/managed by host university)',
    visaFeeCurrency: 'QAR',
    healthInsuranceRequirement:
      'University student health insurance plan / Hamad Medical Corporation health card obtained once QID is issued.',
    biometricsAndMedical:
      'Mandatory Qatari Medical Commission screening (blood tests & chest X-ray) and Ministry of Interior fingerprint biometrics completed in Doha after entry (some origins require pre-arrival QVC check).',
    policeClearanceRule:
      'Good conduct / police clearance certificate (authenticated) required by sponsoring Qatari universities for international student visa sponsorship.',
    stepByStepChecklist: [
      'Accept admission offer and submit passport, authenticated police clearance, and financial/scholarship proof to Qatar University or HBKU Visa Office.',
      'University applies to Ministry of Interior for electronic Student Entry Visa.',
      'Travel to Doha and complete mandatory Medical Commission screening and MOI fingerprinting.',
      'Receive Qatari Residence Permit (QID) tied to university sponsorship.',
    ],
    officialVisaUrl: 'https://portal.moi.gov.qa/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'visa-t2-za',
    countryId: 'ZA',
    visaSubclassOrName: 'Section 13 Study Visa (Department of Home Affairs)',
    studyLevelsSupported: ['Bachelor', 'Master', 'Doctorate'],
    visaFeeLocal: 'ZAR 425 Statutory DHA Visa Fee (+ VFS Global service charge where applicable)',
    visaFeeCurrency: 'ZAR',
    healthInsuranceRequirement:
      'Strict statutory requirement: proof of annual medical cover paid in advance with a medical scheme registered in South Africa under the Medical Schemes Act (CMS-registered).',
    biometricsAndMedical:
      'In-person submission with biometrics at South African Mission/VFS; original physician Medical Report (BI-811) and Radiological Report (chest X-ray, valid ≤ 6 months) required.',
    policeClearanceRule:
      'Police clearance certificate required from every country in which applicant resided for 12+ months since age 18 (valid ≤ 6 months).',
    stepByStepChecklist: [
      'Receive official South African university acceptance letter and apply for SAQA/USAf evaluation if required.',
      'Purchase 12-month cover with a CMS-registered South African medical aid provider (e.g., Momentum, CompCare).',
      'Complete Medical & Radiological Reports (BI-811) and obtain police clearance certificates.',
      'Prepare proof of sufficient financial means and repatriated undertaking/written proof per DHA rules.',
      'Apply in person for Section 13 Study Visa at the South African Mission / VFS in your residence country prior to travel.',
    ],
    officialVisaUrl: 'https://www.dha.gov.za/index.php/immigration-services/types-of-visas',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
];

export const TIER_2_BATCH_1_PROOF_OF_FUNDS: ProofOfFundsRecord[] = [
  {
    id: 'pof-at',
    countryId: 'AT',
    schemeName: 'Austrian NAG Statutory Maintenance Benchmark (Ausgleichszulagenrichtsatz)',
    officialMinimumAmount: null,
    currency: 'EUR',
    officialMinimumLabel: 'Age-tiered Statutory Monthly Minimum (under age 24 vs age 24+) × 12 + Rent Above Statutory Deduction',
    officialMinimumNote:
      'Austrian immigration law (NAG § 11) indexes minimum subsistence annually via the statutory equalization supplement rate (lower threshold under age 24, higher at age 24+), plus rent exceeding the statutory free allowance.',
    practicalLivingEstimateNote:
      'Vienna and Graz student dorms + groceries generally require €950–€1,450/month depending on housing type.',
    acceptedDocuments: [
      'Liquid bank account balance held in applicant’s own Austrian or internationally accessible bank account',
      'Notarized Liability Declaration (Haftungserklärung) or sponsor maintenance agreement (accepted where eligible)',
      'Official Austrian or recognized scholarship award letter (e.g., OeAD / Erasmus+)',
    ],
    holdingPeriodRule:
      'Full 12-month sum must be readily accessible at application; MA 35 / embassies scrutinize origin of large recent deposits.',
    sponsorRules:
      'Parents or third parties may support via verified financial proof / Haftungserklärung depending on consular jurisdiction.',
    officialSourceUrl: 'https://oead.at/en/to-austria/entry-and-residence/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-be',
    countryId: 'BE',
    schemeName: 'Belgian IBZ Student Solvency Standard (Blocked Account or Annex 32)',
    officialMinimumAmount: null,
    currency: 'EUR',
    officialMinimumLabel: 'Statutory Monthly Indexed Solvency Norm (approx. €800+/month × 12) + Unpaid Tuition',
    officialMinimumNote:
      'The Immigration Office (IBZ) indexes the monthly minimum means of subsistence annually; consult the current IBZ academic year threshold before lodging.',
    practicalLivingEstimateNote:
      'Leuven, Ghent, and Brussels student budgets typically run €950–€1,400/month including kot/studio rent and mutualité.',
    acceptedDocuments: [
      'Blocked account certificate issued by your Belgian host university (most reliable route)',
      'Formal Pledge of Financial Support (Annex 32) signed by a guarantor with verified recurring income',
      'Official government or university scholarship confirmation',
    ],
    holdingPeriodRule:
      'University blocked account funds must be wired in full prior to embassy filing (released monthly after arrival in Belgium).',
    sponsorRules:
      'For Annex 32 sponsorship, guarantor must prove steady net monthly income covering their own household plus the statutory student norm.',
    officialSourceUrl: 'https://dofi.ibz.be/en/themes/ressortissants-dun-pays-tiers/etudes/moyens-de-subsistance-suffisants',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-dk',
    countryId: 'DK',
    schemeName: 'SIRI Living Means Requirement (Higher Education)',
    officialMinimumAmount: 81840,
    currency: 'DKK',
    officialMinimumLabel: 'Approx. DKK 6,820/month (up to 12 months = DKK 81,840) + Paid 1st-Year Tuition',
    officialMinimumNote:
      'Non-EU students paying tuition directly to a Danish higher education institution generally document 12 months of living funds at the statutory SIRI rate (confirm exact current DKK rate on nyidanmark.dk).',
    practicalLivingEstimateNote:
      'Copenhagen and Lyngby shared housing regularly brings realistic monthly outlays to DKK 8,000–11,500/month.',
    acceptedDocuments: [
      'Recent official bank statement strictly in the applicant’s own name',
      'University receipt confirming prepaid first-year/semester tuition fee',
      'Official Danish or government scholarship grant letter',
    ],
    holdingPeriodRule:
      'Bank statement must be issued within 30 days of submission and reflect freely disposable funds in the applicant’s sole name.',
    sponsorRules:
      'SIRI requires funds to be held in the student’s own personal account (parental bank statements without transfer are normally rejected).',
    officialSourceUrl: 'https://www.nyidanmark.dk/en-GB/You-want-to-apply/Study/Higher-education',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-fi',
    countryId: 'FI',
    schemeName: 'Migri Student Income Requirement (€800/month Statutory Minimum)',
    officialMinimumAmount: 9600,
    currency: 'EUR',
    officialMinimumLabel: '€800/month (€9,600 for 12 Months) + Paid/Exempt 1st-Year Tuition',
    officialMinimumNote:
      'Migri increased the statutory student subsistence requirement to €800/month (€9,600/year) for residence permit applications, in addition to tuition fees.',
    practicalLivingEstimateNote:
      'Helsinki and Espoo student apartments (HOAS/AYY) typically keep total budgets near €850–€1,250/month.',
    acceptedDocuments: [
      'Personal bank account statement strictly in the applicant’s own name showing €9,600 available',
      'Official scholarship or grant decision covering living expenses',
      'Tuition fee payment receipt or full tuition-waiver letter from Finnish university',
    ],
    holdingPeriodRule:
      'Funds must sit in the student’s personal checking/savings account with unrestricted access (fixed deposits or sponsor-only accounts not accepted).',
    sponsorRules:
      'Sponsors must transfer funds into the applicant’s own bank account before filing; promissory letters from parents are not accepted by Migri.',
    officialSourceUrl: 'https://migri.fi/en/income-requirement-for-students',
    effectiveDate: '2024-11-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-no',
    countryId: 'NO',
    schemeName: 'UDI Study Permit Subsistence Standard (Lånekassen Reference)',
    officialMinimumAmount: null,
    currency: 'NOK',
    officialMinimumLabel: 'Indexed Annual UDI / Lånekassen Living Rate (~NOK 151,690+ / academic year) + Tuition',
    officialMinimumNote:
      'UDI ties its annual student financial subsistence threshold to the Norwegian State Educational Loan Fund (Lånekassen) full academic year grant rate (updated each academic year) plus applicable tuition.',
    practicalLivingEstimateNote:
      'Oslo and Trondheim living expenses track closely to NOK 13,500–16,500/month.',
    acceptedDocuments: [
      'Confirmation from host Norwegian university that statutory living funds (+ tuition) are deposited in the institution’s deposit account',
      'Personal Norwegian bank account balance (where permitted)',
      'Official national grant or education loan guarantee accepted by UDI (e.g., government scholarship)',
    ],
    holdingPeriodRule:
      'Deposit must be cleared into the Norwegian university deposit account prior to UDI processing.',
    sponsorRules:
      'Private third-party sponsor pledges are not accepted; funds must be deposited or backed by an official state loan/scholarship.',
    officialSourceUrl: 'https://www.udi.no/en/want-to-apply/studies/studietillatelse/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-pl',
    countryId: 'PL',
    schemeName: 'Polish Regulation on Student Means of Subsistence (Type D / Karta Pobytu)',
    officialMinimumAmount: null,
    currency: 'PLN',
    officialMinimumLabel: 'Statutory Monthly Subsistence Threshold + Verified Housing Rent + Return Travel + Tuition',
    officialMinimumNote:
      'Under Polish immigration regulations, applicants must document monthly living funds above the social-assistance minimum (updated by Council of Ministers regulation) PLUS exact rent costs, return ticket reserve, and 1st-year tuition.',
    practicalLivingEstimateNote:
      'Warsaw and Kraków shared student living generally requires PLN 3,200–4,800/month.',
    acceptedDocuments: [
      'Bank certificate / statement (issued within 30 days) with sufficient liquid balance',
      'Confirmed limit on a bank credit card in applicant’s name',
      'Official Polish government (NAWA) or home-country scholarship confirmation',
    ],
    holdingPeriodRule:
      'Bank certificate must be recently issued (typically ≤ 1 month before submission) showing liquid accessible funds.',
    sponsorRules:
      'Parent sponsorship accepted at many consulates if accompanied by notarized undertaking, relationship proof, and parent bank statements; verify Voivodeship rules for Karta Pobytu renewal.',
    officialSourceUrl: 'https://www.gov.pl/web/udsc-en/temporary-residence-permit---studies',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-pt',
    countryId: 'PT',
    schemeName: 'Portuguese Means of Subsistence (Statutory Minimum Wage Benchmark — SMN)',
    officialMinimumAmount: null,
    currency: 'EUR',
    officialMinimumLabel: 'Linked to 12 × Portuguese Minimum Monthly Wage (RMMG) + Accommodation',
    officialMinimumNote:
      'Portuguese visa law references the statutory national minimum wage (RMMG, updated annually by decree) × 12 months for residence visas; confirm exact current RMMG figure on vistos.mne.gov.pt.',
    practicalLivingEstimateNote:
      'Lisbon shared rooms have risen considerably (often €1,000–€1,450/month total); Porto and Coimbra remain slightly lower.',
    acceptedDocuments: [
      'Personal or parent bank statements showing 3–6 months of regular funds + savings balance',
      'Signed Term of Responsibility (Termo de Responsabilidade) from sponsor with proof of income',
      'Official scholarship award or university tuition-payment receipt',
    ],
    holdingPeriodRule:
      'Consulates examine 3–6 months of recent banking history alongside proof of Portuguese accommodation.',
    sponsorRules:
      'Parents or eligible guarantors signing a notarized Termo de Responsabilidade (accompanied by tax returns and bank statements).',
    officialSourceUrl: 'https://vistos.mne.gov.pt/en/national-visas/necessary-documentation/residency',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-cz',
    countryId: 'CZ',
    schemeName: 'Czech Ministry of the Interior Proof of Funds (Subsistence Minimum Formula)',
    officialMinimumAmount: null,
    currency: 'CZK',
    officialMinimumLabel: 'Statutory Multiplier of Living Minimum (~CZK 110,000+ / Year) + Bank Card in Applicant Name',
    officialMinimumNote:
      'Czech law requires 15× the statutory subsistence minimum for the first month plus 2× for each subsequent month (indexed periodically by government decree), proven via a liquid bank account in the student’s own name.',
    practicalLivingEstimateNote:
      'Prague living expenses including shared dorm or apartment typically run CZK 16,000–25,000/month.',
    acceptedDocuments: [
      'Bank statement strictly in the applicant’s name (translated into Czech) PLUS photocopy of an internationally valid debit/payment card linked to that exact account',
      'Official Czech or foreign government scholarship confirmation covering the full statutory sum',
    ],
    holdingPeriodRule:
      'Statement must show active balance accessible via international card in the applicant’s name (no fixed-day lock, though recent statement validity is strictly 90–180 days).',
    sponsorRules:
      'Accounts NOT in the student’s own name are generally rejected unless the applicant holds an international debit card issued directly in their own name linked to the account.',
    officialSourceUrl: 'https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permit/study/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-hu',
    countryId: 'HU',
    schemeName: 'Hungarian OIF Financial Subsistence Verification',
    officialMinimumAmount: null,
    currency: 'EUR',
    officialMinimumLabel: 'Verified Tuition Receipt + Liquid Savings Covering 12-Month Stay (No Single Fixed Euro Statute)',
    officialMinimumNote:
      'OIF assesses whether liquid savings and monthly parental remittances realistically cover rent, food, and healthcare after paid tuition (Stipendium Hungaricum awardees present their official Letter of Award).',
    practicalLivingEstimateNote:
      'Budapest student living costs typically range around €650–€950/month (HUF equivalent) including shared flat rent.',
    acceptedDocuments: [
      'Official bank balance and 3–6 month statement in applicant’s or parent’s name',
      'Notarized declaration of financial support from parents + employment/income verification',
      'Stipendium Hungaricum or university scholarship award certificate',
    ],
    holdingPeriodRule:
      'Consulates expect 3–6 months of consistent transaction history rather than a sudden unverified deposit.',
    sponsorRules:
      'Self, parents, or legal sponsors with signed financial support declaration and relationship proof.',
    officialSourceUrl: 'https://oif.gov.hu/index.php?lang=en',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-hk',
    countryId: 'HK',
    schemeName: 'Hong Kong ImmD Financial Standing Requirement',
    officialMinimumAmount: null,
    currency: 'HKD',
    officialMinimumLabel: 'Sufficient Funds to Cover Full 1st-Year Tuition + HK$50,000–HK$80,000+ Living Estimate',
    officialMinimumNote:
      'ImmD requires credible financial proof covering tuition and living costs for at least the initial academic year (university visa offices specify exact HKD thresholds per institution).',
    practicalLivingEstimateNote:
      'Subsidized university halls keep costs manageable (HK$8,000–12,000/mo total), whereas private Hong Kong rentals raise budgets substantially.',
    acceptedDocuments: [
      'Applicant or parent bank savings/time-deposit statements (typically last 3–6 months)',
      'Official HKPFS / HKSAR Government / University Scholarship or Postgraduate Studentship letter',
      'Parent financial sponsorship letter with relationship document',
    ],
    holdingPeriodRule:
      'Statements must be recent (generally within 1–3 months of submission) showing immediately liquid balances.',
    sponsorRules:
      'Self, parents, or university studentship/fellowship accepted with signed declaration.',
    officialSourceUrl: 'https://www.immd.gov.hk/eng/services/visas/study.html',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-tw',
    countryId: 'TW',
    schemeName: 'Taiwan University Admission & BOCA Financial Solvency Proof',
    officialMinimumAmount: null,
    currency: 'TWD',
    officialMinimumLabel: 'University-Specific Benchmark (Typically US$3,000–US$6,000 / ~NT$100,000–200,000+) or Scholarship',
    officialMinimumNote:
      'Taiwanese universities and BOCA overseas missions specify exact minimum liquid financial proof on each admission cycle (often US$3,000–US$6,000+ or full Taiwan Scholarship award).',
    practicalLivingEstimateNote:
      'Taipei student life with campus dormitories typically costs NT$15,000–25,000/month; Hsinchu and Taichung are modestly lower.',
    acceptedDocuments: [
      'Official bank balance certificate in English (issued within 3 months)',
      'Taiwan Scholarship (MOE/MOFA/ICDF) or university stipend award certificate',
      'Notarized parent/sponsor financial guarantee where permitted by university/TECO',
    ],
    holdingPeriodRule:
      'Bank balance letter must be issued within 90 days of application.',
    sponsorRules:
      'Self, parents (with relationship proof + guarantee), or Taiwan government/university scholarship.',
    officialSourceUrl: 'https://www.studyintaiwan.org/fee',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-tr',
    countryId: 'TR',
    schemeName: 'Türkiye Consular Visa & Göç İdaresi Means Declaration',
    officialMinimumAmount: null,
    currency: 'TRY',
    officialMinimumLabel: 'Paid Tuition Receipt + Sufficient Financial Means Declaration / Türkiye Bursları Letter',
    officialMinimumNote:
      'Turkish consulates verify financial ability (via bank statements or parent sponsorship) at visa stage, while Göç İdaresi requires a self-declaration or official scholarship documentation for Öğrenci İkamet İzni.',
    practicalLivingEstimateNote:
      'Istanbul private accommodation raises student budgets compared to Ankara; dormitory access significantly reduces monthly spending.',
    acceptedDocuments: [
      'Recent personal or parent bank statements with steady income/savings',
      'Official Türkiye Bursları or institutional scholarship letter',
      'University tuition fee payment confirmation',
    ],
    holdingPeriodRule:
      'Consulates typically inspect 3 months of bank activity at visa lodgement.',
    sponsorRules:
      'Self, parents, or official scholarship bodies accepted.',
    officialSourceUrl: 'https://en.goc.gov.tr/residence-permit-types',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-sa',
    countryId: 'SA',
    schemeName: 'Study in Saudi Arabia Financial / Scholarship Verification',
    officialMinimumAmount: null,
    currency: 'SAR',
    officialMinimumLabel: 'Full Institutional Scholarship Award (Most Tracks) OR Self-Funded University Tuition & Living Guarantee',
    officialMinimumNote:
      'Most international students enter via fully funded Ministry of Education / Study in Saudi Arabia scholarships or KAUST Fellowships; fee-paying tracks require university-verified bank solvency.',
    practicalLivingEstimateNote:
      'On-campus university housing is commonly subsidized or included on scholarship tracks; Riyadh private accommodation increases costs.',
    acceptedDocuments: [
      'Official Saudi university / Ministry of Education Scholarship Award Letter',
      'Liquid bank statements (for fee-paying non-scholarship tracks per Study in Saudi portal)',
    ],
    holdingPeriodRule:
      'Assessed at admission and Educational Visa issuance stage per Study in Saudi Arabia rules.',
    sponsorRules:
      'Saudi Ministry of Education / admitting university sponsorship or documented family financial support for fee-paying admits.',
    officialSourceUrl: 'https://studyinsaudi.moe.gov.sa/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-qa',
    countryId: 'QA',
    schemeName: 'Qatar University / HBKU Student Visa Sponsorship Solvency',
    officialMinimumAmount: null,
    currency: 'QAR',
    officialMinimumLabel: 'University Scholarship / Assistantship Award OR Tuition + Campus Accommodation Guarantee',
    officialMinimumNote:
      'Because the host university sponsors the Student Residence Permit, financial adequacy is vetted by the admitting university prior to MOI entry permit submission.',
    practicalLivingEstimateNote:
      'Doha university dormitories/meal plans simplify budgeting; private apartments in Doha are relatively expensive.',
    acceptedDocuments: [
      'Official Qatar University or HBKU Scholarship / Graduate Assistantship contract',
      'Bank statement or parent sponsorship guarantee showing tuition and living coverage for non-scholarship admits',
    ],
    holdingPeriodRule:
      'Verified by the admitting university’s Student Affairs / International Visa office prior to entry permit application.',
    sponsorRules:
      'Institutional scholarship/fellowship or verified parental financial guarantee.',
    officialSourceUrl: 'https://www.qu.edu.qa/en-us/students/admission/scholarships',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-za',
    countryId: 'ZA',
    schemeName: 'DHA Section 13 Study Visa Financial Means & Medical Aid Requirement',
    officialMinimumAmount: null,
    currency: 'ZAR',
    officialMinimumLabel: '12 Months Living Proof (Mission Threshold, typically ~ZAR 3,000–5,000+/month equiv.) + Full Tuition + CMS Medical Aid',
    officialMinimumNote:
      'Home Affairs requires proof of sufficient financial means to cover tuition and subsistence, 12 months prepaid CMS-registered South African medical scheme cover, and repatriation guarantee (varies by mission/university).',
    practicalLivingEstimateNote:
      'Cape Town and Johannesburg student budgets typically run ZAR 9,000–16,000/month including residence/flatshare.',
    acceptedDocuments: [
      'Stamped 3–6 month bank statements (applicant or financial guarantor)',
      'Signed undertaking of financial support from sponsor + ID + proof of income',
      'Official CMS-registered South African Medical Aid membership certificate',
      'Bursary / scholarship award letter (where applicable)',
    ],
    holdingPeriodRule:
      'Stamped 3-month bank statements and paid 12-month South African medical cover certificate required at submission.',
    sponsorRules:
      'Self, parents, or institutional bursary provider with signed financial undertaking.',
    officialSourceUrl: 'https://www.dha.gov.za/index.php/immigration-services/types-of-visas',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-06',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
];
