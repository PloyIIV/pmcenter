import { NAV_LINKS } from '../data/ecosystemData';
import type { Locale } from './locale';

const EN_NAV: Record<string, string> = {
  '#hero': 'Home', '#features': 'Platforms', '#workflow': 'Workflows',
  '#faq': 'FAQ', '#cta': 'Download & Demo',
};

const englishLinks = NAV_LINKS.map((link) => ({ ...link, name: EN_NAV[link.href] ?? link.name }));
export const getNavLinks = (locale: Locale) => locale === 'en' ? englishLinks : NAV_LINKS;
