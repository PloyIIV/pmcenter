import { cn } from '@/lib/utils';
import '@/components/shadcn-space/animated-beam/animated-beam-05.css';

// Paths are drawn in a 1000 x 40 viewBox (near 1:1 with desktop container):
// Source at bottom-center of PMCENTER (500, 0), targets at top-center of JEAB (246, 40) and JNITI (754, 40)
const targets = [
  {
    label: 'JEAB',
    x: 246,
    positionClass: 'left-[calc(25%-4px)]',
    beamClass: 'stroke-amber-500',
    dotClass: 'bg-amber-500',
    ringClass: 'bg-amber-400/35',
  },
  {
    label: 'JNITI',
    x: 754,
    positionClass: 'left-[calc(75%+4px)]',
    beamClass: 'stroke-sky-600',
    dotClass: 'bg-sky-600',
    ringClass: 'bg-sky-400/35',
  },
].map((target) => ({
  ...target,
  path: `M 500 0 V 20 H ${target.x} V 40`,
}));

interface AnimatedBeamFanOutProps {
  reducedMotion?: boolean;
  className?: string;
}

const AnimatedBeamFanOut = ({ reducedMotion = false, className }: AnimatedBeamFanOutProps) => {
  return (
    <div className={cn('relative -mt-px hidden h-10 w-full md:block', className)} aria-hidden="true">
      <svg
        viewBox="0 0 1000 40"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        {targets.map((target) => (
          <path
            key={target.label}
            d={target.path}
            pathLength={100}
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className={cn(
              'animated-beam-05-flow',
              reducedMotion && 'animated-beam-05-static',
              target.beamClass
            )}
          />
        ))}
      </svg>

      {/* Source anchor at bottom-center of PMCENTER */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span
          className="animated-beam-05-indicator relative block size-2.5"
        >
          {!reducedMotion && <span className="animated-beam-05-indicator-ring absolute inset-0 rounded-full bg-blue-400/35" />}
          <span className="relative z-10 block size-2.5 rounded-full border-2 border-white bg-blue-600 shadow-xs" />
        </span>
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
          <span
            className="animated-beam-05-indicator relative block size-2.5"
          >
            {!reducedMotion && (
              <span
                className={cn(
                  'animated-beam-05-indicator-ring absolute inset-0 rounded-full',
                  target.ringClass
                )}
                style={{ animationDelay: target.label === 'JNITI' ? '0.8s' : '0s' }}
              />
            )}
            <span
              className={cn(
                'relative z-10 block size-2.5 rounded-full border-2 border-white shadow-xs',
                target.dotClass
              )}
            />
          </span>
        </div>
      ))}
    </div>
  );
};

export default AnimatedBeamFanOut;
