import '@angular/compiler';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as echarts from 'echarts';
import {activityCalendarChart} from '../projects/lumina-charts/src/lib/chart-presets';
import {buildChartOption} from '../projects/lumina-charts/src/lib/chart-options';
import {chartToTable,isChartEmpty} from '../projects/lumina-charts/src/lib/chart-data';
import {LuminaKpiCardComponent,LuminaProgressCardComponent,LuminaSummaryCardComponent} from '../projects/lumina-charts/src/lib/card-widgets.component';

test('activity calendar validates real dates, duplicates, ranges and finite observations',()=>{
  assert.throws(()=>activityCalendarChart([{date:'2026-02-30',value:1}]),/fechas/);
  assert.throws(()=>activityCalendarChart([{date:'2026-01-01',value:Infinity}]),/finitos/);
  assert.throws(()=>activityCalendarChart([{date:'2026-01-01',value:-1}]),/finitos/);
  assert.throws(()=>activityCalendarChart([{date:'2026-01-01',value:1},{date:'2026-01-01',value:2}]),/observación/);
  assert.throws(()=>activityCalendarChart([]),/range/);
  assert.throws(()=>activityCalendarChart([],{range:['2026-02-01','2026-01-01']}),/rango/);
  assert.throws(()=>activityCalendarChart([],{range:['2025-01-01','2026-12-31']}),/366/);
  assert.throws(()=>activityCalendarChart([{date:'2026-01-01',value:1}],{range:['2026-02-01','2026-02-28']}),/dentro/);
  assert.throws(()=>activityCalendarChart([],{range:['2026-01-01','2026-01-31'],max:0}),/max/);
});

test('calendar keeps source immutable and table, zero activity and empty state coherent',()=>{
  const days=[{date:'2026-01-02',value:2},{date:'2026-01-01',value:0}];
  const config=activityCalendarChart(days,{dateLabel:'Date',valueLabel:'Activity'});
  assert.equal(days[0].date,'2026-01-02');
  assert.deepEqual(chartToTable(config),{headers:['Date','Activity'],rows:[['2026-01-01',0],['2026-01-02',2]]});
  assert.equal(isChartEmpty(config),false);
  assert.equal(isChartEmpty(activityCalendarChart([],{range:['2026-01-01','2026-01-31']})),true);
});

test('activity heatmaps render square cells inside small and wide containers in both themes',()=>{
  const config=activityCalendarChart(Array.from({length:90},(_,i)=>({date:new Date(Date.UTC(2026,0,i+1)).toISOString().slice(0,10),value:i%11})));
  for(const width of [240,340,700])for(const theme of ['light','dark'] as const){
    const chart=echarts.init(null,undefined,{renderer:'svg',ssr:true,width,height:235});
    try{
      chart.setOption(buildChartOption({...config,theme,animation:false},{width,height:235}));
      const monday=chart.convertToPixel({calendarIndex:0},'2026-01-05') as number[];
      const tuesday=chart.convertToPixel({calendarIndex:0},'2026-01-06') as number[];
      const nextMonday=chart.convertToPixel({calendarIndex:0},'2026-01-12') as number[];
      assert.ok(Math.abs((tuesday[1]-monday[1])-(nextMonday[0]-monday[0]))<.01,'cells are square');
      const last=chart.convertToPixel({calendarIndex:0},'2026-03-31') as number[];
      assert.ok(last[0]<width && last[1]<210,'calendar fits above legend');
      const svg=chart.renderToSVGString();assert.ok(svg.includes('<svg'));assert.ok(!/NaN|Infinity/.test(svg));
    }finally{chart.dispose();}
  }
});

test('KPI formats zero, currency, missing values and favorable decreases correctly',()=>{
  const card=new LuminaKpiCardComponent();card.locale='en-US';card.value=0;assert.equal(card.formattedValue,'0');
  card.value=1250;card.numberFormat={style:'currency',currency:'USD'};assert.equal(card.formattedValue,'$1,250.00');
  card.value=NaN;assert.equal(card.formattedValue,'—');card.value=null;assert.equal(card.formattedValue,'—');
  card.trend=-18.5;card.favorable='down';assert.equal(card.trendTone,'positive');assert.equal(card.trendText,'↓ -18.5%');
  card.trend=10;assert.equal(card.trendTone,'negative');card.trend=0;assert.equal(card.trendTone,'neutral');
  card.trend=Infinity;assert.equal(card.validTrend,null);assert.equal(card.trendText,'');
});

test('KPI sparkline handles constant, negative, extreme and invalid observations',()=>{
  const card=new LuminaKpiCardComponent();
  for(const values of [[0,0,0],[-5,-2,-8],[-1e308,0,1e308]]){
    card.sparkline=values;assert.ok(card.sparklinePoints.length>0);assert.ok(!/NaN|Infinity/.test(card.sparklinePoints));
  }
  card.sparkline=[1,NaN];assert.equal(card.sparklinePoints,'');card.sparkline=[1];assert.equal(card.sparklinePoints,'');
});

test('goal progress bounds accessible percentages and avoids invalid numeric output',()=>{
  const card=new LuminaProgressCardComponent();card.current=780;card.target=1000;assert.equal(card.percentage,78);
  card.current=1200;assert.equal(card.percentage,100);card.current=-10;assert.equal(card.percentage,0);
  card.target=0;assert.equal(card.percentage,0);card.target=NaN;assert.equal(card.percentage,0);
  card.current=Infinity;assert.equal(card.format(card.current),'—');assert.ok(!/Infinity/.test(card.progressText));
  const summary=new LuminaSummaryCardComponent();assert.equal(summary.format(NaN),'—');assert.equal(summary.format('4.9 / 5'),'4.9 / 5');
});
