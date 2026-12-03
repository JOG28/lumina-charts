# Integración, temas y personalización

## Vacío y datos nativos

Añadir `option: { xAxis: { minInterval: 1 } }` ya no evita el estado vacío.
La prioridad es:

1. `config.empty`, si se proporciona, decide el estado.
2. `option.series` reemplaza los datos generados: datos nativos presentes (incluido
   cero) significan contenido; un arreglo de series vacío significa vacío.
3. Las series sin `data` pueden usar datasets, grafos o renderizadores propios;
   se consideran desconocidas y se muestran. Usa `empty` cuando solo la aplicación
   pueda conocer el resultado de una transformación. `dataset` solo, sin fuentes
   simplificadas, también se considera desconocido.
4. Histograma usa `values`; scatter/bubble usan `points` cuando se proporciona.
5. `data` requiere etiquetas y valores. Los tipos que muestran solo la primera
   serie evalúan esa serie. Los valores cero no cuentan como ausencia de datos.

`isChartEmpty(config)` permite comprobar la misma lógica fuera del componente.

## Opciones y formatos

```ts
const ranking: ChartConfig = {
  type: 'horizontalBar',
  data: { labels: ['Servicio A', 'Servicio B'], series: [{ name: 'Servicios', data: [2, 5] }] },
  integerAxis: true,
  colorByPoint: true,
  colors: ['#7462e8', '#32b6a0'],
  optionMerge: 'preserve',
  option: { xAxis: { axisLabel: { fontSize: 13 } }, tooltip: { confine: true } }
};
const income: ChartConfig = {
  type: 'bar',
  data: { labels: ['Enero'], series: [{ name: 'Recaudación', data: [1250] }] },
  locale: 'es-MX',
  numberFormat: { style: 'currency', currency: 'MXN' }
};
```

`integerAxis` aplica `minInterval: 1` a ejes de valor generados.
`numberFormat` amplía las opciones de `Intl.NumberFormat`; `valueFormatter`
reemplaza su función de formato en ejes numéricos y tooltips generados.
`colorByPoint` usa la paleta por punto en barras y scatter categórico.
No transforma los valores de tablas/CSV/JSON, que conservan datos de origen.

La conducta original de `option` es `'replace'`: `option.xAxis` reemplaza todo
el eje, y `option.tooltip` todo el tooltip. Se mantiene por compatibilidad.
Con `optionMerge: 'preserve'` se combinan únicamente objetos de presentación:
`xAxis`, `yAxis`, `tooltip`, `legend`, `grid`, `textStyle`, `axisLabel`, `axisLine`,
`axisTick`, `splitLine`, `splitArea`, `lineStyle`, `itemStyle`, `areaStyle`, `label`,
`axisPointer` y `pageTextStyle`. La regla se aplica solo a esas claves en cada nivel.
Las demás claves, arreglos (también ejes múltiples), `series` y `dataset` se
reemplazan enteros. No se combinan series por índice ni por id. El constructor
no modifica los objetos del consumidor. `option` tiene la última palabra sobre
los valores generados. Para volver al reemplazo completo, usa `'replace'`.

## Tema dinámico y tokens

Reemplaza la referencia de configuración al cambiar el tema resuelto:

```ts
// En una aplicación con un servicio de apariencia:
config = computed<ChartConfig>(() => ({
  type: 'bar',
  theme: appearance.resolvedTheme(), // 'light' | 'dark'
  data: sales(),
  tokens: { accent: '#7462e8', focus: '#9c88ff' },
  exportBackground: 'transparent'
}));
```

`theme` proporciona valores coherentes para ECharts y HTML.
`config.tokens` admite `surface`, `text`, `border`, `grid`, `focus`, `accent` y
`exportBackground`. `colors` sigue controlando la paleta de las series.

En HTML puedes sobrescribir `--lumina-surface`, `--lumina-text` (o el alias
existente `--lumina-muted`), `--lumina-border`, `--lumina-focus` y `--lumina-accent`.
Las variables de Ionic de fondo y texto mantienen su papel de respaldo.
Los tokens configuran ambas capas; las variables CSS solo los elementos HTML.
Para personalizar ambas, usa `config.tokens`.

