import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpDown, BellRing, Check, LockKeyhole, PackageCheck, RotateCw, ShieldCheck } from 'lucide-react';
import type { Locale } from '../i18n/locale';
import { englishHero } from '../i18n/english-hero';
import { HERO_DATA } from '../data/ecosystemData';
import { PlatformLogo } from './BrandLogos';
import { TextGenerateTypewriter, type TypewriterWord } from './TextGenerateTypewriter';
import AnimatedBeamFanOut, { BracketFlowOverlay, JGuardToJeabLink } from '@/components/shadcn-space/animated-beam/animated-beam-05';

const JGUARD_LOGO = '/images/hero/jguard.png';

const TYPEWRITER_PLATFORMS: TypewriterWord[] = [
  { text: 'PMCENTER', className: 'text-blue-700 rounded-full bg-blue-200 px-6 py-0.5' },
  { text: 'JNITI', className: 'text-sky-700 rounded-full bg-sky-200 px-6 py-0.5' },
  {
    text: 'JEAB',
    className: 'rounded-full bg-amber-100 px-6 py-0.5 text-amber-800',
  },
];

export function HeroSection({ locale }: { locale: Locale }) {
  const english = locale === 'en';
  const copy = english ? englishHero : HERO_DATA;
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="hero-surface relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-24"
    >
      <div aria-hidden="true" className="hero-artwork-blur pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-artwork pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="text-center text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.18]">
            <span>{copy.headlinePrefix}</span>
            <span className="mt-1.5 flex min-h-[1.45em] items-center justify-center">
              <TextGenerateTypewriter words={TYPEWRITER_PLATFORMS} />
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {copy.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#cta"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {copy.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {copy.secondaryCta}
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
            {copy.trustPoints.map((point) => (
              <li key={point} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Hero Centered Image / Interactive Connected Ecosystem Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
          className="mx-auto mt-14 max-w-[1002px]"
        >
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
            {/* Safari-style browser chrome */}
            <div className="border-b border-slate-200 bg-slate-100/90 px-3 py-3 sm:px-4">
              <div className="flex items-center gap-3">
                <div className="flex shrink-0 gap-1.5" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex min-w-0 flex-auto items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500 shadow-inner">
                  <LockKeyhole className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span className="truncate">pmcenter.yoursolution.co.th</span>
                  <RotateCw className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                </div>
                {/* <span className="hidden text-[11px] font-bold tracking-wider text-slate-500 uppercase sm:inline">
                  SAFARI
                </span> */}
              </div>
            </div>

            {/* Ecosystem Architecture Diagram */}
            {!english && (
              <div className="relative hidden md:block" aria-hidden="true">
                <img
                  src="/images/hero/PMCENTER-Soft-Bracket-Flow.png"
                  width={1000}
                  height={444}
                  className="block w-full"
                  alt=""
                />
                {/* The Thai desktop artwork includes four baked-in platform labels. */}
                <svg viewBox="0 0 1000 444" className="pointer-events-none absolute inset-0 size-full" fill="white">
                  <rect x="202" y="90" width="119" height="26" />
                  <rect x="76" y="256" width="83" height="25" />
                  <rect x="349" y="231" width="85" height="26" />
                  <rect x="640" y="231" width="86" height="26" />
                </svg>
                {/* Cover the original icon in the 1000 × 444 Thai artwork. */}
                <img
                  src={JGUARD_LOGO}
                  alt=""
                  className="absolute left-[2.6%] top-[52.25%] aspect-square w-[4.4%] bg-white"
                />
                <BracketFlowOverlay reducedMotion={Boolean(prefersReducedMotion)} />
              </div>
            )}
            {/* Keep the diagram content available to screen readers in both languages. */}
            <div className={english ? 'bg-slate-50/60 p-4 md:px-3' : 'bg-slate-50/60 p-4 sm:p-6 md:sr-only'}>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  CONNECTED PROPERTY ECOSYSTEM
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  {english ? englishHero.connected : 'เชื่อมต่อข้อมูลแบบ Real-Time'}
                </span>
              </div>
              {/* Top WebApp Hub: PMCENTER */}
              <div className="rounded-2xl border-t-4 border-t-blue-700 border border-slate-200 bg-white px-4 py-5 shadow-xs md:px-5">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-3.5 md:flex md:items-center">
                    <PlatformLogo platform="PMCENTER" size="lg" />
                    <div>
                      <h2 className="text-base font-bold text-slate-900 sm:text-lg">PMCENTER</h2>
                      <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                        {english ? englishHero.hub : 'ศูนย์กลางบริหารจัดการโครงการ ข้อมูลทะเบียน ประกาศ บิล และรายงานภาพรวมบนเว็บ'}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center sm:shrink-0">
                    <div className="rounded-xl bg-slate-50 px-3 py-2">
                      <div className="text-[11px] text-slate-500">{english ? englishHero.units : 'ทะเบียนยูนิต'}</div>
                      <div className="text-xs font-bold text-slate-800">{english ? englishHero.central : 'ศูนย์กลาง'}</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 px-3 py-2">
                      <div className="text-[11px] text-slate-500">{english ? englishHero.billing : 'บิล & ประกาศ'}</div>
                      <div className="text-xs font-bold text-blue-700">{english ? englishHero.updates : 'ซิงก์ทันที'}</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 px-3 py-2">
                      <div className="text-[11px] text-slate-500">{english ? englishHero.security : 'Ticket & รปภ.'}</div>
                      <div className="text-xs font-bold text-emerald-700">{english ? englishHero.traceable : 'ตรวจสอบได้'}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* PMCENTER connection path fallback for smaller screens */}
              <div className="my-4 flex justify-center md:hidden">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
                  <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                  {english ? englishHero.mobileConnection : 'ซิงก์ข้อมูลระหว่างทุกทีมแบบ Real-Time'}
                </div>
              </div>
              {english && <AnimatedBeamFanOut reducedMotion={Boolean(prefersReducedMotion)} />}

              {/* Connected apps: security, residents, and property-management staff */}
              <div className="relative grid grid-cols-1 gap-4 md:grid-cols-[18%_3.8%_27.25%_1.65%_1fr] md:gap-0">
                {/* JGUARD */}
                <div className="rounded-2xl border border-orange-200/90 bg-white p-4 shadow-xs">
                  <div className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-3.5 md:flex md:flex-wrap md:items-start md:gap-2">
                    <img src={JGUARD_LOGO} alt="" width={48} height={48} className="size-12 shrink-0" />
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-slate-900">JGUARD</h3>
                      <p className="mt-0.5 text-xs font-semibold text-orange-700">
                        {english ? 'For on-site teams' : HERO_DATA.guardAudience}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {english ? 'Daily tools for security guards, patrol teams and housekeeping staff.' : HERO_DATA.guardTools}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-orange-50 px-2.5 py-1 text-[11px] font-medium text-orange-800">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> {english ? 'On-site work' : 'งานภาคสนาม'}
                    </span>
                  </div>
                </div>

                {/* JEAB */}
                <div className="md:col-start-3 rounded-2xl border border-amber-200/80 bg-white p-4 shadow-xs">
                  <div className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-3.5 md:flex md:flex-wrap md:items-start lg:flex-nowrap">
                    <PlatformLogo platform="JEAB" size="lg" />
                    <div className="min-w-0 flex-auto">
                      <h3 className="text-base font-bold text-slate-900">JEAB</h3>
                      <p className="mt-0.5 text-xs font-semibold text-amber-700">
                        {english ? englishHero.residents : 'สำหรับลูกบ้าน / ผู้อยู่อาศัย'}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {english ? englishHero.residentTools : 'รับแจ้งเตือนพัสดุ ข่าวสาร บิลค่าใช้จ่าย และกดประทับตรา e-Stamp ได้ง่ายในมือคุณ'}
                      </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800">
                      <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" /> {english ? englishHero.parcels : HERO_DATA.parcels}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> e-Stamp
                    </span>
                  </div>
                </div>

                {/* JNITI */}
                <div className="md:col-start-5 rounded-2xl border border-sky-200/80 bg-white p-4 shadow-xs">
                  <div className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-3.5 md:flex md:flex-wrap md:items-start lg:flex-nowrap">
                    <PlatformLogo platform="JNITI" size="lg" />
                    <div className="min-w-0 flex-auto">
                      <h3 className="text-base font-bold text-slate-900">JNITI</h3>
                      <p className="mt-0.5 text-xs font-semibold text-sky-700">
                        {english ? englishHero.staff : 'สำหรับเจ้าหน้าที่นิติบุคคล'}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {english ? englishHero.staffTools : 'จัดการงานภาคสนาม แจ้งข่าวสาร บันทึกรับพัสดุ และตอบกลับลูกบ้านได้คล่องตัวบนมือถือ'}
                      </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-sky-800">
                      <BellRing className="h-3.5 w-3.5" aria-hidden="true" /> {english ? englishHero.announcements : 'ประกาศฉับไว'}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-sky-800">
                      <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" /> {english ? englishHero.inboundParcels : 'รับพัสดุหน้างาน'}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-sky-800">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> {english ? englishHero.tickets : 'รับ Ticket ทันที'}
                    </span>
                  </div>
                </div>
                {english && <JGuardToJeabLink />}
              </div>

              <p className="mt-4 text-center text-xs font-medium text-slate-500">
                {english ? englishHero.connectedApps : 'ศูนย์กลางเดียว เชื่อมงาน รปภ. ลูกบ้าน และเจ้าหน้าที่นิติฯ ได้อย่างไร้รอยต่อ'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
