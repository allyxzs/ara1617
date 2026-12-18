export const FIELD_KEYS=["depthM", "density", "volumeM3", "gravity"];
export const OUTPUT_KEYS=["gaugeKpa", "absoluteKpa", "gaugeAtm", "buoyancy", "displacedKg"];
export const OUTPUT_UNITS=["kPa", "kPa", "atm", "N", "kg"];
export const DEFAULTS:number[]=[10, 1000, 0.02, 9.81];
export const MINS:number[]=[0, 1, 0, 0.1];
export const MAXS:number[]=[11000, 20000, 1000, 100];
export function validate(v:number[]):void{ if(v.length!==4) throw new Error("need 4 inputs");
 v.forEach((x,i)=>{ if(!Number.isFinite(x)||x<MINS[i]||x>MAXS[i]) throw new Error("input out of range: "+FIELD_KEYS[i]); }); }
export function calculate(v:number[]):number[]{ validate(v); const p=v[1]*v[3]*v[0]; return [p/1000,p/1000+101.325,p/101325,v[1]*v[2]*v[3],v[1]*v[2]]; }
export function demoValues():number[]{ return calculate(DEFAULTS); }
export function inputMap(v:number[]):Record<string,number>{ const m:Record<string,number>={}; FIELD_KEYS.forEach((k,i)=>m[k]=v[i]); return m; }
export function valuesFromObject(m:Record<string,unknown>):number[]{ const v=FIELD_KEYS.map(k=>Number(m[k])); validate(v); return v; }
