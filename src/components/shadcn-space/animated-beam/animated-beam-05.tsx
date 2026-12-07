import { cn } from '@/lib/utils';
import '@/components/shadcn-space/animated-beam/animated-beam-05.css';

// Paths are drawn in a 400 x 80 viewBox:
// Source at bottom-center of PMCENTER (200, 0), targets at top-center of JEAB (98.4, 80) and JNITI (301.6, 80)
const targets = [
  {
    label: 'JEAB',
    x: 98.4,
    positionClass: 'left-[calc(25%-4px)]',
    trackClass: 'stroke-amber-200/90',
    beamClass: 'stroke-amber-500',
    ringClass: 'border-amber-500/50 bg-amber-400/20',
    dotClass: 'bg-amber-500',
  },
  {
    label: 'JNITI',
    x: 301.6,
    positionClass: 'left-[calc(75%+4px)]',
    trackClass: 'stroke-sky-200/90',
    beamClass: 'stroke-sky-600',
    ringClass: 'border-sky-500/50 bg-sky-400/20',
    dotClass: 'bg-sky-600',
  },
].map((target) => ({
  ...target,
  path: `M 200 0 V 22 C 200 44 ${target.x} 36 ${target.x} 58 V 80`,
}));

interface AnimatedBeamFanOutProps {
  reducedMotion?: boolean;
  className?: string;
}

const AnimatedBeamFanOut = ({ reducedMotion = false, className }: AnimatedBeamFanOutProps) => {
  return (
    <div className={cn('relative -mt-px hidden h-20 w-full md:block', className)} aria-hidden="true">
      <svg
        viewBox="0 0 400 80"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        {targets.map((target) => (
          <g key={target.label}>
            <path
              d={target.path}
              pathLength={100}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              className={target.trackClass}
            />
            {!reducedMotion && (
              <path
                d={target.path}
                pathLength={100}
                strokeWidth={2.5}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className={cn('animated-beam-05-pulse', target.beamClass)}
              />
            )}
          </g>
        ))}
      </svg>

      {/* Source anchor at bottom-center of PMCENTER */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="block size-2.5 rounded-full border-2 border-white bg-blue-600 shadow-xs" />
      </div>

      {/* Target anchors at top-center of JEAB and JNITI */}
      {targets.map((target) => (
        <div
          key={target.label}
          className={cn(
            'pointer-events-none absolute bottom-0 -translate-x-1/2 translate-y-1/2',
            target.positionClass
          )}
        >
          {!reducedMotion && (
            <span
              className={cn(
                'animated-beam-05-target-ring absolute inset-0 rounded-full border',
                target.ringClass
              )}
            />
          )}
          <span
            className={cn(
              'relative block size-2.5 rounded-full border-2 border-white shadow-xs',
              target.dotClass
            )}
          />
        </div>
      ))}
    </div>
  );
};

export default AnimatedBeamFanOut;
