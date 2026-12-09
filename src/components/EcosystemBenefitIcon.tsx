import { useReducedMotion } from 'framer-motion';
import {
  type LucideIcon,
  LockKeyhole,
  Megaphone,
  PackageCheck,
  ReceiptText,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { type MasonryCardItem } from '../data/ecosystemData';
import { cn } from '../lib/utils';

const TONE_VISUALS: Record<MasonryCardItem['tone'], { surface: string; icon: string; border: string }> = {
  blue: { surface: 'bg-blue-50', icon: 'text-blue-600', border: 'border-blue-100' },
  sky: { surface: 'bg-sky-50', icon: 'text-sky-600', border: 'border-sky-100' },
  amber: { surface: 'bg-amber-50', icon: 'text-amber-600', border: 'border-amber-100' },
  emerald: { surface: 'bg-emerald-50', icon: 'text-emerald-600', border: 'border-emerald-100' },
  slate: { surface: 'bg-slate-100', icon: 'text-slate-700', border: 'border-slate-200' },
};

const ICON_MOTION: Record<MasonryCardItem['icon'], { Icon: LucideIcon; animationClass: string }> = {
  parcel: { Icon: PackageCheck, animationClass: 'benefit-icon-float' },
  security: { Icon: ShieldCheck, animationClass: 'benefit-icon-breathe' },
  announcement: { Icon: Megaphone, animationClass: 'benefit-icon-wiggle' },
  billing: { Icon: ReceiptText, animationClass: 'benefit-icon-float' },
  ticket: { Icon: Wrench, animationClass: 'benefit-icon-wiggle' },
  privacy: { Icon: LockKeyhole, animationClass: 'benefit-icon-breathe' },
};

interface EcosystemBenefitIconProps {
  icon: MasonryCardItem['icon'];
  tone: MasonryCardItem['tone'];
}

export function EcosystemBenefitIcon({ icon, tone }: EcosystemBenefitIconProps) {
  const prefersReducedMotion = useReducedMotion();
  const visual = TONE_VISUALS[tone];
  const motion = ICON_MOTION[icon];
  const Icon = motion.Icon;

  return (
    <span className={cn('my-2 grid size-12 shrink-0 place-items-center rounded-xl border sm:size-14', visual.surface, visual.border)} aria-hidden="true">
      <Icon className={cn('size-5 sm:size-6', visual.icon, prefersReducedMotion ? undefined : motion.animationClass)} strokeWidth={1.8} />
    </span>
  );
}
