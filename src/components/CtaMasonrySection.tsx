import { getEcosystemContent } from '../i18n/ecosystem-content';
import type { Locale } from '../i18n/locale';
import { ArrowRight, ExternalLink, Globe2, Mail, Phone, ShieldCheck, Smartphone } from 'lucide-react';
import {
  CONTACT_INFO,
  type PlatformKey,
} from '../data/ecosystemData';
import { cn } from '../lib/utils';
import { PlatformLogo } from './BrandLogos';

interface CtaMasonrySectionProps {
  locale: Locale;
  onOpenDemo: () => void;
}

const PLATFORM_CARD_CLASSES: Record<PlatformKey, { border: string; accent: string; preview: string }> = {
  JEAB: {
    border: 'border-amber-400/35',
    accent: 'text-amber-700',
    preview: 'object-contain',
  },
  JNITI: {
    border: 'border-sky-400/35',
    accent: 'text-sky-700',
    preview: 'object-contain',
  },
  PMCENTER: {
    border: 'border-blue-400/35',
    accent: 'text-blue-700',
    preview: 'object-cover',
  },
};

export function CtaMasonrySection({ onOpenDemo, locale }: CtaMasonrySectionProps) {
  const english = locale === 'en';
  const { ctaCopy: sectionCopy, downloads: downloadApps } = getEcosystemContent(locale);
  return (
    <section id="cta" className="relative overflow-hidden bg-white py-20 text-slate-900 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-40 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_15%,#000_65%,transparent_100%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold tracking-[0.18em] text-amber-700 uppercase">{sectionCopy.eyebrow}</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">{sectionCopy.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{sectionCopy.description}</p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {english ? "Request a demo or more information" : "นัดหมายชมระบบ / ขอรับข้อมูล (Demo)"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-slate-400 hover:bg-slate-50"
            >
              <Phone className="h-4 w-4 text-amber-300" aria-hidden="true" />
              {english ? "Call" : "โทร"} {CONTACT_INFO.phone}
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {english ? "Email:" : "อีเมลประสานงาน:"} {CONTACT_INFO.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              {english ? "PMCENTER WebApp: Registration is open for properties" : "PMCENTER WebApp: เปิดรับลงทะเบียนสำหรับโครงการ"}
            </span>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {downloadApps.map((app) => {
            const theme = PLATFORM_CARD_CLASSES[app.platform];
            const isMobileApp = app.platform !== 'PMCENTER';

            return (
              <article
                key={app.name}
                className={cn(
                  'flex min-h-[400px] flex-col overflow-hidden rounded-3xl border bg-white/90 p-5 shadow-lg shadow-slate-900/5',
                  theme.border
                )}
              >
                <div className="flex items-start gap-3">
                  <PlatformLogo platform={app.platform} size="lg" className="ring-slate-900/5" />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{app.name}</h3>
                    <p className={cn('mt-1 text-sm font-medium', theme.accent)}>{app.role}</p>
                  </div>
                </div>

                <div
                  className={cn(
                    'mt-5 flex h-56 items-center justify-center overflow-hidden rounded-2xl border sm:h-60',
                    isMobileApp ? 'border-transparent bg-transparent' : 'border-slate-200 bg-slate-50'
                  )}
                >
                  <img
                    src={app.previewImage}
                    alt={english ? `${app.name} screenshot` : `ตัวอย่างหน้าจอ ${app.name}`}
                    className={cn('size-full', theme.preview)}
                  />
                </div>

                <div className="mt-4 space-y-2">
                  {app.appStore && (
                    <a
                      href={app.appStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Smartphone className="h-4 w-4" aria-hidden="true" />
                        {english ? "Download on the App Store" : "ดาวน์โหลดบน App Store"}
                      </span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {app.googlePlay && (
                    <a
                      href={app.googlePlay}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Smartphone className="h-4 w-4" aria-hidden="true" />
                        {english ? "Get it on Google Play" : "ดาวน์โหลดบน Google Play"}
                      </span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {app.browserAccess && app.browserUrl && (
                    <a
                      href={app.browserUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Globe2 className="h-4 w-4" aria-hidden="true" />
                        {english ? "Open PMCENTER WebApp" : "เข้าสู่ PMCENTER WebApp"}
                      </span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
