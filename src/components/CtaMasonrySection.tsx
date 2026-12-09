import { ArrowRight, ExternalLink, Globe2, Mail, Phone, ShieldCheck, Smartphone } from 'lucide-react';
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

const PLATFORM_CARD_CLASSES: Record<PlatformKey, { border: string; accent: string; preview: string }> = {
  JEAB: {
    border: 'border-amber-400/35',
    accent: 'text-amber-300',
    preview: 'object-contain p-5',
  },
  JNITI: {
    border: 'border-sky-400/35',
    accent: 'text-sky-300',
    preview: 'object-contain p-5',
  },
  PMCENTER: {
    border: 'border-blue-400/35',
    accent: 'text-blue-300',
    preview: 'object-cover',
  },
};

export function CtaMasonrySection({ onOpenDemo }: CtaMasonrySectionProps) {
  return (
    <section id="cta" className="bg-slate-950 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold tracking-[0.18em] text-amber-300 uppercase">{CTA_SECTION_COPY.eyebrow}</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">{CTA_SECTION_COPY.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{CTA_SECTION_COPY.description}</p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              นัดหมายชมระบบ / ขอรับข้อมูล (Demo)
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-amber-300" aria-hidden="true" />
              โทร {CONTACT_INFO.phone}
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              อีเมลประสานงาน: {CONTACT_INFO.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              PMCENTER WebApp: เปิดรับลงทะเบียนสำหรับโครงการ
            </span>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {DOWNLOAD_APPS.map((app) => {
            const theme = PLATFORM_CARD_CLASSES[app.platform];

            return (
              <article
                key={app.name}
                className={cn(
                  'flex min-h-[470px] flex-col overflow-hidden rounded-3xl border bg-white/[0.035] p-5 shadow-2xl shadow-black/20',
                  theme.border
                )}
              >
                <div className="flex items-start gap-3">
                  <PlatformLogo platform={app.platform} size="lg" className="ring-white/10" />
                  <div>
                    <h3 className="text-lg font-bold text-white">{app.name}</h3>
                    <p className={cn('mt-1 text-sm font-medium', theme.accent)}>{app.role}</p>
                  </div>
                </div>

                <div className="mt-6 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                  <img
                    src={app.previewImage}
                    alt={`ตัวอย่างหน้าจอ ${app.name}`}
                    className={cn('h-60 w-full', theme.preview)}
                  />
                </div>

                <div className="mt-5 space-y-2.5">
                  {app.appStore && (
                    <a
                      href={app.appStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Smartphone className="h-4 w-4" aria-hidden="true" />
                        ดาวน์โหลดบน App Store
                      </span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {app.googlePlay && (
                    <a
                      href={app.googlePlay}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Smartphone className="h-4 w-4" aria-hidden="true" />
                        ดาวน์โหลดบน Google Play
                      </span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {app.browserAccess && app.browserUrl && (
                    <a
                      href={app.browserUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Globe2 className="h-4 w-4" aria-hidden="true" />
                        เข้าสู่ PMCENTER WebApp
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
