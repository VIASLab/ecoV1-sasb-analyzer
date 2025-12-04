import { AccessibilityMode, ThemeColors } from './types';

export const MOCK_INITIAL_TEXT = `BORRADOR DE REPORTE SASB - FY2024
Sector: Tecnología y Comunicaciones

Gestión Energética:
- Energía total consumida: 45,000 GJ
- Porcentaje de electricidad de la red: 80%
- Porcentaje renovable: 20%

Gestión del Agua:
- Total de agua extraída: 1200 m3 en regiones de alto estrés hídrico.

Privacidad de Datos:
- Número de usuarios afectados por brechas de datos: 0
- Descripción de políticas: Pendiente de revisión.

Prácticas Laborales:
- Puntuación de compromiso de los empleados: Aún no medido.
`;

export const THEMES: Record<AccessibilityMode, ThemeColors> = {
  [AccessibilityMode.STANDARD]: {
    background: 'bg-emerald-50',
    cardBg: 'bg-white',
    textPrimary: 'text-emerald-950',
    textSecondary: 'text-emerald-700',
    accent: 'bg-emerald-700',
    accentColor: '#047857', // emerald-700
    success: '#0F766E', // teal-700 for higher contrast
    warning: '#B45309', // amber-700
    danger: '#B91C1C',  // red-700
    focus: '#1D4ED8', // blue-700
    chartColors: ['#065F46', '#16A34A', '#2563EB', '#7C3AED'],
  },
  [AccessibilityMode.DARK_MODE]: {
    background: 'bg-slate-950',
    cardBg: 'bg-slate-900',
    textPrimary: 'text-slate-100',
    textSecondary: 'text-slate-400',
    accent: 'bg-emerald-500',
    accentColor: '#10B981',
    success: '#22D3EE',
    warning: '#F59E0B',
    danger: '#FB7185',
    focus: '#7DD3FC',
    chartColors: ['#22D3EE', '#67E8F9', '#F9A8D4', '#C084FC'],
  },
  [AccessibilityMode.PROTANOPIA]: {
    background: 'bg-gray-50',
    cardBg: 'bg-white',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-gray-600',
    accent: 'bg-blue-700',
    accentColor: '#1D4ED8',
    success: '#1E40AF', // Strong blue with high contrast
    warning: '#EA580C', // Orange for distinction
    danger: '#7C3AED',  // Purple to avoid red-green confusion
    focus: '#4338CA',
    chartColors: ['#1D4ED8', '#7C3AED', '#EA580C', '#111827'],
  },
  [AccessibilityMode.DEUTERANOPIA]: {
    background: 'bg-gray-50',
    cardBg: 'bg-white',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-gray-600',
    accent: 'bg-cyan-700',
    accentColor: '#0E7490',
    success: '#155E75',
    warning: '#BE185D',
    danger: '#3F6212',
    focus: '#0EA5E9',
    chartColors: ['#0E7490', '#BE185D', '#3F6212', '#312E81'],
  },
  [AccessibilityMode.TRITANOPIA]: {
    background: 'bg-gray-50',
    cardBg: 'bg-white',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-gray-600',
    accent: 'bg-amber-700',
    accentColor: '#B45309',
    success: '#7C3AED',
    warning: '#0F172A',
    danger: '#DC2626',
    focus: '#F59E0B',
    chartColors: ['#B45309', '#0F172A', '#7C3AED', '#DC2626'],
  },
  [AccessibilityMode.ACHROMATOPSIA]: {
    background: 'bg-gray-100',
    cardBg: 'bg-white',
    textPrimary: 'text-black',
    textSecondary: 'text-gray-600',
    accent: 'bg-gray-900',
    accentColor: '#111827',
    success: '#111827',
    warning: '#4B5563',
    danger: '#000000',
    focus: '#111827',
    chartColors: ['#000000', '#4B5563', '#6B7280', '#D1D5DB'],
  }
};