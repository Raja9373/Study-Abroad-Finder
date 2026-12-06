import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import type { VerificationStatus } from '@/src/types/education';

interface VerificationBadgeProps {
  status: VerificationStatus;
  compact?: boolean;
}

export function VerificationBadge({ status, compact = false }: VerificationBadgeProps) {
  if (status === 'OFFICIALLY_VERIFIED') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded whitespace-nowrap shrink-0">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
        <span>{compact ? 'Verified' : 'Officially Verified'}</span>
      </span>
    );
  }

  if (status === 'SECONDARY_VERIFIED') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-900 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded whitespace-nowrap shrink-0">
        <Clock className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
        <span>{compact ? 'Baseline Verified' : 'Secondary Verified'}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded whitespace-nowrap shrink-0">
      <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <span>{compact ? 'Awaiting Verification' : 'Awaiting Official Verification'}</span>
    </span>
  );
}
