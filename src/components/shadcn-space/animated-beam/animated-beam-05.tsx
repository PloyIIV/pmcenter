import './animated-beam-05.css';

// Pause in seconds between PMCENTER pulses and at each JGUARD ↔ JEAB endpoint.
const PMCENTER_PAUSE = 0.1;
const JGUARD_PAUSE = 0.5;

// Speed multipliers: 1 = original, 2 = twice as fast, 0.5 = half speed.
const PMCENTER_SPEED = 1;
const JGUARD_SPEED = 1;

// Pulse offset in seconds: negative = earlier, positive = later.
const PMCENTER_PULSE_OFFSET = -0.25;
const JGUARD_PULSE_OFFSET = 0;

// BASE = line, BEAM = moving light, DOT = endpoints.
const PMCENTER_BASE_COLOR = '#aec6e6';
const PMCENTER_BEAM_COLOR = '#38649f';
const PMCENTER_DOT_COLOR = '#38649f';
const PMCENTER_PULSE_COLOR = '#38649f';

const JGUARD_BASE_COLOR = '#ffdda0';
const JGUARD_BEAM_COLOR = '#d68f11';
const JGUARD_DOT_COLOR = '#d68f11';
const JGUARD_PULSE_COLOR = '#ffa303';

const mainTravel = 2.04 / (PMCENTER_SPEED > 0 ? PMCENTER_SPEED : 1);
const guardTravel = 0.88 / (JGUARD_SPEED > 0 ? JGUARD_SPEED : 1);
const mainCycle = mainTravel + PMCENTER_PAUSE;
const guardCycle = 2 * (guardTravel + JGUARD_PAUSE);
const guardArrival = (guardTravel / guardCycle) * 100;

const mainStart = 0.2;
const guardStart = 2.24;

// Pulse both branches when the transfer finishes.
const mainContact = mainStart + mainTravel + PMCENTER_PULSE_OFFSET;

// On the short link, trigger as soon as the round cap touches the dot.
// Convert their radii to pathLength units, then invert the beam easing.
const touchDistance = ((3 + 1.5) / 37) * 100;
const touchProgress = (101 - touchDistance) / 122;
const t = 0.5 - Math.sin(Math.asin(1 - 2 * touchProgress) / 3);
const touchTime = 3 * t * (1 - t) * (0.35 + 0.3 * t) + t ** 3;
const guardContact = guardStart + guardTravel * touchTime + JGUARD_PULSE_OFFSET;

function pulseStyles(name: string, cycle: number, delay: number, holdColor = false) {
  const end = Math.min(100, 100 * 0.45 / cycle);
  return `
    @keyframes ${name} {
      0% { transform: scale(1); opacity: ${holdColor ? 1 : 0.85}; }
      ${holdColor ? `${end * 0.4}% { opacity: 1; }` : ""}
      ${end}%, 100% { transform: scale(3.5); opacity: 0; }
    }
    .${name} { animation: ${name} ${cycle}s ease-out ${delay}s infinite; }
  `;
}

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
      <g stroke={PMCENTER_PULSE_COLOR}>
        <circle className="beam-pulse main-arrival" cx="374" cy="50" r="3" />
        <circle className="beam-pulse main-arrival" cx="600" cy="50" r="3" />
      </g>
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
        .beam-flow:not(.beam-guard) { animation-duration: ${mainCycle}s; animation-delay: ${mainStart}s; }
        ${pulseStyles("main-arrival", mainCycle, mainContact)}
      `}</style>
      <BranchRails reducedMotion={reducedMotion} />
    </svg>
  );
}

export function JGuardToJeabLink() {
  return (
    <svg
      className="absolute z-10 top-1/2 left-[22.3%] hidden h-3 w-[3.4%] -translate-y-1/2 overflow-visible md:block"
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
        .beam-flow.beam-guard { animation-duration: ${guardCycle}s; animation-delay: ${guardStart}s; }
        ${pulseStyles("guard-arrival", guardCycle, guardContact, true)}
        ${pulseStyles("jeab-arrival", guardCycle, guardContact + guardCycle / 2, true)}
      `}</style>
      <GuardSignal />
      <g fill="none" stroke={JGUARD_PULSE_COLOR}>
        <circle className="beam-pulse guard-arrival" cy="6" r="3" />
        <circle className="beam-pulse jeab-arrival" cx="37" cy="6" r="3" />
      </g>
      <circle cy="6" r="3" fill={JGUARD_DOT_COLOR} />
      <circle cx="37" cy="6" r="3" fill={JGUARD_DOT_COLOR} />
    </svg>
  );
}
