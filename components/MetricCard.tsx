import React from 'react';
import { Metric, ThemeColors } from '../types';
import { 
  CheckCircle, 
  AlertCircle, 
  XCircle, 
  TrendingUp, 
  TrendingDown, 
  Minus 
} from 'lucide-react';

interface MetricCardProps {
  metric: Metric;
  theme: ThemeColors;
}

export const MetricCard: React.FC<MetricCardProps> = ({ metric, theme }) => {
  const getStatusIcon = () => {
    switch (metric.status) {
      case 'completo': return <CheckCircle size={20} color={theme.success} />;
      case 'parcial': return <AlertCircle size={20} color={theme.warning} />;
      case 'faltante': return <XCircle size={20} color={theme.danger} />;
    }
  };

  const getTrendIcon = () => {
    switch (metric.trend) {
      case 'up': return <TrendingUp size={16} className="ml-1" />;
      case 'down': return <TrendingDown size={16} className="ml-1" />;
      default: return <Minus size={16} className="ml-1" />;
    }
  };

  return (
    <div
      className={`${theme.cardBg} p-4 rounded-lg shadow-sm border border-opacity-20 border-gray-400 flex flex-col justify-between hover:shadow-md transition-shadow duration-200`}
      role="article"
      aria-label={`${metric.name} (${metric.code}). Estado ${metric.status}. Valor ${metric.value} ${metric.unit}.`}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <span className={`text-xs font-bold uppercase tracking-wider opacity-70 ${theme.textSecondary}`}>{metric.category}</span>
          <h3 className={`font-semibold text-sm ${theme.textPrimary}`} id={`${metric.code}-title`}>
            {metric.name}
          </h3>
          <span className="text-xs text-gray-400 font-mono">{metric.code}</span>
        </div>
        <div className="flex items-center gap-1" aria-live="polite">
          {getStatusIcon()}
          <span className="sr-only">Estado: {metric.status}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-end justify-between">
        <div>
           <span className={`text-2xl font-bold ${theme.textPrimary}`}>
             {metric.value}
           </span>
           <span className={`text-xs ml-1 ${theme.textSecondary}`}>{metric.unit}</span>
        </div>
        <div className={`flex items-center text-xs ${theme.textSecondary}`} aria-label={`Tendencia ${metric.trend ?? 'estable'}`}>
            Trend: {getTrendIcon()}
            <span className="sr-only">Tendencia: {metric.trend ?? 'estable'}</span>
        </div>
      </div>
    </div>
  );
};
