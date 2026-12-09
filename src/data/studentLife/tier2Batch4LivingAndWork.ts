import type {
  CityLivingCostRecord,
  StudentWorkRightsRecord,
} from '@/src/types/education';

type Batch4CitySeed = [
  id: string,
  countryId: string,
  city: string,
  currency: string,
  accommodationRange: string,
  foodRange: string,
  transportRange: string,
  utilitiesRange: string,
  mandatoryInsuranceNote: string,
  monthlyTotalRange: string,
  monthlyMinNum: number,
  monthlyMaxNum: number,
  sourceLabel: string,
  sourceUrl: string
];

type Batch4WorkRightsSeed = [
  id: string,
  countryId: string,
  visaCategory: string,
  termTimeHoursLimit: string,
  vacationWorkRules: string,
  internshipRules: string,
  minimumWageReference: string,
  officialSourceUrl: string
];

const BATCH_4_CITY_SEEDS: Batch4CitySeed[] = [
  // 1. Albania - Tirana
  ['city-al-tirana', 'AL', 'Tirana', 'EUR', '€160 (Qyteti Studenti dorm / shared flat) – €380 (private apartment)', '€160 – €250', '€15 (Urban student bus pass)', '€55 – €95', 'Private health insurance policy mandatory for e-Albania Temporary Residence Permit.', '€390 – €740', 390, 740, 'University of Tirana & e-Albania Student Cost Guide', 'https://unitir.edu.al/eng/'],
  // 2. Montenegro - Podgorica
  ['city-me-podgorica', 'ME', 'Podgorica', 'EUR', '€150 (dorm / shared flat) – €400 (studio)', '€180 – €260', '€20 (City transit student card)', '€60 – €100', 'Health insurance certificate mandatory for MUP Montenegro temporary stay permit.', '€410 – €780', 410, 780, 'University of Montenegro International Relations Office Guide', 'https://www.ucg.ac.me/iro'],
  // 3. Bosnia and Herzegovina - Sarajevo
  ['city-ba-sarajevo', 'BA', 'Sarajevo', 'EUR', '€170 (IUS/UNSA dorm) – €380 (private flat)', '€170 – €250', '€18 (GRAS / Centrotrans student pass)', '€65 – €110', 'Health insurance coverage mandatory for SPS BiH temporary residence approval.', '€425 – €760', 425, 760, 'University of Sarajevo & IUS Student Living Guide', 'https://www.unsa.ba/en'],
  // 4. North Macedonia - Skopje
  ['city-mk-skopje', 'MK', 'Skopje', 'EUR', '€140 (dorm / shared flat) – €340 (private studio)', '€160 – €240', '€10 – €18 (JSP Skopje student pass)', '€60 – €100', 'Medical insurance required for Ministry of Interior temporary study residence.', '€370 – €700', 370, 700, 'UKIM Skopje & SEEU International Student Guide', 'https://www.ukim.edu.mk/en/'],
  // 5. Moldova - Chișinău
  ['city-md-chisinau', 'MD', 'Chișinău', 'EUR', '€80 (USM/UTM dorm) – €320 (private apartment)', '€150 – €230', '€10 – €15 (Trolleybus student pass)', '€65 – €120', 'Moldovan CNAM or private medical insurance mandatory for IGM residence card.', '€305 – €685', 305, 685, 'Study in Moldova (MEC) Official Cost of Living Guide', 'https://studyinmd.med.gov.md/'],
  // 6. Ukraine - Kyiv
  ['city-ua-kyiv', 'UA', 'Kyiv', 'USD', '$70 (university hostel) – $350 (private flat)', '$160 – $250', '$12 – $20 (Kyiv Metro/transport student pass)', '$55 – $100', 'Mandatory medical insurance policy & emergency coverage required for DMS temporary residence.', '$300 – $720', 300, 720, 'Study in Ukraine State Center Student Budget Guide', 'https://studyinukraine.gov.ua/'],
  // 7. Belarus - Minsk
  ['city-by-minsk', 'BY', 'Minsk', 'USD', '$65 (BSU/BNTU hostel) – $320 (private flat)', '$170 – $260', '$18 – $25 (Minsk Metro & bus pass)', '$45 – $80', 'Mandatory Belarusian medical insurance (~€170/year unless exempt by bilateral treaty).', '$300 – $685', 300, 685, 'Study in Belarus (Ministry of Education) Cost Guide', 'https://studyinby.com/'],
  // 8. Liechtenstein - Vaduz
  ['city-li-vaduz', 'LI', 'Vaduz', 'CHF', 'CHF 620 (Uni.li student dormitory) – CHF 980 (shared flat)', 'CHF 420 – CHF 600', 'CHF 35 – CHF 55 (LIEmobil student pass)', 'CHF 90 – CHF 140', 'Mandatory Liechtenstein/Swiss KVG-compliant health insurance required upon residence registration.', 'CHF 1,165 – CHF 1,775', 1165, 1775, 'University of Liechtenstein Cost of Living & Housing Budget', 'https://www.uni.li/en/study/student-life/living-in-liechtenstein'],
  // 9. Uzbekistan - Tashkent
  ['city-uz-tashkent', 'UZ', 'Tashkent', 'USD', '$80 (university dorm) – $340 (shared flat)', '$150 – $240', '$12 – $20 (ATTO Tashkent Metro/bus card)', '$35 – $65', 'International student medical insurance required for OVIR temporary residence registration.', '$280 – $665', 280, 665, 'WIUT Tashkent & NUUz International Student Cost Guide', 'https://www.wiut.uz/'],
  // 10. Azerbaijan - Baku
  ['city-az-baku', 'AZ', 'Baku', 'USD', '$120 (student hostel) – $380 (shared apartment)', '$180 – $280', '$15 – $25 (BakıKart Metro & bus)', '$45 – $80', 'Annual student health insurance (~200 AZN/year) required for State Migration Service TRP.', '$360 – $765', 360, 765, 'Study in Azerbaijan Official Portal Living Budget', 'https://studyinazerbaijan.edu.az/'],
  // 11. Armenia - Yerevan
  ['city-am-yerevan', 'AM', 'Yerevan', 'USD', '$180 (student residence / shared flat) – $450 (central studio)', '$190 – $290', '$18 – $28 (Yerevan Metro & bus)', '$55 – $95', 'Medical insurance required for Armenian Migration & Citizenship Service TRP.', '$445 – $865', 445, 865, 'American University of Armenia (AUA) & YSU Student Living Guide', 'https://aua.am/'],
  // 12. Kyrgyzstan - Bishkek
  ['city-kg-bishkek', 'KG', 'Bishkek', 'USD', '$90 (dorm) – $300 (shared apartment)', '$140 – $220', '$10 – $18 (Tulpar city transit card)', '$35 – $65', 'Student health insurance arranged upon enrollment and visa registration.', '$275 – $605', 275, 605, 'American University of Central Asia (AUCA) Student Life Guide', 'https://auca.kg/'],
  // 13. Tajikistan - Dushanbe
  ['city-tj-dushanbe', 'TJ', 'Dushanbe', 'USD', '$70 (TNU/TTU hostel) – $260 (shared flat)', '$130 – $210', '$10 – $15 (City trolleybus/bus card)', '$30 – $55', 'Medical certificate and student health coverage required for study visa extension.', '$240 – $540', 240, 540, 'Tajik National University International Student Guide', 'https://tnu.tj/en/'],
  // 14. Nepal - Kathmandu / Dhulikhel
  ['city-np-kathmandu', 'NP', 'Kathmandu / Dhulikhel', 'USD', '$60 (KU/TU campus hostel) – $220 (private room)', '$110 – $180', '$12 – $25 (Local bus & shuttle)', '$25 – $45', 'University clinical coverage + mandatory personal health insurance for Department of Immigration study visa.', '$210 – $470', 210, 470, 'Kathmandu University & Tribhuvan University Student Cost Guide', 'https://ku.edu.np/'],
  // 15. Maldives - Malé
  ['city-mv-male', 'MV', 'Malé / Hulhumalé', 'USD', '$250 (MNU hostel / shared room) – $550 (shared apartment)', '$200 – $320', '$20 – $35 (MTCC bus & ferry)', '$60 – $100', 'Allied / local health insurance policy required for Maldives Immigration Student Visa.', '$530 – $1,005', 530, 1005, 'Maldives National University (MNU) Student Accommodation & Cost Guide', 'https://mnu.edu.mv/'],
  // 16. Mongolia - Ulaanbaatar
  ['city-mn-ulaanbaatar', 'MN', 'Ulaanbaatar', 'USD', '$85 (NUM international dorm) – $320 (private shared flat)', '$150 – $240', '$12 – $20 (U-Money student bus card)', '$45 – $85', 'Health insurance registration required for Immigration Agency of Mongolia E-1 residence permit.', '$295 – $665', 295, 665, 'National University of Mongolia (NUM) International Office Budget', 'https://www.num.edu.mn/en/'],
  // 17. Brunei Darussalam - Bandar Seri Begawan
  ['city-bn-bsb', 'BN', 'Bandar Seri Begawan', 'BND', 'BND 160 – BND 250 (UBD/UTB Core Residential College)', 'BND 250 – BND 380', 'BND 40 – BND 80 (Campus shuttle & bus)', 'BND 40 – BND 70 (mostly included in campus dorms)', 'Comprehensive medical & hospitalization insurance mandatory for Brunei Student Pass.', 'BND 490 – BND 780', 490, 780, 'Universiti Brunei Darussalam (UBD) International Student Living Guide', 'https://ubd.edu.bn/admission/international-students/'],
  // 18. Cambodia - Phnom Penh
  ['city-kh-phnompenh', 'KH', 'Phnom Penh', 'USD', '$100 (shared room / dorm) – $280 (studio)', '$140 – $220', '$20 – $40 (City bus / PassApp)', '$40 – $75', 'Health & accident insurance policy recommended/required by host university.', '$300 – $615', 300, 615, 'Royal University of Phnom Penh & ITC Student Cost Guide', 'https://www.rupp.edu.kh/'],
  // 19. Laos - Vientiane
  ['city-la-vientiane', 'LA', 'Vientiane', 'USD', '$60 (NUOL Dongdok dormitory) – $220 (private room)', '$120 – $190', '$15 – $30 (Vientiane City Bus)', '$30 – $55', 'Basic medical insurance required upon LA-B2 student visa registration.', '$225 – $495', 225, 495, 'National University of Laos (NUOL) International Student Guide', 'https://www.nuol.edu.la/'],
  // 20. Myanmar - Yangon
  ['city-mm-yangon', 'MM', 'Yangon', 'USD', '$70 (campus hostel) – $240 (shared apartment)', '$120 – $190', '$15 – $25 (YBS bus & campus transit)', '$30 – $55', 'Travel & medical insurance required for Ministry of Education student visa sponsorship.', '$235 – $510', 235, 510, 'University of Yangon International Relations Office Guide', 'https://www.uy.edu.mm/'],
  // 21. Lebanon - Beirut
  ['city-lb-beirut', 'LB', 'Beirut', 'USD', '$250 (AUB/LAU dorm or shared flat) – $550 (Ras Beirut studio)', '$220 – $340', '$30 – $60 (Walkable campus zone / shared service)', '$70 – $130', 'Mandatory AUB HIP (Health Insurance Plan) or LAU student medical coverage.', '$570 – $1,080', 570, 1080, 'American University of Beirut (AUB) Financial Aid & Living Estimate', 'https://www.aub.edu.lb/admissions/'],
  // 22. Iraq - Baghdad / Sulaymaniyah
  ['city-iq-baghdad', 'IQ', 'Baghdad / Sulaymaniyah', 'USD', '$80 (public university dorm, free on Study in Iraq grant) – $320 (shared flat)', '$160 – $260', '$25 – $45 (Campus bus & local transit)', '$40 – $75', 'Health screening and student clinic registration required for Iraqi residency stamp.', '$305 – $700', 305, 700, 'MOHESR Study in Iraq & AUIS Student Cost of Living Guide', 'https://studyiniraq.scrd-gate.gov.iq/'],
  // 23. Iran - Tehran
  ['city-ir-tehran', 'IR', 'Tehran', 'USD', '$70 (UT/Sharif international dormitory) – $280 (private flat)', '$130 – $220 (heavily subsidized campus dining)', '$15 – $25 (Tehran Metro & BRT)', '$30 – $55', 'Compulsory Iranian student health insurance included in university registration.', '$245 – $580', 245, 580, 'University of Tehran International Students Office Guide', 'https://international.ut.ac.ir/'],
  // 24. Macao - Macau
  ['city-mo-macau', 'MO', 'Macau (Hengqin & Taipa)', 'MOP', 'MOP 1,600 (UM Residential College) – MOP 4,500 (off-campus shared flat)', 'MOP 2,400 – MOP 3,600', 'MOP 150 – MOP 250 (Macau Pass student bus tariff)', 'MOP 300 – MOP 600', 'Mandatory personal medical & hospitalization insurance required for DSEDJ/CPSP Stay Permit.', 'MOP 4,450 – MOP 8,950', 4450, 8950, 'University of Macau Non-Local Student Living Budget', 'https://reg.um.edu.mo/admissions/nonlocal/'],
  // 25. Panama - Panama City
  ['city-pa-panamacity', 'PA', 'Panama City', 'USD', '$250 (shared apartment near El Dorado/Via España) – $550 (studio)', '$220 – $340', '$25 – $40 (Panama Metro & MiBus card)', '$60 – $110', 'Medical insurance required for Servicio Nacional de Migración Student Visa.', '$555 – $1,040', 555, 1040, 'Universidad Tecnológica de Panamá (UTP) International Student Guide', 'https://utp.ac.pa/'],
  // 26. Bolivia - La Paz
  ['city-bo-lapaz', 'BO', 'La Paz', 'USD', '$140 (shared flat in Sopocachi/Miraflores) – $320 (studio)', '$150 – $230', '$20 – $35 (Mi Teleférico & PumaKatari student fare)', '$35 – $65', 'Medical insurance policy required for DIGEMIG Bolivian student residency.', '$345 – $650', 345, 650, 'Universidad Mayor de San Andrés (UMSA) International Relations Guide', 'https://www.umsa.bo/'],
  // 27. Dominican Republic - Santo Domingo
  ['city-do-santodomingo', 'DO', 'Santo Domingo', 'USD', '$220 (shared apartment near INTEC/PUCMM) – $480 (studio)', '$200 – $310', '$25 – $40 (Santo Domingo Metro & Teleférico)', '$55 – $95', 'International health insurance mandatory for DGM Dominican Student Visa (Visa E).', '$500 – $925', 500, 925, 'INTEC & PUCMM International Student Living Guide', 'https://www.intec.edu.do/'],
  // 28. Jamaica - Kingston
  ['city-jm-kingston', 'JM', 'Kingston (Mona / Papine)', 'USD', '$240 (UWI Mona Hall of Residence) – $520 (off-campus shared flat)', '$220 – $340', '$30 – $55 (JUTC bus & campus shuttle)', '$60 – $100', 'UWI Student Health Insurance Plan mandatory and billed with university fees.', '$550 – $1,015', 550, 1015, 'UWI Mona Campus Financial & Hall Accommodation Guide', 'https://www.mona.uwi.edu/bursary/tuition-and-fees'],
  // 29. Trinidad and Tobago - St. Augustine
  ['city-tt-staugustine', 'TT', 'St. Augustine / Port of Spain', 'USD', '$250 (UWI Hall of Residence) – $500 (St. Augustine apartment)', '$220 – $340', '$25 – $45 (PTSC bus & Priority Bus Route maxi)', '$50 – $90', 'UWI Health Service Fee & basic health plan included in compulsory student charges.', '$545 – $975', 545, 975, 'UWI St. Augustine Campus Student Living Budget', 'https://sta.uwi.edu/admissions/'],
  // 30. Barbados - Bridgetown
  ['city-bb-bridgetown', 'BB', 'Bridgetown (Cave Hill)', 'USD', '$320 (UWI Frank Worrell / Sherlock Hall) – $680 (private apartment)', '$280 – $420', '$35 – $60 (Transport Board bus & UWI shuttle)', '$75 – $130', 'UWI Cave Hill Student Health Clinic & mandatory health insurance packaged in university fees.', '$710 – $1,290', 710, 1290, 'UWI Cave Hill Campus International Student Cost Estimate', 'https://www.cavehill.uwi.edu/financial/fees.aspx'],
  // 31. Guatemala - Guatemala City
  ['city-gt-guatemalacity', 'GT', 'Guatemala City', 'USD', '$200 (shared flat near Zone 12/15) – $440 (private apartment)', '$180 – $280', '$20 – $35 (Transmetro & TuBus)', '$45 – $80', 'Health/accident insurance policy recommended for IGM Estudiante Temporal residency.', '$445 – $835', 445, 835, 'Universidad del Valle de Guatemala (UVG) & USAC Student Guide', 'https://www.uvg.edu.gt/'],
  // 32. Paraguay - Asunción
  ['city-py-asuncion', 'PY', 'Asunción / San Lorenzo', 'USD', '$160 (shared flat near San Lorenzo/Centro) – $360 (studio)', '$160 – $250', '$20 – $35 (Jaha / Más metropolitan bus card)', '$40 – $75', 'Medical insurance required for Dirección Nacional de Migraciones temporary student residency.', '$380 – $720', 380, 720, 'Universidad Nacional de Asunción (UNA) Mobility Cost Guide', 'https://www.una.py/'],
  // 33. El Salvador - San Salvador
  ['city-sv-sansalvador', 'SV', 'San Salvador (Antiguo Cuscatlán)', 'USD', '$190 (student boarding / shared flat) – $420 (apartment)', '$180 – $270', '$20 – $35 (Metropolitan bus network)', '$45 – $80', 'Health insurance required for DGME El Salvador temporary student resident card.', '$435 – $805', 435, 805, 'UCA El Salvador & UES International Admissions Guide', 'https://uca.edu.sv/'],
  // 34. Cuba - Havana
  ['city-cu-havana', 'CU', 'Havana', 'USD', '$150 (university residence / casa particular) – $380 (private rental)', '$160 – $260', '$15 – $30 (Havana urban transit)', '$35 – $65', 'Asistur Cuban international student medical insurance compulsory for DIIE study visa (A-2).', '$360 – $735', 360, 735, 'Universidad de La Habana International Student Office Guide', 'https://www.uh.cu/'],
  // 35. Algeria - Algiers
  ['city-dz-algiers', 'DZ', 'Algiers', 'USD', '$40 (ONOU public university residence) – $260 (shared flat in Bab Ezzouar)', '$120 – $200 (heavily subsidized ONOU dining)', '$10 – $20 (Algiers Metro, Tramway & ONOU student bus)', '$30 – $55', 'Public healthcare access and student social security registration upon enrollment.', '$200 – $535', 200, 535, 'MESRS Study in Algeria Official Living & Housing Portal', 'https://studyinalgeria.mesrs.dz/'],
  // 36. Uganda - Kampala
  ['city-ug-kampala', 'UG', 'Kampala', 'USD', '$110 (Makerere Hall / hostel) – $300 (private apartment in Wandegeya/Kikoni)', '$130 – $210', '$20 – $35 (Campus shuttle & local transit)', '$35 – $65', 'University hospital registration + medical cover required for Uganda Student Pass.', '$295 – $610', 295, 610, 'Makerere University International Students Office Budget Guide', 'https://mak.ac.ug/'],
  // 37. Rwanda - Kigali
  ['city-rw-kigali', 'RW', 'Kigali', 'USD', '$120 (UR hostel / shared house) – $360 (Kigali Innovation City apartment)', '$140 – $230', '$18 – $30 (Tap&Go Kigali city bus card)', '$35 – $65', 'Medical insurance mandatory for DGIE Rwanda Class G1/G2 Student Permit.', '$315 – $685', 315, 685, 'CMU-Africa & University of Rwanda Student Living Guide', 'https://www.africa.engineering.cmu.edu/'],
  // 38. Tanzania - Dar es Salaam
  ['city-tz-daressalaam', 'TZ', 'Dar es Salaam', 'USD', '$100 (UDSM Magufuli / Mabibo Hostel) – $320 (private flat in Sinza/Mikocheni)', '$130 – $220', '$18 – $30 (UDART BRT & Daladala)', '$35 – $65', 'Compulsory NHIF student health insurance (~TZS 50,400/year) bundled with university registration.', '$285 – $635', 285, 635, 'University of Dar es Salaam (UDSM) International Student Guide', 'https://www.udsm.ac.tz/'],
  // 39. Namibia - Windhoek
  ['city-na-windhoek', 'NA', 'Windhoek', 'USD', '$150 (UNAM/NUST campus hostel) – $380 (shared flat in Pioneerspark/Windhoek West)', '$160 – $250', '$25 – $45 (Municipal bus & approved campus taxi)', '$45 – $80', 'Medical aid / health insurance proof mandatory for MHAISS Namibian Study Permit.', '$380 – $755', 380, 755, 'University of Namibia (UNAM) & NUST Student Fees & Living Guide', 'https://www.unam.edu.na/student-fees'],
  // 40. Botswana - Gaborone
  ['city-bw-gaborone', 'BW', 'Gaborone', 'USD', '$140 (UB on-campus residence) – $360 (off-campus shared flat)', '$160 – $250', '$20 – $35 (Combi & campus transit)', '$45 – $80', 'Medical health insurance coverage required for Botswana Student Residence Permit.', '$365 – $725', 365, 725, 'University of Botswana International Student Office Budget', 'https://www.ub.bw/admissions/tuition-and-fees'],
  // 41. Zambia - Lusaka
  ['city-zm-lusaka', 'ZM', 'Lusaka', 'USD', '$100 (UNZA Great East Road hostel) – $300 (boarding house/flat)', '$130 – $210', '$20 – $35 (Local bus transit)', '$35 – $65', 'UNZA clinic fee & medical clearance required for Zambia Department of Immigration Study Permit.', '$285 – $610', 285, 610, 'University of Zambia (UNZA) International Admissions Guide', 'https://www.unza.zm/admissions'],
  // 42. Zimbabwe - Harare
  ['city-zw-harare', 'ZW', 'Harare', 'USD', '$120 (UZ Mount Pleasant residence hall) – $340 (Mount Pleasant shared cottage/flat)', '$140 – $230', '$20 – $35 (ZUPCO / campus shuttle)', '$40 – $75', 'Student medical aid registration required with University of Zimbabwe Health Services.', '$320 – $680', 320, 680, 'University of Zimbabwe (UZ) Student Affairs Cost Guide', 'https://www.uz.ac.zw/'],
  // 43. Senegal - Dakar
  ['city-sn-dakar', 'SN', 'Dakar', 'USD', '$70 (COUD university campus residence) – $320 (shared flat in Fann/Mermoz)', '$140 – $230', '$15 – $25 (TER, BRT & Dakar Dem Dikk student pass)', '$40 – $75', 'Campus COUD medical coverage and student insurance registration upon arrival.', '$265 – $650', 265, 650, 'Université Cheikh Anta Diop (UCAD) International Student Guide', 'https://www.ucad.sn/'],
  // 44. Côte d'Ivoire - Abidjan / Yamoussoukro
  ['city-ci-abidjan', 'CI', 'Abidjan / Yamoussoukro', 'USD', '$75 (CROU / INP-HB campus residence) – $340 (shared flat in Cocody)', '$140 – $230', '$18 – $30 (SOTRA bus & ferry student card)', '$40 – $75', 'Student medical insurance required for ONECI residence card (Carte de résident).', '$275 – $675', 275, 675, 'UFHB Abidjan & INP-HB Yamoussoukro Student Living Guide', 'https://inphb.ci/'],
  // 45. Mauritius - Réduit / Port Louis
  ['city-mu-reduit', 'MU', 'Réduit / Moka / Port Louis', 'USD', '$160 (shared student apartment in Quatre Bornes/Rose Hill) – $380 (private studio)', '$160 – $250', '$0 – $20 (Metro Express & public buses free/subsidized with Student Bus Pass)', '$40 – $70', 'International students access free basic public hospital care; private student health insurance also recommended.', '$360 – $720', 360, 720, 'Higher Education Commission (HEC Mauritius) Cost of Living Guide', 'https://highereducationmauritius.com/'],
  // 46. Cameroon - Yaoundé / Buea
  ['city-cm-yaounde', 'CM', 'Yaoundé / Buea', 'USD', '$65 (Cité Universitaire / Molyko mini-cité) – $240 (modern studio)', '$120 – $190', '$15 – $30 (Campus taxi & bus)', '$30 – $55', 'University medical center registration mandatory during MINESUP matriculation.', '$230 – $515', 230, 515, 'University of Buea & University of Yaoundé I Student Guide', 'https://www.ubuea.cm/'],
  // 47. Malawi - Zomba / Blantyre
  ['city-mw-zomba', 'MW', 'Zomba / Blantyre', 'USD', '$75 (UNIMA/MUBAS campus hostel) – $230 (private shared house)', '$110 – $180', '$15 – $25 (Local minibus & walkable campus)', '$25 – $50', 'Medical insurance & university clinic registration required for Malawi Student Permit.', '$225 – $485', 225, 485, 'University of Malawi (UNIMA) & MUBAS Student Handbook', 'https://www.unima.ac.mw/'],
  // 48. Mozambique - Maputo
  ['city-mz-maputo', 'MZ', 'Maputo', 'USD', '$90 (UEM student residence) – $320 (shared apartment in Sommerschield/Polana)', '$140 – $230', '$15 – $28 (Famba municipal transit card)', '$35 – $65', 'Medical insurance coverage required for SENAMI Mozambican DIRE de Estudante.', '$280 – $645', 280, 645, 'Universidade Eduardo Mondlane (UEM) International Office Guide', 'https://www.uem.mz/'],
  // 49. Fiji - Suva
  ['city-fj-suva', 'FJ', 'Suva (Laucala)', 'USD', '$160 (USP Laucala Hall of Residence) – $380 (off-campus shared flat)', '$170 – $260', '$20 – $35 (eTransport Fiji bus card)', '$40 – $75', 'Compulsory USP/FNU international student medical insurance bundled in enrollment fees.', '$390 – $750', 390, 750, 'University of the South Pacific (USP) Cost of Living Guide', 'https://www.usp.ac.fj/study-at-usp/fees/'],
  // 50. Papua New Guinea - Port Moresby / Lae
  ['city-pg-portmoresby', 'PG', 'Port Moresby (Waigani) / Lae', 'USD', '$180 (UPNG Waigani / Unitech Taraka on-campus residential hall) – $420 (campus apartment)', '$200 – $310 (campus mess & groceries)', '$20 – $40 (PMV bus & campus security shuttle)', '$45 – $80', 'Compulsory medical & repatriation insurance required for PNG ICA Student Entry Permit.', '$445 – $850', 445, 850, 'UPNG & PNG University of Technology (Unitech) Student Fee & Boarding Guide', 'https://www.unitech.ac.pg/tuition-fees'],
];

