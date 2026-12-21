import { motion } from 'framer-motion';
import { ArrowRight, Check, LockKeyhole, RotateCw } from 'lucide-react';
import type { Locale } from '../i18n/locale';
import { englishHero } from '../i18n/english-hero';
import { HERO_DATA } from '../data/ecosystemData';
import { HeroDiagram } from './HeroDiagram';
import { TextGenerateTypewriter, type TypewriterWord } from './TextGenerateTypewriter';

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

  return (
    <section
      id="hero"
      className="hero-surface relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-24"
    >
      <div aria-hidden="true" className="hero-artwork-blur pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-artwork pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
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

        {/* Connected ecosystem showcase */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
          className="mt-14"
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
              </div>
            </div>

            <div className={english ? "bg-slate-50/60" : "bg-slate-50/60 md:bg-[#f8fafb]"}>
              <HeroDiagram locale={locale} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
