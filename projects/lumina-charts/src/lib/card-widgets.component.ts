import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { LuminaCardComponent } from './card.component';
import type { ChartTheme } from './chart.types';
import type { CardTone } from './card.component';

export interface CardSummaryItem { label: string; value: string | number; detail?: string; }
export interface CardActivityItem { title: string; description?: string; time?: string; dateTime?: string; tone?: CardTone; }
const widgetStyles = `:host{display:block;min-width:0;height:100%}.value{font-size:clamp(28px,4vw,38px);font-weight:700;line-height:1.2;letter-spacing:-1.4px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.muted{font-size:12px;color:var(--lc-muted,#73798c)}p{margin:0}.meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:16px}.trend{font-size:11px;font-weight:650;border-radius:6px;padding:3px 7px;background:var(--lc-border,#e6e8f0)}.positive{color:var(--lc-good,#187d64);background:color-mix(in srgb,var(--lc-good,#187d64) 10%,transparent)}.negative{color:var(--lc-bad,#c13d5e);background:color-mix(in srgb,var(--lc-bad,#c13d5e) 9%,transparent)}.unit{font-size:13px;font-weight:400;letter-spacing:0;margin-left:6px;color:var(--lc-muted,#73798c)}.goal{margin:18px 0 0;height:7px;border-radius:8px;background:var(--lc-border,#e6e8f0);overflow:hidden}.goal span{display:block;height:100%;background:var(--lc-accent,#7462e8);border-radius:inherit}.between{justify-content:space-between}.rows{list-style:none;padding:0;margin:0}.rows li+li{border-top:1px solid var(--lc-border,#e6e8f0)}.row{display:flex;justify-content:space-between;gap:16px;padding:12px 0;align-items:start}.row:first-child{padding-top:0}.row:last-child{padding-bottom:0}.row strong{font-size:15px;font-variant-numeric:tabular-nums;text-align:right}.row .label{font-size:13px}.row .muted{display:block;margin-top:2px}.timeline{list-style:none;margin:0;padding:0}.timeline li{position:relative;padding:0 0 22px 24px;border-left:1px solid var(--lc-border,#e6e8f0);margin-left:4px}.timeline li:last-child{padding-bottom:0;border-color:transparent}.dot{position:absolute;left:-5px;top:6px;width:9px;height:9px;border-radius:50%;background:var(--lc-accent,#7462e8);box-shadow:0 0 0 4px var(--lc-surface,#fff)}.dot[data-tone=success]{background:var(--lc-good,#187d64)}.dot[data-tone=danger]{background:var(--lc-bad,#c13d5e)}.dot[data-tone=warning]{background:#d39a35}.event-title{font-size:13px;font-weight:600}.event-description{margin:4px 0;color:var(--lc-muted,#73798c);font-size:12px}time{font-size:11px;color:var(--lc-muted,#73798c)}.sparkline{width:100%;height:44px;color:var(--lc-accent,#7462e8);margin-top:18px;display:block}`;

/** Trend is a percentage supplied by the application, not inferred from the value. */
@Component({
  selector:'lumina-kpi-card',standalone:true,imports:[LuminaCardComponent],changeDetection:ChangeDetectionStrategy.OnPush,
  template:`<lumina-card [title]="title" [eyebrow]="eyebrow" [theme]="theme" [loading]="loading" [loadingText]="loadingText">
    <div class="value">{{formattedValue}}</div>
    @if (description) { <p class="muted">{{description}}</p> }
    @if (sparklinePoints) { <svg class="sparkline" viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden="true"><polyline [attr.points]="sparklinePoints" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/></svg> }
    @if (validTrend !== null || comparison) { <div class="meta">@if (validTrend !== null) { <span class="trend" [class.positive]="trendTone === 'positive'" [class.negative]="trendTone === 'negative'">{{trendText}}</span> }<span class="muted">{{comparison}}</span></div> }
    <div card-footer><ng-content /></div>
  </lumina-card>`,styles:[widgetStyles]
})
export class LuminaKpiCardComponent {
  @Input() title = '';
  @Input() eyebrow = '';
  @Input() value: number | string | null = null;
  @Input() description = '';
  @Input() trend: number | null = null;
  @Input() favorable: 'up' | 'down' = 'up';
  @Input() comparison = '';
  @Input() locale = 'es-MX';
  @Input() numberFormat: Intl.NumberFormatOptions = { maximumFractionDigits: 2 };
  @Input() sparkline: readonly number[] = [];
  @Input() theme: ChartTheme = 'light';
  @Input() loading = false;
  @Input() loadingText = 'Cargando…';
  get formattedValue(): string { return typeof this.value === 'number' ? Number.isFinite(this.value) ? new Intl.NumberFormat(this.locale,this.numberFormat).format(this.value) : '—' : this.value ?? '—'; }
  get validTrend(): number | null { return this.trend !== null && Number.isFinite(this.trend) ? this.trend : null; }
  get trendTone(): 'neutral'|'positive'|'negative' { const trend=this.validTrend;return trend === null || trend === 0 ? 'neutral' : (trend > 0) === (this.favorable === 'up') ? 'positive' : 'negative'; }
  get trendText(): string { const value=this.validTrend;return value === null ? '' : `${value > 0 ? '↑ +' : value < 0 ? '↓ ' : '→ '}${new Intl.NumberFormat(this.locale,{maximumFractionDigits:1}).format(value)}%`; }
  get sparklinePoints(): string {
    if(this.sparkline.length<2 || this.sparkline.some(v=>!Number.isFinite(v))) return '';
    let low=Infinity,high=-Infinity;for(const value of this.sparkline){low=Math.min(low,value);high=Math.max(high,value);}
    const span=high-low;
    return this.sparkline.map((v,i)=>`${2+i/(this.sparkline.length-1)*236},${span === 0 ? 22 : 40-(Number.isFinite(span) ? (v-low)/span : (v/2-low/2)/(high/2-low/2))*36}`).join(' ');
  }
}

