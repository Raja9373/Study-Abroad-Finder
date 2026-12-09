import type { CourseRecord } from '@/src/types/education';
import { TIER_2_COURSE_SEEDS } from './tier2Courses';
import { TIER_2_BATCH_2_COURSE_SEEDS } from './tier2Batch2Courses';
import { TIER_2_BATCH_3_COURSE_SEEDS } from './tier2Batch3Courses';
import { TIER_2_BATCH_4_COURSE_SEEDS } from './tier2Batch4Courses';
import { TIER_2_BATCH_5_COURSE_SEEDS } from './tier2Batch5Courses';
import { GSC_PRIORITY_COURSES } from '../institutions/gscPriorityEnrichment';

const TIER_2_COURSE_IDS = new Set([
  ...TIER_2_COURSE_SEEDS.map((s) => s[0]),
  ...TIER_2_BATCH_2_COURSE_SEEDS.map((s) => s[0]),
]);

const TIER_2_BATCH_3_COURSE_IDS = new Set([
  ...TIER_2_BATCH_3_COURSE_SEEDS.map((s) => s[0]),
  ...TIER_2_BATCH_4_COURSE_SEEDS.map((s) => s[0]),
  ...TIER_2_BATCH_5_COURSE_SEEDS.map((s) => s[0]),
]);

type CourseSeed = [
  id: string,
  slug: string,
  countryId: string,
  institutionId: string,
  title: string,
  degreeLevel: CourseRecord['degreeLevel'],
  awardType: string,
  fieldOfStudy: CourseRecord['fieldOfStudy'],
  durationMonths: number,
  durationLabel: string,
  studyMode: CourseRecord['studyMode'],
  instructionLanguage: string,
  intakes: string[],
  currency: string,
  campusName: string,
  officialCourseUrl: string,
  qualificationFrameworkLevel: string,
  academicEligibility: string,
  domesticFeeNote?: string
];

