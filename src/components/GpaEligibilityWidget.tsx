import { ArrowRight, Calculator } from 'lucide-react';
import { Link, useRouter } from '@/src/lib/router';
import { getRecommendedGpaPairForCountry } from '@/src/lib/gradeConverter';
import { getGpaUiStrings } from '@/src/lib/gpaI18n';

interface GpaEligibilityWidgetProps {
  countryIdOrSlug?: string;
  contextLabel?: string;
  className?: string;
}

export function GpaEligibilityWidget({
  countryIdOrSlug,
  contextLabel,
  className = 'mt-6',
}: GpaEligibilityWidgetProps) {
  const { locale } = useRouter();
  const ui = getGpaUiStrings(locale);
  const recommended = getRecommendedGpaPairForCountry(countryIdOrSlug);

  return (
    <aside
      aria-label={ui.widgetEyebrow}
      className={`${className} border border-slate-200 border-s-4 border-s-emerald-700 rounded-lg bg-slate-50/80 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
    >
      <div className="min-w-0">
        <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wide text-emerald-800">
          <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{ui.widgetEyebrow}</span>
        </p>
        <p className="mt-1 text-sm font-semibold text-slate-950">
          {recommended.label}
          {contextLabel ? ` — ${contextLabel}` : ''}
        </p>
        <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
          {recommended.description}
        </p>
      </div>

      <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={recommended.to}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
          >
            <span>{ui.widgetCta}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/gpa-converter"
            className="text-xs font-semibold text-slate-700 hover:text-blue-700 hover:underline whitespace-nowrap"
          >
            {ui.widgetAllScales}
          </Link>
        </div>
        <Link
          to="/gpa-converter/global-grading-scales-comparison"
          className="text-xs font-medium text-blue-700 hover:text-blue-900 hover:underline whitespace-nowrap"
        >
          {ui.widgetCompareMatrix}
        </Link>
      </div>
    </aside>
  );
}
