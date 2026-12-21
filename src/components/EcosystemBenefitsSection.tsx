import { getEcosystemContent } from '../i18n/ecosystem-content';
import type { Locale } from '../i18n/locale';
import { EcosystemBenefitIcon } from './EcosystemBenefitIcon';

export function EcosystemBenefitsSection({ locale }: { locale: Locale }) {
  const english = locale === 'en';
  const { benefitsCopy: sectionCopy, benefits: benefitItems } = getEcosystemContent(locale);
  return (
    <section aria-labelledby="ecosystem-benefits-heading" className="border-t border-slate-100 bg-white py-7 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <h2 id="ecosystem-benefits-heading" className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            {sectionCopy.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{sectionCopy.description}</p>
        </header>

        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(17rem,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12">
          <figure className="flex min-h-80 items-center justify-center sm:min-h-[27rem] lg:min-h-[35rem]">
            <img
              src="/images/benefits/jeab-mobile-phone-cutout.png"
              alt={english ? "JEAB mobile app preview" : "ตัวอย่างหน้าจอ JEAB MobileApp"}
              className="h-80 w-auto object-contain sm:h-[27rem] lg:h-[33rem]"
              loading="lazy"
            />
          </figure>

          <ul role="list">
            {benefitItems.map((item) => {
              return (
                <li key={item.id}>
                  <article className="flex items-center gap-3 py-3 transition-colors first:pt-0 last:pb-0 sm:gap-4 sm:py-3.5">
                    <EcosystemBenefitIcon icon={item.icon} tone={item.tone} />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{item.subtitle}</p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
