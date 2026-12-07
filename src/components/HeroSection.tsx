import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpDown, BellRing, Check, FileCheck2, LockKeyhole, PackageCheck, RotateCw, ShieldCheck } from 'lucide-react';
import { HERO_DATA } from '../data/ecosystemData';
import { PlatformLogo } from './BrandLogos';
import { TextGenerateTypewriter, type TypewriterWord } from './TextGenerateTypewriter';
import AnimatedBeamFanOut from '@/components/shadcn-space/animated-beam/animated-beam-05';

const TYPEWRITER_PLATFORMS: TypewriterWord[] = [
  { text: 'PMCENTER', className: 'text-blue-700 rounded-full bg-blue-200 px-6 py-0.5' },
  { text: 'JNITI', className: 'text-sky-700 rounded-full bg-sky-200 px-6 py-0.5' },
  {
    text: 'JEAB',
    className: 'rounded-full bg-amber-100 px-6 py-0.5 text-amber-800',
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-white pt-32 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle architectural dot grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-40 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_15%,#000_65%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="text-center text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.18]">
            <span>{HERO_DATA.headlinePrefix}</span>
            <span className="mt-1.5 flex min-h-[1.45em] items-center justify-center">
              <TextGenerateTypewriter words={TYPEWRITER_PLATFORMS} />
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {HERO_DATA.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#cta"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {HERO_DATA.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {HERO_DATA.secondaryCta}
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
            {HERO_DATA.trustPoints.map((point) => (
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
          className="mx-auto mt-14 max-w-5xl"
        >
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
            {/* Safari-style browser chrome */}
            <div className="border-b border-slate-200 bg-slate-100/90 px-3 py-3 sm:px-4">
              <div className="flex items-center gap-3">
                <div className="flex shrink-0 gap-1.5" aria-label="Safari window controls">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500 shadow-inner">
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
            <div className="bg-slate-50/60 p-4 sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  CONNECTED PROPERTY ECOSYSTEM
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  เชื่อมต่อข้อมูลแบบ Real-Time
                </span>
              </div>
              {/* Top WebApp Hub: PMCENTER */}
              <div className="rounded-2xl border-t-4 border-t-blue-700 border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3.5">
                    <PlatformLogo platform="PMCENTER" size="lg" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-base font-bold text-slate-900 sm:text-lg">PMCENTER</h2>
                        <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700">
                          WEB APPLICATION
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                        ศูนย์กลางบริหารจัดการโครงการ ข้อมูลทะเบียน ประกาศ บิล และรายงานภาพรวมบนเว็บ
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center sm:shrink-0">
                    <div className="rounded-xl bg-slate-50 px-3 py-2">
                      <div className="text-[11px] text-slate-500">ทะเบียนยูนิต</div>
                      <div className="text-xs font-bold text-slate-800">ศูนย์กลาง</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 px-3 py-2">
                      <div className="text-[11px] text-slate-500">บิล & ประกาศ</div>
                      <div className="text-xs font-bold text-blue-700">ซิงก์ทันที</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 px-3 py-2">
                      <div className="text-[11px] text-slate-500">Ticket & รปภ.</div>
                      <div className="text-xs font-bold text-emerald-700">ตรวจสอบได้</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* PMCENTER connection paths to the two mobile apps */}
              <div className="my-4 flex justify-center md:hidden">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
                  <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                  ซิงก์การแจ้งเตือนสองทางทันที
                </div>
              </div>
              <AnimatedBeamFanOut reducedMotion={Boolean(prefersReducedMotion)} />

              {/* Bottom MobileApps: JEAB & JNITI */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* JEAB */}
                <div className="rounded-2xl border border-amber-200/80 bg-white p-5 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <PlatformLogo platform="JEAB" size="lg" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">JEAB</h3>
                        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                          MOBILE APP
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-amber-700">
                        สำหรับลูกบ้าน / ผู้อยู่อาศัย
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        รับแจ้งเตือนพัสดุ ข่าวสาร บิลค่าใช้จ่าย และกดประทับตรา e-Stamp ได้ง่ายในมือคุณ
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800">
                      <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" /> พัสดุ & นอกเวลา
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> e-Stamp
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800">
                      <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" /> คัดลอกเลขบัญชี
                    </span>
                  </div>
                </div>

                {/* JNITI */}
                <div className="rounded-2xl border border-sky-200/80 bg-white p-5 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <PlatformLogo platform="JNITI" size="lg" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">JNITI</h3>
                        <span className="rounded-md bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-800">
                          MOBILE APP
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-sky-700">
                        สำหรับเจ้าหน้าที่นิติบุคคล
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        จัดการงานภาคสนาม แจ้งข่าวสาร บันทึกรับพัสดุ และตอบกลับลูกบ้านได้คล่องตัวบนมือถือ
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-sky-800">
                      <BellRing className="h-3.5 w-3.5" aria-hidden="true" /> ประกาศฉับไว
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-sky-800">
                      <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" /> รับพัสดุหน้างาน
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-sky-800">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> รับ Ticket ทันที
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-xs font-medium text-slate-500">
                อัตลักษณ์เดียวกัน: บ้าน PMCENTER เชื่อมการพูดคุยระหว่างลูกบ้าน JEAB และนิติฯ JNITI อย่างไร้รอยต่อ
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
