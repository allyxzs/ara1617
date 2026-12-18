import {demoValues,OUTPUT_KEYS,OUTPUT_UNITS} from "./core.ts";
export function graficoSVG():string{ const vals=demoValues(); let out=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420"><rect width="760" height="420" fill="#070b14"/><text x="36" y="48" font-family="sans-serif" font-size="26" font-weight="bold" fill="#eef2ff">ARA 1617 Fluid Pressure Lab</text>`;
 vals.forEach((v,i)=>{ const w=Math.min(640,40+560*Math.log10(1+Math.abs(v))/3); const y=84+i*62;
  out+=`<text x="36" y="${y}" font-family="sans-serif" font-size="15" fill="#aeb9d4">${OUTPUT_KEYS[i]}</text><rect x="36" y="${y+8}" width="${w.toFixed(2)}" height="24" rx="8" fill="#34d399"/><text x="${(48+w).toFixed(2)}" y="${y+26}" font-family="sans-serif" font-size="15" fill="#eef2ff">${v.toFixed(4)} ${OUTPUT_UNITS[i]}</text>`; });
 return out+"</svg>\n"; }
