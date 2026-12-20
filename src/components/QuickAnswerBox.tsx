import { CheckCircle2 } from 'lucide-react';

interface QuickAnswerBoxProps {
  label: string;
  answer: string;
}

export function QuickAnswerBox({ label, answer }: QuickAnswerBoxProps) {
  return (
    <aside
      aria-label={label}
      className="mt-5 border border-blue-200 border-s-4 border-s-blue-700 rounded-lg bg-blue-50/50 px-5 py-4"
    >
      <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wide text-blue-900">
        <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <p className="mt-1.5 text-sm sm:text-base text-slate-900 leading-relaxed font-medium">
        {answer}
      </p>
    </aside>
  );
}
