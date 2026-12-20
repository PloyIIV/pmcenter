import { useReducedMotion } from 'framer-motion';
import { ArrowUpDown, BellRing, PackageCheck, ShieldCheck } from 'lucide-react';
import { HERO_DATA } from '@/data/ecosystemData';
import { englishHero } from '@/i18n/english-hero';
import type { Locale } from '@/i18n/locale';
import { cn } from '@/lib/utils';
import { PlatformLogo } from './BrandLogos';
import AnimatedBeamFanOut, { JGuardToJeabLink } from './shadcn-space/animated-beam/animated-beam-05';

export function HeroDiagram({ locale }: { locale: Locale }) {
  const thai = locale === 'th';
  const copy = thai ? HERO_DATA : englishHero;
  const reducedMotion = useReducedMotion();
  const metrics = [
    { label: copy.units, value: copy.central, color: 'text-slate-800' },
    { label: copy.billing, value: copy.updates, color: 'text-blue-700' },
    { label: copy.security, value: copy.traceable, color: 'text-emerald-700' },
  ];
  const apps = [
    {
      name: 'JGUARD',
      audience: copy.guardAudience,
      description: copy.guardTools,
      card: 'border-orange-200/90',
      subtitle: 'text-orange-700',
      chip: 'bg-orange-50 text-orange-800',
      features: [{ icon: ShieldCheck, label: copy.fieldWork, width: 'md:min-w-[9.8cqw]' }],
    },
    {
      name: 'JEAB',
      audience: copy.residents,
      description: copy.residentTools,
      card: 'md:col-start-3 border-amber-200/80',
      subtitle: 'text-amber-700',
      chip: 'bg-amber-50 text-amber-800',
      features: [
        { icon: PackageCheck, label: copy.parcels, width: 'md:min-w-[11.9cqw]' },
        { icon: ShieldCheck, label: 'e-Stamp', width: 'md:min-w-[8.5cqw]' },
      ],
    },
    {
      name: 'JNITI',
      audience: copy.staff,
      description: copy.staffTools,
      card: 'md:col-start-5 border-sky-200/80',
      subtitle: 'text-sky-700',
      chip: 'bg-sky-50 text-sky-800',
      features: [
        { icon: BellRing, label: copy.announcements, width: 'md:min-w-[10.6cqw]' },
        { icon: PackageCheck, label: copy.inboundParcels, width: 'md:min-w-[11.6cqw]' },
        { icon: ShieldCheck, label: copy.tickets, width: 'md:min-w-[11.1cqw]' },
      ],
    },
  ] as const;

  // Container units keep the Thai desktop layout proportional to its 1000px frame.
  return (
    <div className="@container">
      <div
        className={cn(
          'bg-slate-50/60 p-4 md:px-3',
          thai &&
            "sm:p-6 md:bg-[#f8fafb] md:px-[1.2cqw] md:pt-[1.9cqw] md:pb-[1.8cqw] md:[--branch-height:5cqw] md:font-[Arial,'Noto_Sans_Thai',sans-serif]",
        )}
      >
        <div className={cn('mb-5 flex flex-wrap items-center justify-between gap-3', thai && 'md:mb-[1.8cqw]')}>
          <span
            className={cn(
              'text-[11px] font-bold tracking-wider text-slate-500 uppercase',
              thai && 'md:text-[1.1cqw] md:tracking-normal',
            )}
          >
            CONNECTED PROPERTY ECOSYSTEM
          </span>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200',
              thai &&
                'md:min-h-[2.6cqw] md:min-w-[19.8cqw] md:gap-[0.8cqw] md:px-[1.2cqw] md:py-0 md:text-[1.2cqw] md:leading-normal md:ring-inset',
            )}
          >
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            {copy.connected}
          </span>
        </div>
        <div
          className={cn(
            'flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 border-t-4 border-t-blue-700 bg-white px-4 py-5 shadow-xs md:px-5 lg:flex-row lg:items-center',
            thai &&
              'md:min-h-[9.9cqw] md:flex-row md:items-center md:gap-[1cqw] md:rounded-[1.6cqw] md:pl-[1.9cqw] md:pr-[2.7cqw] md:py-0',
          )}
        >
          <div
            className={cn(
              'grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-3.5 md:flex',
              thai && 'md:gap-[1.4cqw]',
            )}
          >
            <PlatformLogo
              platform="PMCENTER"
              size="lg"
              className={thai ? 'md:size-[4.8cqw] md:shrink-0 md:rounded-[1.5cqw]' : undefined}
            />
            <div>
              <h2
                className={cn(
                  'text-base font-bold text-slate-900 sm:text-lg',
                  thai && 'md:text-[1.8cqw] md:leading-[2.6cqw] md:text-[#172f50]',
                )}
              >
                PMCENTER
              </h2>
              <p
                className={cn(
                  'mt-0.5 text-xs text-slate-600 sm:text-sm',
                  thai && 'md:mt-[0.3cqw] md:tracking-[0.02em] md:text-[1.4cqw] md:leading-[2.1cqw] md:text-[#425b79]',
                )}
              >
                {copy.hub}
              </p>
            </div>
          </div>
          <div
            className={cn(
              'grid grid-cols-3 gap-2 text-center max-[380px]:gap-1 sm:shrink-0',
              thai && 'md:w-[28cqw] md:gap-[0.7cqw]',
            )}
          >
            {metrics.map(({ label, value, color }) => (
              <div
                key={label}
                className={cn(
                  'rounded-xl bg-slate-50 px-3 py-2 max-[380px]:px-0.5 max-[380px]:wrap-anywhere',
                  thai && 'md:flex md:min-h-[5cqw] md:flex-col md:justify-center md:rounded-[1cqw] md:p-0',
                )}
              >
                <div className={cn('text-[11px] text-slate-500', thai && 'md:text-[1.1cqw]')}>{label}</div>
                <div className={cn('text-xs font-bold', color, thai && 'md:text-[1.2cqw] md:leading-normal')}>
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="my-4 flex justify-center md:hidden">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
            <ArrowUpDown className="size-3.5" aria-hidden="true" />
            {copy.mobileConnection}
          </div>
        </div>
        <AnimatedBeamFanOut reducedMotion={Boolean(reducedMotion)} />

        <div className="relative grid grid-cols-1 gap-4 md:grid-cols-[18%_3.8%_27.25%_1.65%_1fr] md:gap-0">
          {apps.map(({ name, audience, description, card, subtitle, chip, features }) => {
            const guard = name === 'JGUARD';
            return (
              <div
                key={name}
                className={cn(
                  'rounded-2xl border bg-white p-4 shadow-xs',
                  card,
                  thai &&
                    'md:flex md:min-h-[21.4cqw] md:flex-col md:rounded-[1.6cqw] md:px-[1.6cqw] md:pt-[1.9cqw] md:pb-[1.6cqw]',
                  thai && guard && 'md:px-[1.4cqw]',
                  !thai && guard && 'md:max-lg:px-3',
                  thai && name === 'JNITI' && 'md:px-[2.1cqw]',
                )}
              >
                <div
                  className={cn(
                    'grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-3.5',
                    !thai && 'md:flex md:flex-wrap md:items-start',
                    !thai && (guard ? 'md:gap-2' : 'lg:flex-nowrap'),
                    thai && 'md:grid-cols-[4.8cqw_minmax(0,1fr)] md:gap-[1.2cqw]',
                    thai && name === 'JEAB' && 'md:gap-[1cqw]',
                    thai && guard && 'md:grid-cols-[4.4cqw_minmax(0,1fr)] md:gap-x-[0.7cqw] md:gap-y-[1.1cqw]',
                  )}
                >
                  {guard ? (
                    <img
                      src="/images/hero/jguard.png"
                      alt=""
                      width={48}
                      height={48}
                      className={cn('size-12 shrink-0', thai && 'md:size-[4.4cqw]')}
                    />
                  ) : (
                    <PlatformLogo
                      platform={name}
                      size="lg"
                      className={thai ? 'md:size-[4.8cqw] md:rounded-[1.5cqw]' : undefined}
                    />
                  )}
                  <div className={cn('min-w-0', !guard && 'flex-auto', thai && guard && 'md:contents')}>
                    <h3
                      className={cn(
                        'text-base font-bold text-slate-900',
                        thai && 'md:text-[1.6cqw] md:leading-[2.4cqw] md:text-[#172f50]',
                        thai && guard && 'md:self-start md:pt-[0.2cqw]',
                      )}
                    >
                      {name}
                    </h3>
                    <p
                      className={cn(
                        'mt-0.5 text-xs font-semibold',
                        subtitle,
                        thai && 'md:mt-[0.2cqw] md:tracking-[0.05em] md:text-[1.2cqw] md:leading-[1.8cqw]',
                        thai && guard && 'md:col-span-2 md:mt-0 md:pl-[0.1cqw]',
                      )}
                    >
                      {audience}
                    </p>
                  </div>
                </div>
                <p
                  className={cn(
                    'mt-3 wrap-anywhere text-xs leading-relaxed text-slate-600 sm:text-sm',
                    thai &&
                      'md:mt-[1.2cqw] md:whitespace-pre-line md:tracking-[0.02em] md:text-[1.3cqw] md:leading-[2.2cqw] md:text-[#425b79]',
                    thai && guard && 'md:mt-[0.7cqw] md:leading-[2.1cqw]',
                    thai && name === 'JNITI' && 'md:max-w-[40cqw] md:text-[1.4cqw] md:leading-[2.3cqw]',
                  )}
                >
                  {description}
                </p>
                <div className={cn('mt-4 flex flex-wrap gap-2', thai && 'md:mt-auto md:gap-[0.6cqw] md:pt-[0.5cqw]')}>
                  {features.map(({ icon: Icon, label, width }) => (
                    <span
                      key={label}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium',
                        chip,
                        thai &&
                          'md:min-h-[2.7cqw] md:gap-[0.6cqw] md:rounded-[0.8cqw] md:px-[1cqw] md:py-0 md:text-[1.1cqw] md:font-normal',
                        thai && width,
                      )}
                    >
                      <Icon className={cn('size-3.5', thai && 'md:hidden')} aria-hidden="true" />
                      {thai && (
                        <span className="hidden size-[0.6cqw] rounded-full bg-current md:block" aria-hidden="true" />
                      )}
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
          <JGuardToJeabLink />
        </div>
        <p className={cn('mt-4 text-center text-xs font-medium text-slate-500', thai && 'md:sr-only')}>
          {copy.connectedApps}
        </p>
      </div>
    </div>
  );
}
