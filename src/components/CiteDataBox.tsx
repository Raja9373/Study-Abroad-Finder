import { useState } from 'react';
import { Check, Copy, Quote } from 'lucide-react';
import { SITE_NAME, SITE_URL } from '@/src/config/site';

type CitationTab = 'APA' | 'WEB' | 'HTML';

interface CiteDataBoxProps {
  pageTitle: string;
  canonicalPath: string;
  verifiedDate?: string | null;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function CiteDataBox({ pageTitle, canonicalPath, verifiedDate }: CiteDataBoxProps) {
  const [tab, setTab] = useState<CitationTab>('APA');
  const [copied, setCopied] = useState(false);

  const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const fullUrl = `${SITE_URL}${cleanPath}`;
  const dateLabel = verifiedDate ?? '2026-12-06';

  const snippets: Record<CitationTab, string> = {
    APA: `${SITE_NAME}. (${dateLabel.slice(0, 4)}). ${pageTitle}. Retrieved from ${fullUrl}`,
    WEB: `Source: ${pageTitle} — ${SITE_NAME} (${fullUrl}, Verified: ${dateLabel})`,
    HTML: `<a href="${escapeHtmlAttr(fullUrl)}" rel="noopener">${escapeHtmlAttr(pageTitle)} — ${SITE_NAME}</a>`,
  };

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(snippets[tab]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  };

  return (
    <section
      aria-label="Cite this verified data"
      className="mt-8 border border-slate-200 rounded-lg bg-slate-50 p-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Quote className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
          <h2 className="font-display font-semibold text-sm text-slate-950">
            Cite This Official Data / Linkable Reference
          </h2>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-semibold">
          {(['APA', 'WEB', 'HTML'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setTab(mode);
                setCopied(false);
              }}
              className={`px-2.5 py-1 rounded border ${
                tab === mode
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              {mode === 'HTML' ? 'HTML Embed' : mode === 'WEB' ? 'Web Link' : 'APA'}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-2 text-xs text-slate-600">
        Educators, journalists, and student communities may cite this verified dataset directly using any format below.
      </p>

      <div className="mt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <pre className="flex-1 bg-white border border-slate-300 rounded-md px-3 py-2 text-xs font-mono text-slate-800 overflow-x-auto whitespace-pre-wrap break-all">
          <code>{snippets[tab]}</code>
        </pre>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-md shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy Citation</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
