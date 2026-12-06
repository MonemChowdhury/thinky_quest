(async()=>{const T=new Set();const add=t=>{if(t==null||t==='')return;sents(String(t)).forEach(x=>T.add(normT(x)))};
 const arr=a=>(a||[]).forEach(add);
 arr(PRAISE);arr(PRAISE_H);arr(TRY);arr(SLOW);arr(DEMO);
 const FN=FRIENDS.map(f=>f.n.split(' ')[0]);
 Object.values(QUESTS).forEach(q=>{arr(q.step);FN.forEach(n=>{[q.need,q.alt].forEach(l=>l&&add(`${n} ${l}.`));if(q.end)add(`Thank you! ${n} ${q.end}`)})});
 Object.values(FAM).forEach(f=>add(f.name+'!'));add('Each right answer helps.');add('Next friend!');add('Level up!');
 for(let n=1;n<=12;n++)add(`Now you are on level ${n}.`);
 ['Watch Pebble first!','Let me show you how.','Here’s how it works.','Let’s play with shapes!','Your turn!','Put the bead on the empty spot.','That was a lot of good thinking. Time for a rest!','zero'].forEach(add);
 try{add(document.querySelector('#awayTxt').textContent)}catch(e){}
 for(let n=0;n<=20;n++)add(String(n));
 'aeiou'.split('').forEach(v=>add(`{${v}}, like ${VA[v][0]}.`));
 AAN.forEach(([w])=>add(cap(w)+'.'));Object.values(STARTW).flat().forEach(([w])=>add(cap(w)+'.'));
 // feed the friends
 try{Object.values(CRIT).forEach(c=>{const nm2=n=>n==1?c.fn[0]:c.fn[1];add(`Hi, I’m ${c.n}!`);add(`I’m ${c.n}.`);add(`${c.n} already has those.`);
  for(let t=1;t<=10;t++){add(`I’m so hungry! Can I have ${t} ${nm2(t)}, please?`);add(`Hello! I would love ${t} ${nm2(t)} for lunch.`);add(`My tummy is rumbling! ${t} ${nm2(t)}, please!`);
   for(let st=0;st<t;st++){add(`I have ${st} ${nm2(st)}. I want ${t} altogether! Can you add more?`)}}});
  for(let t=1;t<=10;t++){add(`Yum yum! ${t} — just right!`);add(`Mmm, exactly ${t}! Thank you!`);add(`Perfect, ${t}! My tummy is happy.`);add(`Now there are ${t}. Press eat!`);add(`I still have only ${t}. Add some more!`);
   for(let n=0;n<=12;n++){if(n<t){add(`Yum! But I wanted ${t}, and I only had ${n}. I’m still hungry! Can I have ${t-n===1?'one':'some'} more?`);add(`I wanted ${t}. I have had ${n}. How many more?`);add(`Yum! I had ${n}, you gave me ${t-n} more. ${n} plus ${t-n} makes ${t}!`)}
    if(n>t)add(`Whoa! That’s ${n}! I only want ${t}. ${n-t===1?'One goes':'These go'} back.`)}}
  ['Drag the food onto the plate. Then press Eat!','The plate is full!','My plate is empty! Put some food on it.','Thank you! Everyone is full and happy. You are a great helper!'].forEach(add)}catch(e){T.add('ERR feed '+e)}
 // skills used by the sections
 const ids=new Set();Object.values(FAM).forEach(f=>(f.skills||[]).forEach(x=>ids.add(x)));
 const oT=talk,oS=say;talk=(t,cb)=>{add(t);setTimeout(()=>cb&&cb(),0)};say=(t)=>add(t);
 for(const reg of ['bd','west']){S.set.region=reg;setRegion();
  for(const id of ids){const sk0=SK[id];if(!sk0||!sk0.gen)continue;for(let L=0;L<sk0.lv.length;L++)for(let k=0;k<160;k++){let g;try{g=sk0.gen(L)}catch(e){continue}
   add(g.q);add(g.say);if(g.word2)add(cap(g.word2)+'.');add(g.yay);try{add(g.hint)}catch(e){}add(g.demo);(g.ch||[]).forEach(c=>{if(c&&c.say!=null)add(String(c.say));if(c&&id==='vowels')add(cap(String(c.v))+'.')})}}
  // lessons
  for(const key of Object.keys(LESSON)){if(reg==='west'&&!/season/.test(key))continue;const levels=key==='vowels'?[0,1,2,3,4,6,8,10]:key==='shapesQuick'||key==='shapes'?[0,1]:[0];
   for(const L of levels){if(SK[key])sk(key).lv=Math.min(L,SK[key].lv.length-1);let steps;try{steps=LESSON[key]()}catch(e){continue}
    await new Promise(res=>{let i=0;const nx=()=>{if(i>=steps.length)return res();try{steps[i++](()=>setTimeout(nx,0))}catch(e){setTimeout(nx,0)}};nx();setTimeout(res,2500)})}}}
 talk=oT;say=oS;
 return [...T]})()
