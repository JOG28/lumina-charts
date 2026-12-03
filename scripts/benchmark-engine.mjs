import {build} from 'esbuild';
import {mkdir, writeFile, readFile} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {resolve} from 'node:path';

// Isolated process per engine: module cache and retained instances do not cross cases.
if (process.argv[2] === '--measure') {
  const start=performance.now();
  const {engine}=await import(pathToFileURL(resolve(process.argv[3])).href);
  const importMs=performance.now()-start;
  const before=process.memoryUsage().heapUsed;
  const chart=engine.init(null,undefined,{renderer:'svg',ssr:true,width:600,height:320});
  const option=(offset)=>({animation:false,xAxis:{type:'category',data:Array.from({length:100},(_,i)=>`Item ${i}`)},yAxis:{type:'value'},series:[{type:'bar',data:Array.from({length:100},(_,i)=>i+offset)}]});
  const first=performance.now();chart.setOption(option(0));chart.renderToSVGString();
  const firstRenderMs=performance.now()-first;
  const update=performance.now();for(let i=1;i<=10;i++){chart.setOption(option(i));chart.renderToSVGString();}
  const updateMeanMs=(performance.now()-update)/10;
  const heapDeltaBytes=process.memoryUsage().heapUsed-before;
  chart.dispose();
  console.log(JSON.stringify({importMs,firstRenderMs,updateMeanMs,heapDeltaBytes}));
} else {
  const directory=new URL('../dist/engine-benchmark/',import.meta.url);
  await mkdir(directory,{recursive:true});
  const cases={
    full:"import * as engine from 'echarts'; export {engine};",
    modularBar:"import * as engine from 'echarts/core'; import {BarChart} from 'echarts/charts'; import {GridComponent,TooltipComponent,LegendComponent,AriaComponent} from 'echarts/components'; import {SVGRenderer} from 'echarts/renderers'; engine.use([BarChart,GridComponent,TooltipComponent,LegendComponent,AriaComponent,SVGRenderer]); export {engine};"
  };
  const results=[];
  for(const [name,contents] of Object.entries(cases)) {
    const target=new URL(`${name}.mjs`,directory);
    await build({stdin:{contents,resolveDir:process.cwd(),loader:'js'},bundle:true,minify:true,format:'esm',platform:'browser',target:'es2022',outfile:fileURLToPath(target),logLevel:'silent'});
    const bytes=await readFile(target);
    const runs=Array.from({length:3},()=>JSON.parse(execFileSync(process.execPath,[fileURLToPath(import.meta.url),'--measure',fileURLToPath(target)],{encoding:'utf8'})));
    results.push({name,bytes:bytes.length,gzipBytes:gzipSync(bytes).length,runs});
  }
  const report={node:process.version,platform:process.platform,scenario:'100 bars, SVG SSR 600x320, no animation, 3 cold processes per engine, 10 updates each',limitations:'Engine-only bundles; modularBar supports only bars. SSR timings exclude network, browser layout and Angular. Heap delta is uncollected allocation, not retained memory.',results};
  await writeFile(new URL('results.json',directory),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report,null,2));
}
