import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { CtaMasonrySection } from './components/CtaMasonrySection';
import { DemoRequestModal } from './components/DemoRequestModal';
import { EcosystemBenefitsSection } from './components/EcosystemBenefitsSection';
import { FaqSection } from './components/FaqSection';
import { FeatureCarouselSection } from './components/FeatureCarouselSection';
import { FloatingNavbar } from './components/FloatingNavbar';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { WorkflowSection } from './components/WorkflowSection';
import {
  CtaMasonrySkeleton,
  EcosystemBenefitsSkeleton,
  FaqSkeleton,
  FeatureCarouselSkeleton,
  FooterSkeleton,
  HeroSkeleton,
  NavbarSkeleton,
  WorkflowSkeleton,
} from './components/Skeletons';

const INITIAL_LOAD_MS = 1000;

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, INITIAL_LOAD_MS);
    return () => clearTimeout(timer);
  }, [isLoading]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900">
        {isLoading ? <NavbarSkeleton /> : <FloatingNavbar onOpenDemo={() => setDemoModalOpen(true)} />}

        <main>
          {isLoading ? <HeroSkeleton /> : <HeroSection />}

          {isLoading ? (
            <FeatureCarouselSkeleton />
          ) : (
            <FeatureCarouselSection onOpenDemo={() => setDemoModalOpen(true)} />
          )}

          {isLoading ? <WorkflowSkeleton /> : <WorkflowSection />}

          {isLoading ? <EcosystemBenefitsSkeleton /> : <EcosystemBenefitsSection />}

          {isLoading ? <FaqSkeleton /> : <FaqSection />}

          {isLoading ? (
            <CtaMasonrySkeleton />
          ) : (
            <CtaMasonrySection onOpenDemo={() => setDemoModalOpen(true)} />
          )}
        </main>

        {isLoading ? <FooterSkeleton /> : <FooterSection />}

        <DemoRequestModal isOpen={demoModalOpen} onClose={() => setDemoModalOpen(false)} />

        {/* Subtle utility control to replay section skeleton loading state */}
        <button
          type="button"
          onClick={() => setIsLoading(true)}
          disabled={isLoading}
          className="fixed right-4 bottom-4 z-40 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-medium text-slate-600 shadow-md backdrop-blur-xs transition hover:border-blue-300 hover:text-blue-700 disabled:opacity-50"
          title="จำลองการแสดงผล Skeleton ขณะหน้าเว็บกำลังโหลด"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{isLoading ? 'กำลังโหลดข้อมูล...' : 'จำลอง Skeleton Loading'}</span>
        </button>
      </div>
    </MotionConfig>
  );
}

export default App;
