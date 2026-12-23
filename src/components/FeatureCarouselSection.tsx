import { getEcosystemContent } from '../i18n/ecosystem-content';
import type { Locale } from '../i18n/locale';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';
import {
  type PlatformFeatureCard,
  type PlatformKey,
} from '../data/ecosystemData';
import { cn } from '../lib/utils';
import { PlatformLogo } from './BrandLogos';
import { PmcenterShowcase } from './PmcenterShowcase';
import { CardVisualMockup } from './CardVisualMockup';

interface FeatureCarouselSectionProps {
  locale: Locale;
  onOpenDemo: () => void;
}

export function FeatureCarouselSection({ onOpenDemo, locale }: FeatureCarouselSectionProps) {
  const english = locale === 'en';
  const { cards: platformCards, categories: platformCategories } = getEcosystemContent(locale);
  const [activePlatform, setActivePlatform] = useState<PlatformKey>('PMCENTER');
  const [selectedCard, setSelectedCard] = useState<PlatformFeatureCard | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const carouselRef = useRef<HTMLDivElement>(null);
  const closeModalBtnRef = useRef<HTMLButtonElement>(null);

  const currentMeta = platformCategories.find((c) => c.key === activePlatform)!;
  const currentCards = platformCards[activePlatform];

  const checkScrollability = () => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
      const timer = setTimeout(checkScrollability, 220);
      return () => clearTimeout(timer);
    }
  }, [activePlatform]);

  useEffect(() => {
    if (!selectedCard) return;
    closeModalBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCard(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCard]);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = direction === 'left' ? -360 : 360;
    el.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <section id="features" className="bg-white py-20 sm:py-24">
      <div className={cn('mx-auto px-4 sm:px-6 lg:px-8', activePlatform === 'PMCENTER' ? 'max-w-[1440px]' : 'max-w-7xl')}>
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wide text-blue-700 uppercase">
            OUR PLATFORMS
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {english ? "Tools for every role in your property" : "ออกแบบเฉพาะสำหรับทุกบทบาทในโครงการ"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {english ? "Choose a platform to explore its features and see how they work." : "เลือกหมวดหมู่แพลตฟอร์มด้านล่างเพื่อดูความสามารถและขั้นตอนการทำงานของแต่ละระบบในรูปแบบ Carousel"}
          </p>

          {/* 3 Main Platform Category Tabs */}
          <div
            role="tablist"
            aria-label={english ? "Choose a platform" : "เลือกหมวดหมู่แพลตฟอร์ม"}
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-100/80 p-1.5 sm:rounded-full"
          >
            {platformCategories.map((category) => {
              const isSelected = activePlatform === category.key;
              return (
                <button
                  key={category.key}
                  role="tab"
                  type="button"
                  id={`tab-${category.key}`}
                  aria-selected={isSelected}
                  aria-controls={`tabpanel-${category.key}`}
                  onClick={() => setActivePlatform(category.key)}
                  className={cn(
                    'relative inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600',
                    isSelected ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activePlatformPill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-slate-200/80"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <PlatformLogo platform={category.key} size="sm" className="h-5 w-5 rounded-md" />
                    <span>{category.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active category carousel */}
        <div
          id={`tabpanel-${activePlatform}`}
          role="tabpanel"
          aria-labelledby={`tab-${activePlatform}`}
          className={activePlatform === 'PMCENTER' ? 'mt-5' : 'mt-10'}
        >
          {activePlatform === 'PMCENTER' ? <PmcenterShowcase locale={locale} /> : (
          <div className="relative">
            <div
              ref={carouselRef}
              onScroll={checkScrollability}
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
            >
              <AnimatePresence mode="popLayout">
                {currentCards.map((card, idx) => (
                  <motion.article
                    key={card.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, delay: idx * 0.05 }}
                    className={cn(
                      'shrink-0 snap-start',
                      card.imageUrl ? 'w-[260px] sm:w-[290px]' : 'w-[300px] sm:w-[360px]'
                    )}
                  >
                    {card.imageUrl ? (
                      <button
                        type="button"
                        onClick={() => setSelectedCard(card)}
                        aria-label={`${card.categoryLabel}: ${card.title}`}
                        className="group relative flex h-[480px] w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:h-[520px]"
                      >
                        <img
                          src={card.imageUrl}
                          alt={`${card.platform} - ${card.categoryLabel}`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent px-4 pt-10 pb-3.5 text-xs font-semibold text-white">
                          <span>{english ? "View feature details" : "ดูรายละเอียดการทำงาน"}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedCard(card)}
                        className="group flex h-full w-full cursor-pointer flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={cn(
                                'rounded-full px-2.5 py-1 text-[11px] font-semibold',
                                currentMeta.accentBg,
                                currentMeta.accentText
                              )}
                            >
                              {card.categoryLabel}
                            </span>
                            <span className="text-[11px] font-medium text-slate-400">
                              {card.highlightMetric}
                            </span>
                          </div>

                          <h4 className="mt-4 text-lg leading-snug font-bold text-slate-900 group-hover:text-blue-700">
                            {card.title}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {card.summary}
                          </p>
                        </div>

                        <div className="mt-6 space-y-3">
                          <CardVisualMockup type={card.mockupType} locale={locale} />
                          <div className="flex items-center justify-between text-xs font-semibold text-blue-700">
                            <span>{english ? "See how it works" : "คลิกเพื่อดูขั้นตอนการทำงานเชื่อมโยง"}</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      </button>
                    )}
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>

            {/* Carousel Navigation Controls */}
            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => scrollByAmount('left')}
                disabled={!canScrollLeft}
                aria-label={english ? "Previous card" : "เลื่อนดูการ์ดก่อนหน้า"}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount('right')}
                disabled={!canScrollRight}
                aria-label={english ? "Next card" : "เลื่อนดูการ์ดถัดไป"}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          )}
        </div>
      </div>

      {/* Apple Card Expandable Modal */}
      <AnimatePresence>
        {selectedCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCard(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="carousel-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                ref={closeModalBtnRef}
                type="button"
                onClick={() => setSelectedCard(null)}
                aria-label={english ? "Close feature details" : "ปิดหน้าต่างรายละเอียด"}
                className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2.5 pr-10">
                <PlatformLogo platform={selectedCard.platform} size="sm" />
                <span className="text-xs font-bold tracking-wide text-blue-700 uppercase">
                  {selectedCard.platform} • {selectedCard.categoryLabel}
                </span>
              </div>

              <h3 id="carousel-modal-title" className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
                {selectedCard.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {selectedCard.details.overview}
              </p>

              {selectedCard.imageUrl && (
                <div className="mt-5 flex justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <img
                    src={selectedCard.imageUrl}
                    alt={`${selectedCard.platform} - ${selectedCard.categoryLabel}`}
                    className="max-h-[360px] w-auto rounded-2xl object-contain shadow-sm"
                  />
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  {english ? "How it works in practice" : "ขั้นตอนการทำงานเชื่อมโยงในสถานการณ์จริง"}
                </h4>
                <div className="mt-3 space-y-3">
                  {selectedCard.details.workflowSteps.map((ws) => (
                    <div
                      key={ws.step}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5"
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white">
                        {ws.step}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{ws.actor}</div>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {ws.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  {english ? "Benefits for properties and residents" : "ประโยชน์หลักต่อโครงการและลูกบ้าน"}
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedCard.details.keyBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="cursor-pointer rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  {english ? "Close" : "ปิดหน้าต่าง"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCard(null);
                    onOpenDemo();
                  }}
                  className="cursor-pointer rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  {english ? "Request a demo" : "ขอชมการสาธิตระบบ (Demo)"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
