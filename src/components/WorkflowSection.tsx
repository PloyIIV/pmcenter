import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowDown } from 'lucide-react';
import {
  WORKFLOW_SCENARIOS,
  WORKFLOW_SECTION_COPY,
  type WorkflowScenario,
} from '../data/ecosystemData';
import { cn } from '../lib/utils';
import { PlatformLogo } from './BrandLogos';

const TAG_CLASSES: Record<WorkflowScenario['id'], string> = {
  parcel: 'bg-blue-600 text-white',
  security: 'bg-slate-200 text-slate-700',
  billing: 'bg-sky-100 text-sky-800',
  'service-ticket': 'bg-blue-600 text-white',
};

const APP_LABEL_CLASSES = {
  PMCENTER: 'text-blue-700',
  JNITI: 'text-sky-700',
  JEAB: 'text-amber-700',
} as const;

export function WorkflowSection() {
  const [activeScenarioId, setActiveScenarioId] = useState(WORKFLOW_SCENARIOS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeScenario = WORKFLOW_SCENARIOS.find((scenario) => scenario.id === activeScenarioId) ?? WORKFLOW_SCENARIOS[0];

  const selectScenario = (index: number, focusTab = false) => {
    setActiveScenarioId(WORKFLOW_SCENARIOS[index].id);
    if (focusTab) {
      requestAnimationFrame(() => tabRefs.current[index]?.focus());
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const lastIndex = WORKFLOW_SCENARIOS.length - 1;
    const nextIndex =
      event.key === 'ArrowDown' || event.key === 'ArrowRight'
        ? currentIndex === lastIndex
          ? 0
          : currentIndex + 1
        : event.key === 'ArrowUp' || event.key === 'ArrowLeft'
          ? currentIndex === 0
            ? lastIndex
            : currentIndex - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? lastIndex
              : null;

    if (nextIndex !== null) {
      event.preventDefault();
      selectScenario(nextIndex, true);
    }
  };

  return (
    <section id="workflow" aria-labelledby="workflow-heading" className="border-y border-slate-100 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-5xl text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1.5 text-xs font-extrabold tracking-wide text-blue-700 uppercase sm:text-sm">
            {WORKFLOW_SECTION_COPY.eyebrow}
          </span>
          <h2 id="workflow-heading" className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            {WORKFLOW_SECTION_COPY.title}
          </h2>
          <p className="mx-auto mt-4 max-w-4xl text-base leading-relaxed text-slate-500 sm:text-xl">
            {WORKFLOW_SECTION_COPY.description}
          </p>
        </header>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div role="tablist" aria-label="เลือกสถานการณ์การใช้งาน" aria-orientation="vertical" className="space-y-3">
            {WORKFLOW_SCENARIOS.map((scenario, index) => {
              const isActive = scenario.id === activeScenarioId;

              return (
                <button
                  key={scenario.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`workflow-tab-${scenario.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`workflow-panel-${scenario.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectScenario(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    'grid w-full cursor-pointer grid-cols-[1fr_auto] gap-x-3 gap-y-2 rounded-3xl border p-5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:items-start sm:px-6',
                    isActive
                      ? 'border-blue-500 bg-white shadow-lg shadow-blue-900/5'
                      : 'border-slate-200 bg-slate-50/70 hover:border-blue-200 hover:bg-white'
                  )}
                >
                  <span className="flex items-start gap-2 text-base font-bold leading-snug text-slate-900 sm:text-lg">
                    <span className={cn('shrink-0 text-lg font-extrabold sm:text-xl', isActive ? 'text-blue-700' : 'text-slate-400')}>
                      {index + 1}.
                    </span>
                    <span>{scenario.title}</span>
                  </span>
                  <span
                    className={cn(
                      'justify-self-end rounded-full px-3 py-1 text-xs font-bold',
                      TAG_CLASSES[scenario.id]
                    )}
                  >
                    {scenario.tag}
                  </span>
                  <span className="col-span-2 text-sm leading-relaxed text-slate-500">
                    {scenario.summary}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`workflow-panel-${activeScenario.id}`}
            role="tabpanel"
            aria-labelledby={`workflow-tab-${activeScenario.id}`}
            className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5 sm:p-7"
          >
            <h3 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{activeScenario.stageTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">{activeScenario.stageDescription}</p>

            <ol className="mt-7 space-y-4">
              {activeScenario.steps.map((step, index) => (
                <li key={`${activeScenario.id}-${step.platform}`} className="relative">
                  <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex items-start gap-3">
                      <PlatformLogo platform={step.platform} size="lg" className="shrink-0" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className={cn('text-sm font-extrabold', APP_LABEL_CLASSES[step.platform])}>{step.appLabel}</span>
                          <span className="text-[11px] font-bold tracking-wide text-slate-400 uppercase">Step {String(index + 1).padStart(2, '0')}</span>
                        </div>
                        <h4 className="mt-1 text-lg font-extrabold leading-snug text-slate-900">{step.title}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                      </div>
                    </div>
                  </article>
                  {index < activeScenario.steps.length - 1 && (
                    <div className="flex h-5 items-center justify-center text-blue-500" aria-hidden="true">
                      <ArrowDown className="h-4 w-4" />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
