import React, { useState, useEffect, useRef } from 'react';
import { 
  Eye, 
  Leaf, 
  RefreshCcw, 
  UploadCloud, 
  BarChart2, 
  Zap,
  Info,
  ChevronRight
} from 'lucide-react';
import { AccessibilityMode, AnalysisResult, ThemeColors } from './types';
import { THEMES, MOCK_INITIAL_TEXT } from './constants';
import { analyzeSasbReport } from './services/geminiService';
import { Loader } from './components/Loader';
import { MetricCard } from './components/MetricCard';
import { Visualizations } from './components/Visualizations';

const App: React.FC = () => {
  const [mode, setMode] = useState<AccessibilityMode>(AccessibilityMode.STANDARD);
  const [modeMenuOpen, setModeMenuOpen] = useState<boolean>(false);
  const [inputMode, setInputMode] = useState<'write' | 'demo'>('write');
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const resultsRef = useRef<HTMLHeadingElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const modeMenuRef = useRef<HTMLDivElement | null>(null);
  const modeButtonRef = useRef<HTMLButtonElement | null>(null);

  const currentTheme: ThemeColors = THEMES[mode];

  useEffect(() => {
    // Pre-load standard mode class on body
    if (mode === AccessibilityMode.DARK_MODE) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [mode]);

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

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModeMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [modeMenuOpen]);

  useEffect(() => {
    if (result && !loading && resultsRef.current) {
      resultsRef.current.focus();
    }
  }, [result, loading]);

  useEffect(() => {
    if (!result && !loading && inputMode === 'write' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [result, loading, inputMode]);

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

  const handleReset = () => {
    setResult(null);
    setInputText('');
    setInputMode('write');
    setModeMenuOpen(false);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleModeChange = (newMode: AccessibilityMode) => {
    setMode(newMode);
    setModeMenuOpen(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${currentTheme.background}`}>
      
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
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium ${currentTheme.textSecondary} hover:bg-black/5 dark:hover:bg-white/5 transition-colors`}
                aria-label="Cambiar modo de accesibilidad"
                aria-haspopup="menu"
                aria-expanded={modeMenuOpen}
                aria-controls="mode-menu"
                onClick={() => setModeMenuOpen((prev) => !prev)}
              >
                <Eye size={18} />
                <span className="hidden md:inline">{mode}</span>
              </button>
              {/* Dropdown for accessibility */}
              {modeMenuOpen && (
                <div
                  id="mode-menu"
                  role="menu"
                  aria-label="Seleccionar modo de accesibilidad"
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-md shadow-lg border border-gray-100 dark:border-gray-700 py-1 overflow-hidden z-50"
                >
                  {Object.values(AccessibilityMode).map((m) => (
                    <button
                      key={m}
                      role="menuitem"
                      onClick={() => handleModeChange(m)}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
                      aria-label={`Cambiar a modo ${m}`}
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero / Intro Section */}
        {!result && !loading && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className={`text-3xl font-bold mb-4 ${currentTheme.textPrimary}`}>
              Reportes SASB simplificados y accesibles.
            </h2>
            <p className={`mb-8 text-lg ${currentTheme.textSecondary}`}>
              Una herramienta de bajo impacto digital para visualizar métricas ESG, detectar vacíos de información y mejorar tu cumplimiento normativo.
            </p>
            
            <div className={`p-1 rounded-lg inline-flex ${currentTheme.cardBg} border border-gray-200 dark:border-gray-700 mb-8`}>
              <button
                onClick={() => setInputMode('write')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${inputMode === 'write' ? `${currentTheme.accent} text-white shadow` : `${currentTheme.textSecondary}`}`}
                aria-pressed={inputMode === 'write'}
                aria-label="Redactar y pegar mi propio reporte"
              >
                Escribir Reporte
              </button>
              <button
                onClick={() => setInputMode('demo')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${inputMode === 'demo' ? `${currentTheme.accent} text-white shadow` : `${currentTheme.textSecondary}`}`}
                aria-pressed={inputMode === 'demo'}
                aria-label="Usar un reporte de demostración"
              >
                Probar Demo
              </button>
            </div>

            <div className={`w-full max-w-2xl mx-auto ${currentTheme.cardBg} p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 transition-all`}>
               {inputMode === 'write' ? (
                 <textarea
                   id="sasb-input"
                   ref={inputRef}
                   value={inputText}
                   onChange={(e) => setInputText(e.target.value)}
                   placeholder="Pega aquí el borrador de tu reporte SASB o tus métricas ESG..."
                   className={`w-full h-48 p-4 rounded-lg border bg-transparent focus:ring-2 focus:ring-offset-0 outline-none resize-none transition-all ${currentTheme.textPrimary} border-gray-300 dark:border-gray-600`}
                   style={{ ['--tw-ring-color' as any]: currentTheme.success }}
                   aria-label="Campo de texto para pegar o escribir el reporte SASB"
                   aria-describedby="sasb-input-help"
                 />
               ) : (
                 <div
                   className={`w-full h-48 p-4 rounded-lg border border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center text-center`}
                   role="status"
                   aria-live="polite"
                 >
                   <Info size={32} className={`mb-2 ${currentTheme.textSecondary}`} />
                   <p className={`text-sm ${currentTheme.textSecondary}`}>
                     Se utilizará un reporte de ejemplo del sector Tecnología y Comunicaciones.
                   </p>
                   <p className={`text-xs mt-2 font-mono opacity-60 ${currentTheme.textPrimary}`}>
                     Energy Management, Data Privacy, Labor Practices...
                   </p>
                 </div>
               )}

               <p id="sasb-input-help" className={`mt-2 text-sm ${currentTheme.textSecondary}`}>
                 Añade el texto del reporte o usa la demo. El botón de analizar se habilita con al menos 10 caracteres.
               </p>

               <button
                 onClick={handleAnalyze}
                 disabled={inputMode === 'write' && inputText.length < 10}
                 className={`w-full mt-4 py-3 rounded-lg font-bold text-white flex items-center justify-center space-x-2 transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed ${currentTheme.accent}`}
                 aria-label="Analizar el impacto del reporte cargado"
                 aria-disabled={inputMode === 'write' && inputText.length < 10}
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
          <div className="flex flex-col items-center justify-center min-h-[400px]" role="status" aria-live="assertive">
             <Loader color={currentTheme.success} />
             <p className={`mt-4 text-sm ${currentTheme.textSecondary}`}>
               Analizando el reporte y preparando resultados.
             </p>
          </div>
        )}

        {/* Results Dashboard */}
        {result && !loading && (
           <div className="animate-fade-in-up" role="region" aria-label="Resultados del análisis">

             <h2
               ref={resultsRef}
               tabIndex={-1}
               className={`sr-only`}
               aria-live="polite"
             >
               Resultados listos para su revisión
             </h2>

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
                <div className={`${currentTheme.cardBg} p-4 rounded-xl shadow-sm border-l-4`} style={{ borderColor: currentTheme.accent }}>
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
                  onClick={handleReset}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full border-2 font-medium transition-all hover:bg-opacity-5 ${currentTheme.textPrimary} border-current`}
                  aria-label="Analizar otro reporte desde el inicio"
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
