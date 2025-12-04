import React, { useEffect, useRef, useState } from 'react';
import {
  Eye,
  Leaf,
  RefreshCcw,
  UploadCloud,
  Zap,
  Info
} from 'lucide-react';
import { AccessibilityMode, AnalysisResult, ThemeColors } from './types';
import { THEMES, MOCK_INITIAL_TEXT } from './constants';
import { analyzeSasbReport } from './services/geminiService';
import { Loader } from './components/Loader';
import { MetricCard } from './components/MetricCard';
import { Visualizations } from './components/Visualizations';

const App: React.FC = () => {
  const [mode, setMode] = useState<AccessibilityMode>(AccessibilityMode.STANDARD);
  const [inputMode, setInputMode] = useState<'write' | 'demo'>('write');
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [modeMenuOpen, setModeMenuOpen] = useState<boolean>(false);

  const mainRef = useRef<HTMLElement | null>(null);
  const modeButtonRef = useRef<HTMLButtonElement | null>(null);
  const modeMenuRef = useRef<HTMLDivElement | null>(null);
  const liveRegionRef = useRef<HTMLDivElement | null>(null);

  const currentTheme: ThemeColors = THEMES[mode];

  useEffect(() => {
    const storedMode = localStorage.getItem('accessibilityMode') as AccessibilityMode | null;
    if (storedMode && Object.values(AccessibilityMode).includes(storedMode)) {
      setMode(storedMode);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (mode === AccessibilityMode.DARK_MODE) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.setAttribute('data-theme', mode);
    root.style.colorScheme = mode === AccessibilityMode.DARK_MODE ? 'dark' : 'light';
    root.style.setProperty('--accent-color', currentTheme.accentColor);
    root.style.setProperty('--focus-color', currentTheme.focus);
    root.style.setProperty('--warning-color', currentTheme.warning);
    root.style.setProperty('--danger-color', currentTheme.danger);
    root.style.setProperty('--success-color', currentTheme.success);

    localStorage.setItem('accessibilityMode', mode);

    if (liveRegionRef.current) {
      liveRegionRef.current.textContent = `Modo de accesibilidad: ${mode}`;
    }
  }, [mode, currentTheme]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modeMenuOpen &&
        modeMenuRef.current &&
        !modeMenuRef.current.contains(event.target as Node) &&
        modeButtonRef.current &&
        !modeButtonRef.current.contains(event.target as Node)
      ) {
        setModeMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModeMenuOpen(false);
        modeButtonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [modeMenuOpen]);

  useEffect(() => {
    if (result && mainRef.current) {
      mainRef.current.focus();
    }
  }, [result]);

  const handleAnalyze = async () => {
    if (!inputText.trim() && inputMode === 'write') return;
    
    const textToAnalyze = inputMode === 'demo' ? MOCK_INITIAL_TEXT : inputText;
    
    setLoading(true);
    try {
      const data = await analyzeSasbReport(textToAnalyze);
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleModeChange = (newMode: AccessibilityMode) => {
    setMode(newMode);
    setModeMenuOpen(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${currentTheme.background}`}>
      <a
        href="#main-content"
        className="skip-link"
      >
        Saltar al contenido principal
      </a>

      <div ref={liveRegionRef} className="sr-only" aria-live="polite" aria-atomic="true" />

      {/* Accessible Header */}
      <header className={`sticky top-0 z-50 ${currentTheme.cardBg} border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-full ${currentTheme.accent} text-white`}>
              <Leaf size={20} />
            </div>
            <h1 className={`text-xl font-bold tracking-tight ${currentTheme.textPrimary}`}>
              EcoMetric <span className="font-light opacity-70">SASB Analyzer</span>
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative" ref={modeMenuRef}>
              <button
                ref={modeButtonRef}
                type="button"
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium ${currentTheme.textSecondary} hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`}
                aria-label="Cambiar modo de accesibilidad"
                aria-haspopup="listbox"
                aria-expanded={modeMenuOpen}
                aria-controls="accessibility-mode-menu"
                onClick={() => setModeMenuOpen((prev) => !prev)}
              >
                <Eye size={18} />
                <span className="hidden md:inline">{mode}</span>
              </button>
              {/* Dropdown for accessibility */}
              {modeMenuOpen && (
                <div
                  id="accessibility-mode-menu"
                  role="listbox"
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-md shadow-lg border border-gray-100 dark:border-gray-700 py-1 overflow-hidden z-50"
                >
                  {Object.values(AccessibilityMode).map((m) => (
                    <button
                      key={m}
                      role="option"
                      aria-selected={mode === m}
                      onClick={() => handleModeChange(m)}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
        aria-live="polite"
      >
        
        {/* Hero / Intro Section */}
        {!result && !loading && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className={`text-3xl font-bold mb-4 ${currentTheme.textPrimary}`}>
              Reportes SASB simplificados y accesibles.
            </h2>
            <p className={`mb-8 text-lg ${currentTheme.textSecondary}`}>
              Una herramienta de bajo impacto digital para visualizar métricas ESG, detectar vacíos de información y mejorar tu cumplimiento normativo.
            </p>

            <div className={`p-1 rounded-lg inline-flex ${currentTheme.cardBg} border border-gray-200 dark:border-gray-700 mb-8`} role="group" aria-label="Modo de entrada del reporte">
              <button
                onClick={() => setInputMode('write')}
                aria-pressed={inputMode === 'write'}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${inputMode === 'write' ? `${currentTheme.accent} text-white shadow` : `${currentTheme.textSecondary}`}`}
              >
                Escribir Reporte
              </button>
              <button
                onClick={() => setInputMode('demo')}
                aria-pressed={inputMode === 'demo'}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${inputMode === 'demo' ? `${currentTheme.accent} text-white shadow` : `${currentTheme.textSecondary}`}`}
              >
                Probar Demo
              </button>
            </div>

            <div className={`w-full max-w-2xl mx-auto ${currentTheme.cardBg} p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 transition-all`}>
               {inputMode === 'write' ? (
                 <div className="space-y-2">
                   <label htmlFor="sasb-report" className={`text-sm font-semibold block ${currentTheme.textPrimary}`}>
                     Reporte SASB
                   </label>
                   <textarea
                     id="sasb-report"
                     value={inputText}
                     onChange={(e) => setInputText(e.target.value)}
                     placeholder="Pega aquí el borrador de tu reporte SASB o tus métricas ESG..."
                     className={`w-full h-48 p-4 rounded-lg border bg-transparent focus:ring-2 focus:ring-offset-0 outline-none resize-none transition-all ${currentTheme.textPrimary} border-gray-300 dark:border-gray-600`}
                     style={{ ['--tw-ring-color' as any]: currentTheme.success }}
                     aria-describedby="sasb-helper"
                   />
                   <p id="sasb-helper" className={`text-xs ${currentTheme.textSecondary}`}>
                     Este campo soporta texto largo. Proporciona al menos 10 caracteres para habilitar el análisis.
                   </p>
                 </div>
               ) : (
                 <div className={`w-full h-48 p-4 rounded-lg border border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center text-center`}>
                   <Info size={32} className={`mb-2 ${currentTheme.textSecondary}`} />
                   <p className={`text-sm ${currentTheme.textSecondary}`}>
                     Se utilizará un reporte de ejemplo del sector Tecnología y Comunicaciones.
                   </p>
                   <p className={`text-xs mt-2 font-mono opacity-60 ${currentTheme.textPrimary}`}>
                     Energy Management, Data Privacy, Labor Practices...
                   </p>
                 </div>
               )}
               
               <button
                 onClick={handleAnalyze}
                 disabled={inputMode === 'write' && inputText.length < 10}
                 className={`w-full mt-4 py-3 rounded-lg font-bold text-white flex items-center justify-center space-x-2 transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed ${currentTheme.accent}`}
                 aria-label="Iniciar análisis del reporte"
               >
                 <RefreshCcw size={18} />
                 <span>Analizar Impacto</span>
               </button>
            </div>
            
            <div className="mt-8 flex justify-center space-x-6">
               <div className="flex items-center space-x-2 opacity-60">
                 <Zap size={16} />
                 <span className="text-xs font-medium">Algoritmos eficientes</span>
               </div>
               <div className="flex items-center space-x-2 opacity-60">
                 <Eye size={16} />
                 <span className="text-xs font-medium">Diseño accesible</span>
               </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center min-h-[400px]" role="status" aria-live="polite">
             <Loader color={currentTheme.success} />
          </div>
        )}

        {/* Results Dashboard */}
        {result && !loading && (
           <div className="animate-fade-in-up" role="region" aria-label="Resultados del análisis">
             
             {/* Top Bar Stats */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className={`${currentTheme.cardBg} p-4 rounded-xl shadow-sm border-l-4`} style={{ borderColor: currentTheme.success }}>
                   <p className={`text-sm ${currentTheme.textSecondary}`}>Puntaje de Completitud</p>
                   <p className={`text-3xl font-bold ${currentTheme.textPrimary}`}>{result.completenessScore}/100</p>
                </div>
                <div className={`${currentTheme.cardBg} p-4 rounded-xl shadow-sm border-l-4`} style={{ borderColor: currentTheme.warning }}>
                   <p className={`text-sm ${currentTheme.textSecondary}`}>Métricas Identificadas</p>
                   <p className={`text-3xl font-bold ${currentTheme.textPrimary}`}>{result.metrics.length}</p>
                </div>
                <div className={`${currentTheme.cardBg} p-4 rounded-xl shadow-sm border-l-4`} style={{ borderColor: currentTheme.accentColor }}>
                   <div className="flex items-center space-x-2">
                     <Leaf size={16} className={currentTheme.textSecondary} />
                     <p className={`text-sm ${currentTheme.textSecondary}`}>Eficiencia del Reporte</p>
                   </div>
                   <p className={`text-3xl font-bold ${currentTheme.textPrimary}`}>{result.carbonFootprintScore}/100</p>
                </div>
             </div>

             {/* Summary */}
             <div className={`mb-8 ${currentTheme.cardBg} p-6 rounded-xl shadow-sm`}>
               <h3 className={`text-lg font-bold mb-2 ${currentTheme.textPrimary}`}>Resumen Ejecutivo IA</h3>
               <p className={`${currentTheme.textSecondary} leading-relaxed`}>{result.summary}</p>
             </div>

             {/* Visualizations */}
             <Visualizations metrics={result.metrics} theme={currentTheme} completeness={result.completenessScore} />

             {/* Metric Cards Grid */}
             <div className="mb-8">
               <h3 className={`text-lg font-bold mb-4 ${currentTheme.textPrimary}`}>Detalle de Métricas</h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                 {result.metrics.map((metric, idx) => (
                   <MetricCard key={idx} metric={metric} theme={currentTheme} />
                 ))}
               </div>
             </div>

             {/* Suggestions */}
             <div className="mb-12">
               <h3 className={`text-lg font-bold mb-4 ${currentTheme.textPrimary}`}>Sugerencias de Mejora</h3>
               <div className="space-y-3">
                 {result.suggestions.map((suggestion, idx) => (
                   <div key={idx} className={`${currentTheme.cardBg} p-4 rounded-lg border-l-4 shadow-sm flex items-start justify-between`} style={{ borderColor: suggestion.impact === 'alto' ? currentTheme.danger : currentTheme.warning }}>
                     <div>
                       <span className="text-xs font-bold uppercase tracking-wider opacity-60 mb-1 block">{suggestion.category}</span>
                       <p className={`${currentTheme.textPrimary}`}>{suggestion.suggestion}</p>
                     </div>
                     <span className={`text-xs px-2 py-1 rounded font-medium uppercase ${currentTheme.textSecondary} bg-gray-100 dark:bg-gray-800 ml-4 whitespace-nowrap`}>
                       Impacto {suggestion.impact}
                     </span>
                   </div>
                 ))}
               </div>
             </div>

             <div className="flex justify-center pb-12">
                <button 
                  onClick={() => { setResult(null); setInputText(''); setInputMode('write'); }}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full border-2 font-medium transition-all hover:bg-opacity-5 ${currentTheme.textPrimary} border-current`}
                >
                   <UploadCloud size={18} />
                   <span>Analizar otro reporte</span>
                </button>
             </div>

           </div>
        )}

      </main>
    </div>
  );
};

export default App;
