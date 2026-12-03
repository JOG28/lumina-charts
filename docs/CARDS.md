# Tarjetas y calendario de actividad

## Componentes standalone

Todos se importan desde `lumina-charts` y se agregan a `imports` del componente
Angular que los utiliza. Son componentes de presentación; no hacen peticiones,
no administran rutas y las tarjetas por sí solas no inicializan ECharts.

| Componente | Selector | Uso |
| --- | --- | --- |
| `LuminaCardComponent` | `lumina-card` | Contenido libre, formularios, acciones o gráficas |
| `LuminaKpiCardComponent` | `lumina-kpi-card` | Valor principal, variación y minigráfica opcional |
| `LuminaProgressCardComponent` | `lumina-progress-card` | Avance hacia una meta |
| `LuminaSummaryCardComponent` | `lumina-summary-card` | Lista de indicadores y detalles |
| `LuminaActivityCardComponent` | `lumina-activity-card` | Historial de eventos |

Las tarjetas admiten `title`, `theme`, `loading` y `loadingText`. Los tipos resumen,
actividad y progreso admiten también `subtitle`. `theme` usa `'light'` o `'dark'`.
Los textos de contenido y traducciones se suministran por inputs o proyección;
el proveedor `LUMINA_MESSAGES` pertenece a las gráficas.

## Tarjeta normal

```html
<lumina-card title="Proyecto" subtitle="Información general"
  eyebrow="MI EQUIPO" variant="soft" tone="accent" [theme]="theme">
  <p>Contenido o componentes de tu aplicación.</p>
  <button card-actions (click)="edit()">Editar</button>
  <a card-footer href="/proyectos">Ver proyectos →</a>
</lumina-card>
```

Variantes: `default`, `outlined`, `soft`, `elevated`. Tonos: `neutral`, `accent`,
`success`, `warning`, `danger`. El contenedor no es un botón: usa enlaces o botones
reales con sus etiquetas para las acciones. `card-actions` se muestra junto a una
cabecera con título, subtítulo o eyebrow. `label` permite una descripción accesible
alternativa. El componente conserva el contenido Angular proyectado y sus eventos.

## KPI

```html
<lumina-kpi-card title="Ingresos" [value]="128450"
  [numberFormat]="{ style: 'currency', currency: 'MXN' }"
  locale="es-MX" [trend]="12.8" comparison="vs. el mes anterior"
  [sparkline]="[25, 32, 28, 43, 56, 68, 84]" [theme]="theme" />
```

`value` acepta número, texto o `null`. Los valores ausentes/no finitos muestran
`—`; cero es válido. `description` y `eyebrow` son opcionales. `trend` es el cambio
porcentual que calcula la aplicación: `12.8` significa `+12.8%`. No se deriva de
`value`. Usa `favorable="down"` para métricas donde bajar es positivo, como tiempos
de respuesta o incidencias. Un cambio de cero es neutral.

La minigráfica SVG es decorativa, sin ECharts, y acepta dos o más valores finitos.
No sustituye una gráfica de análisis ni una tabla accesible. Proporciona la
conclusión significativa en `description` o en el contenido proyectado, que aparece
como pie de la tarjeta. No conectes series sin límite: agrega o recorta los datos
antes de suministrarlos.

## Metas

```html
<lumina-progress-card title="Servicios del mes" [current]="780"
  [target]="1000" unit="servicios" targetLabel="Meta:"
  description="220 servicios más para alcanzar la meta." />
```

La barra tiene semántica `progressbar` y un porcentaje limitado a 0–100. El valor
original se conserva en el texto si se supera la meta. Metas no positivas y valores
no finitos producen un progreso de cero. `progressLabel` personaliza su etiqueta
accesible; `locale` controla el formato numérico y `tone`, el color.

## Resumen y actividad

```ts
import { CardSummaryItem, CardActivityItem } from 'lumina-charts';

summary: CardSummaryItem[] = [
  { label: 'Órdenes abiertas', value: 24, detail: '8 listas para entregar' },
  { label: 'Satisfacción', value: '4.9 / 5' }
];
activity: CardActivityItem[] = [
  { title: 'Orden completada', description: 'Mantenimiento entregado',
    time: 'Hace 10 minutos', dateTime: '2026-12-03T10:00:00-07:00', tone: 'success' }
];
```

```html
<lumina-summary-card title="Operación" [items]="summary" />
<lumina-activity-card title="Actividad reciente" [items]="activity" />
```

`emptyText` personaliza el estado sin elementos. Las horas relativas y zonas
horarias las controla la aplicación; `dateTime` opcional se expone en `<time>`.
Resumen admite `locale` para valores numéricos; usa texto ya formateado para
unidades o monedas diferentes en una misma lista. El contenido proyectado en ambas
variantes se presenta como pie de tarjeta.

## Colores y adaptación

Las tarjetas heredan los tokens `--lumina-surface`, `--lumina-text`,
`--lumina-muted`, `--lumina-border` y `--lumina-accent`. Usa un contenedor CSS grid
con `minmax(0, 1fr)` y cambia el número de columnas según tu aplicación. No necesitan
un framework CSS. Los contenidos pueden ajustarse a anchos pequeños y las acciones
mantienen la semántica y los eventos de tu aplicación.

## Calendario de actividad

```ts
import { activityCalendarChart } from 'lumina-charts';

calendar = activityCalendarChart([
  { date: '2026-12-01', value: 4 },
  { date: '2026-12-02', value: 8 },
  { date: '2026-12-03', value: 0 }
], {
  range: ['2026-12-01', '2026-12-31'],
  max: 10,
  dateLabel: 'Fecha', valueLabel: 'Servicios'
});
```

```html
<lumina-chart [config]="calendar" label="Servicios diarios de diciembre"
  height="235px" tableMode="toggle" />
```

El helper valida fechas ISO `YYYY-MM-DD`, valores finitos no negativos, fechas
únicas y un rango ordenado de hasta 366 días. No modifica los datos recibidos y
ordena su copia cronológicamente. Si hay observaciones, puede inferir el rango;
para un calendario vacío debes suministrarlo. Las fechas que faltan no tienen
observación; un valor cero sí es una observación. Las fechas fuera del rango se
rechazan. `max` fija la escala de intensidad y debe ser mayor que cero; los valores
superiores se saturan con el color máximo sin modificar los datos exportados.

El constructor genera celdas cuadradas según ancho y alto del contenedor, meses y
días con el `locale` de la gráfica, tooltip con fecha y cantidad, escala visible y
colores de tema. En rangos anuales muy estrechos oculta etiquetas que se solaparían.
La tabla y CSV/JSON contienen fechas y valores de origen. `dateLabel` y `valueLabel`
traducen los encabezados. Conserva la configuración nativa en `option.calendar`
para casos especializados; sus reglas de reemplazo/combinación no cambian.

La galería incluye la sección **Tarjetas**, filtros por tipo, ejemplos, tema oscuro
y un control para probar la carga. El calendario actualizado está en **Galería** →
**Distribución** → **Calendario de actividad**.
