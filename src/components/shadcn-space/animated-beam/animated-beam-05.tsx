import './animated-beam-05.css';

// Pause in seconds between PMCENTER pulses and at each JGUARD ↔ JEAB endpoint.
const PMCENTER_PAUSE = 0.1;
const JGUARD_PAUSE = 0.5;

// Speed multipliers: 1 = original, 2 = twice as fast, 0.5 = half speed.
const PMCENTER_SPEED = 1;
const JGUARD_SPEED = 1;

// BASE = line, BEAM = moving light, DOT = endpoints.
const PMCENTER_BASE_COLOR = '#aec6e6';
const PMCENTER_BEAM_COLOR = '#38649f';
const PMCENTER_DOT_COLOR = '#38649f';

const JGUARD_BASE_COLOR = '#ffd180';
const JGUARD_BEAM_COLOR = '#d68f11';
const JGUARD_DOT_COLOR = '#d68f11';

const mainTravel = 2.04 / (PMCENTER_SPEED > 0 ? PMCENTER_SPEED : 1);
const guardTravel = 0.88 / (JGUARD_SPEED > 0 ? JGUARD_SPEED : 1);
const mainCycle = mainTravel + PMCENTER_PAUSE;
const guardCycle = 2 * (guardTravel + JGUARD_PAUSE);
const guardArrival = (guardTravel / guardCycle) * 100;

// Keep the branches centered as the cards expand.
const branches = [
  'M488 0 V8 Q488 25 471 25 H391 Q374 25 374 42 V50',
  'M488 0 V8 Q488 25 505 25 H583 Q600 25 600 42 V50',
];

function BranchSignals() {
  return branches.map((d) => (
    <path key={d} d={d} className="beam-flow" stroke={PMCENTER_BEAM_COLOR} strokeWidth="3" pathLength="100" />
  ));
}

function GuardSignal() {
  return <path d="M37 6 H0" className="beam-flow beam-guard" pathLength="100" stroke={JGUARD_BEAM_COLOR} strokeWidth="3" />;
}

function BranchRails({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      {branches.map((d) => (
        <path key={d} d={d} stroke={PMCENTER_BASE_COLOR} strokeWidth="1.75" />
      ))}
      {!reducedMotion && <BranchSignals />}
      <circle cx="488" cy="0" r="3" fill={PMCENTER_DOT_COLOR} />
      <circle cx="374" cy="50" r="3" fill={PMCENTER_DOT_COLOR} />
      <circle cx="600" cy="50" r="3" fill={PMCENTER_DOT_COLOR} />
    </>
  );
}

export default function AnimatedBeamFanOut({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <svg
      viewBox="0 0 976 50"
      preserveAspectRatio="none"
      fill="none"
      strokeLinecap="round"
      className="relative z-10 hidden h-[var(--branch-height,50px)] mx-auto w-full max-w-[976px] overflow-visible md:block"
      aria-hidden="true"
    >
      <style>{`
        @keyframes beam-transfer {
          0% { stroke-dashoffset: 13; }
          ${100 * mainTravel / mainCycle}%, 100% { stroke-dashoffset: -101; }
        }
        .beam-flow:not(.beam-guard) { animation-duration: ${mainCycle}s; }
      `}</style>
      <BranchRails reducedMotion={reducedMotion} />
    </svg>
  );
}

export function JGuardToJeabLink() {
  return (
    <svg
      className="absolute top-1/2 left-[22.3%] hidden h-3 w-[3.4%] -translate-y-1/2 overflow-visible md:block"
      viewBox="0 0 37 12"
      preserveAspectRatio="none"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M37 6 H0" stroke={JGUARD_BASE_COLOR} strokeWidth="1.75" />
      <style>{`
        @keyframes guard-transfer {
          0%, ${50 + guardArrival}%, 100% { stroke-dashoffset: 21; }
          ${guardArrival}%, 50% { stroke-dashoffset: -101; }
        }
        .beam-flow.beam-guard { animation-duration: ${guardCycle}s; }
      `}</style>
      <GuardSignal />
      <circle cy="6" r="3" fill={JGUARD_DOT_COLOR} />
      <circle cx="37" cy="6" r="3" fill={JGUARD_DOT_COLOR} />
    </svg>
  );
}
