function SkeletonBlock({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-lg bg-slate-200/80 ${className}`} />;
}

export function NavbarSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="กำลังโหลดแถบนำทาง"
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

export function HeroSkeleton() {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label="กำลังโหลดส่วนแนะนำหลัก"
      className="mx-auto max-w-6xl px-4 pt-32 pb-16 sm:px-6 lg:px-8"
    >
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
      <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50/80">
        <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-100 p-4">
          <SkeletonBlock className="h-3 w-12 rounded-full" />
          <SkeletonBlock className="h-8 flex-1 rounded-lg bg-slate-200" />
        </div>
        <div className="m-4 grid grid-cols-1 gap-5 md:m-6 md:grid-cols-3">
          <SkeletonBlock className="h-48 rounded-2xl" />
          <SkeletonBlock className="h-48 rounded-2xl" />
          <SkeletonBlock className="h-48 rounded-2xl" />
        </div>
      </div>
    </section>
  );
}

export function FeatureCarouselSkeleton() {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label="กำลังโหลดข้อมูล 3 แพลตฟอร์มหลัก"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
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
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-3xl border border-slate-200 bg-white p-6">
            <SkeletonBlock className="h-5 w-24 rounded-full" />
            <SkeletonBlock className="mt-4 h-6 w-3/4" />
            <SkeletonBlock className="mt-2 h-4 w-full" />
            <SkeletonBlock className="mt-6 h-52 w-full rounded-2xl" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function WorkflowSkeleton() {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label="กำลังโหลดขั้นตอนการทำงานเชื่อมโยง"
      className="border-y border-slate-100 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <SkeletonBlock className="h-7 w-52 rounded-full" />
          <SkeletonBlock className="mt-5 h-10 w-full max-w-2xl" />
          <SkeletonBlock className="mt-4 h-5 w-full max-w-3xl" />
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="space-y-3">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 sm:px-6">
                <div className="flex items-start justify-between gap-4">
                  <SkeletonBlock className="h-6 w-3/5" />
                  <SkeletonBlock className="h-7 w-24 rounded-full" />
                </div>
                <SkeletonBlock className="mt-3 h-4 w-full" />
                <SkeletonBlock className="mt-2 h-4 w-4/5" />
              </div>
            ))}
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <SkeletonBlock className="h-9 w-3/4" />
            <SkeletonBlock className="mt-4 h-4 w-full" />
            <SkeletonBlock className="mt-2 h-4 w-4/5" />
            <div className="mt-7 space-y-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="rounded-3xl border border-slate-200 bg-white p-5">
                  <div className="flex gap-3">
                    <SkeletonBlock className="h-12 w-12 shrink-0 rounded-2xl" />
                    <div className="flex-1">
                      <SkeletonBlock className="h-4 w-32" />
                      <SkeletonBlock className="mt-3 h-5 w-4/5" />
                      <SkeletonBlock className="mt-2 h-4 w-full" />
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

export function FaqSkeleton() {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label="กำลังโหลดคำถามที่พบบ่อย"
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

export function CtaMasonrySkeleton() {
  return (
    <section role="status" aria-busy="true" aria-label="กำลังโหลดส่วนเริ่มต้นใช้งาน" className="bg-slate-950 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <SkeletonBlock className="h-4 w-36 rounded-full bg-slate-800" />
          <SkeletonBlock className="mt-4 h-10 w-96 max-w-full bg-slate-800" />
          <SkeletonBlock className="mt-3 h-4 w-80 max-w-full bg-slate-800" />
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <SkeletonBlock className="h-12 w-48 rounded-xl bg-slate-800" />
            <SkeletonBlock className="h-12 w-40 rounded-xl bg-slate-800" />
          </div>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="min-h-[470px] rounded-3xl border border-slate-800 bg-white/[0.035] p-5">
              <SkeletonBlock className="h-12 w-12 rounded-2xl bg-slate-800" />
              <SkeletonBlock className="mt-3 h-5 w-40 bg-slate-800" />
              <SkeletonBlock className="mt-6 h-60 w-full rounded-2xl bg-slate-800" />
              <SkeletonBlock className="mt-5 h-11 w-full rounded-xl bg-slate-800" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EcosystemBenefitsSkeleton() {
  return (
    <section role="status" aria-busy="true" aria-label="กำลังโหลดจุดเด่นของระบบ" className="border-t border-amber-100 bg-[#f7f4ed] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SkeletonBlock className="h-4 w-52 rounded-full" />
            <SkeletonBlock className="mt-4 h-11 w-full max-w-xl" />
            <SkeletonBlock className="mt-2 h-11 w-4/5 max-w-lg" />
          </div>
          <div className="lg:col-span-5">
            <SkeletonBlock className="h-4 w-full max-w-md" />
            <SkeletonBlock className="mt-2 h-4 w-4/5 max-w-sm" />
            <SkeletonBlock className="mt-5 h-11 w-52 rounded-xl" />
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {[
            'lg:col-span-7',
            'lg:col-span-5',
            'lg:col-span-4',
            'lg:col-span-4',
            'lg:col-span-4',
            'lg:col-span-12',
          ].map((span, i) => (
            <div key={i} className={`${span} overflow-hidden rounded-3xl border border-slate-200 bg-white`}>
              <SkeletonBlock className={`${i < 2 ? 'h-60' : i === 5 ? 'h-56' : 'h-40'} w-full rounded-none`} />
              <div className="p-5 sm:p-6">
                <SkeletonBlock className="h-5 w-24 rounded-full" />
                <SkeletonBlock className="mt-4 h-5 w-3/4" />
                <SkeletonBlock className="mt-2 h-4 w-full" />
                <SkeletonBlock className="mt-2 h-4 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FooterSkeleton() {
  return (
    <footer
      role="status"
      aria-busy="true"
      aria-label="กำลังโหลดส่วนท้ายเว็บไซต์"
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
