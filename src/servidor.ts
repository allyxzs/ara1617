import {createServer} from "node:http";
import {calculate,DEFAULTS,demoValues,inputMap,OUTPUT_KEYS,valuesFromObject} from "./core.ts";
import {PAGE} from "./pagina.ts";
export function makeServer(){ return createServer((req,res)=>{
 const url=req.url||"/";
 if(url==="/"){res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});res.end(PAGE);return;}
 if(url==="/api/health"){res.writeHead(200,{"Content-Type":"application/json"});res.end(JSON.stringify({ok:true,agente:"ara1617",porta:16170}));return;}
 if(url==="/api/demo"){res.writeHead(200,{"Content-Type":"application/json"});res.end(JSON.stringify({input:inputMap(DEFAULTS),values:demoValues(),keys:OUTPUT_KEYS}));return;}
 if(url==="/api/calculate"&&req.method==="POST"){let body="";req.on("data",c=>body+=c);req.on("end",()=>{try{const v=valuesFromObject(JSON.parse(body));
  res.writeHead(200,{"Content-Type":"application/json"});res.end(JSON.stringify({values:calculate(v),keys:OUTPUT_KEYS}));}catch(e){res.writeHead(400);res.end(String(e));}});return;}
 res.writeHead(404);res.end("not found"); }); }
export function serve(){ makeServer().listen(16170,"127.0.0.1",()=>console.log("http://127.0.0.1:16170")); }
