import { ArrowRight } from 'lucide-react';
import { ECOSYSTEM_BENEFITS_COPY, MASONRY_ITEMS, type MasonryCardItem } from '../data/ecosystemData';
import { cn } from '../lib/utils';

const TONE_CLASSES: Record<MasonryCardItem['tone'], { tag: string; border: string }> = {
  blue: { tag: 'bg-blue-50 text-blue-700', border: 'border-blue-100' },
  sky: { tag: 'bg-sky-50 text-sky-700', border: 'border-sky-100' },
  amber: { tag: 'bg-amber-50 text-amber-800', border: 'border-amber-100' },
  emerald: { tag: 'bg-emerald-50 text-emerald-700', border: 'border-emerald-100' },
  slate: { tag: 'bg-slate-100 text-slate-700', border: 'border-slate-200' },
};

const CARD_LAYOUTS = [
  { span: 'lg:col-span-7', mediaHeight: 'h-52 sm:h-60' },
  { span: 'lg:col-span-5', mediaHeight: 'h-52 sm:h-60' },
  { span: 'lg:col-span-4', mediaHeight: 'h-40' },
  { span: 'lg:col-span-4', mediaHeight: 'h-40' },
  { span: 'lg:col-span-4', mediaHeight: 'h-40' },
  { span: 'lg:col-span-12', mediaHeight: 'h-48 sm:h-56' },
] as const;

export function EcosystemBenefitsSection() {
  return (
    <section aria-labelledby="ecosystem-benefits-heading" className="border-t border-amber-100 bg-[#f7f4ed] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold tracking-[0.18em] text-amber-700 uppercase">{ECOSYSTEM_BENEFITS_COPY.eyebrow}</span>
            <h2 id="ecosystem-benefits-heading" className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              {ECOSYSTEM_BENEFITS_COPY.title}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-xl text-base leading-relaxed text-slate-600">{ECOSYSTEM_BENEFITS_COPY.description}</p>
            <a
              href="#cta"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-amber-300 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              เลือกแพลตฟอร์มที่เหมาะกับคุณ
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {MASONRY_ITEMS.map((item, index) => {
            const layout = CARD_LAYOUTS[index];
            const tone = TONE_CLASSES[item.tone];

            return (
              <article
                key={item.id}
                className={cn(
                  'overflow-hidden rounded-3xl border bg-white shadow-sm transition-shadow hover:shadow-md',
                  layout.span,
                  tone.border
                )}
              >
                <figure className={cn('overflow-hidden bg-slate-100', layout.mediaHeight)}>
                  <img src={item.imageUrl} alt={item.imageAlt} className="size-full object-cover" loading="lazy" />
                </figure>
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={cn('rounded-full px-2.5 py-1 text-[11px] font-bold', tone.tag)}>{item.tag}</span>
                    <span className="text-[11px] font-semibold tracking-wide text-slate-500">{item.platform}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.subtitle}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
