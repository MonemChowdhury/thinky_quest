(async()=>{const T=new Set();const add=t=>{if(t==null||t==='')return;sents(String(t)).forEach(x=>T.add(normT(x)))};
 const oT=talk,oS=say;talk=(t,cb)=>{add(t);setTimeout(()=>cb&&cb(),0)};say=(t)=>add(t);
 for(const key of ['shapes','shapesQuick']){for(const L of [0,1,2]){sk('shapes').lv=L;LES=true;let steps;try{steps=LESSON[key]()}catch(e){continue}
   await new Promise(res=>{let i=0;const nx=()=>{if(i>=steps.length)return res();LES=true;try{steps[i++](()=>setTimeout(nx,0))}catch(e){setTimeout(nx,0)}};nx();setTimeout(res,20000)})}}
 LES=false;talk=oT;say=oS;return [...T]})()
