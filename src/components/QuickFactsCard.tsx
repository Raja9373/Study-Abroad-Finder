import { Calculator, ArrowRight } from 'lucide-react';
import { Link } from '@/src/lib/router';
import type { QuickFactItem } from '@/src/lib/quickFactsBuilder';

interface QuickFactsCardProps {
  title?: string;
  facts: QuickFactItem[];
  showCalculatorLinks?: boolean;
  className?: string;
}

export function QuickFactsCard({
  title = '2026 Cost & Visa Snapshot',
  facts,
  showCalculatorLinks = false,
  className = 'mt-4',
}: QuickFactsCardProps) {
  return (
    <section
      aria-label={title}
      className={`${className} border border-slate-200 rounded-lg bg-slate-50/80 p-3.5 sm:p-4`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
        <h2 className="font-display font-bold text-xs sm:text-sm text-slate-950 tracking-tight">
          {title}
        </h2>
        <span className="text-[11px] font-mono text-slate-500">
          Verified 2026–2027 Benchmarks
        </span>
      </div>

      <dl className="mt-3 grid grid-cols-2 lg:grid-cols-3 gap-2.5">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="border border-slate-200 rounded-md bg-white px-3 py-2.5 flex flex-col justify-between"
          >
            <dt className="text-[11px] font-semibold text-slate-500 leading-tight">
              {fact.label}
            </dt>
            <dd className="mt-1 text-xs sm:text-sm font-semibold text-slate-950 font-mono tabular-nums leading-snug">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      {showCalculatorLinks && (
        <div className="mt-3 pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 text-xs">
          <Link
            to="/#cost-pof-calculator"
            className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline"
          >
            <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Compare Total Cost &amp; Proof-of-Funds (US, UK, CA, AU, DE)</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            to="/#gpa-converter"
            className="inline-flex items-center gap-1 font-semibold text-slate-800 hover:text-blue-700 hover:underline"
          >
            <span>Convert India CGPA / US 4.0 / UK / German / ECTS Grades</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}
