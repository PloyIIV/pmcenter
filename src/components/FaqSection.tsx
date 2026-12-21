import { getEcosystemContent } from '../i18n/ecosystem-content';
import type { Locale } from '../i18n/locale';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

export function FaqSection({ locale }: { locale: Locale }) {
  const english = locale === 'en';
  const { faq: faqItems } = getEcosystemContent(locale);
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-y border-slate-200/80 bg-slate-50/90 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-bold tracking-wide text-blue-700 uppercase">
            FAQ
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {english ? "Frequently asked questions" : "คำถามที่พบบ่อย"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {english ? "Information for property committee members, property managers, and residents." : "ข้อมูลเบื้องต้นสำหรับคณะกรรมการนิติบุคคล ผู้บริหารโครงการ และผู้อยู่อาศัย"}
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={cn(
                  'overflow-hidden rounded-2xl border bg-white transition-colors',
                  isOpen ? 'border-blue-200 shadow-sm' : 'border-slate-200/90 hover:border-slate-300'
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-600 sm:px-6 sm:py-5"
                  >
                    <span className="text-sm font-bold text-slate-900 sm:text-base">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors',
                        isOpen ? 'bg-blue-700 text-white' : 'bg-blue-50 text-blue-700'
                      )}
                    >
                      <ChevronDown
                        className={cn('h-4 w-4 transition-transform duration-200', isOpen && 'rotate-180')}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-100 px-5 pt-3 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
