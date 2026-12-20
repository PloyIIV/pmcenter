import './animated-beam-05.css';

// Coordinates are relative to the 976px inner grid in the 1000px artwork.
// Inner card edges are at 479 and 495. Keep both endpoints 105 units inset.
const branches = [
  'M488 0 V8 Q488 25 471 25 H391 Q374 25 374 42 V50',
  'M488 0 V8 Q488 25 505 25 H583 Q600 25 600 42 V50',
];

function BranchSignals() {
  return branches.map((d) => (
    <path key={d} d={d} className="beam-flow" stroke="#38649f" strokeWidth="3" pathLength="100" />
  ));
}

function GuardSignal() {
  return <path d="M37 6 H0" className="beam-flow beam-guard" pathLength="100" stroke="#d68f11" strokeWidth="3" />;
}

function BranchRails({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      {branches.map((d) => (
        <path key={d} d={d} stroke="#aec6e6" strokeWidth="1.75" />
      ))}
      {!reducedMotion && <BranchSignals />}
      <circle cx="488" cy="0" r="3" fill="#38649f" />
      <circle cx="374" cy="50" r="3" fill="#38649f" />
      <circle cx="600" cy="50" r="3" fill="#38649f" />
    </>
  );
}

export function BracketFlowOverlay({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <svg
      viewBox="0 0 1000 444"
      className="pointer-events-none absolute inset-0 size-full"
      fill="none"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {/* Replace the original rails and restore the border under the old JNITI anchor. */}
      <rect x="376" y="166" width="382" height="43" fill="#f8fafb" />
      <rect x="742" y="207" width="12" height="9" fill="white" />
      <rect x="742" y="207" width="12" height="4" fill="#f8fafb" />
      <path d="M742 212 H754" stroke="#e1f0f9" strokeWidth="2" />
      <g transform="translate(12 162)">
        <BranchRails reducedMotion={reducedMotion} />
      </g>
      <g transform="translate(188 313)"><GuardSignal /></g>
    </svg>
  );
}

export default function AnimatedBeamFanOut({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <svg
      viewBox="0 0 976 50"
      preserveAspectRatio="none"
      fill="none"
      strokeLinecap="round"
      className="hidden h-[50px] w-full overflow-visible md:block"
      aria-hidden="true"
    >
      <BranchRails reducedMotion={reducedMotion} />
    </svg>
  );
}

export function JGuardToJeabLink() {
  return (
    <svg
      className="absolute top-1/2 left-[18%] hidden h-3 w-[3.8%] -translate-y-1/2 overflow-visible md:block"
      viewBox="0 0 37 12"
      preserveAspectRatio="none"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M37 6 H0" stroke="#e6ba68" strokeWidth="1.75" />
      <GuardSignal />
      <circle cy="6" r="3" fill="#d68f11" />
      <circle cx="37" cy="6" r="3" fill="#d68f11" />
    </svg>
  );
}
