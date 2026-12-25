// node v03/teste.js — tiros de guia (Mauvecow/Creedo, WebCheats) contra o que a v.03 recomenda
const s=require('fs').readFileSync(__dirname+'/index.html','utf8').split('// PHYS-START')[1].split('// PHYS-END')[0];
const{spin,solve,best,tau,land,DEF,acc}=new Function(s+';return{spin,solve,best,tau,land,DEF,acc}')();
let bad=0;
for(const[side,n,d,a,p,w,wd]of[[1,1,.25,68,1.45,0,0],[1,1,.5,50,1.72,0,0],[1,1,1,44,2.5,0,0],[1,2,.5,77,2.65,0,0],[1,2,.5,76,2.55,0,0],[1,2,1,60,2.7,0,0],[1,2,1,59,3,12,225],[1,2,1,67,2.85,12,315],[1,2,1,70,2.55,20,0],[1,3,.5,84,3.9,0,0],[1,3,1,77,3.85,0,0],[-1,2,.5,66,2.05,0,0],[-1,3,.5,81,3.2,0,0],[-1,3,1,71,3.22,0,0]]){
 const o=spin(n,{d,h:0,w,wd,side},DEF);console.log(side>0?'dir':'esq',n+'g',d,'v'+w+'@'+wd,'guia',a,p,'| v03',o&&o.a,o&&o.p.toFixed(2));if(n>1&&(!o||Math.abs(o.a-a)>6||Math.abs(o.p-p)>.2))bad=1}
// propriedade: a dica de andar zera o erro de giro e acerta o alvo
let m=0,k=0;for(const side of[1,-1])for(const n of[1,2,3])for(const d of[.3,.6,1])for(const w of[0,10,26])for(let wd=0;wd<360;wd+=45){const q={d,h:.05,w,wd,side},o=spin(n,q,DEF);if(!o||o.wp>4)continue;const q2={...q,d:d+o.walk},z=solve(o.a,q2,DEF);if(!z){bad=1;continue}m=Math.max(m,Math.abs(z.p-o.wp),Math.abs(z.t-tau(o.a,n,q2)));k++}
console.log(k,'casos, erro máx da dica',m.toExponential(1));if(m>1e-6)bad=1;
console.log('vento p/ cima, 6 partes, direita, 2 giros:');for(const w of[0,10,20,26]){const q={d:.75,h:0,w,wd:90,side:1},o=spin(2,q,DEF),b=best(57,70,q,DEF);console.log(w,'v03',o.a,o.p.toFixed(2),'e',o.e.toFixed(2),'| v02 médio',b.a,b.p.toFixed(2),'fora',(b.t-tau(b.a,2,q)).toFixed(2),'s')}
process.exit(bad)
