import test from "node:test"; import assert from "node:assert";
import {makeServer} from "../src/servidor.ts";
test("health demo calculate",async()=>{ const srv=makeServer(); await new Promise<void>(r=>srv.listen(0,"127.0.0.1",r));
 const port=(srv.address() as any).port; try{
  const h=await (await fetch(`http://127.0.0.1:${port}/api/health`)).json(); assert.equal(h.agente,"ara1617"); assert.equal(h.porta,16170);
  const d=await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json(); assert.equal(d.values.length,5);
  const c=await fetch(`http://127.0.0.1:${port}/api/calculate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d.input)});
  assert.equal(c.status,200); } finally { srv.close(); } });
