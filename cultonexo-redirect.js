// Normal access moves to the CultoNexo operational Cafe module.
(function(){
 const base="https://rafaelgiacometti-beep.github.io/rg3d/cultonexo/cafe/";
 const p=new URLSearchParams(location.search);
 let legacy=false;
 try{
  if(p.get("legacy")==="1")sessionStorage.setItem("cafe_legacy_emergency","1");
  if(p.get("legacy")==="0")sessionStorage.removeItem("cafe_legacy_emergency");
  legacy=sessionStorage.getItem("cafe_legacy_emergency")==="1";
 }catch(_){legacy=p.get("legacy")==="1";}
 if(legacy)return;
 const page=location.pathname.split("/").pop();
 const target=page==="marmitex.html"?"marmitex.html":page==="marmitex-qr.html"?"marmitex-qr.html":"";
 const u=new URL(target,base);
 // Order references live in the fragment. Never forward arbitrary query strings.
 u.hash=location.hash;
 location.replace(u.href);
})();
