export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface GscPageSeoOverride {
  path: string;
  title: string;
  description: string;
  h1?: string;
  quickAnswerLabel: string;
  quickAnswer: string;
  faqs: [SeoFaqItem, SeoFaqItem, SeoFaqItem];
}

export const GSC_SEO_OVERRIDES: Record<string, GscPageSeoOverride> = {
  /* =========================================================================
   * SCHOLARSHIPS (7)
   * ========================================================================= */
  '/scholarships/mauritius-africa-scholarship-scheme-mass': {
    path: '/scholarships/mauritius-africa-scholarship-scheme-mass',
    title: 'MASS Scholarship 2026: Stipend, Eligibility & How to Apply',
    description:
      'Mauritius-Africa Scholarship (MASS) 2026: full tuition, MUR 16,500/mo stipend & return flights. Check AU/Commonwealth eligibility and April 30 deadline.',
    h1: 'Mauritius-Africa Scholarship Scheme (MASS) 2026: Stipend & Eligibility',
    quickAnswerLabel: 'Quick Answer — MASS Scholarship 2026',
    quickAnswer:
      'The Mauritius-Africa Scholarship Scheme (MASS) is a fully funded Government of Mauritius award for African Union and African Commonwealth citizens pursuing Bachelor’s, Master’s, or MPhil/PhD degrees at public Mauritian universities. It covers tuition up to MUR 100,000/year (AU) or MUR 160,000/year (SADC), a MUR 16,500 monthly stipend, healthcare, and return airfare. Annual deadline: April 30.',
    faqs: [
      {
        question: 'What is the Mauritius-Africa Scholarship Scheme (MASS) eligibility criteria?',
        answer:
          'Applicants must be citizens of African Union (AU) or African Commonwealth member states, meet host university entry rules, and be under 26 (Undergraduate), under 35 (Master’s), or under 40 (MPhil/PhD). Candidates must also obtain an official Nomination Stamp from their home country’s Nominating Agency (Ministry of Education) before the April 30 annual cutoff.',
      },
      {
        question: 'Is MASS a fully funded government scholarship for international students?',
        answer:
          'Yes. Funded by the Government of Mauritius Ministry of Education, MASS pays compulsory public university tuition (up to MUR 100,000/year for AU or MUR 160,000/year for SADC citizens), provides MUR 16,500/month (~USD 355) for living costs, covers free public hospital care, and funds return economy airfare on commencement and graduation.',
      },
      {
        question: 'How do you apply for the MASS scholarship at Mauritian universities?',
        answer:
          'First apply for admission to an eligible public higher-education institution such as the University of Mauritius (UoM) or University of Technology Mauritius (UTM). Then complete the official MASS application form on highereducationmauritius.com and submit it through your home country’s Nominating Agency, which endorses and forwards shortlisted applications between January and April 30.',
      },
    ],
  },
  '/scholarships/turkiye-burslari-turkish-government-scholarships': {
    path: '/scholarships/turkiye-burslari-turkish-government-scholarships',
    title: 'Türkiye Bursları 2026: Stipend, Flights, Dates & Eligibility',
    description:
      'Türkiye Bursları (Turkish Government Scholarship) 2026 covers tuition, flights, dorms & stipend. Check age/GPA eligibility and Jan 10–Feb 20 TBBS deadline.',
    h1: 'Türkiye Bursları (Turkish Government Scholarship) 2026 Guide',
    quickAnswerLabel: 'Quick Answer — Türkiye Bursları 2026',
    quickAnswer:
      'Türkiye Bursları (sometimes searched as Turkiye Bursalri or Turkey Burslari) is Türkiye’s flagship fully funded government scholarship administered by YTB. It covers 100% university tuition, free dormitory housing, a monthly stipend, Turkish General Health Insurance (GSS), one-year TÖMER Turkish language training, and round-trip flights. Applications run January 10–February 20 on TBBS.',
    faqs: [
      {
        question: 'Does Türkiye Bursları cover flights, housing, and a monthly stipend?',
        answer:
          'Yes. Türkiye Bursları covers full tuition waiver, one-off arrival and graduation return flight tickets, free state or university dormitory accommodation, Turkish General Health Insurance (GSS), a monthly stipend adjusted annually by YTB for Bachelor’s, Master’s, and PhD tiers, and a 1-year compulsory Turkish language course (TÖMER).',
      },
      {
        question: 'What is Türkiye Bursları eligibility for 2026–2027 applicants?',
        answer:
          'All non-Turkish citizens may apply (current Turkish citizens and dual Turkish nationals are ineligible). Minimum academic scores are 70% for Undergraduate, 75% for Master’s and PhD, and 90% for Medicine, Dentistry, and Pharmacy. Age limits are under 21 (UG), under 30 (Master’s), and under 35 (PhD). English-taught programmes require IELTS/TOEFL.',
      },
      {
        question: 'When is the Turkish Government Scholarship (TBBS) deadline?',
        answer:
          'The unified annual TBBS online application window on turkiyeburslari.gov.tr opens January 10 and closes February 20. One single free application simultaneously handles both scholarship selection and admission placement across up to 12 university and department preferences (including METU, Koç, Boğaziçi, Bilkent, and ITU).',
      },
    ],
  },
  '/scholarships/moe-taiwan-scholarship': {
    path: '/scholarships/moe-taiwan-scholarship',
    title: 'MOE Taiwan Scholarship 2026–2027: Stipend, Rules & Deadlines',
    description:
      'MOE Taiwan Scholarship 2026–2027 pays NT$15k–20k/mo plus NT$40k/sem tuition. Check TECO application steps, language rules, and Feb 1–Mar 31 deadline window.',
    h1: 'MOE Taiwan Scholarship 2026–2027: Stipend, Rules & Deadlines',
    quickAnswerLabel: 'Quick Answer — MOE Taiwan Scholarship',
    quickAnswer:
      'The MOE Taiwan Scholarship Program, administered by Taiwan’s Ministry of Education through local TECO missions, provides NT$15,000/month (Undergraduate) or NT$20,000/month (Master’s and PhD) plus up to NT$40,000 per semester toward tuition and miscellaneous fees. Airfare and National Health Insurance are not included. Standard TECO applications run February 1–March 31 annually.',
    faqs: [
      {
        question: 'How much does the MOE Taiwan Scholarship 2026–2027 cover?',
        answer:
          'The Ministry of Education pays tuition and miscellaneous fees up to NT$40,000 per semester (balances above NT$40,000 are paid by the student or waived by host universities) plus a monthly stipend of NT$15,000 (Bachelor’s) or NT$20,000 (Master’s/PhD). Duration caps are 4 years (UG), 2 years (Master’s), and 4 years (PhD), with a 5-year cumulative limit.',
      },
      {
        question: 'What are the Taiwan Ministry of Education scholarship requirements?',
        answer:
          'Applicants must be foreign nationals (excluding R.O.C. nationals and Mainland China, Hong Kong, or Macau residents) holding a high school diploma or university degree with strong transcripts. Language rules require TOCFL Level 3+ for Mandarin-taught degrees or TOEFL/IELTS scores for all-English degree programmes.',
      },
      {
        question: 'How do I apply through TETO / TECO for the Taiwan scholarship?',
        answer:
          'Candidates must complete two separate steps between February 1 and March 31: apply directly for admission to accredited Taiwanese universities (such as NTU) and submit the MOE Taiwan Scholarship packet to the designated Taipei Economic and Cultural Office (TECO / TETO) serving their home country via taiwanscholarship.moe.gov.tw.',
      },
    ],
  },
  '/scholarships/stipendium-hungaricum-scholarship-hungary': {
    path: '/scholarships/stipendium-hungaricum-scholarship-hungary',
    title: 'Stipendium Hungaricum 2026: Stipend, Flights & How to Apply',
    description:
      'Stipendium Hungaricum 2026–2027 covers 100% tuition, dorm or HUF 40k/mo, plus HUF 43.7k–180k stipend. Flights are not covered. Apply via DreamApply by Jan 15.',
    h1: 'Stipendium Hungaricum 2026–2027: Stipend, Rules & Deadlines',
    quickAnswerLabel: 'Quick Answer — Stipendium Hungaricum 2026',
    quickAnswer:
      'Stipendium Hungaricum is Hungary’s fully funded bilateral government scholarship managed by the Tempus Public Foundation across 30+ universities. It covers 100% tuition, free dormitory housing (or HUF 40,000/month), medical coverage (TAJ plus up to HUF 65,000/year), and HUF 43,700–180,000 monthly stipends. Airfare is not included. Annual DreamApply deadline: January 15.',
    faqs: [
      {
        question: 'Does Stipendium Hungaricum cover flights to Hungary?',
        answer:
          'No. Stipendium Hungaricum covers 100% tuition, free dormitory accommodation (or HUF 40,000/month housing allowance), Hungarian TAJ health coverage plus supplementary insurance up to HUF 65,000/year, and monthly living stipends (HUF 43,700 UG/Master’s; HUF 140,000–180,000 PhD). Travel and flight tickets must be self-funded by the scholar.',
      },
      {
        question: 'How does the Stipendium Hungaricum Study Finder and application work?',
        answer:
          'Applicants browse eligible English- and Hungarian-taught programmes across 30+ participating Hungarian universities using the official programme finder at stipendiumhungaricum.hu. You must submit applications on both the DreamApply online portal and to your home country’s Sending Partner ministry or agency before January 15 (14:00 CET).',
      },
      {
        question: 'Who can study in Hungary under Stipendium Hungaricum?',
        answer:
          'Citizens of 90+ Sending Partner countries and territories across Asia, Africa, the Middle East, Latin America, and Europe with active bilateral agreements with Hungary may apply. Standard English requirements are CEFR B2–C1 (typically IELTS 5.5–6.5 or TOEFL iBT 72–90), alongside formal Sending Partner nomination.',
      },
    ],
  },
  '/scholarships/gates-cambridge-scholarships': {
    path: '/scholarships/gates-cambridge-scholarships',
    title: 'Gates Cambridge Scholarship 2026: Full Funding & Eligibility',
    description:
      'Gates Cambridge 2026 covers 100% Cambridge tuition, £21,000/yr stipend, flights & visa/IHS. Check eligibility, Oct/Dec/Jan deadlines, and funding criteria.',
    h1: 'Gates Cambridge Scholarship 2026: Full Funding & Eligibility',
    quickAnswerLabel: 'Quick Answer — Gates Cambridge 2026',
    quickAnswer:
      'Gates Cambridge is a fully funded postgraduate scholarship for non-UK citizens pursuing a full-time PhD, MLitt, or one-year Master’s course at the University of Cambridge. It pays 100% University Composition Fee, a £21,000/year maintenance stipend (2026–2027 baseline), return economy flights, UK Student Visa, and Immigration Health Surcharge (IHS).',
    faqs: [
      {
        question: 'What is Gates Cambridge eligibility for 2026–2027 applicants?',
        answer:
          'Citizens of any country outside the United Kingdom may apply for a full-time PhD, MLitt, or eligible one-year postgraduate degree at Cambridge. Selection weighs outstanding intellectual ability, leadership potential, commitment to improving others’ lives, and strong academic fit. Cambridge English standards typically require IELTS 7.5 overall or TOEFL iBT 110.',
      },
      {
        question: 'Does Gates Cambridge cover the full University of Cambridge tuition fee?',
        answer:
          'Yes. The scholarship covers 100% of the University Composition Fee, a £21,000/year maintenance allowance (pro-rata for courses under 12 months), economy arrival and departure airfare, inbound UK Student Visa and IHS costs, £500–£2,000 in academic development funding, and discretionary family allowances up to £11,604–£16,548.',
      },
      {
        question: 'When are the deadlines for fully funded UK Gates Cambridge awards?',
        answer:
          'Applications are submitted simultaneously with Cambridge admission via the Cambridge Applicant Portal. Deadlines are mid-October for US citizens resident in the USA, and either December 3 or January 7 (course-dependent) for all other international applicants. Verify exact programme cutoffs at gatescambridge.org.',
      },
    ],
  },
  '/scholarships/romanian-mfa-scholarships-for-foreign-citizens': {
    path: '/scholarships/romanian-mfa-scholarships-for-foreign-citizens',
    title: 'Romanian MFA Scholarship 2026: Full Tuition & How to Apply',
    description:
      'Romanian MFA Scholarship 2026 waives 100% tuition plus Romanian prep year, housing & €65–€85/mo stipend. Check non-EU eligibility and Dec–Mar portal deadline.',
    h1: 'Romanian MFA Scholarship 2026: Full Tuition & Eligibility',
    quickAnswerLabel: 'Quick Answer — Romanian MFA Scholarship',
    quickAnswer:
      'The Romanian Ministry of Foreign Affairs (MFA) Scholarship funds non-EU citizens for Bachelor’s, Master’s, and PhD degrees (excluding Medicine, Dentistry, and Pharmacy). It provides a 100% tuition waiver, a mandatory 1-year preparatory Romanian language course, subsidized dormitory housing, emergency healthcare, and a €65–€85/month equivalent stipend. Deadline: December–March.',
    faqs: [
      {
        question: 'Who is eligible for the MFA Romania scholarship in 2026?',
        answer:
          'Non-EU citizens worldwide holding a minimum 7/10 prior academic average may apply for Bachelor’s, Master’s, or PhD programmes at accredited Romanian universities. Note that Medicine, Dental Medicine, and Pharmacy are strictly excluded from Romanian MFA quota scholarships.',
      },
      {
        question: 'What language are study in Romania government scholarship degrees taught in?',
        answer:
          'Bachelor’s and Master’s programmes under the MFA scholarship are taught in Romanian to promote Romanian language and culture, so awardees receive a free 1-year preparatory Romanian language course before starting their degree. PhD tracks may be completed in English or French with supervisor approval.',
      },
      {
        question: 'When is the Romania MFA scholarship deadline and where do I apply?',
        answer:
          'Applications open annually between December and March through the official Study in Romania MFA portal (scholarships.studyinromania.gov.ro). Direct email or embassy paper submissions are replaced by the unified portal, which lists required diplomas, transcripts, birth certificate, and passport copies.',
      },
    ],
  },
  '/scholarships/global-korea-scholarship-gks': {
    path: '/scholarships/global-korea-scholarship-gks',
    title: 'Global Korea Scholarship (GKS) 2026: Rules, Stipend & Dates',
    description:
      'Global Korea Scholarship (GKS) 2026 pays full tuition, KRW 1M–1.5M/mo stipend, 1-yr Korean & airfare. Check GPA/age rules and Embassy or University deadlines.',
    h1: 'Global Korea Scholarship (GKS) 2026: Stipend & Eligibility',
    quickAnswerLabel: 'Quick Answer — Global Korea Scholarship (GKS)',
    quickAnswer:
      'The Global Korea Scholarship (GKS), run by NIIED under South Korea’s Ministry of Education, fully funds Undergraduate, Master’s, PhD, and research programmes. Benefits include 100% tuition, 1 year of Korean language training, KRW 1,000,000–1,500,000/month stipends, round-trip flights, NHIS health insurance, and TOPIK bonuses. Tracks: Embassy or University.',
    faqs: [
      {
        question: 'What are the GKS scholarship 2026 eligibility requirements?',
        answer:
          'Applicants must be citizens of GKS-invited partner countries, hold a CGPA of at least 80% (2.64/4.0, 2.80/4.3, 2.91/4.5, or 3.23/5.0) or rank in the top 20% of their class, and be under age 25 (GKS-U) or under 40 (GKS-G). Valid TOPIK or English scores (IELTS/TOEFL) earn 10% additional points.',
      },
      {
        question: 'What monthly stipend and benefits does the Korean government scholarship provide?',
        answer:
          'GKS covers 100% tuition, 1-year Korean language study (exempt for TOPIK Level 5–6 holders), round-trip economy airfare, Korean National Health Insurance (NHIS), a KRW 200,000 settlement grant, and monthly allowances of KRW 1,000,000 (UG) or KRW 1,150,000–1,500,000 (Master’s/PhD/Research), plus KRW 100,000/month for TOPIK 5–6.',
      },
      {
        question: 'When are the GKS study in South Korea application deadlines?',
        answer:
          'Applications run twice yearly via NIIED’s Study in Korea portal (studyinkorea.go.kr): GKS-G (Graduate) typically opens February–March, and GKS-U (Undergraduate) opens September–October. Candidates must choose either Embassy Track or University Track (including R-GKS regional STEM quotas), never both in the same cycle.',
      },
    ],
  },

  /* =========================================================================
   * UNIVERSITIES (8)
   * ========================================================================= */
  '/universities/american-university-in-cairo': {
    path: '/universities/american-university-in-cairo',
    title: 'AUC Fees 2026–2027: Tuition Per Credit, Aid & Requirements',
    description:
      'American University in Cairo (AUC) 2026 fees: $700/credit (Egyptian) & $735/credit (International) UG, grad rates, GPA/IELTS rules & scholarship deadlines.',
    h1: 'American University in Cairo (AUC) 2026 Tuition Fees & Admission',
    quickAnswerLabel: 'Quick Answer — AUC Tuition Fees 2026–2027',
    quickAnswer:
      'For 2026–2027, The American University in Cairo (AUC) charges US$700 per credit hour for Egyptian undergraduates (payable in USD or EGP equivalent) and US$735 per credit hour for international undergraduates (strictly in USD). Standard international Master’s tuition is US$735/credit. Annual total study and Cairo living costs range US$9,200–$22,700.',
    faqs: [
      {
        question: 'What are AUC tuition fees per semester for international and Egyptian students?',
        answer:
          'AUC bills per credit hour. Undergraduate rates are US$700/credit (Egyptian citizens, USD or EGP) and US$735/credit (international, USD only)—roughly US$8,820–$11,025 per 12–15 credit semester. Graduate 2026–2027 rates are US$627/credit (General Egyptian), US$733/credit (MBA/LLM Egyptian), US$938/credit (EMBA), and US$735/credit (international Master’s).',
      },
      {
        question: 'What are the AUC admission requirements for undergraduate and graduate entry?',
        answer:
          'AUC holds dual MSCHE (U.S.) and NAQAAE (Egypt) accreditation and conducts holistic admission reviews. Undergraduates need a competitive secondary diploma plus IELTS 6.0+ or TOEFL iBT 76+; graduate applicants typically need a GPA of 3.0+/4.0 and IELTS 6.5+ or TOEFL iBT 83+. Verify faculty-specific rules on aucegypt.edu/admissions.',
      },
      {
        question: 'How are AUC engineering fees calculated and when are aid deadlines?',
        answer:
          'AUC School of Sciences and Engineering courses follow the university’s published per-credit tuition structure (US$700/credit Egyptian; US$735/credit international) rather than a flat annual fee, so semester totals depend on registered laboratory and lecture credits. Fall financial aid and scholarship windows run December–March (early) and April–June (regular).',
      },
    ],
  },
  '/universities/unam-mexico': {
    path: '/universities/unam-mexico',
    title: 'UNAM Mexico 2026: Tuition Fees, Admission & Study in Mexico',
    description:
      'National Autonomous University of Mexico (UNAM) 2026 guide: symbolic public UG tuition, Posgrado fees, Jan–Feb Convocatoria dates & Ciudad Universitaria info.',
    h1: 'UNAM Mexico 2026: Tuition Fees, Admissions & Degree Guide',
    quickAnswerLabel: 'Quick Answer — UNAM University Mexico',
    quickAnswer:
      'The National Autonomous University of Mexico (UNAM), founded in 1551 on the UNESCO-listed Ciudad Universitaria campus in Mexico City, is Mexico’s largest public research university. Regular domestic undergraduate tuition is symbolic under its public charter, while international exchange and Posgrado fees vary by faculty. Mexico City living costs average MXN 12,900–25,400/month.',
    faqs: [
      {
        question: 'What are UNAM university tuition fees and costo semestre Universidad Nacional?',
        answer:
          'Under UNAM’s autonomous public charter, regular domestic Licenciatura (undergraduate) registration fees are symbolic rather than commercial tuition. However, international degree-seeking, Posgrado (Master’s/PhD), and visiting exchange students may incur faculty-specific administrative or CONAHCYT-linked charges—always confirm current figures on dgae.unam.mx and posgrado.unam.mx.',
      },
      {
        question: 'When are UNAM admission deadlines for undergraduate and Posgrado programmes?',
        answer:
          'UNAM’s main undergraduate Convocatoria opens January–February with competitive entrance examinations. Posgrado UNAM graduate admissions generally run January–April and August–October. Incoming international exchange nominations via DGECI close in April (Fall) and October (Spring).',
      },
      {
        question: 'Can international students study in Mexico in English at UNAM?',
        answer:
          'Instruction at UNAM is primarily in Spanish (typically requiring DELE or CELE B2–C1 proficiency), though selected modules in Engineering, Science, and graduate research are offered in English. International students can also explore AMEXCID Mexican Government Excellence Scholarships for Foreigners.',
      },
    ],
  },
  '/universities/mahidol-university': {
    path: '/universities/mahidol-university',
    title: "Mahidol University 2026: Tuition Fees, MUIC & Int'l Programs",
    description:
      'Mahidol University Thailand 2026: est. $5,700–$14,900/yr total cost, MUIC English programs, MHESI accreditation, Bangkok campus & international deadlines.',
    h1: 'Mahidol University 2026: Tuition Fees, MUIC & Admission Guide',
    quickAnswerLabel: 'Quick Answer — Mahidol University',
    quickAnswer:
      'Mahidol University (founded 1888) is an autonomous public research university in Nakhon Pathom and Bangkok accredited by Thailand’s MHESI. Renowned for public health, biomedical sciences, engineering, and Mahidol University International College (MUIC), its estimated total annual cost (tuition plus Bangkok living) ranges from US$5,700 to $14,900 (₹4.8L–₹12.6L INR).',
    faqs: [
      {
        question: 'What are Mahidol University tuition fees for international students in 2026?',
        answer:
          'Combined estimated tuition and Bangkok/Salaya living costs range between US$5,700 and $14,900 per year (with Bangkok student living averaging THB 17,700–35,000/month). Because credit fees differ sharply across faculties (Medicine, Public Health, Science, Engineering), verify exact programme schedules at graduate.mahidol.ac.th/inter/.',
      },
      {
        question: 'How do Mahidol University international program tuition fees work at MUIC?',
        answer:
          'Mahidol University International College (MUIC) delivers English-taught undergraduate liberal arts, business, and science degrees on the Salaya campus, billing tuition per trimester/credit. International students should confirm current per-credit Thai vs. foreign student schedules and English score cutoffs (IELTS/TOEFL) directly on MUIC’s official portal.',
      },
      {
        question: 'When are Mahidol University international admission windows?',
        answer:
          'Priority international applications for the Fall 2026/2027 intake typically run November–March for visa-requiring non-Thai applicants, with Spring intake windows opening August–October. Graduate programmes accept direct online submissions through the Faculty of Graduate Studies portal.',
      },
    ],
  },
  '/universities/lund-university': {
    path: '/universities/lund-university',
    title: 'Lund University 2026: Tuition, Programs & Sweden Study Visa',
    description:
      'Lund University Sweden 2026: free for EU/EEA, est. $23,600–$47,000/yr non-EU total, English Master’s tracks, UKÄ quality & Swedish residence permit rules.',
    h1: 'Lund University 2026: Tuition Fees, Programs & Admission',
    quickAnswerLabel: 'Quick Answer — Lund University Sweden',
    quickAnswer:
      'Lund University (founded 1666) is a public research university in southern Sweden accredited by the Swedish Higher Education Authority (UKÄ). It offers one of Scandinavia’s broadest English-taught Master’s portfolios. EU/EEA/Swiss students pay zero tuition; non-EU students have estimated total annual costs (tuition plus living) of US$23,600–$47,000.',
    faqs: [
      {
        question: 'How does studying in Sweden (studera i Sverige) at Lund work for EU vs. non-EU students?',
        answer:
          'EU/EEA and Swiss citizens pay €0 tuition at Lund University. Non-EU/EEA students pay published institutional tuition fees unless funded by the Swedish Institute Scholarships for Global Professionals (SISGP) or Lund University Global Scholarship. Lund monthly student living costs average SEK 7,550–10,650.',
      },
      {
        question: 'What Sweden study visa is required for international students at Lund University?',
        answer:
          'Non-EU/EEA citizens studying longer than 3 months require a Swedish Residence Permit for Higher Education Studies from Migrationsverket before travel. Current fees are SEK 1,500, and proof of funds requires SEK 10,584/month (SEK 105,840 for a 10-month academic year) plus the first paid tuition instalment.',
      },
      {
        question: 'When are Lund University international application deadlines for 2026–2027?',
        answer:
          'Sweden’s national university admissions portal schedules the priority international Autumn intake round between November and March (typically mid-January closing for Bachelor’s and Master’s). Verify exact subject-specific requirements and tuition schedules on lunduniversity.lu.se.',
      },
    ],
  },
  '/universities/charles-university': {
    path: '/universities/charles-university',
    title: 'Charles University Prague 2026: Fees, Programs & Czechia',
    description:
      'Charles University Prague 2026 guide: est. $7,000–$14,600/yr total cost, 17 faculties, English degrees, MŠMT/NAÚ accreditation & Czech study visa overview.',
    h1: 'Charles University Prague 2026: Tuition, Faculties & Admission',
    quickAnswerLabel: 'Quick Answer — Charles University Prague',
    quickAnswer:
      'Charles University (founded 1348) is Central Europe’s oldest university, comprising 17 faculties across Prague, Hradec Králové, and Plzeň accredited by Czechia’s MŠMT and NAÚ. Estimated total annual costs for international English-taught programmes (tuition plus Prague living of CZK 14,930–27,530/month) range from US$7,000 to $14,600.',
    faqs: [
      {
        question: 'What should international students know about Charles University Prague?',
        answer:
          'Charles University runs 17 autonomous faculties spanning Medicine, Sciences, Law, Humanities, and Economics. While Czech-taught public degrees are tuition-free under Czech law, English-taught degree programmes charge faculty-specific fees. Confirm exact annual schedules directly at cuni.cz/UKEN-364.html.',
      },
      {
        question: 'How does Charles University compare with technical universities in Czechia?',
        answer:
          'Charles University focuses on comprehensive research, Medicine, Law, Natural Sciences, and Economics, whereas Czech Technical University in Prague (CTU) specializes in Engineering, Architecture, and Computer Science. Masaryk University in Brno offers a strong regional alternative. All three are accredited under MŠMT and NAÚ.',
      },
      {
        question: 'What deadlines and funding options apply to study in Czechia?',
        answer:
          'Priority international applications for Fall 2026/2027 generally run November–March, though each faculty sets its own entrance exam and cutoff dates. Eligible developing-country applicants can also pursue Czech Government Scholarships (Development Cooperation) administered via MŠMT.',
      },
    ],
  },
  '/universities/nazarbayev-university': {
    path: '/universities/nazarbayev-university',
    title: 'Nazarbayev University 2026: Fees, Scholarships & Astana',
    description:
      'Nazarbayev University (NU) Astana 2026: English degrees, est. $11,300–$25,800/yr total cost, Abay Kunanbayev & merit grants, plus Kazakhstan study guide.',
    h1: 'Nazarbayev University (NU) 2026: Tuition, Grants & Admission',
    quickAnswerLabel: 'Quick Answer — Nazarbayev University Astana',
    quickAnswer:
      'Nazarbayev University (NU), founded in 2010 in Astana, Kazakhstan, is an autonomous English-medium research university offering global-partnered degrees in Engineering, Data Science, Medicine, and Public Policy. Estimated annual total cost (tuition plus Astana living of KZT 143,000–355,000/month) is US$11,300–$25,800 before Abay Kunanbayev or merit grants.',
    faqs: [
      {
        question: 'Where is Nazarbayev University located and how is it accredited?',
        answer:
          'Nazarbayev University operates a modern residential campus in Astana, Kazakhstan. It operates under an Autonomous NU Charter recognized by the Ministry of Science and Higher Education of Kazakhstan, delivering English-medium education in partnership with international research universities across Engineering, Medicine, Data Science, and Public Policy.',
      },
      {
        question: 'What tuition fees and scholarships are available at Nazarbayev University?',
        answer:
          'Unfunded estimated total annual expenses (tuition plus Astana living) range US$11,300–$25,800 (₹9.5L–₹21.8L INR). However, competitive international and domestic applicants are eligible for Kazakhstan State Scholarships, the Abay Kunanbayev Grant, and NU merit tuition waivers—check exact coverage on nu.edu.kz/admissions/tuition-and-fees.',
      },
      {
        question: 'When should international students apply to study in Kazakhstan at NU?',
        answer:
          'The priority international admission window for Fall 2026/2027 typically runs November–March (with rolling/late reviews for selected graduate tracks). English proficiency (IELTS/TOEFL) and standardized academic readiness scores (SAT/ACT/NUET where applicable) are assessed per degree school.',
      },
    ],
  },
  '/universities/korea-university-seoul': {
    path: '/universities/korea-university-seoul',
    title: 'Korea University 2026: Tuition, GKS & Study in South Korea',
    description:
      'Korea University (KU) Seoul 2026 guide: est. $9,200–$22,700/yr total cost, English SKY programs, GKS funding options & comparison notes vs peer universities.',
    h1: 'Korea University (KU) Seoul 2026: Fees, Programs & GKS Guide',
    quickAnswerLabel: 'Quick Answer — Korea University Seoul',
    quickAnswer:
      'Korea University (KU, founded 1905) is a prestigious private non-profit SKY research university in Seoul accredited by KCUE and South Korea’s Ministry of Education. Known for English-track degrees in Cybersecurity, AI, Business Analytics, and International Studies (GSIS), estimated annual total costs (tuition plus Seoul living) run US$9,200–$22,700.',
    faqs: [
      {
        question: 'How does studying in South Korea (studera i Sydkorea) work at Korea University?',
        answer:
          'Korea University admits international Bachelor’s, Master’s, and PhD students to English- and Korean-taught tracks. Seoul student living costs average ₩1,005,000–₩1,765,000/month. Admitted non-Korean nationals apply for a D-2 Student Visa; verify exact department tuition at graduate2.korea.ac.kr/gradeng/index.do.',
      },
      {
        question: 'How does Korea University compare with Seoul National University (SNU)?',
        answer:
          'Both Korea University (private non-profit) and Seoul National University (national public flagship) belong to South Korea’s elite SKY trio alongside Yonsei University. KU offers notable strength in Cybersecurity, Business Analytics, and GSIS English tracks, while SNU typically charges lower public-university baseline tuition and offers GSFS international fellowships.',
      },
      {
        question: 'Can I use the Global Korea Scholarship (GKS) at Korea University?',
        answer:
          'Yes. Global Korea Scholarship (GKS) is South Korea’s fully funded national programme (covering 100% tuition, 1 year of Korean language study, KRW 1M–1.5M/month stipend, and round-trip flights) via Embassy or University Tracks. Check NIIED’s Study in Korea portal for annual participating department lists.',
      },
    ],
  },
  '/universities/university-of-cambridge': {
    path: '/universities/university-of-cambridge',
    title: 'Cambridge Tuition Fees 2026: International Costs & Funding',
    description:
      'University of Cambridge 2026 overseas UG fees: £29,052–£70,554/yr plus College fees (INR ~₹37L–₹70.8L total/yr). Check UCAS Oct 15 & Gates Cambridge aid.',
    h1: 'University of Cambridge 2026 Tuition Fees & Admission Guide',
    quickAnswerLabel: 'Quick Answer — Cambridge International Tuition',
    quickAnswer:
      'For 2026–2027, University of Cambridge overseas undergraduate tuition ranges from £29,052/year (Group 1: Arts, Law, Economics) to £44,214/year (Group 4: Engineering, CS, NatSci) and £70,554/year (Medicine/VetMed), plus mandatory College fees of ~£11,500–£15,950/year. Estimated total annual cost is US$43,792–$83,736 (₹37.0L–₹70.8L INR).',
    faqs: [
      {
        question: 'What are University of Cambridge fees for international students in Indian rupees?',
        answer:
          'Combining University composition fees (£29,052–£70,554/year by subject group), mandatory annual College fees (~£11,500–£15,950/year), and living expenses, total annual estimated costs for international students span roughly US$43,792–$83,736—equivalent to approximately ₹37.0 lakhs to ₹70.8 lakhs INR per year. Always confirm live exchange rates.',
      },
      {
        question: 'Where can I check Cambridge Master of Finance and postgraduate fees?',
        answer:
          'Specialist postgraduate programmes such as the Master of Finance (MFin) and MBA carry distinct programme-level fees set by Cambridge Judge Business School rather than the undergraduate fee groups. Verify exact 2026–2027 postgraduate tuition, College fees, and deadlines on the official University of Cambridge Graduate Admissions portal.',
      },
      {
        question: 'What scholarships cover Cambridge tuition fees for overseas students?',
        answer:
          'Non-UK postgraduate applicants can apply for Gates Cambridge Scholarships (100% composition fee, £21,000/year stipend, airfare, visa & IHS), Chevening Scholarships, or Commonwealth Master’s & PhD Scholarships. Undergraduate UCAS deadline is October 15; Gates Cambridge closes mid-October (US) or December 3 / January 7 (International).',
      },
    ],
  },

  /* =========================================================================
   * COURSES (3)
   * ========================================================================= */
  '/courses/unimelb-master-of-business-administration': {
    path: '/courses/unimelb-master-of-business-administration',
    title: 'Melbourne MBA (MBS) 2026: Fees, GMAT & Indian Student Costs',
    description:
      'Melbourne Business School MBA 2026 guide: AUD $120,384 indicative total fee, ~695 GMAT benchmark, 12–24m format, Aug intake & Subclass 485 post-study work.',
    h1: 'Melbourne Business School MBA (2026): Tuition, GMAT & Visa',
    quickAnswerLabel: 'Quick Answer — MBA in Melbourne (MBS) 2026',
    quickAnswer:
      'The Melbourne Business School (MBS) MBA at the University of Melbourne costs an indicative AUD $120,384 total course fee (excluding OSHC) for 2026 international students. Offered full-time (12 months) or part-time (24 months) at Carlton Campus with an August intake, it lists a ~695 GMAT benchmark, 2+ years’ experience, and Subclass 485 PSW eligibility.',
    faqs: [
      {
        question: 'What are University of Melbourne MBA tuition fees for international and Indian students?',
        answer:
          'The 2026 indicative international total course fee for the MBS MBA is AUD $120,384 (excluding mandatory Overseas Student Health Cover). Indian and other international applicants should also budget Melbourne living costs of AU$2,090–AU$3,350/month and Australia’s Subclass 500 proof-of-funds benchmark of AU$29,710/year plus tuition.',
      },
      {
        question: 'What GMAT, work experience, and English scores does Melbourne Business School require?',
        answer:
          'MBS requires an accredited undergraduate degree, a minimum of 2+ years of professional work experience, a competitive GMAT (~695 recent cohort benchmark) or equivalent GRE, and English proficiency of IELTS Academic 7.0 overall (minimum 6.5 per band) or TOEFL iBT 102+ (minimum 24 writing).',
      },
      {
        question: 'What visa and post-study work rights apply after the Melbourne MBA?',
        answer:
          'Full-time international students apply for Australia’s Student Visa (Subclass 500, AU$1,600 fee), allowing 48 hours/fortnight work during teaching periods and unlimited hours during breaks. Graduates may qualify for up to 2–3 years under the Temporary Graduate (Subclass 485) post-study work visa.',
      },
    ],
  },
  '/courses/hse-msc-data-science': {
    path: '/courses/hse-msc-data-science',
    title: 'HSE MSc Data Science 2026: Tuition, Eligibility & Russia',
    description:
      'HSE University Moscow MSc Data Science 2026: 2-year English Master’s, September intake, math portfolio entry, official fee portal & Russian study comparison.',
    h1: 'HSE University MSc in Data Science (2026): Guide & Entry',
    quickAnswerLabel: 'Quick Answer — HSE MSc Data Science',
    quickAnswer:
      'HSE University’s Master of Science in Data Science (Moscow Main Campus, online or campus formats) is a 2-year English-taught Master’s degree with a September intake. Admission requires a Bachelor’s degree plus a mathematics/portfolio screening. Tuition follows HSE’s official fee schedule; Moscow student living averages ₽26,100–₽82,600/month.',
    faqs: [
      {
        question: 'What is the HSE Master of Data Science tuition fee and application requirement?',
        answer:
          'Exact annual programme fees are published on HSE University’s official schedule at hse.ru/en/ma/datascience/. International applicants need a recognized Bachelor’s degree, complete a mathematics and portfolio screening, and satisfy programme-specific English requirements (IELTS, TOEFL, or equivalent) ahead of the September intake.',
      },
      {
        question: 'How does HSE University compare with Lomonosov Moscow State University (MSU)?',
        answer:
          'Both HSE University (Higher School of Economics) and Lomonosov Moscow State University (MSU) are leading research universities in Moscow alongside ITMO University in St. Petersburg. HSE emphasizes English-taught quantitative, economics, and online/hybrid data science tracks, while MSU is Russia’s historic comprehensive classical university.',
      },
      {
        question: 'Are scholarships available to study in Russia for MSc Data Science?',
        answer:
          'Yes. Eligible international applicants can compete for the Russian Government Quota Scholarship and the Open Doors International Scholarship, which can cover tuition at participating Russian universities including HSE, MSU, and ITMO. Always verify official diplomatic and institutional deadlines before applying.',
      },
    ],
  },
  '/courses/unibo-msc-artificial-intelligence': {
    path: '/courses/unibo-msc-artificial-intelligence',
    title: 'University of Bologna MSc AI 2026: Career Value & MAECI Aid',
    description:
      'University of Bologna MSc AI (120 ECTS) 2026 guide: compare AI vs Digital Transformation tracks, English admission, official fees & MAECI Italy scholarships.',
    h1: 'University of Bologna MSc Artificial Intelligence (2026)',
    quickAnswerLabel: 'Quick Answer — UniBo MSc AI (120 ECTS)',
    quickAnswer:
      'The University of Bologna’s Second Cycle Degree in Artificial Intelligence (Laurea Magistrale, 2 years / 120 ECTS) is an English-taught September-intake Master’s requiring a CS, Engineering, Math, or Physics Bachelor’s. Compared to broader management/digital transformation degrees, MSc AI targets core technical ML/AI engineering roles. Bologna living averages €820–€1,280/month.',
    faqs: [
      {
        question: 'MSc in AI vs. MSc Digital Transformation (DTM) at Bologna: which suits your career goal?',
        answer:
          'We do not fabricate placement rankings or claim one degree guarantees faster hiring. Practically, UniBo’s 120-ECTS MSc in Artificial Intelligence demands deep math/programming ECTS and suits technical ML, robotics, and AI engineering tracks, whereas digital-transformation/management programmes fit broader business-IT strategy and consulting paths. Review both syllabi on unibo.it.',
      },
      {
        question: 'What do international students need to study in Italy at the University of Bologna?',
        answer:
          'Applicants need a first-cycle degree with required programming and mathematics ECTS credits plus programme-specific English proof (IELTS/TOEFL/equivalent). Bologna’s official course page (corsi.unibo.it/2cycle/ArtificialIntelligence) publishes annual income-adjusted tuition brackets, enrollment deadlines, and Italian pre-enrollment visa instructions.',
      },
      {
        question: 'Does the MAECI Italian Government Scholarship cover University of Bologna Master’s degrees?',
        answer:
          'Yes. International students applying to eligible English-taught Master’s degrees in Italy (including at University of Bologna, Politecnico di Milano, and Sapienza) can apply for MAECI Italian Government Scholarships via the Study in Italy portal alongside regional need-based aid (ER.GO) in Emilia-Romagna.',
      },
    ],
  },

  /* =========================================================================
   * COUNTRIES (6)
   * ========================================================================= */
  '/countries/germany': {
    path: '/countries/germany',
    title: 'Study in Germany 2026: €0 Tuition, €11,904 Blocked Account',
    description:
      'Study in Germany 2026: €0 public university tuition, €11,904/yr Sperrkonto blocked account, €75 Type D visa, APS rules, 140 full days work & 18-mo job seeker.',
    h1: 'Study in Germany 2026: Tuition-Free Universities & Visa Guide',
    quickAnswerLabel: 'Quick Answer — Study in Germany 2026',
    quickAnswer:
      'Most public universities in Germany charge €0 tuition for consecutive degrees (except Baden-Württemberg non-EU fees and specific universities), requiring only semester contributions (~€85–€350). Non-EU students apply for a Type D Visa (€75) with an €11,904/year (€992/month) blocked account (Sperrkonto), can work 140 full days/year, and get an 18-month job-seeker permit.',
    faqs: [
      {
        question: 'How much is the German blocked account (Sperrkonto) in 2026–2027?',
        answer:
          'For 2026–2027, Germany’s statutory blocked account (Sperrkonto) threshold is €11,904 per year, releasing €992 per month after arrival under § 16b AufenthG. The full amount must be deposited before your €75 Type D National Visa appointment unless waived by a qualifying full scholarship such as DAAD.',
      },
      {
        question: 'Are public universities in Germany really tuition-free for international students?',
        answer:
          'Yes across most German federal states, where consecutive Bachelor’s and Master’s programmes charge €0 tuition plus a ~€85–€350 semester contribution (often covering transit). Exceptions include €1,500/semester for non-EU students in Baden-Württemberg and specific institutional programmes. Check APS certificate requirements for India, China, and Vietnam.',
      },
      {
        question: 'What work rights and scholarships apply to study in Germany?',
        answer:
          'Non-EU students may work up to 140 full days or 280 half days per year (or up to 20 hours/week under updated residence rules), followed by an 18-month post-study job-seeker permit. Verified scholarships include DAAD EPOS, DAAD Study Scholarships, and the €300/month non-means-tested Deutschlandstipendium.',
      },
    ],
  },
  '/countries/netherlands': {
    path: '/countries/netherlands',
    title: 'Study in Netherlands 2026: Student Visa, Fees & Scholarships',
    description:
      'Netherlands 2026 guide: MVV/VVR IND visa (€228), €14,616/yr proof of funds, NL Scholarship, TU Delft tuition info, 16 hrs/wk work & 1-yr Zoekjaar permit.',
    h1: 'Study in the Netherlands 2026: Student Visa, Fees & Aid',
    quickAnswerLabel: 'Quick Answer — Study in the Netherlands 2026',
    quickAnswer:
      'To study in the Netherlands in 2026, non-EU/EEA students are sponsored by their host university via IND’s TEV (MVV + residence permit) procedure (€228 fee) with proof of funds around €1,218+/month (€14,616/year). EU students pay statutory fees; non-EU students pay institutional tuition. Work limit: 16 hours/week. Graduates qualify for a 1-year Orientation Year (Zoekjaar).',
    faqs: [
      {
        question: 'How does the Netherlands student visa (MVV / VVR) process work?',
        answer:
          'Dutch research universities act as recognized IND sponsors and file the combined MVV entry visa and residence permit (TEV) application on your behalf once admitted. The IND fee is €228, and living proof of funds is approximately €1,218+/month (€14,616/year), typically transferred to or verified through the sponsor university.',
      },
      {
        question: 'Is the Holland Scholarship (now NL Scholarship) available in 2026?',
        answer:
          'Yes. The former Holland Scholarship is now officially called the NL Scholarship (administered with Nuffic), supporting eligible non-EU/EEA applicants at participating Dutch universities. Top-tier institutions such as TU Delft also offer Justus & Louise van Effen Excellence Scholarships alongside Nuffic partner fellowships.',
      },
      {
        question: 'Where can I check TU Delft tuition fees and Dutch living costs?',
        answer:
          'EU/EEA/Swiss students pay the national statutory fee, while non-EU/EEA students pay institutional rates set per university (verify exact 2026 TU Delft faculty figures on our TU Delft profile and tuDelft.nl). Average monthly student living costs are €995–€1,535 in Delft and €1,210–€1,930 in Amsterdam.',
      },
    ],
  },
  '/countries/singapore': {
    path: '/countries/singapore',
    title: 'Study in Singapore 2026: Student Pass, Fees & ASEAN Awards',
    description:
      'Study in Singapore 2026: ICA Student’s Pass via SOLAR (S$45+S$60/90), MOE Tuition Grant, ASEAN & SINGA awards, 16 hrs/wk work & 1-year LTVP job-search pass.',
    h1: 'Study in Singapore 2026: Student’s Pass, Fees & Scholarships',
    quickAnswerLabel: 'Quick Answer — Study in Singapore 2026',
    quickAnswer:
      'International students accepted to full-time approved programmes in Singapore apply for an ICA Student’s Pass via the SOLAR portal (S$45 processing plus S$60/S$90 issuance fee). Autonomous University students may apply for the MOE Tuition Grant (carrying a 3-year work bond). Matriculated students can work 16 hrs/week in term; graduates may apply for a 1-year LTVP.',
    faqs: [
      {
        question: 'How do I apply for a Singapore study visa (Student’s Pass)?',
        answer:
          'Once admitted to an approved full-time course at NUS, NTU, SMU, or another accredited institution, your school registers you in ICA’s SOLAR (Student’s Pass Online Application & Registration) system. You submit eForm 16, pay S$45 processing plus S$60/S$90 issuance fees, and demonstrate tuition and living capability (Singapore averages S$1,180–S$2,590/month).',
      },
      {
        question: 'What is the ASEAN Undergraduate Scholarship and SINGA award in Singapore?',
        answer:
          'The ASEAN Undergraduate Scholarship supports eligible ASEAN citizens at NUS, NTU, and SMU. For PhD researchers across science and engineering, SINGA (Singapore International Graduate Award) offers fully funded doctoral training. International students at Autonomous Universities can also apply for the MOE Tuition Grant (3-year Singapore work bond).',
      },
      {
        question: 'Can international students work in Singapore during and after studying?',
        answer:
          'Full-time matriculated students at specified institutions may work up to 16 hours/week during term time and full-time during official vacations under Ministry of Manpower exemptions. Graduates of approved institutions can apply for a Long-Term Visit Pass (LTVP) for up to 1 year to seek skilled employment.',
      },
    ],
  },
  '/countries/sweden': {
    path: '/countries/sweden',
    title: 'Sweden Study Visa 2026: Residence Permit, Funds & Rules',
    description:
      'Sweden study visa 2026: Migrationsverket permit (SEK 1,500), SEK 10,584/mo proof of funds, no weekly work-hour cap, SISGP awards & 1-yr job-seeker permit.',
    h1: 'Sweden Study Visa 2026: Residence Permit & Cost Guide',
    quickAnswerLabel: 'Quick Answer — Sweden Study Visa 2026',
    quickAnswer:
      'Non-EU/EEA students studying in Sweden longer than 3 months require a Residence Permit for Higher Education Studies from Migrationsverket (SEK 1,500 fee) before arrival. Proof of funds is SEK 10,584/month (SEK 105,840 for 10 months) plus your first paid tuition instalment. There is no statutory weekly work-hour cap, and graduates get a 1-year job-seeker permit.',
    faqs: [
      {
        question: 'What are the Sweden residence permit requirements for India and non-EU applicants?',
        answer:
          'Indian and other non-EU/EEA students must hold unconditional admission, pay the first tuition instalment, pay the SEK 1,500 Migrationsverket fee, and show SEK 10,584/month (SEK 105,840 for a 10-month academic year) in liquid funds plus health insurance if studying under 1 year. Biometrics are taken at the Swedish embassy/VFS prior to travel.',
      },
      {
        question: 'Are EU students exempt from tuition fees in Sweden?',
        answer:
          'Yes. EU/EEA and Swiss citizens study tuition-free at Swedish public universities including Lund, KTH, and Uppsala, and PhD positions are generally salaried. Non-EU students pay tuition unless awarded the Swedish Institute Scholarships for Global Professionals (SISGP) or a university merit waiver.',
      },
      {
        question: 'Can you work while holding a study visa for Sweden?',
        answer:
          'Yes. Holders of a Swedish Residence Permit for Studies have no statutory limit on weekly working hours, provided satisfactory academic progress is maintained. After completing at least two terms of higher education in Sweden, graduates may apply for a 1-year residence permit to seek work or start a business.',
      },
    ],
  },
  '/countries/slovakia': {
    path: '/countries/slovakia',
    title: 'Slovakia Student Visa 2026: Requirements, Costs & SAIA NSP',
    description:
      'Slovakia student visa 2026: EU Directive 2016/801 study permit rules, Foreign Police & IOM guidance, Bratislava budget €470–€955/mo & SAIA NSP scholarships.',
    h1: 'Slovakia Student Visa 2026: Requirements, Living Costs & NSP',
    quickAnswerLabel: 'Quick Answer — Slovakia Student Visa 2026',
    quickAnswer:
      'Third-country nationals studying in Slovakia over 90 days require a national long-stay D visa or study residence permit under EU Directive 2016/801, coordinated via Slovakia’s Foreign Police and IOM Migration Information Centre. EU/EEA students often qualify for subsidized parity; non-EU students pay EUR tuition. Bratislava monthly student living costs average €470–€955.',
    faqs: [
      {
        question: 'How do you apply for a student visa in Slovakia for over 90 days?',
        answer:
          'Non-EU/EEA students admitted to accredited Slovak universities (such as Comenius University Bratislava or STU Bratislava) apply for a national Type D visa or temporary study residence permit with proof of admission, health insurance, accommodation, clean criminal record, and financial means through Slovak embassies, Foreign Police, and IOM Migration Information Centre guidance.',
      },
      {
        question: 'What is the SAIA National Scholarship Programme (NSP) of Slovakia?',
        answer:
          'The National Scholarship Programme of the Slovak Republic (NSP), administered by SAIA, supports international mobility for Master’s students, PhD candidates, university teachers, and researchers conducting study or research stays in Slovakia. Check eligible nationalities, monthly stipends, and biannual deadlines on the official NSP portal.',
      },
      {
        question: 'Can international students work during and after studying in Slovakia?',
        answer:
          'Under Slovakia’s transposition of EU Directive 2016/801, non-EU/EEA students with valid study residence may work part-time (typically 15–20 hours/week or subject to local labour registration) while keeping academic progress. Graduates may apply for a post-study job-seeking or business-creation residence permit (typically 9–12 months) before permit expiry.',
      },
    ],
  },
  '/countries/gibraltar': {
    path: '/countries/gibraltar',
    title: 'Study in Gibraltar 2026: Fees, Student Visa & Living Costs',
    description:
      'Study in Gibraltar 2026: £9,750–£13,500/yr tuition (GIP=GBP), £790–£1,180/mo living cost, CSRO student card, 20 hrs/wk work & employment permit options.',
    h1: 'Study in Gibraltar 2026: Tuition, Student Visa & Living Cost',
    quickAnswerLabel: 'Quick Answer — Study in Gibraltar 2026',
    quickAnswer:
      'International tuition at the University of Gibraltar benchmarks £9,750–£13,500/year (GIP is 1:1 with GBP £) for Bachelor’s, MBA, MSc Marine Science, and PhD degrees, with September and Jan/Feb intakes. Visa-required students obtain a Study Entry Visa and CSRO Civilian Registration Card, may work 20 hrs/week in term, and budget £790–£1,180/month living.',
    faqs: [
      {
        question: 'How do international students apply for a Gibraltar student visa?',
        answer:
          'Students accepted into a full-time programme at the University of Gibraltar apply for a Gibraltar Study Entry Visa (if visa-required by nationality) and a Gibraltar Student Civilian Registration Card through the Civil Status and Registration Office (CSRO), submitting proof of tuition payment, accommodation (e.g., Europa Suites), and private health insurance.',
      },
      {
        question: 'What is the cost of living for students in Gibraltar in 2026?',
        answer:
          'Gibraltar uses the Gibraltar Pound (GIP), pegged 1:1 to British Pounds (GBP £). Estimated student living costs near the Europa Point Campus average £790–£1,180 per month on top of £9,750–£13,500/year international tuition. Always confirm exact programme schedules on the University of Gibraltar Admissions Portal.',
      },
      {
        question: 'Can international students work during and after studying in Gibraltar?',
        answer:
          'Yes. Full-time University of Gibraltar degree students may work part-time up to 20 hours/week during academic term time and full-time during official vacations, subject to Department of Employment registration. After graduation, international students may seek skilled employer sponsorship registered with the Gibraltar Department of Employment.',
      },
    ],
  },
};

