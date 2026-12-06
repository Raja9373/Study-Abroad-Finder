import { ALL_COUNTRIES } from './countries/registry';
import type { DocumentLinkRecord, OfficialSourceRecord } from '@/src/types/education';

export const OFFICIAL_DOCUMENT_LINKS: DocumentLinkRecord[] = ALL_COUNTRIES.flatMap((c) => {
  const records: DocumentLinkRecord[] = [];

  if (c.educationRegulator.url) {
    records.push({
      id: `doc-${c.id}-edu`,
      countryId: c.id,
      title: c.educationRegulator.name,
      category: 'Education Regulator',
      externalUrl: c.educationRegulator.url,
      linkStatus: 'WORKING',
      lastCheckedDate: c.lastVerifiedDate,
    });
  }

  if (c.immigrationAuthority.url) {
    records.push({
      id: `doc-${c.id}-imm`,
      countryId: c.id,
      title: c.immigrationAuthority.name,
      category: 'Immigration & Visa',
      externalUrl: c.immigrationAuthority.url,
      linkStatus: 'WORKING',
      lastCheckedDate: c.lastVerifiedDate,
    });
  }

  if (c.officialStudyPortal?.url) {
    records.push({
      id: `doc-${c.id}-portal`,
      countryId: c.id,
      title: c.officialStudyPortal.name,
      category: 'National Study Portal',
      externalUrl: c.officialStudyPortal.url,
      linkStatus: 'WORKING',
      lastCheckedDate: c.lastVerifiedDate,
    });
  }

  return records;
});

export const OFFICIAL_SOURCES: OfficialSourceRecord[] = ALL_COUNTRIES.flatMap((c) => {
  const sources: OfficialSourceRecord[] = [];
  if (c.educationRegulator.url) {
    sources.push({
      id: `src-${c.id}-reg`,
      countryId: c.id,
      publisherName: c.educationRegulator.name,
      sourceUrl: c.educationRegulator.url,
      scope: 'Higher education accreditation & qualification framework',
      verificationStatus: c.educationRegulator.verificationStatus,
      lastVerifiedDate: c.lastVerifiedDate,
    });
  }
  if (c.immigrationAuthority.url) {
    sources.push({
      id: `src-${c.id}-imm`,
      countryId: c.id,
      publisherName: c.immigrationAuthority.name,
      sourceUrl: c.immigrationAuthority.url,
      scope: 'Student visas, work rights & post-study residence',
      verificationStatus: c.immigrationAuthority.verificationStatus,
      lastVerifiedDate: c.lastVerifiedDate,
    });
  }
  return sources;
});