@Component({
  selector:'lumina-progress-card',standalone:true,imports:[LuminaCardComponent],changeDetection:ChangeDetectionStrategy.OnPush,
  template:`<lumina-card [title]="title" [subtitle]="subtitle" [theme]="theme" [tone]="tone" [loading]="loading" [loadingText]="loadingText">
    <div class="value">{{format(current)}}<span class="unit">{{unit}}</span></div>
    <div class="goal" role="progressbar" [attr.aria-label]="progressLabel || title" aria-valuemin="0" aria-valuemax="100" [attr.aria-valuenow]="percentage" [attr.aria-valuetext]="progressText"><span [style.width.%]="percentage"></span></div>
    <div class="meta between"><span class="muted">{{targetLabel}} {{format(target)}} {{unit}}</span><strong>{{format(percentage)}}%</strong></div>
    @if (description) { <p class="muted" style="margin-top:12px">{{description}}</p> }
    <div card-footer><ng-content /></div>
  </lumina-card>`,styles:[widgetStyles]
})
export class LuminaProgressCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() current = 0;
  @Input() target = 100;
  @Input() unit = '';
  @Input() targetLabel = 'Meta:';
  @Input() progressLabel = '';
  @Input() description = '';
  @Input() locale = 'es-MX';
  @Input() tone: CardTone = 'accent';
  @Input() theme: ChartTheme = 'light';
  @Input() loading = false;
  @Input() loadingText = 'Cargando…';
  get percentage(): number { return Number.isFinite(this.current) && Number.isFinite(this.target) && this.target > 0 ? Math.min(100,Math.max(0,this.current/this.target*100)) : 0; }
  get progressText(): string { return `${this.format(this.current)} / ${this.format(this.target)} ${this.unit}`.trim(); }
  format(value:number): string { return Number.isFinite(value) ? new Intl.NumberFormat(this.locale,{maximumFractionDigits:1}).format(value) : '—'; }
}

@Component({
  selector:'lumina-summary-card',standalone:true,imports:[LuminaCardComponent],changeDetection:ChangeDetectionStrategy.OnPush,
  template:`<lumina-card [title]="title" [subtitle]="subtitle" [theme]="theme" [loading]="loading" [loadingText]="loadingText">
    @if (items.length) { <ul class="rows">@for (item of items;track $index) { <li class="row"><div><span class="label">{{item.label}}</span>@if (item.detail) { <span class="muted">{{item.detail}}</span> }</div><strong>{{format(item.value)}}</strong></li> }</ul> }
    @else { <p class="muted">{{emptyText}}</p> }<div card-footer><ng-content /></div>
  </lumina-card>`,styles:[widgetStyles]
})
export class LuminaSummaryCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() items: readonly CardSummaryItem[] = [];
  @Input() locale = 'es-MX';
  @Input() emptyText = 'Sin indicadores para mostrar';
  @Input() theme: ChartTheme = 'light';
  @Input() loading = false;
  @Input() loadingText = 'Cargando…';
  format(value:string|number):string { return typeof value === 'number' ? Number.isFinite(value) ? new Intl.NumberFormat(this.locale,{maximumFractionDigits:2}).format(value) : '—' : value; }
}

@Component({
  selector:'lumina-activity-card',standalone:true,imports:[LuminaCardComponent],changeDetection:ChangeDetectionStrategy.OnPush,
  template:`<lumina-card [title]="title" [subtitle]="subtitle" [theme]="theme" [loading]="loading" [loadingText]="loadingText">
    @if (items.length) { <ol class="timeline">@for (item of items;track $index) { <li><span class="dot" [attr.data-tone]="item.tone ?? 'accent'" aria-hidden="true"></span><p class="event-title">{{item.title}}</p>@if (item.description) { <p class="event-description">{{item.description}}</p> }@if (item.time) { <time [attr.datetime]="item.dateTime || null">{{item.time}}</time> }</li> }</ol> }
    @else { <p class="muted">{{emptyText}}</p> }<div card-footer><ng-content /></div>
  </lumina-card>`,styles:[widgetStyles]
})
export class LuminaActivityCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() items: readonly CardActivityItem[] = [];
  @Input() emptyText = 'Sin actividad reciente';
  @Input() theme: ChartTheme = 'light';
  @Input() loading = false;
  @Input() loadingText = 'Cargando…';
}
