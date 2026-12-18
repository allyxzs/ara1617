import test from "node:test"; import assert from "node:assert"; import {readFileSync} from "node:fs";
import {PAGE} from "../src/pagina.ts";
test("trilingual page",()=>{ for(const x of ['data-lang="en"','data-lang="pt"','data-lang="es"',"localStorage"]) assert.ok(PAGE.includes(x),x);
 const start=PAGE.indexOf("const I18N = ")+13; const end=PAGE.indexOf(";\n",start);
 const d=JSON.parse(PAGE.slice(start,end));
 assert.deepEqual(Object.keys(d.pt).sort(),Object.keys(d.en).sort());
 assert.deepEqual(Object.keys(d.es).sort(),Object.keys(d.en).sort()); });
test("readmes linked",()=>{ for(const f of ["README.md","README.pt-BR.md","README.es.md"]){
 const t=readFileSync(new URL("../"+f,import.meta.url),"utf8");
 assert.ok(t.includes("README.pt-BR.md")&&t.includes("README.es.md"),f); } });
