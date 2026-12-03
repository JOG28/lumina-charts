import '@angular/compiler';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createEnvironmentInjector, runInInjectionContext, NgZone, PLATFORM_ID, type EnvironmentInjector} from '@angular/core';
import {DOCUMENT} from '@angular/common';
import {LuminaChartComponent} from '../projects/lumina-charts/src/lib/chart.component';
import {buildChartOption} from '../projects/lumina-charts/src/lib/chart-options';
import {chartToTable, isChartEmpty} from '../projects/lumina-charts/src/lib/chart-data';
import {chartTokens, LUMINA_MESSAGES} from '../projects/lumina-charts/src/lib/chart-ui';
import type {ChartConfig} from '../projects/lumina-charts/src/lib/chart.types';

const blank: ChartConfig = {type:'bar', data:{labels:[],series:[]}};
const data = {labels:['Enero','Febrero'],series:[{name:'',data:[0,12]}]};

test('presentation options do not conceal empty simple, XY or histogram data',()=>{
  for (const config of [blank, {...blank,option:{xAxis:{minInterval:1}}},
    {type:'bubble',points:[],option:{tooltip:{show:true}}},
    {type:'histogram',values:[],option:{grid:{left:20}}}] as ChartConfig[]) assert.equal(isChartEmpty(config),true);
  assert.equal(isChartEmpty({...blank,data}),false); // Zero is a valid observation.
  assert.equal(isChartEmpty({type:'pie',data:{labels:['A'],series:[{name:'',data:[]},{name:'',data:[2]}]}}),true);
  assert.equal(isChartEmpty({type:'bubble',points:[],data}),true);
});

test('native series, datasets and explicit empty have documented precedence',()=>{
  const native: ChartConfig={...blank,option:{series:[{type:'bar',data:[0]}]}};
  assert.equal(isChartEmpty(native),false);
  assert.equal(isChartEmpty({type:'scatter',option:{series:[{type:'scatter',data:new Float64Array([1,2])}]} as any}),false);
  assert.equal(isChartEmpty({...native,empty:true}),true);
  assert.equal(isChartEmpty({...blank,empty:false}),false);
  assert.equal(isChartEmpty({type:'bar',data,option:{series:[]}}),true);
  assert.equal(isChartEmpty({type:'bar',option:{dataset:{source:[['A',3]]},series:[{type:'bar'}]}}),false);
  assert.equal(isChartEmpty({type:'custom',option:{series:[{type:'custom'}]}}),false);
  assert.equal(isChartEmpty({type:'bar',option:{dataset:{source:[['A',3]]},series:[{type:'bar',data:[]}]}}),true);
});

test('preserve merges supported presentation objects but replaces arrays and series',()=>{
  const patch: ChartConfig={type:'horizontalBar',data,optionMerge:'preserve',option:{
    xAxis:{minInterval:1,axisLabel:{fontSize:18}},tooltip:{trigger:'item'},series:[{type:'bar',data:[7]}]
  }};
  const before=JSON.stringify(patch);
  const result=buildChartOption(patch) as any;
  assert.equal(result.xAxis.type,'value'); assert.equal(result.xAxis.minInterval,1);
  assert.equal(result.xAxis.axisLabel.fontSize,18); assert.equal(typeof result.xAxis.axisLabel.formatter,'function');
  assert.ok(result.xAxis.splitLine.lineStyle.color); assert.equal(result.tooltip.renderMode,'richText');
  assert.deepEqual(result.series,patch.option!.series); assert.equal(JSON.stringify(patch),before);
  const original=buildChartOption({...patch,optionMerge:'replace'}) as any;
  assert.equal(original.xAxis.type,undefined); assert.equal(original.tooltip.renderMode,undefined);
  const axes=[{type:'value' as const,min:0}];
  assert.equal(buildChartOption({...patch,option:{yAxis:axes}}).yAxis,axes);
});

test('integer axes, currency and point palettes preserve generated defaults',()=>{
  const result=buildChartOption({type:'horizontalBar',data,integerAxis:true,colorByPoint:true,
    locale:'en-US',numberFormat:{style:'currency',currency:'USD'}}) as any;
  assert.equal(result.xAxis.minInterval,1); assert.equal(result.xAxis.axisLabel.formatter(12),'$12.00');
  assert.equal(result.tooltip.valueFormatter(12),'$12.00'); assert.equal(result.series[0].colorBy,'data');
  assert.equal(result.tooltip.renderMode,'richText');
  const custom=buildChartOption({type:'bar',data,valueFormatter:v=>`${v} services`}) as any;
  assert.equal(custom.yAxis.axisLabel.formatter(12),'12 services');
});

