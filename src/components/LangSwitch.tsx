'use client';

import { useKelmeStore } from '../context/KelmeStoreContext';

export default function LangSwitch({ full = false }: { full?: boolean }) {
  const { lang, setLang, t } = useKelmeStore();
  const options = [
    { code: 'ka', short: 'ქარ', name: 'ქართული' },
    { code: 'en', short: 'ENG', name: 'English' },
  ] as const;
  return (
    <div role="group" aria-label={t.language} className="flex items-center border border-neutral-300 rounded-sm p-0.5 bg-neutral-100">
      {options.map((o) => (
        <button
          key={o.code}
          type="button"
          lang={o.code}
          aria-pressed={lang === o.code}
          aria-label={o.name}
          onClick={() => setLang(o.code)}
          className={`px-2.5 py-1.5 text-[11px] font-bold tracking-wider cursor-pointer rounded-xs transition-colors ${
            lang === o.code ? 'bg-black text-white' : 'text-black/70 hover:text-black'
          }`}
        >
          {full ? o.name : o.short}
        </button>
      ))}
    </div>
  );
}
