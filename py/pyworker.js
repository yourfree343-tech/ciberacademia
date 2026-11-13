import {loadMicroPython} from "./micropython.js";
self.onmessage=async e=>{
  try{
    const mp=await loadMicroPython({url:new URL("./micropython.wasm",import.meta.url).href,stdout:t=>self.postMessage({t:"o",d:t}),stderr:t=>self.postMessage({t:"o",d:t})});
    try{mp.runPython(e.data.code);self.postMessage({t:"done"})}catch(err){self.postMessage({t:"err",d:String(err&&err.message||err)})}
  }catch(err){self.postMessage({t:"err",d:"No se pudo arrancar Python: "+String(err&&err.message||err)})}
};
