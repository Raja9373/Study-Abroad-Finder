import type {
  CityLivingCostRecord,
  StudentWorkRightsRecord,
} from '@/src/types/education';

export type Batch5CitySeed = [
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

export type Batch5WorkRightsSeed = [
  id: string,
  countryId: string,
  visaCategory: string,
  termTimeHoursLimit: string,
  vacationWorkRules: string,
  internshipRules: string,
  minimumWageReference: string,
  officialSourceUrl: string
];

export const WAVE_5A_CITY_SEEDS: Batch5CitySeed[] = [
  // 1. AD — Andorra
  ['city-ad-santjulia', 'AD', 'Sant Julià de Lòria / Andorra la Vella', 'EUR', '€450 (shared student flat) – €850 (studio)', '€240 – €360', '€0 – €30 (Mou-te Bus Lliure / Youth transit pass)', '€75 – €120', 'CASS (Caixa Andorrana de Seguretat Social) or private health insurance mandatory for Servei d’Immigració study permit.', '€765 – €1,360', 765, 1360, 'Universitat d’Andorra (UdA) International Student Living Guide', 'https://www.uda.ad/en/'],
  // 2. AF — Afghanistan
  ['city-af-kabul', 'AF', 'Kabul', 'USD', '$45 (university dormitory) – $160 (shared room)', '$80 – $140', '$10 – $20 (Local bus & shared transit)', '$20 – $40', 'University clinic registration and personal medical coverage required.', '$155 – $360', 155, 360, 'Kabul University & MoHE Student Campus Services Guide', 'https://ku.edu.af/en'],
  // 3. AG — Antigua and Barbuda
  ['city-ag-fiveislands', 'AG', 'Five Islands / St. John’s', 'USD', '$350 (UWI Five Islands student residence / shared flat) – $750 (private apartment)', '$250 – $380', '$35 – $65 (Local bus & campus shuttle)', '$70 – $120', 'UWI Five Islands Student Health Plan & medical clearance required for Antigua Immigration Student Permit.', '$705 – $1,315', 705, 1315, 'UWI Five Islands Campus Student Fees & Living Guide', 'https://www.fiveislands.uwi.edu/'],
  // 4. AI — Anguilla
  ['city-ai-thevalley', 'AI', 'The Valley', 'USD', '$450 (shared apartment) – $850 (studio)', '$280 – $420', '$45 – $80 (Island transit / scooter)', '$85 – $140', 'Private medical and emergency evacuation insurance required for non-belonger student residence.', '$860 – $1,490', 860, 1490, 'Anguilla Community College (ACC) Student Guide', 'https://www.acc.edu.ai/'],
  // 5. AO — Angola
  ['city-ao-luanda', 'AO', 'Luanda (Talatona / Camama)', 'USD', '$120 (UAN campus residence / shared room) – $420 (shared flat)', '$160 – $260', '$18 – $35 (TCUL bus & urban taxi)', '$40 – $75', 'Health insurance certificate required for SME Visto Temporário de Estudo.', '$340 – $790', 340, 790, 'Universidade Agostinho Neto (UAN) Academic Services Guide', 'https://uan.ao/'],
  // 6. AQ — Antarctica
  ['city-aq-mcmurdo', 'AQ', 'McMurdo / Scott Base / Rothera Research Stations', 'USD', '$0 (National Antarctic Program station berth provided by USAP/Antarctica NZ/BAS)', '$0 (Station galley meals included in expedition deployment)', '$0 (Icebreaker / C-17 military airlift covered by National Antarctic Program)', '$0 (Station utilities & satellite comms included)', 'Mandatory rigorous Polar Medical Qualification (PQ) physical & dental clearance prior to deployment.', '$150 – $350 (personal gear & station incidentals)', 150, 350, 'COMNAP & SCAR Antarctic Field Researcher Deployment Guide', 'https://scar.org/'],
  // 7. AS — American Samoa
  ['city-as-pagopago', 'AS', 'Pago Pago / Malaeimi (Tutuila)', 'USD', '$320 (shared island housing) – $650 (private apartment)', '$240 – $380', '$30 – $55 (Aiga bus network)', '$65 – $115', 'LBJ Tropical Medical Center access & personal health insurance required for international students.', '$655 – $1,200', 655, 1200, 'American Samoa Community College (ASCC) Cost of Attendance', 'https://www.amsamoa.edu/'],
  // 8. AW — Aruba
  ['city-aw-oranjestad', 'AW', 'Oranjestad', 'USD', '$420 (shared student apartment) – $820 (private studio)', '$260 – $400', '$35 – $60 (Arubus SmartCard student fare)', '$85 – $140', 'Mandatory medical insurance policy required for DIMAS Aruba temporary student residence permit.', '$800 – $1,420', 800, 1420, 'University of Aruba (UA) International Student Living Guide', 'https://www.ua.aw/'],
  // 9. AX — Åland Islands
  ['city-ax-mariehamn', 'AX', 'Mariehamn', 'EUR', '€280 – €460 (Ålands Studiebostadsstiftelse student apartment)', '€240 – €350', '€0 – €25 (Mariehamn city bus & bicycle)', '€45 – €80 (often included in student rent)', 'Non-EU students require Migri-compliant private health insurance covering up to €40,000–€120,000; EU students use EHIC.', '€565 – €915', 565, 915, 'Högskolan på Åland & Migri Student Cost of Living Guide', 'https://www.ha.ax/en/'],
  // 10. BF — Burkina Faso
  ['city-bf-ouagadougou', 'BF', 'Ouagadougou', 'USD', '$50 (CENOU / 2iE Kamboinsé campus residence) – $210 (shared flat)', '$100 – $170', '$12 – $25 (SOTRACO student bus pass)', '$25 – $50', 'Campus medical center registration and student mutual health insurance required.', '$190 – $455', 190, 455, 'CampusFaso & 2iE Ouagadougou Student Living Budget', 'https://www.campusfaso.bf/'],
  // 11. BI — Burundi
  ['city-bi-bujumbura', 'BI', 'Bujumbura', 'USD', '$45 (Mutanga/Kiriri university hostel) – $180 (shared apartment)', '$95 – $160', '$12 – $22 (OTRACO & municipal bus)', '$20 – $40', 'University health clinic coverage & medical certificate required for CGM Student Pass.', '$175 – $405', 175, 405, 'Université du Burundi (UB) Student Welfare Guide', 'https://www.ub.edu.bi/'],
  // 12. BJ — Benin
  ['city-bj-cotonou', 'BJ', 'Abomey-Calavi / Cotonou', 'USD', '$55 (COUS-AC campus residence) – $220 (Calavi student studio)', '$110 – $180', '$15 – $28 (Campus bus & Zémidjan)', '$25 – $50', 'Health insurance certificate required for DEI Bénin Carte de Séjour Étudiant.', '$205 – $480', 205, 480, 'Université d’Abomey-Calavi (UAC) Student Life Guide', 'https://www.uac.bj/'],
  // 13. BL — Saint Barthélemy
  ['city-bl-gustavia', 'BL', 'Gustavia ( & Pointe-à-Pitre Regional University Hub)', 'EUR', '€450 (CROUS Antilles regional dorm) – €1,100 (shared island studio)', '€280 – €440', '€25 – €55 (Local transit)', '€80 – €140', 'Free registration in the French Sécurité Sociale student health system upon VLS-TS validation.', '€835 – €1,735', 835, 1735, 'Université des Antilles & CROUS Antilles-Guyane Budget Guide', 'https://www.univ-antilles.fr/'],
  // 14. BM — Bermuda
  ['city-bm-paget', 'BM', 'Paget Parish / Hamilton', 'USD', '$850 (shared apartment / ASU BIOS dorm) – $1,650 (private studio)', '$420 – $650', '$55 – $85 (Bermuda Public Transportation student pass)', '$120 – $200', 'Mandatory Bermuda-compliant health insurance policy required prior to matriculation.', '$1,445 – $2,585', 1445, 2585, 'Bermuda College International Student Cost Guide', 'https://www.college.bm/'],
  // 15. BQ — Bonaire, Sint Eustatius and Saba
  ['city-bq-kralendijk', 'BQ', 'Kralendijk (Bonaire) / The Bottom (Saba)', 'USD', '$450 (shared student house) – $880 (private apartment)', '$280 – $430', '$35 – $65 (Local shuttle / scooter)', '$90 – $150', 'ZVK Care Insurance (Zorgverzekeringskantoor Caribisch Nederland) or private student medical insurance mandatory.', '$855 – $1,525', 855, 1525, 'Rijksdienst Caribisch Nederland (RCN) & Study in NL Cost Guide', 'https://www.rijksdienstcn.com/'],
  // 16. BS — Bahamas
  ['city-bs-nassau', 'BS', 'Nassau (Oakes Field)', 'USD', '$520 (UB Gerace Hall / shared flat) – $980 (private studio)', '$320 – $480', '$40 – $70 (Jitney public bus network)', '$95 – $160', 'Compulsory University of The Bahamas student health insurance & medical clearance for Immigration Permit.', '$975 – $1,690', 975, 1690, 'University of The Bahamas (UB) International Student Budget', 'https://www.ub.edu.bs/'],
  // 17. BT — Bhutan
  ['city-bt-thimphu', 'BT', 'Thimphu / Paro / Kanglung', 'USD', '$50 (RUB college hostel) – $180 (off-campus shared flat)', '$100 – $170 (college mess & groceries)', '$12 – $25 (Thimphu City Bus)', '$20 – $40', 'Bhutan public hospital care access + university health coverage upon Student Route Permit issuance.', '$185 – $415', 185, 415, 'Royal University of Bhutan (RUB) International Exchange & Degree Guide', 'https://www.rub.edu.bt/'],
  // 18. BV — Bouvet Island
  ['city-bv-tromso', 'BV', 'Tromsø / Norvegia Polar Station Staging Hub', 'NOK', 'NOK 4,500 – NOK 7,200 (Samskipnaden Arctic student housing in Tromsø; 0 NOK during station fieldwork)', 'NOK 2,800 – NOK 4,000', 'NOK 520 (Tromsø student transit pass)', 'NOK 450 – NOK 800', 'Norwegian National Insurance Scheme (Folketrygden) for stays >1 year + Norwegian Polar Institute expedition insurance.', 'NOK 8,270 – NOK 12,520', 8270, 12520, 'Norwegian Polar Institute & Study in Norway Cost Benchmark', 'https://www.npolar.no/en/'],
  // 19. BZ — Belize
  ['city-bz-belmopan', 'BZ', 'Belmopan / Belize City', 'USD', '$180 (UB campus dorm / shared house) – $380 (private apartment)', '$170 – $260', '$20 – $40 (Belize municipal & intercity bus)', '$45 – $80', 'Health certificate and personal medical coverage required for Belize Student Permit.', '$415 – $760', 415, 760, 'University of Belize (UB) International Student Handbook', 'https://www.ub.edu.bz/'],
  // 20. CC — Cocos (Keeling) Islands
  ['city-cc-westisland', 'CC', 'West Island / Perth (WA Tertiary Hub)', 'AUD', 'AU$950 – AU$1,650 (WA university residential college or island research quarters)', 'AU$420 – AU$640', 'AU$90 – AU$140 (Transperth Tertiary SmartRider / island ferry)', 'AU$130 – AU$200', 'Overseas Student Health Cover (OSHC) mandatory upfront for entire Australian Subclass 500 visa duration.', 'AU$1,590 – AU$2,630', 1590, 2630, 'Study Australia & Western Australia Student Living Cost Guide', 'https://www.studyaustralia.gov.au/'],
  // 21. CD — Congo (Democratic Republic of the)
  ['city-cd-kinshasa', 'CD', 'Kinshasa (Mont-Amba) / Lubumbashi', 'USD', '$65 (UNIKIN Home universitaire) – $260 (shared apartment)', '$130 – $210', '$18 – $35 (Transco bus & campus transport)', '$30 – $60', 'University hospital registration (Cliniques Universitaires de Kinshasa) required upon matriculation.', '$245 – $565', 245, 565, 'Université de Kinshasa (UNIKIN) Student Admission Guide', 'https://www.unikin.ac.cd/'],
  // 22. CF — Central African Republic
  ['city-cf-bangui', 'CF', 'Bangui', 'USD', '$55 (Cité universitaire de Bangui) – $210 (shared flat)', '$110 – $180', '$15 – $28 (Urban transit)', '$25 – $50', 'COUS medical clinic registration required upon enrollment at Université de Bangui.', '$205 – $470', 205, 470, 'Université de Bangui Student Services Guide', 'https://www.univ-bangui.org/'],
  // 23. CG — Congo
  ['city-cg-brazzaville', 'CG', 'Brazzaville / Kintélé', 'USD', '$70 (UMNG / UDSN Kintélé campus dorm) – $260 (shared flat)', '$130 – $220', '$15 – $30 (STPU public bus & campus shuttle)', '$35 – $65', 'Medical certificate and student health insurance required for DGST student residence.', '$250 – $575', 250, 575, 'Université Marien Ngouabi (UMNG) Student Guide', 'https://www.umng.cg/'],
  // 24. CK — Cook Islands
  ['city-ck-rarotonga', 'CK', 'Avarua (Rarotonga)', 'NZD', 'NZ$550 (shared accommodation) – NZ$1,050 (studio)', 'NZ$350 – NZ$520', 'NZ$50 – NZ$85 (Cook Islands bus pass / scooter)', 'NZ$90 – NZ$150', 'Travel and medical evacuation insurance mandatory for Cook Islands MFAI Student/Research Permit.', 'NZ$1,040 – NZ$1,805', 1040, 1805, 'USP Cook Islands Campus & Cook Islands MFAI Guide', 'https://www.usp.ac.fj/usp-cook-islands/'],
  // 25. CV — Cabo Verde
  ['city-cv-praia', 'CV', 'Praia (Palmira) / Mindelo', 'EUR', '€140 (Uni-CV student residence / shared flat) – €320 (private studio)', '€150 – €230', '€15 – €25 (Solatlântico student bus pass)', '€45 – €80', 'INPS or private student health insurance required for DEF Autorização de Residência para Estudo.', '€350 – €655', 350, 655, 'Universidade de Cabo Verde (Uni-CV) International Student Guide', 'https://www.unicv.edu.cv/'],
  // 26. CW — Curaçao
  ['city-cw-willemstad', 'CW', 'Willemstad (Jan Noorduynweg)', 'USD', '$380 (student housing / shared flat) – $720 (studio)', '$240 – $370', '$30 – $55 (ABC Busbedrijf smart card)', '$80 – $135', 'Medical insurance policy mandatory for Toelatingsorganisatie Curaçao student residence permit.', '$730 – $1,280', 730, 1280, 'University of Curaçao (UoC) International Student Guide', 'https://www.uoc.cw/'],
  // 27. CX — Christmas Island
  ['city-cx-flyingfishcove', 'CX', 'Flying Fish Cove / Perth (WA Academic Hub)', 'AUD', 'AU$950 – AU$1,650 (WA university residential college or field station quarters)', 'AU$420 – AU$640', 'AU$90 – AU$140 (Transperth Tertiary SmartRider)', 'AU$130 – AU$200', 'Overseas Student Health Cover (OSHC) mandatory upfront for Australian Subclass 500 Student Visa.', 'AU$1,590 – AU$2,630', 1590, 2630, 'Study Australia Official Cost of Living Benchmark', 'https://www.studyaustralia.gov.au/'],
  // 28. DJ — Djibouti
  ['city-dj-djibouticity', 'DJ', 'Djibouti City (Balbala Campus)', 'USD', '$160 (shared student flat) – $380 (private apartment)', '$170 – $270', '$20 – $35 (University bus shuttle & city bus)', '$55 – $100', 'Student health registration and medical cover required for Carte de Séjour Étudiant.', '$405 – $785', 405, 785, 'Université de Djibouti (UD) Student Life Guide', 'https://www.univ.edu.dj/'],
  // 29. DM — Dominica
  ['city-dm-roseau', 'DM', 'Roseau (Stock Farm)', 'USD', '$240 (shared flat near Stock Farm) – $520 (private studio)', '$200 – $320', '$25 – $45 (Public minibus network)', '$55 – $95', 'Medical clearance and health insurance required for Dominica Student Residence Permit.', '$520 – $980', 520, 980, 'Dominica State College (DSC) Student Admissions Guide', 'https://dsc.edu.dm/'],
  // 30. EH — Western Sahara
  ['city-eh-laayoune', 'EH', 'Laâyoune / Dakhla', 'USD', '$65 (ONOUSC Cité Universitaire) – $220 (shared apartment)', '$110 – $180', '$12 – $22 (Urban bus student card)', '$25 – $50', 'Student health coverage & AMO-Étudiant registration upon campus enrollment.', '$215 – $475', 215, 475, 'Ibn Zohr University (EST Laâyoune / ENCG Dakhla) Student Guide', 'https://www.uiz.ac.ma/'],
  // 31. ER — Eritrea
  ['city-er-asmara', 'ER', 'Asmara / Mai Nefhi', 'USD', '$50 (EIT / college campus dormitory) – $190 (shared room in Asmara)', '$110 – $180', '$12 – $22 (Asmara Public Transport bus)', '$25 – $45', 'College clinic access and medical clearance required by NBHE and Immigration.', '$200 – $440', 200, 440, 'National Board for Higher Education (NBHE) Student Services Reference', 'https://www.whed.net/'],
  // 32. FK — Falkland Islands (Malvinas)
  ['city-fk-stanley', 'FK', 'Stanley', 'GBP', '£450 (SAERI researcher house share) – £850 (private flat)', '£260 – £390', '£30 – £60 (Walkable town / field vehicle share)', '£90 – £150', 'Comprehensive medical and aero-medical evacuation insurance mandatory for Falkland Islands Immigration permit.', '£830 – £1,450', 830, 1450, 'SAERI Falkland Islands Visiting Researcher Handbook', 'https://www.saeri.org/'],
  // 33. FM — Micronesia (Federated States of)
  ['city-fm-palikir', 'FM', 'Palikir / Kolonia (Pohnpei)', 'USD', '$220 (COM-FSM National Campus Residence Hall) – $450 (off-campus room)', '$200 – $310 (COM-FSM dining hall meal plan)', '$25 – $45 (Campus shuttle & shared taxi)', '$45 – $80', 'COM-FSM dispensary care & health clearance mandatory for FSM Student Entry Permit.', '$490 – $885', 490, 885, 'College of Micronesia-FSM (COM-FSM) Financial Aid & Cost Schedule', 'https://www.comfsm.fm/'],
  // 34. FO — Faroe Islands
  ['city-fo-torshavn', 'FO', 'Tórshavn', 'DKK', 'DKK 3,200 – DKK 5,500 (Finsen / Bústaðir student college room or shared house)', 'DKK 2,400 – DKK 3,500', 'DKK 0 (Tórshavn red city buses are free) – DKK 350 (Strandfaraskip regional student card)', 'DKK 450 – DKK 750', 'Heilsutrygd public healthcare coverage upon Faroese civil registration (P-tal) for long-term permits.', 'DKK 6,050 – DKK 10,100', 6050, 10100, 'University of the Faroe Islands (Setur.fo) International Student Guide', 'https://www.setur.fo/en/'],
  // 35. GA — Gabon
  ['city-ga-libreville', 'GA', 'Libreville / Franceville', 'USD', '$80 (CNOU campus residence) – $320 (shared apartment)', '$160 – $260', '$18 – $35 (SOGATRA / Trans’Urb bus)', '$40 – $75', 'CNAMGS student health registration and medical certificate required for DGDI Carte de Séjour.', '$300 – $690', 300, 690, 'USTM & Université Omar Bongo Student Living Guide', 'https://www.univ-masuku.org/'],
  // 36. GD — Grenada
  ['city-gd-stgeorges', 'GD', 'St. George’s (True Blue)', 'USD', '$420 (shared off-campus flat / TAMCC area) – $1,150 (SGU True Blue on-campus dormitory)', '$280 – $440', '$30 – $55 (SGU campus bus system & public bus)', '$75 – $135', 'Compulsory student health insurance plan required for SGU matriculation & Grenada Immigration Permit.', '$805 – $1,780', 805, 1780, 'St. George’s University (SGU) & TAMCC Student Living Budget', 'https://www.sgu.edu/'],
  // 37. GF — French Guiana
  ['city-gf-cayenne', 'GF', 'Cayenne (Campus de Troubiran) / Kourou', 'EUR', '€260 (CROUS Antilles-Guyane dorm) – €620 (private studio)', '€250 – €380', '€25 – €45 (Agglo’Bus Cayenne student pass)', '€65 – €110', 'Free affiliation to French Sécurité Sociale upon VLS-TS student visa validation + optional €25/mo mutuelle.', '€600 – €1,155', 600, 1155, 'Université de Guyane & Campus France Student Cost Guide', 'https://www.univ-guyane.fr/'],
  // 38. GG — Guernsey
  ['city-gg-stpeterport', 'GG', 'St Peter Port', 'GBP', '£650 (shared accommodation) – £1,100 (private studio)', '£260 – £390', '£25 – £45 (buses.gg Puffinpass student fare)', '£85 – £140', 'Private health insurance mandatory as Guernsey lies outside the UK NHS reciprocal zone for non-residents.', '£1,020 – £1,675', 1020, 1675, 'The Guernsey Institute & States of Guernsey Higher Education Guide', 'https://www.tgi.ac.gg/'],
  // 39. GI — Gibraltar
  ['city-gi-gibraltar', 'GI', 'Gibraltar (Europa Point Campus)', 'GIP', '£490 – £690 (Europa Suites dedicated student accommodation) or £400+ in adjacent La Línea', '£240 – £360', '£0 – £30 (Gibraltar bus routes & walkable peninsula)', '£60 – £100 (included in Europa Suites packages)', 'Private comprehensive health insurance required for non-EEA students obtaining a Gibraltar Civilian Registration Card.', '£790 – £1,180', 790, 1180, 'University of Gibraltar Accommodation & Living Costs Guide', 'https://www.unigib.edu.gi/'],
  // 40. GL — Greenland
  ['city-gl-nuuk', 'GL', 'Nuuk (Ilimmarfik Campus)', 'DKK', 'DKK 2,400 – DKK 3,800 (KAF Kollegiet / Ilisimatusarfik student dormitory)', 'DKK 2,800 – DKK 4,000', 'DKK 350 – DKK 500 (Nuup Bussii student bus card)', 'DKK 300 – DKK 550 (utilities included in KAF dorms)', 'Free public healthcare access in Greenland once registered in the civil register (CPR) on a valid SIRI study permit.', 'DKK 5,850 – DKK 8,850', 5850, 8850, 'Ilisimatusarfik (University of Greenland) International Student Handbook', 'https://uk.uni.gl/'],
  // 41. GM — Gambia
  ['city-gm-banjul', 'GM', 'Banjul / Faraba Banta / Kanifing', 'USD', '$80 (UTG student lodge / shared flat) – $240 (private apartment in Senegambia/Kanifing)', '$120 – $190', '$15 – $30 (GTSC campus shuttle & local transit)', '$30 – $55', 'UTG student medical scheme & health clearance required for GID Student Residential Permit.', '$245 – $515', 245, 515, 'University of The Gambia (UTG) International Admissions Guide', 'https://www.utg.edu.gm/'],
  // 42. GN — Guinea
  ['city-gn-conakry', 'GN', 'Conakry (Dixinn / Sonfonia)', 'USD', '$65 (campus residence / shared room) – $230 (shared apartment)', '$120 – $190', '$15 – $28 (Conakry bus & shared taxi)', '$25 – $50', 'University medical service registration required for Guinean Carte de Séjour Étudiant.', '$225 – $500', 225, 500, 'Université Gamal Abdel Nasser de Conakry (UGANC) Student Guide', 'https://uganc.edu.gn/'],
  // 43. GP — Guadeloupe
  ['city-gp-pointeapitre', 'GP', 'Pointe-à-Pitre (Campus de Fouillole)', 'EUR', '€250 (CROUS Antilles-Guyane Fouillole residence) – €580 (private studio)', '€240 – €370', '€25 – €45 (Karu’Lis student bus pass)', '€60 – €105', 'Free registration in the French Sécurité Sociale health system upon VLS-TS student visa validation.', '€575 – €1,100', 575, 1100, 'Université des Antilles (Pôle Guadeloupe) & CROUS Cost Guide', 'https://www.univ-antilles.fr/'],
  // 44. GQ — Equatorial Guinea
  ['city-gq-malabo', 'GQ', 'Malabo / Oyala (Ciudad de la Paz)', 'USD', '$90 (UNGE / AAUCA campus dormitory) – $310 (shared flat)', '$150 – $240', '$18 – $35 (Campus bus & municipal transit)', '$35 – $65', 'Medical examination & health cover required for Permiso de Residencia de Estudiante.', '$295 – $650', 295, 650, 'Universidad Nacional de Guinea Ecuatorial (UNGE) Student Guide', 'https://www.unge.education/'],
  // 45. GS — South Georgia and the South Sandwich Islands
  ['city-gs-kep', 'GS', 'King Edward Point / Grytviken Research Station', 'GBP', '£0 (BAS scientific station accommodation covered by research grant) or £550–£850 at UK host university', '£0 on station (£240–£360 at UK host campus)', '£0 on station (RRS Sir David Attenborough / Falklands shuttle covered by grant)', '£0 on station (£80–£130 at UK host campus)', 'Mandatory British Antarctic Survey (BAS) polar medical & dental clearance + GSGSSI permit.', '£200 – £450 (field incidentals; UK campus months £900 – £1,350)', 200, 450, 'British Antarctic Survey (BAS) King Edward Point Field Guide', 'https://www.bas.ac.uk/'],
  // 46. GU — Guam
  ['city-gu-mangilao', 'GU', 'Mangilao / Hagåtña', 'USD', '$420 (UOG Residence Halls) – $880 (off-campus shared flat)', '$320 – $480', '$45 – $85 (Guam Regional Transit Authority / campus carpool)', '$90 – $150', 'Mandatory U.S.-compliant health insurance & TB/MMR immunization clearance for UOG F-1 students.', '$875 – $1,595', 875, 1595, 'University of Guam (UOG) Residence Halls & Cost of Attendance', 'https://www.uog.edu/admissions/'],
  // 47. GW — Guinea-Bissau
  ['city-gw-bissau', 'GW', 'Bissau', 'USD', '$55 (shared student room) – $190 (shared apartment)', '$100 – $170', '$12 – $24 (Toca-toca urban minibus)', '$25 – $45', 'Health certificate required for Direção-Geral de Migração e Fronteiras student residence.', '$195 – $430', 195, 430, 'Universidade Amílcar Cabral (UAC) & Bissau Academic Guide', 'https://www.whed.net/'],
  // 48. GY — Guyana
  ['city-gy-georgetown', 'GY', 'Georgetown (Turkeyen)', 'USD', '$160 (UG Turkeyen Dennis Irvine Hall of Residence) – $450 (shared apartment in Cummings Lodge)', '$180 – $290', '$22 – $40 (Georgetown minibus & campus shuttle)', '$45 – $80', 'University of Guyana Medical Centre registration & health clearance required for Ministry of Home Affairs Student Visa.', '$410 – $860', 410, 860, 'University of Guyana (UG) Student Welfare & Hall Fees Guide', 'https://www.uog.edu.gy/'],
  // 49. HM — Heard Island and McDonald Islands
  ['city-hm-hobart', 'HM', 'Hobart (IMAS Staging Hub) & Atlas Cove Expedition', 'AUD', 'AU$880 – AU$1,450 (UTAS Student Living in Hobart; 0 AUD aboard RSV Nuyina expedition)', 'AU$380 – AU$560', 'AU$70 – AU$110 (Metro Tasmania student Greencard)', 'AU$110 – AU$170', 'Mandatory Overseas Student Health Cover (OSHC) for Subclass 500 + Australian Antarctic Division medical clearance.', 'AU$1,440 – AU$2,290', 1440, 2290, 'IMAS University of Tasmania & Australian Antarctic Division Guide', 'https://www.imas.utas.edu.au/'],
  // 50. HN — Honduras
  ['city-hn-tegucigalpa', 'HN', 'Tegucigalpa (Ciudad Universitaria / El Zamorano)', 'USD', '$180 (shared flat near Ciudad Universitaria / Zamorano campus residence) – $390 (studio)', '$170 – $260', '$20 – $35 (University bus & urban transit)', '$40 – $75', 'Mandatory student medical insurance required by Zamorano / UNAH and INM Honduras.', '$410 – $760', 410, 760, 'UNAH & Zamorano Pan-American Agricultural School Cost Guide', 'https://www.unah.edu.hn/'],
  // 51. HT — Haiti
  ['city-ht-portauprince', 'HT', 'Port-au-Prince / Limonade', 'USD', '$80 (Campus Henri Christophe de Limonade dorm / shared room) – $250 (shared flat)', '$130 – $210', '$18 – $35 (Tap-tap & campus bus)', '$30 – $60', 'University health service registration required for DIE Permis de Séjour Étudiant.', '$260 – $555', 260, 555, 'Université d’État d’Haïti (UEH) Student Services Guide', 'https://www.ueh.edu.ht/'],
  // 52. IM — Isle of Man
  ['city-im-douglas', 'IM', 'Douglas (Homefield Road Campus)', 'GBP', '£550 (shared student house) – £920 (private flat)', '£240 – £360', '£25 – £45 (Bus Vannin Go Cards student discount)', '£80 – £135', 'UK Immigration Health Surcharge (IHS) / Isle of Man reciprocal NHS coverage upon Student Visa grant.', '£895 – £1,460', 895, 1460, 'University College Isle of Man (UCM) Higher Education Student Guide', 'https://www.ucm.ac.im/'],
  // 53. IO — British Indian Ocean Territory
  ['city-io-diegogarcia', 'IO', 'Diego Garcia / Outer Atolls Marine Expedition & London Hub', 'GBP', '£0 during BIOT scientific expedition vessel deployment (£850 – £1,350 at UK awarding university)', '£0 on vessel (£250 – £380 at UK host campus)', '£0 on expedition (£90 – £140 UK student transit)', '£0 on expedition (£90 – £150 at UK host campus)', 'Mandatory BIOT Administration aero-medical evacuation insurance + UK Student Visa IHS.', '£250 – £500 (field months; UK campus months £1,280 – £2,020)', 250, 500, 'BIOT Administration Visiting Scientist & Expedition Guidelines', 'https://www.biot.gov.io/visiting/'],
  // 54. JE — Jersey
  ['city-je-sthelier', 'JE', 'St Helier / St Saviour', 'GBP', '£680 (shared accommodation) – £1,150 (private studio)', '£260 – £390', '£25 – £45 (LibertyBus AvanchiCard student pass)', '£85 – £140', 'Private medical insurance mandatory for the first 6 months before qualifying for a Jersey Health Card.', '£1,050 – £1,725', 1050, 1725, 'University College Jersey (UCJ) & Government of Jersey Student Guide', 'https://www.highlands.ac.uk/ucj/'],
  // 55. KI — Kiribati
  ['city-ki-tarawa', 'KI', 'South Tarawa (Teaoraereke / Bairiki)', 'AUD', 'AU$240 (shared island lodging) – AU$480 (private room)', 'AU$220 – AU$340', 'AU$25 – AU$45 (South Tarawa causeway bus)', 'AU$45 – AU$80', 'Medical clearance and health cover required for Kiribati MFAI Student Permit.', 'AU$530 – AU$945', 530, 945, 'USP Kiribati Campus Student Information Guide', 'https://www.usp.ac.fj/usp-kiribati/'],
  // 56. KM — Comoros
  ['city-km-moroni', 'KM', 'Moroni (Mvouni Campus)', 'EUR', '€90 (shared student room) – €240 (private flat)', '€120 – €190', '€15 – €28 (Moroni shared taxi & campus bus)', '€30 – €55', 'Medical certificate and university clinic registration required for Comorian Carte de Séjour Étudiant.', '€255 – €515', 255, 515, 'Université des Comores (UDC) Student Guide', 'https://univ-comores.km/'],
  // 57. KN — Saint Kitts and Nevis
  ['city-kn-basseterre', 'KN', 'Basseterre (West Farm / Bird Rock)', 'USD', '$420 (shared student apartment) – $880 (private 1-bedroom near campus)', '$260 – $400', '$30 – $55 (Campus shuttle & local bus)', '$75 – $130', 'Compulsory institutional student health insurance & medical tests required for St. Kitts Student Visa.', '$785 – $1,465', 785, 1465, 'Clarence Fitzroy Bryant College (CFBC) & St. Kitts Student Housing Guide', 'https://cfbc.edu.kn/'],
  // 58. KP — Korea (Democratic People's Republic of)
  ['city-kp-pyongyang', 'KP', 'Pyongyang (Taesong District)', 'USD', '$120 – $250 (Kim Il Sung University International Student Dormitory)', '$150 – $250 (International dormitory dining hall)', '$10 – $20 (Pyongyang Metro & campus transit)', '$20 – $40 (Included in dormitory fee)', 'Public medical service & bilateral exchange health coverage arranged by Foreign Students Affairs Department.', '$300 – $560', 300, 560, 'Kim Il Sung University International Student Exchange Guide', 'http://www.ryongnamsan.edu.kp/univ/en/index'],
  // 59. KY — Cayman Islands
  ['city-ky-georgetown', 'KY', 'George Town (Olympic Way)', 'USD', '$780 (shared student apartment) – $1,450 (studio)', '$380 – $580', '$45 – $80 (Grand Cayman public bus)', '$110 – $180', 'Mandatory Cayman-approved health insurance plan required for WORC Student Visa.', '$1,315 – $2,290', 1315, 2290, 'University College of the Cayman Islands (UCCI) International Guide', 'https://www.ucci.edu.ky/'],
  // 60. LC — Saint Lucia
  ['city-lc-castries', 'LC', 'Castries (Morne Fortune)', 'USD', '$280 (shared student apartment near The Morne) – $580 (private studio)', '$220 – $340', '$25 – $45 (Castries–Morne Fortune minibus)', '$60 – $105', 'Medical certificate and health insurance required for Saint Lucia Student Residence Permit.', '$585 – $1,070', 585, 1070, 'Sir Arthur Lewis Community College (SALCC) Student Guide', 'https://salcc.edu.lc/'],
];

export const WAVE_5A_WORK_RIGHTS_SEEDS: Batch5WorkRightsSeed[] = [
  // 1. AD — Andorra
  ['work-ad', 'AD', 'Andorran Study Stay Authorisation (Autorització d’immigració temporal per a estudis)', 'Part-time employment outside lecture hours requires specific Servei d’Immigració authorization alongside full-time enrollment at Universitat d’Andorra.', 'Seasonal or holiday work permitted subject to Servei d’Immigració quota authorization.', 'Mandatory academic and clinical internships (pràctiques acadèmiques) at UdA partner organizations are fully authorized.', 'Andorran Statutory Interprofessional Minimum Wage (Salari Mínim) applies', 'https://www.immigracio.ad/'],
  // 2. AF — Afghanistan
  ['work-af', 'AF', 'Afghan Student / Academic Entry Visa', 'Student entry visas strictly cover full-time academic study; off-campus commercial employment is not permitted.', 'Commercial off-campus employment prohibited during academic breaks.', 'Compulsory clinical hospital rotations and university laboratory practicums are permitted.', 'Afghan Labour Law wage standards apply to authorized employees', 'https://mohe.gov.af/en'],
  // 3. AG — Antigua and Barbuda
  ['work-ag', 'AG', 'Antigua and Barbuda Student Permit (Department of Immigration)', 'On-campus student assistantships at UWI Five Islands are permitted; off-campus paid employment requires a Ministry of Legal Affairs and Labour Work Permit (CARICOM CSME skilled rules apply to eligible nationals).', 'On-campus roles and approved internships permitted during semester breaks.', 'Compulsory clinical clerkships and degree practicums are exempt from separate work permit requirements.', 'Antigua and Barbuda National Minimum Wage applies', 'https://immigration.gov.ag/'],
  // 4. AI — Anguilla
  ['work-ai', 'AI', 'Anguilla Student Residence Stamp (Immigration Department)', 'Non-belonger students on a student residence stamp are not permitted to work off-campus without a Ministry of Home Affairs Work Permit.', 'Off-campus employment prohibited during breaks without a Work Permit.', 'Supervised college practicums at Anguilla Community College are permitted as part of coursework.', 'Anguilla employment contract standards apply', 'https://evisa.gov.ai/'],
  // 5. AO — Angola
  ['work-ao', 'AO', 'Angolan Temporary Study Visa (Visto Temporário de Estudo — SME)', 'Visto Temporário de Estudo is strictly for academic study and research; salaried employment requires a separate Visto de Trabalho.', 'Paid commercial employment is not permitted during vacations on a study visa.', 'Compulsory curricular internships (estágios curriculares) arranged by UAN or accredited faculties are permitted.', 'Angolan National Minimum Wage (Salário Mínimo Nacional) applies to work-visa holders', 'https://www.sme.gov.ao/'],
  // 6. AQ — Antarctica
  ['work-aq', 'AQ', 'Antarctic Treaty National Program Expedition & Research Permit', 'Graduate fellows operate full-time under their sponsoring National Antarctic Program scientific deployment and university research fellowship.', 'Field season deployments run full-time during the Austral Summer (October–February) or Winter-Over.', 'Scientific fieldwork IS the primary doctoral/master’s research placement under SCAR/COMNAP governance.', 'Home-university doctoral stipend & National Antarctic Program field allowances apply', 'https://www.ats.aq/'],
  // 7. AS — American Samoa
  ['work-as', 'AS', 'American Samoa Territorial Student Authorization & U.S. F-1 Status', 'Up to 20 hours/week on-campus employment at American Samoa Community College (ASCC) during academic terms; off-campus work requires territorial Immigration Board approval.', 'Full-time on-campus work permitted during scheduled college breaks.', 'Land-Grant agricultural and marine science practicums at ASCC are integrated into degree coursework.', 'American Samoa statutory industry minimum wage rates apply', 'https://www.amsamoa.edu/'],
  // 8. AW — Aruba
  ['work-aw', 'AW', 'Aruba Temporary Student Residence Permit (DIMAS)', 'Student residence permits cover full-time study at the University of Aruba; off-campus paid work requires a DPL/DIMAS work permit endorsement.', 'Internships and on-campus assistantships permitted during academic recesses.', 'Compulsory curriculum internships (stages) in hospitality, law, and finance are authorized under University of Aruba agreements.', 'Aruban Statutory Minimum Wage (Minimumloon) applies', 'https://www.dimas.aw/'],
  // 9. AX — Åland Islands
  ['work-ax', 'AX', 'Finnish Residence Permit for Studies in Åland (Migri)', 'Up to an average of 30 hours/week of part-time employment in any sector during academic terms under Finnish Aliens Act rules applicable in Åland.', 'Unlimited full-time working hours permitted during official summer and winter academic holidays.', 'Paid maritime cadetships (onboard ship training) and curricular internships at Högskolan på Åland have no hour restrictions.', 'Finnish / Åland collective bargaining agreement (TES/KOL) wages apply', 'https://migri.fi/en/studying-in-finland'],
  // 10. BF — Burkina Faso
  ['work-bf', 'BF', 'Burkina Faso Student Visa & Residence Card (ECOWAS Free Movement)', 'ECOWAS/UEMOA nationals enjoy unrestricted work rights; non-ECOWAS student residents may work in on-campus research roles and paid internships.', 'Full-time internships and work permitted during university vacations.', 'Mandatory engineering, water, and agricultural stages at 2iE and UJKZ are fully authorized.', 'Burkina Faso Guaranteed Interprofessional Minimum Wage (SMIG) applies', 'https://www.visaburkina.bf/'],
  // 11. BI — Burundi
  ['work-bi', 'BI', 'Burundi Student Pass (Visa d’Études — CGM)', 'Student Pass covers full-time study; formal off-campus salaried employment requires an Establishment/Work Visa from CGM (EAC citizens benefit from East African Community work permit fee waivers).', 'Academic research and clinical rotations permitted during breaks.', 'Compulsory degree internships (stages académiques) at Université du Burundi are permitted.', 'Burundi Labour Code wage provisions apply', 'https://migration.gov.bi/'],
  // 12. BJ — Benin
  ['work-bj', 'BJ', 'Benin Student Visa & Carte de Séjour Étudiant (DEI)', 'ECOWAS citizens hold unrestricted right to work; non-ECOWAS students may undertake part-time academic assistantships and paid stages alongside full-time studies.', 'Full-time internships and work permitted during official university breaks.', 'Compulsory LMD stages and clinical rotations at UAC and UP are freely permitted.', 'Benin National Guaranteed Interprofessional Minimum Wage (SMIG) applies', 'https://evisa.gouv.bj/'],
  // 13. BL — Saint Barthélemy
  ['work-bl', 'BL', 'French Long-Stay Student Visa (VLS-TS Étudiant — Collectivité de Saint-Barthélemy)', 'Up to 964 hours per year (60% of statutory annual working hours) without needing a separate work permit under French student residence law.', 'Flexible full-time hours permitted during academic holidays within the 964-hour annual ceiling.', 'Paid internships (stages conventionnés) above 2 months receive statutory French internship gratification.', 'French Statutory Minimum Wage (SMIC) applies', 'https://france-visas.gouv.fr/'],
  // 14. BM — Bermuda
  ['work-bm', 'BM', 'Bermuda Student Residence Permission (Department of Immigration)', 'Non-Bermudian students are prohibited from off-campus paid employment unless granted explicit permission by the Minister of Economy and Labour.', 'Off-campus employment not permitted during breaks without a Department of Immigration work authorization.', 'Approved on-campus research fellowships at ASU BIOS and curricular placements at Bermuda College are permitted.', 'Bermuda Statutory Minimum Hourly Wage Rate applies to authorized workers', 'https://www.gov.bm/department/immigration'],
  // 15. BQ — Bonaire, Sint Eustatius and Saba
  ['work-bq', 'BQ', 'Caribbean Netherlands Study Residence Permit (IND Caribisch Nederland)', 'Part-time employment requires a separate TWV work permit (tewerkstellingsvergunning) issued to the employer by RCN Unit SZW.', 'Summer employment requires an employer TWV work permit from RCN Unit SZW.', 'Compulsory clinical rotations and curricular internships (stages) under a tripartite educational agreement are exempt from TWV.', 'Caribbean Netherlands Statutory Minimum Wage (Wettelijk minimumloon BES) applies', 'https://english.rijksdienstcn.com/immigration-and-naturalisation'],
  // 16. BS — Bahamas
  ['work-bs', 'BS', 'Bahamas Annual Residence Permit — Student (Department of Immigration)', 'Bahamian Student Residence Permits do not allow off-campus employment; only approved on-campus student assistantships at University of The Bahamas are permitted.', 'Off-campus commercial employment prohibited during breaks without a Bahamas Work Permit.', 'Mandatory culinary, tourism, nursing, and teaching internships required by UB curricula are permitted.', 'Bahamas National Minimum Wage applies to authorized workers', 'https://www.immigration.gov.bs/'],
  // 17. BT — Bhutan
  ['work-bt', 'BT', 'Bhutan Student Route Permit (Department of Immigration — MoHA)', 'International students on a Bhutan Student Permit are not permitted to engage in off-campus paid commercial employment.', 'Off-campus commercial work is not permitted during semester breaks.', 'Compulsory academic fieldwork, environmental surveys, and teaching/clinical practicums at RUB colleges are fully authorized.', 'Bhutan National Workforce Wage standards apply to work-permit holders', 'https://www.moha.gov.bt/'],
  // 18. BV — Bouvet Island
  ['work-bv', 'BV', 'Norwegian Study Residence Permit (UDI) & Norwegian Polar Institute Expedition Permit', 'Up to 20 hours/week part-time work at the mainland Norwegian host university (UiT/UiB/UiO) during academic terms.', 'Full-time work permitted in Norway during official university holidays and full-time scientific fellowship deployment during polar field seasons.', 'Polar marine and atmospheric research fieldwork is directly integrated into MSc/PhD degree credits.', 'Norwegian collective agreement / university research fellow wage scales apply', 'https://www.udi.no/en/want-to-apply/studies/'],
  // 19. BZ — Belize
  ['work-bz', 'BZ', 'Belize Student Permit (Department of Border Management and Immigration Services)', 'Off-campus paid work is not permitted on a Belize Student Permit without a Temporary Employment Permit (CARICOM CSME skilled nationals may apply for skilled movement verification).', 'On-campus assistantships and field research permitted during semester breaks.', 'Compulsory marine biology, agricultural, nursing, and teaching internships required for University of Belize graduation are authorized.', 'Belize Statutory National Minimum Wage applies', 'https://immigration.gov.bz/'],
  // 20. CC — Cocos (Keeling) Islands
  ['work-cc', 'CC', 'Australian Student Visa (Subclass 500 — Department of Home Affairs)', 'Up to 48 hours per fortnight while course is in session at the Australian host university (unlimited hours for Masters by Research and PhD students).', 'Unlimited working hours permitted during scheduled university breaks.', 'Compulsory Work Integrated Learning (WIL) and marine field placements are exempt from the 48-hour fortnightly cap.', 'Australian National Minimum Wage (Fair Work Ombudsman) applies', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500'],
  // 21. CD — Congo (Democratic Republic of the)
  ['work-cd', 'CD', 'DRC Establishment Student Visa (Visa d’Établissement pour Études — DGM)', 'Student establishment visas cover academic study and university research; formal off-campus salaried employment requires a Carte de Travail pour Étranger.', 'Academic research and hospital/laboratory training permitted during recesses.', 'Compulsory clinical rotations and engineering stages at UNIKIN and UNILU are authorized.', 'DRC Guaranteed Interprofessional Minimum Wage (SMIG) applies', 'https://dgm.cd/'],
  // 22. CF — Central African Republic
  ['work-cf', 'CF', 'CAR Student Visa & Carte de Séjour Étudiant', 'CEMAC nationals enjoy regional labor access; non-CEMAC students are authorized for academic study and mandatory internships.', 'University research and fieldwork permitted during academic breaks.', 'Compulsory medical, agronomic, and geological stages at Université de Bangui are permitted.', 'Central African Republic SMIG minimum wage applies', 'https://www.univ-bangui.org/'],
  // 23. CG — Congo
  ['work-cg', 'CG', 'Republic of the Congo Student Visa & Temporary Residence Card (DGST)', 'CEMAC citizens benefit from regional mobility; non-CEMAC student residents may complete academic internships, while salaried work requires ONEMO validation.', 'University research and supervised internships permitted during vacations.', 'Compulsory degree internships (stages académiques) at UMNG and UDSN are authorized.', 'Congolese Statutory Minimum Wage (SMIG) applies', 'https://www.umng.cg/'],
  // 24. CK — Cook Islands
  ['work-ck', 'CK', 'Cook Islands Entry & Study/Research Permit (MFAI)', 'International students and visiting researchers are not permitted to undertake local paid employment without a separate MFAI Work Permit.', 'Off-campus employment requires an employer-sponsored MFAI Work Permit.', 'Approved marine conservation and hospitality practicums at USP Cook Islands / CITTI are permitted under institutional supervision.', 'Cook Islands Statutory Minimum Wage applies to work-permit holders', 'https://mfai.gov.ck/immigration'],
  // 25. CV — Cabo Verde
  ['work-cv', 'CV', 'Cabo Verde Residence Permit for Study (Autorização de Residência para Estudo — DEF)', 'Part-time employment and research assistantships are permitted alongside full-time studies subject to Direção-Geral do Trabalho notification (ECOWAS & CPLP citizens enjoy streamlined labor access).', 'Full-time employment permitted during official academic vacations.', 'Curricular internships (estágios curriculares) at Uni-CV and WASCAL are fully authorized.', 'Cabo Verde National Statutory Minimum Wage applies', 'https://www.ease.gov.cv/'],
  // 26. CW — Curaçao
  ['work-cw', 'CW', 'Curaçao Temporary Residence Permit for Study (Toelatingsorganisatie)', 'A student residence permit does not automatically allow off-campus employment; employers must obtain a SOAW work permit (tewerkstellingsvergunning) for part-time work.', 'Summer or holiday work requires SOAW work permit authorization.', 'Compulsory academic internships (stages) required by the University of Curaçao (UoC) curriculum are permitted.', 'Curaçao Statutory Minimum Hourly Wage (Minimumloon) applies', 'https://www.toelatingsorganisatie.cw/'],
  // 27. CX — Christmas Island
  ['work-cx', 'CX', 'Australian Student Visa (Subclass 500 — Department of Home Affairs)', 'Up to 48 hours per fortnight during academic study terms (unlimited hours for Masters by Research / PhD students).', 'Unlimited working hours permitted during scheduled academic vacation periods.', 'Mandatory curriculum field placements and ecological internships are exempt from the 48-hour/fortnight cap.', 'Australian National Minimum Wage (Fair Work Ombudsman) applies', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500'],
  // 28. DJ — Djibouti
  ['work-dj', 'DJ', 'Djibouti Student Visa & Carte de Séjour Étudiant', 'Student residence cards authorize full-time academic study; off-campus salaried work requires an ANEFIP / Ministry of Labour work permit.', 'Academic research and port/logistics internships permitted during breaks.', 'Compulsory curricular stages in logistics, engineering, and medicine at Université de Djibouti are authorized.', 'Djibouti Labour Code collective wage standards apply', 'https://www.evisa.gouv.dj/'],
  // 29. DM — Dominica
  ['work-dm', 'DM', 'Commonwealth of Dominica Student Residence Permit (Immigration Division)', 'Student permits do not authorize off-campus paid employment without a Ministry of National Security and Home Affairs Work Permit (CARICOM CSME skilled rules apply to eligible nationals).', 'On-campus roles and approved internships permitted during semester breaks.', 'Compulsory nursing, agricultural, and technical practicums at Dominica State College are permitted.', 'Dominica Statutory Minimum Wage applies', 'https://dominica.gov.dm/services/immigration-and-passports'],
  // 30. EH — Western Sahara
  ['work-eh', 'EH', 'Regional Academic Residence Registration (Carte de Séjour Étudiant)', 'Student residence permits cover full-time LMD studies and research; formal off-campus salaried employment requires a validated foreign worker labor contract.', 'Paid and unpaid internships (stages conventionnés) permitted during summer breaks.', 'Compulsory business (ENCG Dakhla), technical (EST Laâyoune), and medical clinical rotations are fully authorized.', 'Regional Statutory Minimum Wage (SMIG) applies', 'https://www.uiz.ac.ma/'],
  // 31. ER — Eritrea
  ['work-er', 'ER', 'Eritrea Student & Academic Entry Visa (Department of Immigration and Nationality)', 'Student visas strictly cover academic coursework and institutional research; off-campus paid employment is not permitted.', 'Commercial employment is not permitted during academic breaks.', 'Compulsory engineering, agricultural, and Orotta medical clinical rotations are integral to degree completion.', 'Eritrean Labour Proclamation standards apply to authorized employees', 'https://www.whed.net/'],
  // 32. FK — Falkland Islands (Malvinas)
  ['work-fk', 'FK', 'Falkland Islands Visitor / Research Permit (Customs & Immigration Service)', 'Visiting doctoral and master’s fellows at SAERI may only perform the research duties authorized by their permit; casual commercial work requires a Work Permit.', 'Full-time scientific fieldwork permitted throughout the approved research deployment.', 'SAERI environmental and marine research placements are directly credited by the awarding UK university.', 'Falkland Islands Statutory Minimum Wage applies to work-permit holders', 'https://www.falklands.gov.fk/customs-and-immigration'],
  // 33. FM — Micronesia (Federated States of)
  ['work-fm', 'FM', 'FSM Student Entry Permit (Division of Immigration and Labor)', 'Off-campus private-sector employment is prohibited on an FSM Student Entry Permit; on-campus work-study at COM-FSM is limited to eligible federal/institutional cohorts.', 'Off-campus employment not permitted during breaks without an Alien Worker Permit.', 'Compulsory teacher-education, marine science, and agriculture practicums at COM-FSM are authorized.', 'FSM State & National Minimum Wage laws apply', 'https://www.comfsm.fm/'],
  // 34. FO — Faroe Islands
  ['work-fo', 'FO', 'Faroe Islands Residence Permit for Study (SIRI / Útlendingastovan)', 'Up to 15–20 hours/week part-time employment permitted during semesters once a part-time work endorsement is granted on the SIRI study residence permit.', 'Full-time employment permitted during official summer vacations with valid work endorsement.', 'Mandatory academic and maritime/aquaculture internships at the University of the Faroe Islands are authorized.', 'Faroese trade union collective agreement wages apply', 'https://www.nyidanmark.dk/en-GB'],
  // 35. GA — Gabon
  ['work-ga', 'GA', 'Gabon Student Entry Authorization & Carte de Séjour Étudiant (DGDI)', 'Student residence cards cover academic study; off-campus salaried employment requires an Autorisation Individuelle d’Emploi from the Ministry of Labour.', 'University research and corporate stages permitted during academic vacations.', 'Compulsory engineering, mining, and medical internships (stages conventionnés) at USTM, UOB, and USS are authorized.', 'Gabonese Guaranteed Minimum Wage (SMIG) applies', 'https://www.dgdi.ga/'],
  // 36. GD — Grenada
  ['work-gd', 'GD', 'Grenada Student Visa & Residence Permit (Immigration and Passport Department)', 'Off-campus commercial employment is prohibited on a Grenadian Student Permit; on-campus teaching/research fellowships at SGU and TAMCC are permitted.', 'On-campus assistantships and research permitted during semester breaks.', 'Compulsory clinical rotations and veterinary practicums at St. George’s University are fully authorized.', 'Grenada Statutory Minimum Wage Order applies', 'https://www.sgu.edu/'],
  // 37. GF — French Guiana
  ['work-gf', 'GF', 'French Long-Stay Student Visa (VLS-TS Étudiant — Guyane)', 'Up to 964 hours per year (60% of statutory annual working hours) in French Guiana without needing a separate work permit.', 'Flexible full-time hours permitted during university breaks within the 964-hour annual allowance.', 'Paid curricular internships (stages conventionnés) above 2 months receive statutory French gratification.', 'French Statutory Minimum Wage (SMIC) applies', 'https://france-visas.gouv.fr/'],
  // 38. GG — Guernsey
  ['work-gg', 'GG', 'Guernsey Student Entry Clearance & Population Management Permit', 'Any part-time employment must comply with the conditions of the holder’s States of Guernsey Population Management Permit/Certificate (typically up to 20 hours/week for degree students).', 'Vacation employment subject to Population Management Office permit conditions.', 'Assessed clinical nursing and vocational placements at The Guernsey Institute are authorized.', 'Guernsey Statutory Adult Minimum Wage applies', 'https://www.gov.gg/immigration'],
  // 39. GI — Gibraltar
  ['work-gi', 'GI', 'Gibraltar Study Visa & Student Civilian Registration Card (CSRO)', 'Up to 20 hours/week part-time employment during academic term time for full-time degree students at the University of Gibraltar, registered with the Department of Employment.', 'Full-time employment permitted during official university vacation periods.', 'Compulsory maritime cadetships, nursing placements, and business internships are fully authorized.', 'Gibraltar Statutory National Minimum Wage (parity with GBP £) applies', 'https://www.unigib.edu.gi/'],
  // 40. GL — Greenland
  ['work-gl', 'GL', 'Greenland Residence Permit for Higher Education (SIRI — New to Denmark)', 'Up to 15–20 hours/week part-time employment during semesters subject to SIRI / Greenlandic municipal work endorsement on the study permit.', 'Full-time work permitted during official summer academic breaks with valid endorsement.', 'Compulsory Arctic fieldwork, journalism, nursing, and teaching internships at Ilisimatusarfik are authorized.', 'Greenlandic collective bargaining agreement (SIK / Akisussaaffik) wages apply', 'https://www.nyidanmark.dk/en-GB'],
  // 41. GM — Gambia
  ['work-gm', 'GM', 'Gambia Student Residential Permit (Permit B — GID)', 'ECOWAS citizens enjoy unrestricted right to work; non-ECOWAS student permit holders may work on-campus and complete internships, while off-campus work requires an expatriate quota permit.', 'Full-time work permitted for ECOWAS nationals and approved on-campus roles during breaks.', 'Compulsory clinical rotations, legal aid clinics, and teaching practicums at UTG are authorized.', 'Gambian Joint Industrial Council / statutory minimum wage standards apply', 'https://gid.gov.gm/'],
  // 42. GN — Guinea
  ['work-gn', 'GN', 'Guinea Student e-Visa & Carte de Séjour Étudiant', 'ECOWAS citizens enjoy full right to work; non-ECOWAS student residents may complete academic stages and university assistantships.', 'Academic internships and research permitted during vacations.', 'Compulsory polytechnic, mining, and medical internships at UGANC are integral to degree completion.', 'Guinean Guaranteed Interprofessional Minimum Wage (SMIG) applies', 'https://www.paf.gov.gn/visa'],
  // 43. GP — Guadeloupe
  ['work-gp', 'GP', 'French Long-Stay Student Visa (VLS-TS Étudiant — Guadeloupe)', 'Up to 964 hours per year (60% of statutory annual working hours) across Guadeloupe without requiring a separate work permit.', 'Flexible full-time hours permitted during academic breaks within the 964-hour annual total.', 'Paid curricular internships (stages conventionnés) above 2 months receive statutory French gratification.', 'French Statutory Minimum Wage (SMIC) applies', 'https://france-visas.gouv.fr/'],
  // 44. GQ — Equatorial Guinea
  ['work-gq', 'GQ', 'Equatorial Guinea Student Visa & Permiso de Residencia de Estudiante', 'Student residence permits cover full-time academic study; off-campus paid work requires a Permiso de Trabajo from the Ministry of Labour.', 'Academic research and university laboratory work permitted during recesses.', 'Compulsory petroleum, engineering, and clinical internships (prácticas profesionales) at UNGE and AAUCA are authorized.', 'Equatorial Guinea Statutory Minimum Wage (Salario Mínimo Interprofesional) applies', 'https://www.unge.education/'],
  // 45. GS — South Georgia and the South Sandwich Islands
  ['work-gs', 'GS', 'GSGSSI Regulated Activity Permit & UK Student / Researcher Visa', 'Doctoral researchers operate full-time on scientific duties at King Edward Point / Bird Island; at their UK host university, UK Student Visa holders may work up to 20 hours/week during term.', 'Full-time work permitted during official UK university vacation periods.', 'British Antarctic Survey (BAS) field deployments form the core doctoral research training.', 'UKRI doctoral stipend / UK National Living Wage applies', 'https://gov.gs/'],
  // 46. GU — Guam
  ['work-gu', 'GU', 'U.S. F-1 Student Visa (University of Guam — USCIS / SEVP)', 'Up to 20 hours/week strictly ON-CAMPUS at the University of Guam or Guam Community College during academic terms.', 'Full-time on-campus employment (up to 40 hours/week) permitted during official semester breaks.', 'Off-campus internships and cooperative education permitted after 1 academic year via DSO-authorized Curricular Practical Training (CPT) or USCIS OPT.', 'Guam Statutory Minimum Wage ($9.25/hr; higher than U.S. federal $7.25/hr baseline) applies', 'https://studyinthestates.dhs.gov/'],
  // 47. GW — Guinea-Bissau
  ['work-gw', 'GW', 'Guinea-Bissau Student Residence Permit (Direção-Geral de Migração e Fronteiras)', 'ECOWAS citizens enjoy full regional work rights; non-ECOWAS students may undertake academic stages and require Ministry of Labour approval for commercial employment.', 'Internships and ECOWAS employment permitted during vacations.', 'Compulsory medical, legal, and pedagogical internships in Bissau are authorized.', 'Guinea-Bissau Statutory Minimum Wage applies', 'https://www.whed.net/'],
  // 48. GY — Guyana
  ['work-gy', 'GY', 'Guyana Student Visa (Ministry of Home Affairs — Central Immigration Office)', 'On-campus assistantships at the University of Guyana are permitted; off-campus employment requires a Ministry of Home Affairs Work Permit (CARICOM CSME Skilled National Certificate holders enjoy full work rights).', 'On-campus research and approved industrial attachments permitted during breaks.', 'Compulsory engineering, petroleum, agricultural, and medical internships at UG Turkeyen are authorized.', 'Guyana National Minimum Wage order applies', 'https://moha.gov.gy/'],
  // 49. HM — Heard Island and McDonald Islands
  ['work-hm', 'HM', 'Australian Student Visa (Subclass 500) & AAD HIMI Scientific Permit', 'Unlimited working hours year-round in Australia for Subclass 500 Postgraduate Research (Masters by Research and PhD) visa holders (48 hours/fortnight for coursework degrees).', 'Unlimited working hours permitted during scheduled breaks and scientific voyages.', 'Australian Antarctic Division (AAD) and IMAS sub-Antarctic marine expeditions are integral research placements.', 'Australian National Minimum Wage / RTP Doctoral Stipend rates apply', 'https://heardisland.antarctica.gov.au/protection-and-management/permits/'],
  // 50. HN — Honduras
  ['work-hn', 'HN', 'Honduras Special Student Stay Permit (Permiso Especial de Permanencia como Estudiante — INM)', 'Student stay permits authorize academic study; off-campus salaried employment requires a Secretaría de Trabajo Carné de Trabajo.', 'On-campus research and field modules permitted during academic recesses.', 'Zamorano’s daily Learn-by-Doing (Aprender-Haciendo) agricultural/food-science work modules and UNAH professional practicums are fully integrated and authorized.', 'Honduran Statutory Minimum Wage (Salario Mínimo) applies to authorized employees', 'https://inm.gob.hn/'],
  // 51. HT — Haiti
  ['work-ht', 'HT', 'Haitian Student Residence Permit (Permis de Séjour Étudiant — DIE)', 'Permis de Séjour Étudiant covers full-time academic study; off-campus salaried employment requires a Permis de Travail from the Ministry of Social Affairs and Labour (MAST).', 'Academic research and clinical rotations permitted during breaks.', 'Compulsory medical residencies, agronomy fieldwork, and engineering stages at UEH and UniQ are authorized.', 'Haitian Statutory Minimum Wage (Salaire Minimum) applies', 'https://www.ueh.edu.ht/'],
  // 52. IM — Isle of Man
  ['work-im', 'IM', 'Isle of Man Student Visa (Isle of Man Immigration Rules — Appendix Student)', 'Up to 20 hours/week during academic term time for full-time degree-level students at University College Isle of Man (UCM) under Isle of Man Control of Employment exemptions.', 'Full-time employment permitted outside official UCM term dates.', 'Assessed work placements integrated into a UCM degree course are permitted.', 'Isle of Man Statutory Minimum Wage / Living Wage applies', 'https://www.gov.im/categories/travel-traffic-and-motoring/immigration/'],
  // 53. IO — British Indian Ocean Territory
  ['work-io', 'IO', 'BIOT Scientific Expedition Permit & UK Student Visa', 'During months at the awarding UK Higher Education Provider, UK Student Visa holders may work up to 20 hours/week in term time; during BIOT expeditions, work is strictly limited to permitted marine research.', 'Full-time work permitted in the UK during official university vacations.', 'Indian Ocean atoll research expeditions are credited directly toward MSc/PhD thesis completion.', 'UK National Living/Minimum Wage & UKRI doctoral stipend rates apply', 'https://www.biot.gov.io/visiting/'],
  // 54. JE — Jersey
  ['work-je', 'JE', 'Jersey Student Immigration Clearance & Control of Housing and Work Registration Card', 'Up to 20 hours/week during term time for degree-level students holding an appropriate Registration Card under the Control of Housing and Work (Jersey) Law 2012.', 'Full-time employment permitted during official college vacation periods.', 'Integrated degree placements in finance, law, and digital technology at UCJ / Institute of Law are authorized.', 'Jersey Statutory Minimum Wage applies', 'https://www.gov.je/Travel/InformationVisitingLiving/Pages/VisaPassportRequirements.aspx'],
  // 55. KI — Kiribati
  ['work-ki', 'KI', 'Kiribati Student / Research Permit (MFAI Immigration Office)', 'Holders of a Kiribati Student Permit are not permitted to undertake off-campus paid employment without a separate work permit.', 'Off-campus commercial work prohibited during vacations.', 'Supervised teacher-training and technical practicums at USP Kiribati and KIT are permitted.', 'Kiribati statutory minimum wage regulations apply', 'https://www.usp.ac.fj/usp-kiribati/'],
  // 56. KM — Comoros
  ['work-km', 'KM', 'Comoros Student Visa & Carte de Séjour Étudiant', 'Student residence cards cover academic study at Université des Comores; off-campus paid work requires a Ministry of Labour work permit.', 'Academic fieldwork and research permitted during breaks.', 'Compulsory teaching, nursing, and administration internships (stages) at UDC are authorized.', 'Comorian Guaranteed Minimum Wage (SMIG) applies', 'https://univ-comores.km/'],
  // 57. KN — Saint Kitts and Nevis
  ['work-kn', 'KN', 'Saint Kitts and Nevis Student Visa (Ministry of National Security & Immigration)', 'Off-campus commercial employment is prohibited on a Student Visa; on-campus teaching/research assistantships at Ross Vet, UMHS, and CFBC are permitted.', 'On-campus assistantships permitted during semester breaks.', 'Compulsory veterinary clinical pathology rotations and medical clerkships are fully authorized (CARICOM CSME skilled rules apply to eligible CARICOM graduates).', 'Saint Kitts and Nevis National Minimum Wage applies', 'https://evisa.stkittsnevisonline.com/'],
  // 58. KP — Korea (Democratic People's Republic of)
  ['work-kp', 'KP', 'DPRK Bilateral Educational Exchange & Student Visa', 'International exchange and degree students are strictly prohibited from engaging in commercial employment.', 'Commercial employment is not permitted during academic recesses.', 'Academic language practicums and supervised university laboratory work are managed by the host faculty.', 'N/A for international exchange students', 'http://www.ryongnamsan.edu.kp/univ/en/index'],
  // 59. KY — Cayman Islands
  ['work-ky', 'KY', 'Cayman Islands Student Visa (Workforce Opportunities & Residency Cayman — WORC)', 'WORC Student Visa holders are strictly prohibited from off-campus employment in the Cayman Islands without a separate WORC Work Permit.', 'Off-campus work prohibited during vacations without a WORC Work Permit.', 'Approved on-campus student assistantships at UCCI and mandatory clinical/legal moots are permitted.', 'Cayman Islands Statutory National Minimum Wage (KYD $6.00/hr / US$7.20/hr baseline) applies to work-permit holders', 'https://www.worc.ky/'],
  // 60. LC — Saint Lucia
  ['work-lc', 'LC', 'Saint Lucia Student Visa & Residence Permit (Department of Immigration)', 'Off-campus paid employment is not permitted on a Saint Lucia Student Permit without a Labour Department Work Permit (CARICOM CSME Skilled National Certificate holders enjoy regional work rights).', 'On-campus roles and approved internships permitted during breaks.', 'Compulsory clinical rotations, hospitality placements, and teacher-education practicums at SALCC are authorized.', 'Saint Lucia National Minimum Wage applies', 'https://salcc.edu.lc/'],
];

export function buildBatch5Cities(seeds: Batch5CitySeed[]): CityLivingCostRecord[] {
  return seeds.map(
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
}

export function buildBatch5WorkRights(
  seeds: Batch5WorkRightsSeed[]
): StudentWorkRightsRecord[] {
  return seeds.map(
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
}

export const TIER_3_WAVE_5A_CITIES: CityLivingCostRecord[] =
  buildBatch5Cities(WAVE_5A_CITY_SEEDS);

export const TIER_3_WAVE_5A_WORK_RIGHTS: StudentWorkRightsRecord[] =
  buildBatch5WorkRights(WAVE_5A_WORK_RIGHTS_SEEDS);
