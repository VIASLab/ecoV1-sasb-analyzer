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
    accent: 'bg-emerald-600',
    success: '#10B981', // emerald-500
    warning: '#F59E0B', // amber-500
    danger: '#EF4444',  // red-500
    chartColors: ['#059669', '#34D399', '#6EE7B7', '#A7F3D0'],
  },
  [AccessibilityMode.DARK_MODE]: {
    background: 'bg-slate-950',
    cardBg: 'bg-slate-900',
    textPrimary: 'text-slate-100',
    textSecondary: 'text-slate-400',
    accent: 'bg-emerald-500',
    success: '#34D399',
    warning: '#FBBF24',
    danger: '#F87171',
    chartColors: ['#10B981', '#3B82F6', '#8B5CF6', '#F472B6'],
  },
  [AccessibilityMode.PROTANOPIA]: {
    background: 'bg-gray-50',
    cardBg: 'bg-white',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-gray-600',
    accent: 'bg-blue-600',
    success: '#2D66C9', // Blueish for green
    warning: '#DDAA33', // Gold
    danger: '#A89010',  // Olive/Dark Yellow instead of red
    chartColors: ['#2D66C9', '#DDAA33', '#555555', '#BBBBBB'],
  },
  [AccessibilityMode.DEUTERANOPIA]: {
    background: 'bg-gray-50',
    cardBg: 'bg-white',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-gray-600',
    accent: 'bg-blue-600',
    success: '#2060C0', 
    warning: '#E0B020',
    danger: '#908010',
    chartColors: ['#2060C0', '#E0B020', '#707070', '#C0C0C0'],
  },
  [AccessibilityMode.TRITANOPIA]: {
    background: 'bg-gray-50',
    cardBg: 'bg-white',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-gray-600',
    accent: 'bg-teal-600',
    success: '#00AAAA', // Teal
    warning: '#FFC0CB', // Pinkish
    danger: '#CC3333',  // Red is okay usually
    chartColors: ['#00AAAA', '#FFC0CB', '#666666', '#DDDDDD'],
  },
  [AccessibilityMode.ACHROMATOPSIA]: {
    background: 'bg-gray-100',
    cardBg: 'bg-white',
    textPrimary: 'text-black',
    textSecondary: 'text-gray-600',
    accent: 'bg-gray-800',
    success: '#666666',
    warning: '#AAAAAA',
    danger: '#333333',
    chartColors: ['#000000', '#555555', '#AAAAAA', '#DDDDDD'],
  }
};