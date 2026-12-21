import type { Locale } from '../i18n/locale';
import { getNavLinks } from '../i18n/navigation';
import { EcosystemLogoCluster } from './BrandLogos';

export function FooterSection({ locale }: { locale: Locale }) {
  const english = locale === 'en';
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-14 text-slate-300">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
        <a
          href="#hero"
          className="inline-flex flex-col items-center gap-3 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
        >
          <EcosystemLogoCluster size="md" />
          <span className="text-base font-extrabold tracking-tight text-white">
            PMCENTER • JNITI • JEAB
          </span>
        </a>

        <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
          {english ? "One ecosystem for property management teams and residents." : "แพลตฟอร์มเชื่อมต่อการบริหารจัดการนิติบุคคลและผู้อยู่อาศัยครบวงจร"}
        </p>

        <nav aria-label={english ? "Footer navigation" : "ลิงก์ส่วนท้าย"} className="mt-7">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            {getNavLinks(locale).map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-9 w-full border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex sm:items-center sm:justify-between">
          <p>{english ? "Built for communication and security across residential properties (Your Solution Ecosystem)." : "พัฒนาเพื่อการสื่อสารและความปลอดภัยภายในโครงการที่อยู่อาศัย (Your Solution Ecosystem)"}</p>
          <p className="mt-2 sm:mt-0">WebApp: PMCENTER | MobileApp: JNITI &amp; JEAB</p>
        </div>
      </div>
    </footer>
  );
}
