const CANONICAL_ORIGIN = 'https://www.studyabroadfinder.com';
const STRIPPED_PARAMS = new Set(['lang', 'hl', 'sort', 'filter', '__saf_path']);

function sanitizePath(rawPath) {
  if (typeof rawPath !== 'string') return '/';
  const noControl = rawPath.replace(/[\x00-\x1f\x7f]/g, '').trim();
  if (noControl.startsWith('//') || noControl.startsWith('/\\') || noControl.startsWith('\\')) {
    return '/';
  }
  const cleaned = noControl
    .replace(/\\/g, '/')
    .split('?')[0]
    .split('#')[0]
    .replace(/\/{2,}/g, '/');

  if (!cleaned || cleaned === '/') return '/';
  const withLead = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  if (withLead.startsWith('//') || withLead.startsWith('/api/')) return '/';
  const withoutTrailing = withLead.length > 1 ? withLead.replace(/\/+$/, '') : '/';
  return withoutTrailing || '/';
}

export function buildStrippedRedirectUrl(reqUrl, explicitPath) {
  const rawUrl = typeof reqUrl === 'string' ? reqUrl : '/';
  const qIndex = rawUrl.indexOf('?');
  const rawPathFromUrl = qIndex >= 0 ? rawUrl.slice(0, qIndex) : rawUrl;
  const rawQuery = qIndex >= 0 ? rawUrl.slice(qIndex + 1) : '';

  const params = new URLSearchParams(rawQuery);
  const pathCandidate =
    typeof explicitPath === 'string' && explicitPath.length > 0
      ? explicitPath
      : params.get('__saf_path') || rawPathFromUrl;

  for (const key of STRIPPED_PARAMS) {
    params.delete(key);
  }

  const safePath = sanitizePath(pathCandidate);
  const remainingQs = params.toString();
  const target = new URL(
    `${safePath}${remainingQs ? `?${remainingQs}` : ''}`,
    CANONICAL_ORIGIN
  );

  if (target.origin !== CANONICAL_ORIGIN) {
    return `${CANONICAL_ORIGIN}/`;
  }
  return target.toString();
}

export default function handler(req, res) {
  const explicitPath =
    req && req.query && typeof req.query.__saf_path === 'string'
      ? req.query.__saf_path
      : undefined;
  const location = buildStrippedRedirectUrl(req?.url, explicitPath);

  res.setHeader('Location', location);
  res.setHeader('X-Robots-Tag', 'noindex, follow');
  res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
  res.status(301).end();
}
