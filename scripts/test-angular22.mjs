import {spawnSync} from 'node:child_process';
import {copyFile,cp,mkdir,readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';

const root=fileURLToPath(new URL('../',import.meta.url));
const scratch=path.join(root,'.compat');
const consumer=path.join(scratch,'angular22');
const npmCli=process.env.npm_execpath;
if(!npmCli)throw new Error('Ejecuta este script con npm run test:compat.');
function npm(args,cwd=root,capture=false){
 const result=spawnSync(process.execPath,[npmCli,...args],{cwd,stdio:capture?['ignore','pipe','inherit']:'inherit',encoding:'utf8',env:{...process.env,NG_CLI_ANALYTICS:'false'}});
 if(result.error)throw result.error;
 if(result.status!==0)throw new Error(`npm ${args.join(' ')} terminó con código ${result.status}.`);
 return result.stdout;
}
await mkdir(scratch,{recursive:true});
const source=JSON.parse(await readFile(path.join(root,'projects/lumina-charts/package.json'),'utf8'));
const built=JSON.parse(await readFile(path.join(root,'dist/lumina-charts/package.json'),'utf8'));
if(source.version!==built.version)throw new Error('La biblioteca compilada no corresponde a la versión de origen.');
const packed=JSON.parse(npm(['pack','./dist/lumina-charts','--pack-destination',scratch,'--json'],root,true));
const entries=Array.isArray(packed)?packed:Object.values(packed);
const entry=entries.find(value=>value.name===built.name && value.version===built.version);
if(!entry?.filename)throw new Error('npm pack no devolvió el archivo esperado.');
// A fixed version/path can make npm reuse the previously installed local tarball.
// Content-address each build so compatibility checks always compile the new code.
const packedPath=path.join(scratch,entry.filename);
const digest=createHash('sha256').update(await readFile(packedPath)).digest('hex').slice(0,16);
const tarball=path.join(scratch,entry.filename.replace(/\.tgz$/,`-${digest}.tgz`));
await copyFile(packedPath,tarball);
await cp(path.join(root,'tests/compat/angular22'),consumer,{recursive:true,force:true});
const manifestPath=path.join(consumer,'package.json');
const manifest=JSON.parse(await readFile(manifestPath,'utf8'));
manifest.dependencies['lumina-charts']=pathToFileURL(tarball).href;
await writeFile(manifestPath,JSON.stringify(manifest,null,2)+'\n');
// Installation must satisfy peers normally. Never add force/legacy-peer-deps here.
npm(['install','--no-audit','--no-fund','--fetch-retries=0','--fetch-timeout=60000'],consumer);
npm(['ls','@angular/core','@angular/common','lumina-charts','--depth=0'],consumer);
npm(['run','build'],consumer);
console.log(`Compatibilidad verificada: Angular 22.2.4 + ${built.name}@${built.version}.`);
console.log(`Vista de prueba: cd "${consumer}" y npm start (puerto 4202).`);
