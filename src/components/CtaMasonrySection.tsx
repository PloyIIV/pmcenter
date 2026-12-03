import { ArrowRight, ExternalLink, Globe2, Mail, Phone, ShieldCheck } from 'lucide-react';
import {
  CONTACT_INFO,
  CTA_SECTION_COPY,
  DOWNLOAD_APPS,
  type PlatformKey,
} from '../data/ecosystemData';
import { cn } from '../lib/utils';
import { PlatformLogo } from './BrandLogos';

interface CtaMasonrySectionProps {
  onOpenDemo: () => void;
}

const PLATFORM_CARD_CLASSES: Record<PlatformKey, { card: string; label: string; link: string }> = {
  JEAB: {
    card: 'border-amber-200 bg-gradient-to-br from-amber-50 via-white to-amber-100/60',
    label: 'text-amber-800',
    link: 'border-amber-200 bg-white/80 text-amber-900 hover:bg-amber-100',
  },
  JNITI: {
    card: 'border-sky-200 bg-gradient-to-br from-sky-50 via-white to-sky-100/60',
    label: 'text-sky-800',
    link: 'border-sky-200 bg-white/80 text-sky-900 hover:bg-sky-100',
  },
  PMCENTER: {
    card: 'border-blue-200 bg-gradient-to-br from-blue-50 via-white to-blue-100/60',
    label: 'text-blue-800',
    link: 'border-blue-200 bg-white/80 text-blue-900',
  },
};

export function CtaMasonrySection({ onOpenDemo }: CtaMasonrySectionProps) {
  return (
    <section id="cta" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Centered CTA Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 px-3.5 py-1 text-xs font-bold tracking-wide text-amber-800 uppercase">
            {CTA_SECTION_COPY.eyebrow}
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {CTA_SECTION_COPY.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {CTA_SECTION_COPY.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              นัดหมายชมระบบ / ขอรับข้อมูล (Demo)
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Phone className="h-4 w-4 text-blue-700" aria-hidden="true" />
              โทร {CONTACT_INFO.phone}
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              อีเมลประสานงาน: {CONTACT_INFO.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              PMCENTER WebApp: เปิดรับลงทะเบียนสำหรับโครงการ
            </span>
          </div>
        </div>

        {/* App Download Bar */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
          {DOWNLOAD_APPS.map((app) => (
            <div
              key={app.name}
              className={cn(
                'flex flex-col justify-between rounded-2xl border p-5 shadow-sm',
                PLATFORM_CARD_CLASSES[app.platform].card
              )}
            >
              <div>
                <div className={cn('flex items-center gap-2 text-base font-bold', PLATFORM_CARD_CLASSES[app.platform].label)}>
                  <PlatformLogo platform={app.platform} size="md" />
                  <span>{app.name}</span>
                </div>
                <p className="mt-3 text-xs text-slate-600">{app.role}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {app.appStore && (
                  <a
                    href={app.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition',
                      PLATFORM_CARD_CLASSES[app.platform].link
                    )}
                  >
                    App Store <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                {app.googlePlay && (
                  <a
                    href={app.googlePlay}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition',
                      PLATFORM_CARD_CLASSES[app.platform].link
                    )}
                  >
                    Google Play <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                {app.browserAccess && (
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium',
                      PLATFORM_CARD_CLASSES[app.platform].link
                    )}
                  >
                    <Globe2 className="h-3 w-3" aria-hidden="true" />
                    ใช้งานผ่านเว็บเบราว์เซอร์
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