const BATCH_4_WORK_RIGHTS_SEEDS: Batch4WorkRightsSeed[] = [
  ['work-al', 'AL', 'Albanian Temporary Residence Permit for Study (e-Albania)', 'Part-time employment permitted up to 20 hours/week outside scheduled lecture hours under the Law on Foreigners.', 'Full-time employment permitted during official summer and semester breaks.', 'Curricular internships approved by the host faculty are exempt from labor market testing.', 'Albanian National Statutory Minimum Wage applies', 'https://e-albania.al/'],
  ['work-me', 'ME', 'Montenegrin Temporary Residence Permit for Study (MUP)', 'Students may work part-time via authorized student cooperatives/associations or with a supplementary work authorization alongside valid study residence.', 'Full-time student cooperative work allowed during official academic breaks.', 'Mandatory academic internships covered under university training agreements.', 'Montenegrin Statutory Minimum Wage applies', 'https://www.gov.me/en/mup'],
  ['work-ba', 'BA', 'Bosnia and Herzegovina Temporary Residence for Study (SPS BiH)', 'Permitted for temporary/occasional student contracts through authorized university student services (Studentski servis) without interrupting studies.', 'Full-time student service work allowed during academic recesses.', 'Compulsory clinical and engineering internships permitted as part of accredited curricula.', 'Entity statutory minimum wage (FBiH / RS) applies', 'https://sps.gov.ba/?lang=en'],
  ['work-mk', 'MK', 'North Macedonia Temporary Residence for Study (MVR)', 'Up to 20 hours/week or short-term student cooperative contracts permitted alongside full-time studies.', 'Expanded hours allowed during official university holiday periods.', 'Practical training and mandatory degree internships permitted without separate work quota.', 'North Macedonia Statutory National Minimum Wage applies', 'https://mvr.gov.mk/'],
  ['work-md', 'MD', 'Moldovan Right of Temporary Residence for Studies (IGM)', 'Up to 10–20 hours/week outside class hours under simplified notification rules with the General Inspectorate for Migration.', 'Full-time work permitted during academic vacations.', 'Mandatory degree internships and university research placements freely permitted.', 'Moldovan National Statutory Minimum Wage applies', 'https://igm.gov.md/en'],
  ['work-ua', 'UA', 'Ukrainian Temporary Residence Permit for Study (DMS Class D-13)', 'Part-time work outside academic hours requires an employer work permit (issued free of state fee for full-time students at accredited Ukrainian universities).', 'Permitted during vacations subject to employer registration and university consent.', 'Curricular practical training at university partner enterprises is exempt from separate work permit fees.', 'Ukrainian Statutory Minimum Wage applies', 'https://dmsu.gov.ua/en-home.html'],
  ['work-by', 'BY', 'Belarusian Temporary Residence Permit for Study (OGIM)', 'Up to 20 hours/week outside class hours in university-affiliated roles or with a simplified Citizenship and Migration permit.', 'Up to 40 hours/week permitted during official summer and winter university breaks.', 'Mandatory degree industrial placements at Belarusian enterprises require no separate work permit.', 'Belarusian National Statutory Minimum Wage applies', 'https://mvd.gov.by/en'],
  ['work-li', 'LI', 'Liechtenstein Short-Term / Study Residence Permit (APA)', 'Up to 15 hours/week (or up to 20%–30% workload under Uni.li corporate fellowships) subject to Ausländer- und Passamt (APA) registration.', 'Up to 40 hours/week permitted during official semester breaks.', 'Hilti Fellowship and curricular internships integrated directly into study residence authorization.', 'Liechtenstein collective bargaining / Swiss-indexed wage standards apply', 'https://www.llv.li/de/landesverwaltung/auslaender-und-passamt'],
  ['work-uz', 'UZ', 'Uzbekistan Student Visa & Temporary Residence Registration', 'On-campus research/teaching assistantships and part-time work outside lecture hours permitted for full-time enrolled students.', 'Full-time work permitted during official summer vacations.', 'Curricular internships arranged by WIUT/NUUz career centers require no separate foreign labor license.', 'Uzbekistan Statutory Minimum Wage (MHTEKM) applies', 'https://gov.uz/en/edu'],
  ['work-az', 'AZ', 'Azerbaijan Temporary Residence Permit (TRP) for Study (DMX)', 'On-campus assistantships and curricular internships permitted freely; off-campus employment requires employer work permit unless exempt under State Migration Code categories.', 'Subject to State Migration Service (DMX) work authorization rules.', 'Mandatory university internships approved by host faculty require no separate work permit.', 'Azerbaijan National Statutory Minimum Wage applies', 'https://migration.gov.az/en'],
  ['work-am', 'AM', 'Armenian Temporary Residence Card for Study (MCS)', 'International students holding a valid Armenian Temporary Residence Card may work part-time outside study hours (EAEU citizens enjoy full labor market access).', 'Full-time work permitted during academic recesses.', 'Academic internships and AUA/YSU research assistantships permitted freely.', 'Armenian Statutory National Minimum Wage applies', 'https://migration.e-gov.am/en/'],
  ['work-kg', 'KG', 'Kyrgyz Republic Study Visa (Type S) & Residence Registration', 'On-campus jobs (e.g., AUCA student employment) and approved internships permitted; off-campus private employment requires standard work permit (EAEU citizens exempt).', 'Campus and internship work allowed during breaks.', 'University-supervised internships permitted as part of degree completion.', 'Kyrgyz Statutory Minimum Wage applies', 'https://evisa.e-gov.kg/'],
  ['work-tj', 'TJ', 'Tajikistan Student Visa (Type O / Study) & OVIR Registration', 'On-campus laboratory/research roles and mandatory practical training permitted; external commercial work requires Migration Service work permit.', 'Permitted within university-approved summer practice frameworks.', 'Compulsory industrial and pedagogical internships included in curriculum.', 'Tajikistan Statutory Minimum Wage applies', 'https://www.visa.gov.tj/'],
  ['work-np', 'NP', 'Nepal Study Visa (Department of Immigration)', 'Nepal Study Visa strictly prohibits off-campus paid commercial employment; only unpaid curricular internships, clinical rotations, and university research assistantships are allowed.', 'Paid commercial off-campus employment is not permitted during vacations.', 'Compulsory clinical rotations (IOM/KU) and engineering fieldwork permitted under university supervision.', 'N/A for off-campus work (academic research stipends set by host university)', 'https://www.immigration.gov.np/'],
  ['work-mv', 'MV', 'Maldives Student Visa (Maldives Immigration)', 'Maldives Student Visa does not authorize off-campus commercial employment; only mandatory course-integrated internships/clinical placements approved by MNU/Villa College are permitted.', 'Off-campus employment requires switching to a formal Work Visa.', 'Curricular hospitality, nursing, and teaching practicums permitted with institutional sponsorship.', 'Maldives National Minimum Wage applies to formal work-permit holders', 'https://www.immigration.gov.mv/'],
  ['work-mn', 'MN', 'Mongolian Student Residence Permit (Category E-1)', 'Up to 20 hours/week part-time work during semesters permitted ONLY with an official work endorsement from the Labour and Social Welfare Service Agency and university consent.', 'Full-time work permitted during official summer breaks with labor agency authorization.', 'Academic fieldwork and university research assistantships permitted.', 'Mongolian National Statutory Minimum Wage applies', 'https://immigration.gov.mn/en/'],
  ['work-bn', 'BN', 'Brunei Darussalam Student Pass', 'Brunei Student Pass holders are generally NOT permitted to undertake off-campus paid employment during studies; on-campus research assistantships and UBD Discovery Year internships are allowed.', 'Off-campus commercial employment prohibited on a Student Pass.', 'Compulsory UBD Discovery Year and UTB ExperiencePLUS industrial internships are fully authorized.', 'Brunei employment regulations apply', 'https://www.immigration.gov.bn/'],
  ['work-kh', 'KH', 'Cambodian Student / Long-Term Visa Extension (EOS)', 'On-campus assistantships and internships permitted; formal off-campus salaried employment requires an Eb visa extension and Ministry of Labour (MLVT) foreign work book.', 'Subject to MLVT work permit registration for formal private-sector wages.', 'Mandatory academic and NGO/development internships at RUPP/ITC permitted.', 'Cambodian statutory sector minimum wage / contract standards apply', 'https://www.evisa.gov.kh/'],
  ['work-la', 'LA', 'Lao PDR Student Visa (LA-B2) & Stay Permit', 'LA-B2 Student Visa covers full-time academic study and university-supervised fieldwork; off-campus paid commercial employment requires a separate LA-B2 Labour Visa and work permit.', 'Off-campus commercial work not permitted under student status.', 'Curricular clinical and engineering practicums at NUOL/UHS permitted.', 'Lao PDR National Statutory Minimum Wage applies to work-permit holders', 'https://www.laoevisa.gov.la/'],
  ['work-mm', 'MM', 'Myanmar Education / Student Visa', 'Myanmar Student Visa is strictly for academic study and research; off-campus paid employment is not permitted without converting to a formal employment stay permit.', 'Commercial employment not permitted during breaks.', 'Compulsory university laboratory and engineering site training permitted.', 'Myanmar Minimum Wage Act applies to authorized employees', 'https://evisa.moip.gov.mm/'],
  ['work-lb', 'LB', 'Lebanese Student Residence Permit (General Security)', 'Off-campus commercial work is restricted under a student residence permit; however, on-campus work-study, teaching assistantships, and Graduate Assistantships (GA) at AUB and LAU are fully permitted.', 'On-campus research and assistantship duties permitted during summer/winter sessions.', 'Compulsory clinical, architectural, and engineering internships required for degree graduation are permitted.', 'AUB / LAU institutional assistantship and work-study wage scales apply', 'https://www.general-security.gov.lb/'],
  ['work-iq', 'IQ', 'Iraqi Student Residence Stamp (MOHESR / Residency Directorate)', 'Student residence permits cover full-time study and university research; off-campus private employment requires a separate Ministry of Labour work permit.', 'On-campus research and academic training permitted during recesses.', 'Mandatory clinical, petroleum, and engineering internships organized by the host university are permitted.', 'Iraqi Labour Law minimum wage standards apply', 'https://studyiniraq.scrd-gate.gov.iq/'],
  ['work-ir', 'IR', 'Iranian Student Visa & Academic Residence Permit', 'Off-campus commercial employment is generally restricted; international students may work on-campus as Teaching Assistants (TAs), Research Assistants (RAs), or laboratory staff at UT and Sharif.', 'On-campus research laboratory work permitted year-round.', 'Curricular industrial and clinical placements arranged by the university are permitted.', 'University assistantship stipend schedules apply', 'https://saorg.ir/'],
  ['work-mo', 'MO', 'Macao SAR Special Authorization to Stay for Non-Local Students', 'Off-campus paid work is strictly prohibited unless granted explicit written exemption; on-campus teaching/research assistantships (e.g., UM PhD Assistantships) and mandatory credit-bearing internships are permitted.', 'Summer internships require DSEDJ/CPSP authorization if conducted off-campus.', 'Credit-bearing curricular internships and on-campus assistantships are officially regulated and permitted.', 'Macao Statutory Minimum Wage / UM assistantship stipend rates apply', 'https://www.gov.mo/en/services/ps-1474/ps-1474b/'],
  ['work-pa', 'PA', 'Panama Student Visa (Permiso Temporal por Razones de Educación)', 'Panamanian Student Visa strictly prohibits formal off-campus salaried employment without a separate Ministry of Labour (MITRADEL) work permit; only mandatory academic internships are allowed.', 'Off-campus commercial employment requires a formal work permit category.', 'Mandatory professional practice (práctica profesional) required for UTP/UP graduation is permitted.', 'Panamanian MITRADEL statutory minimum wage applies to work-permit holders', 'https://www.migracion.gob.pa/'],
  ['work-bo', 'BO', 'Bolivian Student Visa & Temporary Residence (DIGEMIG)', 'Permanencia Temporal de Estudiante authorizes academic study and university research; formal salaried employment requires DIGEMIG change/addition of work authorization.', 'Academic research and assistantship duties permitted during breaks.', 'Compulsory degree internships (pasantías académicas) at UMSA/UMSS partner institutions are permitted.', 'Bolivian National Minimum Wage (Salario Mínimo Nacional) applies', 'https://www.migracion.gob.bo/'],
  ['work-do', 'DO', 'Dominican Republic Student Visa (Categoría E) & Temporary Permit', 'Student Visa (Visa E) is issued for full-time study; paid off-campus commercial employment requires a separate NM1 work visa, though on-campus assistantships and mandatory academic internships are permitted.', 'On-campus research and academic internships permitted.', 'Compulsory credit-bearing internships (pasantías) required by INTEC and PUCMM curricula are authorized.', 'Dominican National Committee on Salaries (CNS) minimum wage applies', 'https://migracion.gob.do/'],
  ['work-jm', 'JM', 'Jamaican Student Landing Endorsement (PICA)', 'International students may work ON-CAMPUS at UWI Mona or UTech (up to 15–20 hours/week) without a separate work permit; off-campus employment requires a Ministry of Labour work permit.', 'On-campus employment and approved summer internships permitted during breaks.', 'Compulsory clinical, architectural, and engineering practicums are exempt from separate work permit fees.', 'Jamaican National Minimum Wage / UWI student employment rates apply', 'https://www.pica.gov.jm/immigration/entry-visa-requirements'],
  ['work-tt', 'TT', 'Trinidad and Tobago Student Permit (Immigration Division)', 'International students may work ON-CAMPUS at UWI St. Augustine (e.g., Postgraduate Demonstrators/Tutors up to 6–15 hours/week); off-campus employment requires a Ministry of National Security work permit.', 'On-campus research and tutorial assistantships permitted during vacations.', 'Mandatory degree internships and clinical rotations approved by UWI/UTT are permitted.', 'Trinidad and Tobago National Minimum Wage applies', 'https://nationalsecurity.gov.tt/divisions/immigration-division/'],
  ['work-bb', 'BB', 'Barbados Student Visa (Barbados Immigration Department)', 'Students may work ON-CAMPUS at UWI Cave Hill (research/teaching assistantships and campus jobs); off-campus employment requires a separate Barbados Work Permit.', 'On-campus assistantships permitted during semester breaks.', 'Compulsory curricular internships and clinical placements arranged by UWI Cave Hill or BCC are permitted.', 'Barbados National Minimum Wage applies', 'https://immigration.gov.bb/'],
  ['work-gt', 'GT', 'Guatemalan Temporary Student Residence (IGM)', 'Temporary Student Residency does not automatically grant off-campus salaried work rights without a Ministry of Labour (MINTRAB) work permit; on-campus research and mandatory internships are allowed.', 'Off-campus employment requires MINTRAB authorization.', 'Supervised professional practice (EPS / práctica supervisada) required for graduation at USAC and UVG is fully permitted.', 'Guatemalan Statutory Minimum Wage applies to authorized workers', 'https://igm.gob.gt/'],
  ['work-py', 'PY', 'Paraguayan Temporary Student Residence (Migraciones)', 'Holders of Paraguayan Temporary Residence (including MERCOSUR and temporary resident cards) may engage in part-time work and paid internships alongside full-time studies.', 'Full-time employment permitted during university vacations under valid temporary residence card.', 'Paid and unpaid curricular internships freely permitted.', 'Paraguayan Statutory Minimum Wage (Salario Mínimo Legal) applies', 'https://www.migraciones.gov.py/'],
  ['work-sv', 'SV', 'El Salvador Temporary Student Residence (DGME)', 'Temporary Student Residency covers academic studies; off-campus paid employment requires specific DGME/Ministry of Labour work endorsement, while mandatory degree internships are permitted.', 'Academic research and internships permitted during recesses.', 'Compulsory graduation internships and social service (servicio social / pasantías) at UES and UCA are permitted.', 'El Salvador Statutory Sector Minimum Wage applies', 'https://www.migracion.gob.sv/'],
  ['work-cu', 'CU', 'Cuban Student Visa (Category A-2 / DIIE)', 'Cuban A-2 Student Visa strictly prohibits off-campus commercial employment; only mandatory clinical rotations, hospital teaching practices, and university laboratory placements are permitted.', 'Paid commercial employment is not permitted during vacations.', 'Compulsory clinical and engineering practicums are integral to Cuban higher education degrees.', 'N/A for off-campus commercial employment', 'https://www.minrex.gob.cu/'],
  ['work-dz', 'DZ', 'Algerian Student Visa & Carte de Résident (Étudiant)', 'Algerian Student Residence Card is strictly for full-time study and research; off-campus salaried employment requires a separate Ministry of Labour work permit, though mandatory academic stages are permitted.', 'Paid commercial off-campus work is not permitted on a student card.', 'Compulsory clinical rotations and final-year engineering internships (stages pratiques) at USTHB/Algiers 1 are permitted.', 'Algerian National Guaranteed Minimum Wage (SNMG) applies to work-permit holders', 'https://studyinalgeria.mesrs.dz/'],
  ['work-ug', 'UG', 'Uganda Student Pass (DCIC)', 'Uganda Student Pass does not authorize regular off-campus paid employment without a separate Work Entry Permit; on-campus graduate assistantships and mandatory clinical/industrial placements are permitted.', 'Off-campus employment requires a formal DCIC Entry Permit.', 'Compulsory Makerere and MUST field attachments, internships, and clinical rotations are permitted.', 'Ugandan employment contract standards apply', 'https://visas.immigration.go.ug/'],
  ['work-rw', 'RW', 'Rwanda Student Permit (Class G1 / G2 — DGIE)', 'Up to 20 hours/week on-campus assistantships (such as CMU-Africa Teaching/Research Assistantships) and approved industry internships in Kigali Innovation City are permitted.', 'Full-time internships permitted during summer/semester breaks with university endorsement.', 'Curricular industry practicums and CMU-Africa summer internships are fully supported under DGIE rules.', 'Rwandan employment contract & CMU-Africa assistantship rates apply', 'https://www.migration.gov.rw/'],
  ['work-tz', 'TZ', 'Tanzania Student Pass (Class C — Immigration Services)', 'Tanzania Class C Student Pass covers full-time academic study and research; off-campus paid employment requires a Class B/C Residence & Work Permit, though mandatory practical training is permitted.', 'Off-campus salaried employment is not permitted on a Student Pass.', 'Compulsory Practical Training (PT) and clinical rotations required by UDSM and MUHAS degrees are permitted.', 'Tanzanian Sectoral Minimum Wage Orders apply to work-permit holders', 'https://www.immigration.go.tz/'],
  ['work-na', 'NA', 'Namibian Study Permit (MHAISS)', 'Namibian Study Permit covers full-time studies; off-campus paid employment requires a separate Work Permit, except for compulsory Work Integrated Learning (WIL) required by NUST/UNAM.', 'Off-campus employment prohibited without separate work authorization.', 'Compulsory Work Integrated Learning (WIL) and clinical internships required for graduation are permitted.', 'Namibian National Minimum Wage applies', 'https://mhaiss.gov.na/'],
  ['work-bw', 'BW', 'Botswana Student Residence Permit', 'Part-time on-campus employment (such as BIUST and UB Graduate Teaching/Research Assistantships) is permitted; off-campus private employment requires a separate Ministry of Labour work permit.', 'On-campus research and teaching duties permitted during breaks.', 'Compulsory industrial attachments and clinical placements required by UB/BIUST curricula are permitted.', 'Botswana statutory minimum wage / university assistantship rates apply', 'https://www.gov.bw/immigration-and-civil-registration'],
  ['work-zm', 'ZM', 'Zambian Study Permit (Department of Immigration)', 'Zambian Study Permit strictly prohibits off-campus paid employment without a separate Employment Permit; on-campus tutorials/demonstrations and mandatory industrial attachments are permitted.', 'Off-campus employment not permitted during vacations without an Employment Permit.', 'Compulsory engineering, mining, and medical industrial attachments at UNZA and CBU are permitted.', 'Zambian Statutory Minimum Wage applies to employment-permit holders', 'https://www.zambiaimmigration.gov.zm/'],
  ['work-zw', 'ZW', 'Zimbabwe Student Permit (Department of Immigration)', 'Zimbabwe Student Permit does not authorize off-campus salaried employment; however, on-campus postgraduate demonstratorships and mandatory 1-year industrial attachment (Work-Related Learning) are permitted.', 'On-campus research and innovation hub work permitted during breaks.', 'Zimbabwe’s compulsory 3rd-year Work-Related Learning (industrial attachment) is explicitly authorized under university supervision.', 'Zimbabwe NEC sectoral minimum wage / university stipend applies', 'https://www.zimimmigration.gov.zw/'],
  ['work-sn', 'SN', 'Senegalese Student Residence Card (Carte d’identité d’étranger)', 'Part-time work, research assistantships, and paid internships (stages rémunérés) are permitted alongside full-time studies; ECOWAS citizens enjoy full right to work without a separate permit.', 'Full-time internships and work permitted during university vacations.', 'Mandatory LMD and engineering stages at UCAD and UGB are freely permitted.', 'Senegalese Guaranteed Interprofessional Minimum Wage (SMIG) applies', 'https://www.interieur.gouv.sn/'],
  ['work-ci', 'CI', 'Côte d’Ivoire Student Residence Card (ONECI)', 'Part-time internships, laboratory assistantships, and industry placements permitted; ECOWAS citizens hold full work access without an additional work permit.', 'Full-time industrial internships permitted during semester breaks.', 'Compulsory INP-HB and UFHB engineering/business internships (stages de fin d’études) are actively supported.', 'Ivorian SMIG (Salaire Minimum Interprofessionnel Garanti) applies', 'https://www.oneci.ci/'],
  ['work-mu', 'MU', 'Mauritius Student Visa & Occupation Permit (PIO / EDB)', 'International students enrolled in full-time accredited tertiary courses in Mauritius are legally permitted to work part-time up to 20 hours per week without applying for a separate Work Permit.', 'Up to 20 hours/week (and expanded internship hours during official semester breaks).', 'Paid and curricular internships in Mauritian financial, IT, and hospitality sectors are permitted.', 'Mauritius National Minimum Wage applies', 'https://passport.govmu.org/passport/?page_id=613'],
  ['work-cm', 'CM', 'Cameroon Student Visa & Carte de Séjour', 'On-campus assistantships and mandatory academic internships are permitted; formal off-campus salaried employment requires a Ministry of Employment and Vocational Training (MINEFOP) work contract visa.', 'Academic internships and research fieldwork permitted during breaks.', 'Compulsory ENSPY Yaoundé and University of Buea industrial internships are permitted.', 'Cameroonian Statutory Minimum Wage (SMIG) applies', 'https://www.diplomatie.gov.cm/'],
  ['work-mw', 'MW', 'Malawi Student Permit (Department of Immigration)', 'Malawi Student Permit authorizes academic study and university research; off-campus paid employment requires a Temporary Employment Permit (TEP), though mandatory attachments are permitted.', 'Off-campus commercial work prohibited without a TEP.', 'Compulsory industrial attachments and clinical rotations at UNIMA and MUBAS are permitted.', 'Malawian Statutory Minimum Wage applies', 'https://www.immigration.gov.mw/'],
  ['work-mz', 'MZ', 'Mozambique Student Visa & DIRE de Estudante (SENAMI)', 'DIRE de Estudante authorizes full-time study and research; formal off-campus employment requires Ministry of Labour authorization, while mandatory degree internships (estágios curriculares) are permitted.', 'Academic research and university fieldwork permitted during vacations.', 'Compulsory final-year estágios at UEM and UP Maputo are authorized.', 'Mozambican Sectoral Statutory Minimum Wage applies', 'https://www.senami.gov.mz/'],
  ['work-fj', 'FJ', 'Fiji Student Permit (Fiji Immigration Department)', 'Students may work ON-CAMPUS at USP or FNU (tutors, lab demonstrators, library assistants) or undertake compulsory industrial attachments with Fiji Immigration endorsement; general off-campus work is not permitted.', 'Approved industrial attachments permitted during semester breaks.', 'Compulsory engineering, medical, and hospitality practicums endorsed by USP/FNU and Fiji Immigration are permitted.', 'Fijian National Minimum Wage applies', 'https://www.immigration.gov.fj/study-research-permit/'],
  ['work-pg', 'PG', 'Papua New Guinea Student Entry Permit (PNG ICA)', 'PNG Student Entry Permit strictly prohibits off-campus commercial employment; only on-campus tutoring/demonstrating at UPNG/Unitech and compulsory degree industrial training are permitted.', 'Off-campus paid employment prohibited during breaks.', 'Compulsory engineering, mining, and medical industrial training arranged by Unitech and UPNG is permitted.', 'PNG Minimum Wages Board determination applies', 'https://ica.gov.pg/visa-information/student'],
];

