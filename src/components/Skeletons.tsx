import type { Locale } from '../i18n/locale';
function SkeletonBlock({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-lg bg-slate-200/80 ${className}`} />;
}

export function NavbarSkeleton({ locale }: { locale: Locale }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={locale === 'en' ? "Loading navigation" : "กำลังโหลดแถบนำทาง"}
      className="fixed inset-x-0 top-4 z-50 mx-auto max-w-4xl px-4"
    >
      <div className="flex items-center justify-between rounded-full border border-slate-200/80 bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-md">
        <div className="flex items-center">
          <SkeletonBlock className="h-7 w-7 rounded-lg" />
        </div>
        <div className="hidden items-center gap-5 md:flex">
          <SkeletonBlock className="h-3.5 w-14" />
          <SkeletonBlock className="h-3.5 w-24" />
          <SkeletonBlock className="h-3.5 w-20" />
          <SkeletonBlock className="h-3.5 w-24" />
        </div>
        <SkeletonBlock className="h-9 w-28 rounded-full" />
      </div>
    </div>
  );
}

export function HeroSkeleton({ locale }: { locale: Locale }) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label={locale === 'en' ? "Loading the introduction" : "กำลังโหลดส่วนแนะนำหลัก"}
      className="hero-surface relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-24"
    >
      <div aria-hidden="true" className="hero-artwork-blur pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-artwork pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[78rem] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <SkeletonBlock className="h-11 w-full max-w-2xl" />
        <SkeletonBlock className="mt-3 h-11 w-4/5 max-w-xl" />
        <SkeletonBlock className="mt-5 h-4 w-full max-w-xl" />
        <SkeletonBlock className="mt-2 h-4 w-3/4 max-w-lg" />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <SkeletonBlock className="h-12 w-48 rounded-full" />
          <SkeletonBlock className="h-12 w-40 rounded-full" />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <SkeletonBlock className="h-4 w-40" />
          <SkeletonBlock className="h-4 w-40" />
          <SkeletonBlock className="h-4 w-44" />
        </div>
      </div>
        <div className="mt-14 overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50/80">
        <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-100 p-4">
          <SkeletonBlock className="h-3 w-12 rounded-full" />
          <SkeletonBlock className="h-8 flex-1 rounded-lg bg-slate-200" />
        </div>
        <div className="mx-auto max-w-[1096px] p-4 md:aspect-[1000/444] md:max-h-[444px] md:px-[1.2%] md:py-[1.8%]">
          <div className="mb-4 flex justify-between md:h-[7%] md:mb-[1.8%]">
            <SkeletonBlock className="h-6 w-1/3" />
            <SkeletonBlock className="h-6 w-1/4 rounded-full" />
          </div>
          <SkeletonBlock className="h-36 rounded-2xl md:h-[24%]" />
          <div className="h-14 md:h-[12%]" />
          <div className="grid grid-cols-1 gap-4 md:h-[52%] md:grid-cols-[22.3%_3.4%_26%_3.2%_1fr] md:gap-0">
            <SkeletonBlock className="h-48 rounded-2xl md:h-full" />
            <SkeletonBlock className="h-48 rounded-2xl md:col-start-3 md:h-full" />
            <SkeletonBlock className="h-48 rounded-2xl md:col-start-5 md:h-full" />
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

export function FeatureCarouselSkeleton({ locale }: { locale: Locale }) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label={locale === 'en' ? "Loading platforms" : "กำลังโหลดข้อมูล 3 แพลตฟอร์มหลัก"}
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <SkeletonBlock className="h-5 w-28 rounded-full" />
          <SkeletonBlock className="mt-4 h-9 w-80 max-w-full" />
          <SkeletonBlock className="mt-3 h-4 w-96 max-w-full" />
          <div className="mt-8 flex flex-wrap justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1.5">
            <SkeletonBlock className="h-10 w-32 rounded-full" />
            <SkeletonBlock className="h-10 w-28 rounded-full" />
            <SkeletonBlock className="h-10 w-28 rounded-full" />
          </div>
        </div>
        <div className="mx-auto mt-5 max-w-[986px]">
          <div className="mx-auto w-[92%] rounded-xl bg-slate-100 p-[1.6%]">
            <div className="grid sm:grid-cols-[25%_1fr]">
              <div className="grid grid-cols-2 gap-1 p-2 sm:grid-cols-1 sm:pt-16">
                {Array.from({ length: 7 }, (_, i) => <SkeletonBlock key={i} className="h-10 rounded-md sm:h-8 lg:h-9 xl:h-11" />)}
              </div>
              <SkeletonBlock className="aspect-[1015/720] w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WorkflowSkeleton({ locale }: { locale: Locale }) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label={locale === 'en' ? "Loading workflows" : "กำลังโหลดขั้นตอนการทำงานเชื่อมโยง"}
      className="border-y border-slate-200/80 bg-slate-50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <SkeletonBlock className="h-8 w-full max-w-lg" />
          <SkeletonBlock className="mt-2.5 h-3.5 w-full max-w-xl" />
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="space-y-3">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:px-4">
                <div className="flex items-start justify-between gap-4">
                  <SkeletonBlock className="h-4 w-3/5" />
                  <SkeletonBlock className="h-5 w-16 rounded-full" />
                </div>
                <SkeletonBlock className="mt-1.5 h-3 w-full" />
                <SkeletonBlock className="mt-1 h-3 w-4/5" />
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 sm:p-5">
            <SkeletonBlock className="h-7 w-3/4" />
            <SkeletonBlock className="mt-2 h-3 w-full" />
            <SkeletonBlock className="mt-1 h-3 w-4/5" />
            <div className="mt-4 space-y-2.5">
              {[1, 2, 3].map((item) => (
                <div key={item} className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="flex gap-2.5">
                    <SkeletonBlock className="h-7 w-7 shrink-0 rounded-lg" />
                    <div className="flex-1">
                      <SkeletonBlock className="h-3 w-24" />
                      <SkeletonBlock className="mt-1.5 h-3.5 w-4/5" />
                      <SkeletonBlock className="mt-1 h-3 w-full" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSkeleton({ locale }: { locale: Locale }) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label={locale === 'en' ? "Loading frequently asked questions" : "กำลังโหลดคำถามที่พบบ่อย"}
      className="border-y border-slate-200/70 bg-slate-50/80 py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <SkeletonBlock className="h-5 w-20 rounded-full" />
          <SkeletonBlock className="mt-3 h-9 w-64" />
          <SkeletonBlock className="mt-3 h-4 w-80 max-w-full" />
        </div>
        <div className="mt-10 space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between gap-4">
                <SkeletonBlock className="h-5 w-3/4" />
                <SkeletonBlock className="h-7 w-7 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaMasonrySkeleton({ locale }: { locale: Locale }) {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label={locale === 'en' ? "Loading download and contact options" : "กำลังโหลดส่วนเริ่มต้นใช้งาน"}
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-40 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_15%,#000_65%,transparent_100%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <SkeletonBlock className="h-4 w-36 rounded-full bg-amber-100" />
          <SkeletonBlock className="mt-4 h-10 w-96 max-w-full" />
          <SkeletonBlock className="mt-3 h-4 w-80 max-w-full" />
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <SkeletonBlock className="h-12 w-48 rounded-full bg-blue-100" />
            <SkeletonBlock className="h-12 w-40 rounded-full" />
          </div>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="min-h-[400px] rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-lg shadow-slate-900/5">
              <SkeletonBlock className="h-12 w-12 rounded-2xl" />
              <SkeletonBlock className="mt-3 h-5 w-40" />
              <SkeletonBlock className="mt-5 h-56 w-full rounded-2xl sm:h-60" />
              <SkeletonBlock className="mt-4 h-11 w-full rounded-xl bg-slate-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EcosystemBenefitsSkeleton({ locale }: { locale: Locale }) {
  return (
    <section role="status" aria-busy="true" aria-label={locale === 'en' ? "Loading ecosystem benefits" : "กำลังโหลดจุดเด่นของระบบ"} className="border-t border-slate-100 bg-white py-7 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SkeletonBlock className="mx-auto h-8 w-3/4 max-w-lg" />
          <SkeletonBlock className="mx-auto mt-3 h-4 w-full max-w-xl" />
          <SkeletonBlock className="mx-auto mt-2 h-4 w-3/4 max-w-lg" />
        </div>
        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(17rem,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12">
          <div className="flex min-h-80 items-center justify-center sm:min-h-[27rem] lg:min-h-[35rem]">
            <SkeletonBlock className="h-80 w-48 rounded-3xl sm:h-[27rem] sm:w-64 lg:h-[33rem] lg:w-72" />
          </div>
          <div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex min-h-[76px] items-center gap-3 py-3 first:pt-0 last:pb-0 sm:gap-4 sm:py-3.5">
                <SkeletonBlock className="my-2 size-12 shrink-0 rounded-xl sm:size-14" />
                <div className="min-w-0 flex-1">
                  <SkeletonBlock className="h-4 w-3/5" />
                  <SkeletonBlock className="mt-2 h-3 w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterSkeleton({ locale }: { locale: Locale }) {
  return (
    <footer
      role="status"
      aria-busy="true"
      aria-label={locale === 'en' ? "Loading the footer" : "กำลังโหลดส่วนท้ายเว็บไซต์"}
      className="border-t border-slate-200 bg-slate-950 py-14"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="h-9 w-9 rounded-xl bg-slate-800" />
          <SkeletonBlock className="h-9 w-9 rounded-xl bg-slate-800" />
          <SkeletonBlock className="h-9 w-9 rounded-xl bg-slate-800" />
        </div>
        <SkeletonBlock className="mt-4 h-5 w-48 bg-slate-800" />
        <SkeletonBlock className="mt-2 h-4 w-72 bg-slate-800" />
        <div className="mt-6 flex flex-wrap justify-center gap-6">
          <SkeletonBlock className="h-4 w-16 bg-slate-800" />
          <SkeletonBlock className="h-4 w-20 bg-slate-800" />
          <SkeletonBlock className="h-4 w-20 bg-slate-800" />
          <SkeletonBlock className="h-4 w-24 bg-slate-800" />
        </div>
      </div>
    </footer>
  );
}
