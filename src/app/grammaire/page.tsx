'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import GrammarExplorer from '@/components/GrammarExplorer';
import type { Level, Country } from '@/components/LevelPicker';
import { grammarPoints } from '@/data/grammar';

type Lang = 'all' | 'catalan' | 'spanish';

// Un module est catalan si son id commence par "cat".
function isCatalan(id: string): boolean {
  return id.startsWith('cat') || id.startsWith('catala');
}

export default function GrammairePage() {
  const [level, setLevel] = useState<Level>('A1');
  const [country, setCountry] = useState<Country>('ALL');
  const [language, setLanguage] = useState<'fr' | 'en'>('fr');
  const [targetLang, setTargetLang] = useState<Lang>('all');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('spanish-sprint-language');
    const savedLevel = localStorage.getItem('spanish-sprint-level');
    const savedCountry = localStorage.getItem('spanish-sprint-country');
    const savedTarget = localStorage.getItem('iberian-sprint-target-language');
    const savedFilter = localStorage.getItem('ss-grammar-lang-filter');

    if (savedLanguage === 'fr' || savedLanguage === 'en') setLanguage(savedLanguage);

    if (savedLevel) {
      const validLevels: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'ALL'];
      if (validLevels.includes(savedLevel as Level)) setLevel(savedLevel as Level);
    }

    if (savedCountry) {
      const validCountries: Country[] = ['spain', 'mexico', 'argentina', 'colombia', 'peru', 'chile', 'cuba', 'venezuela', 'ALL'];
      if (validCountries.includes(savedCountry as Country)) setCountry(savedCountry as Country);
    }

    // Priorité au filtre explicite déjà choisi ici ; sinon on suit la langue cible.
    if (savedFilter === 'all' || savedFilter === 'catalan' || savedFilter === 'spanish') {
      setTargetLang(savedFilter);
    } else if (savedTarget === 'catalan' || savedTarget === 'spanish') {
      setTargetLang(savedTarget);
    }
  }, []);

  const handleLanguageChange = (lang: 'fr' | 'en') => {
    setLanguage(lang);
    localStorage.setItem('spanish-sprint-language', lang);
  };

  const handleFilterChange = (f: Lang) => {
    setTargetLang(f);
    localStorage.setItem('ss-grammar-lang-filter', f);
  };

  const texts = {
    fr: { title: '📚 Grammaire', level: 'Niveau', country: 'Pays', langue: 'Langue', back: '← Retour' },
    en: { title: '📚 Grammar', level: 'Level', country: 'Country', langue: 'Language', back: '← Back' },
  };
  const t = texts[language];

  const filterLabels: Record<Lang, string> = {
    all: language === 'fr' ? '🌍 Toutes' : '🌍 All',
    catalan: '🟡 Català',
    spanish: '🇪🇸 Español',
  };

  const countries = {
    fr: { ALL: '🌍 Tous les pays', spain: '🇪🇸 Espagne', mexico: '🇲🇽 Mexique', argentina: '🇦🇷 Argentine', colombia: '🇨🇴 Colombie', peru: '🇵🇪 Pérou', chile: '🇨🇱 Chili', cuba: '🇨🇺 Cuba', venezuela: '🇻🇪 Venezuela' },
    en: { ALL: '🌍 All countries', spain: '🇪🇸 Spain', mexico: '🇲🇽 Mexico', argentina: '🇦🇷 Argentina', colombia: '🇨🇴 Colombia', peru: '🇵🇪 Peru', chile: '🇨🇱 Chile', cuba: '🇨🇺 Cuba', venezuela: '🇻🇪 Venezuela' },
  };

  // « Tous niveaux » (ALL) ne filtre plus rien (avant : forcé à A1).
  const actualLevel: 'A1' | 'A2' | 'B1' | 'ALL' =
    level === 'A1' || level === 'A2' || level === 'B1' ? level : 'ALL';

  // Dédoublonnage (grammar.ts a des ids enregistrés plusieurs fois)
  // PUIS filtre par langue.
  const points = useMemo(() => {
    const unique = grammarPoints.filter(
      (p, i, arr) => arr.findIndex((q) => q.id === p.id) === i
    );
    if (targetLang === 'all') return unique;
    if (targetLang === 'catalan') return unique.filter((p) => isCatalan(p.id));
    return unique.filter((p) => !isCatalan(p.id));
  }, [targetLang]);

  return (
    <div className="min-h-screen p-8 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300">{t.back}</Link>
          <div className="flex gap-1 bg-gray-900 rounded-lg p-1">
            <button
              onClick={() => handleLanguageChange('fr')}
              className={`px-3 py-1 rounded-md text-sm font-semibold transition ${language === 'fr' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >FR</button>
            <button
              onClick={() => handleLanguageChange('en')}
              className={`px-3 py-1 rounded-md text-sm font-semibold transition ${language === 'en' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >EN</button>
          </div>
        </div>

        <h1 className="text-4xl font-bold mb-6 text-center">{t.title}</h1>

        {/* Filtre de langue d'étude */}
        <div className="flex gap-2 justify-center mb-4">
          {(['all', 'catalan', 'spanish'] as Lang[]).map((f) => (
            <button
              key={f}
              onClick={() => handleFilterChange(f)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                targetLang === f ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {filterLabels[f]}
            </button>
          ))}
        </div>

        <div className="bg-slate-800 rounded-xl p-4 mb-6 border border-slate-700">
          <div className="flex flex-wrap gap-4 items-center justify-center">
            <div className="flex items-center gap-2">
              <label className="text-sm text-slate-400">{t.level}:</label>
              <select
                value={level}
                onChange={(e) => {
                  const newLevel = e.target.value as Level;
                  setLevel(newLevel);
                  localStorage.setItem('spanish-sprint-level', newLevel);
                }}
                className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm focus:border-blue-500 focus:outline-none"
              >
                <option value="A1">A1 - Débutant</option>
                <option value="A2">A2 - Élémentaire</option>
                <option value="B1">B1 - Intermédiaire</option>
                <option value="B2">B2 - Intermédiaire Supérieur</option>
                <option value="C1">C1 - Avancé</option>
                <option value="C2">C2 - Maîtrise</option>
                <option value="ALL">Tous niveaux</option>
              </select>
            </div>

            {/* Le sélecteur de pays n'a de sens que pour l'espagnol */}
            {targetLang !== 'catalan' && (
              <div className="flex items-center gap-2">
                <label className="text-sm text-slate-400">{t.country}:</label>
                <select
                  value={country}
                  onChange={(e) => {
                    const newCountry = e.target.value as Country;
                    setCountry(newCountry);
                    localStorage.setItem('spanish-sprint-country', newCountry);
                  }}
                  className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm focus:border-blue-500 focus:outline-none"
                >
                  {Object.entries(countries[language]).map(([key, value]) => (
                    <option key={key} value={key}>{value}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        <GrammarExplorer points={points} initialLevel={actualLevel} language={language} />
      </div>
    </div>
  );
}
