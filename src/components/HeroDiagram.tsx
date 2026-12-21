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
      features: [{ icon: ShieldCheck, label: copy.fieldWork, width: 'md:min-w-[min(9.8cqw,98px)]' }],
    },
    {
      name: 'JEAB',
      audience: copy.residents,
      description: copy.residentTools,
      card: 'md:col-start-3 border-amber-200/80',
      subtitle: 'text-amber-700',
      chip: 'bg-amber-50 text-amber-800',
      features: [
        { icon: PackageCheck, label: copy.parcels, width: 'md:min-w-[min(11.9cqw,119px)]' },
        { icon: ShieldCheck, label: 'e-Stamp', width: 'md:min-w-[min(8.5cqw,85px)]' },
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
        { icon: BellRing, label: copy.announcements, width: 'md:min-w-[min(10.6cqw,106px)]' },
        { icon: PackageCheck, label: copy.inboundParcels, width: 'md:min-w-[min(11.6cqw,116px)]' },
        { icon: ShieldCheck, label: copy.tickets, width: 'md:min-w-[min(11.1cqw,111px)]' },
      ],
    },
  ] as const;

  // Container units keep the Thai desktop layout proportional to its 1000px frame.
  return (
    <div className="@container mx-auto max-w-[1096px]">
      <div
        className={cn(
          'p-4 md:px-3',
          thai &&
            "sm:p-6 md:px-[min(1.2cqw,12px)] md:pt-[min(1.9cqw,19px)] md:pb-[min(1.8cqw,18px)] md:[--branch-height:min(5cqw,50px)] md:font-[Arial,'Noto_Sans_Thai',sans-serif]",
        )}
      >
        <div className={cn('mx-auto max-w-[976px] mb-5 flex flex-wrap items-center justify-between gap-3', thai && 'md:mb-[min(1.8cqw,18px)]')}>
          <span
            className={cn(
              'text-[11px] font-bold tracking-wider text-slate-500 uppercase',
              thai && 'md:text-[min(1.1cqw,11px)] md:tracking-normal',
            )}
          >
            CONNECTED PROPERTY ECOSYSTEM
          </span>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200',
              thai &&
                'md:min-h-[min(2.6cqw,26px)] md:min-w-[min(19.8cqw,198px)] md:gap-[min(0.8cqw,8px)] md:px-[min(1.2cqw,12px)] md:py-0 md:text-[min(1.2cqw,12px)] md:leading-normal md:ring-inset',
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
              'md:min-h-[min(9.9cqw,99px)] md:flex-row md:items-center md:gap-[min(1cqw,10px)] md:rounded-[min(1.6cqw,16px)] md:pl-[min(1.9cqw,19px)] md:pr-[min(2.7cqw,27px)] md:py-0',
          )}
        >
          <div
            className={cn(
              'grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-3.5 md:flex',
              thai && 'md:gap-[min(1.4cqw,14px)]',
            )}
          >
            <PlatformLogo
              platform="PMCENTER"
              size="lg"
              className={thai ? 'md:size-[min(4.8cqw,48px)] md:shrink-0 md:rounded-[min(1.5cqw,15px)]' : undefined}
            />
            <div>
              <h2
                className={cn(
                  'text-base font-bold text-slate-900 sm:text-lg',
                  thai && 'md:text-[min(1.8cqw,18px)] md:leading-[min(2.6cqw,26px)] md:text-[#172f50]',
                )}
              >
                PMCENTER
              </h2>
              <p
                className={cn(
                  'mt-0.5 text-xs text-slate-600 sm:text-sm',
                  thai && 'md:mt-[min(0.3cqw,3px)] md:tracking-[0.02em] md:text-[min(1.4cqw,14px)] md:leading-[min(2.1cqw,21px)] md:text-[#425b79]',
                )}
              >
                {copy.hub}
              </p>
            </div>
          </div>
          <div
            className={cn(
              'grid grid-cols-3 gap-2 text-center max-[380px]:gap-1 sm:shrink-0',
              thai && 'md:w-[min(28cqw,280px)] md:gap-[min(0.7cqw,7px)]',
            )}
          >
            {metrics.map(({ label, value, color }) => (
              <div
                key={label}
                className={cn(
                  'rounded-xl bg-slate-50 px-3 py-2 max-[380px]:px-0.5 max-[380px]:wrap-anywhere',
                  thai && 'md:flex md:min-h-[min(5cqw,50px)] md:flex-col md:justify-center md:rounded-[min(1cqw,10px)] md:p-0',
                )}
              >
                <div className={cn('text-[11px] text-slate-500', thai && 'md:text-[min(1.1cqw,11px)]')}>{label}</div>
                <div className={cn('text-xs font-bold', color, thai && 'md:text-[min(1.2cqw,12px)] md:leading-normal')}>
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

        <div className="relative grid grid-cols-1 gap-4 md:grid-cols-[22.3%_3.4%_26%_3.2%_1fr] md:gap-0">
          {apps.map(({ name, audience, description, card, subtitle, chip, features }) => {
            const guard = name === 'JGUARD';
            return (
              <div
                key={name}
                className={cn(
                  'rounded-2xl border bg-white p-4 shadow-xs',
                  card,
                  thai &&
                    'md:flex md:min-h-[min(21.4cqw,214px)] md:flex-col md:rounded-[min(1.6cqw,16px)] md:px-[min(1.6cqw,16px)] md:pt-[min(1.9cqw,19px)] md:pb-[min(1.6cqw,16px)]',
                  thai && guard && 'md:px-[min(1.4cqw,14px)]',
                  !thai && guard && 'md:max-lg:px-3',
                  thai && name === 'JNITI' && 'md:px-[min(2.1cqw,21px)]',
                )}
              >
                <div
                  className={cn(
                    'grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-3.5',
                    !thai && 'md:flex md:flex-wrap md:items-start',
                    !thai && (guard ? 'md:gap-2' : 'lg:flex-nowrap'),
                    thai && 'md:grid-cols-[min(4.8cqw,48px)_minmax(0,1fr)] md:gap-[min(1.2cqw,12px)]',
                    thai && name === 'JEAB' && 'md:gap-[min(1cqw,10px)]',
                    thai && guard && 'md:grid-cols-[min(4.4cqw,44px)_minmax(0,1fr)] md:gap-x-[min(0.7cqw,7px)] md:gap-y-[min(1.1cqw,11px)]',
                  )}
                >
                  {guard ? (
                    <img
                      src="/images/hero/jguard.png"
                      alt=""
                      width={48}
                      height={48}
                      className={cn('size-12 shrink-0', thai && 'md:size-[min(4.4cqw,44px)]')}
                    />
                  ) : (
                    <PlatformLogo
                      platform={name}
                      size="lg"
                      className={thai ? 'md:size-[min(4.8cqw,48px)] md:rounded-[min(1.5cqw,15px)]' : undefined}
                    />
                  )}
                  <div className={cn('min-w-0', !guard && 'flex-auto', thai && guard && 'md:contents')}>
                    <h3
                      className={cn(
                        'text-base font-bold text-slate-900',
                        thai && 'md:text-[min(1.6cqw,16px)] md:leading-[min(2.4cqw,24px)] md:text-[#172f50]',
                        thai && guard && 'md:self-start md:pt-[min(0.2cqw,2px)]',
                      )}
                    >
                      {name}
                    </h3>
                    <p
                      className={cn(
                        'mt-0.5 text-xs font-semibold',
                        subtitle,
                        thai && 'md:mt-[min(0.2cqw,2px)] md:tracking-[0.05em] md:text-[min(1.2cqw,12px)] md:leading-[min(1.8cqw,18px)]',
                        thai && guard && 'md:col-span-2 md:mt-0 md:pl-[min(0.1cqw,1px)]',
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
                      'md:mt-[min(1.2cqw,12px)] md:whitespace-pre-line md:tracking-[0.02em] md:text-[min(1.3cqw,13px)] md:leading-[min(2.2cqw,22px)] md:text-[#425b79]',
                    thai && guard && 'md:mt-[min(0.7cqw,7px)] md:leading-[min(2.1cqw,21px)]',
                    thai && name === 'JNITI' && 'md:max-w-[min(40cqw,400px)] md:text-[min(1.4cqw,14px)] md:leading-[min(2.3cqw,23px)]',
                  )}
                >
                  {description}
                </p>
                <div className={cn('mt-4 flex flex-wrap gap-2', thai && 'md:mt-auto md:gap-[min(0.6cqw,6px)] md:pt-[min(0.5cqw,5px)]')}>
                  {features.map(({ icon: Icon, label, width }) => (
                    <span
                      key={label}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium',
                        chip,
                        thai &&
                          'md:min-h-[min(2.7cqw,27px)] md:gap-[min(0.6cqw,6px)] md:rounded-[min(0.8cqw,8px)] md:px-[min(1cqw,10px)] md:py-0 md:text-[min(1.1cqw,11px)] md:font-normal',
                        thai && width,
                      )}
                    >
                      <Icon className={cn('size-3.5', thai && 'md:hidden')} aria-hidden="true" />
                      {thai && (
                        <span className="hidden size-[min(0.6cqw,6px)] rounded-full bg-current md:block" aria-hidden="true" />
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
