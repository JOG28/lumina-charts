import { Component, Input, signal } from '@angular/core';
import { LuminaCardComponent, LuminaKpiCardComponent, LuminaProgressCardComponent, LuminaSummaryCardComponent, LuminaActivityCardComponent, LuminaChartComponent, type ChartConfig, type CardActivityItem, type CardSummaryItem } from 'lumina-charts';

@Component({
  selector:'app-cards',standalone:true,
  imports:[LuminaCardComponent,LuminaKpiCardComponent,LuminaProgressCardComponent,LuminaSummaryCardComponent,LuminaActivityCardComponent,LuminaChartComponent],
  template:`
    <div class="eyebrow">MÁS CONTEXTO PARA TUS DATOS</div>
    <section class="intro"><div><h1>Una buena vista.<br>Empieza con una <em>tarjeta.</em></h1><p>Indicadores, objetivos y actividad. Componentes que puedes usar solos<br>o combinar con cualquiera de tus gráficas.</p></div><a class="primary" href="#cards-code">Ver cómo usarlas ↗</a></section>
    <div class="cards-controls"><div class="filters">@for (item of categories;track item) { <button [class.chosen]="category() === item" (click)="category.set(item)">{{item}}</button> }</div><button class="demo-loading" (click)="loading.set(!loading())" [attr.aria-pressed]="loading()">{{loading() ? 'Mostrar datos' : 'Probar estado de carga'}}</button></div>
    <div class="cards-grid">
      @if (shows('KPI')) {
        <lumina-kpi-card eyebrow="RECAUDACIÓN" title="Ingresos del mes" [value]="128450" [numberFormat]="currency" [trend]="12.8" comparison="vs. el mes anterior" [sparkline]="[25,32,28,43,38,56,50,68,62,84]" [theme]="theme" [loading]="loading()"/>
        <lumina-kpi-card eyebrow="OPERACIÓN" title="Servicios completados" [value]="1248" description="Un trabajo bien hecho, cada día." [trend]="8.2" comparison="vs. el mes anterior" [sparkline]="[35,28,40,42,36,55,49,58,70,74]" [theme]="theme" [loading]="loading()"/>
        <lumina-kpi-card eyebrow="EFICIENCIA" title="Tiempo de respuesta" [value]="'2.4 h'" [trend]="-18.5" favorable="down" comparison="menos tiempo de espera" [sparkline]="[82,75,80,64,68,56,60,48,42,35]" [theme]="theme" [loading]="loading()"/>
      }
      @if (shows('Contenido')) {
        <lumina-card eyebrow="TU ESPACIO DE TRABAJO" title="Todo en su lugar" subtitle="Una tarjeta para lo que necesites." [theme]="theme" variant="elevated" [loading]="loading()"><p class="card-copy">Agrupa información, formularios o acciones con la misma apariencia de tus gráficas.</p><div class="demo-tags"><span>Angular standalone</span><span>Contenido libre</span></div><a card-footer href="#cards-code" class="card-action">Explorar el componente <span>↗</span></a></lumina-card>
        <lumina-card eyebrow="UN SIGUIENTE PASO" title="Tu equipo está creciendo" subtitle="Convierte información en acciones claras." variant="soft" tone="accent" [theme]="theme" [loading]="loading()"><p class="card-copy">Usa las variantes suave, con borde o elevada para dar jerarquía a tu panel.</p><button card-footer class="card-action" (click)="example.set('normal')">Ver ejemplo de tarjeta <span>→</span></button></lumina-card>
      }
      @if (shows('Metas')) {
        <lumina-progress-card title="Meta de servicios" subtitle="Objetivo del equipo · este mes" [current]="780" [target]="1000" unit="servicios" description="220 servicios más para alcanzar la meta." [theme]="theme" [loading]="loading()"/>
      }
      @if (shows('Resumen')) {
        <lumina-summary-card title="Resumen de operación" subtitle="El estado de tu negocio, sin ruido." [items]="summary" [theme]="theme" [loading]="loading()"><span>Datos de demostración · sucursal centro</span></lumina-summary-card>
      }
      @if (shows('Actividad')) {
        <lumina-activity-card title="Actividad reciente" subtitle="Las novedades de tu equipo." [items]="activity" [theme]="theme" [loading]="loading()"/>
      }
      @if (shows('Contenido')) {
        <lumina-card class="chart-composition" title="Una tarjeta, más posibilidades" subtitle="También puedes colocar una gráfica dentro." [theme]="theme" [loading]="loading()"><lumina-chart [config]="chartConfig" height="190px" label="Servicios realizados de lunes a viernes"/><span card-footer>Composición de lumina-card y lumina-chart.</span></lumina-card>
      }
    </div>
    <section id="cards-code" class="cards-code"><h2>Listas para tu aplicación Angular</h2><p>Importa solo los componentes que utilices. Las tarjetas no inicializan ECharts.</p><div class="filters"><button [class.chosen]="example() === 'kpi'" (click)="example.set('kpi')">KPI</button><button [class.chosen]="example() === 'normal'" (click)="example.set('normal')">Normal</button><button [class.chosen]="example() === 'progress'" (click)="example.set('progress')">Progreso</button><button [class.chosen]="example() === 'lists'" (click)="example.set('lists')">Resumen y actividad</button></div><pre>{{examples[example()]}}</pre><p>Todos los textos de las tarjetas se reciben por inputs o contenido. El tema se cambia con <code>[theme]="'dark'"</code>; los tokens CSS de Lumina permiten adaptar los colores.</p></section>
  `,
  styles:[`
    :host{display:block}.cards-controls{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:16px 0 24px;flex-wrap:wrap}.cards-controls .filters{margin:0;flex-wrap:wrap}.demo-loading{border:1px solid #d8d2e8;color:#827594;background:transparent;padding:9px 12px;border-radius:7px;font-size:11px}.cards-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.card-copy{font-size:13px;line-height:1.9;margin:0;color:var(--lumina-muted,#73798c)}.demo-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:18px}.demo-tags span{font-size:10px;border:1px solid #a59aee40;padding:3px 8px;border-radius:5px;color:#9685bb}.card-action{display:flex;justify-content:space-between;gap:16px;align-items:center;color:#8f79d0;background:none;border:0;padding:0;width:100%;text-align:left;font:600 12px system-ui}.chart-composition{grid-column:span 2}.cards-code{margin:40px 0;scroll-margin-top:24px}.cards-code p{font-size:13px;line-height:1.9;color:var(--lumina-muted,#73798c)}.cards-code .filters{margin:18px 0 12px}@media(max-width:1200px){.cards-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.cards-grid{grid-template-columns:1fr}.chart-composition{grid-column:auto}.cards-controls{align-items:stretch}.cards-controls .filters{gap:3px}}
  `]
})
export class CardsComponent {
  @Input() dark = false;
  get theme(): 'light'|'dark' { return this.dark ? 'dark' : 'light'; }
  categories=['Todas','Contenido','KPI','Metas','Resumen','Actividad'];
  category=signal('Todas');loading=signal(false);example=signal<'kpi'|'normal'|'progress'|'lists'>('kpi');
  currency: Intl.NumberFormatOptions={style:'currency',currency:'MXN',maximumFractionDigits:0};
  shows(category:string):boolean{return this.category()==='Todas'||this.category()===category;}
  summary:CardSummaryItem[]=[{label:'Órdenes abiertas',value:24,detail:'8 listas para entregar'},{label:'Satisfacción',value:'4.9 / 5',detail:'Últimas 120 valoraciones'},{label:'Ticket promedio',value:'$1,840',detail:'Por servicio completado'}];
  activity:CardActivityItem[]=[{title:'Orden #1048 completada',description:'Servicio de mantenimiento entregado.',time:'Hace 10 minutos',tone:'success'},{title:'Nuevo objetivo del equipo',description:'1,000 servicios para este mes.',time:'Hace 45 minutos',tone:'accent'},{title:'Inventario por revisar',description:'Tres productos llegaron al mínimo.',time:'Hace 2 horas',tone:'warning'}];
  get chartConfig():ChartConfig{return {type:'bar',theme:this.theme,legend:false,data:{labels:['Lun','Mar','Mié','Jue','Vie'],series:[{name:'Servicios',data:[24,38,30,46,52]}]}};}
  examples={
    kpi:`import { LuminaKpiCardComponent } from 'lumina-charts';\n// Agrega LuminaKpiCardComponent a imports de tu componente.\n\n<lumina-kpi-card\n  title="Ingresos del mes"\n  [value]="128450"\n  [numberFormat]="{ style: 'currency', currency: 'MXN' }"\n  [trend]="12.8" comparison="vs. el mes anterior"\n  [sparkline]="[25, 32, 28, 43, 56, 68, 84]" />`,
    normal:`import { LuminaCardComponent } from 'lumina-charts';\n\n<lumina-card title="Mi proyecto" subtitle="Información general"\n  variant="soft" tone="accent">\n  <p>Tu contenido, formulario o gráfica.</p>\n  <button card-actions (click)="edit()">Editar</button>\n  <a card-footer href="/proyectos">Ver proyectos →</a>\n</lumina-card>`,
    progress:`import { LuminaProgressCardComponent } from 'lumina-charts';\n\n<lumina-progress-card\n  title="Meta de servicios"\n  [current]="780" [target]="1000" unit="servicios"\n  description="220 servicios para alcanzar la meta." />`,
    lists:`import { LuminaSummaryCardComponent, LuminaActivityCardComponent }\n  from 'lumina-charts';\n\n<lumina-summary-card title="Resumen"\n  [items]="[{ label: 'Órdenes abiertas', value: 24 }]" />\n\n<lumina-activity-card title="Actividad reciente"\n  [items]="[{ title: 'Orden completada',\n    time: 'Hace 10 minutos', tone: 'success' }]" />`
  };
}
