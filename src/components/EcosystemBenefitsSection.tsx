import { ECOSYSTEM_BENEFITS_COPY, MASONRY_ITEMS, type MasonryCardItem } from '../data/ecosystemData';
import { cn } from '../lib/utils';

const TONE_CLASSES: Record<MasonryCardItem['tone'], string> = {
  blue: 'border-blue-200/80 bg-gradient-to-br from-blue-50/80 to-white',
  sky: 'border-sky-200/80 bg-gradient-to-br from-sky-50/80 to-white',
  amber: 'border-amber-200/80 bg-gradient-to-br from-amber-50/80 to-white',
  emerald: 'border-emerald-200/80 bg-gradient-to-br from-emerald-50/80 to-white',
  slate: 'border-slate-200 bg-gradient-to-br from-slate-50 to-white',
};

const TAG_CLASSES: Record<MasonryCardItem['tone'], string> = {
  blue: 'bg-blue-100 text-blue-700',
  sky: 'bg-sky-100 text-sky-700',
  amber: 'bg-amber-100 text-amber-800',
  emerald: 'bg-emerald-100 text-emerald-700',
  slate: 'bg-slate-200 text-slate-700',
};

export function EcosystemBenefitsSection() {
  return (
    <section aria-labelledby="ecosystem-benefits-heading" className="border-t border-slate-100 bg-slate-50/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wide text-blue-700 uppercase">
            {ECOSYSTEM_BENEFITS_COPY.eyebrow}
          </span>
          <h2 id="ecosystem-benefits-heading" className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {ECOSYSTEM_BENEFITS_COPY.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {ECOSYSTEM_BENEFITS_COPY.description}
          </p>
        </div>

        <div className="mt-12 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
          {MASONRY_ITEMS.map((item) => (
            <article
              key={item.id}
              className={cn(
                'flex break-inside-avoid flex-col justify-between rounded-2xl border p-6 shadow-2xs transition hover:shadow-md',
                TONE_CLASSES[item.tone],
                item.heightClass
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={cn('rounded-full px-2.5 py-0.5 text-[11px] font-bold', TAG_CLASSES[item.tone])}>
                    {item.tag}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">{item.platform}</span>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
