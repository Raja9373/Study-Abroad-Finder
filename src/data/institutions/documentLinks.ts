import type { InstitutionDocumentLinkRecord } from '@/src/types/education';
import { VERIFIED_INSTITUTIONS } from './institutions';
import { GSC_ACADEMIC_CALENDAR_BY_INSTITUTION_ID } from './gscPriorityEnrichment';

/**
 * Official university prospectus, international guide, fee schedule, and calendar URLs.
 * Stores ONLY external official university links — never hosts PDFs.
 */
export const INSTITUTION_DOCUMENT_LINKS: InstitutionDocumentLinkRecord[] =
  VERIFIED_INSTITUTIONS.flatMap((inst) => {
    const baseYear = '2026/2027';
    const checked = inst.lastVerifiedDate ?? '2026-11-20';
    const calOverride = GSC_ACADEMIC_CALENDAR_BY_INSTITUTION_ID[inst.id];
    return [
      {
        id: `doc-${inst.id}-ug`,
        institutionId: inst.id,
        countryId: inst.countryId,
        title: `${inst.name} — Undergraduate Admissions & Prospectus`,
        documentType: 'Undergraduate Prospectus',
        externalUrl: inst.admissionsPortalUrl ?? inst.officialWebsite,
        academicYear: baseYear,
        status: 'WORKING',
        lastCheckedDate: checked,
      },
      {
        id: `doc-${inst.id}-pg`,
        institutionId: inst.id,
        countryId: inst.countryId,
        title: `${inst.name} — Postgraduate & Graduate Admissions`,
        documentType: 'Postgraduate Prospectus',
        externalUrl: inst.admissionsPortalUrl ?? inst.officialWebsite,
        academicYear: baseYear,
        status: 'WORKING',
        lastCheckedDate: checked,
      },
      {
        id: `doc-${inst.id}-intl`,
        institutionId: inst.id,
        countryId: inst.countryId,
        title: `${inst.name} — International Student Official Portal`,
        documentType: 'International Student Guide',
        externalUrl: inst.admissionsPortalUrl ?? inst.officialWebsite,
        academicYear: baseYear,
        status: 'WORKING',
        lastCheckedDate: checked,
      },
      {
        id: `doc-${inst.id}-fees`,
        institutionId: inst.id,
        countryId: inst.countryId,
        title: `${inst.name} — Official Tuition Fee Schedule`,
        documentType: 'Tuition Fee Schedule',
        externalUrl: inst.tuitionScheduleUrl,
        academicYear: baseYear,
        status: inst.tuitionScheduleUrl ? 'WORKING' : 'AWAITING_VERIFICATION',
        lastCheckedDate: checked,
      },
      {
        id: `doc-${inst.id}-cal`,
        institutionId: inst.id,
        countryId: inst.countryId,
        title: `${inst.name} — Official 2026–2027 Academic Calendar`,
        documentType: 'Academic Calendar',
        externalUrl: calOverride?.officialCalendarUrl ?? inst.officialWebsite,
        academicYear: baseYear,
        status: 'WORKING',
        lastCheckedDate: checked,
      },
    ];
  });
