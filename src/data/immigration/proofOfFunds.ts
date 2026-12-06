import type { ProofOfFundsRecord } from '@/src/types/education';
import { TIER_2_BATCH_1_PROOF_OF_FUNDS } from './tier2VisaAndPof';
import { TIER_2_BATCH_2_PROOF_OF_FUNDS } from './tier2Batch2VisaAndPof';

export const PROOF_OF_FUNDS_RECORDS: ProofOfFundsRecord[] = [
  {
    id: 'pof-us',
    countryId: 'US',
    schemeName: 'Form I-20 / DS-2019 Institutional Cost of Attendance Proof',
    officialMinimumAmount: null,
    currency: 'USD',
    officialMinimumLabel: 'Varies by University I-20 (Full 1st-Year Cost of Attendance)',
    officialMinimumNote:
      'U.S. regulations require liquid proof covering tuition, mandatory fees, and living expenses stated on your institution’s Form I-20 for at least the first academic year (plus credible ongoing funding plan).',
    practicalLivingEstimateNote:
      'Separate from statutory minimums: practical living budgets typically range from $18,000–$32,000/year depending on city (lower in college towns, higher in NYC/Boston/Bay Area).',
    acceptedDocuments: [
      'Liquid personal or parent/sponsor savings bank statements (checking, savings, fixed deposits)',
      'Official educational loan sanction letter from a recognized bank',
      'University assistantship, fellowship, or scholarship award letter (shown on I-20)',
      'Signed Affidavit of Support (Form I-134 or institutional declaration) from sponsors',
    ],
    holdingPeriodRule:
      'No federal fixed holding-day count, though consular officers verify fund seasoning (typically 3–6 months of statements to confirm legitimate availability).',
    sponsorRules:
      'Self, parents, immediate relatives, government sponsors, or university fellowships accepted. Unrelated private sponsors face strict consular scrutiny.',
    officialSourceUrl: 'https://studyinthestates.dhs.gov/students/financial-ability',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-gb',
    countryId: 'GB',
    schemeName: 'UKVI Student Route Maintenance Requirement',
    officialMinimumAmount: 13347,
    currency: 'GBP',
    officialMinimumLabel: '£1,483/month (London) or £1,136/month (Outside London) up to 9 months + 1st Year Unpaid Tuition',
    officialMinimumNote:
      'Updated UKVI maintenance thresholds: £13,347 (9 months × £1,483) for courses in London or £10,224 (9 months × £1,136) outside London, plus full remaining first-year tuition shown on CAS.',
    practicalLivingEstimateNote:
      'Practical London living costs including private studio/ensuite rent frequently exceed the statutory £1,483/month baseline; allow extra buffer for utilities and deposits.',
    acceptedDocuments: [
      'Personal bank account or parent/legal guardian bank statement (regulated financial institution)',
      'Official regulated student loan confirmation letter (held in student’s name or unconditional)',
      'Official financial sponsorship letter from UKVI-recognized government, international agency, or university',
    ],
    holdingPeriodRule:
      'Cash funds must sit continuously in the account for at least 28 consecutive days ending no more than 31 days before the visa application date.',
    sponsorRules:
      'Only the student, spouse/partner, parents/legal guardians (with birth certificate + consent letter), or official government/university sponsors are permitted.',
    officialSourceUrl: 'https://www.gov.uk/student-visa/money',
    effectiveDate: '2025-01-02',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-ca',
    countryId: 'CA',
    schemeName: 'IRCC Study Permit Proof of Financial Support',
    officialMinimumAmount: 20635,
    currency: 'CAD',
    officialMinimumLabel: 'CA$20,635 Living Expense Minimum (1st Year, outside Quebec) + 1st-Year Tuition + Travel',
    officialMinimumNote:
      'IRCC requires CA$20,635 for a single applicant outside Quebec (indexed annually to 75% of LICO) plus full 1st-year tuition and return transportation.',
    practicalLivingEstimateNote:
      'Major hubs (Toronto, Vancouver) typically require CAD $1,800–$2,600/month in actual rent and food outlays; check Quebec MIFI CAQ thresholds separately for Montreal.',
    acceptedDocuments: [
      'Canadian bank account / Guaranteed Investment Certificate (GIC) from a participating CDIC bank',
      'Proof of student/education loan from a bank',
      'Past 4 months of bank statements',
      'Official tuition fee payment receipts + scholarship/assistantship letters',
    ],
    holdingPeriodRule:
      'IRCC requires 4 months of bank statement history and liquid, unencumbered access to declared living funds.',
    sponsorRules:
      'Self, parents, or close family sponsors with income/tax returns and signed letters of financial support; GIC held strictly in student’s own name.',
    officialSourceUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-au',
    countryId: 'AU',
    schemeName: 'Department of Home Affairs Subclass 500 Financial Capacity',
    officialMinimumAmount: 29710,
    currency: 'AUD',
    officialMinimumLabel: 'AU$29,710/year Living Costs (Single Student) + 1st-Year Tuition + ~AU$2,000 Travel',
    officialMinimumNote:
      'Statutory Subclass 500 living capacity requirement for 12 months is AU$29,710 for the primary student (higher if bringing spouse/dependents), plus 1st-year tuition minus any prepaid deposit.',
    practicalLivingEstimateNote:
      'Sydney and Melbourne central accommodation costs can place practical monthly budgets at AU$2,400–AU$3,300/month.',
    acceptedDocuments: [
      'Genuine access cash deposits in regulated bank accounts or term deposits',
      'Approved education loan from a government or regulated financial institution',
      'Annual income option (parental/partner income threshold verified by official tax assessments)',
      'Scholarship or government sponsorship letter',
    ],
    holdingPeriodRule:
      'Home Affairs assesses genuine access; recent lump-sum deposits require verifiable origin (property sale, matured FD, salary history).',
    sponsorRules:
      'Self, spouse/de facto partner, or parents/close family (or annual family income route where eligible).',
    officialSourceUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500#Eligibility',
    effectiveDate: '2025-05-10',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-de',
    countryId: 'DE',
    schemeName: 'German Blocked Account (Sperrkonto) — BAföG Reference Rate',
    officialMinimumAmount: 11904,
    currency: 'EUR',
    officialMinimumLabel: '€11,904/year (€992/month locked withdrawal limit)',
    officialMinimumNote:
      'Federal Foreign Office statutory proof of subsistence for 12 months is €11,904 (€992/month), plus applicable university semester/tuition fees if non-zero.',
    practicalLivingEstimateNote:
      'Munich, Hamburg, and Frankfurt shared flats regularly require €1,050–€1,450/month; smaller university towns can fit closer to the €992 statutory floor.',
    acceptedDocuments: [
      'Confirmation of a Blocked Account (Sperrkonto) holding €11,904 with monthly €992 cap',
      'Formal Obligation Letter (Verpflichtungserklärung) signed at an Ausländerbehörde by a German resident sponsor',
      'Official scholarship award letter (e.g., DAAD, Erasmus+, state ministry) meeting ≥ €992/month',
    ],
    holdingPeriodRule:
      'Full annual sum (€11,904) must be credited into the Sperrkonto before the embassy visa appointment.',
    sponsorRules:
      'Parents may fund the student’s Sperrkonto from abroad, or a resident in Germany may execute an official Verpflichtungserklärung.',
    officialSourceUrl: 'https://www.auswaertiges-amt.de/en/sperrkonto/388600',
    effectiveDate: '2024-09-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-fr',
    countryId: 'FR',
    schemeName: 'France-Visas Student Maintenance Requirement',
    officialMinimumAmount: 7380,
    currency: 'EUR',
    officialMinimumLabel: '€615/month Minimum (€7,380/year) + Tuition Fees',
    officialMinimumNote:
      'French consular minimum subsistence threshold is €615 net per month (matching CROUS reference), excluding tuition or housing already prepaid.',
    practicalLivingEstimateNote:
      'Outside subsidized CROUS dormitories, Paris private housing generally brings real living costs to €1,150–€1,700/month.',
    acceptedDocuments: [
      'Irrevocable bank transfer commitment / blocked deposit showing €615/month availability',
      'Sponsor financial undertaking + last 3 months bank statements and pay slips/tax returns',
      'Official French government, EU, or home-country scholarship attestation',
    ],
    holdingPeriodRule:
      'Consulates examine 3 months of recent statements to verify recurring income or seasoned funds.',
    sponsorRules:
      'Parents, close family members, or official scholarship bodies with proof of identity and tax/income documentation.',
    officialSourceUrl: 'https://www.campusfrance.org/en/the-long-stay-visa-for-studies',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-ie',
    countryId: 'IE',
    schemeName: 'Irish Immigration Service Delivery (ISD) Financial Threshold',
    officialMinimumAmount: 10000,
    currency: 'EUR',
    officialMinimumLabel: '€10,000/year Living Minimum (+ Full Course Tuition if >1 Year)',
    officialMinimumNote:
      'Non-EEA visa-required students entering degree courses of 1+ years must show immediate access to €10,000 for living costs in addition to full first-year tuition (paid/evidenced).',
    practicalLivingEstimateNote:
      'Dublin room rentals often push practical student living expenses to €1,250–€1,750/month; Galway and Cork are moderately lower.',
    acceptedDocuments: [
      'Personal or sponsor bank statements covering at least 6 months prior to application',
      'University receipt confirming tuition fee payment (minimum €6,000 or full fee as required)',
      'Education bond / approved loan disbursement confirmation where allowed by local embassy',
    ],
    holdingPeriodRule:
      'Strict 6-month continuous bank statement trail required; any large recent lump-sum deposit must be documented.',
    sponsorRules:
      'Self, parents, or close relatives (maximum 2–3 sponsors typically) providing sworn affidavit, ID, income tax, and 6-month bank statements.',
    officialSourceUrl: 'https://www.irishimmigration.ie/coming-to-study-in-ireland/what-are-my-study-visa-options/how-to-apply-for-long-term-study-visa/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-nz',
    countryId: 'NZ',
    schemeName: 'Immigration New Zealand (INZ) Living Maintenance Norm',
    officialMinimumAmount: 20000,
    currency: 'NZD',
    officialMinimumLabel: 'NZ$20,000/year Tertiary Minimum (or NZ$1,667/month) + Full 1st-Year Tuition',
    officialMinimumNote:
      'Tertiary students staying 1 academic year or longer must evidence NZ$20,000 per year for maintenance (less prepaid accommodation) plus return airfare funds and full 1st-year tuition.',
    practicalLivingEstimateNote:
      'Auckland shared living typically runs NZ$1,900–NZ$2,600/month; Dunedin and Wellington student flats can be somewhat lower.',
    acceptedDocuments: [
      'Student or parent bank statements (3–6 months history) or INZ-approved Education Loan',
      'Official FTS (Funds Transfer Scheme) account for eligible countries',
      'Scholarship guarantee or INZ Form 1014 Financial Undertaking by an eligible sponsor',
    ],
    holdingPeriodRule:
      'INZ checks source-of-funds history over 3–6 months or via mandatory FTS staged release in designated markets.',
    sponsorRules:
      'Self, parents, or eligible guarantor submitting INZ Financial Undertaking Form 1014.',
    officialSourceUrl: 'https://www.immigration.govt.nz/new-zealand-visas/preparing-a-visa-application/financial-support/evidence-you-have-enough-money-to-live-on',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-nl',
    countryId: 'NL',
    schemeName: 'IND Study Residence Permit Monthly Norm',
    officialMinimumAmount: 14616,
    currency: 'EUR',
    officialMinimumLabel: 'Approx. €1,218+/month (€14,616/year) — Paid via Sponsor University',
    officialMinimumNote:
      'IND updates the statutory student living norm semi-annually; universities collect the annual living deposit (+ tuition) and refund the living portion into your Dutch bank account after arrival.',
    practicalLivingEstimateNote:
      'Amsterdam and Delft private student rooms frequently cost €750–€1,200/month alone, making €1,350–€1,750/month realistic.',
    acceptedDocuments: [
      'Wire transfer of statutory living sum + tuition to host Dutch university immigration escrow',
      'Verified personal bank statement in student’s own name (only where host university accepts bank proof instead of transfer)',
      'Recognized scholarship award letter (e.g., NL Scholarship, Erasmus+, Orange Knowledge)',
    ],
    holdingPeriodRule:
      'Transferred funds are held by the university IND sponsor or verified immediately prior to TEV submission.',
    sponsorRules:
      'IND requires funds transferred directly into university custody or held in the student’s own accessible bank account (sponsor letters alone are not accepted by IND).',
    officialSourceUrl: 'https://ind.nl/en/required-amounts-income-requirements#application-for-residence-permit-for-study',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-it',
    countryId: 'IT',
    schemeName: 'Italian Consular Study Subsistence Reference (INPS Social Allowance)',
    officialMinimumAmount: 6079,
    currency: 'EUR',
    officialMinimumLabel: 'Approx. €467.65/month × 13 (~€6,079/year) + Tuition & Return Ticket',
    officialMinimumNote:
      'Italian embassies apply the statutory annual INPS minimum social allowance benchmark (~€6,079–€7,000/year depending on consular exchange rounding) plus confirmed accommodation and return travel.',
    practicalLivingEstimateNote:
      'Milan and Rome cost significantly more than the consular floor — expect €1,000–€1,550/month; regional DSU scholarships can dramatically reduce rent/meals.',
    acceptedDocuments: [
      'Personal or family bank statements covering 3–6 months + sponsor guarantee letter',
      'Official Italian DSU regional scholarship / MAECI / Invest Your Talent award letter',
      'Confirmed lease, university hall reservation, or host declaration',
    ],
    holdingPeriodRule:
      'Consulates commonly ask for 3–6 months of transaction history matching regular family income.',
    sponsorRules:
      'Parents/immediate relatives permitted with notarized/apostilled financial affidavit and income documentation.',
    officialSourceUrl: 'https://www.studiare-in-italia.it/studentistranieri/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-es',
    countryId: 'ES',
    schemeName: 'Spanish IPREM 100% Student Subsistence Standard',
    officialMinimumAmount: 7200,
    currency: 'EUR',
    officialMinimumLabel: '100% of IPREM (~€600/month = €7,200/year) + Tuition & Return Travel',
    officialMinimumNote:
      'Spanish Immigration Regulations require 100% of the monthly IPREM indicator (€600/month = €7,200/year) unless full room and board are officially prepaid (reducing requirement by up to 50%).',
    practicalLivingEstimateNote:
      'Madrid and Barcelona living budgets average €1,100–€1,550/month; smaller university cities (Valencia, Salamanca, Granada) sit closer to €850–€1,100/month.',
    acceptedDocuments: [
      'Personal or parent bank statements covering 3–6 months with official stamp/translation',
      'Notarized parental financial commitment letter + income/tax filings',
      'Official scholarship or grant confirmation covering ≥ 100% IPREM',
    ],
    holdingPeriodRule:
      'Consulates verify steady balances over the preceding 3–6 months.',
    sponsorRules:
      'Self, parents, or legal guardians (notarized and apostilled commitment letter where required by local Spanish Consulate).',
    officialSourceUrl: 'https://www.inclusion.gob.es/web/migraciones/w/estancia-por-estudios',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-jp',
    countryId: 'JP',
    schemeName: 'Immigration Services Agency (ISA) COE Financial Capability Proof',
    officialMinimumAmount: 2000000,
    currency: 'JPY',
    officialMinimumLabel: 'Approx. JPY 1.8M–2.4M/year Equivalent (Tuition + Living Balance)',
    officialMinimumNote:
      'ISA evaluates COE financial capacity per university and region; national universities typically require a bank balance letter covering 1st-year tuition plus ~JPY 1.2M–1.5M annual living costs (often ~JPY 2.0M total).',
    practicalLivingEstimateNote:
      'Tokyo private rooms average JPY 135,000–195,000/month total living cost; Kyoto and public university dormitories are substantially cheaper.',
    acceptedDocuments: [
      'Official Bank Balance Certificate (dated within 3 months)',
      'Financial Supporter’s Letter of Sponsorship, Employment Certificate, and Income/Tax Certificate (3 years in designated nationalities)',
      'MEXT, JASSO, or institutional full-scholarship certificate',
    ],
    holdingPeriodRule:
      'Balance certificate + 6-month passbook/transaction log for applicants from designated COE scrutiny countries.',
    sponsorRules:
      'Self, parents, or close relatives supporting via formal Declaration of Financial Support + tax/income records.',
    officialSourceUrl: 'https://www.studyinjapan.go.jp/en/planning/by-style/entry-procedures/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-kr',
    countryId: 'KR',
    schemeName: 'Ministry of Justice (Korea) D-2 Visa Financial Threshold',
    officialMinimumAmount: null,
    currency: 'USD',
    officialMinimumLabel: 'USD $20,000 Equivalent (Seoul/Metro) or $16,000 Equivalent (Non-Metro Region)',
    officialMinimumNote:
      'Korea MOJ standard requires bank balance equivalent to USD $20,000 for universities in the Seoul Metropolitan Area (or USD $16,000 in non-metropolitan provinces); lower/waived amounts apply for GKS/full scholarship holders.',
    practicalLivingEstimateNote:
      'Seoul living expenses average KRW 1.2M–1.8M/month depending on dormitory placement vs studio (officetel/one-room) lease deposits.',
    acceptedDocuments: [
      'Original Bank Balance Certificate issued within 30 days in student’s or parent’s name',
      'Official Global Korea Scholarship (GKS) or university full-tuition + stipend award',
      'Apostilled/consularized sponsor relationship proof (birth/family register) if using parents’ account',
    ],
    holdingPeriodRule:
      'Certificate must be issued within 30 days of submission; several embassies require freeze/deposit verification for 3–6 months.',
    sponsorRules:
      'Student or parents only (some Korean universities accept only the student’s own bank certificate for COE issuance).',
    officialSourceUrl: 'https://www.studyinkorea.go.kr/ko/plan/visa.do',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-ae',
    countryId: 'AE',
    schemeName: 'UAE University Sponsorship & Financial Undertaking',
    officialMinimumAmount: null,
    currency: 'AED',
    officialMinimumLabel: 'University Tuition Deposit + Sponsorship Guarantee (varies by Emirate)',
    officialMinimumNote:
      'UAE 1-year Student Residence Visas are sponsored directly by your CAA-accredited university upon paying tuition/visa deposits; Golden Visa (5/10-yr) eligibility is merit-based rather than blocked-deposit based.',
    practicalLivingEstimateNote:
      'Abu Dhabi and Dubai campus housing and daily costs average AED 4,500–7,500/month.',
    acceptedDocuments: [
      'University official tuition & visa fee payment receipt',
      'Full scholarship / assistantship letter (e.g., Khalifa University graduate fellowships)',
      'Parent UAE residence visa sponsorship (where parent sponsors dependent student directly)',
    ],
    holdingPeriodRule:
      'No federal blocked bank account mandate; tuition/visa deposit settled prior to Entry Permit issuance.',
    sponsorRules:
      'Accredited UAE university sponsor or UAE-resident parent (if eligible).',
    officialSourceUrl: 'https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-studying-in-the-uae',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-sg',
    countryId: 'SG',
    schemeName: 'ICA Student’s Pass (SOLAR) Financial Ability Verification',
    officialMinimumAmount: null,
    currency: 'SGD',
    officialMinimumLabel: 'University Tuition + Living Capability (Institution/Nationality Specific)',
    officialMinimumNote:
      'Singapore Autonomous Universities (NUS, NTU, SMU) generally do not require a separate ICA fixed bank deposit, though visa-required nationalities or private EduTrust schools may be asked by ICA for liquid bank proof (~S$30,000+ equivalent).',
    practicalLivingEstimateNote:
      'On-campus halls keep living expenses near S$1,200–S$1,650/month; private off-campus rooms in Singapore push monthly costs to S$1,900–S$2,900.',
    acceptedDocuments: [
      'Fixed deposit or savings bank statement in student’s or parents’ names (English/notarized translation)',
      'University financial aid, MOE Tuition Grant, or full scholarship award letter',
      'Signed parental financial sponsorship letter',
    ],
    holdingPeriodRule:
      'When requested by ICA, bank statements must show recent liquid availability (issued within 1–3 months).',
    sponsorRules:
      'Self, parents, or official institutional/government sponsors.',
    officialSourceUrl: 'https://www.ica.gov.sg/reside/STP/apply',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-my',
    countryId: 'MY',
    schemeName: 'EMGS Student Pass Tuition & Financial Proof',
    officialMinimumAmount: null,
    currency: 'MYR',
    officialMinimumLabel: 'First-Year Tuition Deposit + Monthly Living Proof (~MYR 1,500–2,000/mo)',
    officialMinimumNote:
      'EMGS processes university-submitted Student Pass applications where institutional admission, EMGS fee/insurance payment, and financial capability (or university personal bond deposit) satisfy immigration rules.',
    practicalLivingEstimateNote:
      'Kuala Lumpur and Subang Jaya offer very accessible student costs (approx. MYR 1,800–2,900/month including room, food, and MRT/LRT transit).',
    acceptedDocuments: [
      'University tuition payment receipt & institution personal bond guarantee',
      'Sponsor/parent 3-month bank statements or scholarship award confirmation',
      'EMGS medical & insurance payment confirmation',
    ],
    holdingPeriodRule:
      'Most institutions request 3 months of bank statements prior to VAL submission.',
    sponsorRules:
      'Self, parents, or government/institutional scholarship bodies.',
    officialSourceUrl: 'https://educationmalaysia.gov.my/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-cn',
    countryId: 'CN',
    schemeName: 'JW202 / X1 Self-Funded Financial Guarantee Standard',
    officialMinimumAmount: 2500,
    currency: 'USD',
    officialMinimumLabel: 'Approx. USD $2,500+/year Consular Floor (or Full University CoA; Exempt with CSC JW201)',
    officialMinimumNote:
      'Self-funded X1 applicants present JW202 plus liquid financial guarantee matching annual tuition and living costs (embassies often check ≥ $2,500 USD per year of study or full program fee); CSC JW201 holders are exempt.',
    practicalLivingEstimateNote:
      'Dormitories on Beijing/Shanghai campuses reduce monthly outlays to CNY 3,500–6,500/month; off-campus apartments cost more.',
    acceptedDocuments: [
      'Bank deposit certificate / frozen deposit covering tuition + living for 1 academic year',
      'Chinese Government Scholarship (CSC) JW201 form & award notice',
      'Sponsor financial undertaking + employment/income verification',
    ],
    holdingPeriodRule:
      'Often held/frozen until visa issuance or verified within 3 months of JW202 application.',
    sponsorRules:
      'Self, parents, or official scholarship bodies (CSC, Confucius Institute, municipal awards).',
    officialSourceUrl: 'https://www.campuschina.org/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-ru',
    countryId: 'RU',
    schemeName: 'Russian University Admission Tuition & Subsistence Confirmation',
    officialMinimumAmount: null,
    currency: 'RUB',
    officialMinimumLabel: 'First-Semester/Year Tuition Invoice + Proof of Living Means (Exempt under Open Doors / Govt Quota)',
    officialMinimumNote:
      'Invitation issuance depends on tuition contract payment (or Russian Government Quota certificate) plus declared monthly living support; specific embassies verify minimum bank balance.',
    practicalLivingEstimateNote:
      'Moscow and St. Petersburg university dormitories are low-cost; private rentals place total monthly expenses at RUB 45,000–90,000/month.',
    acceptedDocuments: [
      'Signed university tuition contract & payment confirmation',
      'Russian Government Scholarship / Open Doors quota allocation letter',
      'Bank balance statement where requested by issuing consulate',
    ],
    holdingPeriodRule:
      'Checked at tuition contract signing and/or consular filing.',
    sponsorRules:
      'Self, family sponsors, or Russian Federation state scholarship.',
    officialSourceUrl: 'https://education-in-russia.com/',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-se',
    countryId: 'SE',
    schemeName: 'Migrationsverket Monthly Subsistence Requirement',
    officialMinimumAmount: 10584,
    currency: 'SEK',
    officialMinimumLabel: 'SEK 10,584/month (SEK 105,840 for 10-month year) + 1st Tuition Instalment Paid',
    officialMinimumNote:
      'Swedish Migration Agency requires SEK 10,584 per month for the full permit period applied for, plus proof that the first tuition fee instalment has already been paid (exempt for EU/EEA/Swiss and SI Scholars).',
    practicalLivingEstimateNote:
      'Stockholm and Lund student housing ranges keep realistic living budgets near SEK 10,500–13,500/month.',
    acceptedDocuments: [
      'Bank account statement strictly in the applicant’s own name (issued shortly before filing, unencumbered funds)',
      'Official Swedish Institute (SI) or government scholarship/stipend certificate',
      'University receipt confirming payment of first tuition instalment',
    ],
    holdingPeriodRule:
      'Migrationsverket checks balance history and requires funds to be held directly in the student’s personal bank account (not a third-party sponsor account).',
    sponsorRules:
      'Strict rule: funds MUST be in the applicant’s own sole or primary bank account; third-party family sponsor letters without transfer to student’s account are rejected.',
    officialSourceUrl: 'https://www.migrationsverket.se/English/Private-individuals/Studying-in-Sweden/Higher-education.html',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  {
    id: 'pof-ch',
    countryId: 'CH',
    schemeName: 'Cantonal Swiss Study Maintenance Requirement',
    officialMinimumAmount: 21000,
    currency: 'CHF',
    officialMinimumLabel: 'Approx. CHF 21,000/year (~CHF 1,750/month) in Approved Bank',
    officialMinimumNote:
      'Swiss cantons (e.g., Zurich, Vaud/Lausanne) mandate CHF 21,000/year (or equivalent) held in a Swiss bank or FINMA-recognized international bank with a Swiss branch for non-EU/EFTA students.',
    practicalLivingEstimateNote:
      'Zurich and Lausanne rank among Europe’s highest-cost cities: practical monthly expenses typically total CHF 1,850–2,450/month including mandatory LAMal health insurance.',
    acceptedDocuments: [
      'Bank certificate in the student’s own name from a Swiss bank or bank regulated in Switzerland (FINMA-supervised)',
      'Official Swiss Government Excellence Scholarship or ETH/EPFL doctoral/fellowship salary contract',
      'Canton-approved guarantor declaration (accepted only by select cantons where guarantor resides in Switzerland)',
    ],
    holdingPeriodRule:
      'Funds must be verifiable immediately upon visa submission and maintained upon annual B-permit renewal.',
    sponsorRules:
      'Most Swiss cantons insist the CHF 21,000 balance sits directly in the student’s own eligible bank account unless backed by a Swiss-resident guarantor.',
    officialSourceUrl: 'https://www.swissuniversities.ch/en/topics/studying/studying-in-switzerland',
    effectiveDate: '2026-01-01',
    lastCheckedDate: '2026-12-01',
    verificationStatus: 'OFFICIALLY_VERIFIED',
  },
  ...TIER_2_BATCH_1_PROOF_OF_FUNDS,
  ...TIER_2_BATCH_2_PROOF_OF_FUNDS,
];

export const PROOF_OF_FUNDS_BY_COUNTRY_ID: Record<string, ProofOfFundsRecord> = Object.fromEntries(
  PROOF_OF_FUNDS_RECORDS.map((r) => [r.countryId, r])
);
