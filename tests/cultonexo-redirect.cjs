const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs");
const code=fs.readFileSync("cultonexo-redirect.js","utf8");
const store=new Map();
function run(pathname,search="",hash=""){
 let replaced=null;
 vm.runInNewContext(code,{URL,URLSearchParams,location:{pathname,search,hash,replace:u=>replaced=u},sessionStorage:{setItem:(k,v)=>store.set(k,v),getItem:k=>store.get(k),removeItem:k=>store.delete(k)}});
 return replaced;
}
const base="https://rafaelgiacometti-beep.github.io/rg3d/cultonexo/cafe/";
assert.equal(run("/","","#/cliente"),base+"#/cliente");
assert.equal(run("/index.html","?unknown=secret","#/pedido/abc"),base+"#/pedido/abc");
assert.equal(run("/marmitex.html","","#/marmitex-pedido/test"),base+"marmitex.html#/marmitex-pedido/test");
assert.equal(run("/marmitex-qr.html"),base+"marmitex-qr.html");
assert.equal(run("/","?legacy=1","#/caixa"),null);
assert.equal(run("/marmitex.html","","#/marmitex-caixa"),null);
assert.equal(run("/","?legacy=0","#/cliente"),base+"#/cliente");
assert.equal(new URL(run("/","","#https://evil.invalid")).origin,new URL(base).origin);
console.log("REDIRECT_AND_EMERGENCY_FALLBACK_OK");
