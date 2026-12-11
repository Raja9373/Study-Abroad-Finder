import { ChevronDown } from 'lucide-react';
import type { CountryFaqItem } from '@/src/types/education';

interface FaqSectionProps {
  title: string;
  subtitle?: string;
  faqs: CountryFaqItem[];
  className?: string;
}

export function FaqSection({ title, subtitle, faqs, className = 'mt-8' }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section
      aria-label="Frequently Asked Questions"
      className={`${className} border border-slate-200 rounded-lg p-5 bg-white`}
    >
      <h2 className="font-display font-semibold text-lg text-slate-950">{title}</h2>
      {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
      <div className="mt-4 divide-y divide-slate-100">
        {faqs.map((faq, idx) => (
          <details key={faq.question} open={idx === 0} className="group py-3 first:pt-0 last:pb-0">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-3 font-semibold text-sm text-slate-950 hover:text-blue-700">
              <span>{faq.question}</span>
              <ChevronDown
                className="w-4 h-4 text-slate-400 shrink-0 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
