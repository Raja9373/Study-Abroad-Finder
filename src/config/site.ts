export const SITE_NAME = 'StudyAbroadFinder.com';
export const SITE_URL = 'https://www.studyabroadfinder.com';
export const SITE_DOMAIN = 'studyabroadfinder.com';
export const CONTACT_EMAIL = 'info@studyabroadfinder.com';
export const SISTER_SITE_URL = 'https://www.visaapply.org/';
export const SISTER_SITE_NAME = 'VisaApply.org';
export const SISTER_STUDENT_VISA_HUB_URL = 'https://www.visaapply.org/student-visa-university';

export function getSisterStudentVisaUrl(countryId?: string): string {
  if (countryId && /^[A-Za-z]{2}$/.test(countryId.trim())) {
    return `https://www.visaapply.org/immigration/${countryId.trim().toLowerCase()}/student`;
  }
  return SISTER_STUDENT_VISA_HUB_URL;
}
