import test from "node:test"; import assert from "node:assert";
import {calculate,DEFAULTS,demoValues} from "../src/core.ts";
import {graficoSVG} from "../src/grafico.ts";
test("demo known value",()=>{ assert.ok(Math.abs(demoValues()[0]-(98.1000000000))<1e-6); });
test("validation",()=>{ assert.throws(()=>calculate([-99999,...DEFAULTS.slice(1)])); });
test("chart deterministic",()=>{ assert.equal(graficoSVG(),graficoSVG()); assert.ok(graficoSVG().includes("#34d399")); });
