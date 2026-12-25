// decisões do mês: todo dilema e toda opção rodam, sem NaN, dinheiro nunca negativo por escolha
global.WORLD=require('../data/world.json');const E=require('../src/engine.js');E.initWorld(WORLD);
E;let seen={},fails=0;
E.run=(seed)=>{const S=E.newGame('T','h','Ana','local');for(let i=0;i<2;i++)E.applyAction(S,{t:'addbot'},0,true,0);E.applyAction(S,{t:'settings',v:{mode:'career',seasons:2,league:'BRA1',pick:'random'}},0,true,0);let t=1e6;E.applyAction(S,{t:'start'},0,true,t);let g=0,k=seed;
while(S.phase!=='final'&&g++<60000){t+=700;const se=S.season;
 if(S.phase==='sim'){const x=(se.dil||[]).find(d=>d.mi===0&&d.st==null&&d.m===(se.step||0));if(x){const n=k++%3,b=S.managers[0].money,ok=E.applyAction(S,{t:'dil',i:n},0,false,t);if(ok){seen[x.k+n]=(seen[x.k+n]||0)+1;if(S.managers[0].money<0&&b>=0){fails++;console.log('dinheiro negativo',x)}if(!x.res)fails++;if(E.applyAction(S,{t:'dil',i:0},0,false,t)){fails++;console.log('respondeu duas vezes')}}}
  if(k%4===0)E.applyAction(S,{t:'prio',k:['liga','copa','eq'][k%3]},0,false,t);}
 if(['budget','mktend','half','end','summary','sim'].includes(S.phase))E.applyAction(S,{t:'next'},0,true,t);else{if(S.deadline)t=Math.max(t,S.deadline);if(S.mk&&S.mk.deadline)t=Math.max(t,S.mk.deadline);E.gameTick(S,t);}
 S.managers.forEach(m=>{if(isNaN(m.money))throw 'NaN'});}
if(S.phase!=='final')throw 'nao terminou '+S.phase;};
for(let i=0;i<(+process.argv[2]||2);i++)E.run(i*5+(+process.argv[3]||0));console.log(Object.keys(seen).length,'opções vistas',JSON.stringify(seen),'falhas',fails);if(fails)process.exit(1);
