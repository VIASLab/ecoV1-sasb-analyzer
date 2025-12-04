export enum AccessibilityMode {
  STANDARD = 'Estandar',
  DARK_MODE = 'Modo Oscuro',
  PROTANOPIA = 'Protanopia (Rojo-Verde)',
  DEUTERANOPIA = 'Deuteranopia (Verde-Rojo)',
  TRITANOPIA = 'Tritanopia (Azul-Amarillo)',
  ACHROMATOPSIA = 'Monocromático'
}

export interface Metric {
  code: string;
  category: string;
  name: string;
  value: string | number;
  unit: string;
  status: 'completo' | 'parcial' | 'faltante';
  trend?: 'up' | 'down' | 'stable';
}

export interface ImprovementSuggestion {
  category: string;
  suggestion: string;
  impact: 'alto' | 'medio' | 'bajo';
}

export interface AnalysisResult {
  metrics: Metric[];
  suggestions: ImprovementSuggestion[];
  completenessScore: number;
  carbonFootprintScore: number; // 0-100 score representing data efficiency
  summary: string;
}

export interface ThemeColors {
  background: string;
  cardBg: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentColor: string;
  success: string;
  warning: string;
  danger: string;
  focus: string;
  chartColors: string[];
}