La exportación SVG/PNG usa, en este orden, `config.exportBackground`,
`--lumina-export-background` y `tokens.exportBackground` (con valor claro/oscuro
predeterminado). `'transparent'` conserva la transparencia en ambos renderizadores.

## Tabla y controles independientes

```html
<lumina-chart [config]="ranking" tableMode="always" label="Servicios realizados" />
<lumina-chart [config]="ranking" tableMode="toggle" />
<lumina-chart [config]="ranking" [tools]="true" [exports]="false" tableMode="off" />
```

`tableMode` admite `'off'`, `'toggle'` y `'always'`. Sin valor explícito, mantiene
la conducta anterior: `'toggle'` con `tools`, `'off'` sin herramientas.
`exports` e `interactionControls` activan sus botones dentro de `tools`; no
inhabilitan métodos públicos ni atajos de teclado. La tabla muestra hasta 200
filas; CSV y JSON exportan todas. Las configuraciones avanzadas requieren `table`
explícita. Da nombres descriptivos a tus series: los nombres vacíos o ausentes
reciben el fallback localizado `Serie 1`, `Serie 2`, etc.

## Textos configurables

```ts
import { LUMINA_MESSAGES, ChartMessages } from 'lumina-charts';
// En ApplicationConfig.providers:
{ provide: LUMINA_MESSAGES, useValue: { loading: 'Loading…', empty: 'No data', series: 'Series' } }
// Por gráfica:
const messages: Partial<ChartMessages> = { showData: 'Show data', hideData: 'Hide data' };
```

```html
<lumina-chart [config]="ranking" [messages]="messages" tableMode="toggle" />
```

Prioridad: español predeterminado → proveedor global → `config.messages` → input
`messages`. `label` explícito sustituye `chartLabel`. `locale` es independiente:
no elige traducciones automáticamente. `DEFAULT_CHART_MESSAGES` contiene el
diccionario completo. `dataLabel` admite `{label}` y `exportPrepared`, `{format}`.
Incluye controles, estados, etiquetas ARIA, cabeceras de tabla y avisos de
exportación. SVG/PNG/CSV/JSON y X/Y conservan sus abreviaturas universales.
`error` es el texto de interfaz; `chartError` y la señal `error()` conservan el
error técnico original para diagnóstico. Los helpers Gantt/rango aceptan tablas
con encabezados de dominio; traduce esos encabezados explícitos en la aplicación.

## Carga en la aplicación consumidora

Conecta `[loading]` a cada petición y usa una nueva referencia de `config` al
recibir datos. La aplicación decide si conserva o retira los datos anteriores,
y debe cancelar o descartar respuestas fuera de orden. Lumina muestra el estado
de carga sobre la gráfica; no gestiona peticiones HTTP ni el período/sucursal.
No se modificó el dashboard STI desde este repositorio.

## Medición del motor

Ejecuta `node scripts/benchmark-engine.mjs` después de instalar dependencias.
Genera bundles minificados completos y modulares de barras, tamaños gzip y tres
procesos fríos por caso. Cada proceso mide importación, primera gráfica SVG SSR,
diez actualizaciones y variación de heap sin forzar GC. Resultados JSON:
`dist/engine-benchmark/results.json`.

Medición local del 3 de diciembre de 2026, Node 24.20.0, Windows, ECharts 6.1.0:

| Caso | Bytes minificados | Bytes gzip | Importación (3 procesos) |
| --- | ---: | ---: | --- |
| Motor completo | 1 142 044 | 384 362 | 84–103 ms |
| Solo barras y componentes básicos | 539 691 | 185 330 | 61–75 ms |

Son bundles del motor, no el peso de Lumina ni el total de una aplicación Angular.
La variante modular no ofrece los 35 tipos ni todas las interacciones de Lumina.
Los tiempos SSR excluyen red, DOM, Angular y pintura; el heap refleja asignaciones,
no memoria retenida. No se demuestra una mejora general de renderizado.

Se conserva la importación diferida completa. Antes de elegir una entrada modular
para producción, mide el bundle real del consumidor (`ng build --stats-json`), la
primera gráfica en navegador y la memoria retenida con datos representativos.
