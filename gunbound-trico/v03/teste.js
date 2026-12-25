// node v03/teste.js — confere a física e o giro contra 4 tiros medidos em vídeo no servidor
const s=require('fs').readFileSync(__dirname+'/index.html','utf8').split('// PHYS-START')[1].split('// PHYS-END')[0];
const{phase,spin,solve,tau,land,fall,W,ST,MUZ,DEF}=new Function(s+';return{phase,spin,solve,tau,land,fall,W,ST,MUZ,DEF}')();
let bad=0;const px=1470,sx=956/600;
// saída e um ponto da queda da bolinha do meio (px), ângulo da linha nesse ponto, tempo em s
for(const[nome,side,a,p,w,wd,x0,y0,x1,y1,lin,dt]of[['v1',-1,72,2.065,0,0,733,276,282.2,208.5,29.3,2.08],['v2A',-1,47,2.667,17,294,1364.8,444,311.6,408.1,null,1.807],['v2B',-1,48,2.699,18,294,1362.6,448.7,300.9,421.7,null,1.867],['v3',1,65,1.066,21,66,613.4,348.7,895.2,391,null,1.45]]){
 const q={d:Math.abs(x1-x0)/px,h:(y0-y1)/px,w,wd,side},x=land(a,p,q,DEF),e=(x-q.d)*8;console.log(nome,'caiu',(q.d*8).toFixed(2),'partes, conta',(x*8).toFixed(2));if(Math.abs(e)>.12)bad=1}
// a dica de andar zera o erro de giro e acerta o alvo
let m=0,k=0;for(const side of[1,-1])for(const n of[1,2,3])for(const d of[.3,.6,1])for(const w of[0,10,26])for(let wd=0;wd<360;wd+=45){const q={d,h:.05,w,wd,side},o=spin(n,q,DEF);if(!o||o.wp>4)continue;const q2={...q,h:.05-MUZ,d:d+o.walk},z=solve(o.a,q2,DEF);if(!z){bad=1;continue}m=Math.max(m,Math.abs(z.p-o.wp),Math.abs(z.t-tau(z,n,q2,DEF)));k++}
console.log(k,'casos, erro máx da dica',m.toExponential(1));if(m>1e-6||k<150)bad=1;
// recomendação para os alvos dos vídeos, simulando as 3 bolinhas até a altura do alvo
const hits=(o,q)=>{const R=42.4/DEF.S,r=o.a*Math.PI/180,kx=DEF.k*q.w*Math.cos(q.wd*Math.PI/180)*q.side,g=84-DEF.k*q.w*Math.sin(q.wd*Math.PI/180);return[-1,0,1].map(j=>{for(let t=o.t*.6;t<o.t*1.5;t+=.002){const th=(o.a+ST[q.side]-W*t+(q.side<0?180:0))*Math.PI/180;const y=(100*o.p*Math.sin(r)*t-g*t*t/2)/DEF.S+j*R*Math.sin(th),x=(100*o.p*Math.cos(r)*t+kx*t*t/2)/DEF.S+j*R*Math.cos(th);if(y<q.h-MUZ&&t>o.t*.75)return((x-q.d)*8).toFixed(2)}})};
for(const[nome,q]of[['v1 alvo 10',{d:.359,h:0,w:0,wd:0,side:-1}],['v2A alvo 5',{d:.933,h:.01,w:17,wd:294,side:-1}],['v2B alvo 5',{d:.897,h:-.01,w:18,wd:294,side:-1}],['v3 5 perto',{d:.171,h:-.045,w:21,wd:66,side:1}],['v3 5 longe',{d:.31,h:-.04,w:21,wd:66,side:1}]])for(const n of[1,2,3]){const o=spin(n,q,DEF);console.log(nome,n+' giros',o?o.a+'° '+o.p.toFixed(2)+' fase '+phase(o.e).toFixed(0)+'° impactos (partes do alvo) '+hits(o,q):'—')}
// prova cega: teste4 (direita, vento 1, 83°, 2,69) acertou o alvo 25; não entrou no ajuste
{const q={d:.254,h:-.014,w:1,wd:315,side:1},q2={...q,h:q.h-MUZ},x=land(83,2.686,q2,DEF),g=84+.87*.707,r=83*Math.PI/180,v=268.6,t=(v*Math.sin(r)+Math.sqrt((v*Math.sin(r))**2-2*g*q2.h*DEF.S))/g,e=t-tau({a:83,p:2.686,t},2,q2,DEF),o=spin(2,q,DEF);console.log('teste4 alvo',(q.d*8).toFixed(2),'conta',(x*8).toFixed(2),'fase',phase(e).toFixed(0)+'° | v03 sugere',o.a,o.p.toFixed(2));if(Math.abs(x-q.d)*8>.25||Math.abs(phase(e))>25)bad=1}
process.exit(bad)
