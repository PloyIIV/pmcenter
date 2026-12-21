import { getEcosystemContent } from '../i18n/ecosystem-content';
import type { Locale } from '../i18n/locale';
import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowDown } from 'lucide-react';
import {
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

export function WorkflowSection({ locale }: { locale: Locale }) {
  const english = locale === 'en';
  const { workflows: scenarios, workflowCopy: sectionCopy } = getEcosystemContent(locale);
  const [activeScenarioId, setActiveScenarioId] = useState(scenarios[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeScenario = scenarios.find((scenario) => scenario.id === activeScenarioId) ?? scenarios[0];

  const selectScenario = (index: number, focusTab = false) => {
    setActiveScenarioId(scenarios[index].id);
    if (focusTab) {
      requestAnimationFrame(() => tabRefs.current[index]?.focus());
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const lastIndex = scenarios.length - 1;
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
    <section id="workflow" aria-labelledby="workflow-heading" className="border-y border-slate-200/80 bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <h2 id="workflow-heading" className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            {sectionCopy.title}
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-xs leading-relaxed text-slate-500 sm:text-sm">
            {sectionCopy.description}
          </p>
        </header>

        <div className="mt-8 grid gap-4 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div role="tablist" aria-label={english ? "Choose a workflow scenario" : "เลือกสถานการณ์การใช้งาน"} aria-orientation="vertical" className="space-y-3">
            {scenarios.map((scenario, index) => {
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
                    'grid w-full cursor-pointer grid-cols-[1fr_auto] gap-x-3 gap-y-1.5 rounded-xl border p-3.5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:items-start sm:px-4',
                    isActive
                      ? 'border-blue-500 bg-white shadow-lg shadow-blue-900/5'
                      : 'border-slate-200 bg-slate-50/70 hover:border-blue-200 hover:bg-white'
                  )}
                >
                  <span className="flex items-start gap-2 text-sm font-bold leading-snug text-slate-900">
                    <span className={cn('shrink-0 text-sm font-extrabold sm:text-base', isActive ? 'text-blue-700' : 'text-slate-400')}>
                      {index + 1}.
                    </span>
                    <span>{scenario.title}</span>
                  </span>
                  <span
                    className={cn(
                      'justify-self-end rounded-full px-2 py-0.5 text-[10px] font-bold',
                      TAG_CLASSES[scenario.id]
                    )}
                  >
                    {scenario.tag}
                  </span>
                  <span className="col-span-2 text-[11px] leading-relaxed text-slate-500 sm:text-xs">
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
            className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 sm:p-5"
          >
            <h3 className="text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl">{activeScenario.stageTitle}</h3>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 sm:text-xs">{activeScenario.stageDescription}</p>

            <ol className="mt-4 space-y-2.5">
              {activeScenario.steps.map((step, index) => (
                <li key={`${activeScenario.id}-${step.platform}`} className="relative">
                  <article className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                    <div className="flex items-start gap-2.5">
                      <PlatformLogo platform={step.platform} size="sm" className="shrink-0" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className={cn('text-[11px] font-extrabold sm:text-xs', APP_LABEL_CLASSES[step.platform])}>{step.appLabel}</span>
                          <span className="text-[10px] font-bold tracking-wide text-slate-400 uppercase">Step {String(index + 1).padStart(2, '0')}</span>
                        </div>
                        <h4 className="mt-0.5 text-sm font-extrabold leading-snug text-slate-900 sm:text-base">{step.title}</h4>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-600 sm:text-xs">{step.description}</p>
                      </div>
                    </div>
                  </article>
                  {index < activeScenario.steps.length - 1 && (
                    <div className="flex h-3 items-center justify-center text-blue-500" aria-hidden="true">
                      <ArrowDown className="h-3.5 w-3.5" />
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