const SEEDS: CourseSeed[] = [
  // USA - MIT (2)
  ['crs-us-mit-cs', 'mit-bsc-computer-science-and-engineering', 'US', 'us-mit', 'Computer Science and Engineering (Course 6-3)', 'Bachelor', 'B.Sc.', 'Computer Science', 48, '4 Years', 'Full-time', 'English', ['September'], 'USD', 'Cambridge Main Campus', 'https://www.eecs.mit.edu/academics/undergraduate-programs/', 'U.S. Accredited Bachelor', 'Completed secondary education with strong mathematics & science preparation; SAT/ACT policy per MIT Admissions.'],
  ['crs-us-mit-mba', 'mit-sloan-mba', 'US', 'us-mit', 'Master of Business Administration (MIT Sloan MBA)', 'Master', 'MBA', 'Business / MBA', 24, '2 Years', 'Full-time', 'English', ['September'], 'USD', 'Cambridge Main Campus', 'https://mitsloan.mit.edu/mba', 'U.S. Accredited Master', 'Accredited bachelor’s degree or equivalent, GMAT/GRE, and professional work experience per MIT Sloan Admissions.'],
  // USA - Stanford (2)
  ['crs-us-stan-ai', 'stanford-ms-computer-science-ai', 'US', 'us-stanford', 'M.S. in Computer Science (Artificial Intelligence Track)', 'Master', 'M.Sc.', 'Data Science & AI', 24, '1.5–2 Years', 'Full-time', 'English', ['September'], 'USD', 'Stanford Main Campus', 'https://www.cs.stanford.edu/academics/prospective-masters', 'U.S. Accredited Master', 'Accredited bachelor’s degree in CS or quantitative field with strong mathematical foundations.'],
  ['crs-us-stan-energy', 'stanford-ms-civil-environmental-energy', 'US', 'us-stanford', 'M.S. in Atmosphere / Energy & Sustainable Engineering', 'Master', 'M.Sc.', 'Renewable Energy', 21, '1.5–2 Years', 'Full-time', 'English', ['September'], 'USD', 'Stanford Main Campus', 'https://engineering.stanford.edu/students-academics/programs', 'U.S. Accredited Master', 'Accredited engineering or physical sciences undergraduate degree.'],
  // USA - UC Berkeley (2)
  ['crs-us-ucb-ds', 'uc-berkeley-ba-data-science', 'US', 'us-ucb', 'B.A. in Data Science', 'Bachelor', 'B.A.', 'Data Science & AI', 48, '4 Years', 'Full-time', 'English', ['August'], 'USD', 'Berkeley Main Campus', 'https://data.berkeley.edu/academics/data-science-undergraduate-studies', 'U.S. Accredited Bachelor', 'UC A–G subject requirements and competitive secondary school transcript.'],
  ['crs-us-ucb-mph', 'uc-berkeley-master-of-public-health', 'US', 'us-ucb', 'Master of Public Health (MPH)', 'Master', 'MPH', 'Public Health', 24, '2 Years', 'Full-time', 'English', ['August'], 'USD', 'Berkeley Main Campus', 'https://publichealth.berkeley.edu/academics/', 'U.S. Accredited Master', 'Accredited bachelor’s degree and relevant public health or quantitative experience.'],

  // UK - Oxford (2)
  ['crs-gb-ox-cs', 'oxford-ba-computer-science', 'GB', 'gb-ox', 'BA (Hons) / MCompSci Computer Science', 'Bachelor', 'B.A. / MCompSci', 'Computer Science', 36, '3–4 Years', 'Full-time', 'English', ['October'], 'GBP', 'Oxford Main Campus', 'https://www.ox.ac.uk/admissions/undergraduate/courses/course-listing/computer-science', 'FHEQ Level 6/7', 'A-Levels (A*AA including Maths) or equivalent international qualification (IB/AP) plus MAT test.'],
  ['crs-gb-ox-law', 'oxford-bachelor-of-civil-law', 'GB', 'gb-ox', 'Bachelor of Civil Law (BCL) — Taught Master in Law', 'Master', 'BCL (Master)', 'Law', 9, '9 Months', 'Full-time', 'English', ['October'], 'GBP', 'Oxford Main Campus', 'https://www.ox.ac.uk/admissions/graduate/courses/bcl', 'FHEQ Level 7', 'First-class or high upper-second-class undergraduate law degree from a common-law jurisdiction.'],
  // UK - Cambridge (2)
  ['crs-gb-cam-biotech', 'cambridge-mphil-biotechnology', 'GB', 'gb-cam', 'MPhil in Biotechnology', 'Master', 'MPhil', 'Biotechnology', 11, '11 Months', 'Full-time', 'English', ['October'], 'GBP', 'Cambridge Main Campus', 'https://www.postgraduate.study.cam.ac.uk/courses/directory/egcempmbt', 'FHEQ Level 7', 'UK 2:1 honours degree or international equivalent in biological sciences, chemistry, or chemical engineering.'],
  ['crs-gb-cam-fin', 'cambridge-master-of-finance', 'GB', 'gb-cam', 'Master of Finance (MFin)', 'Master', 'MFin', 'Finance', 12, '12 Months', 'Full-time', 'English', ['September'], 'GBP', 'Cambridge Judge Business School', 'https://www.jbs.cam.ac.uk/programmes/mfin/', 'FHEQ Level 7', 'Strong undergraduate degree plus minimum post-graduation finance work experience.'],
  // UK - Imperial (2)
  ['crs-gb-ic-ai', 'imperial-msc-artificial-intelligence', 'GB', 'gb-ic', 'MSc Artificial Intelligence', 'Master', 'M.Sc.', 'Data Science & AI', 12, '12 Months', 'Full-time', 'English', ['October'], 'GBP', 'South Kensington Campus', 'https://www.imperial.ac.uk/study/courses/postgraduate-taught/artificial-intelligence/', 'FHEQ Level 7', 'First-class honours degree in a STEM or quantitative discipline with programming proficiency.'],
  ['crs-gb-ic-eng', 'imperial-meng-aeronautical-engineering', 'GB', 'gb-ic', 'MEng Aeronautical Engineering', 'Bachelor', 'M.Eng.', 'Engineering', 48, '4 Years', 'Full-time', 'English', ['October'], 'GBP', 'South Kensington Campus', 'https://www.imperial.ac.uk/study/courses/undergraduate/aeronautical-engineering/', 'FHEQ Level 7 (Integrated Master)', 'A*A*A or A*AAA at A-Level (Maths & Physics) or equivalent international qualification.'],

  // Canada - UofT (2)
  ['crs-ca-uoft-cs', 'uoft-honours-bsc-computer-science', 'CA', 'ca-uoft', 'Honours B.Sc. in Computer Science', 'Bachelor', 'H.B.Sc.', 'Computer Science', 48, '4 Years', 'Full-time', 'English', ['September'], 'CAD', 'St. George Campus (Downtown Toronto)', 'https://future.utoronto.ca/academics/undergraduate-programs/', 'Ontario QF Level 11 (Honours Bachelor)', 'Senior secondary completion with calculus and high academic standing.'],
  ['crs-ca-uoft-arch', 'uoft-master-of-architecture', 'CA', 'ca-uoft', 'Master of Architecture (M.Arch.)', 'Master', 'M.Arch.', 'Architecture', 42, '3.5 Years', 'Full-time', 'English', ['September'], 'CAD', 'Daniels Faculty (Toronto)', 'https://www.daniels.utoronto.ca/academics/graduate-programs', 'Ontario QF Level 12 (Master)', 'Four-year accredited bachelor’s degree and creative design portfolio.'],
  // Canada - UBC (2)
  ['crs-ca-ubc-eng', 'ubc-basc-civil-engineering', 'CA', 'ca-ubc', 'Bachelor of Applied Science (BASc) in Engineering', 'Bachelor', 'B.A.Sc.', 'Engineering', 48, '4 Years', 'Full-time', 'English', ['September'], 'CAD', 'UBC Vancouver Campus', 'https://engineering.ubc.ca/admissions/undergraduate', 'CMEC Bachelor Degree', 'Secondary completion with Mathematics, Physics, and Chemistry prerequisites.'],
  ['crs-ca-ubc-ds', 'ubc-master-of-data-science', 'CA', 'ca-ubc', 'Master of Data Science (MDS)', 'Master', 'MDS', 'Data Science & AI', 10, '10 Months', 'Full-time', 'English', ['September'], 'CAD', 'UBC Vancouver / Okanagan', 'https://masterdatascience.ubc.ca/', 'CMEC Master Degree', 'Accredited bachelor’s degree plus prerequisite coursework in programming, probability, and statistics.'],
  // Canada - McGill (2)
  ['crs-ca-mcgill-fin', 'mcgill-bcom-finance', 'CA', 'ca-mcgill', 'Bachelor of Commerce (BCom) — Finance Concentration', 'Bachelor', 'B.Com.', 'Finance', 48, '3–4 Years', 'Full-time', 'English', ['September'], 'CAD', 'Downtown Montreal Campus', 'https://www.mcgill.ca/desautels/programs/bcom', 'CMEC Bachelor Degree', 'Strong secondary school transcript with senior mathematics.'],
  ['crs-ca-mcgill-ph', 'mcgill-msc-public-health', 'CA', 'ca-mcgill', 'M.Sc. in Public Health (MScPH)', 'Master', 'M.Sc.P.H.', 'Public Health', 24, '2 Years', 'Full-time', 'English', ['September'], 'CAD', 'Downtown Montreal Campus', 'https://www.mcgill.ca/epi-biostat-occh/academic-programs/grad/mscph', 'CMEC Master Degree', 'Bachelor’s degree with strong quantitative or health sciences background.'],

  // Australia - University of Melbourne (2)
  ['crs-au-melb-cs', 'unimelb-master-of-computer-science', 'AU', 'au-unimelb', 'Master of Computer Science', 'Master', 'M.Comp.Sc.', 'Computer Science', 24, '2 Years', 'Full-time', 'English', ['February', 'July'], 'AUD', 'Parkville Campus', 'https://study.unimelb.edu.au/find/courses/graduate/master-of-computer-science/', 'AQF Level 9', 'Undergraduate degree with a major in Computer Science or equivalent plus WAM threshold.'],
  ['crs-au-melb-mba', 'unimelb-master-of-business-administration', 'AU', 'au-unimelb', 'Melbourne Business School MBA', 'Master', 'MBA', 'Business / MBA', 12, '12–24 Months', 'Full-time / Part-time', 'English', ['August'], 'AUD', 'Carlton Campus', 'https://study.unimelb.edu.au/find/courses/graduate/master-of-business-administration/', 'AQF Level 9', 'Undergraduate degree, GMAT/GRE, and minimum professional work experience.'],
  // Australia - UNSW Sydney (2)
  ['crs-au-unsw-renew', 'unsw-be-photovoltaics-solar-energy', 'AU', 'au-unsw', 'Bachelor of Engineering (Hons) — Photovoltaics & Solar Energy', 'Bachelor', 'B.Eng. (Hons)', 'Renewable Energy', 48, '4 Years', 'Full-time', 'English', ['February', 'June', 'September'], 'AUD', 'Kensington Campus', 'https://www.unsw.edu.au/study/undergraduate/bachelor-of-engineering-honours', 'AQF Level 8', 'Higher School Certificate / IB or equivalent with Mathematics Extension and Physics.'],
  ['crs-au-unsw-law', 'unsw-master-of-laws', 'AU', 'au-unsw', 'Master of Laws (LLM)', 'Master', 'LL.M.', 'Law', 12, '1 Year', 'Full-time / Part-time', 'English', ['February', 'June', 'September'], 'AUD', 'Kensington Campus', 'https://www.unsw.edu.au/study/postgraduate/master-of-laws', 'AQF Level 9', 'Recognized LLB or Juris Doctor degree.'],
  // Australia - ANU (2)
  ['crs-au-anu-ai', 'anu-master-of-machine-learning-computer-vision', 'AU', 'au-anu', 'Master of Machine Learning and Computer Vision', 'Master', 'M.M.L.C.V.', 'Data Science & AI', 24, '2 Years', 'Full-time', 'English', ['February', 'July'], 'AUD', 'Acton Campus (Canberra)', 'https://programsandcourses.anu.edu.au/', 'AQF Level 9', 'Bachelor’s degree with strong mathematics and computing components.'],
  ['crs-au-anu-phd', 'anu-phd-engineering-computing', 'AU', 'au-anu', 'Doctor of Philosophy (PhD) — Engineering & Computing', 'Doctorate', 'Ph.D.', 'Engineering', 48, '3–4 Years', 'Full-time', 'English', ['February', 'July'], 'AUD', 'Acton Campus (Canberra)', 'https://study.anu.edu.au/apply/research-degrees', 'AQF Level 10', 'First-class honours degree or research Master’s plus supervisor confirmation.'],

  // Germany - TUM (2)
  ['crs-de-tum-inf', 'tum-msc-informatics', 'DE', 'de-tum', 'M.Sc. Informatics (Computer Science)', 'Master', 'M.Sc.', 'Computer Science', 24, '4 Semesters (2 Years)', 'Full-time', 'English', ['April', 'October'], 'EUR', 'Garching Research Campus', 'https://www.tum.de/en/studies/degree-programs/detail/informatics-master-of-science-msc', 'DQR Level 7', 'Qualifying B.Sc. in Informatics or related discipline; TUM aptitude assessment applies.', 'Check Official Fee Schedule (public statutory + TUM non-EU policy applies)'],
  ['crs-de-tum-ren', 'tum-msc-sustainable-resource-management', 'DE', 'de-tum', 'M.Sc. Sustainable Resource Management', 'Master', 'M.Sc.', 'Renewable Energy', 24, '4 Semesters (2 Years)', 'Full-time', 'English', ['October'], 'EUR', 'Weihenstephan Campus', 'https://www.tum.de/en/studies/degree-programs', 'DQR Level 7', 'Recognized Bachelor’s degree in natural sciences, forestry, engineering, or economics.'],
  // Germany - LMU Munich (2)
  ['crs-de-lmu-ds', 'lmu-msc-data-science', 'DE', 'de-lmu', 'M.Sc. Data Science', 'Master', 'M.Sc.', 'Data Science & AI', 24, '4 Semesters (2 Years)', 'Full-time', 'English', ['October'], 'EUR', 'LMU Main Campus Munich', 'https://www.lmu.de/en/study/all-degrees-and-programs/', 'DQR Level 7', 'Bachelor’s degree in Statistics or Computer Science (min 180 ECTS) and aptitude assessment.', 'Zero regular tuition (semester contribution only)'],
  ['crs-de-lmu-ph', 'lmu-msc-public-health', 'DE', 'de-lmu', 'M.Sc. Public Health / Epidemiology', 'Master', 'M.Sc.', 'Public Health', 24, '4 Semesters (2 Years)', 'Full-time', 'English / German', ['October'], 'EUR', 'LMU Munich / Martinsried', 'https://www.lmu.de/en/study/all-degrees-and-programs/', 'DQR Level 7', 'Completed medical, health sciences, or quantitative undergraduate degree.', 'Zero regular tuition (semester contribution only)'],
  // Germany - Heidelberg (2)
  ['crs-de-heid-biotech', 'heidelberg-msc-molecular-biotechnology', 'DE', 'de-heidelberg', 'M.Sc. Molecular Biotechnology', 'Master', 'M.Sc.', 'Biotechnology', 24, '4 Semesters (2 Years)', 'Full-time', 'English / German', ['October'], 'EUR', 'Heidelberg Neuenheimer Feld', 'https://www.uni-heidelberg.de/en/study/all-subjects', 'DQR Level 7', 'Bachelor’s degree in molecular biotechnology, biology, or biochemistry.'],
  ['crs-de-heid-law', 'heidelberg-llm-international-law', 'DE', 'de-heidelberg', 'LL.M. in International Law (Legum Magister)', 'Master', 'LL.M.', 'Law', 12, '2 Semesters (1 Year)', 'Full-time', 'English / German', ['October'], 'EUR', 'Heidelberg Old Town Campus', 'https://www.uni-heidelberg.de/en/study/all-subjects', 'DQR Level 7', 'First legal examination or recognized foreign law degree.'],

  // France - Sorbonne (2)
  ['crs-fr-sorb-cs', 'sorbonne-master-computer-science', 'FR', 'fr-sorbonne', 'Master of Computer Science (Informatique)', 'Master', 'Master', 'Computer Science', 24, '2 Years', 'Full-time', 'French / English', ['September'], 'EUR', 'Pierre et Marie Curie Campus (Paris)', 'https://www.sorbonne-universite.fr/en/academics', 'RNCP Level 7', 'Licence (180 ECTS) or equivalent bachelor’s degree in Computer Science.'],
  ['crs-fr-sorb-bio', 'sorbonne-master-molecular-cellular-biology', 'FR', 'fr-sorbonne', 'Master in Molecular and Cellular Biology', 'Master', 'Master', 'Biotechnology', 24, '2 Years', 'Full-time', 'French / English', ['September'], 'EUR', 'Pierre et Marie Curie Campus (Paris)', 'https://www.sorbonne-universite.fr/en/academics', 'RNCP Level 7', 'Undergraduate degree in biological or life sciences (180 ECTS).'],
  // France - PSL (2)
  ['crs-fr-psl-fin', 'psl-dauphine-master-finance', 'FR', 'fr-psl', 'Master in Finance (Université Paris Dauphine-PSL)', 'Master', 'Master', 'Finance', 24, '2 Years', 'Full-time', 'English / French', ['September'], 'EUR', 'Dauphine-PSL Campus (Paris)', 'https://psl.eu/en/education/find-your-program', 'RNCP Level 7', 'Bachelor’s degree in economics, finance, mathematics, or engineering.'],
  ['crs-fr-psl-ai', 'psl-msc-artificial-intelligence', 'FR', 'fr-psl', 'Master in AI, Systems, Data (IASD)', 'Master', 'Master', 'Data Science & AI', 12, '1–2 Years', 'Full-time', 'English / French', ['September'], 'EUR', 'PSL Paris Campuses', 'https://psl.eu/en/education/find-your-program', 'RNCP Level 7', 'Strong mathematics and computer science background (M1 or 4-year Bachelor).'],
  // France - Polytechnique (2)
  ['crs-fr-poly-bsc', 'ecole-polytechnique-bachelor-of-science', 'FR', 'fr-polytechnique', 'Bachelor of Science (Mathematics & Computer Science)', 'Bachelor', 'B.Sc.', 'Computer Science', 36, '3 Years', 'Full-time', 'English', ['September'], 'EUR', 'Palaiseau Campus', 'https://programmes.polytechnique.edu/en/bachelor/about-the-bachelor/bachelor-of-science', 'RNCP Level 6', 'Secondary diploma with advanced mathematics and interview assessment.'],
  ['crs-fr-poly-energy', 'ecole-polytechnique-msc-energy-environment', 'FR', 'fr-polytechnique', 'MSc&T Energy Environment: Science Technology & Management', 'Master', 'MSc&T', 'Renewable Energy', 24, '2 Years', 'Full-time', 'English', ['September'], 'EUR', 'Palaiseau Campus', 'https://programmes.polytechnique.edu/en/master/all-msct-programs', 'RNCP Level 7', 'Bachelor’s degree in engineering or physical sciences.'],

  // Ireland - TCD (2)
  ['crs-ie-tcd-cs', 'tcd-msc-computer-science', 'IE', 'ie-tcd', 'M.Sc. in Computer Science (Intelligent Systems / Data Science)', 'Master', 'M.Sc.', 'Data Science & AI', 12, '12 Months', 'Full-time', 'English', ['September'], 'EUR', 'Trinity Main Campus (Dublin)', 'https://www.tcd.ie/courses/postgraduate/courses/computer-science---intelligent-systems-m.sc--p.grad.dip/', 'NFQ Level 9', 'Upper second-class (2.1) honours degree in Computing or cognate quantitative field.'],
  ['crs-ie-tcd-fin', 'tcd-msc-finance', 'IE', 'ie-tcd', 'M.Sc. in Finance (Trinity Business School)', 'Master', 'M.Sc.', 'Finance', 12, '12 Months', 'Full-time', 'English', ['September'], 'EUR', 'Trinity Business School (Dublin)', 'https://www.tcd.ie/business/programmes/postgraduate/msc-finance/', 'NFQ Level 9', '2.1 honours degree in business, economics, finance, or engineering.'],
  // Ireland - UCD (2)
  ['crs-ie-ucd-biotech', 'ucd-msc-biotechnology', 'IE', 'ie-ucd', 'M.Sc. in Biotechnology', 'Master', 'M.Sc.', 'Biotechnology', 12, '12 Months', 'Full-time', 'English', ['September'], 'EUR', 'Belfield Campus (Dublin)', 'https://hub.ucd.ie/usis/!W_HU_MENU.P_PUBLISH?p_tag=PROG&MAJR=X096', 'NFQ Level 9', 'Upper second-class honours degree in a biological, chemical, or life science discipline.'],
  ['crs-ie-ucd-arch', 'ucd-march-architecture', 'IE', 'ie-ucd', 'Master of Architecture (M.Arch.)', 'Master', 'M.Arch.', 'Architecture', 24, '2 Years', 'Full-time', 'English', ['September'], 'EUR', 'Richview / Belfield Campus', 'https://www.ucd.ie/apep/study/postgraduateprogrammes/marcharchitecture/', 'NFQ Level 9', 'Accredited pre-professional B.Sc. in Architecture and portfolio review.'],
  // Ireland - Galway (2)
  ['crs-ie-gal-eng', 'galway-be-biomedical-engineering', 'IE', 'ie-galway', 'B.E. (Hons) in Biomedical Engineering', 'Bachelor', 'B.E. (Hons)', 'Engineering', 48, '4 Years', 'Full-time', 'English', ['September'], 'EUR', 'Galway Main Campus', 'https://www.universityofgalway.ie/courses/undergraduate-courses/biomedical-engineering.html', 'NFQ Level 8', 'Irish Leaving Certificate or equivalent secondary credentials with higher-level Maths and lab science.'],
  ['crs-ie-gal-law', 'galway-llm-international-human-rights', 'IE', 'ie-galway', 'LL.M. in International Human Rights', 'Master', 'LL.M.', 'Law', 12, '12 Months', 'Full-time', 'English', ['September'], 'EUR', 'Galway Main Campus', 'https://www.universityofgalway.ie/courses/taught-postgraduate-courses/international-human-rights.html', 'NFQ Level 9', 'Second-class honours Grade 1 degree in Law or related social science discipline.'],

  // New Zealand - Auckland (2)
  ['crs-nz-uoa-cs', 'auckland-bsc-computer-science', 'NZ', 'nz-uoa', 'Bachelor of Science (B.Sc.) in Computer Science', 'Bachelor', 'B.Sc.', 'Computer Science', 36, '3 Years', 'Full-time', 'English', ['February', 'July'], 'NZD', 'City Campus (Auckland)', 'https://www.auckland.ac.nz/en/study/study-options/find-a-study-option/computer-science.html', 'NZQCF Level 7', 'University Entrance (NCEA Level 3 or equivalent international secondary diploma).'],
  ['crs-nz-uoa-arch', 'auckland-march-professional', 'NZ', 'nz-uoa', 'Master of Architecture (Professional)', 'Master', 'M.Arch. (Prof)', 'Architecture', 24, '2 Years', 'Full-time', 'English', ['February'], 'NZD', 'City Campus (Auckland)', 'https://www.auckland.ac.nz/en/study/study-options/find-a-study-option/master-of-architecture-professional-marchprof.html', 'NZQCF Level 9', 'Bachelor of Architectural Studies (BAS) or equivalent plus portfolio.'],
  // New Zealand - Otago (2)
  ['crs-nz-otago-ph', 'otago-master-of-public-health', 'NZ', 'nz-otago', 'Master of Public Health (MPH)', 'Master', 'MPH', 'Public Health', 12, '1–2 Years', 'Full-time / Part-time', 'English', ['February', 'July'], 'NZD', 'Dunedin / Wellington / Christchurch', 'https://www.otago.ac.nz/courses/qualifications/mph.html', 'NZQCF Level 9', 'Postgraduate Diploma in Public Health or equivalent honors degree.'],
  ['crs-nz-otago-biotech', 'otago-bsc-biotechnology', 'NZ', 'nz-otago', 'B.Sc. in Genetics & Biotechnology', 'Bachelor', 'B.Sc.', 'Biotechnology', 36, '3 Years', 'Full-time', 'English', ['February', 'July'], 'NZD', 'Dunedin Main Campus', 'https://www.otago.ac.nz/subjects/index.html', 'NZQCF Level 7', 'New Zealand University Entrance or approved international equivalent.'],
  // New Zealand - VUW (2)
  ['crs-nz-vuw-ai', 'vuw-master-of-artificial-intelligence', 'NZ', 'nz-vuw', 'Master of Artificial Intelligence (MAI)', 'Master', 'M.A.I.', 'Data Science & AI', 12, '12–18 Months', 'Full-time', 'English', ['February', 'July'], 'NZD', 'Kelburn Campus (Wellington)', 'https://www.wgtn.ac.nz/explore/postgraduate-programmes/master-of-artificial-intelligence/overview', 'NZQCF Level 9', 'Bachelor’s degree in computer science, data science, or engineering with B+ average.'],
  ['crs-nz-vuw-law', 'vuw-master-of-laws', 'NZ', 'nz-vuw', 'Master of Laws (LLM)', 'Master', 'LL.M.', 'Law', 12, '12 Months', 'Full-time / Part-time', 'English', ['February', 'July'], 'NZD', 'Pipitea Law Campus (Wellington)', 'https://www.wgtn.ac.nz/explore/postgraduate-programmes/master-of-laws/overview', 'NZQCF Level 9', 'LLB degree with strong academic standing.'],

  // Netherlands - TU Delft (2)
  ['crs-nl-tud-cs', 'tu-delft-msc-computer-science', 'NL', 'nl-tudelft', 'M.Sc. Computer Science', 'Master', 'M.Sc.', 'Computer Science', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['September'], 'EUR', 'Delft Campus', 'https://www.tudelft.nl/en/education/programmes/masters/cs/msc-computer-science', 'NLQF Level 7 (WO Master)', 'B.Sc. in Computer Science or closely related field with minimum 75% CGPA.'],
  ['crs-nl-tud-ren', 'tu-delft-msc-sustainable-energy-technology', 'NL', 'nl-tudelft', 'M.Sc. Sustainable Energy Technology', 'Master', 'M.Sc.', 'Renewable Energy', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['September'], 'EUR', 'Delft Campus', 'https://www.tudelft.nl/en/education/programmes/masters/set/msc-sustainable-energy-technology', 'NLQF Level 7 (WO Master)', 'B.Sc. in engineering or applied physics meeting Nuffic equivalence.'],
  // Netherlands - UvA (2)
  ['crs-nl-uva-ai', 'uva-msc-artificial-intelligence', 'NL', 'nl-uva', 'M.Sc. Artificial Intelligence', 'Master', 'M.Sc.', 'Data Science & AI', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['September'], 'EUR', 'Science Park Amsterdam', 'https://www.uva.nl/en/programmes/masters/artificial-intelligence/artificial-intelligence.html', 'NLQF Level 7 (WO Master)', 'Academic Bachelor’s degree in AI, Computer Science, or Mathematics.'],
  ['crs-nl-uva-fin', 'uva-msc-finance', 'NL', 'nl-uva', 'M.Sc. Finance', 'Master', 'M.Sc.', 'Finance', 12, '1 Year (60 ECTS)', 'Full-time', 'English', ['September'], 'EUR', 'Roeterseiland Campus (Amsterdam)', 'https://www.uva.nl/en/programmes/masters/finance/finance.html', 'NLQF Level 7 (WO Master)', 'Academic Bachelor’s in Economics/Business plus GMAT/GRE where required.'],
  // Netherlands - Leiden (2)
  ['crs-nl-leid-law', 'leiden-llm-public-international-law', 'NL', 'nl-leiden', 'LL.M. Public International Law', 'Master', 'LL.M.', 'Law', 12, '1 Year (60 ECTS)', 'Full-time', 'English', ['September', 'February'], 'EUR', 'Leiden / The Hague', 'https://www.universiteitleiden.nl/en/education/study-programmes/master/public-international-law', 'NLQF Level 7 (WO Master)', 'Full academic Law degree (LL.B. or equivalent).'],
  ['crs-nl-leid-biotech', 'leiden-msc-biopharmaceutical-sciences', 'NL', 'nl-leiden', 'M.Sc. Bio-Pharmaceutical Sciences', 'Master', 'M.Sc.', 'Biotechnology', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['September', 'February'], 'EUR', 'Leiden Bio Science Park', 'https://www.universiteitleiden.nl/en/education/study-programmes/master/bio-pharmaceutical-sciences', 'NLQF Level 7 (WO Master)', 'B.Sc. in Bio-Pharmaceutical Sciences, Pharmacy, or Chemistry.'],

  // Singapore - NUS (2)
  ['crs-sg-nus-cs', 'nus-bachelor-of-computing-computer-science', 'SG', 'sg-nus', 'Bachelor of Computing (Honours) in Computer Science', 'Bachelor', 'B.Comp. (Hons)', 'Computer Science', 48, '4 Years', 'Full-time', 'English', ['August'], 'SGD', 'Kent Ridge Campus', 'https://www.comp.nus.edu.sg/programmes/ug/cs/', 'Singapore Autonomous University Bachelor', 'Singapore-Cambridge A-Level, IB, or recognized national high school diploma with strong Mathematics.'],
  ['crs-sg-nus-mba', 'nus-mba', 'SG', 'sg-nus', 'NUS Master of Business Administration (MBA)', 'Master', 'MBA', 'Business / MBA', 17, '17 Months', 'Full-time', 'English', ['August'], 'SGD', 'Kent Ridge Campus', 'https://mba.nus.edu.sg/', 'Singapore Autonomous University Master', 'Recognized bachelor’s degree, GMAT/GRE, and minimum 2 years of full-time work experience.'],
  // Singapore - NTU (2)
  ['crs-sg-ntu-ai', 'ntu-msc-artificial-intelligence', 'SG', 'sg-ntu', 'M.Sc. in Artificial Intelligence', 'Master', 'M.Sc.', 'Data Science & AI', 12, '1 Year', 'Full-time / Part-time', 'English', ['August'], 'SGD', 'Yunnan Garden Campus', 'https://www.ntu.edu.sg/education/graduate-programme/master-of-science-in-artificial-intelligence', 'Singapore Autonomous University Master', 'Good bachelor’s degree in computing, engineering, or quantitative sciences.'],
  ['crs-sg-ntu-eng', 'ntu-beng-mechanical-engineering', 'SG', 'sg-ntu', 'B.Eng. (Hons) in Mechanical Engineering', 'Bachelor', 'B.Eng. (Hons)', 'Engineering', 48, '4 Years', 'Full-time', 'English', ['August'], 'SGD', 'Yunnan Garden Campus', 'https://www.ntu.edu.sg/education/undergraduate-programme/bachelor-of-engineering-in-mechanical-engineering', 'Singapore Autonomous University Bachelor', 'Senior high school credentials with Mathematics and Physics.'],
  // Singapore - SMU (2)
  ['crs-sg-smu-fin', 'smu-msc-applied-finance', 'SG', 'sg-smu', 'M.Sc. in Applied Finance (MAF)', 'Master', 'M.Sc.', 'Finance', 12, '12–18 Months', 'Full-time / Part-time', 'English', ['August'], 'SGD', 'SMU City Campus', 'https://business.smu.edu.sg/master-applied-finance', 'Singapore Autonomous University Master', 'Good undergraduate degree and GMAT/GRE/SMU admission test.'],
  ['crs-sg-smu-law', 'smu-llm-cross-border-business-finance-law', 'SG', 'sg-smu', 'Master of Laws (LL.M.)', 'Master', 'LL.M.', 'Law', 12, '1 Year', 'Full-time', 'English', ['August'], 'SGD', 'SMU Yong Pung How School of Law', 'https://law.smu.edu.sg/llm', 'Singapore Autonomous University Master', 'Accredited LLB or JD degree.'],

  // Additional Tier-1 Flagships (8) -> Total 68 courses
  ['crs-ch-ethz-ee', 'eth-zurich-msc-electrical-engineering-it', 'CH', 'ch-ethz', 'M.Sc. Electrical Engineering and Information Technology', 'Master', 'M.Sc.', 'Engineering', 24, '4 Semesters (120 ECTS)', 'Full-time', 'English', ['September'], 'CHF', 'ETH Zentrum Campus', 'https://ethz.ch/en/studies/master/degree-programmes/engineering-sciences/electrical-engineering-and-information-technology.html', 'NQF CH-HS Level 7', 'Recognized university B.Sc. in Electrical Engineering or closely related field.'],
  ['crs-ch-ethz-arch', 'eth-zurich-msc-architecture', 'CH', 'ch-ethz', 'M.Sc. Architecture', 'Master', 'M.Sc.', 'Architecture', 24, '4 Semesters (120 ECTS)', 'Full-time', 'English / German', ['September'], 'CHF', 'ETH Hönggerberg Campus', 'https://ethz.ch/en/studies/master/degree-programmes/architecture-and-civil-engineering/architecture.html', 'NQF CH-HS Level 7', 'B.Sc. in Architecture and competitive portfolio review.'],
  ['crs-jp-utokyo-peak', 'utokyo-peak-environmental-sciences', 'JP', 'jp-utokyo', 'PEAK — Environmental Sciences (Undergraduate English Program)', 'Bachelor', 'B.A. / B.Sc.', 'Renewable Energy', 48, '4 Years', 'Full-time', 'English', ['September'], 'JPY', 'Komaba Campus (Tokyo)', 'https://peak.c.u-tokyo.ac.jp/', 'Japanese National Bachelor', '12 years of formal schooling outside Japan; standardized test scores & interview.'],
  ['crs-jp-utokyo-cs', 'utokyo-ist-computer-science', 'JP', 'jp-utokyo', 'Master / PhD in Computer Science (IST)', 'Master', 'M.Sc.', 'Computer Science', 24, '2 Years', 'Full-time', 'English / Japanese', ['April', 'October'], 'JPY', 'Hongo Campus (Tokyo)', 'https://www.i.u-tokyo.ac.jp/index_e.shtml', 'Japanese National Master', '16 years of formal education (Bachelor’s degree) and entrance examination.'],
  ['crs-se-kth-cs', 'kth-msc-computer-science', 'SE', 'se-kth', 'M.Sc. Computer Science', 'Master', 'M.Sc.', 'Computer Science', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['August'], 'SEK', 'KTH Valhallavägen Campus', 'https://www.kth.se/en/studies/master/computer-science', 'Swedish QF Level 7', 'B.Sc. in Computer Science or IT (180 ECTS) via Universityadmissions.se.', 'Tuition-free for EU/EEA/Swiss citizens; check KTH non-EU schedule'],
  ['crs-se-kth-energy', 'kth-msc-sustainable-energy-engineering', 'SE', 'se-kth', 'M.Sc. Sustainable Energy Engineering', 'Master', 'M.Sc.', 'Renewable Energy', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['August'], 'SEK', 'KTH Valhallavägen Campus', 'https://www.kth.se/en/studies/master/sustainable-energy-engineering', 'Swedish QF Level 7', 'B.Sc. in Mechanical, Chemical, or Energy Engineering.', 'Tuition-free for EU/EEA/Swiss citizens; check KTH non-EU schedule'],
  ['crs-kr-snu-eng', 'snu-gsis-international-commerce', 'KR', 'kr-snu', 'Master of International Studies (International Commerce)', 'Master', 'MIS', 'Business / MBA', 24, '2 Years', 'Full-time', 'English', ['March', 'September'], 'KRW', 'Gwanak Campus (Seoul)', 'https://gsis.snu.ac.kr/', 'Korean Higher Education Master', 'Accredited Bachelor’s degree and competitive academic/language profile.'],
  ['crs-kr-snu-ai', 'snu-phd-data-science', 'KR', 'kr-snu', 'Ph.D. in Data Science', 'Doctorate', 'Ph.D.', 'Data Science & AI', 48, '4+ Years', 'Full-time', 'English / Korean', ['March', 'September'], 'KRW', 'Gwanak Campus (Seoul)', 'https://gsds.snu.ac.kr/', 'Korean Higher Education Doctorate', 'Master’s degree in relevant field and research proposal.'],

  // Italy - Politecnico di Milano (2)
  ['crs-it-polimi-arch', 'polimi-msc-architecture-urban-design', 'IT', 'it-polimi', 'M.Sc. in Architecture and Urban Design', 'Master', 'Laurea Magistrale (M.Sc.)', 'Architecture', 24, '2 Years (120 ECTS)', 'Full-time', 'English / Italian', ['September', 'February'], 'EUR', 'Milan Leonardo Campus', 'https://www.polimi.it/en/education/laurea-magistrale-programmes', 'Italian QTI Level 7', 'Recognized Bachelor’s in Architecture and design portfolio review.'],
  ['crs-it-polimi-cs', 'polimi-msc-computer-science-engineering', 'IT', 'it-polimi', 'M.Sc. in Computer Science and Engineering', 'Master', 'Laurea Magistrale (M.Sc.)', 'Computer Science', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['September', 'February'], 'EUR', 'Milan Leonardo Campus', 'https://www.polimi.it/en/education/laurea-magistrale-programmes', 'Italian QTI Level 7', 'Accredited B.Sc. in Computer Engineering, CS, or closely related quantitative discipline.'],
  // Italy - University of Bologna (2)
  ['crs-it-unibo-ai', 'unibo-msc-artificial-intelligence', 'IT', 'it-unibo', 'Second Cycle Degree in Artificial Intelligence', 'Master', 'Laurea Magistrale (M.Sc.)', 'Data Science & AI', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['September'], 'EUR', 'Bologna Main Campus', 'https://corsi.unibo.it/2cycle/ArtificialIntelligence', 'Italian QTI Level 7', 'First-cycle degree in CS, Engineering, Mathematics, or Physics with programming/math ECTS.'],
  ['crs-it-unibo-fin', 'unibo-msc-quantitative-finance', 'IT', 'it-unibo', 'Second Cycle Degree in Quantitative Finance', 'Master', 'Laurea Magistrale (M.Sc.)', 'Finance', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['September'], 'EUR', 'Bologna Main Campus', 'https://corsi.unibo.it/2cycle/QuantitativeFinance', 'Italian QTI Level 7', 'Undergraduate degree in economics, finance, mathematics, or statistics.'],
  // Italy - Sapienza Rome (2)
  ['crs-it-sap-cs', 'sapienza-bsc-applied-computer-science-ai', 'IT', 'it-sapienza', 'B.Sc. in Applied Computer Science and Artificial Intelligence', 'Bachelor', 'Laurea (B.Sc.)', 'Computer Science', 36, '3 Years (180 ECTS)', 'Full-time', 'English', ['September'], 'EUR', 'Città Universitaria (Rome)', 'https://corsidilaurea.uniroma1.it/en', 'Italian QTI Level 6', '12 years of schooling + TOLC-I or SAT mathematics qualification.'],
  ['crs-it-sap-energy', 'sapienza-msc-energy-engineering', 'IT', 'it-sapienza', 'M.Sc. in Energy Engineering', 'Master', 'Laurea Magistrale (M.Sc.)', 'Renewable Energy', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['September'], 'EUR', 'Rome Main Campus', 'https://corsidilaurea.uniroma1.it/en', 'Italian QTI Level 7', 'Recognized Bachelor’s in Mechanical, Energy, or Electrical Engineering.'],

  // Spain - University of Barcelona (2)
  ['crs-es-ub-ds', 'ub-msc-fundamentals-data-science', 'ES', 'es-ub', 'Master’s Degree in Fundamentals of Data Science', 'Master', 'Máster Universitario', 'Data Science & AI', 12, '1 Year (60 ECTS)', 'Full-time', 'English', ['September'], 'EUR', 'Historic Building (Barcelona)', 'https://web.ub.edu/en/web/estudis/w/masteruniversitari-mb80e', 'MECES Level 3', 'Official Bachelor’s in Mathematics, Computer Science, Physics, or Engineering.'],
  ['crs-es-ub-biotech', 'ub-bsc-biomedical-sciences', 'ES', 'es-ub', 'Bachelor’s Degree in Biomedical Sciences', 'Bachelor', 'Grado', 'Biotechnology', 48, '4 Years (240 ECTS)', 'Full-time', 'Spanish / Catalan / English', ['September'], 'EUR', 'Diagonal / Bellvitge Campus', 'https://web.ub.edu/en/web/estudis/', 'MECES Level 2', 'Spanish Selectividad (EBAU) or UNEDasiss credential recognition.'],
  // Spain - UAM Madrid (2)
  ['crs-es-uam-fin', 'uam-msc-quantitative-finance', 'ES', 'es-uam', 'Master’s Degree in Quantitative Finance', 'Master', 'Máster Universitario', 'Finance', 12, '1 Year (60 ECTS)', 'Full-time', 'English', ['September'], 'EUR', 'Cantoblanco Campus (Madrid)', 'https://www.uam.es/uam/en/estudios/posgrado/masteres-oficiales', 'MECES Level 3', 'Official degree in economics, finance, mathematics, or engineering.'],
  ['crs-es-uam-biotech', 'uam-msc-molecular-biosciences', 'ES', 'es-uam', 'Master’s Degree in Molecular Biosciences', 'Master', 'Máster Universitario', 'Biotechnology', 12, '1 Year (60 ECTS)', 'Full-time', 'English / Spanish', ['September'], 'EUR', 'Cantoblanco Campus (Madrid)', 'https://www.uam.es/uam/en/estudios/posgrado/masteres-oficiales', 'MECES Level 3', 'Official Bachelor’s degree in Biology, Biochemistry, or Biotechnology.'],
  // Spain - IE University (2)
  ['crs-es-ie-mba', 'ie-international-mba', 'ES', 'es-ie', 'International MBA', 'Master', 'MBA', 'Business / MBA', 12, '11 Months', 'Full-time', 'English', ['September', 'January'], 'EUR', 'IE Tower (Madrid)', 'https://www.ie.edu/business-school/programs/mba/international-mba/', 'MECES Level 3', 'Accredited bachelor’s degree, GMAT/GRE/ieGAT, and professional work experience.'],
  ['crs-es-ie-law', 'ie-bachelor-of-laws-llb', 'ES', 'es-ie', 'Bachelor of Laws (LL.B.)', 'Bachelor', 'Grado en Derecho (LL.B.)', 'Law', 48, '4 Years (240 ECTS)', 'Full-time', 'English / Bilingual', ['September'], 'EUR', 'Madrid / Segovia', 'https://www.ie.edu/university/studies/academic-programs/bachelor-of-laws/', 'MECES Level 2', 'Secondary school diploma + IE admission test and holistic review.'],

  // Japan - Kyoto University (2)
  ['crs-jp-kyoto-eng', 'kyoto-icp-civil-engineering', 'JP', 'jp-kyoto', 'International Course Program in Civil Engineering (B.Eng.)', 'Bachelor', 'B.Eng.', 'Engineering', 48, '4 Years', 'Full-time', 'English', ['April'], 'JPY', 'Yoshida / Katsura Campus', 'https://www.t.kyoto-u.ac.jp/en/admissions/undergraduate/icp', 'Japanese National Bachelor', '12 years of schooling outside Japan, standardized tests (SAT/IB/A-Level), and interview.'],
  ['crs-jp-kyoto-energy', 'kyoto-master-energy-science', 'JP', 'jp-kyoto', 'Master’s in Socio-Environmental Energy Science (IES)', 'Master', 'M.Sc.', 'Renewable Energy', 24, '2 Years', 'Full-time', 'English', ['October'], 'JPY', 'Yoshida Campus (Kyoto)', 'https://www.energy.kyoto-u.ac.jp/en/admissions/ies/', 'Japanese National Master', '16 years of formal education (Bachelor’s degree) and graduate entrance screening.'],
  // Japan - Institute of Science Tokyo (2)
  ['crs-jp-isct-gsep', 'science-tokyo-gsep-transdisciplinary-engineering', 'JP', 'jp-isct', 'Global Scientists and Engineers Program (GSEP — B.Eng.)', 'Bachelor', 'B.Eng.', 'Engineering', 48, '4 Years', 'Full-time', 'English', ['April'], 'JPY', 'Ookayama Campus (Tokyo)', 'https://admissions.isct.ac.jp/en/013/undergraduate/gsep', 'Japanese National Bachelor', 'Completed 12-year secondary curriculum outside Japan with strong math & science grades.'],
  ['crs-jp-isct-cs', 'science-tokyo-igp-computer-science', 'JP', 'jp-isct', 'International Graduate Program (IGP) — Computer Science', 'Master', 'M.Eng. / M.Sc.', 'Computer Science', 24, '2 Years', 'Full-time', 'English', ['September', 'April'], 'JPY', 'Ookayama / Suzukakedai', 'https://admissions.isct.ac.jp/en/013/graduate/igp', 'Japanese National Master', 'Recognized Bachelor’s degree and faculty consent before IGP filing.'],

  // South Korea - KAIST (2)
  ['crs-kr-kaist-cs', 'kaist-bs-computer-science', 'KR', 'kr-kaist', 'B.S. in School of Computing', 'Bachelor', 'B.S.', 'Computer Science', 48, '4 Years', 'Full-time', 'English', ['March', 'September'], 'KRW', 'Daejeon Main Campus', 'https://cs.kaist.ac.kr/content?menu=39', 'Korean Higher Education Bachelor', 'High school graduation equivalency with strong STEM transcripts.'],
  ['crs-kr-kaist-ai', 'kaist-ms-artificial-intelligence', 'KR', 'kr-kaist', 'M.S. in Kim Jaechul Graduate School of AI', 'Master', 'M.S.', 'Data Science & AI', 24, '2 Years', 'Full-time', 'English', ['March', 'September'], 'KRW', 'Seoul / Daejeon Campus', 'https://gsai.kaist.ac.kr/', 'Korean Higher Education Master', 'Accredited Bachelor’s degree and strong math/computing foundation.'],
  // South Korea - Yonsei University (2)
  ['crs-kr-yonsei-fin', 'yonsei-uic-economics-finance', 'KR', 'kr-yonsei', 'B.A. in Economics (Underwood International College)', 'Bachelor', 'B.A.', 'Finance', 48, '4 Years', 'Full-time', 'English', ['March', 'September'], 'KRW', 'Songdo & Sinchon Campuses', 'https://uic.yonsei.ac.kr/', 'Korean Higher Education Bachelor', '12 years of schooling completed and holistic international evaluation.'],
  ['crs-kr-yonsei-ph', 'yonsei-master-public-health', 'KR', 'kr-yonsei', 'Master of Public Health (MPH — Global Health)', 'Master', 'MPH', 'Public Health', 24, '2 Years', 'Full-time', 'English', ['September'], 'KRW', 'Sinchon Campus (Seoul)', 'https://gsph.yonsei.ac.kr/', 'Korean Higher Education Master', 'Accredited Bachelor’s degree in health, social sciences, or medical field.'],

  // UAE - Khalifa University (2)
  ['crs-ae-ku-ai', 'khalifa-msc-computer-science-ai', 'AE', 'ae-ku', 'M.Sc. in Computer Science (AI & Cybersecurity)', 'Master', 'M.Sc.', 'Data Science & AI', 24, '2 Years', 'Full-time', 'English', ['August', 'January'], 'AED', 'Abu Dhabi Main Campus', 'https://www.ku.ac.ae/academics/graduate-programs', 'QFEmirates Level 9', 'Accredited Bachelor’s in Computer Science or Engineering with min CGPA 3.0/4.0.'],
  ['crs-ae-ku-energy', 'khalifa-bsc-mechanical-engineering', 'AE', 'ae-ku', 'B.Sc. in Mechanical Engineering (Energy Systems)', 'Bachelor', 'B.Sc.', 'Engineering', 48, '4 Years', 'Full-time', 'English', ['August', 'January'], 'AED', 'Abu Dhabi Main Campus', 'https://www.ku.ac.ae/academics/undergraduate-programs', 'QFEmirates Level 7', 'EmSAT / UAE Ministry equivalency high school certificate with Math & Physics.'],
  // UAE - UAEU (2)
  ['crs-ae-uaeu-biotech', 'uaeu-bsc-cellular-molecular-biology', 'AE', 'ae-uaeu', 'B.Sc. in Cellular and Molecular Biology', 'Bachelor', 'B.Sc.', 'Biotechnology', 48, '4 Years', 'Full-time', 'English', ['August', 'January'], 'AED', 'Al Ain Main Campus', 'https://www.uaeu.ac.ae/en/cos/', 'QFEmirates Level 7', 'Recognized high school diploma meeting UAEU STEM track minimums.'],
  ['crs-ae-uaeu-ph', 'uaeu-master-of-public-health', 'AE', 'ae-uaeu', 'Master of Public Health (MPH)', 'Master', 'MPH', 'Public Health', 24, '2 Years', 'Full-time', 'English', ['August'], 'AED', 'Al Ain Campus', 'https://www.uaeu.ac.ae/en/cgs/', 'QFEmirates Level 9', 'Accredited undergraduate degree in health or life sciences with CGPA ≥ 3.0.'],
  // UAE - AUS (2)
  ['crs-ae-aus-arch', 'aus-bachelor-of-architecture', 'AE', 'ae-aus', 'Bachelor of Architecture (B.Arch. — NAAB Accredited)', 'Bachelor', 'B.Arch.', 'Architecture', 60, '5 Years', 'Full-time', 'English', ['August', 'January'], 'AED', 'University City (Sharjah)', 'https://www.aus.edu/caad', 'QFEmirates Level 7', 'Recognized secondary diploma + architecture aptitude & portfolio submission.'],
  ['crs-ae-aus-fin', 'aus-msc-finance', 'AE', 'ae-aus', 'Master of Science in Finance (MSF)', 'Master', 'M.Sc.', 'Finance', 18, '1.5–2 Years', 'Full-time / Part-time', 'English', ['August', 'January'], 'AED', 'University City (Sharjah)', 'https://www.aus.edu/sba', 'QFEmirates Level 9', 'Accredited Bachelor’s degree with quantitative foundation.'],

  // Malaysia - Universiti Malaya (2)
  ['crs-my-um-cs', 'um-bachelor-computer-science-ai', 'MY', 'my-um', 'Bachelor of Computer Science (Artificial Intelligence)', 'Bachelor', 'B.Comp.Sc.', 'Data Science & AI', 42, '3.5 Years', 'Full-time', 'English', ['October', 'March'], 'MYR', 'Kuala Lumpur Main Campus', 'https://fsktm.um.edu.my/', 'MQF Level 6', 'STPM / A-Level / Foundation with strong Mathematics credentials.'],
  ['crs-my-um-mba', 'um-master-of-business-administration', 'MY', 'my-um', 'Master of Business Administration (MBA)', 'Master', 'MBA', 'Business / MBA', 18, '1.5 Years', 'Full-time / Part-time', 'English', ['October', 'March'], 'MYR', 'Kuala Lumpur Main Campus', 'https://fpe.um.edu.my/', 'MQF Level 7', 'Recognized Bachelor’s (min CGPA 3.0) and relevant work experience.'],
  // Malaysia - UPM (2)
  ['crs-my-upm-biotech', 'upm-bsc-biotechnology-honours', 'MY', 'my-upm', 'Bachelor of Science in Biotechnology with Honours', 'Bachelor', 'B.Sc. (Hons)', 'Biotechnology', 48, '4 Years', 'Full-time', 'English', ['October'], 'MYR', 'Serdang Main Campus', 'https://biotech.upm.edu.my/', 'MQF Level 6', 'Senior secondary qualification with Biology, Chemistry, and Mathematics.'],
  ['crs-my-upm-eng', 'upm-master-environmental-engineering', 'MY', 'my-upm', 'Master of Science in Environmental Engineering', 'Master', 'M.Sc.', 'Renewable Energy', 24, '1.5–2 Years', 'Full-time', 'English', ['October', 'March'], 'MYR', 'Serdang Main Campus', 'https://eng.upm.edu.my/', 'MQF Level 7', 'Accredited Bachelor’s degree in Engineering or Environmental Sciences.'],
  // Malaysia - Taylor's University (2)
  ['crs-my-tay-arch', 'taylors-bsc-architecture-honours', 'MY', 'my-taylors', 'Bachelor of Science (Hons) in Architecture', 'Bachelor', 'B.Sc. (Hons)', 'Architecture', 36, '3 Years', 'Full-time', 'English', ['March', 'August'], 'MYR', 'Lakeside Campus (Subang Jaya)', 'https://university.taylors.edu.my/en/study/undergraduate/architecture.html', 'MQF Level 6', 'A-Level / STPM / Foundation equivalent and design portfolio.'],
  ['crs-my-tay-fin', 'taylors-bachelor-finance-economics', 'MY', 'my-taylors', 'Bachelor of Finance and Economics (Honours)', 'Bachelor', 'B.Fin.Econ. (Hons)', 'Finance', 36, '3 Years', 'Full-time', 'English', ['March', 'August'], 'MYR', 'Lakeside Campus (Subang Jaya)', 'https://university.taylors.edu.my/en/study/undergraduate/business.html', 'MQF Level 6', 'Pre-university qualification with credit in Mathematics.'],

  // China - Tsinghua University (2)
  ['crs-cn-tsinghua-arch', 'tsinghua-master-architecture-english', 'CN', 'cn-tsinghua', 'Master of Architecture (English Program — EPMA)', 'Master', 'M.Arch.', 'Architecture', 24, '2 Years', 'Full-time', 'English', ['September'], 'CNY', 'Tsinghua Campus (Beijing)', 'https://www.tsinghua.edu.cn/en/Admissions/Graduate.htm', 'Chinese Master Degree', 'Bachelor’s in Architecture or Urban Design plus architectural portfolio.'],
  ['crs-cn-tsinghua-ai', 'tsinghua-meng-advanced-computing', 'CN', 'cn-tsinghua', 'Master of Engineering in Advanced Computing', 'Master', 'M.Eng.', 'Computer Science', 24, '2 Years', 'Full-time', 'English', ['September'], 'CNY', 'Tsinghua Campus (Beijing)', 'https://www.tsinghua.edu.cn/en/Admissions/Graduate.htm', 'Chinese Master Degree', 'Recognized Bachelor’s in CS, EE, or related STEM field.'],
  // China - Peking University (2)
  ['crs-cn-pku-mba', 'pku-guanghua-mba', 'CN', 'cn-pku', 'Guanghua Global MBA', 'Master', 'MBA', 'Business / MBA', 24, '2 Years', 'Full-time', 'English', ['September'], 'CNY', 'Yanyuan Campus (Beijing)', 'https://en.gsm.pku.edu.cn/mba/', 'Chinese Master Degree', 'Accredited Bachelor’s degree, GMAT/GRE, and competitive professional experience.'],
  ['crs-cn-pku-ph', 'pku-mph-global-health', 'CN', 'cn-pku', 'Master of Public Health (International MPH)', 'Master', 'MPH', 'Public Health', 24, '2 Years', 'Full-time', 'English', ['September'], 'CNY', 'PKU Health Science Center (Beijing)', 'https://sph.pku.edu.cn/en/', 'Chinese Master Degree', 'Bachelor’s degree in medicine, public health, or life/social sciences.'],
  // China - Fudan University (2)
  ['crs-cn-fudan-ds', 'fudan-master-data-science', 'CN', 'cn-fudan', 'Master in Big Data & Artificial Intelligence', 'Master', 'M.Sc.', 'Data Science & AI', 24, '2 Years', 'Full-time', 'English / Chinese', ['September'], 'CNY', 'Zhangjiang / Handan Campus', 'https://iso.fudan.edu.cn/isoenglish/', 'Chinese Master Degree', 'Undergraduate degree in statistics, mathematics, or computer science.'],
  ['crs-cn-fudan-law', 'fudan-llm-chinese-business-law', 'CN', 'cn-fudan', 'LL.M. in Chinese Business Law', 'Master', 'LL.M.', 'Law', 24, '2 Years', 'Full-time', 'English', ['September'], 'CNY', 'Jiangwan Campus (Shanghai)', 'https://law.fudan.edu.cn/en/', 'Chinese Master Degree', 'Recognized LLB or equivalent undergraduate degree in law or social sciences.'],

  // Russia - MSU (2)
  ['crs-ru-msu-cs', 'msu-master-computational-mathematics-cybernetics', 'RU', 'ru-msu', 'Master in Applied Mathematics & Computer Science', 'Master', 'M.Sc.', 'Computer Science', 24, '2 Years', 'Full-time', 'Russian / English', ['September'], 'RUB', 'Sparrow Hills Campus (Moscow)', 'https://msu.ru/en/admissions/', 'Russian Federal Master', 'Recognized Bachelor’s degree in mathematics or computer science + entrance exam.'],
  ['crs-ru-msu-biotech', 'msu-master-biotechnology', 'RU', 'ru-msu', 'Master in Biotechnology', 'Master', 'M.Sc.', 'Biotechnology', 24, '2 Years', 'Full-time', 'Russian / English', ['September'], 'RUB', 'Sparrow Hills Campus (Moscow)', 'https://msu.ru/en/admissions/', 'Russian Federal Master', 'Bachelor’s degree in biology, chemistry, or bioengineering.'],
  // Russia - HSE University (2)
  ['crs-ru-hse-ds', 'hse-msc-data-science', 'RU', 'ru-hse', 'Master of Science in Data Science (Online / Campus)', 'Master', 'M.Sc.', 'Data Science & AI', 24, '2 Years', 'Full-time', 'English', ['September'], 'RUB', 'Moscow Main Campus', 'https://www.hse.ru/en/ma/datascience/', 'Russian Federal Master', 'Bachelor’s degree plus portfolio/mathematics screening.'],
  ['crs-ru-hse-fin', 'hse-msc-financial-economics', 'RU', 'ru-hse', 'Master of Science in Financial Economics (ICEF)', 'Master', 'M.Sc.', 'Finance', 24, '2 Years', 'Full-time', 'English', ['September'], 'RUB', 'Pokrovsky Boulevard Campus (Moscow)', 'https://www.hse.ru/en/ma/fin/', 'Russian Federal Master', 'Recognized Bachelor’s degree in economics, finance, or STEM + GRE/GMAT/exam.'],
  // Russia - ITMO University (2)
  ['crs-ru-itmo-cs', 'itmo-msc-machine-learning-data-analysis', 'RU', 'ru-itmo', 'M.Sc. in Big Data & Machine Learning', 'Master', 'M.Sc.', 'Data Science & AI', 24, '2 Years', 'Full-time', 'English', ['September'], 'RUB', 'Kronverksky Campus (Saint Petersburg)', 'https://abit.itmo.ru/en/', 'Russian Federal Master', 'Bachelor’s degree in IT, computer science, or applied math.'],
  ['crs-ru-itmo-biotech', 'itmo-msc-food-biotechnology', 'RU', 'ru-itmo', 'M.Sc. in Molecular Robotics & Biosensor Systems', 'Master', 'M.Sc.', 'Biotechnology', 24, '2 Years', 'Full-time', 'English', ['September'], 'RUB', 'Lomonosova Campus (Saint Petersburg)', 'https://abit.itmo.ru/en/', 'Russian Federal Master', 'Bachelor’s degree in chemistry, biology, or biomedical engineering.'],

  // Sweden - Lund University (2)
  ['crs-se-lund-ren', 'lund-msc-sustainable-energy-engineering', 'SE', 'se-lund', 'M.Sc. in Sustainable Energy Engineering', 'Master', 'M.Sc.', 'Renewable Energy', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['August'], 'SEK', 'LTH Campus (Lund)', 'https://www.lunduniversity.lu.se/lubas/i-uoh-lu-TAENE', 'Swedish QF Level 7', 'B.Sc. in Mechanical, Chemical, or Energy Engineering via Universityadmissions.se.', 'Tuition-free for EU/EEA/Swiss citizens; check Lund non-EU fee schedule'],
  ['crs-se-lund-ph', 'lund-mph-public-health', 'SE', 'se-lund', 'Master of Medical Science in Public Health', 'Master', 'M.Med.Sc.', 'Public Health', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['August'], 'SEK', 'Lund / Malmö Campus', 'https://www.lunduniversity.lu.se/lubas/i-uoh-lu-MAFHA', 'Swedish QF Level 7', 'Bachelor’s degree in medicine, health sciences, or social sciences.', 'Tuition-free for EU/EEA/Swiss citizens; check Lund non-EU fee schedule'],
  // Sweden - Uppsala University (2)
  ['crs-se-uppsala-cs', 'uppsala-msc-computer-science', 'SE', 'se-uppsala', 'M.Sc. in Computer Science', 'Master', 'M.Sc.', 'Computer Science', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['August'], 'SEK', 'Ångström Laboratory (Uppsala)', 'https://www.uu.se/en/study/programme/masters-programme-computer-science', 'Swedish QF Level 7', 'B.Sc. including min 90 ECTS in Computer Science and 30 ECTS in Mathematics.', 'Tuition-free for EU/EEA/Swiss citizens; check Uppsala non-EU fee schedule'],
  ['crs-se-uppsala-law', 'uppsala-llm-investment-treaty-arbitration', 'SE', 'se-uppsala', 'LL.M. in Investment Treaty Arbitration', 'Master', 'LL.M.', 'Law', 12, '1 Year (60 ECTS)', 'Full-time', 'English', ['August'], 'SEK', 'Uppsala Law Faculty', 'https://www.uu.se/en/study/programme/masters-programme-investment-treaty-arbitration', 'Swedish QF Level 7', 'LL.B. or equivalent degree of at least 180 ECTS in Law.', 'Tuition-free for EU/EEA/Swiss citizens; check Uppsala non-EU fee schedule'],

  // Switzerland - EPFL (2)
  ['crs-ch-epfl-ai', 'epfl-msc-data-science', 'CH', 'ch-epfl', 'M.Sc. in Data Science', 'Master', 'M.Sc.', 'Data Science & AI', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['September'], 'CHF', 'Lausanne Campus', 'https://www.epfl.ch/education/master/programs/data-science/', 'NQF CH-HS Level 7', 'Bachelor’s degree in Computer Science, Communication Systems, or Mathematics.'],
  ['crs-ch-epfl-eng', 'epfl-msc-robotics', 'CH', 'ch-epfl', 'M.Sc. in Robotics', 'Master', 'M.Sc.', 'Engineering', 24, '2 Years (120 ECTS)', 'Full-time', 'English', ['September'], 'CHF', 'Lausanne Campus', 'https://www.epfl.ch/education/master/programs/robotics/', 'NQF CH-HS Level 7', 'Bachelor’s degree in Microengineering, Mechanical, or Electrical Engineering.'],
  // Switzerland - University of Zurich (2)
  ['crs-ch-uzh-fin', 'uzh-msc-quantitative-finance', 'CH', 'ch-uzh', 'M.Sc. UZH ETH in Quantitative Finance', 'Master', 'M.Sc.', 'Finance', 18, '3 Semesters (90 ECTS)', 'Full-time', 'English', ['September'], 'CHF', 'Zurich Main Campus', 'https://www.msfinance.ch/', 'NQF CH-HS Level 7', 'Bachelor’s degree in Finance, Economics, Mathematics, or Physics + GRE/GMAT.'],
  ['crs-ch-uzh-biotech', 'uzh-msc-biochemistry', 'CH', 'ch-uzh', 'M.Sc. in Biochemistry', 'Master', 'M.Sc.', 'Biotechnology', 18, '3 Semesters (90 ECTS)', 'Full-time', 'English', ['September', 'February'], 'CHF', 'Irchel Science Campus (Zurich)', 'https://www.degrees.uzh.ch/en/master/50000008/50000008', 'NQF CH-HS Level 7', 'Recognized Bachelor’s in Biochemistry, Chemistry, or Molecular Biology.'],
];

