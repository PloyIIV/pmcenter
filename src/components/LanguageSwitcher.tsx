import { useSyncExternalStore } from 'react';
import { locales, type Locale } from '../i18n/locale';

function subscribe(notify: () => void) {
  window.addEventListener('hashchange', notify);
  window.addEventListener('popstate', notify);
  return () => {
    window.removeEventListener('hashchange', notify);
    window.removeEventListener('popstate', notify);
  };
}

function getSuffix() {
  return window.location.search + window.location.hash;
}

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const suffix = useSyncExternalStore(subscribe, getSuffix, () => '');

  return (
    <div role="group" aria-label={locale === 'th' ? 'เลือกภาษา' : 'Choose language'}
      className="inline-flex shrink-0 items-center rounded-full border border-slate-200 p-0.5 text-xs font-semibold">
      {locales.map((option) => (
        <a key={option} href={'/' + option + suffix} hrefLang={option} lang={option}
          aria-label={option === 'th' ? 'ภาษาไทย' : 'English'}
          aria-current={option === locale ? 'page' : undefined}
          className={`rounded-full px-2 py-1.5 focus-visible:outline-2 focus-visible:outline-blue-600 ${option === locale ? 'bg-blue-100 text-blue-800' : 'text-slate-600 hover:bg-slate-100'}`}>
          {option.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
