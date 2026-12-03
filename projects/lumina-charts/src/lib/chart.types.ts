import type { EChartsOption } from 'echarts';

export const CHART_TYPES = ['line', 'area', 'bar', 'horizontalBar', 'stackedBar', 'pie', 'donut', 'scatter', 'bubble', 'radar', 'heatmap', 'candlestick', 'boxplot', 'gauge', 'funnel', 'treemap', 'sunburst', 'sankey', 'graph', 'parallel', 'themeRiver', 'map', 'custom', 'stepLine', 'stackedArea', 'normalizedBar', 'waterfall', 'histogram', 'rose', 'radialBar', 'combo', 'gantt', 'rangeArea', 'tree', 'calendar', 'pictorialBar'] as const;
export type ChartType = typeof CHART_TYPES[number];
export type ChartTheme = 'light' | 'dark';
export interface ChartSeries { name: string; data: number[]; type?: 'line' | 'bar'; yAxisIndex?: 0 | 1; }
export interface ChartPoint { x: number; y: number; size?: number; name?: string; }
export interface ChartPointSeries { name: string; data: ChartPoint[]; }
export interface ChartTable { headers: string[]; rows: (string | number | null)[][]; }
export interface ChartAnnotation { name: string; value: number; axis?: 'x' | 'y'; color?: string; }
export interface ChartBand { name: string; start: number; end: number; axis?: 'x' | 'y'; color?: string; }
export interface ChartState {
  zoom: { start?: number; end?: number; startValue?: number | string; endValue?: number | string }[];
  legend: Record<string, boolean>;
}
/** Cartesian and composition charts use labels/series. Advanced charts use option. */
export interface ChartData { labels: string[]; series: ChartSeries[]; }
export interface ChartConfig {
  type: ChartType;
  data?: ChartData;
  /** Daily activity heatmap. Use activityCalendarChart to validate and infer its range. */
  activityCalendar?: { days: ActivityDay[]; range: [string, string]; max?: number };
  option?: EChartsOption;
  /** Default replace preserves the original top-level override behavior. */
  optionMerge?: 'replace' | 'preserve';
  /** Overrides inferred emptiness, including opaque native datasets/transforms. */
  empty?: boolean;
  /** Text overrides are independent of numeric locale. */
  messages?: Partial<ChartMessages>;
  tokens?: Partial<ChartTokens>;
  exportBackground?: string;
  /** Applied to generated value axes. */
  integerAxis?: boolean;
  numberFormat?: Intl.NumberFormatOptions;
  valueFormatter?: (value: number) => string;
  /** Color generated bar/scatter points using the palette. */
  colorByPoint?: boolean;
  theme?: ChartTheme;
  colors?: string[];
  legend?: boolean;
  smooth?: boolean;
  animation?: boolean;
  /** Numeric XY scatter/bubble series. Takes precedence over data. */
  points?: ChartPointSeries[];
  /** Unbinned observations for histogram. */
  values?: number[];
  bins?: number;
  zoom?: boolean | { start?: number; end?: number; slider?: boolean };
  crosshair?: boolean;
  brush?: boolean;
  annotations?: ChartAnnotation[];
  bands?: ChartBand[];
  performance?: boolean;
  locale?: string;
  decimals?: number;
  /** Explicit table for advanced series; used by CSV, JSON and accessible tables. */
  table?: ChartTable;
  drilldown?: Record<string, ChartConfig>;
  preserveState?: boolean;
}
export interface ChartClick { name: string; seriesName?: string; dataIndex?: number; value: unknown; }
export interface ChartInteraction { type: 'datazoom' | 'legendselectchanged' | 'brushselected'; payload: unknown; }
export interface ChartExport { format: 'svg' | 'png' | 'csv' | 'json'; content: string; filename: string; }
export interface ChartLayout { width?: number; height?: number; reducedMotion?: boolean; }

export interface ChartTokens {
  surface: string;
  text: string;
  border: string;
  grid: string;
  focus: string;
  accent: string;
  exportBackground: string;
}
export interface ChartMessages {
  chartLabel: string;
  back: string;
  tools: string;
  zoomIn: string;
  zoomOut: string;
  resetZoom: string;
  showData: string;
  hideData: string;
  loading: string;
  empty: string;
  error: string;
  dataLabel: string;
  tableLimit: string;
  exportReady: string;
  exportPrepared: string;
  exportSvg: string;
  exportPng: string;
  exportCsv: string;
  exportJson: string;
  category: string;
  series: string;
  name: string;
  size: string;
  interval: string;
  frequency: string;
}

export interface ActivityDay { date: string; value: number; }
