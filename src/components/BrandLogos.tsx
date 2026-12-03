import { useState } from 'react';
import { Building2, ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND_ASSETS, type PlatformKey } from '../data/ecosystemData';
import { cn } from '../lib/utils';

interface PlatformLogoProps {
  platform: PlatformKey;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-7 w-7 rounded-lg',
  md: 'h-9 w-9 rounded-xl',
  lg: 'h-12 w-12 rounded-2xl',
};

const SRC_MAP: Record<PlatformKey, string> = {
  PMCENTER: BRAND_ASSETS.pmcenterLogo,
  JNITI: BRAND_ASSETS.jnitiLogo,
  JEAB: BRAND_ASSETS.jeabLogo,
};

export function PlatformLogo({ platform, size = 'md', className }: PlatformLogoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={cn(
          'inline-flex items-center justify-center border shadow-xs',
          SIZE_MAP[size],
          platform === 'PMCENTER' && 'border-blue-200 bg-blue-600 text-white',
          platform === 'JNITI' && 'border-sky-200 bg-sky-100 text-sky-700',
          platform === 'JEAB' && 'border-amber-200 bg-amber-100 text-amber-700',
          className
        )}
        aria-hidden="true"
      >
        {platform === 'PMCENTER' && <Building2 className="h-4 w-4" />}
        {platform === 'JNITI' && <ShieldCheck className="h-4 w-4" />}
        {platform === 'JEAB' && <Sparkles className="h-4 w-4" />}
      </div>
    );
  }

  return (
    <img
      src={SRC_MAP[platform]}
      alt={`${platform} logo`}
      onError={() => setHasError(true)}
      className={cn('object-cover shadow-xs ring-1 ring-slate-900/5', SIZE_MAP[size], className)}
    />
  );
}

export function EcosystemLogoCluster({ size = 'sm' }: { size?: 'sm' | 'md' }) {
  return (
    <div className="flex items-center -space-x-1.5">
      <PlatformLogo platform="PMCENTER" size={size} className="ring-2 ring-white" />
      <PlatformLogo platform="JNITI" size={size} className="ring-2 ring-white" />
      <PlatformLogo platform="JEAB" size={size} className="ring-2 ring-white" />
    </div>
  );
}
