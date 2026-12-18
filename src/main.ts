import {readFileSync,writeFileSync} from "node:fs";
import {calculate,DEFAULTS,OUTPUT_KEYS,OUTPUT_UNITS,valuesFromObject} from "./core.ts";
import {graficoSVG} from "./grafico.ts";
import {serve} from "./servidor.ts";
const raw=process.argv.slice(2); const args:string[]=[];
for(let i=0;i<raw.length;i++){ if(raw[i]==="--lang") i++; else args.push(raw[i]); }
function printVals(v:number[]){ calculate(v).forEach((x,i)=>console.log(`  ${OUTPUT_KEYS[i]} = ${x.toFixed(4)} ${OUTPUT_UNITS[i]}`)); }
const cmd=args[0]||"demo";
if(cmd==="--version"||cmd==="version") console.log("ara1617 1.0.0");
else if(cmd==="demo"){ console.log("ARA 1617 Fluid Pressure Lab — demo (2026-12-18)"); printVals(DEFAULTS); }
else if(cmd==="calculate"||cmd==="analyze"){ if(!args[1]){console.error("usage: calculate exemplo/input.json");process.exit(2);} printVals(valuesFromObject(JSON.parse(readFileSync(args[1],"utf8")))); }
else if(cmd==="grafico") writeFileSync(args[1]||"assets/grafico.svg",graficoSVG());
else if(cmd==="serve") serve();
else { console.error("commands: demo|calculate|grafico|serve|--version"); process.exit(2); }
