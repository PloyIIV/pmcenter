import type { Locale } from '../i18n/locale';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/ecosystemData';
import { PlatformLogo } from './BrandLogos';
import { cn } from '../lib/utils';

interface FloatingNavbarProps {
  locale: Locale;
  onOpenDemo: () => void;
}

const EN_NAV: Record<string, string> = {
  '#hero': 'Home', '#features': 'Platforms', '#workflow': 'Workflows',
  '#faq': 'FAQ', '#cta': 'Download & Demo',
};

export function FloatingNavbar({ locale, onOpenDemo }: FloatingNavbarProps) {
  const english = locale === 'en';
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    const direction = current - previous;

    if (current < 64) {
      setVisible(true);
    } else if (direction < -4) {
      setVisible(true);
    } else if (direction > 6 && !mobileOpen) {
      setVisible(false);
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.header
        initial={{ opacity: 0, y: -24 }}
        animate={{ y: visible ? 0 : -110, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="fixed inset-x-0 top-4 z-50 mx-auto max-w-4xl px-4"
      >
        <nav
          aria-label={english ? 'Main navigation' : 'เมนูหลัก'}
          className={cn(
            'flex items-center justify-between rounded-full border border-slate-200/80 bg-white/90 px-4 py-2.5 shadow-lg shadow-slate-900/5 backdrop-blur-md'
          )}
        >
          <a
            href="#hero"
            aria-label={english ? 'Back to top' : 'กลับสู่ด้านบนสุด'}
            className="flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <PlatformLogo platform="PMCENTER" size="sm" />
          </a>

          <ul className="hidden items-center gap-3 md:flex lg:gap-6">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  {english ? (EN_NAV[item.href] ?? item.name) : item.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageSwitcher locale={locale} />
            <button
              type="button"
              onClick={onOpenDemo}
              className="hidden cursor-pointer rounded-full bg-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:inline-flex"
            >
              {english ? 'Book a demo' : 'นัดชมระบบ / Demo'}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? (english ? 'Close menu' : 'ปิดเมนูนำทาง') : (english ? 'Open menu' : 'เปิดเมนูนำทาง')}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-100 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:hidden"
            >
              <ul className="space-y-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-blue-700"
                    >
                      {english ? (EN_NAV[item.href] ?? item.name) : item.name}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemo();
                }}
                className="mt-3 w-full cursor-pointer rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                {english ? 'Request a demo' : 'ขอชมการสาธิตระบบ (Demo)'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </AnimatePresence>
  );
}