export function getGscSeoOverride(path: string): GscPageSeoOverride | undefined {
  const cleanPath = path.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  return GSC_SEO_OVERRIDES[cleanPath];
}

export const TRENDING_2026_GROUPS: Array<{
  heading: string;
  items: Array<{ to: string; label: string; meta: string }>;
}> = [
  {
    heading: 'Scholarships',
    items: [
      { to: '/scholarships/mauritius-africa-scholarship-scheme-mass', label: 'MASS Scholarship (Mauritius-Africa)', meta: 'MUR 16,500/mo + flights' },
      { to: '/scholarships/turkiye-burslari-turkish-government-scholarships', label: 'Türkiye Bursları (Turkish Gov)', meta: 'Full tuition + flights' },
      { to: '/scholarships/moe-taiwan-scholarship', label: 'MOE Taiwan Scholarship 2026–2027', meta: 'NT$15k–20k/mo + tuition' },
      { to: '/scholarships/stipendium-hungaricum-scholarship-hungary', label: 'Stipendium Hungaricum (Hungary)', meta: '100% tuition + dorm' },
      { to: '/scholarships/gates-cambridge-scholarships', label: 'Gates Cambridge Scholarships', meta: '£21,000/yr + full fees' },
      { to: '/scholarships/romanian-mfa-scholarships-for-foreign-citizens', label: 'Romanian MFA Scholarships', meta: '100% tuition + prep yr' },
      { to: '/scholarships/global-korea-scholarship-gks', label: 'Global Korea Scholarship (GKS)', meta: 'KRW 1M–1.5M/mo + flights' },
    ],
  },
  {
    heading: 'Universities',
    items: [
      { to: '/universities/american-university-in-cairo', label: 'American University in Cairo (AUC) Fees', meta: '$700–$735/credit' },
      { to: '/universities/unam-mexico', label: 'UNAM Mexico Tuition & Admissions', meta: 'Public charter CDMX' },
      { to: '/universities/mahidol-university', label: 'Mahidol University & MUIC Fees', meta: '$5.7k–$14.9k/yr est.' },
      { to: '/universities/lund-university', label: 'Lund University Sweden & Visa', meta: 'Free EU · non-EU aid' },
      { to: '/universities/charles-university', label: 'Charles University Prague Fees', meta: '$7k–$14.6k/yr est.' },
      { to: '/universities/nazarbayev-university', label: 'Nazarbayev University Astana', meta: 'English-medium · grants' },
      { to: '/universities/korea-university-seoul', label: 'Korea University Seoul (SKY)', meta: 'GKS eligible · Seoul' },
      { to: '/universities/university-of-cambridge', label: 'University of Cambridge Tuition Fees', meta: '£29,052–£70,554/yr UG' },
    ],
  },
  {
    heading: 'Courses',
    items: [
      { to: '/courses/unimelb-master-of-business-administration', label: 'Melbourne MBA (MBS) Fees & GMAT', meta: 'AUD $120,384 total' },
      { to: '/courses/hse-msc-data-science', label: 'HSE University MSc Data Science', meta: '2 yrs · English · Moscow' },
      { to: '/courses/unibo-msc-artificial-intelligence', label: 'University of Bologna MSc AI (120 ECTS)', meta: 'English · MAECI aid' },
    ],
  },
  {
    heading: 'Visa Destinations',
    items: [
      { to: '/countries/germany', label: 'Study in Germany & €11,904 Blocked Account', meta: '€0 public tuition' },
      { to: '/countries/netherlands', label: 'Netherlands Student Visa & NL Scholarship', meta: '€228 IND · Zoekjaar' },
      { to: '/countries/singapore', label: 'Study in Singapore & Student’s Pass', meta: 'SOLAR+ · MOE Grant' },
      { to: '/countries/sweden', label: 'Sweden Study Visa & Residence Permit', meta: 'SEK 10,584/mo funds' },
      { to: '/countries/slovakia', label: 'Slovakia Student Visa & SAIA NSP', meta: 'EU 2016/801 · €470+/mo' },
      { to: '/countries/gibraltar', label: 'Study in Gibraltar & Living Costs', meta: '£9,750–£13,500/yr' },
    ],
  },
];