test('localized unnamed series agree in table, chart, XY and histogram',()=>{
  const messages={category:'Category',series:'Series',frequency:'Frequency',interval:'Range'};
  const config: ChartConfig={type:'bar',data,messages};
  assert.deepEqual(chartToTable(config).headers,['Category','Series 1']);
  assert.equal((buildChartOption(config).series as any[])[0].name,'Series 1');
  assert.equal(chartToTable({type:'scatter',points:[{name:'',data:[{x:1,y:2}]}],messages}).rows[0][0],'Series 1');
  assert.deepEqual(chartToTable({type:'histogram',values:[1,2],messages}).headers,['Range','Frequency']);
  assert.equal((buildChartOption({type:'histogram',values:[1,2],messages}).series as any[])[0].name,'Frequency');
});

function fixture() {
  const doc={hidden:false,defaultView:{getComputedStyle:()=>({getPropertyValue:()=>''}),
    matchMedia:()=>({matches:true}),removeEventListener:()=>{}},removeEventListener:()=>{}};
  const injector=createEnvironmentInjector([
    {provide:PLATFORM_ID,useValue:'browser'}, {provide:DOCUMENT,useValue:doc},
    {provide:NgZone,useValue:{run:(fn:()=>unknown)=>fn(),runOutsideAngular:(fn:()=>unknown)=>fn()}},
    {provide:LUMINA_MESSAGES,useValue:{empty:'No data',series:'Global series',chartLabel:'Chart'}}
  ],null as unknown as EnvironmentInjector);
  const chart=runInInjectionContext(injector,()=>new LuminaChartComponent());
  chart.config={type:'bar',data};
  const internal=chart as any;
  internal.canvas={nativeElement:{getBoundingClientRect:()=>({width:600,height:320})}};
  return {chart,internal,doc,cleanup:()=>{chart.ngOnDestroy();injector.destroy();}};
}

test('component exposes table independently and localizes exports with input priority',()=>{
  const f=fixture();try {
    const c=f.chart;
    assert.equal(c.tableDisplay,'off'); c.tableMode='always'; assert.equal(c.tools,false);
    assert.equal(c.tableDisplay,'always'); c.tableMode=undefined;c.tools=true;assert.equal(c.tableDisplay,'toggle');
    c.config={...c.config,messages:{series:'Config series'}};c.messages={series:'Input series'};
    assert.deepEqual(c.table.headers,['Categoría','Input series 1']);
    assert.deepEqual(JSON.parse(c.exportData('json')).headers,c.table.headers);
    assert.equal(c.chartLabel,'Chart'); assert.equal(c.label,'Chart'); assert.equal(c.texts.empty,'No data');
    c.config={...blank,option:{xAxis:{minInterval:1}}};assert.equal(c.empty,true);
  } finally { f.cleanup(); }
});

test('theme updates reach rendered options and transparent export backgrounds',()=>{
  const f=fixture();try {
    const options:any[]=[];const backgrounds:string[]=[];
    f.internal.ready=true;
    f.internal.instance={setOption:(o:any)=>options.push(o),getDataURL:(o:any)=>{backgrounds.push(o.backgroundColor);return 'svg';},dispose:()=>{}};
    f.chart.config={type:'bar',data,theme:'dark',preserveState:false};f.internal.render();
    assert.equal(options[0].textStyle.color,f.chart.tokens.text);assert.equal(options[0].animation,false);
    assert.equal(f.chart.tokens.surface,'#1b2030');f.chart.exportImage();
    f.chart.config={...f.chart.config,theme:'light',exportBackground:'transparent',tokens:{text:'#123456'}};
    f.internal.render();f.chart.exportImage();assert.equal(options[1].textStyle.color,'#123456');
    assert.deepEqual(backgrounds,['#1b2030','transparent']);
    assert.equal(chartTokens('light').surface,'#ffffff');
  } finally { f.cleanup(); }
});

test('loading, render error and recovery retain explicit state with existing data',()=>{
  const f=fixture();try {
    f.internal.ready=true;f.chart.loading=true;assert.equal(f.chart.empty,false);
    let fail=true;
    f.internal.instance={setOption:()=>{if(fail)throw new Error('bad options');},dispose:()=>{}};
    f.chart.config={...f.chart.config,preserveState:false};f.internal.render();assert.equal(f.chart.error(),'bad options');
    fail=false;f.chart.loading=false;f.internal.render();assert.equal(f.chart.error(),null);
  } finally {f.cleanup();}
});

test('initially hidden containers defer initialization; destroy during import prevents creation',async()=>{
  const f=fixture();try {
    f.internal.ready=true;
    f.internal.canvas.nativeElement.getBoundingClientRect=()=>({width:0,height:0});
    await f.internal.initialize();assert.equal(f.internal.instance,undefined);assert.equal(f.internal.initializing,false);
    f.internal.canvas.nativeElement.getBoundingClientRect=()=>({width:600,height:320});
    const pending=f.internal.initialize();f.chart.ngOnDestroy();await pending;
    assert.equal(f.internal.instance,undefined);assert.equal(f.internal.initializing,false);
  } finally {f.cleanup();}
});