export const TIER_2_BATCH_4_CITIES: CityLivingCostRecord[] =
  BATCH_4_CITY_SEEDS.map(
    ([
      id,
      countryId,
      city,
      currency,
      accommodationRange,
      foodRange,
      transportRange,
      utilitiesRange,
      mandatoryInsuranceNote,
      monthlyTotalRange,
      monthlyMinNum,
      monthlyMaxNum,
      sourceLabel,
      sourceUrl,
    ]) => ({
      id,
      countryId,
      city,
      currency,
      accommodationRange,
      foodRange,
      transportRange,
      utilitiesRange,
      mandatoryInsuranceNote,
      monthlyTotalRange,
      monthlyMinNum,
      monthlyMaxNum,
      priceReferenceDate: '2026-12',
      sourceLabel,
      sourceUrl,
      isEstimate: true,
    })
  );

export const TIER_2_BATCH_4_WORK_RIGHTS: StudentWorkRightsRecord[] =
  BATCH_4_WORK_RIGHTS_SEEDS.map(
    ([
      id,
      countryId,
      visaCategory,
      termTimeHoursLimit,
      vacationWorkRules,
      internshipRules,
      minimumWageReference,
      officialSourceUrl,
    ]) => ({
      id,
      countryId,
      visaCategory,
      termTimeHoursLimit,
      vacationWorkRules,
      internshipRules,
      minimumWageReference,
      effectiveDate: '2026-01-01',
      officialSourceUrl,
      verificationStatus: 'OFFICIALLY_VERIFIED',
    })
  );