const BASE_VERIFIED_COURSES: CourseRecord[] = [
  ...SEEDS,
  ...TIER_2_COURSE_SEEDS,
  ...TIER_2_BATCH_2_COURSE_SEEDS,
  ...TIER_2_BATCH_3_COURSE_SEEDS,
  ...TIER_2_BATCH_4_COURSE_SEEDS,
  ...TIER_2_BATCH_5_COURSE_SEEDS,
].map(
  ([
    id,
    slug,
    countryId,
    institutionId,
    title,
    degreeLevel,
    awardType,
    fieldOfStudy,
    durationMonths,
    durationLabel,
    studyMode,
    instructionLanguage,
    intakes,
    currency,
    campusName,
    officialCourseUrl,
    qualificationFrameworkLevel,
    academicEligibility,
    domesticFeeNote,
  ]) => ({
    id,
    slug,
    countryId,
    institutionId,
    title,
    degreeLevel,
    awardType,
    fieldOfStudy,
    durationMonths,
    durationLabel,
    studyMode,
    instructionLanguage,
    intakes,
    domesticFee: domesticFeeNote ?? 'Check Official Fee Schedule',
    internationalFee: 'Check Official Fee Schedule',
    currency,
    academicYear: '2026/2027',
    englishRequirements:
      'Programme-specific (IELTS / TOEFL / PTE / Duolingo) — verify exact score thresholds on official page',
    academicEligibility,
    qualificationFrameworkLevel,
    campusName,
    officialCourseUrl,
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: TIER_2_BATCH_3_COURSE_IDS.has(id)
      ? '2026-12-09'
      : TIER_2_COURSE_IDS.has(id)
        ? '2026-12-06'
        : '2026-11-20',
  })
);

export const VERIFIED_COURSES: CourseRecord[] = [
  ...BASE_VERIFIED_COURSES,
  ...GSC_PRIORITY_COURSES,
];

export const COURSES_BY_SLUG: Record<string, CourseRecord> = Object.fromEntries(
  VERIFIED_COURSES.map((c) => [c.slug, c])
);
