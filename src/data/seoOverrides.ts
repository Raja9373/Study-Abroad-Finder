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
  /* =========================================================================
   * BATCH 2 — UNIVERSITIES (9)
   * ========================================================================= */
  '/universities/mit': {
    path: '/universities/mit',
    title: 'MIT USA Total Fees for 4 Years in Rupees (2026–2027 Guide)',
    description:
      'MIT USA 2026–2027 estimated total cost for 4 years: ₹155.5L–₹294.1L INR ($184k–$348k USD) incl. Cambridge living. Check Course 6-3 CS & official SFS portal.',
    h1: 'MIT USA Total Fees for 4 Years in Rupees (2026–2027)',
    quickAnswerLabel: 'Quick Answer — MIT 4-Year Total Cost in Rupees',
    quickAnswer:
      'For 2026–2027, MIT’s estimated annual total cost (tuition plus Cambridge, MA living) is US$46,000–$87,000 (₹38.9L–₹73.5L INR). Over 4 years, estimated total cost spans US$184,000–$348,000 (₹155.5L–₹294.1L INR) before MIT need-based financial aid. Always verify exact billed tuition and application fees directly at sfs.mit.edu.',
    faqs: [
      {
        question: 'What is MIT’s computer science degree (Course 6-3) structure?',
        answer:
          'MIT’s flagship Bachelor of Science in Computer Science and Engineering is known as Course 6-3 within EECS, combining algorithms, systems, AI, and hardware/software engineering. Accredited by NECHE, MIT admits undergraduates holistically into the institute first rather than locking majors at application time.',
      },
      {
        question: 'Where do I verify the MIT application fee and need-based aid?',
        answer:
          'MIT publishes current undergraduate and graduate application fee amounts, fee-waiver criteria, and annual Cost of Attendance (tuition, housing, meals, books, and insurance) directly on sfs.mit.edu/undergraduate-students/the-cost-of-attendance/. MIT offers need-based financial aid to eligible international undergraduates.',
      },
      {
        question: 'When is the MIT Fall 2026–2027 international application window?',
        answer:
          'MIT’s primary Fall 2026/2027 international priority window runs November–March (with early action and graduate department deadlines varying earlier by School). Check mitadmissions.org for exact undergraduate Early Action and Regular Action dates.',
      },
    ],
  },
  '/universities/american-university-of-iraq-sulaimani': {
    path: '/universities/american-university-of-iraq-sulaimani',
    title: 'AUIS Software Engineering & Tuition Fees 2026–2027 Guide',
    description:
      'American University of Iraq, Sulaimani (AUIS) 2026–2027: est. $7,160–$20,400/yr total cost, Software Engineering, MOHESR/KRG accreditation & fee schedule.',
    h1: 'AUIS Sulaimani 2026–2027: Software Engineering & Tuition',
    quickAnswerLabel: 'Quick Answer — AUIS Tuition & Engineering',
    quickAnswer:
      'The American University of Iraq, Sulaimani (AUIS, est. 2007) is a private non-profit English-medium university accredited by MOHESR Iraq and the KRG Ministry of Higher Education. Estimated total annual cost (tuition plus Sulaymaniyah living) is US$7,160–$20,400 (₹6.1L–₹17.2L INR). Verify exact AUIS Software Engineering credit rates at auis.edu.krd/tuition-and-fees.',
    faqs: [
      {
        question: 'What are AUIS tuition fees for 2026–2027 international and local students?',
        answer:
          'Combined estimated annual AUIS tuition and Sulaymaniyah living costs range US$7,160–$20,400/year (4-year estimate US$28,640–$81,600). Because tuition varies by degree track, credit load, and foundation/APP placement, confirm exact per-semester rates at auis.edu.krd/tuition-and-fees.',
      },
      {
        question: 'When is the AUIS academic calendar 2026–2027 and intake deadline?',
        answer:
          'Priority Fall 2026/2027 admission applications generally run November–March, with Spring intake windows between August and October. Check AUIS Registrar’s official 2026–2027 academic calendar for exact add/drop, midterm, and final exam dates.',
      },
      {
        question: 'How do students track AUIS degree progress in Software Engineering?',
        answer:
          'AUIS follows an American liberal-arts credit model combining core general education with major coursework in fields like Software Engineering. Enrolled students monitor AUIS degree progress, GPA standing, and graduation audits via the official AUIS student portal and academic advising office.',
      },
    ],
  },
  '/universities/tu-delft': {
    path: '/universities/tu-delft',
    title: 'TU Delft Tuition Fees 2026: Non-EU Costs, MSc CS & Grants',
    description:
      'TU Delft Netherlands 2026: NVAO-accredited public university, est. $23,900–$45,896/yr non-EU total cost, English MSc tracks, van Effen awards & IND visa info.',
    h1: 'TU Delft 2026: Tuition Fees, MSc Programs & Admissions',
    quickAnswerLabel: 'Quick Answer — TU Delft Tuition Fees 2026',
    quickAnswer:
      'Delft University of Technology (TU Delft, est. 1842) is a public NVAO-accredited engineering university in the Netherlands. EU/EEA/Swiss students pay Dutch statutory tuition, while non-EU/EEA students pay institutional tuition—with estimated total annual costs (tuition plus Delft living of €995–€1,535/month) of US$23,900–$45,896. Verify programme rates at tudelft.nl.',
    faqs: [
      {
        question: 'What are TU Delft MSc Computer Science requirements and scholarships?',
        answer:
          'TU Delft’s English-taught MSc degrees (including Computer Science and Engineering tracks) require a relevant Bachelor’s degree with strong math/programming prerequisites and English proficiency. Non-EU applicants can compete for Justus & Louise van Effen Excellence Scholarships and the NL Scholarship (formerly Holland Scholarship).',
      },
      {
        question: 'Does TU Delft publish an official acceptance rate?',
        answer:
          'TU Delft evaluates international applicants holistically against published academic prerequisites, GPA/curriculum alignment, and motivation statements (with numerus fixus quotas on selected Bachelor’s tracks). Because acceptance ratios shift annually per faculty, we do not invent a single institution-wide rate—check tudelft.nl.',
      },
      {
        question: 'What student visa rules apply to study in the Netherlands at TU Delft?',
        answer:
          'As a recognized IND sponsor, TU Delft files the combined MVV/VVR (TEV) student residence permit (€228 fee). Non-EU students must verify ~€1,218+/month (€14,616/year) proof of funds, may work 16 hrs/week year-round (full-time Jun–Aug), and qualify for a 1-year Orientation Year (Zoekjaar) permit after graduating.',
      },
    ],
  },
  '/universities/ie-university': {
    path: '/universities/ie-university',
    title: 'IE University Tuition Fees 2026: Madrid MBA & Admissions',
    description:
      'IE University Madrid 2026 guide: ANECA-accredited private non-profit, est. $14,048–$29,072/yr baseline total, MBA fee links & Spain Type D student visa.',
    h1: 'IE University Madrid 2026: Tuition, MBA & Admissions',
    quickAnswerLabel: 'Quick Answer — IE University Tuition 2026',
    quickAnswer:
      'IE University (est. 1973, Madrid, Spain) is a private non-profit university accredited by ANECA and Spain’s Ministry of Universities. Baseline estimated annual total costs range US$14,048–$29,072 (₹11.9L–₹24.6L INR), while flagship MBA and specialized Master’s programmes carry separate institutional tuition schedules published at ie.edu/university/admission/tuition-fees/.',
    faqs: [
      {
        question: 'Where can I check the exact IE University MBA cost for 2026–2027?',
        answer:
          'Because MBA, Global MBA, and executive cohort tuition differs substantially from undergraduate rates, always verify live 2026–2027 MBA fee schedules, scholarships, and instalment plans directly on ie.edu/university/admission/tuition-fees/ alongside IE Business School’s admissions portal.',
      },
      {
        question: 'How does IE Madrid admission work for international applicants?',
        answer:
          'IE University accepts rolling applications year-round with a priority Fall 2026/2027 international window spanning November–March. Admissions review academic transcripts, English proficiency, personal essays, and entrance assessments (SAT/ACT/IEGAT or GMAT/GRE for graduate business programmes).',
      },
      {
        question: 'What visa is required to study in Spain at IE University?',
        answer:
          'Non-EU/EEA students staying over 90 days apply for Spain’s Long-Term Study Visa (Estancia por Estudios Type D, €80 standard fee) and obtain a TIE residence card on arrival. Proof of funds is 100% IPREM (~€600/month = €7,200/year), and higher-education students may work up to 30 hours/week.',
      },
    ],
  },
  '/universities/university-of-amsterdam': {
    path: '/universities/university-of-amsterdam',
    title: 'UvA Tuition Fees 2026: Int’l Students, AI & Finance MSc',
    description:
      'University of Amsterdam (UvA) 2026: est. $26,684–$51,008/yr non-EU total cost, English AI & Finance Master’s, NVAO quality & NL/Holland Scholarship info.',
    h1: 'University of Amsterdam (UvA) 2026: Tuition & Master’s',
    quickAnswerLabel: 'Quick Answer — UvA Tuition Fees 2026',
    quickAnswer:
      'The University of Amsterdam (UvA, est. 1632) is a public NVAO-accredited research university in Amsterdam. EU/EEA/Swiss students pay Dutch statutory tuition; non-EU/EEA students pay institutional tuition, with estimated annual total costs (including Amsterdam living of €1,210–€1,930/month) of US$26,684–$51,008 (₹22.5L–₹43.1L INR). Confirm programme fees at uva.nl.',
    faqs: [
      {
        question: 'Are UvA Master’s in Finance and AI taught in English?',
        answer:
          'UvA offers a wide portfolio of English-taught quantitative Master’s degrees through the Amsterdam Business School and Faculty of Science, including specialized tracks in Finance and Artificial Intelligence. Verify exact 2026–2027 course prerequisites, GMAT/math requirements, and faculty fee brackets on uva.nl.',
      },
      {
        question: 'Can international students use the Holland Scholarship (NL Scholarship) at UvA?',
        answer:
          'Yes. The former Holland Scholarship—now officially branded the NL Scholarship (with Nuffic)—is available at participating Dutch research universities alongside UvA Merit and Amsterdam Science Talent awards for eligible non-EU/EEA candidates.',
      },
      {
        question: 'When are UvA 2026–2027 deadlines and student visa requirements?',
        answer:
          'Priority non-EU applications for Fall 2026/2027 typically run November–March (selective tracks close earlier). Once admitted, UvA sponsors the IND MVV/VVR residence permit (€228 fee) with proof of funds of ~€1,218+/month (€14,616/year).',
      },
    ],
  },
  '/universities/london-school-of-economics-lse': {
    path: '/universities/london-school-of-economics-lse',
    title: 'LSE Tuition Fees 2026: Pricing, Data Science & London Cost',
    description:
      'LSE London 2026–2027 guide: est. $43,792–$83,736/yr total cost (₹37L–₹70.8L), Public Policy & MSc Data Science links, plus London £1,430–£2,345/mo living.',
    h1: 'LSE London 2026–2027: Tuition, Pricing & Living Costs',
    quickAnswerLabel: 'Quick Answer — LSE Tuition & Pricing 2026',
    quickAnswer:
      'The London School of Economics and Political Science (LSE, est. 1895) is a public OfS- and QAA-regulated specialist social-science university in central London. Estimated annual total international costs (tuition plus London living of £1,430–£2,345/month) run US$43,792–$83,736 (₹37.0L–₹70.8L INR). Verify programme-exact fees at lse.ac.uk.',
    faqs: [
      {
        question: 'Where do I check LSE Public Policy and MSc Data Science tuition fees?',
        answer:
          'LSE sets distinct annual tuition pricing across specialist Master’s programmes including Public Policy & Administration (MPA/MPP) and MSc Data Science. Confirm exact 2026–2027 UK vs. overseas fee schedules, deposits, and Graduate Support Scheme deadlines directly on lse.ac.uk/study-at-lse/Graduate/fees-and-funding.',
      },
      {
        question: 'What is the cost of living in London for an LSE student in 2026?',
        answer:
          'London student budgets average £1,430–£2,345/month (rent £950–£1,600, food £260–£400, Student Oyster transit £110–£165, utilities £110–£180). For UK Student Visa applications, UKVI mandates £1,483/month (up to 9 months) plus unpaid first-year tuition and the £776/year IHS surcharge.',
      },
      {
        question: 'What scholarships and work rights apply to international LSE students?',
        answer:
          'Eligible postgraduate applicants can apply for Chevening Scholarships, Commonwealth Master’s & PhD Scholarships, and LSE Graduate Support Scheme awards. UK degree-level Student Visa holders may work up to 20 hours/week during term time at HEP sponsors.',
      },
    ],
  },
  '/universities/peking-university': {
    path: '/universities/peking-university',
    title: 'Peking University MBA 2026: Calendar, Tuition & CSC Aid',
    description:
      'Peking University (PKU) Beijing 2026–2027: est. $9,200–$22,700/yr total cost, MBA & degree portal, academic calendar dates & CSC China scholarship info.',
    h1: 'Peking University (PKU) 2026: MBA, Fees & CSC Aid',
    quickAnswerLabel: 'Quick Answer — Peking University 2026–2027',
    quickAnswer:
      'Peking University (PKU, est. 1898, Beijing) is a flagship public research university accredited by China’s Ministry of Education (MOE). Baseline estimated annual total international costs range US$9,200–$22,700 (₹7.8L–₹19.2L INR), while Guanghua MBA and executive programmes publish separate cohort schedules. Eligible candidates can apply for the CSC Chinese Government Scholarship.',
    faqs: [
      {
        question: 'How can international students apply for the Peking University MBA?',
        answer:
          'PKU offers full-time and international MBA options through its business schools (confirm current cohort tuition, GMAT/GRE criteria, and interview rounds on isd.pku.edu.cn and Guanghua’s official portal). Because MBA pricing differs from baseline degree rates, always check the active admissions brochure.',
      },
      {
        question: 'When is the Peking University academic calendar 2026–2027 and intake window?',
        answer:
          'The priority international admission window for Fall 2026/2027 entry runs November–March (with Spring intakes between August and October for eligible tracks). PKU publishes official semester start, holiday, and exam dates on its International Students Division calendar.',
      },
      {
        question: 'Can I use the CSC Scholarship China to study at Peking University?',
        answer:
          'Yes. The Chinese Government Scholarship (CSC — Type A Bilateral Embassy Track and Type B University Track) covers tuition and support at participating MOE institutions including Peking University. Check annual CSC quotas, HSK/English language rules, and PKU’s institution code before applying.',
      },
    ],
  },
  '/universities/kaist-korea-advanced-institute-of-science-and-technology': {
    path: '/universities/kaist-korea-advanced-institute-of-science-and-technology',
    title: 'KAIST Korea 2026: AI Master’s, Tuition & GKS Scholarships',
    description:
      'KAIST Daejeon, South Korea 2026: est. $9,200–$22,700/yr unfunded total, MS AI & STEM tracks, KAIST International & GKS awards, plus admissions portal.',
    h1: 'KAIST Korea 2026: MS AI, Tuition & Scholarship Guide',
    quickAnswerLabel: 'Quick Answer — KAIST Korea 2026',
    quickAnswer:
      'KAIST (est. 1971, Daejeon) is South Korea’s premier public science and engineering research university, accredited by MSIT and the Ministry of Education. Baseline estimated annual total costs run US$9,200–$22,700 (₹7.8L–₹19.2L INR) before institutional tuition waivers. Many admitted international students compete for the KAIST International Student Scholarship or Global Korea Scholarship (GKS).',
    faqs: [
      {
        question: 'Does KAIST offer an MS in Artificial Intelligence in English?',
        answer:
          'KAIST runs globally recognized English-accessible graduate research tracks across Computing, Robotics, Electrical Engineering, and Artificial Intelligence. Verify exact faculty advisor matching, GRE/English score rules, and lab funding at admission.kaist.ac.kr/intl-graduate/tuition-and-scholarships.',
      },
      {
        question: 'Can international students combine KAIST funding with GKS scholarship?',
        answer:
          'Candidates may apply for either KAIST’s own International Student Scholarship or NIIED’s Global Korea Scholarship (GKS — 100% tuition, KRW 1M–1.5M/month stipend, 1-yr Korean language, and round-trip flights) via Embassy or University Track. Scholars typically cannot hold two overlapping full government stipends simultaneously.',
      },
      {
        question: 'What are the intake deadlines to study in South Korea at KAIST?',
        answer:
          'Priority Fall 2026/2027 international admissions run November–March, and Spring windows generally open August–October. Check KAIST’s official Admissions timeline for exact early and regular graduate submission dates and D-2 student visa procedures.',
      },
    ],
  },
  '/universities/university-of-melbourne': {
    path: '/universities/university-of-melbourne',
    title: 'University of Melbourne Fees 2026: INR Cost & Uni Housing',
    description:
      'University of Melbourne 2026: est. $38,200–$75,000/yr total (₹32.3L–₹63.4L INR), AU$2,090–$3,350/mo living, CRICOS 00116K, deadlines & Subclass 500 visa.',
    h1: 'University of Melbourne 2026: Tuition, INR & Housing',
    quickAnswerLabel: 'Quick Answer — University of Melbourne Fees',
    quickAnswer:
      'The University of Melbourne (est. 1853, CRICOS 00116K, TEQSA-accredited) is Australia’s flagship public research university in Victoria. Estimated annual total international costs—including tuition plus Melbourne living of AU$2,090–AU$3,350/month—span US$38,200–$75,000 (₹32.3L–₹63.4L INR) before scholarships. Confirm exact faculty tuition bands and deadlines at study.unimelb.edu.au/how-to-apply/fees.',
    faqs: [
      {
        question: 'What are University of Melbourne fees for Indian students in 2026?',
        answer:
          'Including tuition and Melbourne living, estimated annual total costs range ₹32.3 lakhs to ₹63.4 lakhs INR (US$38,200–$75,000/year; 4-year estimate ₹129.1L–₹253.5L INR). Exact per-course AUD fees vary by faculty—for example, the MBS MBA lists AUD $120,384 indicative total tuition.',
      },
      {
        question: 'How much are Melbourne uni accommodation and monthly living fees?',
        answer:
          'Student living in Melbourne averages AU$2,090–AU$3,350/month covering accommodation, groceries, transit, and utilities. For Australia’s Subclass 500 Student Visa, Home Affairs requires AU$29,710/year statutory living capacity plus first-year tuition, ~AU$2,000 travel, and mandatory OSHC health cover.',
      },
      {
        question: 'When are University of Melbourne intakes and scholarships to study in Australia?',
        answer:
          'Semester 1 typically closes October–November of the prior year, and Semester 2 closes March–April (MBS MBA starts August/September). Verified scholarships include Australia Awards, RTP International Stipends, and Melbourne Graduate Research Scholarships.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 2 — COURSES (2)
   * ========================================================================= */
  '/courses/aub-beirut-be-computer-communications-engineering': {
    path: '/courses/aub-beirut-be-computer-communications-engineering',
    title: 'AUB Computer & Communications Engineering: 2026 Fee Guide',
    description:
      'AUB Beirut B.E. Computer & Communications Engineering (ABET, 4 yrs, English): September/January intakes, SAT & TOEFL/IELTS rules, USD fees & Beirut living.',
    h1: 'AUB Computer & Communications Engineering (B.E.) 2026',
    quickAnswerLabel: 'Quick Answer — AUB CCE Engineering',
    quickAnswer:
      'The American University of Beirut (AUB) offers a 4-year, English-taught, ABET-accredited Bachelor of Engineering (B.E.) in Computer and Communications Engineering at its Ras Beirut Campus (MSCHE & Lebanese DGHE Level 6). Intakes open in September and January. Tuition is billed in USD per AUB’s official fee schedule; Beirut living averages $570–$1,080/month.',
    faqs: [
      {
        question: 'Where can I check AUB Beirut tuition fees for engineering in 2026–2027?',
        answer:
          'AUB sets tuition per credit hour in US Dollars (USD) on its official Registrar/Admissions fee schedule (aub.edu.lb/admissions/). Budget an additional $570–$1,080/month for student accommodation, food, and transit in Beirut.',
      },
      {
        question: 'What are AUB admission requirements for Computer & Communications Engineering?',
        answer:
          'Applicants need the Lebanese Baccalaureate or an equivalent recognized international secondary diploma, SAT scores, and English readiness (TOEFL, IELTS, or approved equivalent). Verify current programme-specific score cutoffs and early-decision dates directly on AUB’s admissions portal.',
      },
      {
        question: 'Why study engineering in Lebanon at AUB’s Ras Beirut Campus?',
        answer:
          'AUB’s 4-year B.E. in Computer and Communications Engineering holds dual U.S. MSCHE institutional accreditation and ABET engineering accreditation alongside Lebanese DGHE Level 6 recognition, supporting international credit transfer and postgraduate engineering applications worldwide.',
      },
    ],
  },
  '/courses/hku-master-of-public-health': {
    path: '/courses/hku-master-of-public-health',
    title: 'HKU Master of Public Health (MPH) 2026: Fees & Visa Guide',
    description:
      'University of Hong Kong (HKU) 1-yr full-time English MPH: September intake, eligibility, tuition portal, HK$6,100–15,900/mo living & Hong Kong study visa.',
    h1: 'HKU Master of Public Health (MPH) 2026: Fees & Visa',
    quickAnswerLabel: 'Quick Answer — HKU Master of Public Health',
    quickAnswer:
      'The University of Hong Kong (HKU) Master of Public Health (MPH) is a 1-year full-time, English-taught postgraduate degree with a September intake. Admission requires a recognized Bachelor’s degree; health sciences or quantitative experience is valued. Confirm live tuition at mph.sph.hku.hk. Hong Kong student living averages HK$6,100–HK$15,900/month.',
    faqs: [
      {
        question: 'How do you apply for the HKU MPH 2026–2027 intake?',
        answer:
          'Submit an online application directly via HKU School of Public Health (mph.sph.hku.hk) ahead of the September intake with academic transcripts, recognized Bachelor’s credentials, English test scores (IELTS/TOEFL or equivalent), and relevant health or quantitative experience.',
      },
      {
        question: 'Where do I verify HKU MPH tuition fees and living expenses?',
        answer:
          'Exact annual programme tuition for non-local and local students is published on HKU’s official MPH fee schedule (mph.sph.hku.hk). Budget HK$6,100–HK$15,900/month for Hong Kong accommodation, food, and transit.',
      },
      {
        question: 'What proof of funds is required for a Hong Kong study visa?',
        answer:
          'Admitted non-local students obtain a Hong Kong Student Visa sponsored through HKU’s China/International Affairs Office and Immigration Department, demonstrating sufficient funds to cover full first-year tuition plus an estimated HK$50,000–HK$80,000+ in annual living expenses.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 2 — SCHOLARSHIPS (4)
   * ========================================================================= */
  '/scholarships/commonwealth-scholarships-uk': {
    path: '/scholarships/commonwealth-scholarships-uk',
    title: 'Commonwealth Scholarship 2026: UK Stipend & Eligibility',
    description:
      'Commonwealth Master’s & PhD Scholarships (UK FCDO) 2026: 100% UK tuition, £1,378–£1,690/mo stipend, return flights & eligibility. Apply Sep–Oct / Dec.',
    h1: 'Commonwealth Scholarships UK 2026: Funding & Rules',
    quickAnswerLabel: 'Quick Answer — Commonwealth Scholarship 2026',
    quickAnswer:
      'Commonwealth Master’s & PhD Scholarships (funded by the UK FCDO’s Commonwealth Scholarship Commission) fully fund students from eligible low- and middle-income Commonwealth nations. Benefits include 100% tuition, £1,378/month stipend (£1,690/month in London, 2026–2027 rate), return flights, warm clothing, and thesis/study travel grants. Portals open September–October.',
    faqs: [
      {
        question: 'How does the Commonwealth Master’s Scholarship work for India?',
        answer:
          'Eligible Indian citizens (permanently resident in India) must hold an upper second-class (2:1) honours degree and apply simultaneously via the CSC central portal (September–October) and India’s designated National Nominating Agency (Ministry of Education portal, typically closing through December). Verify live theme criteria at cscuk.fcdo.gov.uk.',
      },
      {
        question: 'What makes Commonwealth one of the top fully funded UK scholarships in 2026?',
        answer:
          'For 2026–2027, CSC covers 100% approved UK tuition and exam fees, £1,378/month living stipend (£1,690/month in London), approved return economy flights, warm clothing allowance, study travel and thesis grants, and eligible child allowances.',
      },
      {
        question: 'What are the academic and residency rules for Commonwealth eligibility?',
        answer:
          'Applicants must be citizens or British Protected Persons permanently resident in an eligible low- or middle-income Commonwealth country, hold a 2:1 honours degree (Master’s) or 2:1 plus relevant Master’s (PhD), be unable to afford UK study without funding, and commit to returning home after graduating.',
      },
    ],
  },
  '/scholarships/deutschlandstipendium-germany': {
    path: '/scholarships/deutschlandstipendium-germany',
    title: 'Deutschlandstipendium 2026: €300/Mo Stipend & How to Apply',
    description:
      'Deutschlandstipendium 2026 Germany: €300/month (€3,600/yr) non-means-tested scholarship for international & German students. Apply via host universities.',
    h1: 'Deutschlandstipendium 2026: €300/Month Stipend Guide',
    quickAnswerLabel: 'Quick Answer — Deutschlandstipendium 2026',
    quickAnswer:
      'The Deutschlandstipendium is Germany’s national public-private scholarship paying €300 per month (€3,600/year)—€150 from private sponsors matched by €150 from the German Federal Government (BMBF). Non-means-tested and open to international Bachelor’s and Master’s students, it pairs with tuition-free public universities. Applications go directly through participating universities.',
    faqs: [
      {
        question: 'What is the Deutschlandstipendium scholarship amount and duration?',
        answer:
          'Awardees receive €300/month (€3,600/year) regardless of nationality or parental income, typically granted for at least two semesters and renewable up to the standard study period alongside corporate mentoring, networking, and internship opportunities.',
      },
      {
        question: 'Can you apply for Deutschlandstipendium alongside DAAD EPOS?',
        answer:
          'Deutschlandstipendium is administered directly by participating German universities (Winter deadlines May–July; Summer November–January), NOT by BMBF. Check your university’s stipend office rules before combining awards with DAAD EPOS or other German federal funding.',
      },
      {
        question: 'How does Deutschlandstipendium help lower the cost to study in Germany?',
        answer:
          'While most public German universities charge €0 tuition (semester fee ~€85–€350), non-EU students still need €11,904/year (€992/month) for the Sperrkonto blocked account. Earning €300/month via Deutschlandstipendium offsets roughly 30% of that statutory monthly living budget.',
      },
    ],
  },
  '/scholarships/maeci-italian-government-scholarships': {
    path: '/scholarships/maeci-italian-government-scholarships',
    title: 'MAECI Italy Scholarship 2026: €9,000 Grant & Concorso Call',
    description:
      'MAECI Italian Government Scholarship (Study in Italy) 2026: 100% tuition waiver, €9,000 (9-mo) stipend & medical cover. Check age limits & May–June call.',
    h1: 'MAECI Italian Government Scholarship 2026–2027 Guide',
    quickAnswerLabel: 'Quick Answer — MAECI Scholarship 2026',
    quickAnswer:
      'The MAECI Italian Government Scholarship (Study in Italy) funds Master’s, PhD, and research tracks for citizens of 100+ partner nations. It provides 100% tuition exemption (regional DSU tax may apply), €9,000 for 9 months (€1,000/month quarterly; €6,000 for 6 months), and medical/accident insurance. Annual call: May–mid-June at studyinitaly.esteri.it.',
    faqs: [
      {
        question: 'When is the MAECI concorso 2026 call and deadline?',
        answer:
          'Italy’s Ministry of Foreign Affairs publishes the annual MAECI concorso call on studyinitaly.esteri.it between May and mid-June. Confirm your country’s exact participating track (Master’s Laurea Magistrale, PhD, Research, or AFAM arts) before submitting.',
      },
      {
        question: 'What are the MAECI scholarship eligibility and age limits?',
        answer:
          'Applicants must be foreign citizens (or Italian citizens living abroad/IRE) from eligible partner countries holding qualifying prior degrees. Statutory age caps are 28 or under for Master’s (Laurea Magistrale), 30 or under for PhD, and 40 or under for supervised research.',
      },
      {
        question: 'Are other study in Italy scholarships available alongside MAECI?',
        answer:
          'Yes. Beyond MAECI’s €1,000/month grant, international students can apply for university-level awards such as Politecnico di Milano Merit-Based Scholarships (M.Sc.), Bocconi Merit & International Awards, and regional income-based DSU grants across Italy.',
      },
    ],
  },
  '/scholarships/mext-japanese-government-scholarship': {
    path: '/scholarships/mext-japanese-government-scholarship',
    title: 'MEXT Japan Scholarship 2026: Full Tuition, Stipend & Rules',
    description:
      'MEXT Japanese Government Scholarship 2026: 100% exam & tuition fees, monthly stipend & round-trip flights. Check Embassy (Apr–Jun) & University tracks.',
    h1: 'MEXT Japanese Government Scholarship 2026 Guide',
    quickAnswerLabel: 'Quick Answer — MEXT Scholarship 2026',
    quickAnswer:
      'The MEXT Japanese Government Scholarship (Ministry of Education, Culture, Sports, Science and Technology) fully funds Undergraduate, Master’s, PhD, and Research students from countries with diplomatic ties to Japan. It pays 100% entrance, exam, and tuition fees, a monthly living stipend, and round-trip airfare. Embassy track runs April–June; University track November–January.',
    faqs: [
      {
        question: 'How do the Embassy and University tracks work for this 2026 Japan scholarship?',
        answer:
          'The Embassy Recommendation track (April–June) screens applicants via local Japanese embassies through exams and interviews. The University Recommendation track (November–January) nominates admitted candidates directly through participating Japanese universities. Applicants cannot hold dual recommendations in the same cycle.',
      },
      {
        question: 'What should Nordic applicants (studera i Japan) know about MEXT?',
        answer:
          'Students from Sweden, Norway, Denmark, and other countries maintaining diplomatic relations with Japan are eligible for MEXT across Undergraduate, Master’s, PhD, and Research tiers. Check studyinjapan.go.jp and your local Embassy of Japan for exact Swedish/Nordic submission windows.',
      },
      {
        question: 'What are the core MEXT eligibility rules and covered expenses?',
        answer:
          'MEXT covers 100% entrance, examination, and tuition fees at national/host universities, a tier-based monthly living stipend, and round-trip airfare between your home country and Japan. Candidates must meet MEXT’s age bracket, GPA benchmark, and medical/academic screening criteria.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 2 — COUNTRIES (3)
   * ========================================================================= */
  '/countries/new-zealand': {
    path: '/countries/new-zealand',
    title: 'New Zealand Study Visa Cost 2026: Permit, Funds & Rules',
    description:
      'New Zealand student visa 2026: NZ$750 fee + NZ$100 IVL, NZ$20,000/yr proof of funds, 20 hrs/wk work, 3-yr PSW & PhD domestic tuition parity. Official guide.',
    h1: 'Study in New Zealand 2026: Visa Cost & Requirements',
    quickAnswerLabel: 'Quick Answer — New Zealand Study Visa Cost',
    quickAnswer:
      'New Zealand’s Fee Paying Student Visa lists an official benchmark of NZ$750 plus NZ$100 IVL (verify current INZ fee calculator), plus NZ$20,000/year (NZ$1,667/month) living proof of funds and paid first-year tuition. Eligible students may work 20 hours/week (PhD/research Master’s: uncapped). Graduates qualify for up to a 3-year Post Study Work Visa.',
    faqs: [
      {
        question: 'What are the New Zealand student visa requirements for 2026?',
        answer:
          'Applicants need an Offer of Place from an approved NZ provider, proof of tuition payment, living funds of NZ$20,000/year (or NZ$1,667/month), medical and character checks, and the applicable application fee (~NZ$750 + NZ$100 IVL—verify live totals on INZ).',
      },
      {
        question: 'How do New Zealand study permit work rights and PSW apply?',
        answer:
          'Eligible tertiary student visa holders may work up to 20 hours/week in term and full-time during scheduled breaks (PhD and research Master’s have no weekly cap). Graduates of eligible NZQF Level 7+ (or selected Green List Level 4–6) programmes qualify for up to 3 years of Post Study Work Visa.',
      },
      {
        question: 'Can international PhDs pay domestic rates at Victoria University of Wellington?',
        answer:
          'Yes. Under New Zealand government policy, international PhD candidates at public universities—including Victoria University of Wellington, Auckland, Otago, and Canterbury—generally qualify for domestic tuition fee rates.',
      },
    ],
  },
  '/countries/spain': {
    path: '/countries/spain',
    title: 'Study in Spain 2026: Student Visa, €7,200 Funds & 30h Work',
    description:
      'Study in Spain 2026: Estancia por Estudios Type D visa (€80), €7,200/yr IPREM proof of funds, 30 hrs/wk work rights, ECTS tuition & IE Madrid guide.',
    h1: 'Study in Spain 2026: Student Visa, Tuition & Work Rights',
    quickAnswerLabel: 'Quick Answer — Study in Spain 2026',
    quickAnswer:
      'Non-EU/EEA students studying in Spain over 90 days apply for the Estancia por Estudios (Type D, €80 standard fee) plus a local TIE card. Proof of funds is 100% IPREM (~€600/month = €7,200/year) plus tuition. Public per-ECTS fees are set regionally, and higher-education students can work up to 30 hours/week without separate employer permits.',
    faqs: [
      {
        question: 'What are Spain student visa requirements (Estancia por Estudios) in 2026?',
        answer:
          'Applicants need confirmed admission at an accredited Spanish university, €7,200/year proof of funds (100% IPREM), full private health insurance without copays, clean criminal record/Apostille, medical certificate, and €80 standard Type D visa fee (reciprocity varies for US/CA).',
      },
      {
        question: 'How does estudiar en España work for tuition and post-study residency?',
        answer:
          'Autonomous Communities regulate public university tuition per ECTS credit across institutions such as University of Barcelona, UAM, UPF, and UC3M. After graduation, eligible non-EU students may apply for a job-search residence authorization or modify their stay directly to work residency.',
      },
      {
        question: 'How does IE University Madrid compare with Spanish public universities?',
        answer:
          'Spanish public universities offer regionally capped per-ECTS tuition (largely Spanish- or bilingual-taught), whereas private non-profit institutions like IE University Madrid specialize in English-taught international business, law, and tech cohorts with institutional pricing published on ie.edu.',
      },
    ],
  },
  '/countries/france': {
    path: '/countries/france',
    title: 'Study in France 2026: VLS-TS Visa, Fees & Campus France',
    description:
      'Study in France 2026: VLS-TS student visa (€50–€99), €615/mo (€7,380/yr) funds, 964 hrs/yr work, APS/RECE job-search permit & Sciences Po/Sorbonne links.',
    h1: 'Study in France 2026: Student Visa, Fees & Universities',
    quickAnswerLabel: 'Quick Answer — Study in France 2026',
    quickAnswer:
      'Non-EU students staying in France over 3 months apply for a VLS-TS Étudiant visa (€50 via Campus France Études en France countries; €99 standard) with €615/month (€7,380/year) proof of funds. Students may work up to 964 hours/year. Master’s graduates qualify for the APS/RECE post-study job-search and business-creation permit.',
    faqs: [
      {
        question: 'What do international students in France need for the Campus France visa?',
        answer:
          'Students from Études en France procedure countries must complete Campus France academic validation before lodging a VLS-TS long-stay student visa via France-Visas (€50 fee vs. €99 standard). Proof of financial resources requires at least €615/month (€7,380/year) plus tuition.',
      },
      {
        question: 'How do Sciences Po Paris fees compare with Sorbonne University?',
        answer:
          'Public universities such as Sorbonne Université, Université PSL, and Paris-Saclay follow national differentiated tuition rules under Ministry guidelines (with partial waivers and Eiffel scholarships), while grand établissement institutions like Sciences Po Paris publish distinct sliding-scale/international tuition schedules on their official portals.',
      },
      {
        question: 'Can international students work during and after studying in France?',
        answer:
          'Yes. A valid French student residence permit authorizes part-time work up to 964 hours/year (~60% of statutory annual hours). Non-EU Master’s and equivalent graduates can apply for the Autorisation Provisoire de Séjour (APS) / RECE permit to seek employment or launch a business.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 2 — CITY LIVING COST (1) & DEGREE RECOGNITION (1)
   * ========================================================================= */
  '/costs/city-gb-london': {
    path: '/costs/city-gb-london',
    title: 'London Student Cost of Living 2026: £1,430–£2,345/Month',
    description:
      'London student living expenses 2026: £1,430–£2,345/mo (rent £950–£1,600, food £260–£400, Oyster £110–£165), £1,483/mo UKVI funds, £776/yr IHS & work rights.',
    h1: 'London Cost of Living for Students (2026): Monthly Budget',
    quickAnswerLabel: 'Quick Answer — London Student Cost of Living',
    quickAnswer:
      'International students in London budget an estimated £1,430–£2,345/month in 2026: accommodation £950–£1,600, food £260–£400, Student Oyster transit £110–£165, and utilities £110–£180 (Ref: Imperial College London & UKCISA). UKVI requires £1,483/month (up to 9 months) for Student Visa maintenance plus £776/year Immigration Health Surcharge.',
    faqs: [
      {
        question: 'What are typical monthly student living expenses in London, UK?',
        answer:
          'Based on our 2026-11 benchmark referencing Imperial College London and UKCISA guidance, London students spend £950–£1,600/month on accommodation, £260–£400 on food and groceries, £110–£165 on transport (18+ Student Oyster), and £110–£180 on utilities—totalling £1,430–£2,345/month before tuition.',
      },
      {
        question: 'How much UK student visa maintenance funds are required for London?',
        answer:
          'Separate from personal budgeting estimates, UKVI mandates £1,483/month for up to 9 months (£13,347) in London—versus £1,136/month outside London—plus unpaid first-year tuition. Applicants also pay the UKVI Immigration Health Surcharge (IHS) of £776/year upfront at the visa stage.',
      },
      {
        question: 'What are part-time work rights for international students in the UK?',
        answer:
          'Degree-level students studying at licensed UK Higher Education Provider (HEP) sponsors may work up to 20 hours per week during academic term time (10 hours/week below degree level) and full-time during official university vacations. Check visa vignette conditions before starting work.',
      },
    ],
  },
  '/degree-recognition': {
    path: '/degree-recognition',
    title: 'Recognition of Foreign Degrees 2026: NARIC, WES & Anabin',
    description:
      'Foreign degree recognition guide 2026: check ENIC-NARIC, ZAB Anabin, WES & NZQA portals, compare US 4.0 GPA, UK 2:1, ECTS & Indian CGPA equivalents cleanly.',
    h1: 'Recognition of Foreign Degrees 2026: NARIC & GPA Guide',
    quickAnswerLabel: 'Quick Answer — Foreign Degree Recognition',
    quickAnswer:
      'Recognition of foreign degrees verifies how your diploma maps to a host country’s national qualification framework. Official evaluators include ENIC-NARIC national centers (e.g., UK ENIC, Nuffic), ZAB Anabin (Germany), WES/ECE (US & Canada), and NZQA (New Zealand). Academic admission equivalency is distinct from regulated-profession licensing.',
    faqs: [
      {
        question: 'How do I run an ENIC-NARIC qualification check for a foreign degree?',
        answer:
          'Select your destination country’s official ENIC-NARIC center—such as UK ENIC (United Kingdom), Nuffic (Netherlands), CIMEA (Italy), or ZAB Anabin (Germany)—to request a formal Statement of Comparability. Academic recognition supports university entry, while regulated fields (medicine, law, engineering) require separate licensing boards.',
      },
      {
        question: 'How does ECTS to US 4.0 GPA conversion work across Europe?',
        answer:
          'Under the Bologna/EHEA framework, Bachelor’s degrees span 180–240 ECTS and Master’s 60–120 ECTS. Top ECTS Grade A/B typically corresponds loosely to UK First/2:1 or US 3.30–4.00 GPA, but official conversions always follow the admitting university’s formula or evaluators like WES and ZAB Anabin.',
      },
      {
        question: 'What counts as internationally recognised qualifications for admissions?',
        answer:
          'Degrees issued by state-accredited institutions listed on national registries (e.g., OfS/QAA, NECHE, NVAO, TEQSA, MHESI, UGC/AICTE) paired with Diploma Supplements or Hague Apostille attestation are broadly recognized. Verify your institution’s exact status in our 20-country Tier-1 framework directory below.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 3 — SCHOLARSHIPS (4)
   * ========================================================================= */
  '/scholarships/nl-scholarship-netherlands': {
    path: '/scholarships/nl-scholarship-netherlands',
    title: 'Holland Scholarship (NL Scholarship) 2026: €5,000 Grant',
    description:
      'Holland Scholarship (now NL Scholarship) 2026: €5,000 first-year grant for non-EEA students at 35+ Dutch universities. Check eligibility & Feb/May deadlines.',
    h1: 'Holland Scholarship (NL Scholarship) 2026: €5,000 Guide',
    quickAnswerLabel: 'Quick Answer — NL / Holland Scholarship 2026',
    quickAnswer:
      'The NL Scholarship (formerly the Holland Scholarship, supported by OCW and Nuffic) is a one-off €5,000 grant for the first year of a full-time Bachelor’s or Master’s degree in the Netherlands. Open to non-EEA nationals at 35+ participating Dutch universities, it is non-recurring and closes either February 1 or May 1.',
    faqs: [
      {
        question: 'What changed with the Netherlands government scholarship 2026 (Holland to NL)?',
        answer:
          'The former Holland Scholarship is officially rebranded as the NL Scholarship by the Dutch Ministry of Education (OCW) and Nuffic. It continues to provide a €5,000 first-year contribution toward tuition or living costs at 35+ participating WO research universities and HBO universities of applied sciences.',
      },
      {
        question: 'What is the NL / Netherlands scholarship eligibility for 2026?',
        answer:
          'Applicants must be non-EEA nationals applying to a full-time Bachelor’s or Master’s programme, hold no prior degree from a Dutch education institution, meet the host university’s selection criteria (3.2+ GPA guideline), and satisfy IELTS 6.0–6.5+ or TOEFL iBT 80–90+.',
      },
      {
        question: 'How do you apply to study in the Netherlands with this grant?',
        answer:
          'Submit your scholarship application directly to the participating Dutch university (not through Nuffic), respecting its institutional deadline of February 1 or May 1. Remember that non-EU students also need an IND MVV/VVR permit (€228 fee) and ~€1,218+/month (€14,616/year) proof of funds.',
      },
    ],
  },
  '/scholarships/rhodes-scholarship-university-of-oxford': {
    path: '/scholarships/rhodes-scholarship-university-of-oxford',
    title: 'Rhodes Scholarship 2026: £19,800 Stipend & Oxford Rules',
    description:
      'Rhodes Scholarship Oxford 2026–2027: 100% tuition & college fees, £19,800/yr stipend, flights & visa paid. Check eligibility, 3.7 GPA & Jun–Oct deadlines.',
    h1: 'Rhodes Scholarship at Oxford 2026–2027: Full Guide',
    quickAnswerLabel: 'Quick Answer — Rhodes Scholarship Oxford 2026',
    quickAnswer:
      'The Rhodes Scholarship at the University of Oxford is a fully funded postgraduate award covering 100% of Oxford course and college fees (2–3 years), a £19,800/year stipend (£1,650/month, 2026–2027 rate), £250 settling-in allowance, two economy flights, UK visa fee, and IHS surcharge. Constituency deadlines run June–October.',
    faqs: [
      {
        question: 'What is the Rhodes Scholarship Oxford eligibility criteria for 2026?',
        answer:
          'Candidates across 25+ regional constituencies (plus Rhodes Global) need First-class honours or GPA ≥ 3.70/4.0, ages typically 18–24 (up to 27 for medical/older-track pathways), demonstrated leadership and character, and Oxford’s higher English standard (IELTS 7.5 overall / TOEFL iBT 110).',
      },
      {
        question: 'What do fully funded Oxford scholarships 2026 like Rhodes cover?',
        answer:
          'Rhodes covers 100% Oxford course and college fees for 2–3 years, £19,800/year maintenance stipend (£1,650/month baseline for 2026–2027), £250 settling-in allowance, two economy-class flights to and from Oxford, UK Student Visa application fees, and the £776/year Immigration Health Surcharge (IHS).',
      },
      {
        question: 'When is the Rhodes Scholarship deadline by country constituency?',
        answer:
          'Deadlines run June through October depending on constituency—for example, July/August for India and the Commonwealth Caribbean, and October for the United States (including Puerto Rico, Guam & USVI). Selected scholars apply directly to Oxford after constituency selection via rhodeshouse.ox.ac.uk.',
      },
    ],
  },
  '/scholarships/malaysian-international-scholarship-mis': {
    path: '/scholarships/malaysian-international-scholarship-mis',
    title: 'Malaysia International Scholarship (MIS) 2026: RM 1,500/Mo',
    description:
      'Malaysian International Scholarship (MIS) 2026 by MOHE: full Master’s/PhD tuition, RM 1,500/mo stipend, May–Jun portal, eligibility & EMGS visa guide.',
    h1: 'Malaysian International Scholarship (MIS) 2026 Guide',
    quickAnswerLabel: 'Quick Answer — Malaysia International Scholarship',
    quickAnswer:
      'The Malaysian International Scholarship (MIS), funded by MOHE Malaysia, supports eligible Commonwealth, ASEAN, OIC, and partner-country postgraduates (aged ≤40 Master’s, ≤45 PhD). It covers full Master’s or PhD tuition plus an RM 1,500/month living allowance reference rate (travel excluded recently). Annual MOHE portals open May–June.',
    faqs: [
      {
        question: 'How does the Malaysia study visa (EMGS Student Pass) process work?',
        answer:
          'International students—including Pakistani and other eligible applicants—receive a conditional/unconditional offer and apply via EMGS for a Visa Approval Letter (VAL). Expect MYR 1,000+ EMGS processing/insurance plus single-entry visa fees and proof of ~MYR 1,500–2,000/month living funds (KL averages MYR 1,650–3,000/month).',
      },
      {
        question: 'What are Malaysia student visa requirements for Pakistani students?',
        answer:
          'Pakistani citizens applying to Malaysian universities such as Universiti Malaya (UM) or UPM must submit verified academic transcripts, passport validity, medical screening, English proof (IELTS 6.0+ / TOEFL iBT 60+ or English-medium degree), and financial capacity through EMGS before obtaining a single-entry visa.',
      },
      {
        question: 'Where do I verify Universiti Malaya tuition fees and MIS eligibility?',
        answer:
          'MIS applicants need a minimum CGPA 3.0/4.0 (or Second Class Upper) and admission into priority STEM/policy fields at eligible institutions including Universiti Malaya, UPM, and selected private universities. Check live UM programme tuition directly on UM’s portal and MIS rules at biasiswa.mohe.gov.my.',
      },
    ],
  },
  '/scholarships/asean-undergraduate-scholarship-singapore': {
    path: '/scholarships/asean-undergraduate-scholarship-singapore',
    title: 'ASEAN Undergraduate Scholarship 2026: NUS, NTU & SMU Aid',
    description:
      'ASEAN Undergraduate Scholarship (Singapore) 2026: full subsidized tuition at NUS, NTU & SMU, annual living stipend & accommodation grant. Apply Jan–Mar.',
    h1: 'ASEAN Undergraduate Scholarship Singapore 2026 Guide',
    quickAnswerLabel: 'Quick Answer — ASEAN Undergraduate Scholarship',
    quickAnswer:
      'The ASEAN Undergraduate Scholarship is a fully funded Bachelor’s award at Singapore’s NUS, NTU, and SMU for citizens of ASEAN member nations (excluding Singapore). It covers full subsidized tuition (after the MOE Tuition Grant), an annual living stipend, and accommodation/computer allowances. Applications run January–March with a 3-year work bond.',
    faqs: [
      {
        question: 'What should Malaysian students studying in Singapore know about this award?',
        answer:
          'Malaysian citizens are eligible as ASEAN nationals and are automatically considered alongside NUS, NTU, and SMU undergraduate admissions (January–March window). Awardees hold the MOE Tuition Grant, carrying a statutory 3-year post-graduation employment bond with a Singapore-registered company.',
      },
      {
        question: 'What does this undergraduate scholarship in Singapore cover vs exclude?',
        answer:
          'The scholarship covers full subsidized tuition fees (after MOE Tuition Grant), an annual living allowance, and accommodation/computer allowances (amounts vary slightly between NUS, NTU, and SMU). Travel allowances are not included. Singapore student living averages S$1,180–S$2,590/month.',
      },
      {
        question: 'What visa do awardees need to study in Singapore?',
        answer:
          'Admitted full-time international students apply through ICA’s SOLAR system for a Singapore Student’s Pass (S$45 processing plus S$60/S$90 issuance fee). Matriculated students at approved autonomous universities may work up to 16 hours/week during term time.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 3 — UNIVERSITIES (15)
   * ========================================================================= */
  '/universities/university-of-toronto': {
    path: '/universities/university-of-toronto',
    title: 'UofT Tuition Fees 2026: Costs in INR, Med School & Visa',
    description:
      'University of Toronto (UofT) 2026–2027: est. $38,200–$75,000/yr total (₹32.3L–₹63.4L INR), Toronto CA$1,850–3,010/mo living & Canada study permit guide.',
    h1: 'University of Toronto (UofT) 2026: Tuition & Fees Guide',
    quickAnswerLabel: 'Quick Answer — UofT Tuition & Total Costs',
    quickAnswer:
      'The University of Toronto (a public research university recognized by Ontario’s Ministry of Colleges and Universities and IRCC DLI) carries an estimated annual total international cost—including tuition plus Toronto living of CA$1,850–CA$3,010/month—of US$38,200–$75,000 (₹32.3L–₹63.4L INR; 4-year est. US$152,800–$300,000). Verify exact faculty and MD fees at planningandbudget.utoronto.ca.',
    faqs: [
      {
        question: 'Where do I verify University of Toronto med school tuition and exact fees?',
        answer:
          'UofT sets separate international tuition bands per faculty—including Engineering, Arts & Science, Rotman, and Temerty Medicine. We never estimate unverified MD tuition; check exact 2026–2027 billed fees directly on UofT’s official Tuition Fee Lookup Tool at planningandbudget.utoronto.ca/tuition-fee-lookup-tool/.',
      },
      {
        question: 'What proof of funds is required as an international student in Canada at UofT?',
        answer:
          'Outside Quebec, IRCC requires a Canadian Study Permit (CA$150 fee + CA$85 biometrics) with CA$20,635 minimum first-year living funds plus paid or proven first-year tuition and travel. Toronto monthly student living averages CA$1,850–CA$3,010.',
      },
      {
        question: 'What work rights come with a Canada education visa at UofT?',
        answer:
          'Eligible full-time students at UofT (designated IRCC DLI) may work up to 24 hours/week off-campus during term time under current IRCC policy and unlimited hours on-campus, plus full-time during scheduled academic breaks.',
      },
    ],
  },
  '/universities/university-of-sydney': {
    path: '/universities/university-of-sydney',
    title: 'USyd Tuition Fee 2026: Sydney Costs, INR & Aus Study Visa',
    description:
      'University of Sydney (USyd) 2026: est. $38,200–$75,000/yr total (₹32.3L–₹63.4L INR), Sydney AU$2,340–3,720/mo living, TEQSA & Subclass 500 visa rules.',
    h1: 'University of Sydney (USyd) 2026: Tuition & Costs Guide',
    quickAnswerLabel: 'Quick Answer — USyd Tuition Fee 2026',
    quickAnswer:
      'The University of Sydney (a TEQSA-accredited Australian public research university in New South Wales) has estimated annual total international costs—combining tuition and Sydney living of AU$2,340–AU$3,720/month—of US$38,200–$75,000 (₹32.3L–₹63.4L INR; 2-year Master’s est. US$76,400–$150,000) before scholarships. Confirm live faculty AUD fee schedules at sydney.edu.au/study/fees-and-loans.html.',
    faqs: [
      {
        question: 'What are typical tuition fees and living costs in Sydney for students?',
        answer:
          'International students in Sydney budget AU$2,340–AU$3,720/month for accommodation, food, transit, and utilities on top of programme tuition. Because USyd bills distinct annual AUD fees across Medicine, Business, Engineering, and Arts, verify exact 2026 rates at sydney.edu.au/study/fees-and-loans.html.',
      },
      {
        question: 'What are the Aus student visa (Subclass 500) requirements for USyd?',
        answer:
          'Apply for Australia’s Student Visa (Subclass 500, AU$1,600 base charge—verify live Home Affairs updates) with AU$29,710/year statutory living proof, first-year tuition, ~AU$2,000 travel, and mandatory OSHC health cover.',
      },
      {
        question: 'Can international students work while studying in Australia at USyd?',
        answer:
          'Yes. Subclass 500 student visa holders may work up to 48 hours per fortnight while courses are in session (unlimited hours for Master’s by Research and PhD students) and full-time during scheduled breaks.',
      },
    ],
  },
  '/universities/carnegie-mellon-university': {
    path: '/universities/carnegie-mellon-university',
    title: 'Carnegie Mellon University Fees 2026: INR, MSIS & MSAII',
    description:
      'Carnegie Mellon University (CMU) 2026: est. $38,200–$75,000/yr baseline total (₹32.3L–₹63.4L INR), MSIS & MSAII portal links, MSCHE & F-1 visa guide.',
    h1: 'Carnegie Mellon University (CMU) 2026: Fees & Programs',
    quickAnswerLabel: 'Quick Answer — Carnegie Mellon Fees 2026',
    quickAnswer:
      'Carnegie Mellon University (CMU in Pittsburgh, a private non-profit university accredited by MSCHE) lists an estimated baseline annual total international cost of US$38,200–$75,000 (₹32.3L–₹63.4L INR; 2-year Master’s est. US$76,400–$150,000) before institutional aid. Specialist SCS and Heinz tuition varies significantly—verify exact MSIS and MSAII figures at cmu.edu/sfs/tuition/index.html.',
    faqs: [
      {
        question: 'What are Carnegie Mellon University fees for Indian students in 2026?',
        answer:
          'Our baseline combined estimate is ₹32.3 lakhs–₹63.4 lakhs INR per year (₹64.6L–₹126.8L for a 2-year Master’s; ₹129.1L–₹253.5L for 4-year UG). Because US private tuition and Pittsburgh housing vary by school, confirm live I-20 figures at cmu.edu/sfs/tuition/index.html.',
      },
      {
        question: 'Where can I check Carnegie Mellon MSIS and CMU MSAII tuition and admissions?',
        answer:
          'The Master of Science in Information Systems (Heinz/Qatar) and Master of Science in Artificial Intelligence & Innovation (MSAII, School of Computer Science) carry specialized graduate tuition schedules. We do not invent programme quotes—verify live per-semester rates on CMU’s Student Financial Services portal.',
      },
      {
        question: 'What F-1 visa costs apply to study at CMU in the United States?',
        answer:
          'Admitted international students require a CMU Form I-20 showing full first-year Cost of Attendance, pay the $185 MRV visa fee and $350 SEVIS I-901 fee, and may work up to 20 hours/week strictly on-campus during academic terms.',
      },
    ],
  },
  '/universities/stanford-university': {
    path: '/universities/stanford-university',
    title: 'Stanford Tuition Fees 2026: Int’l Costs & Knight-Hennessy',
    description:
      'Stanford University 2026–2027: est. $38,200–$75,000/yr baseline (₹32.3L–₹63.4L INR), Bay Area living, Knight-Hennessy Scholars & WSCUC admission guide.',
    h1: 'Stanford University 2026: Tuition & Knight-Hennessy',
    quickAnswerLabel: 'Quick Answer — Stanford Tuition Fees 2026',
    quickAnswer:
      'Stanford University (a private non-profit research university accredited by WSCUC in California) shows a baseline estimated annual total international cost of US$38,200–$75,000 (₹32.3L–₹63.4L INR) before financial aid. Because Bay Area living averages $1,850–$3,100/month and actual Stanford billed budgets exceed baseline averages, verify live figures at financialaid.stanford.edu/undergrad/budget/index.html.',
    faqs: [
      {
        question: 'How does the Knight-Hennessy Scholars Stanford fellowship work?',
        answer:
          'Knight-Hennessy Scholars at Stanford is a prestigious graduate fellowship providing funding for tuition, academic/living stipends, and leadership programming across any Stanford graduate school (Master’s, PhD, MBA, JD, MD). The annual cohort deadline falls in October alongside your Stanford degree application.',
      },
      {
        question: 'What are Stanford admission requirements for international students?',
        answer:
          'Stanford admits undergraduates and graduates holistically with strong academic preparation, transcripts, essays, recommendations, and school-specific test/English standards. Because exact fee waivers and programme requirements differ across Engineering, GSB, and Humanities, check Stanford’s official admissions portals.',
      },
      {
        question: 'What US student visa fees apply to study in the USA at Stanford?',
        answer:
          'International students entering on an F-1 or J-1 visa need Stanford’s Form I-20/DS-2019 demonstrating full first-year Cost of Attendance (minus aid/fellowships), pay the $185 MRV fee plus $350 SEVIS I-901 fee, and may work up to 20 hours/week on-campus during terms.',
      },
    ],
  },
  '/universities/sorbonne-universite': {
    path: '/universities/sorbonne-universite',
    title: 'Sorbonne University 2026: Tuition, Paris Costs & CS MSc',
    description:
      'Sorbonne Université Paris 2026: est. $9,200–$22,700/yr total (₹7.8L–₹19.2L INR), Paris €1,060–1,860/mo living, VLS-TS visa & Campus France fee rules.',
    h1: 'Sorbonne University Paris 2026: Tuition & Guide',
    quickAnswerLabel: 'Quick Answer — Sorbonne University 2026',
    quickAnswer:
      'Sorbonne Université (a public research university in Paris accredited by HCERES and the French Ministry of Higher Education) carries an estimated annual total international cost of US$9,200–$22,700 (₹7.8L–₹19.2L INR). Paris student living averages €1,060–€1,860/month. Verify national differentiated versus waived tuition rates at campusfrance.org/en/tuition-fees-France.',
    faqs: [
      {
        question: 'What do international students in France pay to study at Sorbonne in 2026?',
        answer:
          'Sorbonne Université follows France’s public university tuition framework published on Campus France (differentiated non-EU fees apply unless exempted or waived by national/institutional policy). Estimated total annual living plus tuition spans US$9,200–$22,700 (₹7.8L–₹19.2L INR).',
      },
      {
        question: 'Where do I verify the Sorbonne Master Computer Science programme?',
        answer:
          'Programme-level Master’s requirements (French vs. English tracks, ECTS prerequisites, and Mon Master / Études en France portals) are published directly by Sorbonne’s Faculty of Science & Engineering. We do not invent acceptance rates or unverified MSc tuition schedules.',
      },
      {
        question: 'What visa is required to study in France 2026 at Sorbonne?',
        answer:
          'Non-EU students apply for France’s VLS-TS Étudiant visa (€50 via Campus France Études en France countries; €99 standard) showing €615/month (€7,380/year) proof of funds. Students can work up to 964 hours/year and Master’s graduates qualify for the APS/RECE permit.',
      },
    ],
  },
  '/universities/yonsei-university': {
    path: '/universities/yonsei-university',
    title: 'Yonsei University 2026: Seoul Tuition, GKS & vs Korea U',
    description:
      'Yonsei University Seoul 2026: est. $9,200–$22,700/yr total (₹7.8L–₹19.2L INR), Seoul ₩1.0M–1.77M/mo living, GKS scholarship & Korea U SKY comparison.',
    h1: 'Yonsei University Seoul 2026: Tuition, GKS & Guide',
    quickAnswerLabel: 'Quick Answer — Yonsei University 2026',
    quickAnswer:
      'Yonsei University (a comprehensive private university in Seoul accredited by Korea’s Ministry of Education and IEQAS) has an estimated annual total international cost of US$9,200–$22,700 (₹7.8L–₹19.2L INR; 4-year est. US$36,800–$90,800) before scholarships. Seoul living averages ₩1,005,000–₩1,765,000/month. Verify exact college fee schedules at oia.yonsei.ac.kr.',
    faqs: [
      {
        question: 'What should Nordic applicants (studera i Sydkorea) know about Yonsei?',
        answer:
          'International students from Sweden, Europe, and worldwide apply to Yonsei’s English-taught Underwood International College or graduate schools on the D-2 Student Visa ($60–$90 fee; $20,000 Seoul proof of funds). Eligible students may work 20–30 hrs/week depending on GPA ≥ 2.0 and TOPIK/English tier.',
      },
      {
        question: 'Can you use the GKS scholarship to study at Yonsei University?',
        answer:
          'Yes. NIIED’s Global Korea Scholarship (GKS) covers tuition, KRW 1,000,000/month (UG) or KRW 1,150,000–1,500,000/month (Master’s/PhD) plus KRW 100,000/month TOPIK 5–6 bonus and KRW 200,000 settlement grant. Graduate calls run February–March; Undergraduate calls September–October.',
      },
      {
        question: 'How does Korea University vs. Yonsei compare for international students?',
        answer:
          'Both Yonsei University and Korea University are flagship private “SKY” institutions in Seoul holding Ministry of Education & IEQAS accreditation, English-medium tracks, and GKS eligibility. Both share Seoul’s ₩1,005,000–₩1,765,000/month living benchmark—compare specific faculty syllabi directly on oia.yonsei.ac.kr and Korea University’s portal.',
      },
    ],
  },
  '/universities/aalto-university': {
    path: '/universities/aalto-university',
    title: 'Aalto University 2026: Tuition, Finland Visa & EDUFI Aid',
    description:
      'Aalto University Espoo/Helsinki 2026: est. $23,600–$47,000/yr total (₹19.9L–₹39.7L INR), €750–1,290/mo living, €800/mo permit funds & EDUFI fellowship.',
    h1: 'Aalto University Finland 2026: Tuition & Funding',
    quickAnswerLabel: 'Quick Answer — Aalto University 2026',
    quickAnswer:
      'Aalto University (a public research university in Espoo accredited by FINEEC and EDUFI) has an estimated annual total non-EU international cost of US$23,600–$47,000 (₹19.9L–₹39.7L INR; 2-year Master’s est. US$47,200–$94,000) before waivers. Helsinki/Espoo student living averages €750–€1,290/month. Verify exact non-EU tuition and scholarships at aalto.fi/en/admission-services/scholarships-and-tuition-fees.',
    faqs: [
      {
        question: 'What residence permit rules apply to study in Finland at Aalto?',
        answer:
          'Non-EU/EEA students apply via Enter Finland for a Continuous (A) Residence Permit for Studies (€350 electronic / €480 paper fee), demonstrating €800/month (€9,600 for 12 months) in living funds plus paid or exempt first-year tuition.',
      },
      {
        question: 'How does the EDUFI Fellowship Finland work for doctoral candidates?',
        answer:
          'The EDUFI Fellowship (Finnish National Agency for Education) provides a monthly living grant in Finland for 3–12 months for doctoral/visiting researchers. Individual students cannot self-apply—the hosting Finnish university submits the rolling application at least 5 months before arrival.',
      },
      {
        question: 'How does Aalto University compare with the University of Helsinki?',
        answer:
          'Both are FINEEC-accredited public research leaders in the Helsinki/Espoo metro sharing the €750–€1,290/month living benchmark. Aalto focuses on technology, design, and business, while the University of Helsinki is Finland’s comprehensive classical research university across sciences, humanities, and law.',
      },
    ],
  },
  '/universities/tohoku-university': {
    path: '/universities/tohoku-university',
    title: 'Tohoku University 2026: Tuition, MEXT Aid & Sendai Cost',
    description:
      'Tohoku University Sendai, Japan 2026: est. $9,200–$22,700/yr total (₹7.8L–₹19.2L INR), NIAD-QE & MEXT excellence status, MEXT scholarship & Ryugaku visa.',
    h1: 'Tohoku University Japan 2026: Tuition & MEXT Guide',
    quickAnswerLabel: 'Quick Answer — Tohoku University 2026',
    quickAnswer:
      'Tohoku University (a national research university in Sendai, Japan, accredited by NIAD-QE and designated under MEXT’s International Research Excellence programme) carries an estimated annual total international cost of US$9,200–$22,700 (₹7.8L–₹19.2L INR; 2-year Master’s est. US$18,400–$45,400). Confirm live tuition exemptions and MEXT options at tohoku.ac.jp/en/admissions/financial_aid.html.',
    faqs: [
      {
        question: 'Can international students use the MEXT scholarship to study in Japan at Tohoku?',
        answer:
          'Yes. MEXT covers 100% entrance, exam, and tuition fees, a tier-based monthly living stipend, and round-trip airfare. Apply via Embassy Recommendation (April–June) or University Recommendation directly through Tohoku (November–January).',
      },
      {
        question: 'What should Swedish/Nordic applicants (studera i Japan) know about Tohoku?',
        answer:
          'Swedish and other international students holding diplomatic ties with Japan qualify for MEXT and enter on a Ryugaku Student Visa via Certificate of Eligibility (JPY 3,000 fee, exempt for several nationalities; ~JPY 1.8M–2.4M/year proof of funds). Work up to 28 hrs/week with prior immigration permission.',
      },
      {
        question: 'How affordable is Sendai compared to Tokyo or Kyoto?',
        answer:
          'While our verified Japan city benchmarks list ¥120,000–¥198,000/month in Tokyo and ¥90,000–¥150,000/month in Kyoto, regional national-university cities like Sendai typically offer lower housing overhead alongside Tohoku’s tuition exemption schemes—verify live dormitory fees on tohoku.ac.jp.',
      },
    ],
  },
  '/universities/national-taiwan-university': {
    path: '/universities/national-taiwan-university',
    title: 'National Taiwan University (NTU) 2026: Fees & MOE Grants',
    description:
      'National Taiwan University (NTU) Taipei 2026: est. $9,200–$22,700/yr total (₹7.8L–₹19.2L INR), NT$15,200–29,700/mo Taipei living & MOE Taiwan award.',
    h1: 'National Taiwan University (NTU) 2026: Tuition & Guide',
    quickAnswerLabel: 'Quick Answer — NTU Taiwan Tuition 2026',
    quickAnswer:
      'National Taiwan University (NTU in Taipei, a national research university accredited by MOE Taiwan and HEEACT) lists an estimated annual total international cost of US$9,200–$22,700 (₹7.8L–₹19.2L INR; 4-year est. US$36,800–$90,800) before scholarships. Taipei student living averages NT$15,200–NT$29,700/month. Verify exact college tuition bands at admissions.ntu.edu.tw/apply/fees-and-scholarships/.',
    faqs: [
      {
        question: 'What are National Taiwan University tuition fees for international students?',
        answer:
          'Estimated total annual costs (tuition plus living) run US$9,200–$22,700 (₹7.8L–₹19.2L INR; 4-year est. US$36,800–$90,800). Because college-level credit rates vary between Engineering, Management, Medicine, and Liberal Arts, verify exact per-semester NTD bills at admissions.ntu.edu.tw/apply/fees-and-scholarships/.',
      },
      {
        question: 'How does the MOE Scholarship Taiwan support NTU students?',
        answer:
          'The MOE Taiwan Scholarship grants NT$15,000/month (Undergraduate) or NT$20,000/month (Master’s & PhD) alongside tuition support. Annual TECO mission deadlines run February 1 to March 31. Graduate students may also check TaiwanICDF (January–March 15).',
      },
      {
        question: 'What student visa is required to study at NTU Taiwan?',
        answer:
          'Admitted full-time students apply for Taiwan’s Resident Visa for Study (FS, US$66 single-entry; US$132 US reciprocal) and an Alien Resident Certificate (ARC, NT$1,000/year), showing typical university financial proof of US$3,000–US$6,000 (~NT$100,000–200,000+) or scholarship letters.',
      },
    ],
  },
  '/universities/lomonosov-moscow-state-university': {
    path: '/universities/lomonosov-moscow-state-university',
    title: 'Lomonosov Moscow State University (MSU) 2026: Fees & Aid',
    description:
      'Lomonosov Moscow State University (MSU) 2026: est. $11,300–$25,800/yr total (₹9.5L–₹21.8L INR), Moscow ₽26,100–82,600/mo & Russian Gov Quota awards.',
    h1: 'Lomonosov Moscow State University (MSU) 2026 Guide',
    quickAnswerLabel: 'Quick Answer — MSU Moscow State University',
    quickAnswer:
      'Lomonosov Moscow State University (MSU, Russia’s flagship national research university accredited by Rosobrnadzor & the Ministry of Science and Higher Education) has an estimated annual total cost of US$11,300–$25,800 (₹9.5L–₹21.8L INR). Moscow student living averages ₽26,100–₽82,600/month. Check live fees at msu.ru/en/admissions/tuition/.',
    faqs: [
      {
        question: 'Where do I verify Moscow State University tuition for 2026–2027?',
        answer:
          'MSU publishes official annual RUB tuition schedules by faculty (mechanics, physics, CS, economics, humanities, and medicine) directly at msu.ru/en/admissions/tuition/. Our combined living-plus-tuition benchmark runs US$11,300–$25,800/year (₹9.5L–₹21.8L INR).',
      },
      {
        question: 'How does the Russian Government Scholarship work for MSU applicants?',
        answer:
          'Eligible international students can compete for the Russian Government Quota & Open Doors International Scholarship, which covers state academic stipends and subsidized state dormitory access at participating Russian universities. Deadlines run September–December (Open Doors) and October–January (Quota).',
      },
      {
        question: 'What visa is required to study in Russia at MSU?',
        answer:
          'International degree students enter Russia on a single-entry Russian Student Visa issued via an official university/MVD invitation, then extend it locally through the Ministry of Internal Affairs (MVD) for the duration of their programme.',
      },
    ],
  },
  '/universities/king-saud-university': {
    path: '/universities/king-saud-university',
    title: 'King Saud University Riyadh 2026: Fees, Visa & KSU Guide',
    description:
      'King Saud University (KSU) Riyadh 2026: est. $9,200–$22,700/yr unfunded total (₹7.8L–₹19.2L INR), Riyadh SAR 2,100–5,550/mo, NCAAA & KAUST comparison.',
    h1: 'King Saud University (KSU) Riyadh 2026: Fees & Guide',
    quickAnswerLabel: 'Quick Answer — King Saud University 2026',
    quickAnswer:
      'King Saud University (KSU, Riyadh, national research university accredited by Saudi Arabia’s MOE & NCAAA/ETEC) has an unfunded estimated annual total cost of US$9,200–$22,700 (₹7.8L–₹19.2L INR). Riyadh living averages SAR 2,100–SAR 5,550/month. Verify funded graduate tracks and fees at dgs.ksu.edu.sa/en.',
    faqs: [
      {
        question: 'What visa and funding apply to study in Saudi Arabia at KSU Riyadh?',
        answer:
          'International students apply electronically for the Saudi Educational Visa via Study in Saudi Arabia / MOFA (fees vary by embassy/medical center). Most scholarship tracks provide full institutional awards, while self-funded students show university tuition and living guarantees.',
      },
      {
        question: 'How does King Saud University compare with the KAUST Fellowship?',
        answer:
          'King Saud University (Riyadh) is a comprehensive public university across medicine, engineering, sciences, and humanities. By contrast, KAUST (Thuwal) is a specialist M.S./Ph.D. science and engineering university whose KAUST Fellowship includes an annual living allowance and on-campus housing (October–January rounds).',
      },
      {
        question: 'What is the cost of living in Riyadh for KSU students in 2026?',
        answer:
          'Monthly student living expenses in Riyadh average SAR 2,100–SAR 5,550 depending on university housing vs. private accommodation. Always confirm exact international programme fees, Arabic/English prerequisites, and scholarship deadlines on dgs.ksu.edu.sa/en.',
      },
    ],
  },
  '/universities/victoria-university-of-wellington': {
    path: '/universities/victoria-university-of-wellington',
    title: 'Victoria University of Wellington 2026: Fees & Key Dates',
    description:
      'Victoria University of Wellington (VUW) 2026: est. $23,600–$47,000/yr total (₹19.9L–₹39.7L INR), Wellington NZ$1,560–2,330/mo, PhD parity & NZ study visa.',
    h1: 'Victoria University of Wellington (VUW) 2026 Guide',
    quickAnswerLabel: 'Quick Answer — Victoria University of Wellington',
    quickAnswer:
      'Victoria University of Wellington (Te Herenga Waka, public research university accredited by CUAP & NZQA) lists an estimated annual total cost of US$23,600–$47,000 (₹19.9L–₹39.7L INR). Wellington living averages NZ$1,560–NZ$2,330/month. International PhDs pay domestic tuition rates. Verify live fees at wgtn.ac.nz/students/money/fees.',
    faqs: [
      {
        question: 'Where do I verify VUW New Zealand key dates and trimester schedules?',
        answer:
          'Trimester start dates, enrolment cutoffs, and international application deadlines shift slightly each year across undergraduate, postgraduate, and PhD cohorts. Always verify official VUW key dates directly on wgtn.ac.nz alongside programme fee schedules at wgtn.ac.nz/students/money/fees.',
      },
      {
        question: 'What are the New Zealand study visa requirements for VUW students?',
        answer:
          'Applicants apply for New Zealand’s Fee Paying Student Visa (NZ$750 + NZ$100 IVL benchmark—verify live INZ calculator), showing NZ$20,000/year (NZ$1,667/month) living proof plus full first-year tuition.',
      },
      {
        question: 'What work rights do New Zealand international students get at VUW?',
        answer:
          'Eligible tertiary students may work up to 20 hours/week during term time (PhD and research Master’s students hold unlimited work rights). Qualifying NZQF Level 7+ graduates may apply for up to a 3-year Post Study Work Visa.',
      },
    ],
  },
  '/universities/iisc-bengaluru': {
    path: '/universities/iisc-bengaluru',
    title: 'IISc Bangalore 2026–2027: Fees, Data Science & Calendar',
    description:
      'Indian Institute of Science (IISc Bengaluru) 2026: est. $5,700–$14,900/yr total (₹4.8L–₹12.6L INR), UGC/MOE accredited, calendar & international admissions.',
    h1: 'IISc Bengaluru (Bangalore) 2026–2027: Fees & Guide',
    quickAnswerLabel: 'Quick Answer — IISc Bangalore 2026–2027',
    quickAnswer:
      'The Indian Institute of Science (IISc Bengaluru, a national research university accredited by UGC and India’s Ministry of Education) carries an estimated annual total international cost of US$5,700–$14,900 (₹4.8L–₹12.6L INR; 2-year Master’s est. US$11,400–$29,800) before scholarships. Verify exact programme bills and calendars directly at iisc.ac.in/admissions/international-students/.',
    faqs: [
      {
        question: 'Where can I check the IISc academic calendar 2027 and admissions dates?',
        answer:
          'IISc publishes official 2026–2027 term start dates, registration windows, and August/January research entry deadlines directly on iisc.ac.in/admissions/international-students/. Confirm live calendars before scheduling visa or travel bookings.',
      },
      {
        question: 'Where do I verify IISc Bangalore Data Science course fees?',
        answer:
          'Tuition differs across M.Tech, M.Sc, PhD, and continuing-education/online Data Science tracks, and between domestic and international candidates. Because we do not invent programme fee quotes, verify exact annual INR/USD schedules on IISc’s official admissions portal.',
      },
      {
        question: 'What student visa is required to study in India at IISc Bengaluru?',
        answer:
          'International degree students enter India on an Indian Student Visa (S-1 Regular Degree) issued upon receiving IISc’s official admission offer, followed by mandatory e-FRRO registration after arrival in Bengaluru.',
      },
    ],
  },
  '/universities/university-of-the-witwatersrand': {
    path: '/universities/university-of-the-witwatersrand',
    title: 'University of the Witwatersrand (Wits) 2026: Fees & Visa',
    description:
      'University of the Witwatersrand (Wits) Johannesburg 2026: est. $9,200–$22,700/yr total (₹7.8L–₹19.2L INR), DHET/CHE/SAQA, Section 13 visa & vs UCT.',
    h1: 'University of the Witwatersrand (Wits) 2026 Guide',
    quickAnswerLabel: 'Quick Answer — Wits University Tuition 2026',
    quickAnswer:
      'The University of the Witwatersrand (Wits in Johannesburg, a public research university accredited by DHET, CHE, and SAQA) has an estimated annual total international cost of US$9,200–$22,700 (₹7.8L–₹19.2L INR; 4-year est. US$36,800–$90,800) before funding. Confirm live ZAR faculty tuition and residence rates at wits.ac.za/study-at-wits/fees-and-funding/.',
    faqs: [
      {
        question: 'Where can I check Wits tuition fees in ZAR for 2026?',
        answer:
          'Wits publishes international tuition deposits, per-course ZAR fees, and residence rates directly on wits.ac.za/study-at-wits/fees-and-funding/. Our baseline combined living-plus-tuition benchmark runs US$9,200–$22,700/year (₹7.8L–₹19.2L INR).',
      },
      {
        question: 'What visa is required to study in South Africa at Wits?',
        answer:
          'Non-South African students apply for a Section 13 Study Visa via the Department of Home Affairs (ZAR 425 statutory fee + VFS charge where applicable), showing 12 months living proof (~ZAR 3,000–5,000+/month equiv.), full tuition, and CMS-registered medical aid.',
      },
      {
        question: 'How does University of Cape Town vs. Wits compare for international students?',
        answer:
          'Both UCT (Cape Town) and Wits (Johannesburg) are flagship DHET/CHE/SAQA-accredited South African public research universities. Cape Town living benchmarks average ZAR 10,050–ZAR 17,300/month; compare exact faculty fees and campus locations directly on each university’s official portal.',
      },
    ],
  },
  '/universities/erasmus-university-rotterdam': {
    path: '/universities/erasmus-university-rotterdam',
    title: 'Erasmus University Rotterdam 2026: Fees & MSc Finance Aid',
    description:
      'Erasmus University Rotterdam (EUR) 2026: est. $23,600–$47,000/yr non-EU total (₹19.9L–₹39.7L INR), triple-crown RSM, Master’s deadlines & IND visa.',
    h1: 'Erasmus University Rotterdam (EUR) 2026: Fees & Guide',
    quickAnswerLabel: 'Quick Answer — Erasmus University Rotterdam',
    quickAnswer:
      'Erasmus University Rotterdam (EUR, a public Dutch research university holding NVAO and triple-crown AACSB, EQUIS, and AMBA business accreditation) carries an estimated annual non-EU total cost of US$23,600–$47,000 (₹19.9L–₹39.7L INR; 2-year est. US$47,200–$94,000). Verify exact statutory versus institutional tuition rates at eur.nl/en/education/practical-matters/financial-matters/tuition-fee.',
    faqs: [
      {
        question: 'Where do I verify Erasmus University Master deadlines and MSc Finance & Investments?',
        answer:
          'Exact application cutoffs for Rotterdam School of Management (RSM) programmes—including MSc Finance & Investments—plus GMAT/GRE and English thresholds vary by non-EEA vs. EEA citizenship. Check live rounds directly on eur.nl rather than relying on third-party calendars.',
      },
      {
        question: 'What are Netherlands tuition fees for EU vs. non-EU students at EUR?',
        answer:
          'EU/EEA/Swiss students pay the Dutch national statutory tuition fee, while non-EU/EEA students pay institutional tuition set per faculty. Confirm exact 2026–2027 EUR figures at eur.nl/en/education/practical-matters/financial-matters/tuition-fee; nearby Delft living averages €995–€1,535/month.',
      },
      {
        question: 'What visa rules apply to study in the Netherlands at Erasmus?',
        answer:
          'As a recognized IND sponsor, EUR files the MVV/VVR (TEV) student permit (€228 fee) with ~€1,218+/month (€14,616/year) proof of funds. Non-EU students may work 16 hrs/week year-round (full-time Jun–Aug) and qualify for a 1-year Orientation Year (Zoekjaar) permit.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 3 — COUNTRIES (1)
   * ========================================================================= */
  '/countries/portugal': {
    path: '/countries/portugal',
    title: 'Portugal Student Visa 2026: D4 Fee, RMMG Funds & Tuition',
    description:
      'Portugal student visa 2026: Type D4 consular fee (€90), 12× RMMG proof of funds, Lisbon €870–1,440/mo living, AIMA work rules & U.Porto/ULisboa links.',
    h1: 'Portugal Student Visa 2026: D4 Rules, Costs & Universities',
    quickAnswerLabel: 'Quick Answer — Portugal Student Visa 2026',
    quickAnswer:
      'Non-EU students studying in Portugal apply for the Type D4 Residence Visa (€90 consular fee plus VFS/AIMA card fees) via vistos.mne.gov.pt, then complete biometrics for an AIMA residence card. Proof of funds equals 12 × Portugal’s statutory minimum wage (RMMG) plus accommodation. Lisbon student living averages €870–€1,440/month.',
    faqs: [
      {
        question: 'What are the key steps to study in Portugal for international students?',
        answer:
          'Secure unconditional admission and pay your enrollment deposit, gather an apostilled criminal record certificate (issued within 90 days), €30,000+ travel medical insurance, accommodation proof, and 3–6 months bank statements (or notarized Termo de Responsabilidade), then lodge the €90 D4 visa and attend AIMA biometrics.',
      },
      {
        question: 'Can international students work on a Portugal student visa?',
        answer:
          'Yes. Holders of a Portuguese Higher Education Residence Authorization may engage in subordinate or independent employment compatible with their academic schedule without a separate work visa upon notifying AIMA, plus full-time during breaks. The Portuguese Statutory National Minimum Wage (RMMG) applies.',
      },
      {
        question: 'How do University of Porto and University of Lisbon compare?',
        answer:
          'Portugal’s flagship public universities include University of Lisbon (ULisboa), University of Porto (U.Porto), and University of Coimbra. Lisbon shared student budgets average €870–€1,440/month (rent €520–€900, food €240–€360, Navegante pass €30–€40), while Porto and Coimbra remain slightly lower.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 4 — HUBS & EVERGREEN GUIDES (7)
   * ========================================================================= */
  '/universities': {
    path: '/universities',
    title: '350 Verified Universities by Country (2026 Fees & Deadlines)',
    description:
      'Browse 350 accredited universities across 130 countries in 2026. Check official regulators, tuition estimates, intake dates & 700 verified degree courses.',
    h1: '350 Verified Universities by Country (2026 Global Directory)',
    quickAnswerLabel: 'Quick Answer — Global Universities 2026',
    quickAnswer:
      'Browse 350 officially accredited universities across 130 countries, each linked directly to its national education regulator, official tuition schedule, and verified degree catalogue. Filter by country, public or private ownership, and subject area to compare 2026–2027 intake windows, cost estimates, and scholarship pathways across 700 mapped programmes worldwide.',
    faqs: [
      {
        question: 'How do you verify whether an international university is accredited?',
        answer:
          'Every university listed in this directory maps directly to its statutory national accreditation authority or education ministry register—such as ANECA in Spain, SCU in Egypt, MOE in Taiwan, or DHERST in Papua New Guinea. Always cross-check the official regulator link on the university profile before paying fees.',
      },
      {
        question: 'Can I filter universities by country, ownership type, and subject?',
        answer:
          'Yes. Use the directory filters above to narrow all 350 institutions by host country (130 jurisdictions), ownership model (Public, Private Non-Profit, or Private), and subject discipline spanning Computer Science, AI, Finance, MBA, Engineering, Public Health, Law, and Architecture.',
      },
      {
        question: 'Are tuition fees verified directly on university portals?',
        answer:
          'Where tuition varies by faculty or residency tier, profiles clearly separate indicative annual planning estimates (tuition plus city living costs) from official fee schedules and link straight to the university’s published admissions and fee pages so zero outdated numbers are disguised as fixed quotes.',
      },
    ],
  },
  '/scholarships': {
    path: '/scholarships',
    title: '150 Government & Full Scholarships 2026–2027 (Verified List)',
    description:
      'Search 150 verified 2026–2027 scholarships, including 90 fully funded government awards, monthly stipends, degree levels & official application portals.',
    h1: '150 Government & Full Scholarships (2026–2027 Directory)',
    quickAnswerLabel: 'Quick Answer — Global Scholarships 2026–2027',
    quickAnswer:
      'Compare 150 verified international scholarships for 2026–2027, including 90 fully funded awards, 51 partially funded grants, and 9 tuition discounts. Filter by host country, region, degree level, nationality group, and deadline quarter to reach official government and university portals like Türkiye Bursları, MEXT, Stipendium Hungaricum, Chevening, and Gates Cambridge.',
    faqs: [
      {
        question: 'Which government scholarships for international students are fully funded?',
        answer:
          'Major fully funded government programmes include Türkiye Bursları, MEXT (Japan), Global Korea Scholarship (GKS), Stipendium Hungaricum (Hungary), Commonwealth Scholarships (UK), Romanian MFA, MAECI (Italy), CSC (China), and MASS (Mauritius). Each listing distinguishes full tuition plus living stipend awards from partial grants.',
      },
      {
        question: 'How do you get a scholarship for study abroad in 2026–2027?',
        answer:
          'Start 9–12 months before intake by matching your degree level and citizenship with the Scholarship Eligibility Checker, checking whether embassy nomination or direct university admission is required, preparing verified transcripts and English/MOI proof, and submitting directly through the official portal before the deadline quarter.',
      },
      {
        question: 'Are scholarships grouped by Bachelor’s, Master’s, and PhD level?',
        answer:
          'Yes. Use the Study Level filter above to view Bachelor’s, Master’s, Doctorate, or Research fellowships independently. You can also filter strictly for Fully Funded Only awards or open the monthly Deadlines Calendar to track exact typical closing months across all 150 verified programmes.',
      },
    ],
  },
  '/countries': {
    path: '/countries',
    title: 'All 249 Study Abroad Countries List (2026 Visa & Cost Guide)',
    description:
      'Explore all 249 ISO-3166 countries and territories in 2026. Compare Tier 1 verified destinations, regulators, currencies, visa portals & coverage levels.',
    h1: 'All 249 Study Abroad Countries & Territories (2026 Index)',
    quickAnswerLabel: 'Quick Answer — 249 Countries Directory',
    quickAnswer:
      'This complete ISO-3166 index covers all 249 countries and territories worldwide, transparently grouped into Tier 1 (20 priority study hubs), Tier 2 (110 regional destinations), and Tier 3 (119 jurisdictions). Verified full-depth guides include official education regulators, immigration authorities, student visa fees, statutory proof of funds, work caps, and post-study work rules.',
    faqs: [
      {
        question: 'How are the 249 countries grouped into Tier 1, Tier 2, and Tier 3?',
        answer:
          'Tier 1 (20 destinations) covers major global study hubs such as Germany, Canada, Australia, UK, US, Japan, and Netherlands with full visa, living-cost, and work-right benchmarks. Tier 2 (110) covers regional destinations with baseline regulators, while Tier 3 (119) tracks remaining territories awaiting full audit.',
      },
      {
        question: 'Which countries have full-depth student visa and proof-of-funds guides?',
        answer:
          'Every Tier 1 destination and selected full-depth Tier 2 countries carry complete statutory visa fee records, official proof-of-funds amounts, part-time work limits, post-study work durations, and direct links to government immigration portals. Unaudited jurisdictions remain clearly labeled so readers avoid incomplete assumptions.',
      },
      {
        question: 'Can I search overseas countries by world region or ISO code?',
        answer:
          'Yes. Filter all 249 entries by country name, ISO-2 or Alpha-3 code, subregion, world region, coverage tier, or verification status. Each row links to the country guide along with its currency symbol, statutory education regulator website, and current data coverage percentage.',
      },
    ],
  },
  '/finder': {
    path: '/finder',
    title: 'Abroad Course & University Finder 2026 (9 Precision Filters)',
    description:
      'Search 249 countries, 350 universities, 700 courses & 150 scholarships with 9 free filters for subject, MOI waiver, tuition model & intake window.',
    h1: 'Global Study Abroad Course, University & Scholarship Finder',
    quickAnswerLabel: 'Quick Answer — Unified Study Finder',
    quickAnswer:
      'Search 249 countries, 350 accredited universities, 700 degree courses, and 150 scholarships together using nine zero-sponsor filters. Narrow options by keyword, destination country, subject, Bachelor’s/Master’s/PhD level, tuition model, degree duration, Medium of Instruction (MOI) waiver acceptance, intake month, and official verification status—all linking straight to primary portals.',
    faqs: [
      {
        question: 'Does this study finder use paid or sponsored university rankings?',
        answer:
          'No. Results are strictly unsponsored and ordered transparently from verified official datasets covering 249 countries, 350 accredited institutions, 700 official degree courses, and 150 scholarships. Every matched record links directly to its statutory regulator, official university catalogue, or government application portal.',
      },
      {
        question: 'Can I filter courses without IELTS using MOI waivers?',
        answer:
          'Yes. Use the MOI Waiver filter to match countries whose language rules accept Medium of Instruction certificates where individual universities approve them. Always confirm programme-specific English requirements on the linked university admissions page because scholarship boards may apply stricter rules than degree faculties.',
      },
      {
        question: 'What filters are included to find low-tuition or short degrees?',
        answer:
          'Select the Public / Low or Free tuition filter to highlight low-cost destinations such as Germany, France, Italy, Spain, Malaysia, China, and Russia, and use the Duration filter to separate 1-year programmes (up to 12 months), 13–24 month Master’s degrees, and longer undergraduate or doctoral tracks.',
      },
    ],
  },
  '/scholarships/eligibility': {
    path: '/scholarships/eligibility',
    title: 'Scholarship Eligibility Checker 2026–2027: Match 150 Awards',
    description:
      'Screen 150 verified scholarships by degree level (UG, Masters, PhD), citizenship, 4.0 GPA & English/MOI status. Filter 90 fully funded awards free.',
    h1: 'Scholarship Eligibility Checker 2026–2027 (UG, Masters & PhD)',
    quickAnswerLabel: 'Quick Answer — Scholarship Eligibility 2026',
    quickAnswer:
      'Screen all 150 verified scholarships—including 90 fully funded awards—by citizenship, target host country, funding tier, degree level (Bachelor’s, Master’s, Doctorate, or Research), 4.0-scale GPA, and English or MOI status. Each card clearly marks Eligible, More Information Required, or Not Eligible with rule explanations and official portal links.',
    faqs: [
      {
        question: 'How does the nationality and degree-level scholarship screening work?',
        answer:
          'Select your passport country and target level (Bachelor’s, Master’s, PhD, or Research). The checker automatically enforces host-country citizen exclusions and checks membership rules for Commonwealth, ASEAN, Non-EEA, and bilateral partner awards, flagging country-quota scholarships that need annual verification on the official portal.',
      },
      {
        question: 'What GPA do I need for fully funded international scholarships?',
        answer:
          'Indicative GPA thresholds vary by award. Entering your GPA on a 4.0 scale flags programmes where you meet the typical benchmark, fall slightly below holistic review ranges, or sit noticeably below standard cutoffs. Use the ECTS & GPA Conversion Guide to translate percentages or 10-point CGPAs first.',
      },
      {
        question: 'Can I check scholarships without IELTS if my degree was in English?',
        answer:
          'Choosing MOI (Medium of Instruction) marks awards as More Information Required because waiver policies vary sharply by university and scholarship committee. Always verify whether your target scholarship board requires an official IELTS or TOEFL report before submitting your final application.',
      },
    ],
  },
  '/guides/credit-transfer-ects-grading-scale-and-gpa-conversion-guide': {
    path: '/guides/credit-transfer-ects-grading-scale-and-gpa-conversion-guide',
    title: 'ECTS to GPA Conversion Guide 2026: Bavarian Formula & Scales',
    description:
      'Convert ECTS grades, US 4.0 GPA, UK honours, Dutch scales & Indian 10-point CGPA using the official KMK Modified Bavarian Formula (2026 guide).',
    h1: 'ECTS Grading Scale, Credit Transfer & GPA Conversion Guide',
    quickAnswerLabel: 'Quick Answer — ECTS & GPA Conversion',
    quickAnswer:
      'Use the official KMK Modified Bavarian Formula to convert international grades onto the German 1.0–4.0 scale (truncated after one decimal, never rounded up). Under Bologna rules, a Master’s requires 300 cumulative ECTS—meaning 3-year (180 ECTS) Bachelor’s holders typically take 2-year (120 ECTS) Master’s programmes, while 4-year (240 ECTS) degrees unlock 1-year tracks.',
    faqs: [
      {
        question: 'In the Modified Bavarian Formula, is the German grade rounded or truncated?',
        answer:
          'Under the official Standing Conference of the Ministers of Education and Cultural Affairs (KMK) resolution, the converted German grade is truncated after the first decimal place and never rounded up. For example, a calculated result of 1.98 becomes 1.9, while 2.59 becomes 2.5.',
      },
      {
        question: 'How do U.S. GPA, UK Honours, and Indian CGPA map to German grades?',
        answer:
          'Indicatively, German 1.0–1.5 (Sehr Gut) corresponds to U.S. 3.70–4.00, UK First-Class Honours (70%+), and Indian CGPA 8.8–10.0. German 1.6–2.5 (Gut) corresponds roughly to U.S. 3.00–3.69, UK Upper Second-Class 2:1 (60%–69%), and Indian CGPA 7.0–8.7, depending on your home university’s minimum passing grade.',
      },
      {
        question: 'What if my transcript does not list a minimum passing grade (N_min)?',
        answer:
          'Request an official Grading System or Credit System Certificate from your registrar or download the official Academic Regulations PDF published by your university showing the minimum passing and maximum grades. Upload that document alongside your transcript when applying via uni-assist or university portals.',
      },
    ],
  },
  '/guides/stem-ai-masters-degrees-under-5000-eur-in-europe': {
    path: '/guides/stem-ai-masters-degrees-under-5000-eur-in-europe',
    title: 'AI & STEM Master’s Under €5,000/yr in Europe (2026 Tuition)',
    description:
      'Compare English-taught AI, CS & Data Science Master’s under €5,000/yr in Germany (€0), Austria (€1,453), Luxembourg (€800), Italy & France (2026).',
    h1: 'STEM & AI Master’s Under €5,000/Year in Europe (2026 Guide)',
    quickAnswerLabel: 'Quick Answer — Affordable EU AI Master’s',
    quickAnswer:
      'English-taught public AI and Computer Science Master’s degrees under €5,000/year include Germany at €0 tuition (~€300–€700/yr semester fees), Luxembourg at €800/year, Austria at €1,453.44/year (€726.72/semester), Italy at €156–€3,900/year (ISEE income-indexed), and France at €243/year (waived) or €3,879/year under national differentiated tariffs.',
    faqs: [
      {
        question: 'Are low-tuition €800–€3,879 European AI Master’s recognized worldwide?',
        answer:
          'Yes. Accredited public universities in Germany, Austria, Luxembourg, Italy, and France award Bologna-compliant 120-ECTS Master’s degrees at EQF Level 7. These qualifications are widely recognized across the European Union, UK ENIC, and U.S. or Canadian WES credential evaluations.',
      },
      {
        question: 'Why are public STEM and Data Science Master’s fees so low in Europe?',
        answer:
          'Continental European states fund higher education directly from national and regional tax budgets rather than student tuition revenue, subsidizing roughly 80% to 100% of instructional costs—including for non-EU international applicants at many state universities like LMU Munich, TU Berlin, and TU Wien.',
      },
      {
        question: 'What undergraduate background is required for European AI Master’s?',
        answer:
          'Consecutive European M.Sc. programmes generally require a related Bachelor’s degree (180–240 ECTS) with verified coursework credits in Mathematics (Linear Algebra, Calculus, Probability and Statistics) plus Computer Science foundations (Algorithms, Programming, and Software Engineering), unlike UK conversion Master’s tracks.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 4 — TIER-1 VERIFIED COUNTRIES (5)
   * ========================================================================= */
  '/countries/japan': {
    path: '/countries/japan',
    title: 'Study in Japan 2026: Student Visa (COE), Costs & Work Rules',
    description:
      'Japan student visa (Ryugaku) 2026: JPY 3,000 fee, COE proof of funds (~JPY 1.8M–2.4M/yr), 28 hr/wk work permit, MEXT scholarship & university links.',
    h1: 'Study in Japan 2026: Ryugaku Visa, Costs & Scholarships',
    quickAnswerLabel: 'Quick Answer — Study in Japan 2026',
    quickAnswer:
      'International students in Japan require a Ryugaku Student Visa issued after obtaining a Certificate of Eligibility (COE). The single-entry consular fee is JPY 3,000 (exempt for several nationalities). Financial capacity typically equals JPY 1.8M–2.4M/year covering first-year tuition plus living costs. Part-time work is capped at 28 hours/week only with a separate permit.',
    faqs: [
      {
        question: 'How much proof of funds is required for a Japan student visa (COE)?',
        answer:
          'Japan’s Immigration Services Agency evaluates COE financial capacity by university and city. National universities typically request a bank balance letter covering first-year tuition plus roughly JPY 1.2M–1.5M in annual living costs—commonly totaling JPY 1.8M–2.4M equivalent per year.',
      },
      {
        question: 'Can international students work part-time in Japan?',
        answer:
          'Yes, up to 28 hours per week during academic terms (and up to 8 hours per day during official long vacations), strictly after obtaining Permission to Engage in Activity Other Than That Permitted under the Status of Residence from immigration.',
      },
      {
        question: 'What post-study work options and scholarships exist in Japan?',
        answer:
          'Graduates may apply for a 6-month job-hunting visa (renewable once to 12 months) or designated pathways up to 2 years, then convert to a work status upon hiring. Major funding includes the fully funded MEXT Japanese Government Scholarship covering tuition, stipend, and round-trip flights.',
      },
    ],
  },
  '/countries/australia': {
    path: '/countries/australia',
    title: 'Australia Student Visa 2026: AU$1,600 Fee & AU$29,710 Funds',
    description:
      'Australia Subclass 500 student visa 2026: AU$1,600 base fee, AU$29,710/yr living proof, 48 hrs/fortnight work cap, 2–3 yr PSW & university costs.',
    h1: 'Study in Australia 2026: Subclass 500 Visa, Funds & Fees',
    quickAnswerLabel: 'Quick Answer — Australia Student Visa 2026',
    quickAnswer:
      'Australia’s Student Visa (Subclass 500) carries a base application charge of AU$1,600 (verify Home Affairs updates before lodging). Single applicants must show AU$29,710/year in living funds plus unpaid first-year tuition and roughly AU$2,000 travel. Work rights allow 48 hours per fortnight during term, with 2–3 year post-study work pathways for eligible graduates.',
    faqs: [
      {
        question: 'What is the Australia Subclass 500 student visa fee and proof of funds?',
        answer:
          'The statutory base application charge is AU$1,600 (check Home Affairs for current updates or dependent fees). Primary single applicants must demonstrate 12-month living capacity of AU$29,710 plus first-year tuition (minus prepaid deposits) and approximately AU$2,000 for travel expenses.',
      },
      {
        question: 'How many hours can international students work in Australia?',
        answer:
          'Subclass 500 student visa holders may work up to 48 hours per fortnight while their course is in session, and unlimited hours during scheduled course breaks. Always confirm current conditions on your official Visa Grant Notice before starting employment.',
      },
      {
        question: 'How long is post-study work in Australia after Bachelor’s or Master’s?',
        answer:
          'Eligible graduates typically qualify for 2 years after a Bachelor’s degree or 2–3 years after a Master’s degree on post-study work streams, subject to Australian study requirements and Home Affairs policy. Major national funding includes Australia Awards and the Research Training Program (RTP).',
      },
    ],
  },
  '/countries/canada': {
    path: '/countries/canada',
    title: 'Canada Study Permit 2026: CA$20,635 Funds, Fee & PGWP Guide',
    description:
      'Canada study permit 2026 (IRCC): CA$150 fee + CA$85 biometrics, CA$20,635 living proof outside Quebec, 24 hr/wk work cap & up to 3-yr PGWP rules.',
    h1: 'Study in Canada 2026: IRCC Study Permit, Funds & PGWP',
    quickAnswerLabel: 'Quick Answer — Canada Study Permit 2026',
    quickAnswer:
      'Canada’s IRCC Study Permit costs CA$150 plus CA$85 for biometrics (plus eTA or TRV where applicable). Outside Quebec, single applicants must prove CA$20,635 in first-year living expenses (indexed to 75% of LICO) plus full first-year tuition and return travel. Eligible students may work 24 hours/week off-campus and apply for up to a 3-year PGWP.',
    faqs: [
      {
        question: 'How much money is required for a Canada study permit outside Quebec?',
        answer:
          'Immigration, Refugees and Citizenship Canada (IRCC) requires CA$20,635 for a single student outside Quebec for first-year living expenses (indexed annually to 75% of LICO), plus full first-year tuition fees and return transportation costs.',
      },
      {
        question: 'How much does the Canada student visa (Study Permit) cost?',
        answer:
          'The official IRCC Study Permit application fee is CA$150, plus CA$85 for biometrics collection per individual applicant. Separate fees apply if you require restoration or study-permit extensions later; always verify live fees on canada.ca.',
      },
      {
        question: 'What are off-campus work rights and PGWP duration in Canada?',
        answer:
          'Eligible full-time students at Designated Learning Institutions may work up to 24 hours per week off-campus during regular academic sessions under IRCC policy. Graduates from eligible programmes can qualify for a Post-Graduation Work Permit (PGWP) of up to 3 years.',
      },
    ],
  },
  '/countries/belgium': {
    path: '/countries/belgium',
    title: 'Belgium Student Visa 2026: €180 Type D Fee, Funds & Work',
    description:
      'Belgium Type D student visa 2026: €180 consular fee + IBZ administrative fee, ~€800+/mo solvency norm, 20 hr/wk work cap & 12-mo search year.',
    h1: 'Study in Belgium 2026: Type D Visa, Funds & Tuition Rules',
    quickAnswerLabel: 'Quick Answer — Belgium Student Visa 2026',
    quickAnswer:
      'Non-EU students in Belgium apply for a Long-Stay Type D Student Visa (€180 consular fee plus IBZ administrative redevance fee) followed by a municipal Type A residence card. Proof of solvency follows IBZ’s annually indexed norm (approx. €800+/month × 12) plus unpaid tuition. Students can work 20 hours/week during term and receive a 12-month non-renewable search year.',
    faqs: [
      {
        question: 'What proof of funds does Belgium IBZ require for a student visa?',
        answer:
          'Belgium’s Immigration Office (IBZ) indexes the monthly minimum means of subsistence annually—approximately €800+ per month multiplied by 12 months, plus any unpaid tuition fees. Students may prove solvency via personal bank accounts, blocked university accounts, or an official Annex 32 sponsor commitment.',
      },
      {
        question: 'What are the tuition regulators and visa fees in Belgium?',
        answer:
          'Higher education is regulated by the Flemish Ministry of Education and the Wallonia-Brussels Federation. The Type D consular visa costs €180 plus the IBZ administrative immigration fee (redevance), which varies depending on whether your institution is public or private.',
      },
      {
        question: 'Can international students work and stay after graduating in Belgium?',
        answer:
          'Yes. Non-EU student residents may work up to 20 hours per week during academic terms (and longer during official breaks) subject to statutory registration rules. Upon graduating, eligible students can apply for a 12-month non-renewable orientation/search year residence permit.',
      },
    ],
  },
  '/countries/italy': {
    path: '/countries/italy',
    title: 'Study in Italy 2026: €50 Visa D Fee, ISEE Tuition & Funds',
    description:
      'Italy Type D student visa 2026: €50 consular fee (+ ~€110–130 permesso), €6,079/yr INPS proof of funds, 20 hr/wk work cap, MAECI aid & ISEE fees.',
    h1: 'Study in Italy 2026: Type D Visa, Tuition & Scholarships',
    quickAnswerLabel: 'Quick Answer — Study in Italy 2026',
    quickAnswer:
      'Italy’s National Study Visa (Type D) costs €50 at consulates plus roughly €110–€130 post-arrival for the Permesso di Soggiorno per Studio. Embassies apply the INPS social allowance benchmark (~€467.65/month × 13, or ~€6,079/year) plus tuition and return travel. Students may work 20 hours/week (1,040 hours/year max) and claim a 9–12 month post-study stay.',
    faqs: [
      {
        question: 'How much bank balance is needed for an Italy student visa in 2026?',
        answer:
          'Italian embassies apply the statutory annual INPS minimum social allowance benchmark of roughly €467.65/month × 13 (~€6,079–€7,000/year depending on consular rounding), plus confirmed accommodation, tuition obligations, and return ticket coverage.',
      },
      {
        question: 'How does ISEE tuition pricing work at Italian public universities?',
        answer:
          'Under Italy’s Ministry of University and Research (MUR), public university tuition is frequently calculated using household income brackets (ISEE / ISEE parificato). This allows eligible domestic and international students to pay sharply reduced annual fees, alongside MAECI and regional DSU awards.',
      },
      {
        question: 'Can international students work in Italy on a study permit?',
        answer:
          'Yes. Holders of a valid Permesso di Soggiorno per Studio may work part-time up to 20 hours per week, capped at 1,040 hours per year. After graduation, eligible Master’s and PhD students can request a 9 to 12 month residence permit to seek employment.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 4 — HIGH-IMPRESSION UNIVERSITIES (6)
   * ========================================================================= */
  '/universities/cairo-university': {
    path: '/universities/cairo-university',
    title: 'Cairo University 2026: Fees, Deadlines, Courses & SCU Status',
    description:
      'Cairo University (Giza, est. 1908): est. $9,200–$22,700/yr total, SCU & NAQAAE accredited. Check Computer Eng, MSc Biotechnology & Fall deadlines.',
    h1: 'Cairo University (Giza) 2026: Fees, Admissions & Courses',
    quickAnswerLabel: 'Quick Answer — Cairo University 2026',
    quickAnswer:
      'Cairo University is Egypt’s flagship public research university in Giza (est. 1908), accredited by the Supreme Council of Universities (SCU) and NAQAAE. Planning estimates combine tuition and local living at US$9,200–$22,700/year. Priority international Fall 2026–2027 windows typically run November–March, spanning English credit-hour tracks in Computer Engineering and Biotechnology.',
    faqs: [
      {
        question: 'Which verified degree programmes are featured at Cairo University?',
        answer:
          'This directory indexes Cairo University’s 5-year B.Sc. in Computer & Communication Engineering (Credit Hour System) and 2-year M.Sc. in Biotechnology & Molecular Biology, both starting in September. Verify programme-specific international tuition directly on Cairo University’s official fee schedule.',
      },
      {
        question: 'When do international applications open at Cairo University?',
        answer:
          'The Fall 2026–2027 priority international window typically runs November through March for visa-requiring applicants, with Spring intake cycles opening August through October. Always confirm exact annual faculty cutoff dates and document legalization steps with Cairo University admissions.',
      },
      {
        question: 'Who accredits Cairo University degrees internationally?',
        answer:
          'Cairo University is a public state institution regulated by Egypt’s Supreme Council of Universities (SCU) and quality-assured by NAQAAE (National Authority for Quality Assurance and Accreditation of Education). Confirm credit or licensure equivalency with your home regulator before applying.',
      },
    ],
  },
  '/universities/university-of-barcelona': {
    path: '/universities/university-of-barcelona',
    title: 'University of Barcelona (UB) 2026: Fees, Data Science & Visa',
    description:
      'University of Barcelona (est. 1450): est. $14,444–$29,720/yr total, ANECA/AQU accredited. Check MSc Data Science, Biomedical Sciences & Spain visa.',
    h1: 'University of Barcelona (UB) 2026: Fees, Courses & Deadlines',
    quickAnswerLabel: 'Quick Answer — University of Barcelona 2026',
    quickAnswer:
      'University of Barcelona (UB, est. 1450) is a public research university accredited by ANECA and AQU Catalunya. Total annual planning budgets (tuition plus Barcelona living costs) average US$14,444–$29,720/year. Priority non-EU Fall 2026–2027 windows run November–March, including its 1-year (60 ECTS) M.Sc. in Fundamentals of Data Science.',
    faqs: [
      {
        question: 'Does University of Barcelona offer a Data Science Master’s?',
        answer:
          'Yes. UB offers the 1-year (60 ECTS) Master’s Degree in Fundamentals of Data Science starting each September, alongside its 4-year (240 ECTS) Bachelor’s in Biomedical Sciences. Check UB’s official fee schedule for credit-based EU vs. non-EU tuition rates.',
      },
      {
        question: 'How much is the student cost of living in Barcelona at UB?',
        answer:
          'Barcelona student living costs average €960–€1,560 per month (rent €600–€1,020, food €250–€370). Combined with tuition, total annual planning budgets range from US$14,444 to US$29,720/year. Non-EU applicants must also meet Spain’s Type D student visa (€80 fee) requirements.',
      },
      {
        question: 'What are UB’s accreditation bodies and Spain study rules?',
        answer:
          'UB degrees are accredited by ANECA (Spain) and AQU Catalunya (Catalonia). Non-EU students studying in Spain should target the Fall priority window (November–March) so admission letters arrive in time for consular Type D visa processing.',
      },
    ],
  },
  '/universities/american-university-of-sharjah': {
    path: '/universities/american-university-of-sharjah',
    title: 'AUS Sharjah 2026: Fees, Requirements, B.Arch & MSc Finance',
    description:
      'American University of Sharjah (AUS): est. $23,600–$47,000/yr total, UAE CAA & Middle States accredited. Check Aug/Jan intakes & degree tracks.',
    h1: 'American University of Sharjah (AUS) 2026: Fees & Admissions',
    quickAnswerLabel: 'Quick Answer — AUS Sharjah 2026',
    quickAnswer:
      'American University of Sharjah (AUS, est. 1997) is a private non-profit university holding dual UAE CAA and U.S. Middle States accreditation. Indicative annual totals (tuition plus Sharjah living) stand at US$23,600–$47,000/year. Fall priority runs November–April (regular May–July), and Spring runs October–December, with August and January intakes.',
    faqs: [
      {
        question: 'Is American University of Sharjah accredited in the US and UAE?',
        answer:
          'Yes. AUS is licensed by the UAE Ministry of Education’s Commission for Academic Accreditation (CAA) and holds institutional accreditation from the Middle States Commission on Higher Education (MSCHE) in the United States. Its 5-year B.Arch. is also NAAB-accredited.',
      },
      {
        question: 'What degree programmes are indexed for AUS Sharjah?',
        answer:
          'Key indexed programmes include the 5-year NAAB-accredited Bachelor of Architecture (B.Arch.) and the 1.5–2 year Master of Science in Finance (MSF). Both programmes offer August and January intake starts; verify exact credit-hour tuition on AUS’s official fee schedule.',
      },
      {
        question: 'What are AUS requirements and UAE student visa costs?',
        answer:
          'AUS follows U.S.-style rolling cycles: Fall Priority/Early runs November–April, Fall Regular May–July, and Spring October–December. International students in the UAE should budget roughly AED 2,000–3,500+ for university-sponsored student residence visas, Emirates ID, and medical screening.',
      },
    ],
  },
  '/universities/national-yang-ming-chiao-tung-university': {
    path: '/universities/national-yang-ming-chiao-tung-university',
    title: 'NYCU Taiwan 2026: Tuition Estimate, EECS AI & MOE Funding',
    description:
      'NYCU (Hsinchu / Taipei): est. $9,200–$22,700/yr total, MOE Taiwan accredited. Explore EECS AI & Semiconductors MSc, Feb/Sep intakes & scholarships.',
    h1: 'National Yang Ming Chiao Tung University (NYCU) 2026 Guide',
    quickAnswerLabel: 'Quick Answer — NYCU Taiwan 2026',
    quickAnswer:
      'National Yang Ming Chiao Tung University (NYCU, Hsinchu/Taipei) is a flagship public research university accredited by Taiwan’s Ministry of Education (MOE). Combined annual budgets average US$9,200–$22,700/year. Priority international Fall windows run November–March (Spring August–October), featuring its 2-year English EECS AI & Semiconductors Master’s and MOE Scholarship eligibility.',
    faqs: [
      {
        question: 'Does NYCU offer English-taught AI and semiconductor degrees?',
        answer:
          'Yes. NYCU offers the 2-year M.Sc. in Electrical Engineering and Computer Science (EECS International Graduate Program) focused on AI and Semiconductors, with both September and February intakes. Confirm official per-semester tuition directly on NYCU’s admissions website.',
      },
      {
        question: 'Can international students use the MOE Taiwan Scholarship at NYCU?',
        answer:
          'Yes. As an accredited public Taiwanese university, NYCU admits MOE Taiwan Scholarship recipients. The award covers up to NT$40,000 per semester in tuition plus NT$15,000–NT$20,000/month stipends via TECO missions (standard window February 1–March 31).',
      },
      {
        question: 'What is the annual estimated cost of studying at NYCU?',
        answer:
          'Total indicative annual planning estimates combining tuition and student living expenses across Hsinchu or Taipei range from US$9,200 to US$22,700/year. Actual expenses depend on dormitory vs. private housing, laboratory fees, and departmental tuition waivers.',
      },
    ],
  },
  '/universities/university-of-helsinki': {
    path: '/universities/university-of-helsinki',
    title: 'University of Helsinki 2026: Fees, Data Science & PhD Guide',
    description:
      'University of Helsinki (est. 1640): est. $20,720–$42,716/yr total, FINEEC/EDUFI accredited. Check MSc Data Science (120 ECTS) & PhD intakes.',
    h1: 'University of Helsinki 2026: Tuition, Courses & Admissions',
    quickAnswerLabel: 'Quick Answer — University of Helsinki 2026',
    quickAnswer:
      'University of Helsinki (est. 1640) is Finland’s oldest public research university, evaluated by FINEEC and EDUFI. Combined annual estimates (tuition plus Helsinki living costs) range from US$20,720 to US$42,716/year for non-EU students. Priority international Fall windows run November–March, spanning its 2-year M.Sc. in Data Science and 4-year doctoral tracks.',
    faqs: [
      {
        question: 'What English postgraduate programmes are listed at Helsinki?',
        answer:
          'Key indexed programmes include the 2-year (120 ECTS) Master’s Programme in Data Science starting in September and the 4-year full-time Doctoral Programme in Biomedicine / Integrative Life Science (September and January intakes). Check official tuition schedules on helsinki.fi.',
      },
      {
        question: 'Are EU/EEA students exempt from tuition at University of Helsinki?',
        answer:
          'Yes, in Finland EU/EEA and Swiss citizens pay no degree tuition, while non-EU/EEA students in English-taught Bachelor’s and Master’s programmes pay statutory tuition unless awarded a tuition waiver or fellowship such as university grants or EDUFI doctoral fellowships.',
      },
      {
        question: 'How does the EDUFI Fellowship work for studying in Finland?',
        answer:
          'Finnish doctoral degrees charge zero tuition fees for all nationalities. The EDUFI Fellowship provides a monthly living grant for 3–12 months for doctoral researchers studying in Finland, applied through the host university at least 5 months before the intended start date.',
      },
    ],
  },
  '/universities/university-of-papua-new-guinea': {
    path: '/universities/university-of-papua-new-guinea',
    title: 'UPNG Port Moresby 2026: Fees, MPH & LLB Admissions Guide',
    description:
      'University of Papua New Guinea (UPNG, est. 1965): est. $8,840–$22,200/yr total, DHERST accredited. Check MPH, LL.B. & February intake details.',
    h1: 'University of Papua New Guinea (UPNG) 2026: Fees & Courses',
    quickAnswerLabel: 'Quick Answer — UPNG Port Moresby 2026',
    quickAnswer:
      'University of Papua New Guinea (UPNG, Port Moresby, est. 1965) is PNG’s flagship public university accredited by DHERST. Combined annual estimates (tuition plus living costs) range from US$8,840 to US$22,200/year. Indexed English-medium programmes include its 2-year Master of Public Health (MPH) and 4-year LL.B., both operating on a February intake.',
    faqs: [
      {
        question: 'Which degrees are featured at UPNG Port Moresby?',
        answer:
          'Verified programmes indexed here include the 2-year Master of Public Health (MPH) within the School of Medicine and Health Sciences and the 4-year Bachelor of Laws (LL.B.). Both degrees begin in the February academic semester.',
      },
      {
        question: 'Who accredits University of Papua New Guinea?',
        answer:
          'UPNG is regulated and accredited by Papua New Guinea’s Department of Higher Education, Research, Science and Technology (DHERST). Verify official tuition fee structures and Pacific regional scholarship eligibility directly on UPNG’s official admissions pages.',
      },
      {
        question: 'What is the estimated total annual budget at UPNG?',
        answer:
          'Indicative planning budgets combining estimated international tuition and Port Moresby living expenses sit between US$8,840 and US$22,200 per year. Always confirm exact published non-citizen fee schedules and housing charges prior to enrolling.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 4 — HIGH-IMPRESSION COURSES (5)
   * ========================================================================= */
  '/courses/ku-mph-public-health': {
    path: '/courses/ku-mph-public-health',
    title: 'Kenyatta University MPH 2026: Intakes, Duration & Fee Link',
    description:
      'Master of Public Health (MPH) at Kenyatta University (KU), Kenya: 2 yrs full-time, English-taught, Sep & Jan intakes. Check official KU fee schedule.',
    h1: 'Kenyatta University (KU) Master of Public Health (MPH) 2026',
    quickAnswerLabel: 'Quick Answer — Kenyatta University MPH',
    quickAnswer:
      'Kenyatta University’s Master of Public Health (MPH) in Kenya is a 2-year full-time postgraduate degree taught in English with two annual intakes in September and January. Exact semester tuition varies by nationality and track—verify current East African and international fees directly on KU’s official fee schedule before submitting your application.',
    faqs: [
      {
        question: 'How long is the Master of Public Health at Kenyatta University?',
        answer:
          'The MPH at Kenyatta University is structured as a 2-year full-time Master’s programme delivered in English on campus. Candidates should check course specialization tracks, fieldwork components, and thesis requirements on ku.ac.ke.',
      },
      {
        question: 'When are the intakes for KU’s MPH programme?',
        answer:
          'Kenyatta University offers two verified intake starts for the Master of Public Health: September and January. International applicants should submit transcripts and academic credential verifications early to allow for clearance and Kenyan student pass processing.',
      },
      {
        question: 'Where can I check official MPH tuition fees at Kenyatta University?',
        answer:
          'Because university fees differentiate between East African Community citizens and other international applicants, always confirm exact per-semester rates on Kenyatta University’s official fee schedule at ku.ac.ke rather than relying on third-party fee tables.',
      },
    ],
  },
  '/courses/uva-msc-finance': {
    path: '/courses/uva-msc-finance',
    title: 'UvA MSc Finance 2026: 1-Year (60 ECTS) Amsterdam Guide & Fees',
    description:
      'M.Sc. Finance at University of Amsterdam (UvA): 1 yr (60 ECTS), full-time English, September intake. Check Dutch visa, NL Scholarship & official fees.',
    h1: 'University of Amsterdam (UvA) M.Sc. Finance 2026 Guide',
    quickAnswerLabel: 'Quick Answer — UvA M.Sc. Finance 2026',
    quickAnswer:
      'The University of Amsterdam (UvA) M.Sc. Finance is a 1-year (60 ECTS) full-time English-taught Master’s degree starting every September in Amsterdam, Netherlands. Non-EU students pay institutional tuition set on uva.nl, may apply for the NL Scholarship (€5,000 first-year grant), and qualify for the Dutch Zoekjaar post-study work year after graduating.',
    faqs: [
      {
        question: 'How long is the UvA Master in Finance and when does it start?',
        answer:
          'The M.Sc. Finance at University of Amsterdam runs for 1 year (60 ECTS credits) full-time in English, with a single annual intake in September. Check the official UvA admissions portal for non-EU versus EU/EEA application cutoff dates.',
      },
      {
        question: 'How do UvA tuition fees differ for EU and non-EU students?',
        answer:
          'In the Netherlands, statutory tuition applies to EU/EEA nationals while non-EU students pay higher institutional fees set annually by each university. Verify exact 2026–2027 UvA M.Sc. Finance tuition on uva.nl and compare Amsterdam monthly living budgets.',
      },
      {
        question: 'Are scholarships and post-study work available for UvA Finance graduates?',
        answer:
          'Non-EU Master’s admits can check eligibility for the NL Scholarship (€5,000 first-year grant) and university merit awards. Graduates from accredited Dutch Master’s degrees qualify for the 1-year Orientation Year (Zoekjaar) job-search permit.',
      },
    ],
  },
  '/courses/cambridge-master-of-finance': {
    path: '/courses/cambridge-master-of-finance',
    title: 'Cambridge MFin 2026: 12-Month Judge Business School Guide',
    description:
      'Master of Finance (MFin) at Cambridge Judge Business School: 12 mos full-time, English, Sep intake. Check fees schedule, Gates Cambridge & UK visa.',
    h1: 'University of Cambridge Master of Finance (MFin) 2026 Guide',
    quickAnswerLabel: 'Quick Answer — Cambridge MFin 2026',
    quickAnswer:
      'The Master of Finance (MFin) at University of Cambridge Judge Business School is a 12-month full-time degree taught in English with a single September intake. Verify exact annual tuition and college charges directly on jbs.cam.ac.uk. Eligible international admits may explore Gates Cambridge Scholarships (£21,000/yr plus full fees) and UK Student Route rules.',
    faqs: [
      {
        question: 'How long is the Cambridge Master of Finance (MFin) programme?',
        answer:
          'Cambridge Judge Business School’s MFin is a 12-month full-time postgraduate programme delivered entirely in English, starting once a year in September. Because it is a post-experience finance degree, confirm minimum work-experience rules on jbs.cam.ac.uk.',
      },
      {
        question: 'Where do I check exact 2026–2027 Cambridge MFin tuition fees?',
        answer:
          'Because business-school tuition, college fees, and living costs update each academic cycle, verify exact current figures directly on the official Cambridge Judge Business School MFin programme page and review our University of Cambridge tuition hub.',
      },
      {
        question: 'Can MFin applicants apply for Gates Cambridge or external UK aid?',
        answer:
          'Non-UK citizens admitted to eligible postgraduate courses at Cambridge may review Gates Cambridge Scholarship criteria (note specific course exclusions each year directly on gatescambridge.org) alongside Commonwealth and home-country employer sponsorships.',
      },
    ],
  },
  '/courses/ucl-msc-machine-learning-and-artificial-intelligence': {
    path: '/courses/ucl-msc-machine-learning-and-artificial-intelligence',
    title: 'UCL MSc Machine Learning 2026: 12-Month CS Dept & Fee Guide',
    description:
      'MSc Machine Learning at UCL (Dept of Computer Science): 12 mos full-time, English, Sep intake. Verify official tuition, London costs & UK visa rules.',
    h1: 'UCL MSc Machine Learning (Computer Science) 2026 Guide',
    quickAnswerLabel: 'Quick Answer — UCL MSc Machine Learning',
    quickAnswer:
      'UCL’s MSc Machine Learning in the Department of Computer Science is a 12-month full-time English-taught postgraduate degree starting in September in London, UK. Confirm exact overseas tuition on ucl.ac.uk and budget London living expenses of £1,430–£2,345/month. International applicants should check UK Student Visa requirements and Commonwealth funding early.',
    faqs: [
      {
        question: 'How long is UCL’s MSc Machine Learning programme?',
        answer:
          'Offered by UCL’s Department of Computer Science in London, the MSc Machine Learning runs 12 months full-time in English, with one annual intake in September covering core machine learning theory, applied modules, and a research project.',
      },
      {
        question: 'How much should I budget for living in London at UCL?',
        answer:
          'Current London international student living estimates average £1,430–£2,345 per month covering rent, food, transit, and utilities—separate from tuition. Check official overseas fees directly on UCL’s graduate prospectus page before applying.',
      },
      {
        question: 'Are international scholarships available for UCL postgraduate AI degrees?',
        answer:
          'Eligible Master’s applicants from Commonwealth countries can check Commonwealth Scholarships UK (£1,378–£1,690/month living stipend—London tier—plus tuition), alongside departmental awards listed on UCL’s official funding pages.',
      },
    ],
  },
  '/courses/mit-bsc-computer-science-and-engineering': {
    path: '/courses/mit-bsc-computer-science-and-engineering',
    title: 'MIT Course 6-3 (CS & Eng) 2026: 4-Year Degree & INR Estimate',
    description:
      'MIT B.Sc. Computer Science & Engineering (Course 6-3): 4 yrs full-time, Sep intake. Check ₹155.5L–₹294.1L est. 4-yr total & official EECS page.',
    h1: 'MIT Course 6-3: B.Sc. Computer Science & Engineering (2026)',
    quickAnswerLabel: 'Quick Answer — MIT Course 6-3 2026',
    quickAnswer:
      'MIT Course 6-3 (Computer Science and Engineering) is a 4-year full-time Bachelor of Science degree starting each September at MIT’s EECS department in Cambridge, Massachusetts. Indicative 4-year total cost estimates (tuition plus living) reach ₹155.5L–₹294.1L for international planning—verify current annual tuition and MIT need-based financial aid on eecs.mit.edu.',
    faqs: [
      {
        question: 'What is MIT Course 6-3 in Computer Science?',
        answer:
          'Course 6-3 is MIT’s flagship 4-year full-time Bachelor of Science in Computer Science and Engineering (EECS), taught in English with a September intake. It combines core computer science theory, algorithms, software engineering, and computer systems.',
      },
      {
        question: 'How much are MIT total fees for 4 years in Indian rupees?',
        answer:
          'Indicative 4-year international planning estimates (combining tuition plus living expenses) span approximately ₹155.5 lakh to ₹294.1 lakh prior to financial aid. MIT meets 100% of demonstrated financial need for admitted undergraduates—verify exact annual figures on MIT Student Financial Services.',
      },
      {
        question: 'Where can I confirm official Course 6-3 curriculum and deadlines?',
        answer:
          'Verify degree requirements, subject lists, and current undergraduate admission deadlines directly on MIT’s Department of Electrical Engineering and Computer Science page (eecs.mit.edu) and the MIT Admissions portal before starting your application.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 4 — HIGH-IMPRESSION CITY LIVING COST (1)
   * ========================================================================= */
  '/costs/city-dk-copenhagen': {
    path: '/costs/city-dk-copenhagen',
    title: 'Copenhagen Student Cost of Living 2026: DKK 7,620–11,750/mo',
    description:
      'Copenhagen student budget 2026: DKK 7,620–11,750/mo total. Rent DKK 4,500–7,200, food DKK 2,000–2,800, transit DKK 420–650 & free Sygesikring.',
    h1: 'Copenhagen Student Cost of Living 2026 (Monthly Budget)',
    quickAnswerLabel: 'Quick Answer — Copenhagen Living Costs 2026',
    quickAnswer:
      'International students in Copenhagen spend an estimated DKK 7,620–11,750 per month total: DKK 4,500–7,200 for accommodation, DKK 2,000–2,800 for food, DKK 420–650 for transit (Rejsekort or bike), and DKK 700–1,100 for utilities. Danish national Sygesikring healthcare is free upon CPR registration. Figures reference University of Copenhagen’s 2026-12 guide.',
    faqs: [
      {
        question: 'How much is student rent and groceries per month in Copenhagen?',
        answer:
          'University of Copenhagen’s living-cost reference puts student accommodation at DKK 4,500–7,200/month and groceries/food at DKK 2,000–2,800/month. Utilities typically add DKK 700–1,100/month depending on whether heating and electricity are bundled into dorm rent.',
      },
      {
        question: 'How much do students pay for transport in Copenhagen?',
        answer:
          'Student public transport via Rejsekort or bicycle maintenance averages DKK 420–650 per month. Cycling is the most affordable daily option across Copenhagen’s dedicated bike network, reducing recurring transit costs substantially.',
      },
      {
        question: 'Is health insurance free for international students in Denmark?',
        answer:
          'Yes. Once you register for your Danish CPR (Civil Registration System) number after arrival, international students enrolled for qualifying durations become covered under Danish national Sygesikring healthcare at no separate monthly premium.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 5 — GLOBAL FLAGSHIP UNIVERSITIES & CHEVENING (20 NEW)
   * ========================================================================= */
  '/universities/seoul-national-university': {
    path: '/universities/seoul-national-university',
    title: 'Seoul National University 2026: Tuition, GSFS & GKS Guide',
    description:
      'Seoul National University (SNU, est. 1946): est. $9,200–$22,700/yr total, IEQAS accredited. Check GSFS tuition waiver, GKS funding & Korea visa fees.',
    h1: 'Seoul National University (SNU) 2026: Fees & Scholarships',
    quickAnswerLabel: 'Quick Answer — Seoul National University 2026',
    quickAnswer:
      'Seoul National University (SNU, est. 1946) is South Korea’s flagship public research university accredited by MOE Korea and IEQAS. Combined annual planning estimates (tuition plus living) stand at US$9,200–$22,700/year. Eligible international Master’s and PhD admits can apply for the GSFS Scholarship (full tuition up to 4 semesters plus KRW 500,000+/month) or GKS.',
    faqs: [
      {
        question: 'What does the SNU GSFS Scholarship cover in 2026–2027?',
        answer:
          'The Seoul National University Graduate Scholarship for Excellent Foreign Students (GSFS) covers full tuition fee exemption for up to 4 semesters (Master’s/PhD) plus a minimum KRW 500,000/month living allowance (varies by college). Deadlines typically fall in March (Fall) and September (Spring).',
      },
      {
        question: 'Can international students use the GKS Scholarship at SNU?',
        answer:
          'Yes. As an IEQAS-certified university, SNU participates in the Global Korea Scholarship (GKS) covering tuition, monthly living allowances, round-trip airfare, and Korean language training. Check SNU’s official admissions portal for both embassy-track and university-track schedules.',
      },
      {
        question: 'What are the indexed degrees and South Korea study visa fees?',
        answer:
          'Indexed SNU degrees include the 2-year Master of International Studies (International Commerce) and the 4+ year Ph.D. in Data Science. South Korea’s student visa consular fee typically runs US$60–$90 equivalent depending on bilateral reciprocity rules.',
      },
    ],
  },
  '/universities/university-of-cape-town': {
    path: '/universities/university-of-cape-town',
    title: 'University of Cape Town (UCT) 2026: Fees, MPH & Data Sci',
    description:
      'University of Cape Town (UCT, est. 1829): est. $9,200–$22,700/yr total, DHET & CHE accredited. Check MPH, MSc Data Science & ZAR 425 SA visa fee.',
    h1: 'University of Cape Town (UCT) 2026: Fees, MPH & Admissions',
    quickAnswerLabel: 'Quick Answer — University of Cape Town 2026',
    quickAnswer:
      'University of Cape Town (UCT, est. 1829) is South Africa’s oldest public research university accredited by DHET and CHE/SAQA. Indicative annual budgets (tuition plus living) average US$9,200–$22,700/year. Main February intake deadlines run April to July 31 / September 30 of the prior year, spanning UCT’s MPH and M.Sc. in Data Science.',
    faqs: [
      {
        question: 'How long are the UCT MPH and M.Sc. in Data Science programmes?',
        answer:
          'This directory indexes UCT’s 2-year Master of Public Health (MPH) and 1.5–2 year M.Sc. in Data Science. Verify programme-specific international tuition, faculty prerequisites, and research track options directly on UCT’s official handbook and fee schedule.',
      },
      {
        question: 'When should international students apply to UCT for February intake?',
        answer:
          'UCT’s main February academic intake accepts undergraduate and postgraduate applications roughly from April through July 31 or September 30 of the preceding year depending on faculty. Submit SAQA evaluation requests and study-visa paperwork early.',
      },
      {
        question: 'How much is the South Africa student visa fee for studying at UCT?',
        answer:
          'South Africa’s Department of Home Affairs (DHA) statutory student visa fee is ZAR 425 (plus VFS Global service charges where applicable). Check official medical-aid requirements and financial proof guidelines before lodging your study visa application.',
      },
    ],
  },
  '/universities/university-of-porto': {
    path: '/universities/university-of-porto',
    title: 'University of Porto 2026–2027: Fees, Calendar & D4 Visa',
    description:
      'University of Porto (U.Porto, est. 1911): est. $13,280–$28,160/yr total, A3ES/DGES accredited. Check 2026–27 calls, FEUP/MPH & €90 Portugal visa.',
    h1: 'University of Porto (U.Porto) 2026–2027: Fees & Calendar',
    quickAnswerLabel: 'Quick Answer — University of Porto 2026–2027',
    quickAnswer:
      'University of Porto (U.Porto, est. 1911) is a leading Portuguese public university accredited by A3ES and DGES. Annual planning estimates (tuition plus Porto living) run US$13,280–$28,160/year. Under Portugal’s International Student Statute, 1st Call typically runs January–March 2026 and 2nd Call April–May 2026, paired with Portugal’s €90 D4 student visa.',
    faqs: [
      {
        question: 'When are the U.Porto 2026–2027 international application calls?',
        answer:
          'For non-EU applicants under the International Student Statute, U.Porto’s 1st Call typically runs January–March 2026 and the 2nd Call runs April–May 2026. Always confirm exact faculty-level academic calendar dates and registration deadlines on up.pt.',
      },
      {
        question: 'What visa is required to study at University of Porto in Portugal?',
        answer:
          'Non-EU students apply for Portugal’s Type D4 Residence Visa (€90 consular fee plus VFS handling and AIMA residence-card issuance fees), backed by proof of funds equal to 12 × Portugal’s minimum wage (RMMG), accommodation proof, and €30,000+ travel medical insurance.',
      },
      {
        question: 'Which Master’s degrees are indexed at University of Porto?',
        answer:
          'Featured programmes include the 2-year (120 ECTS) Master in Electrical and Computer Engineering at FEUP and the 2-year (120 ECTS) Master in Public Health (ISPUP / FMUP). Verify current statutory tuition tiers directly on U.Porto’s official fee pages.',
      },
    ],
  },
  '/universities/university-of-hong-kong': {
    path: '/universities/university-of-hong-kong',
    title: 'Hong Kong University (HKU) 2026: Fees, HKPFS & MPH Guide',
    description:
      'The University of Hong Kong (HKU, est. 1911): est. $23,600–$47,000/yr total, UGC accredited. Check HKPFS PhD grant, 1-yr MPH & HK$230 student visa.',
    h1: 'The University of Hong Kong (HKU) 2026: Fees & HKPFS',
    quickAnswerLabel: 'Quick Answer — HKU Hong Kong 2026',
    quickAnswer:
      'The University of Hong Kong (HKU, est. 1911) is a public research university funded under UGC Hong Kong and EDB. Annual planning estimates run US$23,600–$47,000/year, with Hong Kong student living at HK$6,100–HK$15,900/month. Priority Fall windows run November–March, spanning HKU’s 1-year MPH, 4-year BBA, and HKPFS doctoral fellowships.',
    faqs: [
      {
        question: 'How does the Hong Kong PhD Fellowship Scheme (HKPFS) work at HKU?',
        answer:
          'Administered by the Research Grants Council (RGC), HKPFS pairs an annual stipend and conference/research travel allowance for up to 3 years with university tuition waivers typically packaged by UGC universities like HKU. Initial RGC registration runs September–December 1.',
      },
      {
        question: 'What courses and monthly living costs should I plan at HKU?',
        answer:
          'Indexed degrees include the 1-year full-time Master of Public Health (MPH) and 4-year BBA (Accounting and Finance). Student living costs in Hong Kong range HK$6,100–HK$15,900/month (hall rent HK$2,200 vs. shared private HK$9,500; food HK$3,000–HK$4,800).',
      },
      {
        question: 'How much is the Hong Kong student visa fee?',
        answer:
          'Hong Kong’s Immigration Department (ImmD) charges HK$230 for student visa issuance (plus optional university courier/handling fees). Admitted non-local students apply via HKU’s visa sponsorship portal prior to arrival.',
      },
    ],
  },
  '/universities/mcgill-university': {
    path: '/universities/mcgill-university',
    title: 'McGill University 2026: Tuition Costs, Visas & Programs',
    description:
      'McGill University (Montreal, est. 1821): est. $38,200–$75,000/yr total, IRCC DLI. Check Quebec tuition rules, BCom Finance, MScPH & Canada visa.',
    h1: 'McGill University (Montreal) 2026: Tuition & Admissions',
    quickAnswerLabel: 'Quick Answer — McGill University 2026',
    quickAnswer:
      'McGill University (Montreal, est. 1821) is a public research university regulated by Quebec’s Ministère de l’Enseignement supérieur and listed as an IRCC Designated Learning Institution. Combined annual estimates (tuition plus living) range US$38,200–$75,000/year. International applicants must factor in Quebec CAQ clearance plus Canada’s CA$150 Study Permit and CA$85 biometrics.',
    faqs: [
      {
        question: 'What are McGill’s tuition cost benchmarks for international students?',
        answer:
          'Total annual planning estimates for international students at McGill combining tuition and Montreal living expenses stand around US$38,200–$75,000/year. Because tuition varies sharply by faculty and Quebec fee policy, always verify exact per-credit rates on mcgill.ca.',
      },
      {
        question: 'What visa rules apply to international students studying in Montreal?',
        answer:
          'Students admitted to McGill in Quebec must obtain provincial CAQ approval before applying for Canada’s IRCC Study Permit (CA$150 fee plus CA$85 biometrics). Eligible full-time students may work up to 24 hours/week off-campus and apply for PGWP up to 3 years.',
      },
      {
        question: 'Which verified McGill degrees are featured in this directory?',
        answer:
          'Indexed programmes include the 3–4 year Bachelor of Commerce (BCom) Finance Concentration and the 2-year M.Sc. in Public Health (MScPH). Fall 2026–2027 priority international windows run November through March.',
      },
    ],
  },
  '/universities/university-of-british-columbia': {
    path: '/universities/university-of-british-columbia',
    title: 'UBC Vancouver 2026: Tuition, Master of Data Science & BASc',
    description:
      'University of British Columbia (UBC, est. 1908): est. $38,200–$75,000/yr total, BC EQA accredited. Check 10-mo MDS, BASc Eng & CA$20,635 visa proof.',
    h1: 'University of British Columbia (UBC) 2026: Fees & Degrees',
    quickAnswerLabel: 'Quick Answer — UBC Vancouver 2026',
    quickAnswer:
      'University of British Columbia (UBC, Vancouver, est. 1908) is a public research university holding British Columbia EQA accreditation. Combined annual planning totals stand at US$38,200–$75,000/year. Featured tracks include UBC’s 10-month Master of Data Science (MDS) and 4-year BASc in Engineering. Non-Quebec IRCC permits require CA$20,635 living proof plus tuition.',
    faqs: [
      {
        question: 'How long are UBC’s Master of Data Science and Applied Science degrees?',
        answer:
          'Indexed UBC programmes include the intensive 10-month Master of Data Science (MDS) and the 4-year Bachelor of Applied Science (BASc) in Engineering. Always verify domestic out-of-province versus international tuition directly on UBC’s official academic calendar.',
      },
      {
        question: 'What is the total annual budget estimate for UBC international students?',
        answer:
          'Indicative annual totals combining tuition and Vancouver living expenses range from US$38,200 to US$75,000/year. Exact costs depend on programme fee tiers, campus residence allocation, and whether you enroll in engineering or data-science cohorts.',
      },
      {
        question: 'What proof of funds is required for a Canada study permit to attend UBC?',
        answer:
          'Because UBC is outside Quebec, IRCC requires single applicants to show CA$20,635 for first-year living expenses (indexed annually to 75% of LICO) plus full first-year tuition and return travel, alongside the CA$150 study permit fee and CA$85 biometrics.',
      },
    ],
  },
  '/universities/unsw-sydney': {
    path: '/universities/unsw-sydney',
    title: 'UNSW Sydney 2026: Tuition, CRICOS Degrees & Student Visa',
    description:
      'UNSW Sydney (est. 1949, CRICOS 00098G): est. $38,200–$75,000/yr total. Check Sydney living AU$2,340–3,720/mo, Solar Eng, LLM & AU$1,600 visa fee.',
    h1: 'UNSW Sydney 2026: Fees, Sydney Costs & Admissions',
    quickAnswerLabel: 'Quick Answer — UNSW Sydney 2026',
    quickAnswer:
      'UNSW Sydney (est. 1949, CRICOS 00098G) is a public Australian university accredited by TEQSA. Combined annual estimates (tuition plus Sydney living) average US$38,200–$75,000/year, with Sydney student living at AU$2,340–AU$3,720/month. Subclass 500 visas cost AU$1,600 base and require AU$29,710/year living proof plus first-year tuition.',
    faqs: [
      {
        question: 'How much are tuition and living costs in Sydney for UNSW students?',
        answer:
          'Combined annual planning estimates at UNSW Sydney span US$38,200–$75,000/year. Sydney monthly student living expenses average AU$2,340–AU$3,720/month (rent AU$1,500–AU$2,500, food AU$480–AU$720). Check exact CRICOS fee schedules per degree on unsw.edu.au.',
      },
      {
        question: 'Which verified degrees are listed for UNSW Sydney?',
        answer:
          'Featured indexed programmes include the 4-year Bachelor of Engineering (Hons) in Photovoltaics & Solar Energy and the 1-year Master of Laws (LLM). Semester 1 applications typically close September–November of the preceding year.',
      },
      {
        question: 'What Australia student visa rules apply to UNSW international students?',
        answer:
          'International students require Australia’s Subclass 500 Student Visa (AU$1,600 base charge; AU$29,710/year living capacity plus first-year tuition and ~AU$2,000 travel). Work rights permit 48 hours per fortnight during term, plus 2–3 year post-study work pathways.',
      },
    ],
  },
  '/universities/australian-national-university': {
    path: '/universities/australian-national-university',
    title: 'ANU Canberra 2026: Fees, Living Costs & RTP Scholarship',
    description:
      'Australian National University (ANU, est. 1946): est. $38,200–$75,000/yr total, CRICOS 00120C. Check Canberra AU$1,830–2,850/mo & RTP PhD grant.',
    h1: 'Australian National University (ANU) 2026: Fees & RTP Aid',
    quickAnswerLabel: 'Quick Answer — ANU Canberra 2026',
    quickAnswer:
      'Australian National University (ANU, Canberra, est. 1946, CRICOS 00120C) is a public research university accredited by TEQSA. Combined annual estimates range US$38,200–$75,000/year; Canberra student living averages AU$1,830–AU$2,850/month. Research candidates can pursue the fully funded Australian Government RTP covering full tuition offset and tax-free living stipends.',
    faqs: [
      {
        question: 'How much are living expenses in Canberra for ANU students?',
        answer:
          'Canberra international student budgets average AU$1,830–AU$2,850 per month (rent AU$1,150–AU$1,850, food AU$420–AU$620)—notably lower than Sydney’s AU$2,340–AU$3,720/month range. Pair this with Australia’s AU$29,710/year Subclass 500 proof-of-funds benchmark.',
      },
      {
        question: 'How does the Australian Government RTP Scholarship work at ANU?',
        answer:
          'The Research Training Program (RTP) International award provides a full tuition fee offset for up to 3–4 years (PhD) or 2 years (MPhil) plus a tax-free annual living stipend. Rounds typically close August–October (Round 1) and March–May (Round 2).',
      },
      {
        question: 'Which verified ANU postgraduate tracks are featured?',
        answer:
          'This directory indexes ANU’s 2-year Master of Machine Learning and Computer Vision and its 3–4 year Doctor of Philosophy (PhD) in Engineering & Computing. Confirm exact annual CRICOS fees and supervisors directly on anu.edu.au.',
      },
    ],
  },
  '/universities/university-of-manchester': {
    path: '/universities/university-of-manchester',
    title: 'University of Manchester 2026: Tuition Fees & Chevening',
    description:
      'University of Manchester (est. 1824): est. $43,792–$83,736/yr total, OfS & QAA accredited. Check AI MSc, Clean Energy, £490 UK visa & Chevening.',
    h1: 'University of Manchester 2026: Tuition Fees & UK Visa',
    quickAnswerLabel: 'Quick Answer — University of Manchester 2026',
    quickAnswer:
      'The University of Manchester (est. 1824) is a UK public research university regulated by the Office for Students (OfS) and QAA. Total annual planning budgets (tuition plus living) average US$43,792–$83,736/year. International applicants should check the £490 UK Student Visa fee, Chevening Scholarship eligibility (Aug–Nov window), and 12-month MSc programmes.',
    faqs: [
      {
        question: 'How much are University of Manchester fees for Indian and overseas students?',
        answer:
          'Combined annual planning estimates for international (including Indian) students stand at US$43,792–$83,736/year prior to scholarships. Because exact overseas tuition varies by lab versus classroom programme, confirm 2026–2027 GBP fee bands directly on manchester.ac.uk.',
      },
      {
        question: 'Can Manchester Master’s applicants use Chevening Scholarships?',
        answer:
          'Yes. One-year full-time Master’s degrees at Manchester are eligible for Chevening Scholarships (UK FCDO), which cover 100% tuition (MBA cap applies), a monthly living allowance, return economy flights, and UK visa fees. Applications run August–November.',
      },
      {
        question: 'What UK student visa fees and courses are listed for Manchester?',
        answer:
          'Applying for a UK Student Visa from outside the UK costs £490 (plus IHS health surcharge). Indexed 12-month courses include MSc Advanced Computer Science (AI & Data Analytics) and MSc Renewable Energy and Clean Technology.',
      },
    ],
  },
  '/universities/eth-zurich': {
    path: '/universities/eth-zurich',
    title: 'ETH Zurich 2026: Tuition, ESOP Grant & Architecture MSc',
    description:
      'ETH Zurich (est. 1855): est. $23,600–$47,000/yr total, AAQ accredited. Check CHF 12,000/sem ESOP scholarship, MSc Architecture & Zurich costs.',
    h1: 'ETH Zurich 2026: Fees, ESOP Scholarship & M.Sc. Tracks',
    quickAnswerLabel: 'Quick Answer — ETH Zurich 2026',
    quickAnswer:
      'ETH Zurich (Swiss Federal Institute of Technology, est. 1855) is accredited by the Swiss Accreditation Council (AAQ) and ETH Board. Total annual budgets average US$23,600–$47,000/year, with Zurich living at CHF 1,525–CHF 2,605/month. Outstanding Master’s applicants can apply for ESOP (full tuition waiver plus CHF 12,000/semester grant).',
    faqs: [
      {
        question: 'What does the ETH Zurich Excellence Scholarship (ESOP) cover?',
        answer:
          'ESOP provides a full tuition fee waiver for the duration of the Master’s programme plus a living and study grant (currently CHF 12,000 per semester; verify current figure on ethz.ch). Applications run during the November–December MSc first window.',
      },
      {
        question: 'Does ETH Zurich offer Master’s degrees in Architecture and Electrical Eng?',
        answer:
          'Yes. Indexed 4-semester (120 ECTS) programmes include the M.Sc. Architecture and M.Sc. Electrical Engineering and Information Technology. Verify exact German vs. English language requirements and studio portfolio rules directly on ethz.ch.',
      },
      {
        question: 'How much are Zurich living costs and Swiss student visa fees?',
        answer:
          'Zurich student budgets average CHF 1,525–CHF 2,605/month (rent CHF 750–1,300, food CHF 450–650). Non-EU students apply for a Swiss national visa (CHF 88 / €88 consular fee plus cantonal B-permit issuance fee on arrival).',
      },
    ],
  },
  '/universities/sciences-po-paris': {
    path: '/universities/sciences-po-paris',
    title: 'Sciences Po Paris 2026: Tuition, Public Policy & Visa Guide',
    description:
      'Sciences Po Paris (est. 1872): est. $15,740–$33,608/yr total, MESR Grand Établissement. Check School of Public Affairs, Finance & €50 France visa.',
    h1: 'Sciences Po Paris 2026: Tuition, Public Affairs & Visa',
    quickAnswerLabel: 'Quick Answer — Sciences Po Paris 2026',
    quickAnswer:
      'Sciences Po (est. 1872) is a French Grand Établissement accredited by the Ministry of Higher Education and Research. Total annual planning budgets (tuition plus Paris living) run US$15,740–$33,608/year. Priority Fall windows run November–March, spanning 2-year (120 ECTS) Master’s tracks in Public Policy and Finance & Strategy.',
    faqs: [
      {
        question: 'How much is Sciences Po tuition (prix Sciences Po) for 2026?',
        answer:
          'Combined annual planning estimates (tuition plus Paris student living) stand at US$15,740–$33,608/year. Because Sciences Po adjusts fees by EU tax residency and household income brackets, confirm exact annual rates on sciencespo.fr.',
      },
      {
        question: 'What Master’s tracks are in the Sciences Po School of Public Affairs?',
        answer:
          'Indexed 2-year (120 ECTS) programmes include the Master in Public Policy (Digital, New Technology & Public Policy stream in the School of Public Affairs) and the Master in Finance and Strategy (School of Management and Impact).',
      },
      {
        question: 'What French student visa fee applies to Sciences Po admits?',
        answer:
          'Non-EU students apply for France’s VLS-TS long-stay student visa: €50 via Campus France Études en France countries or €99 standard consular fee, alongside proof of €615/month minimum living resources.',
      },
    ],
  },
  '/universities/kth-royal-institute-of-technology': {
    path: '/universities/kth-royal-institute-of-technology',
    title: 'KTH Stockholm 2026: Tuition, Machine Learning & Visa Guide',
    description:
      'KTH Royal Institute of Technology (est. 1827): est. $23,600–$47,000/yr total, UKÄ accredited. Check MSc ML/CS, Stockholm costs & Sweden visa fee.',
    h1: 'KTH Royal Institute of Technology 2026: Fees & ML Tracks',
    quickAnswerLabel: 'Quick Answer — KTH Stockholm 2026',
    quickAnswer:
      'KTH Royal Institute of Technology (Stockholm, est. 1827) is a public university accredited by UKÄ Sweden. Combined annual planning totals stand at US$23,600–$47,000/year, with Stockholm student living at SEK 8,950–12,750/month. Non-EU applicants pay SEK 1,500 Migrationsverket visa fees and target 2-year (120 ECTS) Computer Science and Machine Learning degrees.',
    faqs: [
      {
        question: 'Does KTH offer a Machine Learning and Computer Science Master’s?',
        answer:
          'Yes. Indexed 2-year (120 ECTS) degrees include M.Sc. Computer Science, M.Sc. Computer Science (Data Science & Machine Learning Track), and M.Sc. Sustainable Energy Engineering. EU/EEA citizens study tuition-free while non-EU applicants pay published tuition.',
      },
      {
        question: 'How much is student living in Stockholm for KTH students?',
        answer:
          'Stockholm monthly student budgets average SEK 8,950–12,750/month (rent SEK 5,200–7,800, food SEK 2,600–3,800). Verify current living requirements for Sweden’s residence permit directly on migrationsverket.se.',
      },
      {
        question: 'What Sweden student visa fee and deadline apply for KTH?',
        answer:
          'Sweden’s residence-permit application fee for studies is SEK 1,500. Non-EU applicants typically target the priority Fall window (November–March) via universityadmissions.se so decisions finish before September arrival.',
      },
    ],
  },
  '/universities/national-tsing-hua-university': {
    path: '/universities/national-tsing-hua-university',
    title: 'NTHU Taiwan 2026–2027: Calendar, Tuition & MOE Scholarship',
    description:
      'National Tsing Hua University (NTHU, Hsinchu): est. $9,200–$22,700/yr total, HEEACT accredited. Check 2026–27 intakes, Semiconductor MSc & MOE aid.',
    h1: 'National Tsing Hua University (NTHU) 2026–2027 Guide',
    quickAnswerLabel: 'Quick Answer — NTHU Taiwan 2026–2027',
    quickAnswer:
      'National Tsing Hua University (NTHU, Hsinchu, est. 1956) is a public research university accredited by Taiwan’s Ministry of Education and HEEACT. Annual estimates average US$9,200–$22,700/year. Fall 2026 applications run December 2025–March 2026 (Spring 2027 opens August), featuring Semiconductor Engineering and MOE Taiwan Scholarship eligibility.',
    faqs: [
      {
        question: 'When are NTHU’s 2026–2027 international application windows?',
        answer:
          'NTHU’s Fall 2026 Early/Regular window runs December 2025–March 2026, while the Spring 2027 intake opens in August. Always verify exact departmental submission cutoffs and academic calendar dates directly on nthu.edu.tw.',
      },
      {
        question: 'Can I apply for the MOE Taiwan Scholarship to study at NTHU?',
        answer:
          'Yes. NTHU is eligible under the MOE Taiwan Scholarship (NT$15,000–NT$20,000/month stipend plus up to NT$40,000/semester tuition). Taiwan resident visas cost US$66 single-entry (US$132 U.S. reciprocal) plus NT$1,000/year ARC fees.',
      },
      {
        question: 'How does NTHU compare with NTU Taiwan for STEM programmes?',
        answer:
          'Both NTHU (Hsinchu) and NTU (Taipei) are flagship MOE-accredited public universities in the same indicative US$9,200–$22,700/year planning bracket. NTHU is anchored near Hsinchu Science Park with indexed Semiconductor/EE Master’s and CS PhD tracks.',
      },
    ],
  },
  '/universities/hamad-bin-khalifa-university': {
    path: '/universities/hamad-bin-khalifa-university',
    title: 'HBKU Qatar 2026: Tuition, Scholarships & Doha Living Costs',
    description:
      'Hamad Bin Khalifa University (HBKU, Doha, est. 2010): est. $23,600–$47,000/yr total. Check Qatar Foundation status, MSc Data Sci, J.D. & Doha rent.',
    h1: 'Hamad Bin Khalifa University (HBKU) 2026: Fees & Doha Guide',
    quickAnswerLabel: 'Quick Answer — HBKU Doha Qatar 2026',
    quickAnswer:
      'Hamad Bin Khalifa University (HBKU, Doha, est. 2010) is a public research university under Qatar Foundation and the Ministry of Education and Higher Education. Indicative annual budgets stand at US$23,600–$47,000/year; Doha living averages QAR 3,150–7,100/month. Priority Fall windows run November–March for Data Science and Comparative Law degrees.',
    faqs: [
      {
        question: 'What degrees are indexed at Hamad Bin Khalifa University?',
        answer:
          'Featured HBKU programmes include the 2-year M.Sc. in Data Science and Engineering and the 3-year Juris Doctor (J.D.) in Comparative & International Law. Confirm exact scholarships, stipends, and tuition waivers directly on hbku.edu.qa.',
      },
      {
        question: 'How much are student living costs and visa fees in Doha, Qatar?',
        answer:
          'Doha student budgets average QAR 3,150–7,100/month (campus rent QAR 1,500 vs. shared flat QAR 4,200; food QAR 1,200–2,000). Qatar’s student entry visa is QAR 200 plus QAR 500/year residence permit, often handled by host universities.',
      },
      {
        question: 'How do HBKU and Qatar University compare for international applicants?',
        answer:
          'Both Doha institutions are regulated by Qatar’s Ministry of Education and Higher Education. HBKU specializes in interdisciplinary graduate research within Education City (Qatar Foundation); verify current international fee schedules on each university’s official portal.',
      },
    ],
  },
  '/universities/masaryk-university-brno': {
    path: '/universities/masaryk-university-brno',
    title: 'Masaryk University Brno 2026: Fees, Cybersecurity & Visa',
    description:
      'Masaryk University (MUNI, Brno, est. 1919): est. $7,000–$14,600/yr total, NAÚ accredited. Check MSc Cybersecurity, Public Policy & Czech visa.',
    h1: 'Masaryk University (MUNI Brno) 2026: Fees & Admissions',
    quickAnswerLabel: 'Quick Answer — Masaryk University 2026',
    quickAnswer:
      'Masaryk University (MUNI, Brno, est. 1919) is Czechia’s major public university accredited by NAÚ Czech Republic. Indicative annual budgets (tuition plus living) run US$7,000–$14,600/year—well below Western Europe. Priority Fall windows run November–March for English 2-year (120 ECTS) Master’s in Cybersecurity and Public Policy.',
    faqs: [
      {
        question: 'How does Masaryk University compare to Charles University and CTU Prague?',
        answer:
          'All three are NAÚ-accredited Czech public universities sharing the indicative US$7,000–$14,600/year planning bracket. MUNI is headquartered in Brno (lower living costs than Prague’s CZK 14,930–27,530/month), while Charles and CTU sit in Prague.',
      },
      {
        question: 'Which English Master’s programmes are listed at MUNI Brno?',
        answer:
          'Indexed 2-year (120 ECTS) programmes include M.Sc. in Computer Systems, Communication and Security (Cybersecurity) and M.A. in Public Policy and Human Resources. Check muni.cz for official per-semester tuition in English versus Czech-taught tracks.',
      },
      {
        question: 'How much is the Czechia student visa fee?',
        answer:
          'Czechia’s statutory long-term residence/student visa application fee is CZK 2,500 (confirm current exemptions with your local Czech embassy). Apply in the November–March priority window ahead of September enrollment.',
      },
    ],
  },
  '/universities/tu-wien': {
    path: '/universities/tu-wien',
    title: 'TU Wien Vienna 2026: Tuition, Costs & Austria Visa Guide',
    description:
      'TU Wien (Vienna University of Technology, est. 1815): est. $11,680–$21,476/yr total, BMBWF/AQ accredited. Check Vienna €870–1,410/mo & €160 visa.',
    h1: 'TU Wien (Vienna University of Technology) 2026 Guide',
    quickAnswerLabel: 'Quick Answer — TU Wien Vienna 2026',
    quickAnswer:
      'TU Wien (Vienna University of Technology, est. 1815) is a public university accredited by BMBWF and AQ Austria. Annual planning estimates run US$11,680–$21,476/year, with non-EU public tuition at €1,453.44/year (€726.72/semester) and Vienna student living at €870–€1,410/month. Austria’s residence permit fee is €160.',
    faqs: [
      {
        question: 'How much is TU Wien tuition and student living in Vienna?',
        answer:
          'Standard non-EU public university tuition in Austria is €726.72/semester (€1,453.44/year) plus student union dues. Vienna student living budgets average €870–€1,410/month (rent €420–€780, food €260–€380), keeping total annual budgets around US$11,680–$21,476.',
      },
      {
        question: 'What visa fee applies to international students at TU Wien?',
        answer:
          'Non-EU/EEA students applying for Austria’s student residence permit pay a €160 residence permit fee (plus a Type D entry visa fee where required). Confirm legalization and financial proof rules directly with the Austrian embassy or OeAD.',
      },
      {
        question: 'Which verified Master’s programmes are listed at TU Wien?',
        answer:
          'Indexed 4-semester (120 ECTS) programmes include M.Sc. Logic and Computation / Visual Computing and the Master Programme in Architecture (Building Science & Environment). Priority international windows run November–March.',
      },
    ],
  },
  '/universities/shanghai-jiao-tong-university': {
    path: '/universities/shanghai-jiao-tong-university',
    title: 'SJTU Shanghai 2026: Tuition, AI MSc & CSC Scholarship Guide',
    description:
      'Shanghai Jiao Tong University (SJTU, est. 1896): est. $9,200–$22,700/yr total, C9 League public university. Check English AI MSc & China visa.',
    h1: 'Shanghai Jiao Tong University (SJTU) 2026: Fees & AI MSc',
    quickAnswerLabel: 'Quick Answer — SJTU Shanghai 2026',
    quickAnswer:
      'Shanghai Jiao Tong University (SJTU, est. 1896) is a public C9 League and Double First-Class university accredited by China’s Ministry of Education. Combined annual estimates (tuition plus living) average US$9,200–$22,700/year. Priority Fall windows run November–March, spanning SJTU’s English M.Sc. in Computer Science & AI and CSC Scholarship pathways.',
    faqs: [
      {
        question: 'Does SJTU offer an English-taught AI Master’s degree?',
        answer:
          'Yes. This directory indexes SJTU’s 2–2.5 year English-track M.Sc. in Computer Science and Technology (Artificial Intelligence). Verify current annual RMB tuition charges and lab prerequisites directly on SJTU’s international admissions site.',
      },
      {
        question: 'Can international students apply for CSC Scholarships at SJTU?',
        answer:
          'Yes. As a Double First-Class public Chinese university, SJTU hosts Chinese Government Scholarship (CSC) recipients alongside municipal Shanghai and university scholarships. Apply early through both CSC portals and SJTU’s international student office.',
      },
      {
        question: 'What student visa fee applies for studying in China at SJTU?',
        answer:
          'China X1/X2 student visa fees vary by bilateral reciprocity (typically US$30–$140 equivalent). Admitted full-degree students enter on an X1 visa and register for a residence permit within 30 days of arrival.',
      },
    ],
  },
  '/universities/tribhuvan-university': {
    path: '/universities/tribhuvan-university',
    title: 'Tribhuvan University Nepal 2026: Fees, IOE Eng & MPH Guide',
    description:
      'Tribhuvan University (TU, Kathmandu, est. 1959): est. $4,020–$12,140/yr total, UGC Nepal accredited. Check IOE Computer Eng, MPH & Fall window.',
    h1: 'Tribhuvan University (TU Nepal) 2026: Fees & Courses',
    quickAnswerLabel: 'Quick Answer — Tribhuvan University 2026',
    quickAnswer:
      'Tribhuvan University (TU, Kirtipur/Kathmandu, est. 1959) is Nepal’s flagship public university accredited by the University Grants Commission (UGC Nepal). Combined annual planning estimates (tuition plus living) run US$4,020–$12,140/year. Indexed programmes include the 4-year IOE Pulchowk B.E. in Computer Engineering and 2-year Institute of Medicine MPH.',
    faqs: [
      {
        question: 'Which verified degrees are listed at Tribhuvan University?',
        answer:
          'Indexed programmes include the 4-year B.E. in Computer Engineering at IOE Pulchowk Campus and the 2-year Master of Public Health (MPH) at the Institute of Medicine. Check tu.edu.np for exact entrance exam and fee schedules.',
      },
      {
        question: 'How affordable is studying at Tribhuvan University in Kathmandu?',
        answer:
          'Total annual planning estimates combining tuition and local living expenses sit at US$4,020–$12,140/year—among the lowest cost ranges in our global index. Exact international fee categories differ by institute and faculty.',
      },
      {
        question: 'Who accredits degrees awarded by Tribhuvan University?',
        answer:
          'Tribhuvan University is a public statutory institution accredited by Nepal’s University Grants Commission (UGC Nepal). International applicants should verify credit recognition and professional licensure equivalence with their home regulator.',
      },
    ],
  },
  '/universities/universiti-malaya': {
    path: '/universities/universiti-malaya',
    title: 'Universiti Malaya (UM) 2026: Tuition, AI CS, MBA & EMGS',
    description:
      'Universiti Malaya (UM, Kuala Lumpur, est. 1905): est. $9,200–$22,700/yr total, MQA/MOHE accredited. Check CS AI, MBA, MIS grant & EMGS visa.',
    h1: 'Universiti Malaya (UM) 2026: Tuition Fees & Admissions',
    quickAnswerLabel: 'Quick Answer — Universiti Malaya 2026',
    quickAnswer:
      'Universiti Malaya (UM, Kuala Lumpur, est. 1905) is Malaysia’s oldest public research university accredited by MQA and MOHE. Combined annual estimates (tuition plus living) average US$9,200–$22,700/year. International applicants process student passes through EMGS (MYR 1,000+ package) and can check Malaysian International Scholarship (MIS) funding.',
    faqs: [
      {
        question: 'Which verified degrees are indexed at Universiti Malaya?',
        answer:
          'Featured UM programmes include the 3.5-year Bachelor of Computer Science (Artificial Intelligence) and the 1.5-year Master of Business Administration (MBA). Verify exact per-semester international tuition directly on um.edu.my.',
      },
      {
        question: 'How much is the Malaysia student visa (EMGS) fee for UM?',
        answer:
          'International students apply through Education Malaysia Global Services (EMGS), with processing and insurance packages starting around MYR 1,000+ plus single-entry visa fees where applicable. Always confirm current EMGS charges on visa.educationmalaysia.gov.my.',
      },
      {
        question: 'Can postgraduate applicants use the MIS Scholarship at UM?',
        answer:
          'Yes. The Malaysian International Scholarship (MIS) covers tuition and a monthly RM 1,500 stipend for eligible Master’s and PhD students admitted to accredited Malaysian institutions like Universiti Malaya.',
      },
    ],
  },
  '/scholarships/chevening-scholarships-uk': {
    path: '/scholarships/chevening-scholarships-uk',
    title: 'Chevening Scholarship 2026: Stipend, Flights & Eligibility',
    description:
      'Chevening Scholarships UK (FCDO) 2026–27: 100% tuition (MBA cap), monthly stipend, return flights & visa fee. Check 2-yr work rule & Aug–Nov window.',
    h1: 'Chevening Scholarships UK 2026–2027: Full Funding Guide',
    quickAnswerLabel: 'Quick Answer — Chevening Scholarship 2026',
    quickAnswer:
      'Chevening Scholarships, funded by the UK Foreign, Commonwealth & Development Office (FCDO), are fully funded 1-year Master’s awards for citizens of 160+ eligible countries. Benefits cover 100% university tuition (MBA cap applies), a monthly living stipend, return economy flights, and UK visa fees. Applications run August–November annually.',
    faqs: [
      {
        question: 'What does the Chevening stipend and full funding package cover?',
        answer:
          'Chevening covers 100% of eligible Master’s tuition fees (a cap applies to MBA programmes), a monthly living allowance calibrated annually by FCDO (London vs. outside London), return economy flights to the UK, and the UK Student Visa fee. Confirm exact current stipend amounts on chevening.org.',
      },
      {
        question: 'Who is eligible for fully funded Chevening UK scholarships in 2026?',
        answer:
          'Applicants must be citizens of 160+ Chevening-eligible countries outside the UK/EU, hold an undergraduate degree, have at least 2 years (2,800 hours) of work experience, secure an unconditional UK university offer, and commit to returning home for at least 2 years post-graduation.',
      },
      {
        question: 'When is the Chevening Scholarship application window?',
        answer:
          'The official application window on chevening.org opens annually between August and November for study beginning the following September in the UK. Prepare three UK Master’s course choices, leadership essays, and two references well ahead of the November deadline.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 6 — DEC 27, 2026 GSC PERFORMANCE REPORT PRIORITIES (24)
   * ========================================================================= */
  // Scholarships (6)
  '/scholarships/daad-epos-postgraduate-scholarships': {
    path: '/scholarships/daad-epos-postgraduate-scholarships',
    title: 'DAAD EPOS 2026: Fully Funded Master’s, Stipend & Deadlines',
    description:
      'DAAD EPOS 2026–2027 covers tuition on designated courses, monthly stipend, travel & insurance in Germany. Check DAC eligibility & Aug–Nov deadlines.',
    h1: 'DAAD EPOS Postgraduate Scholarships 2026: Stipend & Deadlines',
    quickAnswerLabel: 'Quick Answer — DAAD EPOS 2026',
    quickAnswer:
      'DAAD Development-Related Postgraduate Courses (EPOS) is a fully funded German Academic Exchange Service scholarship for Master’s and Doctoral candidates from DAC-listed developing and newly industrialized countries. It covers tuition on designated EPOS courses, a monthly DAAD stipend, travel allowances, and health, accident, and liability insurance. Deadlines fall between August and November depending on the course.',
    faqs: [
      {
        question: 'Who is eligible for DAAD EPOS postgraduate scholarships in 2026?',
        answer:
          'EPOS targets graduates from DAC-listed developing and newly industrialized countries applying to designated development-related Master’s or Doctoral programmes in Germany. Always verify your nationality and course-specific work experience rules on the official DAAD EPOS brochure before applying.',
      },
      {
        question: 'What expenses does the DAAD EPOS scholarship cover?',
        answer:
          'Selected scholars receive tuition coverage or tuition-free enrollment on designated EPOS courses, a monthly stipend at the published DAAD Master’s or Doctoral rate, travel allowances, and comprehensive health, accident, and personal liability insurance throughout the funded study period in Germany.',
      },
      {
        question: 'When are DAAD EPOS 2026–2027 application deadlines?',
        answer:
          'Deadlines vary by university and programme, generally falling between August and November for the following academic year. Because applications go directly to each designated course rather than a single portal, confirm the exact cutoff date on the chosen German university’s programme page.',
      },
    ],
  },
  '/scholarships/erasmus-mundus-joint-masters-scholarships': {
    path: '/scholarships/erasmus-mundus-joint-masters-scholarships',
    title: 'Erasmus Mundus 2026: €1,400/mo Stipend, Fees & Deadlines',
    description:
      'Erasmus Mundus Joint Masters (EMJM) 2026 covers full tuition, €1,400/mo stipend, travel & visa costs across Europe. Check Oct–Feb consortium deadlines.',
    h1: 'Erasmus Mundus Joint Masters (EMJM) Scholarships 2026 Guide',
    quickAnswerLabel: 'Quick Answer — Erasmus Mundus 2026',
    quickAnswer:
      'Erasmus Mundus Joint Masters (EMJM), funded by the European Commission (EACEA), offers fully funded Master’s scholarships open worldwide to EU and non-EU applicants. Each award covers full participation and tuition fees, a €1,400 monthly living reference rate, and travel, visa, and installation contributions across participating European universities. Consortium deadlines run October to February.',
    faqs: [
      {
        question: 'How much is the Erasmus Mundus monthly stipend in 2026?',
        answer:
          'The published European Commission reference rate for Erasmus Mundus Joint Masters scholarships is €1,400 per month, alongside full coverage of consortium participation and tuition fees plus travel, visa, and installation costs. Check your specific consortium website for exact payout schedules and mobility rules.',
      },
      {
        question: 'Who can apply for Erasmus Mundus Joint Masters scholarships?',
        answer:
          'EMJM scholarships are open worldwide to both EU and non-EU graduates holding a relevant Bachelor’s degree or equivalent. Applicants apply directly to individual joint Master’s consortia listed in the official Erasmus Mundus catalogue rather than through a central European Commission form.',
      },
      {
        question: 'When do Erasmus Mundus 2026–2027 applications close?',
        answer:
          'Consortium application windows generally run between October and February each year for autumn intakes across multiple European countries. Because each joint Master’s sets its own deadline and document checklist, verify dates directly on every target programme’s official website.',
      },
    ],
  },
  '/scholarships/hong-kong-phd-fellowship-scheme-hkpfs': {
    path: '/scholarships/hong-kong-phd-fellowship-scheme-hkpfs',
    title: 'HKPFS 2026: Hong Kong PhD Fellowship Stipend & Deadline',
    description:
      'Hong Kong PhD Fellowship Scheme (HKPFS) 2026–2027 offers annual stipend, travel allowance & UGC tuition waivers for 3 yrs. Initial deadline: December 1.',
    h1: 'Hong Kong PhD Fellowship Scheme (HKPFS) 2026: Stipend & Dates',
    quickAnswerLabel: 'Quick Answer — HKPFS 2026',
    quickAnswer:
      'The Hong Kong PhD Fellowship Scheme (HKPFS), administered by the Research Grants Council (RGC), is a fully funded doctoral fellowship open worldwide at Hong Kong’s UGC-funded universities. It provides an annual stipend and conference/research travel allowance for up to three years, typically paired with university tuition waivers. Initial RGC registration runs September to December 1.',
    faqs: [
      {
        question: 'What does the Hong Kong PhD Fellowship Scheme (HKPFS) cover?',
        answer:
          'HKPFS awards an annual living stipend plus a conference and research travel allowance for up to three years of full-time doctoral study. Participating UGC-funded universities in Hong Kong typically package tuition fee waivers alongside the RGC award; confirm the latest yearly HKD amount on the official RGC portal.',
      },
      {
        question: 'Who is eligible for the HKPFS doctoral fellowship?',
        answer:
          'The scheme is open worldwide regardless of nationality, prior work experience, or ethnic background. Candidates must be applying as new full-time PhD students at one of Hong Kong’s eligible UGC-funded universities and demonstrate academic excellence, research potential, and leadership ability.',
      },
      {
        question: 'How does the HKPFS application timeline work?',
        answer:
          'Applicants complete a two-step process: submit an initial registration to the Research Grants Council (RGC) between September and December 1 to obtain a reference number, then submit full PhD applications to chosen Hong Kong universities before each institution’s own deadline.',
      },
    ],
  },
  '/scholarships/chinese-government-scholarship-csc': {
    path: '/scholarships/chinese-government-scholarship-csc',
    title: 'CSC Scholarship 2026: China Tuition, Stipend & Deadlines',
    description:
      'Chinese Government Scholarship (CSC) 2026–2027 covers 100% tuition, RMB 2,500–3,500/mo stipend, dorm & medical cover. Check Type A & B deadlines.',
    h1: 'Chinese Government Scholarship (CSC) 2026: Type A & B Guide',
    quickAnswerLabel: 'Quick Answer — CSC Scholarship 2026',
    quickAnswer:
      'The Chinese Government Scholarship (CSC), managed by the China Scholarship Council, is a fully funded award for non-Chinese citizens across Bachelor’s, Master’s, PhD, and research tracks. It provides a 100% tuition waiver, free dormitory or RMB 700–1,000/month housing subsidy, RMB 2,500–3,500/month stipend, and RMB 800/year medical insurance. Type A closes Nov–Feb; Type B closes Dec–Mar.',
    faqs: [
      {
        question: 'How much is the CSC Scholarship monthly stipend in China?',
        answer:
          'CSC provides RMB 2,500/month for Bachelor’s students, RMB 3,000/month for Master’s students, and RMB 3,500/month for Doctoral candidates. Awardees also receive free campus dormitory accommodation or an RMB 700–1,000/month off-campus housing subsidy, full tuition waiver, and Comprehensive Medical Insurance (RMB 800/year).',
      },
      {
        question: 'What is the difference between CSC Type A and Type B?',
        answer:
          'Type A covers bilateral agreements handled through Chinese embassies or home-country dispatching authorities and typically runs November to February. Type B is the University Program where non-Chinese applicants apply directly to designated Chinese universities, with institutional deadlines usually falling between December and March.',
      },
      {
        question: 'Does the Chinese Government Scholarship cover airfare or language prep?',
        answer:
          'CSC covers a one-year Chinese language preparatory course when required by the admitted programme, alongside full tuition and insurance. International airfare is not universally included and applies only under specific Type A bilateral agreements—check your embassy or dispatching authority notice for exact inclusions.',
      },
    ],
  },
  '/scholarships/australian-government-rtp-international': {
    path: '/scholarships/australian-government-rtp-international',
    title: 'Australia RTP 2026: Full PhD Fee Offset, Stipend & Dates',
    description:
      'Australian Government RTP International 2026 provides full PhD/MPhil tuition offset & tax-free living stipend. Check Aug–Oct & Mar–May rounds.',
    h1: 'Australian Government RTP International Scholarship 2026 Guide',
    quickAnswerLabel: 'Quick Answer — Australia RTP 2026',
    quickAnswer:
      'The Research Training Program (RTP) International scholarship, funded by the Australian Government through participating universities, supports Master’s by Research (MPhil), PhD, and research candidates worldwide. It covers a full tuition fee offset (2 years MPhil, 3–4 years PhD) and a tax-free annual living stipend published by the Department of Education. Main rounds run Aug–Oct and Mar–May.',
    faqs: [
      {
        question: 'What does the Australian Government RTP International scholarship cover?',
        answer:
          'RTP awards provide a full tuition fee offset for up to 2 years (MPhil) or 3–4 years (PhD) plus a tax-free annual living stipend at rates published yearly by Australia’s Department of Education. Some universities also add relocation allowances or Overseas Student Health Cover (OSHC) support.',
      },
      {
        question: 'Who is eligible to apply for RTP International scholarships?',
        answer:
          'RTP is open to both domestic and international Higher Degree by Research (HDR) applicants admitted to participating Australian universities. Selection is merit-based and handled individually by each institution, typically weighing academic transcripts, research proposals, publications, and supervisor endorsement.',
      },
      {
        question: 'When are the RTP scholarship application rounds in 2026?',
        answer:
          'Participating Australian universities generally run Round 1 between August and October and Round 2 between March and May. Because each university sets its own submission portal and cutoff date, confirm the exact research scholarship deadline directly with your target institution.',
      },
    ],
  },
  '/scholarships/swiss-government-excellence-scholarships': {
    path: '/scholarships/swiss-government-excellence-scholarships',
    title: 'Swiss Excellence Scholarships 2026: CHF Stipend & Dates',
    description:
      'Swiss Government Excellence Scholarships (ESKAS) 2026 pay CHF 1,920/mo (PhD) or CHF 3,500/mo (Postdoc), tuition waivers & health insurance. Aug–Dec.',
    h1: 'Swiss Government Excellence Scholarships (ESKAS / FCS) 2026',
    quickAnswerLabel: 'Quick Answer — Swiss ESKAS 2026',
    quickAnswer:
      'Swiss Government Excellence Scholarships (ESKAS/FCS), granted by Switzerland’s Federal Commission for Scholarships for Foreign Students (FCS/SERI), fund Doctorate and Research scholars from 180+ countries. Awards cover tuition waivers at cantonal universities, ETH Zurich, and EPFL, CHF 1,920/month (PhD/Research) or CHF 3,500/month (Postdoc), CHF 300 housing allowance, health insurance, return airfare, and a transport card. Deadlines run Aug–Dec.',
    faqs: [
      {
        question: 'How much do Swiss Government Excellence Scholarships pay per month?',
        answer:
          'PhD and Research fellows receive CHF 1,920 per month, while Postdoctoral fellows receive CHF 3,500 per month. Scholars also receive a CHF 300 one-time housing allowance, mandatory Swiss basic health insurance (for non-EU/EFTA recipients), a return flight lump sum, and a one-year half-fare public transport card.',
      },
      {
        question: 'Which universities accept Swiss Government Excellence Scholarships?',
        answer:
          'Tuition and semester fee waivers apply at participating Swiss cantonal universities as well as federal institutes ETH Zurich and EPFL (and designated universities of applied sciences depending on the track). Applicants must normally secure an academic supervisor confirmation letter before submitting their dossier.',
      },
      {
        question: 'When are ESKAS / FCS scholarship deadlines for 2026–2027?',
        answer:
          'Country-specific deadlines are set by the local Swiss Embassy or diplomatic representation and generally fall between August and December each year. Check the official SERI / FCS country sheet for exact eligibility tracks (PhD, Research, Postdoc, or Arts) and submission instructions.',
      },
    ],
  },

  // Universities (6)
  '/universities/ucla-university-of-california-los-angeles': {
    path: '/universities/ucla-university-of-california-los-angeles',
    title: 'UCLA Fees 2026: Tuition ($48.7k–$91.9k), Courses & Visa',
    description:
      'UCLA (est. 1919, Los Angeles) 2026 guide: est. US$48,760–$91,920/yr total cost, M.Eng. AI & Data Science, MSN Nursing, Nov–Mar window & US visa fees.',
    h1: 'UCLA Tuition Fees, Courses & International Visa Guide (2026)',
    quickAnswerLabel: 'Quick Answer — UCLA 2026',
    quickAnswer:
      'University of California, Los Angeles (UCLA), founded in 1919, is a WSCUC-accredited public research university in Los Angeles, USA. Estimated international annual costs range from US$48,760 to $91,920 (₹41.2L–₹77.7L). Highlighted programmes include M.Eng. AI & Data Science (1 year) and MSN Nursing (2 years). Fall applications run Nov–Mar; US visa fees are $185 MRV plus $350 SEVIS.',
    faqs: [
      {
        question: 'What is the estimated annual cost to study at UCLA in 2026?',
        answer:
          'For international students, the estimated total annual cost band at UCLA is US$48,760–$91,920 per year (approximately ₹41.2L–₹77.7L), varying by degree level, programme, and housing choices. Always verify exact non-resident supplemental tuition and UC fees on ucla.edu before budgeting.',
      },
      {
        question: 'Which graduate programmes are highlighted at UCLA?',
        answer:
          'Flagship verified entries include the 1-year M.Eng. in AI & Data Science (36 quarter units) and the 2-year Master of Science in Nursing (MSN). Both benefit from UCLA’s WSCUC accreditation and Los Angeles public research campus; confirm cohort prerequisites on the official graduate admissions site.',
      },
      {
        question: 'What are the US student visa fees for admitted UCLA students?',
        answer:
          'International F-1 applicants pay the standard US$185 MRV visa application fee plus the US$350 SEVIS I-901 fee, alongside showing liquid proof of funds covering the I-20 amount. Typical Fall admission windows span November to March—check your specific UCLA department’s exact cutoff.',
      },
    ],
  },
  '/universities/hse-university': {
    path: '/universities/hse-university',
    title: 'HSE University Moscow 2026: Fees, Data Sci & Visa Guide',
    description:
      'HSE University Moscow (est. 1992) 2026 guide: est. US$11,300–$25,800/yr total cost, M.Sc. Data Science & Financial Economics, Nov–Mar window & visa.',
    h1: 'HSE University Moscow: Tuition, Courses & Visa Guide (2026)',
    quickAnswerLabel: 'Quick Answer — HSE University 2026',
    quickAnswer:
      'HSE University (Higher School of Economics), founded in 1992, is a public national research university in Moscow accredited by Russia’s Ministry of Science and Higher Education. Estimated international annual costs range from US$11,300 to $25,800 (₹9.5L–₹21.8L). Featured degrees include M.Sc. Data Science and M.Sc. Financial Economics (ICEF). Fall applications run Nov–Mar; visa fees are US$80–$160 equivalent.',
    faqs: [
      {
        question: 'How much does it cost to study at HSE University Moscow in 2026?',
        answer:
          'Estimated annual total costs for international students at HSE University range from US$11,300 to $25,800 per year (approximately ₹9.5L–₹21.8L), depending on programme, campus versus online track, and living setup. Confirm exact ruble tuition schedules directly on the official HSE admissions website.',
      },
      {
        question: 'Which Master’s programmes are featured at HSE University?',
        answer:
          'Highlighted 2-year programmes include the M.Sc. in Data Science (offered in online and campus formats) and the M.Sc. in Financial Economics at ICEF. Both sit under HSE’s Ministry of Science and Higher Education accreditation as a public national research university.',
      },
      {
        question: 'What are the visa costs and admission window for HSE University?',
        answer:
          'International students applying for the Fall intake typically target the November–March application window. Russian student visa consular fees range roughly US$80–$160 equivalent depending on nationality and processing tier; always verify exact document requirements with the local Russian consulate and HSE international office.',
      },
    ],
  },
  '/universities/national-university-of-singapore': {
    path: '/universities/national-university-of-singapore',
    title: 'NUS Singapore 2026: Fees ($38.2k–$75k), CS, MBA & Visa Guide',
    description:
      'National University of Singapore (est. 1905) 2026 guide: est. US$38,200–$75,000/yr, B.Comp CS, NUS MBA, Nov–Mar window & Student’s Pass fees.',
    h1: 'National University of Singapore (NUS): Fees & Admissions 2026',
    quickAnswerLabel: 'Quick Answer — NUS Singapore 2026',
    quickAnswer:
      'National University of Singapore (NUS), founded in 1905, is an autonomous public national research university under MOE Singapore. Estimated international annual costs range from US$38,200 to $75,000 (₹32.3L–₹63.4L). Featured programmes include the 4-year Bachelor of Computing (Hons) in CS and the 17-month NUS MBA. Fall applications run Nov–Mar; Student’s Pass fees are S$45 plus S$60/S$90 issuance.',
    faqs: [
      {
        question: 'What is the estimated cost of studying at NUS Singapore in 2026?',
        answer:
          'Estimated total annual costs for international students at NUS fall in the US$38,200–$75,000 range (approximately ₹32.3L–₹63.4L), varying by faculty, Tuition Grant eligibility, and campus housing. Review exact SGD programme fees and optional MOE Tuition Grant bond terms on the official NUS site.',
      },
      {
        question: 'Which flagship degrees are highlighted at NUS?',
        answer:
          'Verified flagship entries include the 4-year Bachelor of Computing (Honours) in Computer Science and the 17-month NUS MBA. As an autonomous MOE-regulated research university, NUS issues nationally recognized degrees across computing, business, engineering, and sciences.',
      },
      {
        question: 'What are the Singapore Student’s Pass fees for NUS students?',
        answer:
          'Admitted international students complete SOLAR+ processing for a Singapore Student’s Pass at S$45 processing plus S$60 issuance (or S$90 where a multiple-journey visa is required). Fall intake windows typically span November to March, though individual faculties publish separate cutoffs.',
      },
    ],
  },
  '/universities/university-of-zurich': {
    path: '/universities/university-of-zurich',
    title: 'University of Zurich 2026: Fees, Quant Finance & Visa Info',
    description:
      'University of Zurich (UZH, est. 1833) 2026 guide: est. ₹19.9L–₹39.7L/yr, M.Sc. UZH/ETH Quantitative Finance & Biochemistry, AAQ & Swiss visa fees.',
    h1: 'University of Zurich (UZH): Fees, Courses & Visa Guide (2026)',
    quickAnswerLabel: 'Quick Answer — University of Zurich 2026',
    quickAnswer:
      'University of Zurich (UZH), established in 1833, is Switzerland’s largest cantonal public research university, accredited by the Swiss Accreditation Council (AAQ) across NQF CH-HS Levels 6–8. Estimated international annual costs span ₹19.9L–₹39.7L. Highlighted degrees include M.Sc. UZH/ETH Quantitative Finance and M.Sc. Biochemistry (3 semesters / 90 ECTS each). Fall window runs Nov–Mar; visa fee is CHF 88/€88.',
    faqs: [
      {
        question: 'What is the estimated annual cost to study at the University of Zurich?',
        answer:
          'Estimated total annual study and living costs for international students at UZH fall between ₹19.9L and ₹39.7L per year. Because exact semester fees are published in Swiss francs for Swiss versus international students, verify the latest schedule directly at uzh.ch/en/studies/application/fees.html.',
      },
      {
        question: 'Which Master’s programmes are featured at UZH?',
        answer:
          'Verified highlights include the joint M.Sc. UZH ETH in Quantitative Finance (3 semesters / 90 ECTS) and the M.Sc. in Biochemistry (3 semesters / 90 ECTS). UZH spans seven faculties in Zurich and holds AAQ accreditation across Swiss higher-education qualification levels 6–8.',
      },
      {
        question: 'What is the Swiss student visa fee for UZH international applicants?',
        answer:
          'Non-EU/EFTA students apply for a national Type D student visa carrying a CHF 88 / €88 fee, followed by cantonal B-permit registration upon arrival in Zurich. Typical Fall intake windows run November to March; confirm exact dossier deadlines on uzh.ch.',
      },
    ],
  },
  '/universities/epfl-lausanne': {
    path: '/universities/epfl-lausanne',
    title: 'EPFL Lausanne 2026: Fees ($23.6k–$47k), Data Sci & Visa',
    description:
      'EPFL Lausanne (est. 1853) 2026 guide: est. US$23,600–$47,000/yr total cost, M.Sc. Data Science & Robotics (120 ECTS), Nov–Mar window & Swiss visa.',
    h1: 'EPFL Lausanne: Tuition Fees, M.Sc. Degrees & Visa Guide (2026)',
    quickAnswerLabel: 'Quick Answer — EPFL Lausanne 2026',
    quickAnswer:
      'EPFL (École Polytechnique Fédérale de Lausanne), founded in 1853, is a public national research university governed by the ETH Board and accredited by AAQ. Estimated international annual costs range from US$23,600 to $47,000 (₹19.9L–₹39.7L). Highlighted 2-year (120 ECTS) degrees include M.Sc. Data Science and M.Sc. Robotics. Fall window runs Nov–Mar; visa fee is CHF 88/€88.',
    faqs: [
      {
        question: 'How much does it cost to study at EPFL Lausanne in 2026?',
        answer:
          'Estimated total annual costs for international students at EPFL range from US$23,600 to $47,000 (approximately ₹19.9L–₹39.7L), reflecting modest Swiss federal semester fees paired with Lausanne living costs. Confirm exact current semester tuition and CHF charges directly on epfl.ch/en/.',
      },
      {
        question: 'Which English-taught Master’s degrees are highlighted at EPFL?',
        answer:
          'Featured verified programmes include the 2-year (120 ECTS) M.Sc. in Data Science and the 2-year (120 ECTS) M.Sc. in Robotics. Both are accredited under AAQ and the ETH Board framework; check individual laboratory tracks and GRE/GPA criteria on EPFL’s official admissions portal.',
      },
      {
        question: 'What are the visa fee and application window for EPFL?',
        answer:
          'The standard Swiss national Type D student visa fee is CHF 88 / €88, plus local cantonal B-permit fees after arriving in Lausanne. General Fall application windows run November to March—verify exact EPFL Master’s round cutoffs on the official university website.',
      },
    ],
  },
  '/universities/university-of-the-philippines-diliman': {
    path: '/universities/university-of-the-philippines-diliman',
    title: 'UP Diliman 2026: Fees ($5.7k–$14.9k), MS CS, MPH & Visa',
    description:
      'UP Diliman Quezon City (est. 1908) 2026 guide: est. US$5,700–$14,900/yr total cost, M.S. CS/Data Science & MPH, CHED charter & student visa fees.',
    h1: 'University of the Philippines Diliman: Fees & Guide (2026)',
    quickAnswerLabel: 'Quick Answer — UP Diliman 2026',
    quickAnswer:
      'University of the Philippines Diliman (UP Diliman), established in 1908 in Quezon City, is a public national research university operating under CHED and the UP Charter. Estimated international annual costs range from US$5,700 to $14,900 (₹4.8L–₹12.6L). Featured 2-year degrees include M.S. CS/Data Science and MPH. Fall applications run Nov–Mar; visa conversion and ACR I-Card run ~PHP 9,700+.',
    faqs: [
      {
        question: 'What is the estimated annual cost to study at UP Diliman?',
        answer:
          'Estimated total annual study and living costs for international students at UP Diliman span US$5,700–$14,900 per year (approximately ₹4.8L–₹12.6L). Because tuition units and foreign student fees differ by college, confirm exact peso schedules directly on upd.edu.ph before applying.',
      },
      {
        question: 'Which graduate programmes are highlighted at UP Diliman?',
        answer:
          'Highlighted verified programmes include the 2-year M.S. in Computer Science / Data Science and the 2-year Master of Public Health (MPH). Degrees carry full recognition under the UP Charter and the Philippine Commission on Higher Education (CHED).',
      },
      {
        question: 'What are the student visa fees for studying at UP Diliman?',
        answer:
          'International students in the Philippines should budget approximately PHP 9,700+ for student visa conversion and ACR I-Card fees, subject to Bureau of Immigration updates. Typical Fall intake windows run November to March—verify exact UP Diliman college deadlines on upd.edu.ph.',
      },
    ],
  },

  // Courses (6) — explicitly reference official fee schedules (no invented tuition!)
  '/courses/ie-international-mba': {
    path: '/courses/ie-international-mba',
    title: 'IE International MBA 2026: 11-Month Madrid Guide & Fees',
    description:
      'IE University International MBA (Spain, 11 mos, English): Sep & Jan intakes, EUR tuition check via official fee schedule & Spain student visa overview.',
    h1: 'IE University International MBA (11 Months, English) 2026 Guide',
    quickAnswerLabel: 'Quick Answer — IE International MBA 2026',
    quickAnswer:
      'The International MBA at IE University in Spain is an 11-month, full-time English-taught MBA billed in EUR with intakes in September and January. Tuition is listed as “Check Official Fee Schedule” so applicants verify exact current EUR fees directly on ie.edu rather than relying on stale third-party quotes. Non-EU students apply for a Spanish Type D student visa.',
    faqs: [
      {
        question: 'How long is the IE University International MBA and when are intakes?',
        answer:
          'IE University’s flagship International MBA runs 11 months full-time in English in Spain, with two major intake cycles each year in September and January. Confirm exact academic calendar dates and elective lab formats directly on ie.edu/business-school/programs/mba/international-mba/.',
      },
      {
        question: 'How much does the IE International MBA cost in 2026?',
        answer:
          'Because IE Business School updates tuition and programme fees directly each cohort, we direct applicants to Check Official Fee Schedule on ie.edu for exact EUR figures. Budget separately for Madrid living expenses, health insurance, and Spanish Type D visa charges.',
      },
      {
        question: 'What language and visa rules apply to international IE MBA students?',
        answer:
          'The International MBA is taught fully in English, so Spanish fluency is not mandatory for instruction. Non-EU/EEA candidates enrolling full-time in Spain apply for a Type D student visa before departure and register their residency locally after arriving in Madrid.',
      },
    ],
  },
  '/courses/psl-dauphine-master-finance': {
    path: '/courses/psl-dauphine-master-finance',
    title: 'PSL Dauphine Master in Finance 2026: 2-Year Paris Guide',
    description:
      'Université PSL Paris Dauphine Master in Finance (2 yrs, English/French, Sep intake): check official EUR fee schedule, Campus France & visa info.',
    h1: 'Paris Dauphine-PSL Master in Finance: 2-Year 2026 Guide',
    quickAnswerLabel: 'Quick Answer — PSL Dauphine Finance 2026',
    quickAnswer:
      'The Master in Finance at Université Paris Dauphine-PSL (France) is a 2-year degree offered in English and French with a September intake. Tuition is published in EUR; verify exact current national or differentiated fees under “Check Official Fee Schedule” on psl.eu. Non-EU students typically apply via Études en France and complete France’s VLS-TS student visa.',
    faqs: [
      {
        question: 'What language is the Paris Dauphine-PSL Master in Finance taught in?',
        answer:
          'The 2-year Master in Finance at Université Paris Dauphine-PSL spans English and French instruction tracks depending on the chosen specialization. Check your target track’s exact language test requirements (English or French proficiency) on psl.eu before applying.',
      },
      {
        question: 'What are the tuition fees for the PSL Dauphine Master in Finance?',
        answer:
          'Tuition is billed in EUR, and we intentionally link applicants to Check Official Fee Schedule on psl.eu rather than quoting outdated figures. Public French university fees can differ between EU/EEA and non-EU students, alongside the CVEC student contribution.',
      },
      {
        question: 'When is the intake for the Dauphine-PSL Master in Finance?',
        answer:
          'The programme admits students for the September intake each academic year. Non-EU applicants residing in Études en France countries should begin Campus France and VLS-TS student visa planning well ahead of autumn registration.',
      },
    ],
  },
  '/courses/ubc-master-of-data-science': {
    path: '/courses/ubc-master-of-data-science',
    title: 'UBC Master of Data Science (MDS) 2026: 10-Mo Canada Guide',
    description:
      'UBC Master of Data Science (Canada, 10 mos, English, Sep intake): official CAD fee schedule check, Vancouver cost notes & IRCC study permit guide.',
    h1: 'UBC Master of Data Science (MDS): 10-Month 2026 Guide',
    quickAnswerLabel: 'Quick Answer — UBC MDS 2026',
    quickAnswer:
      'The Master of Data Science (MDS) at the University of British Columbia (UBC, Canada) is an intensive 10-month, English-taught graduate degree with a September intake. Fees are billed in CAD—check exact current domestic and international amounts via “Check Official Fee Schedule” on masterdatascience.ubc.ca. International students budget for Vancouver living costs and an IRCC Study Permit.',
    faqs: [
      {
        question: 'How long is the UBC Master of Data Science (MDS) programme?',
        answer:
          'UBC’s Master of Data Science is an accelerated 10-month, full-time English-taught degree beginning each September. Confirm exact cohort dates, capstone schedule, and prerequisite coursework in statistics, calculus, and programming on masterdatascience.ubc.ca.',
      },
      {
        question: 'How do I check current tuition fees for UBC MDS in 2026?',
        answer:
          'Because UBC updates international and domestic tuition annually in CAD, we list “Check Official Fee Schedule” instead of unverified estimates. Visit masterdatascience.ubc.ca for exact cohort tuition, student fees, and deposit timelines.',
      },
      {
        question: 'What else should international UBC MDS applicants budget for?',
        answer:
          'Beyond tuition, international students studying in Vancouver should plan for BC MSP health coverage, U-Pass BC transit, housing, and IRCC Study Permit proof-of-funds rules (CA$20,635 outside Quebec plus first-year tuition and travel costs).',
      },
    ],
  },
  '/courses/tu-delft-msc-computer-science': {
    path: '/courses/tu-delft-msc-computer-science',
    title: 'TU Delft M.Sc. Computer Science 2026: 120 ECTS NL Guide',
    description:
      'TU Delft M.Sc. Computer Science (Netherlands, 2 yrs / 120 ECTS, English, Sep intake): official EUR fee schedule check, admissions & IND visa info.',
    h1: 'TU Delft M.Sc. Computer Science (2 Years / 120 ECTS) 2026 Guide',
    quickAnswerLabel: 'Quick Answer — TU Delft M.Sc. CS 2026',
    quickAnswer:
      'The M.Sc. in Computer Science at Delft University of Technology (TU Delft, Netherlands) is a 2-year (120 ECTS), full-time English-taught Master’s degree with a September intake. Tuition is billed in EUR—verify exact statutory (EU/EEA) or institutional (non-EU) fees via “Check Official Fee Schedule” on tudelft.nl. Non-EU graduates qualify to check Netherlands Zoekjaar rules.',
    faqs: [
      {
        question: 'What is the structure and intake of TU Delft M.Sc. Computer Science?',
        answer:
          'The programme spans 2 years (120 ECTS) taught entirely in English, with a single annual intake in September. Check track specializations, mandatory Bachelor’s CS prerequisites, and GRE/English test rules directly on tudelft.nl.',
      },
      {
        question: 'What are the tuition fees for TU Delft M.Sc. CS in 2026?',
        answer:
          'TU Delft charges statutory EUR tuition for EU/EEA students and higher institutional EUR tuition for non-EU students. We direct applicants to “Check Official Fee Schedule” on tudelft.nl to confirm exact 2026–2027 figures before applying.',
      },
      {
        question: 'What visa steps apply to non-EU students at TU Delft?',
        answer:
          'Admitted non-EU/EEA students complete the Dutch MVV/residence permit process initiated by TU Delft through the IND (standard student visa/permit fee €228) along with statutory proof of funds. Graduates can later inspect eligibility for the Dutch Orientation Year (Zoekjaar) permit.',
      },
    ],
  },
  '/courses/lse-master-of-public-policy-mpp': {
    path: '/courses/lse-master-of-public-policy-mpp',
    title: 'LSE Master of Public Policy (MPP) 2026: 9-Mo London Guide',
    description:
      'LSE Master of Public Policy (MPP, UK, 9 mos full-time, English, Sep intake): official GBP fee schedule check, London living costs & Student visa.',
    h1: 'LSE Master of Public Policy (MPP): 9-Month London Guide (2026)',
    quickAnswerLabel: 'Quick Answer — LSE MPP 2026',
    quickAnswer:
      'The Master of Public Policy (MPP) at the LSE School of Public Policy (London, UK) is a 9-month, full-time English-taught degree with a September intake. Tuition is billed in GBP—verify exact current fees via “Check Official Fee Schedule” on lse.ac.uk. International students apply under the UK Student Route (£490 fee outside UK) with London maintenance funds.',
    faqs: [
      {
        question: 'How long is the LSE Master of Public Policy (MPP) degree?',
        answer:
          'The LSE MPP is an intensive 9-month, full-time programme taught in English in central London, beginning each September. Confirm exact teaching terms, policy project milestones, and professional experience expectations directly on lse.ac.uk.',
      },
      {
        question: 'How do I verify LSE MPP tuition fees for 2026–2027?',
        answer:
          'Because LSE updates Home and Overseas GBP tuition bands each academic year, we list “Check Official Fee Schedule” rather than publishing stale estimates. Check the official LSE Graduate Admissions programme page for exact fees and funding deadlines.',
      },
      {
        question: 'What UK visa costs apply to international LSE MPP students?',
        answer:
          'International applicants apply via the UK Student Route (£490 outside the UK) and must demonstrate unpaid first-year tuition plus London living maintenance of £1,483/month for up to 9 months, alongside the Immigration Health Surcharge published on GOV.UK.',
      },
    ],
  },
  '/courses/smu-msc-applied-finance': {
    path: '/courses/smu-msc-applied-finance',
    title: 'SMU M.Sc. Applied Finance 2026: 12–18 Mo Singapore Guide',
    description:
      'SMU M.Sc. in Applied Finance (MAF, Singapore, 12–18 mos, English, Aug intake): official SGD fee schedule check, visa & Student’s Pass overview.',
    h1: 'SMU M.Sc. in Applied Finance (MAF): 2026 Programme Guide',
    quickAnswerLabel: 'Quick Answer — SMU M.Sc. Applied Finance 2026',
    quickAnswer:
      'The M.Sc. in Applied Finance (MAF) at Singapore Management University (SMU) is a 12–18 month English-taught postgraduate finance degree with an August intake. Tuition is billed in SGD—verify exact current fees via “Check Official Fee Schedule” on business.smu.edu.sg. Full-time international students apply for Singapore’s Student’s Pass via SOLAR+.',
    faqs: [
      {
        question: 'How long is the SMU M.Sc. in Applied Finance and when does it start?',
        answer:
          'SMU’s M.Sc. in Applied Finance (MAF) runs 12–18 months in English, with its main intake starting in August. Check full-time versus part-time pacing, curriculum tracks, and admissions rounds directly at business.smu.edu.sg/master-applied-finance.',
      },
      {
        question: 'What are the tuition fees for SMU MAF in 2026?',
        answer:
          'Tuition is charged in Singapore dollars (SGD). To avoid stale fee quotes, check exact current programme tuition, GST treatment, and acceptance deposit rules directly under “Check Official Fee Schedule” on SMU’s official MAF website.',
      },
      {
        question: 'What visa is required for full-time international SMU MAF students?',
        answer:
          'International full-time students admitted to SMU apply for a Singapore Student’s Pass through ICA’s SOLAR+ system (standard S$45 processing plus S$60/S$90 issuance fee). Confirm exact entry-pass timelines with SMU’s admissions office before booking travel.',
      },
    ],
  },

  // Countries (3)
  '/countries/united-kingdom': {
    path: '/countries/united-kingdom',
    title: 'Study in UK 2026: £490 Student Visa, PoF & Graduate Route',
    description:
      'Study in the UK 2026 guide: Student Route £490 visa, £1,483/mo London or £1,136/mo outside PoF, 20 hrs/wk work & 2–3 yr Graduate Route post-study.',
    h1: 'Study in the United Kingdom 2026: Visa, Funds & Work Rights',
    quickAnswerLabel: 'Quick Answer — Study in UK 2026',
    quickAnswer:
      'International students in the United Kingdom apply via the UKVI Student Route (£490 fee outside the UK) in GBP. Proof of funds requires unpaid first-year tuition plus £1,483/month in London or £1,136/month outside London (up to 9 months). Degree-level students can work 20 hrs/week in term. Post-study Graduate Route grants 2 years (Bachelor’s/Master’s) or 3 years (PhD).',
    faqs: [
      {
        question: 'How much proof of funds is needed for a UK Student Visa in 2026?',
        answer:
          'Under UKVI rules, applicants must show unpaid first-year tuition plus living maintenance of £1,483/month for study in London or £1,136/month outside London, capped at up to 9 months. Quality and degree oversight sit with OfS and QAA.',
      },
      {
        question: 'How many hours can international students work in the UK?',
        answer:
          'Students enrolled at degree level or above on a UK Student Route visa may work up to 20 hours per week during term time (10 hours/week for courses below degree level). Full-time work is generally permitted during official university vacations.',
      },
      {
        question: 'How long is the UK Graduate Route post-study work visa?',
        answer:
          'Eligible graduates who complete an approved UK degree may apply for the Graduate Route visa, granting 2 years for Bachelor’s and Master’s graduates or 3 years for PhD/doctoral graduates. Always verify the latest GOV.UK rules and fees before applying.',
      },
    ],
  },
  '/countries/hungary': {
    path: '/countries/hungary',
    title: 'Study in Hungary 2026: €110 Visa, Work Rights & Permits',
    description:
      'Study in Hungary 2026 guide: €110 D-visa / residence permit (Stipendium Hungaricum exempt), 30 hrs/wk work, 9-mo job-search permit & OIF rules.',
    h1: 'Study in Hungary 2026: Student Visa, Work & Job-Search Rules',
    quickAnswerLabel: 'Quick Answer — Study in Hungary 2026',
    quickAnswer:
      'International students in Hungary (currency HUF) apply through OIF for a Residence Permit for Studies (D Visa) at €110—Stipendium Hungaricum scholars are exempt. Hungary sets no single fixed Euro living-cost statute, requiring verified tuition plus 12 months of liquid savings. Students may work 30 hrs/week during term and access a non-extendable 9-month job-search permit.',
    faqs: [
      {
        question: 'How much is the Hungary student visa fee in 2026?',
        answer:
          'The standard Residence Permit for Studies (D Visa) fee is €110 through Hungary’s National Directorate-General for Aliens Policing (OIF). Awardees of the Stipendium Hungaricum scholarship administered with Tempus Public Foundation are exempt from the permit fee.',
      },
      {
        question: 'What proof of funds is required to study in Hungary?',
        answer:
          'Unlike countries with a single statutory monthly figure, Hungary has no single fixed Euro statute. Applicants must demonstrate verified tuition payment or coverage plus 12 months of liquid savings sufficient for accommodation, food, and insurance during their stay.',
      },
      {
        question: 'Can international students work and stay after graduating in Hungary?',
        answer:
          'Yes. Third-country students may work up to 30 hours per week during term time and full-time outside term within statutory limits. After graduation, eligible students can apply for a non-extendable 9-month Job-Search Permit to transition to employment.',
      },
    ],
  },
  '/countries/ireland': {
    path: '/countries/ireland',
    title: 'Study in Ireland 2026: €60 Visa, €10k PoF & Stamp 1G Guide',
    description:
      'Study in Ireland 2026 guide: €60/€100 Long-Stay D visa (+€300 IRP), €10,000/yr proof of funds, 20 hrs/wk work & 12–24 mo Stamp 1G stay-back.',
    h1: 'Study in Ireland 2026: Student Visa, €10k PoF & Stamp 1G',
    quickAnswerLabel: 'Quick Answer — Study in Ireland 2026',
    quickAnswer:
      'Non-EEA students in Ireland (EUR) apply via Irish Immigration Service Delivery for a Long-Stay D Study Visa (€60 single / €100 multi, plus €300 IRP). Proof of funds requires €10,000/year plus full tuition if over one year. Students work 20 hrs/week in term and access Stamp 1G (12 months Level 8, 24 months Level 9–10).',
    faqs: [
      {
        question: 'How much proof of funds is required for an Ireland student visa?',
        answer:
          'Ireland requires proof of access to €10,000 per year for living expenses, alongside full tuition payment if studying a programme longer than one year. Quality assurance and institution eligibility are overseen by QQI and the Higher Education Authority (HEA).',
      },
      {
        question: 'What are the Ireland student visa and IRP registration fees?',
        answer:
          'The Long-Stay D Study Visa costs €60 for single entry or €100 for multiple entry via the Department of Justice / Irish Immigration Service Delivery. After arrival, non-EEA students pay €300 to register for their Irish Residence Permit (IRP) card.',
      },
      {
        question: 'How long is Ireland’s Stamp 1G post-study work permission?',
        answer:
          'Under Ireland’s Third Level Graduate Programme (Stamp 1G), eligible Level 8 Honours Bachelor’s graduates receive 12 months, while Level 9 Master’s and Level 10 Doctoral graduates can receive up to 24 months of post-study work permission.',
      },
    ],
  },

  // City Living Costs (3)
  '/costs/city-ca-vancouver': {
    path: '/costs/city-ca-vancouver',
    title: 'Vancouver Student Living Cost 2026: CA$1,810–2,970/mo Guide',
    description:
      'Vancouver student cost of living 2026: CA$1,810–CA$2,970/mo total, rent CA$1,250–2,150, food CA$400–600, U-Pass CA$47 & IRCC CA$20,635 PoF guide.',
    h1: 'Vancouver Student Cost of Living 2026: Monthly Budget Breakdown',
    quickAnswerLabel: 'Quick Answer — Vancouver Living Costs 2026',
    quickAnswer:
      'International students in Vancouver spend an estimated CA$1,810–CA$2,970 per month (Ref 2026-11, UBC Student Cost Calculator reference). Monthly costs break down to rent CA$1,250–CA$2,150, food CA$400–CA$600, U-Pass BC transit CA$47, and utilities CA$110–CA$170. Plan separately for BC MSP (CA$75/mo) plus extended health, and CA$20,635 IRCC proof of funds outside Quebec.',
    faqs: [
      {
        question: 'What is the monthly cost of living for students in Vancouver in 2026?',
        answer:
          'Total estimated student living expenses in Vancouver range from CA$1,810 to CA$2,970 per month (Ref 2026-11). Rent is the largest item at CA$1,250–CA$2,150/month, followed by food (CA$400–CA$600), utilities (CA$110–CA$170), and U-Pass BC transit (CA$47/month).',
      },
      {
        question: 'How much is student health insurance in Vancouver, BC?',
        answer:
          'International students staying longer than six months typically pay CA$75/month for British Columbia’s Medical Services Plan (BC MSP), plus mandatory extended health and dental coverage during university enrolment. Check your institution’s fee statement for exact coverage dates.',
      },
      {
        question: 'How much proof of funds does Canada require for Vancouver students?',
        answer:
          'Outside Quebec, IRCC study permit proof of funds requires CA$20,635 per year for living expenses on top of first-year tuition and travel costs. Always double-check the latest IRCC guideline before submitting your study permit application.',
      },
    ],
  },
  '/costs/city-in-mumbai': {
    path: '/costs/city-in-mumbai',
    title: 'Mumbai Student Living Cost 2026: ₹14,300–₹44,500/mo Guide',
    description:
      'Mumbai student cost of living 2026: INR 14,300–44,500/mo total, hostel ₹6,000 vs flat ₹28,000, food ₹6k–11k, Metro/rail ₹800–2,000 & visa PoF.',
    h1: 'Mumbai Student Cost of Living 2026: Hostel, Food & Transit',
    quickAnswerLabel: 'Quick Answer — Mumbai Living Costs 2026',
    quickAnswer:
      'Students in Mumbai spend an estimated INR 14,300–44,500 per month (Ref 2026-12, IIT Bombay IR & Study in India guidance). Rent ranges from INR 6,000 (hostel) to INR 28,000 (shared PG/flat), with food at INR 6,000–11,000, Metro/Suburban Rail transit at INR 800–2,000, utilities at INR 1,500–3,500, and annual insurance around INR 3,000–8,000.',
    faqs: [
      {
        question: 'How much does a student spend per month in Mumbai in 2026?',
        answer:
          'Verified monthly estimates span INR 14,300–44,500/month depending heavily on housing choice (Ref 2026-12). Campus hostels start around INR 6,000/month while shared PGs or flats can reach INR 28,000/month, alongside food (INR 6,000–11,000), utilities (INR 1,500–3,500), and transit (INR 800–2,000).',
      },
      {
        question: 'What are typical transit and health insurance costs in Mumbai?',
        answer:
          'Students using Mumbai Metro and Suburban Rail typically budget INR 800–2,000 per month. Basic student health insurance runs roughly INR 3,000–8,000 per year depending on policy tier and host university requirements.',
      },
      {
        question: 'What proof of funds applies for international students in Mumbai?',
        answer:
          'India evaluates student visa proof of funds case-by-case rather than enforcing one universal monthly cap: applicants must show tuition coverage plus sufficient living funds. Reference your host institution’s Study in India or International Relations guidance letter.',
      },
    ],
  },
  '/costs/city-se-stockholm': {
    path: '/costs/city-se-stockholm',
    title: 'Stockholm Student Living Cost 2026: SEK 8,950–12,750/mo',
    description:
      'Stockholm student living cost 2026: SEK 8,950–12,750/mo total, rent SEK 5,200–7,800, food SEK 2,600–3,800, SL transit SEK 650 & SEK 10,584 PoF.',
    h1: 'Stockholm Student Cost of Living 2026: Monthly Budget Guide',
    quickAnswerLabel: 'Quick Answer — Stockholm Living Costs 2026',
    quickAnswer:
      'Students in Stockholm spend an estimated SEK 8,950–12,750 per month (Ref 2026-11, Study in Sweden & KTH Budget Guide). Typical items include rent SEK 5,200–7,800, food SEK 2,600–3,800, SL Student transit SEK 650, and utilities included or ~SEK 500. Non-EU permit proof of funds is SEK 10,584/month (SEK 105,840 for 10 months) plus first tuition instalment.',
    faqs: [
      {
        question: 'How much does student life cost per month in Stockholm in 2026?',
        answer:
          'Monthly student budgets in Stockholm fall around SEK 8,950–12,750 (Ref 2026-11). That covers rent (SEK 5,200–7,800), food (SEK 2,600–3,800), SL Student public transit (SEK 650), and utilities (often included or around SEK 500/month).',
      },
      {
        question: 'How much proof of funds is required for a Swedish student permit?',
        answer:
          'The Swedish Migration Agency (Migrationsverket) requires SEK 10,584 per month in maintenance funds—totalling SEK 105,840 for a 10-month academic year—plus proof that the first tuition instalment has been paid (for fee-paying non-EU/EEA students).',
      },
      {
        question: 'How does health insurance work for students in Stockholm?',
        answer:
          'Students admitted to programmes lasting 1 year or longer normally register for a Swedish Personnummer to access public healthcare. Those studying for less than 1 year rely on Kammarkollegiet state coverage (where applicable) or private student health insurance.',
      },
    ],
  },

  /* =========================================================================
   * BATCH 7 (24 — Dec 29, 2026 GSC Top Queries & Top Pages Priorities)
   * ========================================================================= */
  '/universities/al-akhawayn-university': {
    path: '/universities/al-akhawayn-university',
    title: 'Al Akhawayn University (AUI) 2026: Tuition, Ifrane & Apply',
    description:
      'Al Akhawayn University in Ifrane (AUI) 2026 guide: $9,200–$22,700/yr total cost, NECHE & ENSSUP accreditation, Fall/Spring intakes & admissions links.',
    h1: 'Al Akhawayn University in Ifrane (AUI) (2026): Tuition & Admissions',
    quickAnswerLabel: 'Quick Answer · AUI Ifrane 2026',
    quickAnswer:
      'Al Akhawayn University in Ifrane (AUI), Morocco, carries dual accreditation from ENSSUP Morocco and NECHE (United States). Estimated 1-year total cost covering tuition and living is US$9,200–$22,700. International applications typically run January–June 2026 for the Fall intake and September–November 2026 for the Spring intake via AUI’s official portal.',
    faqs: [
      {
        question: 'Is Al Akhawayn University accredited internationally?',
        answer:
          'Yes. AUI holds institutional accreditation from both Morocco’s Ministry of Higher Education (ENSSUP) and the New England Commission of Higher Education (NECHE) in the United States.',
      },
      {
        question: 'What is the estimated annual cost to attend AUI in Ifrane?',
        answer:
          'Our verified annual reference places combined tuition and living expenses at US$9,200–$22,700 per year depending on degree programme and housing choice. Confirm exact per-credit fees on AUI’s official fee schedule.',
      },
      {
        question: 'When are the Fall and Spring intake windows at AUI?',
        answer:
          'Fall 2026 international applications run January–June 2026, and Spring intake windows run September–November 2026. Check AUI’s admissions office for exact document cutoffs.',
      },
    ],
  },

  '/universities/mbzuai-mohamed-bin-zayed-university-of-artificial-intelligence': {
    path: '/universities/mbzuai-mohamed-bin-zayed-university-of-artificial-intelligence',
    title: 'MBZUAI Abu Dhabi 2026: AI Degrees, Fees & Admissions Guide',
    description:
      'Mohamed bin Zayed University of AI (MBZUAI) 2026: CAA-accredited Masdar City campus, $23,600–$47,000/yr estimate, AI/ML degrees & intake windows.',
    h1: 'MBZUAI Abu Dhabi (2026): AI Programmes, Fees & Admissions',
    quickAnswerLabel: 'Quick Answer · MBZUAI 2026',
    quickAnswer:
      'Mohamed bin Zayed University of Artificial Intelligence (MBZUAI) is located in Masdar City, Abu Dhabi, United Arab Emirates, and accredited by the CAA under the UAE Ministry of Education. Estimated 1-year total cost reference is US$23,600–$47,000. Priority Fall 2026–2027 international applications typically run November–March; verify scholarship and stipend terms directly with MBZUAI.',
    faqs: [
      {
        question: 'Where is MBZUAI located and is it UAE-accredited?',
        answer:
          'MBZUAI is situated in Masdar City, Abu Dhabi (not Dubai) and is officially accredited by the Commission for Academic Accreditation (CAA) under the UAE Ministry of Education.',
      },
      {
        question: 'What is the annual cost reference for MBZUAI?',
        answer:
          'The institutional cost reference lists US$23,600–$47,000 per year combining benchmark tuition and Abu Dhabi living expenses; check MBZUAI’s official admissions page for current fellowship waivers and stipends.',
      },
      {
        question: 'When should international students apply to MBZUAI?',
        answer:
          'Priority international applications for the Fall 2026–2027 cycle run November–March, while Spring windows typically fall August–October. Always verify exact programme deadlines on MBZUAI’s portal.',
      },
    ],
  },

  '/universities/kenyatta-university': {
    path: '/universities/kenyatta-university',
    title: 'Kenyatta University (KU) 2026: Fees, MPH & CUE Kenya Info',
    description:
      'Kenyatta University Nairobi 2026: CUE Kenya accreditation, $5,700–$14,900/yr estimated total cost, Master of Public Health & application dates.',
    h1: 'Kenyatta University (KU) Nairobi (2026): Tuition & Admissions',
    quickAnswerLabel: 'Quick Answer · Kenyatta University 2026',
    quickAnswer:
      'Kenyatta University (KU) in Nairobi, Kenya, is officially accredited by the Commission for University Education (CUE Kenya). Estimated 1-year total cost covering tuition and living is US$5,700–$14,900. Popular international programmes include the Master of Public Health (MPH), with priority international Fall applications running November–March and Spring windows August–October.',
    faqs: [
      {
        question: 'What is the estimated total cost at Kenyatta University?',
        answer:
          'Estimated 1-year total tuition plus Nairobi living expenses range from US$5,700 to US$14,900. Verify exact fee-per-semester schedules for self-sponsored international students directly on KU’s official website.',
      },
      {
        question: 'Is Kenyatta University recognized by Kenya’s regulator?',
        answer:
          'Yes. KU is officially chartered and accredited by the Commission for University Education (CUE Kenya), the national statutory higher education regulator.',
      },
      {
        question: 'When do international applications open at Kenyatta University?',
        answer:
          'The priority Fall 2026–2027 international window typically runs November–March, with Spring intakes opening August–October. Confirm faculty-specific cutoffs for MPH and postgraduate degrees directly with KU.',
      },
    ],
  },

  '/universities/babes-bolyai-university-cluj': {
    path: '/universities/babes-bolyai-university-cluj',
    title: 'Babeș-Bolyai University (UBB) 2026: Cluj Fees & Programs',
    description:
      'Babeș-Bolyai University Cluj-Napoca 2026: ARACIS accreditation, $9,008–$23,724/yr estimate, English programmes & international admission windows.',
    h1: 'Babeș-Bolyai University (UBB Cluj-Napoca) (2026): Tuition & Guide',
    quickAnswerLabel: 'Quick Answer · UBB Cluj 2026',
    quickAnswer:
      'Babeș-Bolyai University (UBB) in Cluj-Napoca, Romania, is officially accredited by ARACIS, Romania’s national quality assurance agency. Estimated 1-year total cost covering tuition and living is US$9,008–$23,724. Priority non-EU Fall 2026–2027 international applications typically run November–March, with exact EU and non-EU fee schedules published on UBB’s official portal.',
    faqs: [
      {
        question: 'Is Babeș-Bolyai University accredited in Romania and the EU?',
        answer:
          'Yes. UBB Cluj-Napoca is accredited by ARACIS (Romanian Agency for Quality Assurance in Higher Education), operating within the European Higher Education Area (ECTS framework).',
      },
      {
        question: 'How much does a year at UBB Cluj-Napoca cost?',
        answer:
          'Estimated 1-year combined tuition and living cost is US$9,008–$23,724 depending on nationality fee band and study track. Check UBB’s official admissions page for current euro fee schedules.',
      },
      {
        question: 'When should non-EU applicants apply to UBB?',
        answer:
          'Non-EU/visa-requiring applicants should prepare during the November–March priority window for Fall 2026–2027, leaving time for letter-of-acceptance processing by Romania’s Ministry of Education.',
      },
    ],
  },

  '/universities/pontificia-universidad-catolica-madre-y-maestra': {
    path: '/universities/pontificia-universidad-catolica-madre-y-maestra',
    title: 'PUCMM Dominican Republic 2026: Fees, Santiago & Admissions',
    description:
      'PUCMM (Pucamaima) 2026 guide: Santiago de los Caballeros campus, MESCYT accreditation, $9,500–$23,100/yr estimate & international intake dates.',
    h1: 'Pontificia Universidad Católica Madre y Maestra (PUCMM) (2026)',
    quickAnswerLabel: 'Quick Answer · PUCMM 2026',
    quickAnswer:
      'Pontificia Universidad Católica Madre y Maestra (PUCMM), widely known as Pucamaima, is headquartered in Santiago de los Caballeros, Dominican Republic, and accredited by MESCYT. Estimated 1-year total cost covering tuition and living is US$9,500–$23,100. Priority Fall 2026–2027 international applications run November–March, with Spring intakes typically August–October.',
    faqs: [
      {
        question: 'Where is PUCMM (Pucamaima) located?',
        answer:
          'PUCMM’s main campus is in Santiago de los Caballeros, Dominican Republic, accredited nationally by the Ministry of Higher Education, Science and Technology (MESCYT).',
      },
      {
        question: 'What is the annual estimated cost to study at PUCMM?',
        answer:
          'Combined annual tuition and living costs are estimated at US$9,500–$23,100 per year. Always confirm exact per-credit tuition in Dominican pesos or USD via PUCMM’s official finance office.',
      },
      {
        question: 'When are PUCMM’s international admission windows?',
        answer:
          'Priority Fall 2026–2027 international applications typically run November–March, while Spring windows open August–October. Check PUCMM’s admissions portal for exact semester deadlines.',
      },
    ],
  },

  '/universities/gulf-university-for-science-and-technology': {
    path: '/universities/gulf-university-for-science-and-technology',
    title: 'GUST Kuwait 2026–2027: Academic Calendar, Fees & AACSB Info',
    description:
      'Gulf University for Science and Technology (GUST) Kuwait 2026–2027: PUC & AACSB/ABET accreditation, $11,300–$25,800/yr estimate & intake calendar.',
    h1: 'Gulf University for Science and Technology (GUST) (2026–2027)',
    quickAnswerLabel: 'Quick Answer · GUST Kuwait 2026–2027',
    quickAnswer:
      'Gulf University for Science and Technology (GUST) in Mishref/Hawalli, Kuwait, holds accreditation from Kuwait’s Private Universities Council (PUC) plus AACSB and ABET. Estimated 1-year total cost is US$11,300–$25,800. Priority Fall 2026–2027 applications run November–March and Spring windows August–October; confirm official registration and exam dates via GUST’s academic portal.',
    faqs: [
      {
        question: 'Is GUST accredited in Kuwait and internationally?',
        answer:
          'Yes. GUST is licensed and accredited by Kuwait’s Private Universities Council (PUC) and carries international programme accreditation from AACSB (business) and ABET (computing/engineering).',
      },
      {
        question: 'Where do students check the 2026–2027 GUST academic calendar?',
        answer:
          'Official add/drop, semester start, and final-exam dates are published on GUST’s student portal and academic calendar page; our verified guide links directly to the university’s official site.',
      },
      {
        question: 'What is the annual cost reference at GUST Kuwait?',
        answer:
          'Estimated 1-year combined tuition and living expenses range from US$11,300 to US$25,800. Check GUST’s official fee schedule for per-credit charges in Kuwaiti dinars (KWD).',
      },
    ],
  },

  '/universities/lmu-munich': {
    path: '/universities/lmu-munich',
    title: 'LMU Munich 2026: Tuition, Blocked Account & Public Health',
    description:
      'LMU Munich 2026–2027 guide: Bavarian ministry accreditation, $14,008–$24,320/yr estimate (Munich living + fees), M.Sc. Data Science & Public Health.',
    h1: 'Ludwig-Maximilians-Universität München (LMU) (2026): Fees & Guide',
    quickAnswerLabel: 'Quick Answer · LMU Munich 2026',
    quickAnswer:
      'Ludwig-Maximilians-Universität München (LMU) in Munich, Germany, is accredited by the Bavarian State Ministry of Science and the Arts and listed on Hochschulkompass. Estimated 1-year total cost covering Munich living and university charges is US$14,008–$24,320. International students also need Germany’s statutory €11,904/year blocked account (Sperrkonto) for a Type D visa.',
    faqs: [
      {
        question: 'How much do international students budget per year at LMU Munich?',
        answer:
          'Estimated 1-year total cost is US$14,008–$24,320, driven primarily by Munich housing and living expenses. Germany’s statutory blocked account (Sperrkonto) floor is €11,904/year (€992/month).',
      },
      {
        question: 'What popular English-taught Master’s degrees does LMU offer?',
        answer:
          'Featured verified programmes include LMU’s M.Sc. in Data Science and M.Sc. in Public Health. Check each faculty’s official website for exact language and ECTS prerequisites.',
      },
      {
        question: 'When should non-EU applicants apply to LMU Munich?',
        answer:
          'Priority Fall/Winter 2026–2027 international applications typically run November–March (with programme-specific deadlines extending later), while APS verification is required early for India, China, and Vietnam.',
      },
    ],
  },

  '/universities/papua-new-guinea-university-of-technology': {
    path: '/universities/papua-new-guinea-university-of-technology',
    title: 'PNGUoT (Unitech) Lae 2026–2027: Fee Structure & Engineering',
    description:
      'Papua New Guinea University of Technology (Unitech) Lae 2026–2027: DHERST accreditation, $8,840–$22,200/yr estimate, Civil & Mining Engineering.',
    h1: 'PNG University of Technology (PNGUoT / Unitech) (2026–2027)',
    quickAnswerLabel: 'Quick Answer · PNGUoT Unitech 2026',
    quickAnswer:
      'Papua New Guinea University of Technology (PNGUoT / Unitech) in Lae is accredited by DHERST PNG. Estimated 1-year total cost covering tuition and living is US$8,840–$22,200. Key degrees include Civil and Mining Engineering, with priority international Fall 2026–2027 applications running November–March; verify the official 2027 fee booklet directly with Unitech.',
    faqs: [
      {
        question: 'Who accredits PNG University of Technology (Unitech)?',
        answer:
          'PNGUoT is officially recognized and accredited by Papua New Guinea’s Department of Higher Education, Research, Science and Technology (DHERST PNG).',
      },
      {
        question: 'What is the annual cost estimate for Unitech Lae?',
        answer:
          'Combined annual tuition and living costs are estimated at US$8,840–$22,200. Always confirm the exact 2026–2027 fee structure in PGK directly from PNGUoT’s registrar office.',
      },
      {
        question: 'Which flagship engineering degrees are listed for PNGUoT?',
        answer:
          'Our verified directory features B.Eng. tracks in Mining and Civil Engineering at Lae. Check DHERST and Unitech admissions portals for entry prerequisites and exact deadlines.',
      },
    ],
  },

  '/universities/addis-ababa-science-and-technology-university': {
    path: '/universities/addis-ababa-science-and-technology-university',
    title: 'AASTU Ethiopia 2026: Tuition, ETA Accreditation & Apply',
    description:
      'Addis Ababa Science and Technology University (AASTU) 2026: ETA Ethiopia accreditation, $11,300–$25,800/yr estimated cost & application windows.',
    h1: 'Addis Ababa Science and Technology University (AASTU) (2026)',
    quickAnswerLabel: 'Quick Answer · AASTU 2026',
    quickAnswer:
      'Addis Ababa Science and Technology University (AASTU) in Addis Ababa, Ethiopia, is officially accredited by the Education and Training Authority (ETA Ethiopia). Estimated 1-year total cost covering tuition and living is US$11,300–$25,800. Priority Fall 2026–2027 international applications typically run November–March, with Spring windows August–October via official channels.',
    faqs: [
      {
        question: 'Is AASTU officially accredited in Ethiopia?',
        answer:
          'Yes. AASTU is a public science and technology institution accredited by Ethiopia’s Education and Training Authority (ETA Ethiopia).',
      },
      {
        question: 'What is the annual cost benchmark for studying at AASTU?',
        answer:
          'Our verified estimate places total 1-year tuition and Addis Ababa living costs at US$11,300–$25,800. Confirm official tuition rates for international entrants directly with AASTU.',
      },
      {
        question: 'When should international applicants contact AASTU?',
        answer:
          'Plan applications during the priority November–March window for Fall 2026–2027 intakes, or August–October for Spring cycles, verifying exact registrar dates on AASTU’s official website.',
      },
    ],
  },

  '/universities/mohammed-v-university-in-rabat': {
    path: '/universities/mohammed-v-university-in-rabat',
    title: 'Mohammed V University Rabat (UM5) 2026: Fees & Admissions',
    description:
      'Mohammed V University in Rabat (UM5) Morocco 2026: ENSSUP accreditation, $9,200–$22,700/yr estimate, AMCI scholarship links & intake windows.',
    h1: 'Mohammed V University in Rabat (UM5) (2026): Tuition & Guide',
    quickAnswerLabel: 'Quick Answer · UM5 Rabat 2026',
    quickAnswer:
      'Mohammed V University in Rabat (UM5), Morocco, is accredited by Morocco’s Ministry of Higher Education (ENSSUP). Estimated 1-year total cost covering tuition and Rabat living expenses is US$9,200–$22,700. Priority Fall 2026–2027 international applications typically run November–March; eligible foreign applicants can also review Morocco’s official AMCI bilateral scholarship scheme.',
    faqs: [
      {
        question: 'Is Mohammed V University in Rabat accredited?',
        answer:
          'Yes. UM5 is a major public university officially accredited by Morocco’s Ministry of Higher Education, Scientific Research and Innovation (ENSSUP Morocco).',
      },
      {
        question: 'What is the annual budget estimate at UM5 Rabat?',
        answer:
          'Combined annual tuition and living costs in Rabat are estimated at US$9,200–$22,700. Check UM5’s official faculty pages for exact administrative and programme fees.',
      },
      {
        question: 'Are government scholarships available for studying in Rabat?',
        answer:
          'International applicants from partner countries can apply through the Moroccan Agency for International Cooperation (AMCI) bilateral scholarship scheme linked directly in our scholarships directory.',
      },
    ],
  },

  '/universities/national-university-of-science-and-technology-bulawayo': {
    path: '/universities/national-university-of-science-and-technology-bulawayo',
    title: 'NUST Zimbabwe (Bulawayo) 2026–2027: Fees & ZIMCHE Guide',
    description:
      'NUST Bulawayo Zimbabwe 2026–2027 guide: ZIMCHE accreditation, $7,340–$20,160/yr estimate, Biotechnology MSc & international admissions dates.',
    h1: 'NUST Zimbabwe (Bulawayo) (2026–2027): Tuition & Admissions',
    quickAnswerLabel: 'Quick Answer · NUST Bulawayo 2026',
    quickAnswer:
      'National University of Science and Technology (NUST) in Bulawayo, Zimbabwe, is officially accredited by ZIMCHE. Estimated 1-year total cost covering tuition and living is US$7,340–$20,160. Priority Fall 2026–2027 international applications run November–March; always verify the official 2027 fees booklet directly with NUST’s bursar office before budgeting semester payments.',
    faqs: [
      {
        question: 'Who accredits NUST in Bulawayo, Zimbabwe?',
        answer:
          'NUST Zimbabwe is officially accredited by the Zimbabwe Council for Higher Education (ZIMCHE), the statutory national higher education quality assurance body.',
      },
      {
        question: 'What is the estimated annual cost for NUST Bulawayo?',
        answer:
          'Our verified annual reference is US$7,340–$20,160 combining benchmark tuition and living expenses. Download the latest official fees booklet directly from NUST’s portal for exact per-semester billing.',
      },
      {
        question: 'Which postgraduate programmes are listed at NUST?',
        answer:
          'Featured verified programmes include the M.Sc. in Applied Microbiology and Biotechnology at Bulawayo. Confirm exact admission prerequisites and closing dates with NUST’s postgraduate office.',
      },
    ],
  },

  '/universities/hkust': {
    path: '/universities/hkust',
    title: 'HKUST Hong Kong 2026: Tuition Fees, UGC Status & Admissions',
    description:
      'HKUST Clear Water Bay 2026–2027: UGC & EDB Hong Kong accreditation, $23,600–$47,000/yr estimate, HKPFS PhD eligibility & application deadlines.',
    h1: 'HKUST Hong Kong (2026): Tuition Fees, Courses & Admissions',
    quickAnswerLabel: 'Quick Answer · HKUST 2026',
    quickAnswer:
      'The Hong Kong University of Science and Technology (HKUST) in Clear Water Bay is publicly funded and accredited by UGC Hong Kong and the Education Bureau (EDB). Estimated 1-year total cost covering tuition and living is US$23,600–$47,000. Priority Fall 2026–2027 international applications run November–March; PhD candidates may also target HKPFS.',
    faqs: [
      {
        question: 'What is the estimated annual cost at HKUST for 2026–2027?',
        answer:
          'Total estimated 1-year cost combining tuition and Hong Kong living expenses is US$23,600–$47,000. Confirm exact non-local undergraduate or postgraduate tuition on HKUST’s official fee schedule.',
      },
      {
        question: 'Is HKUST officially recognized in Hong Kong?',
        answer:
          'Yes. HKUST is a public research university funded and overseen by Hong Kong’s University Grants Committee (UGC) and Education Bureau (EDB).',
      },
      {
        question: 'When should international and PhD applicants apply to HKUST?',
        answer:
          'Priority Fall 2026–2027 international applications run November–March. Doctoral applicants seeking the Hong Kong PhD Fellowship Scheme (HKPFS) must complete initial registration by December 1.',
      },
    ],
  },

  '/universities/university-of-sao-paulo': {
    path: '/universities/university-of-sao-paulo',
    title: 'University of São Paulo (USP) 2026: Fees, PEC-G & Apply',
    description:
      'University of São Paulo (USP) Brazil 2026: CAPES/MEC accreditation, $7,000–$14,600/yr estimate, public university tuition rules & intake dates.',
    h1: 'University of São Paulo (USP) (2026): Tuition & Admissions',
    quickAnswerLabel: 'Quick Answer · USP Brazil 2026',
    quickAnswer:
      'The University of São Paulo (USP) in Brazil is accredited by the São Paulo State Council of Education and CAPES/MEC. As a public state university, USP charges tuition-free enrollment on regular degree tracks, bringing estimated 1-year living costs to US$7,000–$14,600. Semester 1 applications typically close September–November; Semester 2 closes March–May.',
    faqs: [
      {
        question: 'Do international students pay tuition at USP in Brazil?',
        answer:
          'Regular degree tracks at Brazilian federal and state public universities like USP are tuition-free; students mainly budget US$7,000–$14,600/year for São Paulo living costs and documentation.',
      },
      {
        question: 'When are USP’s international application deadlines?',
        answer:
          'Semester 1 applications typically close September–November of the prior year, while Semester 2 windows close March–May. Verify exact faculty calendars directly on USP’s official website.',
      },
      {
        question: 'Can foreign students apply with a Brazilian scholarship?',
        answer:
          'Yes. Eligible citizens of developing partner countries can pursue undergraduate or graduate admission through Brazil’s PEC-G and PEC-PG exchange scholarship programmes.',
      },
    ],
  },

  '/universities/universitas-indonesia': {
    path: '/universities/universitas-indonesia',
    title: 'Universitas Indonesia (UI) 2026: IUP Tuition & Admission',
    description:
      'Universitas Indonesia (UI) Depok/Jakarta 2026: BAN-PT & Kemdiktisaintek accreditation, $5,700–$14,900/yr estimate, English IUP CS & KNB aid.',
    h1: 'Universitas Indonesia (UI) (2026): Tuition, IUP & Admissions',
    quickAnswerLabel: 'Quick Answer · Universitas Indonesia 2026',
    quickAnswer:
      'Universitas Indonesia (UI) in Depok and Jakarta is officially accredited by Kemdiktisaintek and BAN-PT. Estimated 1-year total cost covering tuition and living is US$5,700–$14,900. English-taught tracks include the International Undergraduate Program (IUP) in Computer Science, with priority Fall 2026–2027 international windows typically running November–March.',
    faqs: [
      {
        question: 'Does Universitas Indonesia offer English-taught degrees?',
        answer:
          'Yes. UI operates International Undergraduate Programs (IUP), including the verified B.Sc. in Computer Science (IUP), taught in English for domestic and international applicants.',
      },
      {
        question: 'What is the annual cost estimate at Universitas Indonesia?',
        answer:
          'Combined annual tuition and Jakarta/Depok living expenses are estimated at US$5,700–$14,900. Confirm exact UKT/IUP tuition tables directly on UI’s official admissions portal.',
      },
      {
        question: 'Is Universitas Indonesia accredited by Indonesia’s regulator?',
        answer:
          'Yes. UI is accredited by BAN-PT (National Accreditation Agency for Higher Education) under Indonesia’s Ministry of Higher Education, Science, and Technology (Kemdiktisaintek).',
      },
    ],
  },

  '/universities/universidad-de-los-andes-colombia': {
    path: '/universities/universidad-de-los-andes-colombia',
    title: 'Universidad de los Andes (Uniandes) 2026: Fees & MBA Guide',
    description:
      'Universidad de los Andes Bogotá 2026: MEN & CNA high-quality accreditation, $11,300–$25,800/yr estimate, Full-Time MBA & admissions windows.',
    h1: 'Universidad de los Andes (Uniandes) (2026): Fees & MBA Guide',
    quickAnswerLabel: 'Quick Answer · Uniandes Colombia 2026',
    quickAnswer:
      'Universidad de los Andes (Uniandes) in Bogotá, Colombia, is a private non-profit university holding CNA High-Quality Accreditation under Colombia’s Ministry of National Education (MEN). Estimated 1-year total cost is US$11,300–$25,800. Featured degrees include the Full-Time MBA; priority Fall 2026–2027 international applications typically run November–March.',
    faqs: [
      {
        question: 'Is Universidad de los Andes accredited in Colombia?',
        answer:
          'Yes. Uniandes holds CNA High-Quality Institutional Accreditation regulated by Colombia’s Ministry of National Education (MEN).',
      },
      {
        question: 'What is the estimated annual cost for Uniandes Bogotá?',
        answer:
          'Our verified annual reference estimates US$11,300–$25,800 per year combining benchmark tuition and Bogotá living expenses. Check Uniandes’ official fee portal for semester COP charges.',
      },
      {
        question: 'Does Uniandes offer an MBA for international students?',
        answer:
          'Yes. Our verified course directory lists the Uniandes Full-Time MBA in Bogotá. International entrants should also review Colombia’s Visa V Estudiante requirements early.',
      },
    ],
  },

  '/countries/brazil': {
    path: '/countries/brazil',
    title: 'Study in Brazil 2026: VITEM IV Visa, Free Tuition & Work',
    description:
      'Study in Brazil 2026 guide: tuition-free public universities (USP), VITEM IV visa, BRL 204.77 CRNM fee, PEC-G/PEC-PG scholarships & work rights.',
    h1: 'Study in Brazil (2026): Tuition, VITEM IV Visa & Work Guide',
    quickAnswerLabel: 'Quick Answer · Study in Brazil 2026',
    quickAnswer:
      'Brazil’s federal and state public universities (such as USP) charge no tuition on regular degree tracks. International students apply for Temporary Visa IV — Study (VITEM IV) plus Polícia Federal CRNM registration (BRL 204.77 card issuance fee plus consular reciprocity fee), consular proof of subsistence, and paid internship (Estágio) pathways.',
    faqs: [
      {
        question: 'What student visa is required to study in Brazil in 2026?',
        answer:
          'Degree-seeking international students require Temporary Visa IV — Study (VITEM IV) from a Brazilian consulate, followed by CRNM registration with the Polícia Federal (BRL 204.77 card fee plus reciprocity fee).',
      },
      {
        question: 'Are public universities in Brazil tuition-free for foreigners?',
        answer:
          'Yes. Brazilian federal and state public universities charge €0/R$0 tuition on regular degree programmes, though students must show consular proof of subsistence to cover local living costs.',
      },
      {
        question: 'What scholarships help international students study in Brazil?',
        answer:
          'Flagship options include Brazil’s PEC-G (undergraduate) and PEC-PG (Master’s/PhD) exchange scholarships administered by MRE, MEC, CAPES, and CNPq for citizens of 70+ partner countries.',
      },
    ],
  },

  '/scholarships/brazil-pec-g-and-pec-pg-scholarships': {
    path: '/scholarships/brazil-pec-g-and-pec-pg-scholarships',
    title: 'Brazil PEC-G & PEC-PG Scholarship 2026–2027: Apply & Stipend',
    description:
      'Brazil PEC-G & PEC-PG 2026–2027: 100% tuition-free public university study, CAPES/CNPq stipend for PEC-PG, 70+ partner countries & Aug–Oct call.',
    h1: 'Brazil PEC-G & PEC-PG Scholarships (2026–2027): Eligibility & Guide',
    quickAnswerLabel: 'Quick Answer · PEC-G & PEC-PG 2026–2027',
    quickAnswer:
      'Brazil’s PEC-G (undergraduate) and PEC-PG (Master’s/PhD) scholarships grant 100% tuition-free enrollment at federal and state public universities, administered by MRE, MEC, CAPES, and CNPq. PEC-PG fellows also receive monthly CAPES/CNPq living stipends. Applications typically open August–October via Brazilian embassies for citizens of 70+ developing partner countries.',
    faqs: [
      {
        question: 'What is the difference between PEC-G and PEC-PG in Brazil?',
        answer:
          'PEC-G covers undergraduate (Bachelor’s) tuition-free placement at Brazilian public universities, while PEC-PG supports Master’s and Doctoral researchers with tuition waivers plus a monthly CAPES/CNPq living stipend.',
      },
      {
        question: 'Who is eligible to apply for PEC-G and PEC-PG scholarships?',
        answer:
          'Citizens of 70+ developing partner countries across Latin America, the Caribbean, Africa, and Asia who hold required academic credentials and meet Portuguese proficiency/embassy call rules.',
      },
      {
        question: 'When is the typical PEC-G / PEC-PG application deadline?',
        answer:
          'Calls typically run August–October each year through Brazilian embassies and CAPES. Verify exact 2026–2027 submission dates on the official MRE/CAPES announcement.',
      },
    ],
  },

  '/guides/masters-in-data-science-and-ai-in-europe-tuition-free-public-universities': {
    path: '/guides/masters-in-data-science-and-ai-in-europe-tuition-free-public-universities',
    title: 'Data Science & AI Master’s in Europe 2026: €0–€3.9k Guide',
    description:
      '2026–2027 directory of English-taught Data Science, ML & AI Master’s at European public universities charging €0–€3,900/yr, plus ECTS math rules.',
    h1: 'Master’s in Data Science & AI in Europe (2026): €0–€3,900/yr Guide',
    quickAnswerLabel: 'Quick Answer · Europe Data Science & AI 2026',
    quickAnswer:
      'This verified 2026–2027 guide compares 100% English-taught Master’s degrees in Data Science, Machine Learning, and Artificial Intelligence at European public universities charging €0 to €3,900 per year. Review ECTS mathematics and computer science prerequisite rules alongside official tuition links and national visa proof-of-funds floors before applying.',
    faqs: [
      {
        question: 'Can international students study an AI Master’s in Europe for €0–€3,900/yr?',
        answer:
          'Yes. Selected public universities across Europe publish annual tuition or semester fees between €0 and €3,900/year—students still budget separate living costs and statutory visa proof of funds.',
      },
      {
        question: 'Are ECTS math prerequisites strictly enforced for AI Master’s?',
        answer:
          'Yes. European public universities typically require documented ECTS credits in linear algebra, calculus, probability/statistics, and programming before granting admission.',
      },
      {
        question: 'Where can I check verified living costs alongside low tuition?',
        answer:
          'Pair this guide with our Proof of Funds hub (/visa/proof-of-funds) and individual country pages like Germany (€11,904/year blocked account) to estimate full 1-year visa budgets.',
      },
    ],
  },

  '/guides/europe-study-destinations-without-ielts-moi-rules': {
    path: '/guides/europe-study-destinations-without-ielts-moi-rules',
    title: 'Study in Europe Without IELTS 2026: Official MOI Waivers',
    description:
      'Evidence-based 2026 guide to European study destinations accepting Medium-of-Instruction (MOI) waivers instead of IELTS, including Sweden & Norway.',
    h1: 'Europe Study Destinations Without IELTS: Official MOI Rules (2026)',
    quickAnswerLabel: 'Quick Answer · Europe Without IELTS 2026',
    quickAnswer:
      'An IELTS waiver (Medium-of-Instruction or MOI rule) lets eligible applicants prove English proficiency through prior English-taught degrees or schooling rather than an IELTS test. This 2026 official-source guide details verified European portal rules—including Sweden’s Universityadmissions.se and Norway’s HK-dir/Samordna opptak—where waivers depend strictly on nationality and degree origin.',
    faqs: [
      {
        question: 'What does an IELTS waiver or MOI rule actually mean?',
        answer:
          'Medium of Instruction (MOI) waivers exempt specific applicants from submitting IELTS/TOEFL scores when their prior degree was officially taught in English in an eligible country or university recognized by the national portal.',
      },
      {
        question: 'Do all European universities accept MOI letters without IELTS?',
        answer:
          'No. Acceptance varies strictly by country, national admissions portal, and individual degree programme—and embassies may still verify language readiness separately during student visa interviews.',
      },
      {
        question: 'What if my country does not qualify for an MOI waiver?',
        answer:
          'Check our IELTS vs. TOEFL vs. PTE vs. Duolingo benchmark guide (/guides/ielts-vs-toefl-vs-pte-vs-duolingo-official-score-benchmarks) to select an accepted standardized test.',
      },
    ],
  },

  '/courses/auckland-bsc-computer-science': {
    path: '/courses/auckland-bsc-computer-science',
    title: 'B.Sc. Computer Science at Univ. of Auckland 2026: Guide',
    description:
      'University of Auckland B.Sc. in Computer Science 2026: 3-year full-time English degree, Feb & Jul intakes, official tuition link & NZ visa guide.',
    h1: 'B.Sc. in Computer Science at University of Auckland (2026)',
    quickAnswerLabel: 'Quick Answer · Auckland B.Sc. CS 2026',
    quickAnswer:
      'The Bachelor of Science (B.Sc.) in Computer Science at The University of Auckland, New Zealand, is a 3-year full-time, English-taught undergraduate degree with February and July intakes. Because international fees vary annually by paper selection, verify exact NZD tuition directly on the university’s official fee schedule linked on this page.',
    faqs: [
      {
        question: 'How long is the B.Sc. in Computer Science at Auckland?',
        answer:
          'It is a 3-year full-time undergraduate degree delivered in English at The University of Auckland in New Zealand.',
      },
      {
        question: 'When are the annual intake dates for Auckland B.Sc. CS?',
        answer:
          'International applicants can start in either the February (Semester 1) or July (Semester 2) intake; apply early to leave processing time for a New Zealand student visa.',
      },
      {
        question: 'How do I check exact 2026 international tuition fees?',
        answer:
          'Tuition is marked “Check Official Fee Schedule” because exact fees depend on selected courses and academic year—follow the official University of Auckland portal link on this record.',
      },
    ],
  },

  '/courses/mahidol-bsc-computer-science-muic': {
    path: '/courses/mahidol-bsc-computer-science-muic',
    title: 'Mahidol MUIC B.Sc. Computer Science 2026: Fees & Intakes',
    description:
      'Mahidol University International College (MUIC) B.Sc. Computer Science 2026: 4-yr English degree, Sep & Jan intakes & official fee schedule link.',
    h1: 'B.Sc. in Computer Science (MUIC) at Mahidol University (2026)',
    quickAnswerLabel: 'Quick Answer · Mahidol MUIC B.Sc. CS 2026',
    quickAnswer:
      'The B.Sc. in Computer Science at Mahidol University International College (MUIC), Thailand, is a 4-year full-time, English-taught undergraduate degree with September and January intakes. Rather than using estimates, confirm exact per-trimester international tuition directly via MUIC’s official fee schedule linked on this page.',
    faqs: [
      {
        question: 'What language is MUIC’s B.Sc. in Computer Science taught in?',
        answer:
          'The programme is delivered 100% in English through Mahidol University International College (MUIC) in Thailand.',
      },
      {
        question: 'How long is the degree and when do intakes start?',
        answer:
          'It runs 4 years full-time with primary international entry intakes in September and January. Verify exact trimester application windows directly with MUIC admissions.',
      },
      {
        question: 'Where can I find exact 2026–2027 MUIC tuition fees?',
        answer:
          'This record links directly to the university’s published fee schedule (“Check Official Fee Schedule”) so international students review verified THB per-credit charges.',
      },
    ],
  },

  '/courses/uct-msc-data-science': {
    path: '/courses/uct-msc-data-science',
    title: 'M.Sc. Data Science at UCT South Africa 2026: Intake Guide',
    description:
      'University of Cape Town (UCT) M.Sc. in Data Science 2026: 1.5–2 yr full-time English degree, February intake & official tuition schedule link.',
    h1: 'M.Sc. in Data Science at University of Cape Town (UCT) (2026)',
    quickAnswerLabel: 'Quick Answer · UCT M.Sc. Data Science 2026',
    quickAnswer:
      'The M.Sc. in Data Science at the University of Cape Town (UCT), South Africa, is a 1.5–2 year full-time, English-taught postgraduate degree with a February annual intake. International tuition is published directly by UCT (“Check Official Fee Schedule”); apply early to arrange South African study visa documentation.',
    faqs: [
      {
        question: 'How long is the M.Sc. in Data Science at UCT?',
        answer:
          'UCT’s M.Sc. in Data Science runs 1.5 to 2 years full-time and is delivered entirely in English at Cape Town, South Africa.',
      },
      {
        question: 'When is the intake for UCT M.Sc. Data Science?',
        answer:
          'The degree admits students for the February intake each academic year. Check UCT’s postgraduate admissions portal for closing dates and prerequisite requirements.',
      },
      {
        question: 'How should I confirm 2026 international tuition fees?',
        answer:
          'Because fees depend on research vs. coursework credits and international levy tiers, follow the official UCT fee schedule link rather than relying on third-party estimates.',
      },
    ],
  },

  '/universities/university-of-baghdad': {
    path: '/universities/university-of-baghdad',
    title: 'University of Baghdad (UoB) 2026: Fees, MOHESR & Courses',
    description:
      'University of Baghdad Iraq 2026 guide: MOHESR accreditation, $7,160–$20,400/yr estimate, Est. 1957 public research campus & application windows.',
    h1: 'University of Baghdad (UoB) (2026): Tuition, Courses & Admissions',
    quickAnswerLabel: 'Quick Answer · University of Baghdad 2026',
    quickAnswer:
      'The University of Baghdad (UoB), established in 1957, is Iraq’s flagship public national research university, accredited by the Ministry of Higher Education and Scientific Research (MOHESR Iraq). Estimated 1-year total cost is US$7,160–$20,400. Priority Fall 2026–2027 international windows run November–March; verify faculty-specific admission rules directly via UoB’s official portal.',
    faqs: [
      {
        question: 'Is the University of Baghdad accredited by Iraq’s ministry?',
        answer:
          'Yes. Founded in 1957, UoB is a public national research institution officially regulated and accredited by Iraq’s Ministry of Higher Education and Scientific Research (MOHESR).',
      },
      {
        question: 'What is the annual estimated cost at the University of Baghdad?',
        answer:
          'Combined annual tuition and Baghdad living expenses are estimated at US$7,160–$20,400. Confirm exact international tuition waivers or Study in Iraq scholarship terms directly with MOHESR/UoB.',
      },
      {
        question: 'Are government scholarships available for international students in Iraq?',
        answer:
          'Yes. Eligible international applicants can review Iraq’s official Study in Iraq MOHESR government scholarship listing in our verified scholarships directory.',
      },
    ],
  },

  '/countries/colombia': {
    path: '/countries/colombia',
    title: 'Study in Colombia 2026: Student Visa V, Funds & Work Rules',
    description:
      'Study in Colombia 2026 guide: Visa V Estudiante (~$54 fee), 10× SMLMV bank proof, 0 hr/wk work cap, 3-yr graduate visa & MEN/SNIES accreditation.',
    h1: 'Study in Colombia (2026): Tuition, Student Visa & Work Guide',
    quickAnswerLabel: 'Quick Answer · Study in Colombia 2026',
    quickAnswer:
      'International students in Colombia apply for Visa de Visitante (V) Estudiante (~$54 USD study fee plus ~$18–$92 USD issuance tariff and Cédula de Extranjería fee), showing 6 months of bank statements meeting ≥10× SMLMV benchmark means. Visa V bars general employment, while graduates can explore up to a 3-year worker migrant visa.',
    faqs: [
      {
        question: 'How much does Colombia’s student visa cost in 2026?',
        answer:
          'Colombia’s Visa V Estudiante carries roughly a $54 USD study fee plus ~$18–$92 USD issuance tariff and the local Cédula de Extranjería registration fee at Migración Colombia.',
      },
      {
        question: 'Can international students work part-time in Colombia?',
        answer:
          'No. The Visa V Estudiante grants 0 hours/week of general paid employment. Graduates who secure qualifying local roles may transition toward the Visa de Migrante Trabajador (up to 3 years).',
      },
      {
        question: 'What proof of funds is needed for a Colombian student visa?',
        answer:
          'Applicants typically submit 6 months of bank statements demonstrating monthly financial means referencing ≥10× Colombia’s statutory SMLMV benchmark.',
      },
    ],
  },
};

export function getGscSeoOverride(path: string): GscPageSeoOverride | undefined {
  const cleanPath = path.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  return GSC_SEO_OVERRIDES[cleanPath];
}

export interface TrendingLinkItem {
  to: string;
  label: string;
  meta: string;
  batch: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  category:
    | 'Scholarships'
    | 'Universities'
    | 'Courses'
    | 'Visa, Costs & Recognition'
    | 'Hubs & Guides';
}

export const TRENDING_2026_ITEMS: TrendingLinkItem[] = [
  // Batch 7 (24 newly upgraded — Dec 29, 2026 GSC Top Queries & Top Pages priorities)
  { to: '/universities/al-akhawayn-university', label: 'Al Akhawayn University (AUI)', meta: '$9.2k–$22.7k/yr · NECHE', batch: 7, category: 'Universities' },
  { to: '/universities/mbzuai-mohamed-bin-zayed-university-of-artificial-intelligence', label: 'MBZUAI Abu Dhabi AI Univ.', meta: '$23.6k–$47k/yr · CAA', batch: 7, category: 'Universities' },
  { to: '/universities/kenyatta-university', label: 'Kenyatta University (KU)', meta: '$5.7k–$14.9k/yr · CUE', batch: 7, category: 'Universities' },
  { to: '/universities/babes-bolyai-university-cluj', label: 'Babeș-Bolyai University (UBB)', meta: '$9k–$23.7k/yr · ARACIS', batch: 7, category: 'Universities' },
  { to: '/universities/pontificia-universidad-catolica-madre-y-maestra', label: 'PUCMM Dominican Republic', meta: '$9.5k–$23.1k/yr · MESCYT', batch: 7, category: 'Universities' },
  { to: '/universities/gulf-university-for-science-and-technology', label: 'GUST Kuwait Calendar & Fees', meta: '$11.3k–$25.8k/yr · AACSB', batch: 7, category: 'Universities' },
  { to: '/universities/lmu-munich', label: 'LMU Munich Tuition & Visa', meta: '$14k–$24.3k/yr · Bavaria', batch: 7, category: 'Universities' },
  { to: '/universities/papua-new-guinea-university-of-technology', label: 'PNGUoT (Unitech) Lae Fees', meta: '$8.8k–$22.2k/yr · DHERST', batch: 7, category: 'Universities' },
  { to: '/universities/addis-ababa-science-and-technology-university', label: 'AASTU Addis Ababa Guide', meta: '$11.3k–$25.8k/yr · ETA', batch: 7, category: 'Universities' },
  { to: '/universities/mohammed-v-university-in-rabat', label: 'Mohammed V Univ. Rabat (UM5)', meta: '$9.2k–$22.7k/yr · ENSSUP', batch: 7, category: 'Universities' },
  { to: '/universities/national-university-of-science-and-technology-bulawayo', label: 'NUST Zimbabwe (Bulawayo)', meta: '$7.3k–$20.2k/yr · ZIMCHE', batch: 7, category: 'Universities' },
  { to: '/universities/hkust', label: 'HKUST Hong Kong Tuition', meta: '$23.6k–$47k/yr · UGC/EDB', batch: 7, category: 'Universities' },
  { to: '/universities/university-of-sao-paulo', label: 'University of São Paulo (USP)', meta: '$7k–$14.6k/yr · Public', batch: 7, category: 'Universities' },
  { to: '/universities/universitas-indonesia', label: 'Universitas Indonesia (UI)', meta: '$5.7k–$14.9k/yr · IUP', batch: 7, category: 'Universities' },
  { to: '/universities/universidad-de-los-andes-colombia', label: 'Uniandes Bogotá Fees & MBA', meta: '$11.3k–$25.8k/yr · CNA', batch: 7, category: 'Universities' },
  { to: '/universities/university-of-baghdad', label: 'University of Baghdad (UoB)', meta: '$7.2k–$20.4k/yr · MOHESR', batch: 7, category: 'Universities' },
  { to: '/scholarships/brazil-pec-g-and-pec-pg-scholarships', label: 'Brazil PEC-G & PEC-PG Aid', meta: '100% tuition + stipend', batch: 7, category: 'Scholarships' },
  { to: '/countries/brazil', label: 'Study in Brazil & VITEM IV', meta: 'Free public · BRL 204.77', batch: 7, category: 'Visa, Costs & Recognition' },
  { to: '/countries/colombia', label: 'Study in Colombia & Visa V', meta: '~$54 visa · 10× SMLMV', batch: 7, category: 'Visa, Costs & Recognition' },
  { to: '/guides/masters-in-data-science-and-ai-in-europe-tuition-free-public-universities', label: 'Europe Data Sci & AI €0–€3.9k', meta: '2026 English Master’s', batch: 7, category: 'Hubs & Guides' },
  { to: '/guides/europe-study-destinations-without-ielts-moi-rules', label: 'Europe Without IELTS (MOI)', meta: 'Sweden · Norway rules', batch: 7, category: 'Hubs & Guides' },
  { to: '/courses/auckland-bsc-computer-science', label: 'Auckland B.Sc. Computer Sci', meta: '3 yrs · Feb & Jul · NZ', batch: 7, category: 'Courses' },
  { to: '/courses/mahidol-bsc-computer-science-muic', label: 'Mahidol MUIC B.Sc. CS', meta: '4 yrs · Sep & Jan · TH', batch: 7, category: 'Courses' },
  { to: '/courses/uct-msc-data-science', label: 'UCT M.Sc. Data Science', meta: '1.5–2 yrs · Feb · ZA', batch: 7, category: 'Courses' },
  // Batch 6 (24 newly upgraded — Dec 27, 2026 GSC Performance Report priorities)
  { to: '/scholarships/daad-epos-postgraduate-scholarships', label: 'DAAD EPOS Scholarships Germany', meta: 'Tuition + stipend + travel', batch: 6, category: 'Scholarships' },
  { to: '/scholarships/erasmus-mundus-joint-masters-scholarships', label: 'Erasmus Mundus Joint Masters', meta: '€1,400/mo + full tuition', batch: 6, category: 'Scholarships' },
  { to: '/scholarships/hong-kong-phd-fellowship-scheme-hkpfs', label: 'Hong Kong PhD Fellowship (HKPFS)', meta: '3-yr stipend + travel + waiver', batch: 6, category: 'Scholarships' },
  { to: '/scholarships/chinese-government-scholarship-csc', label: 'Chinese Government (CSC) Aid', meta: 'RMB 2.5k–3.5k/mo + dorm', batch: 6, category: 'Scholarships' },
  { to: '/scholarships/australian-government-rtp-international', label: 'Australia RTP International', meta: 'Full PhD offset + stipend', batch: 6, category: 'Scholarships' },
  { to: '/scholarships/swiss-government-excellence-scholarships', label: 'Swiss Excellence (ESKAS / FCS)', meta: 'CHF 1,920–3,500/mo + waiver', batch: 6, category: 'Scholarships' },
  { to: '/universities/ucla-university-of-california-los-angeles', label: 'UCLA Fees & M.Eng. AI Guide', meta: '$48.7k–$91.9k/yr · WSCUC', batch: 6, category: 'Universities' },
  { to: '/universities/hse-university', label: 'HSE University Moscow Fees', meta: '$11.3k–$25.8k/yr · Data Sci', batch: 6, category: 'Universities' },
  { to: '/universities/national-university-of-singapore', label: 'NUS Singapore Fees, CS & MBA', meta: '$38.2k–$75k/yr · MOE', batch: 6, category: 'Universities' },
  { to: '/universities/university-of-zurich', label: 'University of Zurich (UZH)', meta: '₹19.9L–₹39.7L/yr · AAQ', batch: 6, category: 'Universities' },
  { to: '/universities/epfl-lausanne', label: 'EPFL Lausanne Data Sci & Robot', meta: '$23.6k–$47k/yr · 120 ECTS', batch: 6, category: 'Universities' },
  { to: '/universities/university-of-the-philippines-diliman', label: 'UP Diliman MS CS & MPH Fees', meta: '$5.7k–$14.9k/yr · CHED', batch: 6, category: 'Universities' },
  { to: '/courses/ie-international-mba', label: 'IE University International MBA', meta: '11 mos · English · Spain', batch: 6, category: 'Courses' },
  { to: '/courses/psl-dauphine-master-finance', label: 'PSL Dauphine Master in Finance', meta: '2 yrs · EN/FR · Paris', batch: 6, category: 'Courses' },
  { to: '/courses/ubc-master-of-data-science', label: 'UBC Master of Data Science (MDS)', meta: '10 mos · English · Canada', batch: 6, category: 'Courses' },
  { to: '/courses/tu-delft-msc-computer-science', label: 'TU Delft M.Sc. Computer Science', meta: '2 yrs · 120 ECTS · NL', batch: 6, category: 'Courses' },
  { to: '/courses/lse-master-of-public-policy-mpp', label: 'LSE Master of Public Policy (MPP)', meta: '9 mos · English · London', batch: 6, category: 'Courses' },
  { to: '/courses/smu-msc-applied-finance', label: 'SMU M.Sc. Applied Finance (MAF)', meta: '12–18 mos · Aug · SG', batch: 6, category: 'Courses' },
  { to: '/countries/united-kingdom', label: 'UK Student Visa & Graduate Route', meta: '£490 fee · £1,483/mo LDN', batch: 6, category: 'Visa, Costs & Recognition' },
  { to: '/countries/hungary', label: 'Hungary Student Visa & Work Rules', meta: '€110 D-visa · 30 hr/wk', batch: 6, category: 'Visa, Costs & Recognition' },
  { to: '/countries/ireland', label: 'Ireland Student Visa & Stamp 1G', meta: '€60–€100 · €10k/yr PoF', batch: 6, category: 'Visa, Costs & Recognition' },
  { to: '/costs/city-ca-vancouver', label: 'Vancouver Student Living Cost', meta: 'CA$1,810–2,970/mo', batch: 6, category: 'Visa, Costs & Recognition' },
  { to: '/costs/city-in-mumbai', label: 'Mumbai Student Living Cost', meta: 'INR 14,300–44,500/mo', batch: 6, category: 'Visa, Costs & Recognition' },
  { to: '/costs/city-se-stockholm', label: 'Stockholm Student Living Cost', meta: 'SEK 8,950–12,750/mo', batch: 6, category: 'Visa, Costs & Recognition' },

  // Batch 5 (20 newly upgraded — global flagship universities & Chevening)
  { to: '/scholarships/chevening-scholarships-uk', label: 'Chevening Scholarships UK', meta: '100% fees + flights + stipend', batch: 5, category: 'Scholarships' },
  { to: '/universities/seoul-national-university', label: 'Seoul National University (SNU)', meta: 'GSFS waiver + GKS · Korea', batch: 5, category: 'Universities' },
  { to: '/universities/university-of-cape-town', label: 'University of Cape Town (UCT)', meta: '$9.2k–$22.7k/yr · MPH & DS', batch: 5, category: 'Universities' },
  { to: '/universities/university-of-porto', label: 'University of Porto (U.Porto)', meta: '$13.3k–$28.2k/yr · €90 D4', batch: 5, category: 'Universities' },
  { to: '/universities/university-of-hong-kong', label: 'University of Hong Kong (HKU)', meta: '$23.6k–$47k/yr · HKPFS', batch: 5, category: 'Universities' },
  { to: '/universities/mcgill-university', label: 'McGill University Montreal', meta: '$38.2k–$75k/yr · IRCC DLI', batch: 5, category: 'Universities' },
  { to: '/universities/university-of-british-columbia', label: 'UBC Vancouver MDS & BASc', meta: '$38.2k–$75k/yr · 10-mo MDS', batch: 5, category: 'Universities' },
  { to: '/universities/unsw-sydney', label: 'UNSW Sydney Tuition & Visa', meta: '$38.2k–$75k/yr · AU$1,600', batch: 5, category: 'Universities' },
  { to: '/universities/australian-national-university', label: 'ANU Canberra & RTP Grant', meta: 'AU$1.8k–2.8k/mo living', batch: 5, category: 'Universities' },
  { to: '/universities/university-of-manchester', label: 'University of Manchester Fees', meta: '$43.8k–$83.7k/yr · £490 visa', batch: 5, category: 'Universities' },
  { to: '/universities/eth-zurich', label: 'ETH Zurich & ESOP Grant', meta: 'CHF 12k/sem · Arch MSc', batch: 5, category: 'Universities' },
  { to: '/universities/sciences-po-paris', label: 'Sciences Po Paris Tuition', meta: '$15.7k–$33.6k/yr · Public Policy', batch: 5, category: 'Universities' },
  { to: '/universities/kth-royal-institute-of-technology', label: 'KTH Stockholm ML & CS', meta: '$23.6k–$47k/yr · SEK 1.5k', batch: 5, category: 'Universities' },
  { to: '/universities/national-tsing-hua-university', label: 'NTHU Taiwan 2026–27 Calendar', meta: '$9.2k–$22.7k/yr · MOE aid', batch: 5, category: 'Universities' },
  { to: '/universities/hamad-bin-khalifa-university', label: 'HBKU Doha Qatar Data Science', meta: '$23.6k–$47k/yr · QAR 3.1k+', batch: 5, category: 'Universities' },
  { to: '/universities/masaryk-university-brno', label: 'Masaryk University (MUNI Brno)', meta: '$7k–$14.6k/yr · CZK 2.5k', batch: 5, category: 'Universities' },
  { to: '/universities/tu-wien', label: 'TU Wien Vienna Tech & Fees', meta: '€1,453/yr · €870–1,410/mo', batch: 5, category: 'Universities' },
  { to: '/universities/shanghai-jiao-tong-university', label: 'SJTU Shanghai AI MSc & CSC', meta: '$9.2k–$22.7k/yr · C9 League', batch: 5, category: 'Universities' },
  { to: '/universities/tribhuvan-university', label: 'Tribhuvan University (TU Nepal)', meta: '$4k–$12.1k/yr · IOE & MPH', batch: 5, category: 'Universities' },
  { to: '/universities/universiti-malaya', label: 'Universiti Malaya (UM) & MIS', meta: '$9.2k–$22.7k/yr · EMGS', batch: 5, category: 'Universities' },

  // Batch 4 (24 newly upgraded — top unupgraded GSC pages & queries)
  { to: '/universities', label: '350 Verified Universities by Country', meta: '130 countries · 700 courses', batch: 4, category: 'Hubs & Guides' },
  { to: '/scholarships', label: '150 Government & Full Scholarships', meta: '90 fully funded · 2026–27', batch: 4, category: 'Hubs & Guides' },
  { to: '/countries', label: 'All 249 Study Abroad Countries', meta: '20 Tier 1 · 110 Tier 2', batch: 4, category: 'Hubs & Guides' },
  { to: '/finder', label: 'Abroad Course & University Finder', meta: '9 free zero-sponsor filters', batch: 4, category: 'Hubs & Guides' },
  { to: '/scholarships/eligibility', label: 'Scholarship Eligibility Checker', meta: 'UG / Masters / PhD match', batch: 4, category: 'Hubs & Guides' },
  { to: '/guides/credit-transfer-ects-grading-scale-and-gpa-conversion-guide', label: 'ECTS to GPA Conversion Guide', meta: 'KMK Bavarian · 300 ECTS', batch: 4, category: 'Hubs & Guides' },
  { to: '/guides/stem-ai-masters-degrees-under-5000-eur-in-europe', label: 'AI Master’s Under €5,000/yr Europe', meta: 'DE €0 · AT €1,453 · LU €800', batch: 4, category: 'Hubs & Guides' },
  { to: '/countries/japan', label: 'Study in Japan & Ryugaku Visa', meta: 'JPY 3,000 · 28 hr/wk work', batch: 4, category: 'Visa, Costs & Recognition' },
  { to: '/countries/australia', label: 'Australia Subclass 500 Visa', meta: 'AU$1,600 · AU$29,710 funds', batch: 4, category: 'Visa, Costs & Recognition' },
  { to: '/countries/canada', label: 'Canada Study Permit & PGWP', meta: 'CA$150+$85 · CA$20,635', batch: 4, category: 'Visa, Costs & Recognition' },
  { to: '/countries/belgium', label: 'Belgium Type D Student Visa', meta: '€180 fee · €800+/mo IBZ', batch: 4, category: 'Visa, Costs & Recognition' },
  { to: '/countries/italy', label: 'Study in Italy & ISEE Tuition', meta: '€50 Visa D · €6,079/yr', batch: 4, category: 'Visa, Costs & Recognition' },
  { to: '/costs/city-dk-copenhagen', label: 'Copenhagen Student Living Cost', meta: 'DKK 7,620–11,750/mo', batch: 4, category: 'Visa, Costs & Recognition' },
  { to: '/universities/cairo-university', label: 'Cairo University (Giza) Fees', meta: '$9.2k–$22.7k/yr est.', batch: 4, category: 'Universities' },
  { to: '/universities/university-of-barcelona', label: 'University of Barcelona (UB)', meta: '$14.4k–$29.7k/yr est.', batch: 4, category: 'Universities' },
  { to: '/universities/american-university-of-sharjah', label: 'AUS Sharjah B.Arch & Finance', meta: '$23.6k–$47k/yr est.', batch: 4, category: 'Universities' },
  { to: '/universities/national-yang-ming-chiao-tung-university', label: 'NYCU Taiwan AI & Semiconductors', meta: '$9.2k–$22.7k/yr · MOE aid', batch: 4, category: 'Universities' },
  { to: '/universities/university-of-helsinki', label: 'University of Helsinki Data Sci', meta: '$20.7k–$42.7k/yr est.', batch: 4, category: 'Universities' },
  { to: '/universities/university-of-papua-new-guinea', label: 'UPNG Port Moresby MPH & LL.B.', meta: '$8.8k–$22.2k/yr est.', batch: 4, category: 'Universities' },
  { to: '/courses/ku-mph-public-health', label: 'Kenyatta University MPH', meta: '2 yrs · Sep & Jan · KE', batch: 4, category: 'Courses' },
  { to: '/courses/uva-msc-finance', label: 'UvA M.Sc. Finance Amsterdam', meta: '1 yr · 60 ECTS · English', batch: 4, category: 'Courses' },
  { to: '/courses/cambridge-master-of-finance', label: 'Cambridge Master of Finance', meta: '12 mos · Judge BS · Sep', batch: 4, category: 'Courses' },
  { to: '/courses/ucl-msc-machine-learning-and-artificial-intelligence', label: 'UCL MSc Machine Learning', meta: '12 mos · CS Dept · London', batch: 4, category: 'Courses' },
  { to: '/courses/mit-bsc-computer-science-and-engineering', label: 'MIT Course 6-3 CS & Engineering', meta: '4 yrs · ₹155.5L–₹294.1L', batch: 4, category: 'Courses' },

  // Batch 3 (20 newly upgraded)
  { to: '/scholarships/nl-scholarship-netherlands', label: 'Holland Scholarship (NL Scholarship)', meta: '€5,000 1st-yr grant', batch: 3, category: 'Scholarships' },
  { to: '/scholarships/rhodes-scholarship-university-of-oxford', label: 'Rhodes Scholarship (Oxford)', meta: '£19,800/yr + full fees', batch: 3, category: 'Scholarships' },
  { to: '/scholarships/malaysian-international-scholarship-mis', label: 'Malaysia International Scholarship', meta: 'RM 1,500/mo + tuition', batch: 3, category: 'Scholarships' },
  { to: '/scholarships/asean-undergraduate-scholarship-singapore', label: 'ASEAN Undergraduate Scholarship', meta: 'Full SG fees + stipend', batch: 3, category: 'Scholarships' },
  { to: '/universities/university-of-toronto', label: 'UofT Tuition Fees & Med School', meta: '$38.2k–$75k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/university-of-sydney', label: 'USyd Tuition Fee & Sydney Costs', meta: '$38.2k–$75k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/carnegie-mellon-university', label: 'Carnegie Mellon (CMU) Fees & MSIS', meta: '₹32.3L–₹63.4L/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/stanford-university', label: 'Stanford Tuition & Knight-Hennessy', meta: '$38.2k–$75k/yr base', batch: 3, category: 'Universities' },
  { to: '/universities/sorbonne-universite', label: 'Sorbonne University Paris & Visa', meta: '$9.2k–$22.7k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/yonsei-university', label: 'Yonsei University Seoul & GKS', meta: '$9.2k–$22.7k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/aalto-university', label: 'Aalto University Finland & EDUFI', meta: '$23.6k–$47k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/tohoku-university', label: 'Tohoku University Japan & MEXT', meta: '$9.2k–$22.7k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/national-taiwan-university', label: 'National Taiwan University (NTU)', meta: '$9.2k–$22.7k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/lomonosov-moscow-state-university', label: 'Lomonosov Moscow State (MSU)', meta: '$11.3k–$25.8k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/king-saud-university', label: 'King Saud University Riyadh (KSU)', meta: '$9.2k–$22.7k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/victoria-university-of-wellington', label: 'Victoria Univ of Wellington (VUW)', meta: '$23.6k–$47k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/iisc-bengaluru', label: 'IISc Bangalore Fees & 2027 Calendar', meta: '$5.7k–$14.9k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/university-of-the-witwatersrand', label: 'Witwatersrand (Wits) South Africa', meta: '$9.2k–$22.7k/yr est.', batch: 3, category: 'Universities' },
  { to: '/universities/erasmus-university-rotterdam', label: 'Erasmus University Rotterdam (EUR)', meta: '$23.6k–$47k/yr non-EU', batch: 3, category: 'Universities' },
  { to: '/countries/portugal', label: 'Portugal Student Visa (D4) & Costs', meta: '€90 fee · 12× RMMG', batch: 3, category: 'Visa, Costs & Recognition' },

  // Batch 2 (20 previously upgraded)
  { to: '/scholarships/commonwealth-scholarships-uk', label: 'Commonwealth Scholarships UK', meta: '£1,378–£1,690/mo + fees', batch: 2, category: 'Scholarships' },
  { to: '/scholarships/deutschlandstipendium-germany', label: 'Deutschlandstipendium (Germany)', meta: '€300/mo non-means-tested', batch: 2, category: 'Scholarships' },
  { to: '/scholarships/maeci-italian-government-scholarships', label: 'MAECI Italian Gov Scholarship', meta: '€9,000 / 9m + tuition', batch: 2, category: 'Scholarships' },
  { to: '/scholarships/mext-japanese-government-scholarship', label: 'MEXT Scholarship (Japan)', meta: '100% tuition + flights', batch: 2, category: 'Scholarships' },
  { to: '/universities/mit', label: 'MIT 4-Year Total Fees in Rupees', meta: '₹155.5L–₹294.1L est.', batch: 2, category: 'Universities' },
  { to: '/universities/american-university-of-iraq-sulaimani', label: 'AUIS Software Engineering & Fees', meta: '$7.2k–$20.4k/yr est.', batch: 2, category: 'Universities' },
  { to: '/universities/tu-delft', label: 'TU Delft Tuition Fees & MSc CS', meta: '$23.9k–$45.9k/yr non-EU', batch: 2, category: 'Universities' },
  { to: '/universities/ie-university', label: 'IE University Madrid Tuition & MBA', meta: '$14k–$29.1k/yr base est.', batch: 2, category: 'Universities' },
  { to: '/universities/university-of-amsterdam', label: 'UvA Tuition Fees, AI & Finance', meta: '$26.7k–$51k/yr non-EU', batch: 2, category: 'Universities' },
  { to: '/universities/london-school-of-economics-lse', label: 'LSE Tuition, Data Science & Cost', meta: '$43.8k–$83.7k/yr est.', batch: 2, category: 'Universities' },
  { to: '/universities/peking-university', label: 'Peking University MBA & CSC Aid', meta: '$9.2k–$22.7k/yr est.', batch: 2, category: 'Universities' },
  { to: '/universities/kaist-korea-advanced-institute-of-science-and-technology', label: 'KAIST Korea AI & GKS Funding', meta: '$9.2k–$22.7k/yr est.', batch: 2, category: 'Universities' },
  { to: '/universities/university-of-melbourne', label: 'University of Melbourne Fees (INR)', meta: '₹32.3L–₹63.4L/yr est.', batch: 2, category: 'Universities' },
  { to: '/courses/aub-beirut-be-computer-communications-engineering', label: 'AUB Computer & Comm Engineering', meta: '4 yrs · ABET · English', batch: 2, category: 'Courses' },
  { to: '/courses/hku-master-of-public-health', label: 'HKU Master of Public Health (MPH)', meta: '1 yr · English · HK', batch: 2, category: 'Courses' },
  { to: '/costs/city-gb-london', label: 'London Student Cost of Living', meta: '£1,430–£2,345/mo', batch: 2, category: 'Visa, Costs & Recognition' },
  { to: '/countries/new-zealand', label: 'New Zealand Study Visa Cost', meta: 'NZ$750+ · NZ$20k funds', batch: 2, category: 'Visa, Costs & Recognition' },
  { to: '/countries/spain', label: 'Study in Spain & Student Visa', meta: '€80 Type D · 30 hrs work', batch: 2, category: 'Visa, Costs & Recognition' },
  { to: '/countries/france', label: 'Study in France & VLS-TS Visa', meta: '€50–€99 · €615/mo funds', batch: 2, category: 'Visa, Costs & Recognition' },
  { to: '/degree-recognition', label: 'Recognition of Foreign Degrees', meta: 'ENIC-NARIC · WES · ECTS', batch: 2, category: 'Visa, Costs & Recognition' },

  // Batch 1 (24 previously upgraded)
  { to: '/scholarships/mauritius-africa-scholarship-scheme-mass', label: 'MASS Scholarship (Mauritius-Africa)', meta: 'MUR 16,500/mo + flights', batch: 1, category: 'Scholarships' },
  { to: '/scholarships/turkiye-burslari-turkish-government-scholarships', label: 'Türkiye Bursları (Turkish Gov)', meta: 'Full tuition + flights', batch: 1, category: 'Scholarships' },
  { to: '/scholarships/moe-taiwan-scholarship', label: 'MOE Taiwan Scholarship 2026–2027', meta: 'NT$15k–20k/mo + tuition', batch: 1, category: 'Scholarships' },
  { to: '/scholarships/stipendium-hungaricum-scholarship-hungary', label: 'Stipendium Hungaricum (Hungary)', meta: '100% tuition + dorm', batch: 1, category: 'Scholarships' },
  { to: '/scholarships/gates-cambridge-scholarships', label: 'Gates Cambridge Scholarships', meta: '£21,000/yr + full fees', batch: 1, category: 'Scholarships' },
  { to: '/scholarships/romanian-mfa-scholarships-for-foreign-citizens', label: 'Romanian MFA Scholarships', meta: '100% tuition + prep yr', batch: 1, category: 'Scholarships' },
  { to: '/scholarships/global-korea-scholarship-gks', label: 'Global Korea Scholarship (GKS)', meta: 'KRW 1M–1.5M/mo + flights', batch: 1, category: 'Scholarships' },
  { to: '/universities/american-university-in-cairo', label: 'American University in Cairo (AUC) Fees', meta: '$700–$735/credit', batch: 1, category: 'Universities' },
  { to: '/universities/unam-mexico', label: 'UNAM Mexico Tuition & Admissions', meta: 'Public charter CDMX', batch: 1, category: 'Universities' },
  { to: '/universities/mahidol-university', label: 'Mahidol University & MUIC Fees', meta: '$5.7k–$14.9k/yr est.', batch: 1, category: 'Universities' },
  { to: '/universities/lund-university', label: 'Lund University Sweden & Visa', meta: 'Free EU · non-EU aid', batch: 1, category: 'Universities' },
  { to: '/universities/charles-university', label: 'Charles University Prague Fees', meta: '$7k–$14.6k/yr est.', batch: 1, category: 'Universities' },
  { to: '/universities/nazarbayev-university', label: 'Nazarbayev University Astana', meta: 'English-medium · grants', batch: 1, category: 'Universities' },
  { to: '/universities/korea-university-seoul', label: 'Korea University Seoul (SKY)', meta: 'GKS eligible · Seoul', batch: 1, category: 'Universities' },
  { to: '/universities/university-of-cambridge', label: 'University of Cambridge Tuition Fees', meta: '£29,052–£70,554/yr UG', batch: 1, category: 'Universities' },
  { to: '/courses/unimelb-master-of-business-administration', label: 'Melbourne MBA (MBS) Fees & GMAT', meta: 'AUD $120,384 total', batch: 1, category: 'Courses' },
  { to: '/courses/hse-msc-data-science', label: 'HSE University MSc Data Science', meta: '2 yrs · English · Moscow', batch: 1, category: 'Courses' },
  { to: '/courses/unibo-msc-artificial-intelligence', label: 'University of Bologna MSc AI (120 ECTS)', meta: 'English · MAECI aid', batch: 1, category: 'Courses' },
  { to: '/countries/germany', label: 'Study in Germany & €11,904 Blocked Account', meta: '€0 public tuition', batch: 1, category: 'Visa, Costs & Recognition' },
  { to: '/countries/netherlands', label: 'Netherlands Student Visa & NL Scholarship', meta: '€228 IND · Zoekjaar', batch: 1, category: 'Visa, Costs & Recognition' },
  { to: '/countries/singapore', label: 'Study in Singapore & Student’s Pass', meta: 'SOLAR+ · MOE Grant', batch: 1, category: 'Visa, Costs & Recognition' },
  { to: '/countries/sweden', label: 'Sweden Study Visa & Residence Permit', meta: 'SEK 10,584/mo funds', batch: 1, category: 'Visa, Costs & Recognition' },
  { to: '/countries/slovakia', label: 'Slovakia Student Visa & SAIA NSP', meta: 'EU 2016/801 · €470+/mo', batch: 1, category: 'Visa, Costs & Recognition' },
  { to: '/countries/gibraltar', label: 'Study in Gibraltar & Living Costs', meta: '£9,750–£13,500/yr', batch: 1, category: 'Visa, Costs & Recognition' },
];

export const TRENDING_2026_GROUPS: Array<{
  heading: string;
  items: Array<{ to: string; label: string; meta: string }>;
}> = (
  ['Hubs & Guides', 'Scholarships', 'Universities', 'Courses', 'Visa, Costs & Recognition'] as const
).map((heading) => ({
  heading,
  items: TRENDING_2026_ITEMS.filter((i) => i.category === heading).map(({ to, label, meta }) => ({
    to,
    label,
    meta,
  })),
}));
