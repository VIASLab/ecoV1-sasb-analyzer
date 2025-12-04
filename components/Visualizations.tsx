import React from 'react';
import { Metric, ThemeColors } from '../types';

interface VizProps {
  metrics: Metric[];
  theme: ThemeColors;
  completeness: number;
}

export const Visualizations: React.FC<VizProps> = ({ metrics, theme, completeness }) => {
  
  const completeCount = metrics.filter(m => m.status === 'completo').length;
  const partialCount = metrics.filter(m => m.status === 'parcial').length;
  const missingCount = metrics.filter(m => m.status === 'faltante').length;
  const total = metrics.length || 1; // Avoid division by zero

  // Calculate percentages for Conic Gradient
  const pComplete = (completeCount / total) * 100;
  const pPartial = (partialCount / total) * 100;
  // The gradient stops are cumulative
  const stop1 = pComplete;
  const stop2 = pComplete + pPartial;

  // Group by category for Bar Chart
  const categoryCounts = metrics.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryData = Object.keys(categoryCounts).map(k => ({
    name: k,
    count: categoryCounts[k]
  })).sort((a, b) => b.count - a.count);

  const maxCount = Math.max(...categoryData.map(d => d.count), 1);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8" role="region" aria-label="Visualizaciones de métricas">
      {/* Completeness Donut (CSS Conic Gradient) */}
      <div className={`${theme.cardBg} p-6 rounded-xl shadow-sm border border-opacity-10 border-gray-400 flex flex-col`} role="group" aria-labelledby="estado-divulgacion-title">
        <h3 id="estado-divulgacion-title" className={`text-lg font-semibold mb-6 ${theme.textPrimary}`}>Estado de Divulgación</h3>

        <div className="flex-grow flex items-center justify-center">
          <div
            className="relative w-48 h-48 rounded-full flex items-center justify-center shadow-inner"
            role="img"
            aria-label={`Completitud: ${completeCount} completas, ${partialCount} parciales, ${missingCount} faltantes.`}
            style={{
              background: `conic-gradient(
                   ${theme.success} 0% ${stop1}%,
                   ${theme.warning} ${stop1}% ${stop2}%,
                   ${theme.danger} ${stop2}% 100%
                 )`
            }}
          >
            {/* Inner Circle for Donut Effect */}
            <div className={`w-32 h-32 rounded-full flex flex-col items-center justify-center z-10 shadow-sm transition-colors duration-300 ${theme.cardBg}`}>
               <span className={`text-4xl font-bold ${theme.textPrimary}`}>{completeness}%</span>
               <span className={`text-xs uppercase tracking-widest ${theme.textSecondary}`}>Score</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-6 text-sm" aria-live="polite">
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ background: theme.success }}></div>
                <span className={theme.textSecondary}>Completo ({completeCount})</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ background: theme.warning }}></div>
                <span className={theme.textSecondary}>Parcial ({partialCount})</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ background: theme.danger }}></div>
                <span className={theme.textSecondary}>Faltante ({missingCount})</span>
            </div>
        </div>
        <p className="sr-only">
          El estado general es {completeness}% completo con {completeCount} métricas completas, {partialCount} parciales y {missingCount} faltantes.
        </p>
      </div>

      {/* Category Bar Chart (HTML/CSS) */}
      <div className={`${theme.cardBg} p-6 rounded-xl shadow-sm border border-opacity-10 border-gray-400`} role="group" aria-labelledby="metricas-categoria-title">
        <h3 id="metricas-categoria-title" className={`text-lg font-semibold mb-6 ${theme.textPrimary}`}>Métricas por Categoría</h3>

        <div className="space-y-4 overflow-y-auto max-h-[300px] pr-2" role="list">
          {categoryData.map((cat, idx) => (
            <div key={idx} className="w-full" role="listitem" aria-label={`${cat.name}: ${cat.count} métricas`}>
              <div className="flex justify-between text-xs mb-1">
                <span className={`font-medium truncate pr-2 ${theme.textPrimary}`} title={cat.name}>
                  {cat.name}
                </span>
                <span className={`${theme.textSecondary}`}>{cat.count}</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3 overflow-hidden" role="presentation">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${(cat.count / maxCount) * 100}%`,
                    backgroundColor: theme.chartColors[idx % theme.chartColors.length]
                  }}
                ></div>
              </div>
            </div>
          ))}

          {categoryData.length === 0 && (
             <div className={`text-center py-10 italic ${theme.textSecondary}`} role="status">
                No hay datos para visualizar.
             </div>
          )}
        </div>
      </div>
    </div>
  );
};