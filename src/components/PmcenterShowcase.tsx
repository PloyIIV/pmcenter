import { useState } from 'react';
import {
  Building2, Clock, Megaphone, Package, Receipt, ShieldCheck, Wrench,
} from 'lucide-react';
import { pmcenterFeatures } from '../data/pmcenterFeatures';
import type { Locale } from '../i18n/locale';
import { cn } from '../lib/utils';

const icons = { Building2, Clock, Megaphone, Package, Receipt, ShieldCheck, Wrench };

export function PmcenterShowcase({ locale }: { locale: Locale }) {
  const [index, setIndex] = useState(0);
  const feature = pmcenterFeatures[index];
  const { title } = feature[locale];
  const english = locale === 'en';
  return (
    <div className="mx-auto max-w-[986px] text-slate-900">
      <span className="sr-only" aria-live="polite">{title}</span>
      <div className="mx-auto w-[92%] rounded-t-xl bg-[#e0e7ef] p-[1.6%] pb-[2%]">
        <div className="grid bg-white sm:grid-cols-[25%_1fr]">
          <div className="px-2 py-2 sm:py-3">
            <p className="px-1.5 text-sm font-extrabold tracking-tight text-blue-700 md:text-lg">PMCENTER</p>
            <p className="mt-4 mb-1 hidden px-1.5 text-xs font-medium text-slate-500 sm:block">
              {english ? 'Project menu' : 'เมนูโครงการ'}
            </p>
            <div
              role="group"
              aria-label={english ? 'PMCENTER features' : 'ฟีเจอร์ PMCENTER'}
              className="mt-1 grid grid-cols-2 gap-1 sm:grid-cols-1"
            >
              {pmcenterFeatures.map((item, i) => {
                const Icon = icons[item.icon];
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={i === index}
                    onClick={() => setIndex(i)}
                    className={cn(
                      'flex min-h-10 cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 text-left text-xs leading-snug font-semibold sm:min-h-8 lg:min-h-9 xl:min-h-11 xl:text-sm',
                      i === index ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
                    )}
                  >
                    <Icon className="shrink-0" size={16} aria-hidden="true" />
                    {item[locale].title}
                  </button>
                );
              })}
            </div>
          </div>
          <img
            src={`/images/carousel/pmcenter/${feature.id}.svg`}
            alt={english ? `Example screen in Thai — ${title}` : `ภาพจำลองหน้าจอ${title}`}
            width={1015}
            height={720}
            className="h-full w-full bg-[#f5f8fd] object-contain object-top"
          />
        </div>
      </div>
      <div className="h-2 rounded-b-[50%] bg-linear-to-b from-[#b5c2d2] via-[#e6edf5] to-[#98a6b7] shadow-lg sm:h-4">
        <div className="mx-auto h-1/2 w-1/6 rounded-b-xl bg-[#b9c6d6]" />
      </div>
    </div>
  );
}
