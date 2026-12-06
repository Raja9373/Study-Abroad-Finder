import { usePageSeo, type SeoConfig } from '@/src/lib/seo';

export function SeoHead(props: SeoConfig) {
  usePageSeo(props);
  return null;
}
