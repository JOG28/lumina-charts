# Lúmina Charts 0.4

Gráficas Angular 21 y 22 standalone, gratuitas, con motor Apache ECharts 6.

```ts
import { LuminaChartComponent, ChartConfig } from 'lumina-charts';

const config: ChartConfig = {
  type: 'area',
  data: {
    labels: ['Ene', 'Feb', 'Mar'],
    series: [{name: 'Ventas', data: [12, 24, 35]}]
  }
};
```

Importa `LuminaChartComponent` en `imports` de tu componente Angular:

```html
<lumina-chart [config]="config" label="Ventas mensuales" height="320px" />
```

Tipos con API sencilla: line, area, stepLine, stackedArea, bar, horizontalBar,
stackedBar, normalizedBar, waterfall, pie, donut, rose, radialBar, scatter,
bubble, radar, gauge, funnel, histogram, combo y pictorialBar. Para mapas, heatmap, candlestick, boxplot,
treemap, sunburst, sankey, graph, parallel, themeRiver, tree, calendar y custom, usa `option` con
la configuración nativa de ECharts. Registra tu GeoJSON con `registerMap` para mapas.

`theme: 'dark'`, `colors`, `legend`, `animation` y `smooth` personalizan la presentación.
`option` reemplaza opciones al mismo nivel por defecto; `optionMerge: 'preserve'` combina objetos de presentación admitidos.
Los gráficos de composición usan la primera serie; gauge usa el primer valor.
Scatter y bubble usan categorías en `data` o XY/tamaños variables en `points`.
Histograma usa `values` y `bins`. Gantt y rango tienen factories `ganttChart`
y `rangeAreaChart` que crean series custom y tablas. Actualiza `config` con una nueva referencia.

Activa `zoom`, `crosshair`, `brush`, `annotations`, `bands`, `performance`,
`drilldown`, `locale` y `decimals` según tu caso.

Inputs: config, label, height, loading, tools, renderer, pointer, active, group,
exportMode. Outputs: chartClick, chartReady, chartError, interaction, chartExport, drillChange.
Métodos: exportImage (data URL SVG), exportPng, exportData (CSV/JSON), resize,
setOption, pause, resume, getState, restoreState, zoomBy, resetZoom, drillDown y drillUp.
`[tools]="true"` muestra controles y tabla. Las series avanzadas requieren `table`
para exportar datos. SVG solo funciona con renderer SVG; PNG con ambos motores.

Ionic: importa también `LuminaIonicDirective` y agrega `luminaIonic` al componente.
Usa `exportMode="emit"` para entregar los archivos a plugins del host sin descargas
automáticas. No requiere Ionic como dependencia de la biblioteca.

Guías incluidas: [móvil](docs/MOBILE.md) y [funciones y límites](docs/FEATURES.md).
Inicialización en navegador, compatible con SSR sin render de gráfica en servidor.

Código MIT; ECharts conserva su licencia Apache-2.0.

## Mejoras de integración (diciembre de 2026)

Los cambios mantienen los valores predeterminados de la API existente. Consulta
[la guía de integración](docs/INTEGRATION.md) para reglas, traducciones y ejemplos.

- El estado vacío examina los datos aunque `option` contenga estilos. `empty`
  permite resolver configuraciones nativas con datasets o transformaciones opacas.
- `integerAxis`, `numberFormat`, `valueFormatter` y `colorByPoint` simplifican los
  casos habituales sin reconstruir ejes ni tooltips.
- `optionMerge: 'preserve'` combina objetos de presentación admitidos. El valor
  predeterminado sigue siendo `'replace'`; arreglos y `series` siempre se reemplazan.
- `theme` y `tokens` controlan gráfica, controles, estados, tabla y exportaciones.
  `exportBackground: 'transparent'` permite exportar sin fondo.
- `tableMode="always"` o `tableMode="toggle"` funcionan con `[tools]="false"`.
  `exports` e `interactionControls` permiten reducir la barra de herramientas.
- `LUMINA_MESSAGES`, `config.messages` y el input `messages` personalizan textos
  y etiquetas accesibles. `locale` sigue controlando solo el formato numérico.
- Series sin nombre reciben un nombre alternativo localizado, también en CSV/JSON.

Para medir el motor: `node scripts/benchmark-engine.mjs`. Los resultados quedan en
`dist/engine-benchmark/results.json`; no equivalen al tamaño total ni al rendimiento
real de una aplicación Angular en navegador.

## Tarjetas y calendario de actividad

Incluye `LuminaCardComponent`, `LuminaKpiCardComponent`, `LuminaProgressCardComponent`,
`LuminaSummaryCardComponent` y `LuminaActivityCardComponent`, componentes standalone
con temas claro/oscuro y estado de carga. La galería tiene una sección **Tarjetas**
con ejemplos. `activityCalendarChart()` crea un calendario de actividad adaptable
con fechas validadas y tabla de datos. Consulta [la guía de tarjetas y calendario](docs/CARDS.md).
