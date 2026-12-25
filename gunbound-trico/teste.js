// node teste.js — confere a solução fechada contra simulação passo a passo e contra tiros publicados
const fs=require('fs'),src=fs.readFileSync(__dirname+'/index.html','utf8').split('// PHYS-START')[1].split('// PHYS-END')[0];
const {solve,land,fit,DEF,acc}=new Function(src+';return{solve,land,fit,DEF,acc}')();
let n=0,worst=0;
for(const d of[.2,.5,1])for(const h of[-.2,0,.2])for(const w of[0,12,26])for(let wd=0;wd<360;wd+=45)for(const side of[1,-1])for(let a=20;a<89;a+=6){
 const q={d,h,w,wd,side},o=solve(a,q,DEF);if(!o)continue;const{wx,g}=acc(q,DEF),r=a*Math.PI/180;let x=0,y=0,vx=o.p*100*Math.cos(r),vy=o.p*100*Math.sin(r);const N=20000,dt=o.t/N;
 for(let i=0;i<N;i++){x+=vx*dt;y+=vy*dt;vx+=wx*dt;vy-=g*dt}
 worst=Math.max(worst,Math.hypot(x/DEF.S-d,y/DEF.S-h),Math.abs(land(a,o.p,q,DEF)-d));n++}
console.log(n,'casos, pior erro (telas):',worst.toFixed(5));
let bad=worst>.002;
for(const[a,p,w,e]of[[78,4,0,1],[71,3.22,0,1],[60,2.7,0,1],[44,2.5,0,1],[70,2.55,20,1],[76,2.55,0,.5],[66,2.05,0,.5]]){const v=land(a,p,{d:e,h:0,w,wd:0,side:1},DEF);console.log(a,p,'vento',w,'guia',e,'conta',v.toFixed(3));if(Math.abs(v-e)>.04)bad=1}
const T={S:900,k:.75},log=[[60,2.5,0,0],[70,3,0,0],[50,2,0,0],[65,2.4,20,0],[65,3,20,180],[72,3,24,45]].map(([a,p,w,wd])=>{const q={a,p,w,wd,side:1,h:0,d:.5};return{...q,real:land(a,p,q,T)}});
const c=fit(log);console.log('calibração: alvo',T,'obtido',c);if(Math.abs(c.S-900)>20||Math.abs(c.k-.75)>.05)bad=1;process.exit(bad?1:0)
