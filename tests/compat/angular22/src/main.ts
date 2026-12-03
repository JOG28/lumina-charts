import {Component,computed,signal,ViewChild} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {ChartConfig,ChartExport,LuminaChartComponent,appendChartData,ganttChart,activityCalendarChart,LuminaCardComponent,LuminaKpiCardComponent,LuminaProgressCardComponent,LuminaSummaryCardComponent,LuminaActivityCardComponent} from 'lumina-charts';

@Component({
 selector:'app-root',standalone:true,imports:[LuminaChartComponent,LuminaCardComponent,LuminaKpiCardComponent,LuminaProgressCardComponent,LuminaSummaryCardComponent,LuminaActivityCardComponent],
 template:`<main><h1>Lúmina Charts · Angular 22.2.4</h1><p>Instalación desde el tarball real de la versión 0.4.0.</p>
 <button (click)="add()">Añadir punto</button><button (click)="dark.set(!dark())">Cambiar tema</button><button (click)="save()">Comprobar zoom</button>
 <section [style.background]="dark() ? '#1b2030' : '#fff'"><lumina-chart #chart [config]="config()" [tools]="true" tableMode="always" [messages]="{ showData: 'Ver datos de prueba' }" height="340px" label="Ventas de prueba Angular 22" exportMode="emit" (chartExport)="exported($event)" (chartError)="status.set($event.message)"/></section>
 <p role="status">{{status()}}</p><pre>{{state()}}</pre><h2>Helper Gantt del paquete</h2><section><lumina-chart [config]="gantt" label="Tareas en Angular 22"/></section><h2>Tarjetas y calendario</h2><section>
 <lumina-card title="Proyecto"><p>Contenido proyectado</p><button card-actions (click)="add()">Agregar dato</button><span card-footer>Pie de tarjeta</span></lumina-card>
 <lumina-kpi-card title="Ingresos" [value]="1250" [trend]="12.8" [sparkline]="[2,4,3,6]" [theme]="dark()?'dark':'light'"/>
 <lumina-progress-card title="Meta" [current]="78" [target]="100"/>
 <lumina-summary-card title="Resumen" [items]="[{label:'Servicios',value:24}]"/>
 <lumina-activity-card title="Actividad" [items]="[{title:'Orden completada',time:'Hoy',tone:'success'}]"/>
 <lumina-chart [config]="calendar" label="Actividad diaria" tableMode="always"/>
 </section></main>`
})
export class App {
 @ViewChild('chart') chart?:LuminaChartComponent;
 dark=signal(false);status=signal('Paquete instalado sin --force ni --legacy-peer-deps.');state=signal('');
 private data=signal({labels:['Ene','Feb','Mar','Abr','May','Jun'],series:[{name:'Ventas',data:[32,48,39,67,52,84]}]});
 config=computed<ChartConfig>(()=>({type:'area',theme:this.dark()?'dark':'light',data:this.data(),integerAxis:true,optionMerge:'preserve',option:{tooltip:{confine:true}},tokens:{focus:'#7462e8'},numberFormat:{maximumFractionDigits:0},zoom:true,crosshair:true,annotations:[{name:'Meta',value:60}]}));
 calendar=activityCalendarChart([{date:'2026-12-01',value:3},{date:'2026-12-02',value:7}],{range:['2026-12-01','2026-12-31']});
 gantt=ganttChart([{name:'Diseño',start:1,end:5,progress:1},{name:'Código',start:3,end:10,progress:.5}]);
 add():void {const next=appendChartData(this.config(),{labels:['Nuevo'],series:[{name:'Ventas',data:[65]}]},30);this.data.set(next.data!);}
 save():void {this.state.set(JSON.stringify(this.chart?.getState(),null,2));}
 exported(event:ChartExport):void {this.status.set(`Exportación ${event.format}: ${event.content.length} caracteres.`);}
}
bootstrapApplication(App).catch(console.error);
