import { InjectionToken } from '@angular/core';
import type { ChartMessages, ChartTheme, ChartTokens } from './chart.types';

/** Configure globally through an Angular provider; config/input overrides win. */
export const LUMINA_MESSAGES = new InjectionToken<Partial<ChartMessages>>('LUMINA_MESSAGES');
export const DEFAULT_CHART_MESSAGES: Readonly<ChartMessages> = Object.freeze({
  chartLabel: 'Gráfica interactiva', back: '← Volver al nivel anterior', tools: 'Herramientas de gráfica',
  zoomIn: 'Acercar gráfica', zoomOut: 'Alejar gráfica', resetZoom: 'Restablecer zoom',
  showData: 'Ver datos', hideData: 'Ocultar datos', loading: 'Cargando datos…', empty: 'Sin datos para mostrar',
  error: 'No se pudo mostrar la gráfica.', dataLabel: 'Datos: {label}',
  tableLimit: 'Mostrando 200 filas. Exporta CSV o JSON para obtener todos los datos.',
  exportReady: 'Exportación preparada para la aplicación.', exportPrepared: 'Exportación {format} preparada.',
  exportSvg: 'Exportar SVG', exportPng: 'Exportar PNG', exportCsv: 'Exportar CSV', exportJson: 'Exportar JSON',
  category: 'Categoría', series: 'Serie', name: 'Nombre', size: 'Tamaño', interval: 'Intervalo', frequency: 'Frecuencia'
});
export function resolveChartMessages(...overrides: (Partial<ChartMessages> | undefined | null)[]): ChartMessages {
  return Object.assign({}, DEFAULT_CHART_MESSAGES, ...overrides);
}
export function chartTokens(theme?: ChartTheme, overrides?: Partial<ChartTokens>): ChartTokens {
  return {
    surface: theme === 'dark' ? '#1b2030' : '#ffffff',
    text: theme === 'dark' ? '#bfc5d6' : '#73798c',
    border: theme === 'dark' ? '#51596f' : '#c4c8d4',
    grid: theme === 'dark' ? '#30364a' : '#edf0f5',
    focus: theme === 'dark' ? '#ad9fff' : '#7462e8',
    accent: '#7462e8', exportBackground: theme === 'dark' ? '#1b2030' : '#ffffff', ...overrides
  };
}
