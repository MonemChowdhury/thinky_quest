(async()=>{const T=new Set();const add=t=>{if(t==null||t==='')return;sents(String(t)).forEach(x=>T.add(normT(x)))};
 const ids=new Set();Object.values(FAM).forEach(f=>(f.skills||[]).forEach(x=>ids.add(x)));
 for(const id of ids){const sk0=SK[id];if(!sk0||!sk0.gen)continue;const N=(id==='vowels'||/season/.test(id))?200:1500;
  for(let L=0;L<sk0.lv.length;L++)for(let k=0;k<N;k++){let g;try{g=sk0.gen(L)}catch(e){continue}
   add(g.q);add(g.say);if(g.word2)add(cap(g.word2)+'.');add(g.yay);try{add(g.hint)}catch(e){}add(g.demo);(g.ch||[]).forEach(c=>{if(c&&c.say!=null)add(String(c.say))})}}
 const oT=talk,oS=say;talk=(t,cb)=>{add(t);setTimeout(()=>cb&&cb(),0)};say=(t)=>add(t);
 for(const key of Object.keys(LESSON)){if(key==='vowels')continue;for(const L of (/shape/.test(key)?[0,1]:[0])){if(SK[key])sk(key).lv=Math.min(L,SK[key].lv.length-1);let steps;try{steps=LESSON[key]()}catch(e){continue}
   await new Promise(res=>{let i=0;const nx=()=>{if(i>=steps.length)return res();try{steps[i++](()=>setTimeout(nx,0))}catch(e){setTimeout(nx,0)}};nx();setTimeout(res,/shape/.test(key)?45000:3000)});if(!SK[key])break}}
 talk=oT;say=oS;return [...T]})()
