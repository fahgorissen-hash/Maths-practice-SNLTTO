
(function(){
'use strict';
const E=window.Ch3,$=s=>document.querySelector(s);
const LV=['Mild','Medium','Spicy','Extra spicy'],GOAL=10;let mix=false;
const hasLessons=Array.isArray(E.LESSONS)&&E.LESSONS.length>0;
const KEY=E.KEY||'nx-page';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const plain=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/g,' [figure] ').replace(/<span class="nu">/g,'(').replace(/<\/span><span class="de">/g,')/(').replace(/<sup[^>]*>/g,'^').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
/* a question or a choice as one line of text for "My recent answers": (8)/(10) for a fraction, √(50) for a root, ² for a power; logShow() draws it again.
   Older saved lines miss the last bracket of a fraction, (8)/(10, and are drawn the same way. */
const logTx=h=>subTx(String(h).replace(/<svg[\s\S]*?<\/svg>/g,' [figure] ').replace(/<table[\s\S]*?<\/table>/g,' [table] ').replace(/<span class="sm">Type [\s\S]*?<\/span>(?=\s*(?:<\/p>|$))/g,'').replace(/<sup>([-−]?\d+)<\/sup>/g,(m,a)=>[...a].map(c=>c==='-'||c==='−'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('')).replace(/<br\s*\/?>|<\/(?:p|div|li)>/g,' ')).replace(/\s+/g,' ').trim();
const logCut=(t,n)=>t.length<=n?t:t.slice(0,n).replace(/\s+\S*$/,'')+' …';
const logShow=t=>{const P=[],f=(m,a,b)=>'\uE000'+(P.push('<span class="fr"><span class="nu">'+a+'</span><span class="de">'+b+'</span></span>')-1)+'\uE001';let s=esc(t),o;
  do{o=s;s=s.replace(/√\((\w+|\uE000\d+\uE001)\)/g,'√$1').replace(/\(([^()]+)\)\/\(([^()]+)\)/g,f)}while(s!==o);
  s=s.replace(/\((\w+)\)\/\((\w+)/g,f);for(let i=0;i<9&&/\uE000/.test(s);i++)s=s.replace(/\uE000(\d+)\uE001/g,(m,k)=>P[k]);return s};
const items=()=>hasLessons&&st.mode==='lesson'?E.LESSONS:E.SECTIONS;
const todayISO=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const latestLesson=()=>{const t=todayISO();let L=E.LESSONS[0];E.LESSONS.forEach(x=>{if(x.date&&x.date<=t&&!x.rev&&x.id!=='L10')L=x});return L.id};
function defaultFor(mode){return mode==='lesson'&&hasLessons?latestLesson():E.SECTIONS[0].id}
function setMode(m){if(st.mode===m)return;st.secs[st.mode]=st.sec;st.mode=m;st.sec=st.secs[m]||defaultFor(m);test=null;mix=false;free=null;focus=null;save();next(true)}
let st={mode:E.defaultMode||'lesson',secs:{},done:{},stat:{},best:{},tests:[],sec:'',prog:{},lvl:{},res:{},log:[],badges:{},bestRow:0,goalsAll:false};
try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r&&r.prog)st=Object.assign(st,r)}catch(e){}
if(!hasLessons)st.mode='para';
if(!st.modeSet&&st.prog&&Object.keys(st.prog).length&&hasLessons)st.mode='para';
['secs','done','stat','best','res','badges','gen'].forEach(k=>{st[k]=st[k]||{}});st.tests=st.tests||[];st.log=st.log||[];st.prog=st.prog||{};st.lvl=st.lvl||{};st.miss=Array.isArray(st.miss)?st.miss:[];
if(!st.sec||!items().some(x=>x.id===st.sec))st.sec=defaultFor(st.mode);
let startM=false;{const want=location.hash.slice(1);if(want==='mistakes'){startM=true;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}if(E.SECTIONS.some(x=>x.id===want)){if(st.mode!=='para'){st.secs[st.mode]=st.sec;st.mode='para'}st.sec=want;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}}   /* a link such as #3.5 opens that paragraph */
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({mode:st.mode,modeSet:1,secs:st.secs,sec:st.sec,prog:st.prog,lvl:st.lvl,done:st.done,stat:st.stat,best:st.best,tests:st.tests,res:st.res,gen:st.gen,log:st.log,badges:st.badges,bestRow:st.bestRow,goalsAll:st.goalsAll,auto:st.auto,miss:st.miss}))}catch(e){}missIndex()};
let protoAngle=null;let cur=null,tries=0,done=false,streak=0,wrongRun=0,recent=[],clicked=[],choiceSel=null,hintUsed=false,attempts=[],stepLines=[],row=0;
let test=null;      // {qs,i,score,log}
let free=null;      // free practice level (0..3) or null = adaptive
let focus=null;     // {ids:[goal ids], i} or, for My mistakes, {ids:[], i, miss:{question type: when it was last asked}}

/* ---------- learning goals ---------- */
const GL=[],gOfGen={};
(function buildGoals(){
  const lists=[];[E.G||{},E.XG||{}].forEach((T,xi)=>Object.keys(T).forEach(sec=>T[sec].forEach(f=>lists.push([sec,f.name,xi===1]))));
  const present=new Set(lists.map(x=>x[1]));
  (E.GOALS||[]).forEach((g,i)=>{const gens=g[2].filter(n=>present.has(n));if(!gens.length)return;const o={id:'g'+GL.length,sec:g[0],title:g[1],gens,warn:g[3]||''};GL.push(o);gens.forEach(n=>{if(!(n in gOfGen))gOfGen[n]=o})});
  const secTitle={};E.SECTIONS.forEach(s=>secTitle[s.id]=s.title.replace(/^[\d.]+\s*/,''));
  const ch={};
  lists.forEach(([sec,name])=>{if(name in gOfGen)return;let o=ch[sec];if(!o){o=ch[sec]={id:'g'+GL.length,sec,title:'I can solve harder and mixed questions about '+(secTitle[sec]||sec).toLowerCase(),gens:[],warn:'',challenge:true};GL.push(o)}o.gens.push(name);gOfGen[name]=o});
})();
const goalById=id=>GL.find(g=>g.id===id);
const genName=q=>{if(!q)return null;if(typeof q.gen!=='number')return q.gen;const g=q.gen>=100?(E.XG[q.sec]||[])[q.gen-100]:(E.G[q.sec]||[])[q.gen];return g?g.name:null};
const goalOfQ=q=>q&&gOfGen[genName(q)]||null;
function itemGens(it){const s=new Set();if(it.gens){it.gens.concat(it.xg||[]).forEach(e=>s.add(e[1]))}else{(E.G[it.id]||[]).concat(E.XG[it.id]||[]).forEach(f=>s.add(f.name))}return s}
function goalsForItem(id){const it=items().find(x=>x.id===id)||E.SECTIONS.find(x=>x.id===id);if(!it)return GL;const gs=itemGens(it);return GL.filter(g=>g.gens.some(n=>gs.has(n)))}
/* mastery: last six results, weights like the chapter 1 page */
const STAT={mastered:['Mastered','#16803c','#e6f6ec'],almost:['Almost mastered','#2f7d32','#eef7e4'],way:['On the way','#8a5a00','#fff4d6'],attention:['Needs attention','#b25a00','#ffe9d1'],extra:['Extra practice','#b3261e','#fdecea'],none:['Not enough practice yet','#5b6b7a','#eef2f6']};
function goalScore(g){const r=st.res[g.id]||[];const w=r.slice(-6);const n=w.length;return{n:r.length,pct:n?Math.round(100*w.reduce((a,b)=>a+b,0)/n):null,key:r.length<3?'none':(function(p){return p>=80?'mastered':p>=70?'almost':p>=55?'way':p>=40?'attention':'extra'})(Math.round(100*w.reduce((a,b)=>a+b,0)/n))}}
function record(q,w){if(window.KWresult)setTimeout(KWresult,0,w);missed(q,w);const gn=genName(q),gv=Math.max(0,Math.min(3,+q.lvl||0));if(gn){const a=st.gen[gn]=st.gen[gn]||[[0,0,0,0],[0,0,0,0]];a[0][gv]=w===1?Math.min(9,a[0][gv]+1):0;a[1][gv]=Math.max(a[1][gv],a[0][gv])}   /* per question type and level: right in a row now, best row; read by the knowledge web */
  const g=goalOfQ(q);if(!g)return;const r=st.res[g.id]=st.res[g.id]||[];r.push(w);if(r.length>30)r.splice(0,r.length-30)}

/* ---------- my mistakes ----------
   A question that is wrong twice, or whose solution is shown, or that is wrong in a test, is saved as its question type and level, and comes back
   with new numbers. Right on the first try without a hint: it comes back once more, tomorrow or later. Right again: it goes off the list.
   This also counts in normal practice and in a test, at the same level or a harder one.
   st.miss = [{g: question type, l: level, n: times right, d: from this day, w: day it went wrong}].
   localStorage "mp-mistakes" = {storage key: {u: page, t: title, d: [days]}}, so that the home page can show what is waiting. */
const dayPlus=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const missPage=E.missPage||(p=>p?{u:p[1]+'/#mistakes',t:document.querySelector('header h1').textContent}:null)(location.pathname.match(/([^\/]+-chapter-\d+)\/(?:index\.html)?$/));
function missIndex(){
  if(!missPage)return;
  try{const I=JSON.parse(localStorage.getItem('mp-mistakes')||'{}')||{},old=JSON.stringify(I);
    if(st.miss.length)I[KEY]={u:missPage.u,t:missPage.t,d:st.miss.map(m=>m.d)};else delete I[KEY];
    const now=JSON.stringify(I);if(now!==old)localStorage.setItem('mp-mistakes',now)}catch(e){}
}
const missReady=()=>{const t=todayISO();return st.miss.filter(m=>m.d<=t)};
const missDay=()=>{const d=st.miss.map(m=>m.d).sort()[0];return d===dayPlus(1)?'tomorrow':'on '+d.split('-').reverse().map(Number).slice(0,2).join('/')};
const missText=()=>{const n=missReady().length,k=st.miss.length;return n?n+(n===1?' question':' questions')+' to try again':k?k+(k===1?' question comes':' questions come')+' back '+missDay():''};
let missNote='';
function missed(q,w){
  missNote='';const g=genName(q),l=Math.max(0,Math.min(3,+q.lvl||0));if(!g||!findGen(g))return;const i=st.miss.findIndex(m=>m.g===g),m=st.miss[i],t=todayISO();
  if(!w){if(i>=0)st.miss.splice(i,1);st.miss.push({g,l,n:0,d:t,w:t});missNote='<p class="mut">Saved in <b>My mistakes</b>. It comes back with new numbers.</p>'}
  else if(m&&w===1&&l>=m.l&&m.d<=t){
    if(m.n){st.miss.splice(i,1);missNote=' <b>✓ Mistake repaired! It is off your list.</b>'}
    else{m.n=1;m.d=dayPlus(1);missNote=' <b>Good repair! It comes back once more, tomorrow or later.</b>'}}
}
function nextMiss(){
  const seen=focus.miss,m=missReady().sort((a,b)=>(seen[a.g]||0)-(seen[b.g]||0))[0];if(!m)return null;
  seen[m.g]=++focus.i;let q=null;
  for(let t=0;t<60;t++){let c;try{c=E.makeGen(m.g,t<40?m.l:Math.min(3,m.l+1))}catch(e){continue}   /* a few easy types have only one or two questions: then one level harder */
    if(!c)break;q=c;if(recent.some(r=>r.f===q.fp)||q.type==='choice'&&q.opts&&q.opts.length<=2&&m.l>0&&t<30)continue;break}
  if(!q){st.miss=st.miss.filter(x=>x!==m);save();return nextMiss()}
  return q;
}
function startMiss(){test=null;free=null;mix=false;focus={ids:[],i:0,miss:{}};streak=0;wrongRun=0;next(false)}   /* next(false) remembers the last questions, so the same one does not come straight back */
function missDone(){
  focus=null;view='miss';cur=null;done=true;renderNav();const k=st.miss.length;
  $('#main').innerHTML='<div class="pg"><h2>My mistakes</h2><p><b>'+(k?'Nothing to try again right now. Well done!':'No mistakes on your list. Well done!')+'</b></p>'+(k?'<p>'+missText()+'. Get '+(k===1?'it':'them')+' right again, and '+(k===1?'it goes':'they go')+' off your list.</p>':'')+'<div class="btns"><button class="btn" id="back">Back to practice</button></div></div>';
  $('#back').onclick=()=>next(true);$('#back').focus();
}

/* ---------- badges ---------- */
const BADGES=[['first','First try!','Answer a question correctly on your first try.'],['row5','5 in a row','Answer 5 questions in a row correctly on the first try.'],['row10','10 in a row','Answer 10 questions in a row correctly on the first try.'],['up','Level up','Reach the next level.'],['spicy','Spicy!','Reach the Spicy level in any section.'],['mm','Master Mix','Unlock a Master Mix.'],['goal','Objective mastered','Get the status Mastered on a learning objective.'],['test','Test ready','Score at least 20 out of 24 in a test preparation.']];
function award(id){if(st.badges[id])return '';st.badges[id]=todayISO();const b=BADGES.find(x=>x[0]===id);return ' <b>🏅 New badge: '+b[1].replace(/!$/,'')+'!</b>'}

/* ---------- phones: see PHONES in README.txt ---------- */
const PHONE=matchMedia('(max-width:760px)');let fullH=innerHeight,fullW=innerWidth;
function kbOpen(){return document.body.classList.contains('kb')}
/* the keyboard is open when the page (Android) or the visible part of it (iPhone) is much lower than before; --kb is the part that it covers */
function kbCheck(){
  if(innerWidth!==fullW){fullW=innerWidth;fullH=innerHeight}fullH=Math.max(fullH,innerHeight);
  const v=window.visualViewport,cover=v&&Math.abs(v.scale-1)<.05?Math.max(0,innerHeight-v.height-v.offsetTop):0,a=document.activeElement;
  const on=PHONE.matches&&!!a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&!/^(checkbox|file|radio)$/.test(a.type)&&(fullH-innerHeight>130||cover>130);
  document.documentElement.style.setProperty('--kb',on&&cover>130?cover+'px':'0px');
  if(on!==kbOpen()){document.body.classList.toggle('kb',on);if(on)phoneFit()}else if(on)seeBox()}
const phoneBottom=()=>{const b=document.querySelector('#main>.btns');return b?b.getBoundingClientRect().top:innerHeight};
/* scrolls as little as needed: the whole question when it fits, and always the box that the student types in */
function phoneFit(){
  const q=document.querySelector('#main>.q'),t=kbOpen()?q:document.querySelector('#main .top'),all=[...document.querySelectorAll('#main>.q,#main>.ans,#main>.kp,#main>.choices,#main .choices,#main .kp')].filter(x=>x.offsetHeight);if(!t||!q||!all.length)return;
  const last=()=>Math.max(...all.map(x=>x.getBoundingClientRect().bottom)),y=t.getBoundingClientRect().top;
  if(y<0||last()>phoneBottom())window.scrollBy({top:y-8,behavior:'instant'});
  if(kbOpen()&&last()>phoneBottom())window.scrollBy({top:last()-phoneBottom()+6,behavior:'instant'});seeBox()}
/* a table with more boxes than fit: the box with the cursor stays in view */
function seeBox(){
  const a=document.activeElement,x=kbOpen()&&a&&a.closest('#main')&&(a.closest('.fe')||a),r=x&&x.getBoundingClientRect();if(!r)return;
  const d=r.top<8?r.top-60:Math.max(0,r.bottom-phoneBottom()+8);if(d)window.scrollBy({top:d,behavior:'instant'})}
/* feedback stands above the Check bar: scroll until all of it, or else its first line, is in view */
function showFb(){
  const b=$('#fb');if(!PHONE.matches||!b||!b.offsetHeight)return;
  const r=b.getBoundingClientRect(),d=Math.min(r.bottom-phoneBottom()+8,r.top-8);if(d>0||r.top<0)window.scrollBy({top:r.top<0?r.top-8:d,behavior:'instant'})}
addEventListener('resize',kbCheck);document.addEventListener('focusin',()=>setTimeout(kbCheck,60));document.addEventListener('focusout',()=>setTimeout(kbCheck,60));
if(window.visualViewport){visualViewport.addEventListener('resize',kbCheck);visualViewport.addEventListener('scroll',kbCheck)}
{const c=document.querySelector('.topnav .cur');if(c)c.parentNode.scrollLeft=c.offsetLeft-110}   /* the chapter menu is one line: start at this chapter */
/* Check keeps the cursor in the box, so that the keyboard does not close and open again */
$('#main').addEventListener('mousedown',e=>{if(kbOpen()&&e.target.closest('.btns button'))e.preventDefault()});
/* ---------- navigation ---------- */
function renderNav(){
  const n=$('#nav');n.innerHTML='';n.classList.remove('open');
  if(hasLessons){const tg=document.createElement('div');tg.className='seg';tg.innerHTML='<button type="button" class="'+(st.mode==='lesson'?'on':'')+'" data-m="lesson">By lesson</button><button type="button" class="'+(st.mode==='para'?'on':'')+'" data-m="para">By paragraph</button>';
    tg.querySelectorAll('button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));n.appendChild(tg)}
  const t0=todayISO(),lat=hasLessons&&st.mode==='lesson'?latestLesson():'';
  const inMain=!test&&!view&&!(focus&&focus.miss);
  items().forEach(s=>{
    const b=document.createElement('button');b.className='sec';b.setAttribute('aria-current',String(inMain&&!mix&&st.sec===s.id));
    const p=Math.min(GOAL,st.prog[s.id]||0);
    b.innerHTML='<div class="t">'+s.title+'</div><div class="s">'+s.sub+(st.mode==='lesson'&&s.date?(s.date>t0?' · coming up':s.id===lat?' · latest lesson':''):'')+'</div><div class="bar" aria-hidden="true"><i style="width:'+p*100/GOAL+'%"></i></div>';
    b.onclick=()=>{if(inMain&&st.sec===s.id&&!mix&&free===null&&!focus)return;test=null;view=null;mix=false;free=null;focus=null;st.sec=s.id;save();next(true)};n.appendChild(b);
    if(st.done[s.id]){const m=document.createElement('button');m.className='sec mm';m.setAttribute('aria-current',String(inMain&&mix&&st.sec===s.id));m.textContent='★ Master Mix';m.onclick=()=>{test=null;view=null;mix=true;free=null;focus=null;st.sec=s.id;save();next(true)};n.appendChild(m)}
  });
  const t=document.createElement('button');t.className='sec';t.setAttribute('aria-current',String(!!test));
  t.innerHTML='<div class="t">Test preparation</div><div class="s">24 mixed questions, no hints</div>';
  t.dataset.hide=1;t.onclick=startTest;n.appendChild(t);
  if(st.miss.length){const m=document.createElement('button');m.className='sec';m.id='msb';m.setAttribute('aria-current',String(!test&&(view==='miss'||!view&&!!(focus&&focus.miss))));m.innerHTML='<div class="t">My mistakes</div><div class="s">'+missText()+'</div>';m.onclick=startMiss;n.appendChild(m)}
  if(!window.KWS&&!n.hidden){   /* a phone shows one button; it opens the list */
    const c=n.querySelector('.sec[aria-current=true]'),b=document.createElement('button');b.type='button';b.className='mtop';b.setAttribute('aria-expanded','false');
    b.innerHTML='<span>'+(c?(c.querySelector('.t')||c).innerHTML:'Topics')+'</span><span>All topics ▾</span>';b.onclick=()=>b.setAttribute('aria-expanded',String(n.classList.toggle('open')));n.classList.add('fold');n.prepend(b)}
}
let view=null;
function lvl(){return st.lvl[st.sec]||0}
function curLevel(){return mix?'mix':free!==null?free:lvl()}
function fingerprint(q){return String(q.html||'').replace(/<svg[\s\S]*?<\/svg>/g,'')+'|'+JSON.stringify(q.ans)}
function findGen(name){for(const T of [E.G||{},E.XG||{}])for(const sec of Object.keys(T)){const f=T[sec].find(x=>x.name===name);if(f)return [f,sec,T===E.XG]}return null}
function makeFromGoal(g,level){
  for(let t=0;t<40;t++){
    const name=g.gens[Math.floor(Math.random()*g.gens.length)],hit=findGen(name);if(!hit)continue;
    const [f,sec,isX]=hit;let q;try{q=f(Math.min(level,2))}catch(e){continue}
    q.gen=name;q.sec=sec;q.lvl=level;q.mix=false;q.fp=fingerprint(q);
    if(q.type==='choice'&&q.opts&&q.opts.length<=2&&level>0&&t<30)continue;
    if(recent.some(r=>r.f===q.fp))continue;return q;
  }
  return E.make(st.sec,level,recent);
}
let autoT=null;
let place='';   /* section, level and kind of practice: the streak only starts again when one of them changes, not after a look at My progress */
function next(reset){
  clearTimeout(autoT);view=null;
  const at=[st.mode,st.sec,free,mix,!!focus].join();if(reset&&at!==place){streak=0;wrongRun=0;recent=[]}place=at;
  if(focus&&focus.miss){cur=nextMiss();if(!cur)return missDone()}
  else if(focus){const g=goalById(focus.ids[focus.i%focus.ids.length]);focus.i++;const sec=g.sec;cur=makeFromGoal(g,st.lvl[sec]||0)}
  else cur=E.make(st.sec,curLevel(),recent);
  if(window.__force&&!(focus&&focus.miss))for(let i=0;i<500&&String(cur.gen).replace(/^X/,'')!==window.__force;i++)cur=E.make(st.sec,curLevel(),recent);
  recent.push({g:cur.gen,f:cur.fp});recent=recent.slice(-12);tries=0;done=false;clicked=[];choiceSel=null;protoAngle=null;hintUsed=false;attempts=[];stepLines=[];renderQ();renderNav();
}

/* ---------- steps: which questions need working ---------- */
const NOSTEP=new Set('missingExp multDiv rootEq volPrism volPyramid volCone volHemisphere cylinderNet surfCuboid primeFact nthRootCalc findNumber centroidRatio zToMidpoint decimalToFraction subInt missingNumber divInt missingFactor toMixed toImproper likeAdd equivFrac fractionOf fracDivInt riverShare missingFraction tenPower convertProb nthRootPow areaVolume maxIntersect maxIntersect5 axisDist substitute readLineY valueAt squareArea findK context graphK symmetryLine findKInv inverseContext axisFromPoints yIntercept exactTrig lcmTwo hcfTwo'.split(' '));
const ADDMULTI=new Set('divideTerms nthRootFraction rootOfFraction calcRoots nthMix minusBracket binomMul threeFactors powerSpecial simplifyBinom numFracAdd numFracMulDiv numberAndFraction intDivFraction longProduct quotientPower chainBrackets differenceOfSquares2 sumDiff threeFracs binomialDen rootsFractionSum nthRootPow substitute addUnlike quotientRoots difference gauss howManyTerms productRule evenSum sumBetween sumRationalise aspectRatio twoFactors areaFactor mulSci timesBigger commonFactorCount coneInCylinder frustum identity tanFromSinCos missingAngle thirdAngle bisectAngle bisectedFull reflex isosceles angleFromTwo isoscelesAngle slopeToAngle rectDiagAngle cubeAngle cuboidDiag pyramidAngle angleOfElevation'.split(' '));
const EXPRSTEP=new Set('divideTerms nthRootFraction rootOfFraction calcRoots minusBracket binomMul threeFactors powerSpecial simplifyBinom numFracAdd numFracMulDiv numberAndFraction intDivFraction longProduct quotientPower chainBrackets differenceOfSquares2 sumDiff threeFracs binomialDen rootsFractionSum sumRationalise quotientRoots mulSci timesBigger commonFactorCount simplifyRoot likeRadicals simplifySum mixedRoot rationaliseSimplify threeRoots bigRoot addSci distance surfCylinder surfCone divideRoots pythRoot addSimplify simplifyByPrimes rootOfFractionSimp exactRatios mixedLike addUnlike landUse mixedUnlike pyramid mulFrac fracOrder fracDivOrder threeMixed remainingTrip fracChain'.split(' '));
const DISC=new Set('identity tanFromSinCos howManyOn'.split(' '));
const NODISC=new Set('primeOrNot readPoint gradientIntercept abc vertex table frontView sideView cubeNet pickSkew'.split(' '));
const DIVSTEP=new Set('bisectAngle'.split(' '));   /* a typed a/b is a division step here, not a fraction answer */
const eqN=q=>(String(q.steps||'').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'').match(/=/g)||[]).length;
const canType=q=>q.type==='num'||(q.type==='expr'&&!!E.check);
/* which questions must show working, by name (screening of every question type against a full solution, 24 December 2026).
   MUSTN: number answers, MUSTX: fraction, root or formula answers, MUSTIF: only when the solution has an in-between form, ONPAPER: several answers or ordering data, so the page asks for the working on paper */
const MUSTN=new Set('identity tanFromSinCos hcfTwo lcmTwo threeNumbers fractionOf riverShare tempBelow tempDiff yearsBC compositeArea semicircle substitute valueAt missingCoord yIntercept context inverseContext findK findKInv symmetryLine axisFromPoints timeConvert speedConvert avgSpeed perimeterRect areaRect areHectare circumference percentAngle totalFreq barRead relFreq expectedCount volPrism volPyramid volCylinder volSphere surfCuboid surfSphere boxFit maxSideAcute squaresArea eulerEdges prismFromEdges prismDiagonals scaleFactor missingSide polySide nested hourglass twoWays mapArea shadow similarPyth towerShadow cubeArea areaEq boxVolume ineqContext gridSize choiceCount codeCount arrangeCount committee oddFirstDifferent numbersFromDigits atMostHeads vennCalc vennRead heartbeat tankDrain altitudeArea twoAltitudes growthFactor exactPower withFactor trialRound doublingTime whenBelow deerYears savingsGoal solveFx familyP onGraph oddPower shiftedPower slopePct slopeRun tanRatioSide sinHyp vertexFormFind factoredFind crossMultiply rationalZero soundSpeed soilMoisture solveRoot oneSolution fracExponent centroidSplit parallelThrough baseChange'.split(' '));
const MUSTX=new Set('exactRatios tri3060 mixedLike mixedUnlike missingFrac missingFraction powerMix lineTwoPoints parallelThrough formulaFromText lineThrough rectExpr bracketsSimplify doubleBracket areaExpr special lShape expandSimplify squaresDiff squareHole twoBrackets mixedRules numberSquare boxVolume expandRoot negFactor rootsCombined multiplyShift newFunction volCylinder volCone volSphere surfSphere cylinderNet volHemisphere volComposite frustum exactSide tiltedSide tri4545 drawTwo gamesWon missingProb targetProb areaProb'.split(' '));
const MUSTIF=new Set('mulFrac divFrac fracDivInt diceProb bagProb cardProb gridProb spinnersPrime diceSum diceAtMost fracTimesInt likeAdd'.split(' '));
const ONPAPER=new Set('productSum special squareEq bracketSq roundedSq commonFactorEq negSquare rearrange abcExact abcRounded abcRearrange parabolaLine csForm csSolve csWithA evenPower powerRounded shiftedPower vertexFormZeros slopeForm substitution elimination completeSquare tickets cafePrices investigation boxFromTable fiveNumbers tableMedian measureList'.split(' '));
const RATIO=new Set('identity tanFromSinCos exactRatios'.split(' '));   /* sin, cos or tan is in the solution, but the working is an ordinary calculation */
const isRatio=q=>RATIO.has(String(genName(q)||'').replace(/^X/,''));
const mustStep=q=>{if(q.own)return false;if(/^X?(?:lineThrough|parallelThrough)$/.test(genName(q)||'')&&readB(q)!==null)return false;if(/^X?formulaFromText$/.test(genName(q))&&!/Go back to/.test(q.steps))return false;   /* the start value and the amount are both in the text: nothing to calculate */
  if(/^(?:hcf|lcm)Two$/.test(genName(q))&&!/calculate/i.test(q.html))return false;const g=String(genName(q)||'').replace(/^X/,'');return q.type==='num'?MUSTN.has(g):q.type==='expr'?MUSTX.has(g)||(MUSTIF.has(g)&&eqN(q)>=2):false};
/* the example in "Show your working first" fits the kind of question */
const EQT=new Set('solveRoot soundSpeed soilMoisture familyP vertexP touchP oneSolution factoredFind vertexFormFind findA crossMultiply rationalZero crossCondition withFactor exactPower solveFx tankDrain areaEq missingCoord bFromGradientPoint oddPower shiftedPower anglesWithX threeOnLine bisectedFull'.split(' '));
function stepEx(q){
  const t=plain(String(q.steps||'')).replace(/\^2/g,'²'),g=String(genName(q)||'').replace(/^X/,'');
  if(/^(?:hcfTwo|lcmTwo|threeNumbers|hcfLcmPrimes)$/.test(g))return 'Write each number as a product of primes first (for example <i>20 = 2 · 2 · 5</i>), then type the final answer.';
  if(TRY.has(g))return 'Type the calculations that you try (for example <i>5 · 1.2^3 = 8.64</i>), then type the answer.';
  if(EQT.has(g))return 'Type your first step as an equation (for example <i>2x + 6 = 20</i>), then work towards the final answer.';
  if(/a² \+ b²|[A-Z]{2}² [+−] [A-Z]{2}²|\d² [+−] [\d.]+² =/.test(t)&&!/√/.test(t))return 'Type the first calculation you do (for example <i>6² + 8² = 100</i>), then work towards the final answer.';
  if(/a² \+ b²|[A-Z]{2}² [+−] [A-Z]{2}²|\d² [+−] [\d.]+² =/.test(t))return 'Type the steps with Pythagoras (for example <i>6² + 8² = 100</i> and then <i>√100 = 10</i>) and every other calculation you do, then type the final answer.';
  return 'Type the first calculation you do (for example <i>'+(ANGQ(q)?'180 − 35 − 75':'(4 + 5) × 9')+'</i>), then work towards the final answer.';
}
/* filling in a table: no calculations asked, a typed line is still read; "calculate" in the question means that a calculation must be shown */
const fillTable=q=>!!q&&/<table/.test(q.html)&&/\b(?:complete the (?:\w+ )?table|missing (?:values?|numbers?))\b/i.test(String(q.html).replace(/<[^>]+>/g,''))&&!/\bcalculate\b/i.test(String(q.html).replace(/<[^>]+>/g,' '));
/* the formula of a table (y = 2x + 3): right when it fits every column that is given */
function tabFormula(q,u){
  const s=subSd(u);if(s.length!==2)return false;const L=subLt(s.join(' '));if(L.length!==2)return false;
  const d=document.createElement('div');d.innerHTML=q.html;const R=[...d.querySelectorAll('table tr')].map(r=>[...r.children].map(c=>c.textContent.trim().replace(/[−–]/g,'-').replace(/(\d)\s(?=\d{3})/g,'$1')));
  if(R.length!==2||!L.every(v=>R.some(r=>r[0]===v)))return false;
  const C=R[0].slice(1).map((a,i)=>[a,R[1][i+1]]).filter(c=>c.every(x=>/^-?[\d.]+$/.test(x)));
  return C.length>1&&C.every(c=>{const o=k=>+c[R[0][0]===k?0:1],a=subEv(s[0],o),b=subEv(s[1],o);return Math.abs(a-b)<=Math.max(1e-6,.006*Math.abs(b))})}
/* a line with sin, cos or tan in a question about the ratios themselves, such as sin²α + (12/13)² = 1 */
function ratioLine(q,u){
  const T=subTx(q.html),v=n=>{const m=T.match(new RegExp(n+' α = \\(?(\\d+)\\)?/\\(?(\\d+)'));return m?m[1]/m[2]:NaN},L=T.match(/legs are (\d+) and (\d+)/);
  let s=v('sin'),c=v('cos'),t=L?L[1]/L[2]:v('tan');if(isNaN(s))s=isNaN(c)?t/Math.sqrt(1+t*t):Math.sqrt(1-c*c);c=Math.sqrt(1-s*s);t=s/c;
  const V={sin:s,cos:c,tan:t},r=supN(u).replace(/[−–]/g,'-').replace(/(sin|cos|tan)\s*(?:\^\s*\(?2\)?\s*(?:\(\s*[αa]\s*\)|[αa])?|\(\s*[αa]\s*\)\s*\^\s*2|\(\s*(?:sin|cos|tan)[^()]*\)\s*\^\s*2)/gi,(m,n)=>'('+V[n.toLowerCase()]**2+')').replace(/(sin|cos|tan)\s*\(?\s*[αa]\s*\)?/gi,(m,n)=>'('+V[n.toLowerCase()]+')');
  const w=r.split('=').map(x=>subEv(subNm(x),1));return w.length>1&&w.every(x=>isFinite(x)&&Math.abs(x-w[0])<.006)&&/\d/.test(u)&&!plain(q.html).replace(/\s/g,'').includes(String(u).replace(/\s/g,''))}
/* "For x = 4 you get y = 2.5. Calculate y for x = 6": the line y = 10/x is right when it fits both pairs */
function relForm(q,u){
  const s=subSd(u);if(s.length!==2)return false;const L=subLt(s.join(' '));if(L.length!==2||!/\d/.test(u))return false;
  const V={};L.forEach(l=>V[l]=[]);subTx(q.html).replace(/[−–]/g,'-').replace(/([A-Za-z]) = (-?\d+(?:\.\d+)?)(?![\d.]*[A-Za-z(√*·\/])/g,(m,l,n)=>{if(V[l])V[l].push(+n);return m});
  const a=L.find(l=>V[l].length===2),b=L.find(l=>V[l].length===1);if(!a||!b)return false;
  const f=(x,y)=>{const o=k=>k===a?x:y,l=subEv(s[0],o),r=subEv(s[1],o);return Math.abs(l-r)<=.006*Math.max(1,Math.abs(l))};
  return f(V[a][0],V[b][0])&&f(V[a][1],q.ans)&&!f(V[a][0],V[b][0]+3.7)}
const workMode=(q,u)=>q.type==='num'&&fillTable(q)&&isNaN(E.parseNum(u))?'enforce':stepMode(q);
function stepMode(q){
  if(fillTable(q))return '';
  if(q&&q.eqStep&&E.evalAt)return 'eq';
  if(q&&mustStep(q)&&solLines(q).length&&canType(q)&&!q.paper&&(E.parse||test)&&(isRatio(q)||!/\b(sin|cos|tan)\b|sin⁻|cos⁻|tan⁻/.test(String(q.steps||'').replace(/<[^>]+>/g,' '))))return 'enforce';
  if(q&&q.type==='multi'&&ONPAPER.has(String(genName(q)||'').replace(/^X/,'')))return 'note';
  if(!q||q.noStep)return '';
  if(q.paper)return 'note';   /* column work: ask for it on paper */
  if(q.type==='num'&&E.evalAt&&!DISC.has(String(genName(q)||'').replace(/^X/,''))&&/\b(sin|cos|tan)\b|sin⁻|cos⁻|tan⁻/.test(String(q.steps||'').replace(/<[^>]+>/g,' ')))return 'trig';
  const gn=String(genName(q)||'').replace(/^X/,'');
  const st_=String(q.steps||'');
  if(!(q.needStep||eqN(q)>=2||ADDMULTI.has(gn)))return '';
  if(canType(q)){
    if(q.needStep&&solLines(q).length)return E.parse?'enforce':'note';
    if(q.type==='expr'&&!EXPRSTEP.has(gn))return '';
    if(NOSTEP.has(gn))return '';
    if(DISC.has(gn)||/\b(sin|cos|tan)\b|sin⁻|cos⁻|tan⁻/.test(st_.replace(/<[^>]+>/g,' ')))return 'note';
    if(!solLines(q).length)return '';
    return E.parse?'enforce':'note';   /* pages on the older engine cannot parse typed working, so they only show the note */
  }
  return NODISC.has(gn)?'':'note';
}
const EQNOTE='<p class="stepnote"><b>Show the balance method.</b> Type each step as an equation (for example <i>4x = 12</i>) and press Check. Finish with the answer, for example <i>x = 3</i>.</p>';
const EQSUB='<p class="stepnote"><b>Show your steps.</b> First type the line with the numbers filled in. Then solve it with the balance method, one line at a time. Finish with the answer, for example <i>x = 3</i>.</p>';
const TRIGNOTE='<p class="stepnote"><b>Show your steps.</b> Type each step and press Check, for example <i>sin(60°) = x/8</i>, then <i>x = 8 · sin(60°)</i>. Finish with the rounded answer.</p>';
const solidNote=q=>'<p class="stepnote"><b>Show both steps.</b> First use Pythagoras for '+q.pyth.t+', for example <i>√(6² + 8²) = 10</i>. Then use sin, cos or tan, for example <i>'+(/°$/.test(E.answerText(q))?'tan(x) = 7/10':'tan(40°) = x/10')+'</i>. Press Check after each step, and finish with the rounded answer.</p>';
const STEPNOTE='<p class="stepnote"><b>Steps count.</b> Write your working on paper too.</p>';
const noteOn=q=>q.type!=='choice'&&(!!q.paper||eqN(q)>=2);   /* choosing and one easy step: no note */
function qHTML(q){
  delete q.kept;
  twoOf(q);
  let h='<div class="q">'+q.html+'</div>'+(q.book?'<p class="bookref">Like book '+q.book+'</p>':'')+(twoOf(q)?subNote(q)+TWONOTE:subNote(q)&&stepMode(q)!=='eq'?subNote(q):stepMode(q)==='note'?(noteOn(q)?STEPNOTE:''):stepMode(q)==='eq'?(subNote(q)?EQSUB:EQNOTE):stepMode(q)==='trig'?(q.pyth?solidNote(q):TRIGNOTE):stepMode(q)==='enforce'&&!/show (?:a|your|the|every) /i.test(plain(q.html))?'<p class="stepnote"><b>'+(q.type==='num'?'Show your calculation.':'Show your steps.')+'</b></p>':'')+'<div id="stp" class="stp"></div><div class="ans" id="ans">'+subHTML(q);
  if(q.type==='num')h+='<label class="sr" for="in0">Your answer</label><input type="text" id="in0" inputmode="text" autocomplete="off" placeholder="'+(q.eqStep?'a step, or '+q.eqStep+' = …':'your answer')+'">'+kpad(q);
  else if(q.type==='expr')h+='<label class="sr" for="in0">Your answer</label><input type="text" id="in0" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+(q.eqStep?'a step, or '+q.eqStep+' = …':'type your answer')+'">'+kpad(q);
  else if(q.type==='point')h+='<label class="sr" for="in0">Your answer</label><input type="text" id="in0" autocomplete="off" placeholder="(x, y)">';
  else if(q.two)h+='<label class="sr" for="in0">Your step or both solutions</label><input type="text" id="in0" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="a step, or x = … or x = …">'+kpad(q);
  else if(q.type==='multi')q.fields.forEach((f,i)=>{h+='<label for="in'+i+'">'+f+'</label><input type="text" id="in'+i+'" autocomplete="off">'});
  else if(q.type==='choice'){h+='<div class="choices'+(q.opts.every(o=>/<svg/.test(o))?' pics':'')+'">'+q.opts.map((o,i)=>'<button type="button" class="choice" data-i="'+i+'" aria-pressed="false">'+o+'</button>').join('')+'</div>'}
  h+='</div>';return h;
}
/* ---------- learning-goals panel ---------- */
function goalsPanel(q){
  if(!GL.length)return '';
  const cg=goalOfQ(q),all=st.goalsAll,list=goalsForItem(st.sec);
  const shown=all?list:(cg?[cg]:[]);
  const li=g=>{const sc=goalScore(g),S=STAT[sc.key];return '<li'+(cg&&g.id===cg.id?' class="cur" aria-current="step"':'')+'><span class="sd" style="background:'+S[1]+'" title="'+S[0]+'"></span><span class="gt">'+esc(g.title)+'</span></li>'};
  return '<div class="goals"><div class="gh"><b>Key learning goals</b><span class="gb"><button type="button" class="lk" id="gtoggle" aria-expanded="'+all+'">'+(all?'Show current goal only':'Show all learning goals')+'</button>'+(cg&&!test?'<button type="button" class="lk" id="gexplain">Explain this goal</button>':'')+'</span></div><ul>'+shown.map(li).join('')+'</ul><div id="gcard"></div></div>';
}
function modeBar(){
  if(mix||test)return '';
  const a=free===null&&!focus;
  let h='<div class="pmbar"><span class="pml">Practice:</span><button type="button" class="pm'+(a?' on':'')+'" data-f="a">Adaptive</button><span class="pml">Free practice:</span>'+LV.map((l,i)=>'<button type="button" class="pm l'+i+(free===i?' on':'')+'" data-f="'+i+'">'+l+'</button>').join('')+'</div>';
  if(free!==null)h+='<div class="pmnote"><b>Free practice: '+LV[free]+'.</b> '+(free<lvl()?'Correct answers count towards Done, but not towards the next level (you are already past this level).':'Correct answers count towards Done, and 3 in a row '+(free===3&&lvl()===3?'unlocks the Master Mix.':'moves your level up to '+LV[Math.min(3,free+1)]+'.'))+' <button type="button" class="btn alt sm" id="back2a">← Back to adaptive</button></div>';
  if(focus&&focus.miss)h+='<div class="pmnote"><b>My mistakes.</b> You got a question like this wrong before. This is a new one. Right on the first try, today and once more on a later day, and it goes off your list. <button type="button" class="btn alt sm" id="back2a">← Back to adaptive</button></div>';
  else if(focus){const g=goalById(focus.ids[(focus.i-1+focus.ids.length)%focus.ids.length]);h+='<div class="pmnote"><b>Focused practice</b> on your weakest objectives'+(g?': '+esc(g.title):'')+'. These questions do not count towards the next level. <button type="button" class="btn alt sm" id="back2a">← Back to adaptive</button></div>'}
  return h;
}
/* 10/10 is not the end: say what is still needed (the star in the knowledge web, the Master Mix on a chapter page) */
function leftNote(){
  if(focus||mix||st.done[st.sec]||(st.prog[st.sec]||0)<GOAL)return '';const l=lvl(),what=E.missPage?'your star':'the Master Mix';
  return '<p class="left"><b>Well done, 10 questions right!</b> For '+what+': '+(l>2?'':'reach Extra spicy and ')+'get 3 in a row right '+(l>2?'at Extra spicy':'there')+'. You are at '+LV[l]+'.</p>'}
/* a figure to click on that pushes Check below the screen becomes smaller (not on a phone, where every square must stay big enough to tap) */
function fitFig(){
  const sv=document.querySelector('#main svg.grid[data-click],#main svg.proto'),b=$('#chk');if(!sv||!b||innerWidth<700)return;
  const r=sv.getBoundingClientRect(),over=b.getBoundingClientRect().bottom+scrollY+10-innerHeight;if(over<=0||!r.height)return;
  sv.style.maxWidth=Math.max(sv.dataset.w>440?330:270,(r.height-over)*r.width/r.height)+'px'}
/* a new question starts at its first line: the cursor goes in the answer box without scrolling, and the page only moves when the question does not fit where it is */
function toTop(){
  const f=$('#sub0')||$('#in0');
  if(PHONE.matches){kbCheck();if(f&&kbOpen())f.focus({preventScroll:true});const on=document.querySelector('.pmbar .on');if(on)on.parentNode.scrollLeft=on.offsetLeft-60;return phoneFit()}   /* on a phone the keyboard only opens when the student taps the box */
  if(f)f.focus({preventScroll:true});
  const t=document.querySelector('#main .top'),b=$('#chk');if(!t||!b)return;
  const y=t.getBoundingClientRect().top;if(y<0||y>0&&b.getBoundingClientRect().bottom>innerHeight)window.scrollBy({top:y-8,behavior:'instant'})}
function renderQ(){
  const m=$('#main'),q=cur;
  const lvLabel=focus&&focus.miss?'My mistakes · '+LV[q.lvl]:free!==null?'Free practice · '+LV[q.lvl]:LV[q.lvl];
  m.innerHTML='<div class="top">'+(q.mix?'<span class="badge lm">Master Mix</span> ':'')+'<span class="badge l'+q.lvl+'">'+lvLabel+'</span><span class="streak">'+(focus&&focus.miss?missText():focus?'Free practice':(free!==null&&free<lvl()?'':'In a row: '+[0,1,2].map(i=>'<span class="dot'+(i<streak?' on':'')+'"></span>').join('')+' &nbsp; ')+'Done: '+Math.min(GOAL,st.prog[st.sec]||0)+'/'+GOAL)+'</span></div>'+leftNote()+modeBar()+goalsPanel(q)+
   qHTML(q)+'<div class="btns"><button class="btn" id="chk">Check</button><button class="btn alt" id="hnt">Hint</button><button class="btn alt" id="sol" style="display:none">Show solution</button><button class="btn alt" id="nxt" style="display:none">Next question</button></div><label class="autoc"><input type="checkbox" id="autoc"'+(st.auto===false?'':' checked')+'> Go to the next question automatically after a correct answer</label><div class="fb" id="fb"></div><div id="hist"></div>'+logPanel();
  wire();wireChrome();fitFig();toTop();
}
function logPanel(){
  if(!st.log.length)return '';
  return '<details class="hl"><summary>My recent answers ('+Math.min(st.log.length,15)+')</summary><ul>'+st.log.slice(-15).reverse().map(l=>'<li><span class="'+(l.ok?'ok':'no')+'">'+(l.ok?'✓':'✗')+'</span> <span class="lq">'+logShow(l.t)+'</span> → <b>'+(l.m&&asTyped(l.a)||logShow(l.a))+'</b></li>').join('')+'</ul></details>';
}
function wireChrome(){
  document.querySelectorAll('.pmbar .pm').forEach(b=>b.onclick=()=>{if(b.classList.contains('on')&&!mix&&!focus)return;const f=b.dataset.f;free=f==='a'?null:+f;focus=null;mix=false;next(true)});
  const b2=$('#back2a');if(b2)b2.onclick=()=>{free=null;focus=null;next(true)};
  const gt=$('#gtoggle');if(gt)gt.onclick=()=>{st.goalsAll=!st.goalsAll;save();const g=document.querySelector('.goals');const tmp=document.createElement('div');tmp.innerHTML=goalsPanel(cur);g.replaceWith(tmp.firstChild);wireChrome()};
  const ge=$('#gexplain');if(ge)ge.onclick=()=>{const c=$('#gcard');if(c.innerHTML){c.innerHTML='';ge.textContent='Explain this goal';return}ge.textContent='Hide explanation';c.innerHTML=helpCard(goalOfQ(cur))};
}
const ENTER={num:'Type a number. A comma or a point both work for decimals.',expr:'Type your answer in the box. Use the buttons under the box for √, higher roots (³√ is the cube root; you can also type 3V27), powers (^) and fractions (/). Go on with → (or Tab) when a fraction or root is finished. On a keyboard you can also type /, for example 1/2. With more than one thing in the bottom, use brackets: 5/(2x).',choice:'Click the answer you think is right, then press Check.',point:'Type the coordinates like (2, 3).',multi:'Fill in every box.',click:'Click on the picture, then press Check.',proto:'Click on the protractor scale, then press Check.'};
const WARN={root:'Simplify completely: no square factor may stay under the root.',mono:'Write the answer as simply as possible: one number, then each letter with one exponent.',poly:'Collect like terms and write everything out without brackets.',lowest:'Cancel the fraction as far as possible.',primes:'Write only prime numbers, in increasing order, with exponents.',sci:'In scientific notation the first number is at least 1 and less than 10.'};
function helpCard(g){
  if(!g)return '';
  let q=null;for(const n of g.gens){const hit=findGen(n);if(!hit)continue;try{q=hit[0](0);q.gen=n;break}catch(e){}}
  if(!q)return '<div class="hc"><p>No explanation available yet.</p></div>';
  const how=q.hint?String(q.hint):'Read the question carefully and work step by step.';
  const form=q.form&&WARN[q.form]?WARN[q.form]:'';
  const warn=g.warn||form;
  return '<div class="hc"><h4>'+esc(g.title)+'</h4><div class="hr"><b>What to do</b><p>'+how+'</p></div><div class="hr"><b>Example</b><div class="ex">'+q.html+'<p class="exa"><b>Answer: '+E.answerText(q)+'</b></p></div></div><div class="hr"><b>Steps</b><div>'+(q.steps||'')+'</div></div><div class="hr"><b>What to enter</b><p>'+(ENTER[q.type]||'Enter your answer.')+'</p></div>'+(warn?'<div class="hr warn"><b>Watch out</b><p>'+warn+'</p></div>':'')+'</div>';
}
/* ---------- question wiring ---------- */
function keepTogether(){document.querySelectorAll('#main .q').forEach(e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(!n.parentNode.closest('svg')&&(n.data.match(/ [+−·↔] /g)||[]).length<5)n.data=n.data.replace(/ ([+−·↔]) /g,'\u00a0$1\u00a0')})}
function wire(){
  keepTogether();
  wireProto();$('#chk').onclick=check;$('#hnt').onclick=hint;$('#sol').onclick=showSolution;$('#nxt').onclick=()=>{if(Date.now()-finT<400)return;test?testNext():next(false)};{const ac=$('#autoc');if(ac)ac.onchange=()=>{st.auto=ac.checked;if(!ac.checked)clearTimeout(autoT);save()}}
  document.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{if(done)return;choiceSel=+b.dataset.i;document.querySelectorAll('.choice').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
  document.querySelectorAll('#ans input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check()}}));
  wireExpr();wireGrid();
}
/* a question that asks for one point or one square */
const onePt=q=>q.type==='click'&&(q.targets||q.ans||[]).length===1&&!/\b(?:points|squares|all)\b/i.test(plain(q.html).replace(/\[figure\]/g,'').split(/[.?!]/).filter(s=>/click/i.test(s)).join(' '));
function wireGrid(){
  const sv=document.querySelector('svg.grid[data-click]');
  if(sv)sv.addEventListener('click',ev=>{
    if(done)return;const r=sv.getBoundingClientRect(),W=+sv.dataset.w,u=+sv.dataset.u,pad=+sv.dataset.pad;
    const px=(ev.clientX-r.left)*W/r.width,py=(ev.clientY-r.top)*W/r.width;
    const x=Math.round((px-pad)/u)+ +sv.dataset.xmin,y=+sv.dataset.ymax-Math.round((py-pad)/u);
    const k=clicked.findIndex(p=>p[0]===x&&p[1]===y);if(k>=0)clicked.splice(k,1);else{if(onePt(cur))clicked=[];clicked.push([x,y])}drawMarks(sv);   /* one point asked: a new click moves it */
  });
}
/* symbol keys under the answer box; FR inserts a fraction to fill in */
const FRK='<span class="frk"><span>□</span><span>□</span></span>';
/* √, ³√, ⁴√, π, ^ and ° only when questions of this section use them. The whole section counts, so a key never gives the answer to one question away. */
const KEYIN={},KEYT={'√':/√|class="rt/,'³√':/³√|class="ix"[^>]*>\s*3|class="rt rn/,'⁴√':/⁴√|class="ix"[^>]*>\s*4/,'π':/π|\bpi\b/,'^':/\^|<sup|[²³⁴⁵⁶⁷⁸⁹]/,'°':/°/};
function keyIn(q){
  const s=q.sec||st.sec;if(!KEYIN[s]){let t='';[E.G,E.XG].forEach(D=>((D||{})[s]||[]).forEach(f=>[0,1,2,2].forEach(l=>{try{const x=f(l);t+=' '+x.html+x.steps+x.hint+[].concat(x.ans).join(' ')}catch(e){}})));KEYIN[s]=t||'√³√⁴√π^°'}
  const t=KEYIN[s]+q.html+q.steps+[].concat(q.ans).join(' ');return k=>!KEYT[k]||KEYT[k].test(t)}
function kpad(q){
  let ks=q.two?['x','=',' or ','²','^','√','FR','(',')','·']:q.type==='expr'?(q.keys||['√','³√','⁴√','^','/','·','(',')','π']).slice():['°','/','√','^','·','(',')','π'];
  if(ks.indexOf('/')>=0)ks.splice(ks.indexOf('/'),0,'FR');
  {const on=keyIn(q);if(!q.keys)ks=ks.filter(on)}
  if(q.type==='num'&&/∠|angle/i.test(q.html||''))ks.splice(1,0,'∠');
  if(q.eqStep){ks=ks.filter(k=>k!=='°'&&k!=='∠');ks.unshift(q.eqStep,'=')}
  if(q.type!=='expr'&&/\b(sin|cos|tan)\b|sin⁻|cos⁻|tan⁻|SOH|CAH|TOA/.test(String(q.steps||'')+String(q.hint||'')))ks=ks.concat(['=','F:sin','F:cos','F:tan','F:sin⁻¹','F:cos⁻¹','F:tan⁻¹']);
  return '<div class="kp" id="kp">'+ks.map(k=>'<button type="button" data-k="'+k+'"'+(k==='FR'?' aria-label="fraction"':'')+'>'+(k==='FR'?FRK:k.replace(/^F:/,''))+'</button>').join('')+'<button type="button" data-k="⌫" aria-label="delete">⌫</button></div><div class="pv" id="pv" aria-live="polite"></div>';
}
function wireExpr(){
  subWire();
  const kp=document.getElementById('kp');if(!kp)return;const inp=$('#in0'),pv=$('#pv');
  const nv=cur.noVars||(cur.type==='num'&&!cur.eqStep);const upd=()=>{const v=inp.value.trim();if(!v||(cur.type==='num'&&!/[\/√^π·*()]/.test(v))||/[=∠]/.test(v)||cur.two){pv.innerHTML='';return}let h=null;try{h=E.M(v,nv?{noVars:true}:{})}catch(e){}pv.innerHTML=h&&E.parse&&(()=>{try{E.parse(v,nv?{noVars:true}:{});return true}catch(e){return false}})()?'<span class="pl">Your answer reads:</span> '+h:'<span class="pl">I cannot read that yet. Check your brackets and symbols.</span>'};
  inp.addEventListener('input',upd);
  kp.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(done)return;const k=b.dataset.k,s=inp.selectionStart,e=inp.selectionEnd,v=inp.value;
    if(k==='⌫'){if(s!==e){inp.value=v.slice(0,s)+v.slice(e);inp.setSelectionRange(s,s)}else if(s>0){inp.value=v.slice(0,s-1)+v.slice(s);inp.setSelectionRange(s-1,s-1)}}
    else if(k.slice(0,2)==='F:'){const a=v.slice(s,e),fn=k.slice(2);inp.value=v.slice(0,s)+fn+'('+a+')'+v.slice(e);const n=s+fn.length+1+a.length+(a?1:0);inp.setSelectionRange(n,n)}
    else if(k==='FR'){const a=v.slice(s,e);inp.value=v.slice(0,s)+'('+a+')/()'+v.slice(e);const n=a?s+a.length+4:s+1;inp.setSelectionRange(n,n)}
    else{inp.value=v.slice(0,s)+k+v.slice(e);const n=s+k.length;inp.setSelectionRange(n,n)}
    inp.focus();upd()});
}
function drawMarks(sv){
  const u=+sv.dataset.u,pad=+sv.dataset.pad,xmin=+sv.dataset.xmin,ymax=+sv.dataset.ymax;
  sv.querySelector('.marks').innerHTML=clicked.map(p=>{const cx=pad+(p[0]-xmin)*u,cy=pad+(ymax-p[1])*u;return sv.dataset.cell?'<rect x="'+(cx-u/2+1)+'" y="'+(cy-u/2+1)+'" width="'+(u-2)+'" height="'+(u-2)+'" fill="#f4a58a" stroke="#d1471f" stroke-width="2"/>':'<circle cx="'+cx+'" cy="'+cy+'" r="6" fill="#d1471f" stroke="#fff" stroke-width="1.5"/>'}).join('');
}
function userAns(q,raw){
  if(!raw){const v=userAns(q,true);return Array.isArray(v)&&q.type==='multi'?v.map(x=>cleanAns(q,x)):typeof v==='string'?cleanAns(q,v):v}
  if(q.two)return $('#in0').value;
  if(q.type==='proto')return protoAngle;
  if(q.type==='num'||q.type==='point'||q.type==='expr')return $('#in0').value.replace(/(?<![A-Za-z])([a-wyz])\s+[xX]\s+(?=[\d(√])/g,'$1 · ');   /* a x 4: here x means times */
  if(q.type==='multi'){const v=q.fields.map((_,i)=>$('#in'+i).value);return q.anyOrder&&v.every(x=>!isNaN(E.parseNum(x)))?v.sort((a,b)=>E.parseNum(a)-E.parseNum(b)):v}
  if(q.type==='choice')return choiceSel;
  return clicked;
}
function ansText(q,u){
  if(q.type==='choice')return u===null?'':logTx(q.opts[u]);
  if(q.type==='multi')return u.join(' and ');
  if(q.type==='click')return u.map(p=>'('+p[0]+', '+p[1]+')').join(' ');
  if(q.type==='proto')return u+'°';
  return String(u);
}
function fb(cls,t){const b=$('#fb');b.className='fb show '+cls;b.innerHTML=t;setTimeout(showFb,0)}
function hint(){if(cur.hint){hintUsed=true;fb('hint','<b class="h">Hint</b>'+cur.hint)}}
function empty(q,u){if(q.type==='proto')return u===null;if(q.type==='num'||q.type==='point'||q.type==='expr')return !String(u).trim();if(q.type==='multi')return u.some(v=>!String(v).trim());if(q.type==='choice')return u===null;return u.length===0}
function logAnswer(q,u,ok){
  let a=ansText(q,u);if(q.type==='num'&&!/°/.test(a)&&!isNaN(E.parseNum(a))&&/°$/.test(E.answerText(q)))a+='°';const m=q.type==='num'||q.type==='expr'||q.type==='multi'||q.two?1:0;attempts.push({a,ok,m});
  st.log.push({t:logCut(logTx(q.html),200),a:logCut(a,80),m,ok,d:todayISO()});if(st.log.length>40)st.log.splice(0,st.log.length-40);
  const h=$('#hist');if(h)h.innerHTML='<div class="at">Your answers on this question: '+attempts.map(x=>'<span class="'+(x.ok?'ok':'no')+'">'+(x.ok?'✓':'✗')+' '+(x.m&&asTyped(x.a)||logShow(x.a))+'</span>').join(' ')+'</div>';
}
const chk=(q,u)=>E.check?E.check(q,u):{ok:E.grade(q,u)};
/* a typed line, shown the way the student typed it in the box (formula-editor/editor.js); null without that file */
const asTyped=t=>{try{return window.FormulaEditor?FormulaEditor.html(t):null}catch(e){return null}};
function fmtStep(t){const h0=asTyped(t);if(h0)return h0;if(cur&&cur.two)return subShow(t);if(/=/.test(t))return t.split('=').map(x=>fmtStep(x.trim())).join(' <span class="eq">=</span> ');let h=null;if(/\//.test(t)||(cur&&cur.type==='expr'&&/[\^√]/.test(t))){try{h=E.M(t,{noVars:cur&&cur.type!=='expr'})}catch(e){}}else h=esc(t).replace(/\*|·/g,'×').replace(/-/g,'−');return h||esc(t)}
function drawSteps(fin){const d=$('#stp');if(!d)return;d.innerHTML=stepLines.map(t=>'<div class="stl"><span class="ci open" aria-label="correct step">○</span><span class="sv">'+fmtStep(t)+(/=/.test(t)?'':' <span class="eq">=</span>')+'</span></div>').join('')+(fin?'<div class="stl fin"><span class="ci full" aria-label="correct final answer">✓</span><span class="sv">'+fmtStep(fin)+'<div class="fnote">Completely correct! This is the correct final answer.</div></span></div>':'')}
function stepEq(q,pt){
  if(q.type==='num'){if(q.tol&&E.evalNum){try{return Math.abs(E.evalNum(pt)-q.ans)<=q.tol}catch(e){return false}}try{E.parse(pt,{noVars:true})}catch(e){return false}return E.check({type:'expr',ans:String(q.ans),form:'any',noVars:true},pt).ok}
  return E.check({type:'expr',ans:q.ans,form:'any'},pt).ok}
/* balance method: is "L = R" a correct in-between equation (same solution as the question, still linear, not 0 = 0)? */
function eqLine(q,s){
  const v=q.eqStep,sd=String(s).split('=').map(t=>t.trim().replace(/:/g,'/').replace(/,/g,'.'));if(sd.length!==2||!sd[0]||!sd[1])return false;
  let sol=q.type==='num'?q.eqAt!==undefined?q.eqAt:q.ans:NaN;if(q.type!=='num'){try{sol=E.evalNum(String(q.ans))}catch(e){}}
  const g=t=>{const env={};env[v]=t;let r=NaN;try{r=E.evalAt(sd[0],env)-E.evalAt(sd[1],env)}catch(e){}return Object.keys(env).length===1?r:NaN};
  const a=g(sol),b=g(sol+1),c=g(sol+2.5);if(![a,b,c].every(isFinite))return false;
  const sc=Math.max(1,Math.abs(b),Math.abs(c));
  return Math.abs(a)<=1e-7*sc&&Math.abs(b)>1e-9&&Math.abs(c-2.5*b)<=1e-7*sc;
}
/* balance method, lines that are more than one equation: "5x = -9 + 14 = 5" (ok), "x = 20 : 5 = 4" (fin: the answer, pre: its calculation), "31 − 11 = 20" (num: a right calculation without the letter), "x = 17 : 6 = 2.83" (round) */
function eqChain(q,u){
  const v=q.eqStep,n=t=>dv(supN(t)).replace(/[−–—]/g,'-').replace(/(\d),(\d)/g,'$1.$2').replace(/[·×]/g,'*').replace(new RegExp('(\\d)\\s*x\\s*(?=[\\d('+(v==='x'?'':v)+'])','gi'),'$1*').trim(),raw=String(u).split('=').map(t=>t.trim()),sd=raw.map(n);if(sd.length<2||sd.some(t=>!t))return null;
  const has=t=>new RegExp(v,'i').test(t),ev=t=>{try{return E.evalNum(t)}catch(e){return NaN}},L=sd.filter(has),N=sd.filter(t=>!has(t)),w=N.map(ev);if(w.some(x=>!isFinite(x)))return null;
  const eq=w.every(x=>Math.abs(x-w[0])<1e-9*Math.max(1,Math.abs(w[0])));
  if(!L.length)return eq?{num:true}:{};
  if(L.length>1||has(sd[0])!==true)return null;
  if(sd.length===2)return v!=='x'&&eqLine(q,sd.join('='))?{ok:true}:null;
  if(!eqLine(q,sd[0]+'='+sd[1]))return null;
  const last=N[N.length-1];
  if(!eq){const d=(last.split('.')[1]||'').length;return d&&w.slice(0,-1).every(x=>Math.abs(x-w[0])<1e-9)&&Math.abs(w[w.length-1]-w[0])<=.51*10**-d?{round:raw[raw.length-1]}:{}}
  if(sd[0].toLowerCase()!==v)return {ok:true};
  return chk(q,raw[raw.length-1]).ok?{fin:raw[raw.length-1],pre:raw[1]}:{ok:true}}
/* split "x = 7" into the final answer, or return null when the right side is still a calculation */
function eqFinal(q,u){
  const sd=String(u).split('=').map(t=>t.trim());if(sd.length!==2)return null;
  const v=q.eqStep,i=sd[0].toLowerCase()===v?1:sd[1].toLowerCase()===v?0:-1;if(i<0)return null;const r=sd[i];
  if(q.type==='num'&&!isNaN(E.parseNum(r)))return r;
  if(q.type==='expr'&&!/[a-z]/i.test(r)&&(chk(q,r).ok||!/[+\-*·:]/.test(r.replace(/^[-−]/,''))&&!/\/.*\//.test(r)))return r;
  return null;
}
/* free working such as "16:8=2, ratio is 2  12x2=24": read the calculations, skip the words,
   check that every "=" is true and return the last value as the answer */
/* a trig step on an angle question, such as "cos B = 15/17": 'ok', 'bad', or '' when it is not one */
function trigStep(q,u){
  const m=String(u).replace(/[α-ω]/g,m=>m==='π'?m:'x').replace(/[−–—]/g,'-').match(/^\s*(sin|cos|tan)\s*\(?\s*(?:∠|<|angle\s*)?\s*[A-Za-z]{0,3}\s*\)?\s*=\s*(.+)$/i);
  if(!m)return '';
  /* the sides may stand in between, and the decimal behind it: cos(B) = AB / BC = 6/10 = 0.6 */
  const P=m[2].replace(/[½⅓⅔¼¾]/g,c=>({'½':'1/2','⅓':'1/3','⅔':'2/3','¼':'1/4','¾':'3/4'})[c]).replace(/[÷:]/g,'/').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)\s*[xX×]\s*(?=\d)/g,'$1*').split('=').map(t=>t.trim()).filter(t=>!/^[A-Z]{2}\s*\/\s*[A-Z]{2}$/.test(t));if(!P.length)return '';
  const R=P[0],vs=P.map(t=>{try{return E.evalNum(t)}catch(e){return NaN}}),v=vs[0];if(!vs.every(isFinite))return 'bad';
  if(vs.some((w,i)=>i&&Math.abs(w-v)>(/^-?\d*\.\d+$/.test(P[i])?0.5*Math.pow(10,-P[i].split('.')[1].length):0)+1e-9))return 'bad';
  const D=Math.PI/180,fn=m[1].toLowerCase(),t=a=>fn==='sin'?Math.sin(a*D):fn==='cos'?Math.cos(a*D):Math.tan(a*D);
  const dec=/^-?\d*\.(\d+)$/.test(R)?R.split('.')[1].length:-1,da=Math.max(0.06,q.tol||0),tl=Math.max(Math.abs(t(q.ans+da)-t(q.ans)),Math.abs(t(q.ans-da)-t(q.ans)))+(dec>=0?0.5*Math.pow(10,-dec):0)+1e-9;
  if(Math.abs(v-t(q.ans))<=tl)return 'ok';
  /* another angle that the solution uses first, such as tan(BAS) = 11/8 for half of angle BAD */
  const lb=x=>x.toLowerCase().replace(/[^a-zα-ω]/g,'').replace(/^(sin|cos|tan)(angle)?/,'$1'),me=lb(String(u).split('=')[0]),own=/^\s*(?:sin|cos|tan)\s*\(?\s*[a-zα-ω]?\s*\)?\s*$/.test(String(u).split('=')[0]);   /* tan(x): the student's own letter for an angle that the solution uses */
  return plain(String(q.steps||'').replace(/<(?:br|\/p)[^>]*>/g,' ; ')).split(/ ; |→/).some(l=>{const c=l.replace(/−/g,'-').replace(/½/g,'1/2').split(/[=≈]/);return c.length>1&&(lb(c[0])===me||own&&lb(c[0]).startsWith(fn))&&c.slice(1).some(x=>{let w=NaN;try{w=E.evalNum(x.trim())}catch(e){}return Math.abs(w-v)<1e-6})})?'ok':'bad';
}
/* trig questions: how far a step may be from the rounded answer */
function trigTol(q){
  const h=String(q.html||'').replace(/<[^>]+>/g,''),m=h.match(/(\d|one|two|three)\s+decimal/i);
  let d=m?({one:1,two:2,three:3}[m[1].toLowerCase()]||+m[1]):/whole|nearest (degree|cm|m\b)/i.test(h)?0:Math.max(0,(String(q.ans).split('.')[1]||'').length);
  if(!m&&d===0&&!/whole|nearest/i.test(h)&&Number.isInteger(q.ans))d=1;
  return Math.max(q.tol||0,0.5*Math.pow(10,-d)+0.006);
}
/* one typed trig step: {ok:true} | {fin} (a final number, maybe with its steps) | {bad:msg} */
/* values that a correct step may give: the answer, or a value from the worked solution (multi-step questions) */
/* a part of a product in the solution: 5 · 4 = 20 on the way to 5 · 4 · 3 */
function partProds(q){if(q._pp)return q._pp;const o=new Set(),t=String(q.steps||'').replace(/<[^>]+>/g,'~').replace(/−/g,'-');
  (t.match(/\d+(?:\.\d+)?(?: · \d+(?:\.\d+)?){2,6}(?![\d.]*[²³~\/])/g)||[]).forEach(m=>{const f=m.split(' · ').map(Number);for(let k=1;k<(1<<f.length);k++){const s=f.filter((x,i)=>k>>i&1);if(s.length>1)o.add(Math.round(s.reduce((a,b)=>a*b,1)*1e9)/1e9)}});
  Object.defineProperty(q,'_pp',{value:[...o],enumerable:false,configurable:true});return q._pp}
function trigHit(q,v){
  if(q.pct&&Math.abs(100*v-q.ans)<=trigTol(q))return true;
  if(Math.abs(v-q.ans)<=trigTol(q))return true;
  if(stepNums(q).concat(partProds(q)).some(n=>Math.abs(Math.abs(v)-n)<=1e-6*Math.max(1,n)))return true;
  const t=String(q.steps||'').replace(/<[^>]+>/g,' ').replace(/−/g,'-').replace(/(\d)[ \u2009\u202f](?=\d{3}(?!\d))/g,'$1');
  return (t.match(/\d+(?:\.\d+)?/g)||[]).some(n=>{const d=(n.split('.')[1]||'').length;return Math.abs(Math.abs(v)-parseFloat(n))<=(d?0.5*Math.pow(10,-d):0.05)+0.006});
}
/* a right calculation that is one operation away from the answer, such as 72 + 72 = 144 before 180 − 144: a step, also when the solution goes another way */
const ANGQ=q=>/°$/.test(E.answerText(q));
function onWay(q,real,nums){
  const op=/[+\-*\/^√(]/,v=nums[0],A=q.ans,t=1e-6*Math.max(1,Math.abs(A));if(typeof A!=='number'||!op.test(real[0].replace(/^-/,''))||nums.some(n=>Math.abs(n-v)>1e-9*Math.max(1,Math.abs(v))))return false;
  const own=plainNums(plain(String(q.html).replace(/, for example [^<]*/g,'').replace(/<svg[\s\S]*?<\/svg>/g,m=>' '+(m.match(/<text[\s\S]*?<\/text>/g)||[]).join(' ')+' '))).map(Number),K=ANGQ(q)?[90,180,360]:[],S=own.concat(K,stepLines.flatMap(l=>stepVals(l)));
  if(!(real[0].match(/\d+(?:\.\d+)?/g)||[]).every(n=>(ANGQ(q)||/perimeter/i.test(q.html)?S.concat(2):S).some(s=>Math.abs(Math.abs(s)-n)<1e-9)))return false;
  return S.some(m=>[v+m,v-m,m-v].concat(ANGQ(q)?[v/2]:[v*m,m?v/m:NaN,v?m/v:NaN]).some(z=>Math.abs(z-A)<=t));
}
function trigWork(q,u){
  if(q.pct&&/%/.test(u)){const w=trigWork(q,String(u).replace(/%/g,''));if(w.fin!==undefined&&/%\s*$/.test(u))w.fin+='%';return w}
  const s=dv(supN(u)).replace(/\?/g,'x').replace(/[α-ω]/g,m=>m==='π'?m:'x').replace(/½/g,'(1/2)').replace(/⅓/g,'(1/3)').replace(/¼/g,'(1/4)').replace(/(?<![A-Za-z])[A-Z]{2,3}(?![a-z(])/g,'X').replace(/[−–—]/g,'-').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d|\))\s*[×]\s*/g,'$1*').replace(/(\d|\))\s*[xX]\s*(?=\d|\(|sin|cos|tan)/g,'$1*').replace(/°/g,'');
  const tol=trigTol(q),ps=s.split('=').map(t=>t.trim());if(ps.some(t=>!t))return {bad:''};
  const isLab=t=>/^(?:∠|<|angle\s*)?[A-Za-z]{1,3}$/.test(t)&&!/^(sin|cos|tan)$/i.test(t);
  const vars=t=>{const env={};try{E.evalAt(t,env)}catch(e){return null}return Object.keys(env)};
  const real=ps.filter(t=>!isLab(t));if(!real.length)return {bad:''};
  const vs=real.map(vars);if(vs.some(v=>v===null))return {bad:''};
  if(vs.some(v=>v.length)){
    if(ps.length!==2||vs.flat().filter((v,i,a)=>a.indexOf(v)===i).length!==1)return {bad:''};
    const v=vs.flat()[0],g=t=>{const env={};env[v]=t;return E.evalAt(ps[0],env)-E.evalAt(ps[1],env)};
    let t=q.ans;for(let i=0;i<60;i++){const hh=1e-6*Math.max(1,Math.abs(t)),g0=g(t),d=(g(t+hh)-g(t-hh))/(2*hh);if(!isFinite(g0)||!isFinite(d)||d===0)break;const n=t-g0/d;if(Math.abs(n-t)<1e-12*Math.max(1,Math.abs(t))){t=n;break}t=n}
    return isFinite(t)&&Math.abs(g(t))<1e-7*Math.max(1,Math.abs(E.evalAt(ps[1],{[v]:t})))&&trigHit(q,t)?{ok:true}:{bad:'eq'};
  }
  const nums=real.map(t=>{try{return E.evalNum(t)}catch(e){return NaN}});if(nums.some(n=>!isFinite(n)))return {bad:''};
  if(real.length===1&&/^[\d.]+\s*\/\s*[\d.]+$/.test(real[0])&&Math.abs(nums[0]-q.ans)>tol&&trigHit(q,nums[0]))return {ok:true};   /* 10.5 : 14 is a step */
  if(real.length===1&&!isNaN(E.parseNum(real[0])))return {fin:real[0],steps:[]};
  if(nums.some(n=>!trigHit(q,n))&&onWay(q,real,nums))return {ok:true};
  if(nums.some(n=>!trigHit(q,n)))return {bad:'calc',v:nums.find(n=>!trigHit(q,n))};
  const last=real[real.length-1],plain=!isNaN(E.parseNum(last));
  if(Math.abs(nums[nums.length-1]-q.ans)>tol)return real.length===1&&plain?{fin:last,steps:[]}:{ok:true};
  const calcs=real.filter((t,i)=>isNaN(E.parseNum(t))||i<real.length-1&&/\//.test(t));
  return plain?{fin:last,steps:calcs}:{ok:true};
}
function freeWork0(u,alg){
  if(/\b(sin|cos|tan)/i.test(String(u)))return null;
  const s=dv(supN(u)).replace(/[−–—]/g,'-').replace(/\s*[·∙•]\s*/g,'*').replace(/(\d)\s*[xX×]\s*(?=[\d(])/g,'$1*').replace(/(\d)\s*×\s*(?=-)/g,'$1*').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)\s*°/g,'$1')
    /* a part with a letter in a calculation, such as the formula "3x + 1" in y = 3x + 1 = 3 x 2 + 1 = 7, is not checked as a number */
        .split('=').map(p=>alg&&/\d\s*[a-z](?![a-z])|(?<![a-z])[a-z]\s*[\^²]|(?<![a-z])[a-z]\s*[+\-*\/]\s*[\d(]|[\d)]\s*[+\-*\/]\s*[a-z](?![a-z])/i.test(p)?' ; ':p).join('=');
  const runs=[];s.split(/[^0-9.+\-*\/^()√π=\s]+/).forEach(r=>r.split(/(?<=[\d)π])\s+(?=[\d(√π])/).forEach(t=>{t=t.trim().replace(/^[=+*\/^]+|[=+\-*\/^]+$/g,'').trim();if(/\d/.test(t))runs.push(t)}));
  if(!runs.length)return null;
  const val=t=>{try{const v=E.evalNum(t);return isFinite(v)?v:NaN}catch(e){return NaN}};
  const pre=[];let fin=null;
  for(const r of runs){const ps=r.split('=').map(t=>t.trim());if(ps.some(t=>!t))return null;
    const vs=ps.map(val);if(vs.some(isNaN))return null;
    for(let i=1;i<ps.length;i++){const d=(ps[i].split('.')[1]||'').length,tl=/^-?[\d.]+$/.test(ps[i])?0.5*Math.pow(10,-d)+1e-9:1e-9*Math.max(1,Math.abs(vs[i]));
      if(Math.abs(vs[i-1]-vs[i])>tl){
        /* a "calculator chain" such as 3*0 = 0+1 = 1: the right side goes on from the left side's result */
        const lv=fmtV(vs[i-1]),m=ps[i].replace(/\s+/g,'').match(/^(-?[\d.]+)([+\-*\/^].*)$/);let fix='';
        if(m&&Math.abs(parseFloat(m[1])-vs[i-1])<1e-9){const one=ps[i-1]+m[2],ov=val(one);if(!isNaN(ov))fix=one+' = '+fmtV(ov)}
        return {bad:ps[i-1]+' = '+ps[i],l:ps[i-1],r:ps[i],lv,rv:fmtV(vs[i]),fix}}}
    ps.forEach(t=>{if(/[+\-*\/^√π(]/.test(t.replace(/^-/,'')))pre.push(t)});fin=ps[ps.length-1]}
  return {fin,pre:pre.filter(t=>t!==fin)};
}
/* try the working as it is; only if that fails, try again without the parts that are a formula (such as 3x + 1) */
function freeWork1(u){const w=freeWork0(u,false);if(w&&!w.bad)return w;const w2=freeWork0(u,true);return w2&&!w2.bad&&w2.fin!==null?w2:w}
function fmtV(v){return String(Math.round(v*1e6)/1e6)}
/* free working, optionally starting with a label such as "x = 2:" (which value it is for).
   A ":" after a label is not a division; when it could be either, the reading that works is used. */
function freeWork(u){
  const m=String(u).match(/^\s*(?:(?:when|for|if|at)\s+)?([A-Za-z])\s*=\s*([-−–]?\s*\d+(?:[.,]\d+)?)\s*:\s*(?!$)/i);
  if(!m)return freeWork1(u);
  const rest=String(u).slice(m[0].length),lab={v:m[1],x:E.parseNum(m[2].replace(/\s+/g,''))};
  const w2=freeWork1(rest),ok2=w2&&!w2.bad;if(ok2)w2.label=lab;
  if(/^[A-Za-z]/.test(rest))return w2?Object.assign(w2,{label:lab}):w2;
  const w1=freeWork1(u);if(w1&&!w1.bad)return w1;
  return ok2?w2:(w2&&w2.bad?Object.assign(w2,{label:lab}):w1);
}
/* the message for a working line with an "=" that is not true */
function badMsg(w){
  const bx=$('#in0'),fr=!!bx&&/\//.test(bx.value)&&!/[:÷]/.test(bx.value),sh=t=>fr&&asTyped(t)||esc(String(t).replace(/\*/g,' × ').replace(/\//g,cur&&cur.type==='expr'?'/':' : ').replace(/\s+/g,' ').replace(/([+^])/g,' $1 ').replace(/(\d)-/g,'$1 − ').replace(/\s+/g,' ').trim());
  return '<b class="h">One = sign is not true: '+sh(w.l)+' = '+sh(w.r)+'.</b>'+sh(w.l)+' is '+sh(w.lv)+', but '+sh(w.r)+' is '+sh(w.rv)+'. Every = sign must be true.'+(w.fix?' Write it as one calculation, <i>'+sh(w.fix)+'</i>, or as separate steps.':' Check it and try again.');
}
/* One typed calculation, for questions where the page asks for the working. It reads what the code further down does not:
   a division such as 56 : 7 (a step, not a fraction answer), 20% of 480 and amounts with €.
   q.calc: the calculation or fraction in the question; typing it again is not a step.   q.mid: more in-between results that are right.
   Gives true: dealt with (a message is shown); a text: the final answer at the end of a right calculation; false: not for this function. */
/* the calculation that the question itself asks for ("Calculate 3 × (4 + 5)"), when its solution has more steps */
function askedCalc(q){
  if(q.calc!==undefined)return q.calc;if(eqN(q)<2)return '';const bn=q.html.match(/<b>N<\/b> = ([\s\S]*?)\. How many/);if(bn)return bn[1].replace(/<sup>([\s\S]*?)<\/sup>/g,'^$1').replace(/<[^>]+>/g,'').replace(/−/g,'-').trim();
  const t=String(q.html||'').replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<span class="nu">([\s\S]*?)<\/span><span class="de">([\s\S]*?)<\/span>/g,' $1/$2 ').replace(/<sup>([\s\S]*?)<\/sup>/g,'^$1').replace(/<\/p>/g,' . ').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/−/g,'-');
  const m=t.match(/^\s*(?:Calculate|Simplify|Expand|Expand and simplify|Expand the brackets(?: and simplify)?|Calculate and simplify)\s*:?\s+(.+?)(?=\s+and\s|\s*[.?]\s|\s*\(?(?:Type|Give|Write|Round)|\s*$)/);
  return m&&/^[\d\s.a-z+\-*×·÷:\/()^√π²³]+$/.test(m[1])&&!/[a-z]{2}/.test(m[1])&&/\d|[a-z]/.test(m[1])?m[1].trim():'';
}
const midOf=q=>q.mid||(q.type==='expr'&&stepMode(q)==='enforce'?(q.mid=((String(q.steps||'').replace(/<span class="sq"><\/span>/g,'√').replace(/<span class="nu">([\s\S]*?)<\/span><span class="de">([\s\S]*?)<\/span>/g,' $1/$2 ').replace(/<br\s*\/?>/g,' ; ').replace(/<[^>]+>/g,'').replace(/−/g,'-').match(/[=→]\s*-?\s*(?=[\d√])\d*(?:\.\d+)?(?:√\d+)?(?:\/\d+)?π?(?!\.?\d|[\/√πa-zA-Z^(]|\s*[·√])/g)||[]).map(t=>{try{return E.evalNum(t.replace(/^[=→]\s*/,''))}catch(e){return NaN}}).filter(isFinite))):null);
/* Is a step missing between the typed working and the right answer? A number that comes from another calculation in the solution
   (such as a diagonal or a total) must be shown too, unless it is one easy calculation away from what is known. Asked at most twice. */
const plainNums=h=>(String(h||'').replace(/<sup>2<\/sup>/g,'²').replace(/<[^>]+>/g,' ').replace(/−/g,'-').replace(/(\d)[ \u2009\u202f](?=\d{3}(?!\d))/g,'$1').replace(/(\d),(\d)/g,'$1.$2').match(/\d+(?:\.\d+)?/g)||[]);
const nearNum=(n,v)=>{const d=(String(n).split('.')[1]||'').length;return Math.abs(parseFloat(n)-v)<=(d?.5*Math.pow(10,-d)+1e-9:1e-6*Math.max(1,Math.abs(v)))};
function stepVals(l){const v=[];dv(supN(l).replace(/(\d)\s*(?:km\/h|m\/s|ms|km|dm|cm|mm|dam|hm|ha|kg|mg|ml|min|[mgshL])(?:\^[23])?\s*(?==|$)/g,'$1').replace(/[−–—]/g,'-')).replace(/[×·]/g,'*').replace(/(\d|\))\s*[xX]\s*(?=[\d(√])/g,'$1*').replace(/(\d),(\d)/g,'$1.$2').replace(/[€°]/g,'').replace(/(\d)\s*%/g,'$1/100').replace(/(\d|\))\s*of\s+(?=[\d(√])/g,'$1*').split('=').forEach(p=>{try{const x=E.evalNum(p.trim());if(isFinite(x))v.push(x)}catch(e){}});return v}
function stepGap(q){
  const gn_=String(genName(q)||'').replace(/^X/,'');if(TRY.has(gn_)||/^(commonFactorCount|pictoPie|nrDivisors|smallestCube|smallestSquare|rootFactor|bigOrSmall|longDiv|restStory|addDigits|repDigit)$/.test(gn_))return null;
  const tol=Math.max(trigTol(q),1e-6),A=q.ans,lines=stepLines.slice(),cands=[...new Set([A,...plainNums(plain(String(q.steps||'').replace(/<(?:br|\/p|\/td)[^>]*>/g,' ; '))).map(Number)])].slice(0,40);
  /* an equation, such as tan(37°) = x/20 or r³ = 216: the value from the solution that fits */
  const eqv=l=>{const sv=stepVals(l);if(!/=/.test(l)||sv.length>=l.split('=').length&&sv.every(v=>Math.abs(v-sv[0])<=.6))return [];const t=dv(supN(l).replace(/[−–—]/g,'-')).replace(/[α-ω]/g,m=>m==='π'?m:'x').replace(/∠/g,'').replace(/(?<![A-Za-z])[A-Z]{1,3}(?![a-z(])/g,'x').replace(/\?/g,'x').replace(/(\d|\))\s*[×·]\s*/g,'$1*').replace(/(\d),(\d)/g,'$1.$2').replace(/°/g,'').split('=');
    const d=c=>{try{const e={};E.evalAt(t[0],e);E.evalAt(t[t.length-1],e);const ks=Object.keys(e);if(ks.length!==1)return NaN;const o={[ks[0]]:c};return E.evalAt(t[0],o)-E.evalAt(t[t.length-1],o)}catch(x){return NaN}};
    return cands.filter(c=>Math.abs(d(c))<=Math.max(1e-7,Math.abs(d(c+Math.max(tol,.06))-d(c-Math.max(tol,.06)))))};
  const vals=lines.flatMap(l=>stepVals(l).concat(eqv(l)));
  const svg=(String(q.html).match(/<text[\s\S]*?<\/text>/g)||[]).join(' '),K=[1,2,3,4,60,90,100,180,360],T10=[10,100,1000,1e4,1e5,1e6,1e8,1e9,1e10];
  const base=[...new Set(plainNums(String(q.html).replace(/<svg[\s\S]*?<\/svg>/g,' ')+' '+svg).map(Number))].slice(0,40);
  /* results of a calculation in the solution; a number that the solution uses before it is a result was read from the figure or the table */
  const mid=[],first=new Set(base.map(String));
  String(q.steps||'').replace(/<br\s*\/?>|<\/(p|td|tr)>/g,' ; ').replace(/<sup>2<\/sup>/g,'²').replace(/<[^>]+>/g,' ').replace(/(\d)[ \u2009\u202f](?=\d{3}(?!\d))/g,'$1').split(/;/).forEach(l=>{
    let op=false;l.split(/[=≈]/).forEach((p,i)=>{const ns=plainNums(p);ns.forEach((n,j)=>{if(i&&j===0&&op&&/^\s*[-−]?\s*\d/.test(p)&&!first.has(n))mid.push(n);first.add(n)});if(/[+·×÷:\/√²³∛^*]|\d\s*[-−]|\bf|sin|cos|tan/.test(p)&&ns.length)op=true})});
  const one=(x,S,t)=>{const T=S.concat(K);
    if(K.concat(T10).some(k=>Math.abs(k-x)<=1e-9)||S.some(a=>Math.abs(a-x)<=t||Math.abs(a*a-x)<=t||a>=0&&vals.includes(a)&&(Math.abs(Math.sqrt(a)-x)<=t||Math.abs(Math.cbrt(a)-x)<=t)||T10.some(k=>Math.abs(a*k-x)<=t||Math.abs(a/k-x)<=t)))return true;
    return S.some(a=>T.some(b=>[a+b,a-b,b-a,a*b,b?a/b:NaN,a?b/a:NaN,(a+b)/2].some(z=>Math.abs(Math.abs(z)-Math.abs(x))<=t)))};
  if(lines.some(l=>supN(l).replace(/[\s()]/g,'').replace(/[−–—]/g,'-').split('^').slice(1).some(e=>parseFloat(e)===A)))return null;   /* the answer is an exponent in the working */
  const pr=/^(?:hcf|lcm|threeNumbers|simplifyByPrimes)/i.test(gn_)?base.flatMap(n=>{const o=[];for(let d=2,m=n;m>1&&d<=m&&d<2000;)m%d?d++:(o.push(d),m/=d);return o}):[];   /* the prime factors come from the numbers in the question */
  let seen=base.concat(pr),pv=NaN;
  for(const l of lines){const v0=stepVals(l),go=v0.length&&Math.abs(v0[0]-pv)<=Math.max(tol,.06);if(v0.length)pv=v0[v0.length-1];   /* the next part of the same chain */
    const ns=go?[]:plainNums(l.split('=')[0].replace(/\^\s*\d+/g,''));
    for(const n of ns){const x=parseFloat(n);if(x<=2||seen.some(s=>nearNum(n,Math.abs(s)))||nearNum(n,Math.abs(A)))continue;
      if(lines.some(o=>o!==l&&stepVals(o).concat(eqv(o)).some(v=>nearNum(n,Math.abs(v)))))continue;   /* shown in a line that was typed later */
      if(mid.some(m=>nearNum(n,parseFloat(m))||nearNum(m,x))&&!one(x,seen,Math.max(1e-6,.5*Math.pow(10,-((n.split('.')[1]||'').length||9)))))return {n}}
    seen=seen.concat(plainNums(l).map(Number),stepVals(l).map(Math.abs),eqv(l).map(Math.abs))}
  if(vals.some(v=>Math.abs(v-A)<=tol||(q.pct&&Math.abs(100*v-A)<=tol)))return null;
  if(Number.isInteger(A)&&/whole|how many|nearest (?:cm|m|euro|degree)|at least|at most|largest|longest/i.test(q.html)&&!/decimal/i.test(q.html)&&seen.some(a=>!Number.isInteger(a)&&Math.abs(a-A)<1))return null;   /* rounded up or down */
  if(pr.length&&new Set(base.filter(b=>lines.some(l=>/[*·×^²³]/.test(l)&&stepVals(l).some(v=>Math.abs(v-b)<1e-9)))).size>1)return null;   /* both numbers are written as a product of primes */
  /* the answer must be one easy calculation away from something that the student worked out */
  const B_=Math.abs(A),own=[...new Set(vals.map(Math.abs))].filter(v=>!base.some(b=>Math.abs(b-v)<1e-9)),src=own.length?own:[...new Set(seen)],T=src.concat(seen,K);
  if(own.some(a=>Math.abs(a-B_)<=tol||Math.abs(Math.sqrt(a)-B_)<=tol||Math.abs(Math.cbrt(a)-B_)<=tol||T10.some(k=>Math.abs(a*k-B_)<=tol||Math.abs(a/k-B_)<=tol)))return null;
  return src.some(a=>T.some(b=>[a+b,a-b,b-a,a*b,b?a/b:NaN,a?b/a:NaN,(a+b)/2].some(z=>Math.abs(Math.abs(z)-Math.abs(A))<=tol)))?null:{last:true};
}
/* A typed line with "=" on any question where the working can be typed: "BC² = 11² + 9² = 202", "5/6 + 3/4 = 19/12", "x + 5 = 16", "x = 38".
   A true line that belongs to this question is a step. On a fraction, root or formula question a line that is not true gets an explanation. Neither counts as a wrong answer.
   Gives true: dealt with (a message is shown); a text: the final answer at the end of the line; false: not for this function. */
const TRY=new Set('deerYears savingsGoal doublingTime whenBelow trialRound breakEven townsMeet baseTimesHeight findEndpoint numberBetween'.split(' '));   /* found by trying values */
const dv=t=>(/[÷:]/.test(t)?String(t).replace(/(^|[^\d.^√)\w\/])(\d+)\/(\d+)(?![\d.\/^])/g,'$1($2/$3)'):String(t)).replace(/[÷:]/g,'/');   /* a : b becomes a / b, and a fraction such as 4/11 stays together */
const supN=t=>String(t).replace(/⁻¹/g,'^-1').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+(?!√|[⁰¹²³⁴⁵⁶⁷⁸⁹])/g,m=>'^'+[...m].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''));
function lineStep(q,u){
  const ex=q.type==='expr';if(/sin|cos|tan/i.test(u))return false;
  let s=dv(supN(u).replace(/[α-ω]/g,m=>m==='π'?m:'x').replace(/^\s*(?!sin|cos|tan)[A-Za-z ]{3,}:\s+(?=[\d(√])/,'').replace(/^\s*20\d\d\s*:\s+/,'')).replace(/½/g,'(1/2)').replace(/⅓/g,'(1/3)').replace(/[−–—]/g,'-').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)[ \u2009\u202f](?=\d{3}(?!\d))/g,'$1').replace(/[°€]/g,'').replace(/(\d|\))\s*[×·]\s*/g,'$1*').replace(/(\d|\))\s*[xX]\s*(?=[\d(√])/g,'$1*').replace(/≈/g,'=');
  const un=!ex&&/\d\s*(?:km\/h|m\/s|ms|km|dm|cm|mm|dam|hm|ha|kg|mg|ml|cl|dl|min|[mgshL])(?:\^[23])?\s*(?:=|$)/.test(s);if(un)s=s.replace(/(\d)\s*(?:km\/h|m\/s|ms|km|dm|cm|mm|dam|hm|ha|kg|mg|ml|cl|dl|min|[mgshL])(?:\^[23])?\s*(?==|$)/g,'$1');
  s=s.replace(/^\s*[a-z]\s*=\s*-?[\d.]+\s*\/\s*(?=.*=)/,m=>{const v=s.split('=').slice(1).map(t=>{try{return E.evalNum(t)}catch(e){return NaN}});return v.length>1&&v.every(x=>Math.abs(x-v[0])<1e-9)?m:''})   /* r = 8 : 2 = 4 is a division, x = 2: ... is a label */
    .replace(/(\d|\)|%)\s*of\s+(?=[\d(])/g,'$1*').replace(/\?/g,'x').replace(/\|([A-Z]{2})\|/g,'$1').replace(/^\s*(?:[a-zA-Z]'?\(\s*-?[\d.]+\s*\)|[A-Z]\d)\s*(?==)/,'NN').replace(/P\s*\([^()=]*(?:=\s*[^()=]*)?\)/g,'NN').replace(/∠\s*[A-Z]{1,3}\d?/g,'NN').replace(/(?<![A-Za-z])[A-Z]{2,3}'?(?![a-z(])/g,'NN');
  const all=s.split('=').map(t=>t.trim());if(all.some(t=>!t))return false;
  const nn=t=>(t.match(/NN/g)||[]).length,lab=t=>/^(?:NN|[A-Za-z]'?|[a-zA-Z]\([a-zA-Z]\)|[A-Za-z][a-z]{2,}(?: [a-z]+)*)(?:\^[23])?$/.test(t),powLab=t=>/\^[23]$/.test(t);
  /* a rule without numbers, such as a² + b² = c², may stand in the line */
  const bare=t=>!/\d/.test(t.replace(/\^\s*\d/g,''))&&/[A-Za-z]/.test(t)&&!/π/.test(t);
  if(all.length>1&&all.every(bare)){if(/^[xyz]$/i.test(all[0]))return false;fb('hint','<b class="h">That is the rule.</b>Now fill in the numbers of this question, and type that line.');return true}
  const pow=all.some(t=>lab(t)&&powLab(t)),named=all.some(lab)||all.some(nn);
  let ps=all.filter(t=>!(lab(t)||bare(t)&&(nn(t)||new Set(t.match(/[a-z]/gi)).size>1)));if(!ps.length)return false;
  const cl=t=>!/[A-Za-z]/.test(t);if(ps.some(cl))ps=ps.filter(t=>!nn(t));if(!ex&&named&&ps.some(cl))ps=ps.filter(cl);
  const vars=new Set(),env=(t,m)=>{const e={};try{E.evalAt(t,e)}catch(x){return null}const o={};Object.keys(e).forEach(v=>{vars.add(v);o[v]=m(v)});return o},at=(t,m)=>{t=t.replace(/NN/g,'X').replace(/(\d+(?:\.\d+)?)%/g,'($1/100)');const e=env(t,m);if(!e)return NaN;try{return E.evalAt(t,e)}catch(x){return NaN}};
  const rnd=k=>v=>[1.37,2.91,0.73][k]+v.charCodeAt(0)%7/10,V=[0,1,2].map(k=>ps.map(t=>at(t,rnd(k))));
  const conv=[10,100,1e3,1e4,1e5,1e6,1e8,1e9,1e10,60,3600,3.6,24],same=(a,b,t)=>un&&a&&b&&conv.some(k=>Math.abs(a/b-k)<1e-6*k||Math.abs(b/a-k)<1e-6*k)||Math.abs(a-b)<=(/^-?\d+\.\d+$/.test(t)?.5*Math.pow(10,-t.split('.')[1].length)+1e-9:/^-?\d+$/.test(t)&&Math.abs(a)>1&&!Number.isInteger(a)&&t===ps[ps.length-1]&&(Math.abs(a)>100||/round|nearest/i.test(plain(q.html)))?.5:1e-7*Math.max(1,Math.abs(a)));
  const done=(t,m)=>{t=String(t).trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();const i0=$('#in0');if(i0){i0.value='';i0.focus()}const pv=$('#pv');if(pv)pv.innerHTML='';
    let z=NaN;try{z=E.evalNum(ps[ps.length-1])}catch(e){}
    fb('hint',m||(!ex&&subNeed(q).some(x=>!x.ok)&&Math.abs(z-q.ans)<=Math.max(q.tol||0,1e-9)?'<b class="h">✓ That calculation is right.</b>'+stepNext(q):'<b class="h">✓ Good step.</b>That is right. Type your next step, and finish with the answer.'));return true};
  const NEUTRAL='<b class="h">✓ That calculation is right.</b>Check that it helps you to the answer of this question, and type your next step.';
  const nums=plainNums(plain((q.html+' ; '+q.steps).replace(/<(?:br|\/p|\/td)[^>]*>/g,' ; '))).map(Number),A=ex?(()=>{try{return E.evalNum(String(q.ans))}catch(e){return NaN}})():q.ans,last=ps[ps.length-1],op=t=>/[+*\/^√∛π(]|.-/.test(t),pl=t=>/^-?\d+(?:\.\d+)?%?$/.test(t);
  const hit=v=>stepNums(q).some(n=>Math.abs(Math.abs(v)-n)<=1e-6*Math.max(1,n))||nums.some(n=>nearNum(String(n),Math.abs(v)));
  if(vars.size){
    const L=[...vars];if(L.length===1&&ps.length>1){const c0=[...new Set([A,...nums,...stepNums(q)].filter(isFinite))];   /* an equation, such as 5 = 3 · 1 + b: right when a number from the solution fits */
      for(const c of [...c0,...c0.map(c=>-c)]){const w=ps.map(t=>at(t,()=>c));if(w.every(isFinite)&&w.every((x,i)=>!i||same(w[i-1],x,ps[i]))&&!V.every(r=>r.every((x,i)=>!i||same(r[i-1],x,ps[i]))))return done(u)}
    if(!ex&&L.length===1&&ps.length>1){const g=t=>at(ps[0],()=>t)-at(ps[ps.length-1],()=>t);let t=q.ans;for(let k=0;k<50;k++){const h=1e-6*Math.max(1,Math.abs(t)),g0=g(t),d=(g(t+h)-g(t-h))/(2*h);if(!isFinite(g0)||!d||!isFinite(d))break;t-=g0/d}
      if(isFinite(t)&&ps.every((p,i)=>!i||same(at(ps[i-1],()=>t),at(p,()=>t),p))&&trigHit(q,t))return done(u)}}
    if(!ex)return false;
    if(V.some(r=>r.some(v=>!isFinite(v))))return false}
  else if(V[0].some(v=>!isFinite(v)))return false;
  let i=1;for(;i<ps.length;i++)if(!V.every(r=>same(r[i-1],r[i],ps[i]))&&!(/%$/.test(ps[i])&&/\*\s*100$/.test(ps[i-1])&&Math.abs(V[0][i-1]/100-V[0][i])<=.005*Math.pow(10,-(ps[i].split('.')[1]||'%').length+1)+1e-9))break;
  if(i<ps.length){if(!ex&&!named)return false;
    if(vars.has('y')&&ex){const w=k=>{const x=rnd(k)('x'),y=(()=>{try{return E.evalAt(String(q.ans),{x})}catch(e){return NaN}})(),m=v=>v==='y'?y:x;return ps.map(t=>at(t,m))};if([0,1].every(k=>w(k).every((x,j,W)=>!j||same(W[j-1],x,ps[j]))))return done(u)}
    if(vars.size&&[...vars].some(v=>!String(q.ans).includes(v))&&xMin(u)!==u)return lineStep(q,xMin(u));   /* -3 = 4x-2 + b */
    if(vars.size&&[...vars].some(v=>!String(q.ans).includes(v)))fb('hint','<b class="h">I cannot check that line here.</b>Write it on paper, and type a line with only the numbers and letters of your answer.');
    else if(vars.size)fb('hint','<b class="h">That line is not right.</b>'+(asTyped(ps[i-1])||esc(ps[i-1]))+' and '+(asTyped(ps[i])||esc(ps[i]))+' are not the same. Check that step and type it again.');
    else{const m=ps[i].replace(/\s+/g,'').match(/^(-?[\d.]+)([+\-*\/^].*)$/);let fix='';if(m&&Math.abs(parseFloat(m[1])-V[0][i-1])<1e-9){const o=ps[i-1]+m[2],ov=at(o,()=>0);if(isFinite(ov))fix=o+' = '+fmtV(ov)}
      fb('hint',badMsg({l:ps[i-1],r:ps[i],lv:fmtV(V[0][i-1]),rv:fmtV(V[0][i]),fix}))}
    return true}
  const v=V[0][ps.length-1];
  if(!pow&&(chk(q,last).ok||q.pct&&!ex&&chk(q,last+'%').ok&&/100$/.test(ps[ps.length-2]||''))){if(!ex&&!named&&!un&&!q.pct&&!/\d\/\d+\s*[:÷]|[:÷]\s*\d+\/\d/.test(u))return false;
    const nm=t=>t.replace(/[\s()]/g,'').replace(/\*/g,''),c0=nm(String(askedCalc(q)||'\n').replace(/[·×]/g,'*').replace(/[−–—]/g,'-').replace(/[÷:]/g,'/').replace(/²/g,'^2').replace(/³/g,'^3'));
    ps.slice(0,-1).filter(t=>op(t)&&nm(t)!==c0&&nm(t)!==nm(last)).forEach(t=>{if(stepLines.indexOf(t)<0)stepLines.push(t)});const i0=$('#in0');if(i0)i0.value=last;drawSteps();return last}
  if(ps.length===1&&pl(ps[0]))return (named&&hit(v)&&(pow||!isFinite(A)||Math.abs(v-A)>1e-9)&&(pow||ex||!nearNum(String(ps[0]),q.ans)))?done(u):(!pow&&named&&ex?ps[0]:false);   /* "x = 38" or "BC² = 202" */
  if(!vars.size&&!ex){if(q.pct&&!/%$/.test(last)&&Math.abs(100*v-q.ans)<=Math.max(q.tol||0,.06)){stepLines.push(String(u).trim());drawSteps();const i0=$('#in0');i0.value='';i0.focus();fb('hint','<b class="h">✓ Good step.</b>Now write it as a percentage, with the % sign.');return true}
    if(/%/.test(last)&&nums.some(n=>nearNum(String(n),Math.abs(100*v)))&&!chk(q,last).ok)return done(u);
    const kn=plainNums(u).some(n=>nums.includes(Number(n)));if(kn&&(TRY.has(String(genName(q)||'').replace(/^X/,''))||ps.filter(op).length>1&&Math.abs(v-q.ans)>trigTol(q)))return done(u,hit(v)||TRY.has(String(genName(q)||'').replace(/^X/,''))?'':NEUTRAL);   /* trying values, or writing the same thing in another way */
    return hit(v)&&(pow||!chk(q,last).ok)?done(u):false}
  if(!ps.some(op))return false;
  if(!vars.size&&q.form==='frac'&&Math.abs(v-A)<1e-9&&!/\//.test(last))return done(u,'<b class="h">✓ Good step.</b>That has the right value. Now write your answer as a fraction, as simple as possible.');
  if(!vars.size&&!plainNums(u).some(n=>nums.includes(Number(n)))){fb('hint','<b class="h">That is true, but I do not see how it helps here.</b>Start with the numbers in the question.');return true}
  return done(u,vars.size||hit(v)||onNum(q,v)?'':NEUTRAL);
}
/* one addition, subtraction, multiplication or division away from the answer, with a number of the question: also a step when the solution goes another way */
const onNum=(q,v)=>{let A=q.ans;if(typeof A!=='number')try{A=E.evalNum(String(A))}catch(e){return false}return Math.abs(1-v-A)<1e-9||Math.abs(v-A)<1e-9};
/* the numbers in the solution that are written as a root or a fraction: √32, 11/7 */
function stepNums(q){if(q._sn)return q._sn;const o=[],t=String(q.steps||'').replace(/<span class="sq"><\/span>/g,'√').replace(/<span class="nu">([\s\S]*?)<\/span><span class="de">([\s\S]*?)<\/span>/g,' $1/$2 ').replace(/<[^>]+>/g,'').replace(/(\d)[ \u2009\u202f](?=\d{3}(?!\d))/g,'$1');
  (t.match(/√\(?\d+(?:\.\d+)?/g)||[]).forEach(m=>o.push(Math.sqrt(parseFloat(m.replace(/[√(]/g,'')))));(t.match(/\d+(?:\.\d+)?\s*[\/:÷]\s*\d+(?:\.\d+)?/g)||[]).forEach(m=>{const [a,b]=m.split(/[\/:÷]/).map(parseFloat);if(b)o.push(a/b)});
  plainNums(t).slice(0,60).forEach(n=>{const r=Math.sqrt(+n);if(/\u00b2|√/.test(t))o.push(r)});Object.defineProperty(q,'_sn',{value:o,enumerable:false,configurable:true});return o}
function ownStep(q,u){
  let calc=askedCalc(q);midOf(q);if(/^\s*\d+\s*\/\s*\d+\s*$/.test(calc)&&/[:÷]/.test(String(u)))calc='';   /* 5/8 as a decimal: writing it as the division 5 : 8 is a step */
  if(calc&&!stepLines.length){   /* the calculation of the question, copied, with or without the answer behind it */
    const cp=t=>{t=supN(t).replace(/[−–—]/g,'-').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d) (?=\d{3}(?!\d))/g,'$1').replace(/(\d|\))\s*[xX]\s*(?=[\d(√])/g,'$1*').replace(/[×·∙•]/g,'*').replace(/[÷:]/g,'/').replace(/(\d)\s+(?=\d)/g,'$1_').replace(/\s/g,'').replace(/\^\((-?\d+)\)/g,'^$1').replace(/\((\d+(?:\.\d+)?)\)\/\((\d+(?:\.\d+)?)\)/g,'$1/$2').replace(/\((\d+\/\d+)\)/g,'$1');return /^\([^()]*\)$/.test(t)?t.slice(1,-1):t},L=String(u).split('=').map(t=>t.trim());
    if(cp(L[0])===cp(calc)&&/[-+*\/^]/.test(cp(calc).slice(1))&&L.slice(1).every(t=>/^[-−]?[\d.,]+%?$/.test(t)||chk(q,t).ok)&&!(L.length===1&&chk(q,u).ok&&!unfinished(q,u)&&/^-?\d+\/\d+$/.test(cp(u)))){fb('hint','<b class="h">That is the question itself.</b>Type the first calculation that you do to work it out, for example one part of it.');return true}}
  if(/\d\s+\d/.test(String(u).replace(/(\d)[ \u2009\u202f](?=\d{3}(?!\d))/g,'$1')))return false;   /* two calculations behind each other */
  const raw=String(u).replace(/[−–—]/g,'-').replace(/÷/g,':').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)[ \u2009\u202f](?=\d{3}(?!\d))/g,'$1').replace(/(\d|\)|%)\s*(?:[xX×·∙•]|of\b)\s*(?=[€\d(√])/g,'$1*').replace(/[€°\s]/g,'');
  const pl=t=>/^-?[\d.]+%?$/.test(t),rs=raw.split('=');if(rs.some(t=>!t)||!/\d/.test(raw)||(q.type==='expr'?rs.every(pl):pl(rs[0])))return false;
  if(q.type==='expr'&&/x/.test(String(q.ans))&&/x/i.test(raw))return false;   /* here x is a letter: the answer -2x-1 is not -2 times -1 */
  if(calc&&!stepLines.length&&rs.slice(1).every(pl)){const c=String(calc).replace(/−/g,'-').replace(/[×·]/g,'*').replace(/(\d) (?=\d{3}(?!\d))/g,'$1').replace(/\s/g,''),r0=/^\([^()]*\)$/.test(rs[0])?rs[0].slice(1,-1):rs[0];
    if(r0===c||r0.replace(/\//g,':')===c){fb('hint','<b class="h">That is the question itself.</b>Type the first calculation that you do to work it out, for example one part of it.');return true}}
  const num=q.type==='num',tol=q.tol||1e-9;
  if(!q.mid&&!(num&&(/^[\d.]+[:\/][\d.]+$/.test(rs[0])||/[%€]/.test(String(u)))))return false;
  const val=t=>{try{return E.evalNum(dv(t).replace(/(\d+(?:\.\d+)?)%/g,'($1/100)'))}catch(e){return NaN}},vs=rs.map(val);if(vs.some(v=>!isFinite(v)))return false;
  for(let i=1;i<vs.length;i++){const d=(rs[i].split('.')[1]||'').replace('%','').length,pc=/%$/.test(rs[i]);if(Math.abs(vs[i]-vs[i-1])>(pl(rs[i])&&(d||(i===vs.length-1&&/round|nearest/i.test(plain(q.html))))?0.5*Math.pow(10,-d)/(pc?100:1)+1e-9:1e-6)){
    if(!q.mid&&!/[%€]/.test(String(u)))return false;
    fb('hint',badMsg({l:rs[i-1],r:rs[i],lv:fmtV(vs[i-1]),rv:fmtV(vs[i])}));return true}}
  const v=vs[0],last=rs[rs.length-1],full=num&&(Math.abs(v-q.ans)<=Math.max(tol,/round|decimal/i.test(plain(q.html))?trigTol(q):0)||(q.pct&&Math.abs(100*v-q.ans)<=Math.max(tol,q.tol?trigTol(q):0)));
  if(num&&full&&rs.length===1&&/^[\d.]+\/[\d.]+$/.test(raw)&&!q.mid&&chk(q,u).ok)return false;   /* here a/b can be the answer itself */
  if(!num){let a=NaN;try{a=E.evalNum(String(q.ans))}catch(e){}
    if(Math.abs(v-a)<1e-9){   /* a fraction answer: before it is finished it is a step */
      const fr=t=>/^[\d.]+(\/[\d.]+)?$/.test(t),pre=rs.slice(0,-1).filter(t=>!pl(t));
      if(rs.length===1&&(fr(raw)||chk(q,u).ok))return false;
      if(fr(last)&&chk(q,last).ok&&rs.length>1){if(!pre.length&&!stepLines.length){fb('hint','<b class="h">Show your working first.</b>Showing your steps is part of a correct answer. Type an in-between step first, then type your final answer.');return true}
        pre.forEach(t=>{if(stepLines.indexOf(t)<0)stepLines.push(t)});const i2=$('#in0');if(i2)i2.value=last;drawSteps();return last}
      const t=String(u).trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();const i3=$('#in0');if(i3){i3.value='';i3.focus()}const p3=$('#pv');if(p3)p3.innerHTML='';
      fb('hint','<b class="h">✓ Good step.</b>That has the right value. Work it out and type the final answer.');return true}}
  const near=(m,w)=>Math.abs(m-w)<=1e-5*Math.max(1,Math.abs(m));
  if(!full&&!(q.mid&&q.mid.some(m=>near(m,v)||(/%/.test(raw)&&near(m,100*v))))&&!(num&&trigHit(q,v)))return false;
  const add=t=>{t=t.trim();if(stepLines.indexOf(t)<0)stepLines.push(t)};
  if(full&&rs.length>1&&pl(last)){String(u).split('=').slice(0,-1).forEach(add);const i1=$('#in0'),f=String(u).split('=').pop().trim();if(i1)i1.value=f;drawSteps();return f.replace(/€\s*/,'')}
  add(String(u));drawSteps();const i0=$('#in0');if(i0){i0.value='';i0.focus()}const pv=$('#pv');if(pv)pv.innerHTML='';
  fb('hint',full?'<b class="h">✓ That calculation is right.</b>'+stepNext(q):'<b class="h">✓ Good step.</b>That is right. Type your next step, and finish with the answer.');return true;
}
/* Angles in solids (q.pyth): two steps must be shown, Pythagoras for the diagonal and then sin, cos or tan. The order is free, and
   an exact root inside the trig step (tan(x) = 5/√50) shows both.   q.pyth.v: the lengths that Pythagoras may give, q.pyth.l: the sides
   that go in, q.pyth.t: the name of the diagonal.   Gives true: a message is shown; a text: the final answer; false: not for this function. */
function solidStep(q,u){
  const P=q.pyth,deg=/°$/.test(E.answerText(q)),tol=trigTol(q),ip=()=>{drawSteps();const i=$('#in0');if(i){i.value='';i.focus()}const v=$('#pv');if(v)v.innerHTML=''},add=t=>{t=String(t).trim();if(stepLines.indexOf(t)<0)stepLines.push(t)};
  const s=String(u).replace(/[−–—]/g,'-').replace(/[÷:]/g,'/').replace(/[×·]/g,'*').replace(/²/g,'^2').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d|\))\s*[xX]\s*(?=\d|√)/g,'$1*').replace(/(\d|\))\s*(?=√)/g,'$1*').replace(/√\s*(\d+(?:\.\d+)?)/g,'√($1)').replace(/≈/g,'=').replace(/[αβγθφ]/g,'x').replace(/\s*(cm|m)\b(?!\s*[²^])/g,'').trim();
  const say=(h,t)=>{fb('hint','<b class="h">'+h+'</b>'+t);return true},val=t=>{try{return E.evalNum(t.replace(/°/g,''))}catch(e){return NaN}},pl=t=>/^-?[\d.]+°?$/.test(t);
  const askP='Type how you calculate '+P.t+' with Pythagoras, for example <i>√(6² + 8²)</i> or <i>6² + 8² = 100</i>.',askT='Type the step with sin, cos or tan, for example <i>'+(deg?'tan(x) = 7/10':'tan(40°) = x/10')+'</i>.';
  const next=()=>q.pyOk&&q.trOk?'Now work it out, round it, and type the answer.':q.trOk?askP:askT;
  const final=f=>{if(!chk(q,f).ok)return f;if(q.pyOk&&q.trOk)return f;
    needAsk(q,q.pyOk?'trig':'pyth','<b class="h">Show your working first.</b>'+(!q.pyOk&&!q.trOk?'This question has two steps. '+askP+' After that, use sin, cos or tan.':(q.pyOk?'':'One step is missing. ')+next()));return true};
  const early=v=>say('Almost: you rounded too early.','Your step gives about '+Math.round(v*100)/100+(deg?'°':'')+'. Keep the root (for example √50), or use at least 3 decimals for '+P.t+'.');
  const lab=t=>/^[∠<]?\s*[A-Za-z][A-Za-z ]{0,20}(\^2)?$/.test(t)&&!/sin|cos|tan/i.test(t);
  if(/sin|cos|tan/i.test(s)){
    const root=/√|\^2|sqrt/i.test(s),good=()=>{q.trOk=true;if(root)q.pyOk=true};
    const ts=deg&&/=/.test(s)?trigStep(q,s):'';
    if(ts==='bad'){const m=s.match(/^\s*(sin|cos|tan)[^=]*=\s*(.+)$/i),x=m?val(m[2]):NaN,g=m&&isFinite(x)?(m[1].toLowerCase()==='tan'?Math.atan(x):m[1].toLowerCase()==='sin'?Math.asin(x):Math.acos(x))*180/Math.PI:NaN;if(Math.abs(g-q.ans)<1&&/\./.test(m[2]))return early(g);return false}
    if(ts==='ok'){good();add(u);ip();return say('✓ '+(q.pyOk?'Good step.':'That ratio is right.'),q.pyOk?'Now use the inverse ('+s.match(/sin|cos|tan/i)[0].toLowerCase()+'⁻¹ on your calculator) and type the angle.':'But where does '+P.t+' come from? '+askP)}
    const ps=s.split('=').map(t=>t.trim()).filter(t=>t&&!lab(t)),vs=ps.map(val);
    if(ps.length&&vs.every(isFinite)){const v=vs[0];
      if(Math.abs(v-q.ans)>tol){if(Math.abs(v-q.ans)<(deg?1:.02*q.ans)&&/\d\.\d/.test(ps[0]))return early(v);return say('That calculation does not give the right answer.','It gives about '+Math.round(v*100)/100+'. Which right-angled triangle do you use? One of its sides is '+P.t+', and you find that with Pythagoras.')}
      const f=ps[ps.length-1];
      if(pl(f)){if(Math.abs(vs[vs.length-1]-v)>tol)return false;good();String(u).split(/[=≈]/).slice(0,-1).filter(t=>/sin|cos|tan/i.test(t)).forEach(add);const i=$('#in0');if(i)i.value=f;drawSteps();return final(f)}
      good();add(u);ip();return say('✓ That calculation is right.',q.pyOk?'Now work it out, round it, and type the answer.':'But where does '+P.t+' come from? '+askP)}
    const w=trigWork(q,s);if(!w.ok)return false;good();add(u);ip();return say('✓ '+(q.pyOk?'Good step.':'That equation is right.'),q.pyOk?'Now get the unknown on its own.':'But where does '+P.t+' come from? '+askP);
  }
  if(pl(s)){const v=val(s),d=(s.replace('°','').split('.')[1]||'').length;
    if(!chk(q,s).ok&&!q.pyOk&&P.v.some(L=>Math.abs(L-v)<=.5*Math.pow(10,-d)&&(d||Math.abs(L-v)<1e-9)))return say('That is a length, not the answer yet.',askP);
    const f=final(s);return f===true?true:f===s?false:f}
  /* one or more Pythagoras lines, such as d² = 3² + 4² = 25, d = √25 = 5 */
  let py=false,part=false;const near=(a,L,t)=>{const d=pl(t)?(t.split('.')[1]||'').length:0;return Math.abs(a-L)<=(d?.5*Math.pow(10,-d)+1e-9:1e-6*Math.max(1,L))};
  for(const g of s.split(/;|,\s+|\n|\bso\b|→|⇒/).map(t=>t.trim()).filter(Boolean)){
    const all=g.split('=').map(t=>t.trim());if(all.some(t=>!t))return false;
    const ls=all.filter(lab),ns=all.filter(t=>!lab(t)),vs=ns.map(val);if(!ns.length||!vs.every(isFinite))return false;
    for(let i=1;i<vs.length;i++)if(!near(vs[i-1],vs[i],ns[i])&&!near(vs[i],vs[i-1],ns[i-1])&&!(pl(ns[i])&&near(vs[i-1],vs[i],ns[i])))return say(badMsg({l:ns[i-1],r:ns[i],lv:fmtV(vs[i-1]),rv:fmtV(vs[i])}).replace(/^<b class="h">|<\/b>[\s\S]*$/g,''),'Every = sign must be true.');
    const sq=ls.some(t=>/\^2$/.test(t)),one=ls.some(t=>!/\^2$/.test(t)),len=P.v.some(L=>vs.some((v,i)=>near(v,L,ns[i])&&vs.every(z=>Math.abs(z-L)<.6))),area=P.v.some(L=>vs.some((v,i)=>near(v,L*L,ns[i]))),wk=ns.some(t=>!pl(t));
    if((len&&!sq)||(area&&!one)){if(wk)py=true;else if(!py&&!q.pyOk)return say('That is right, but show how you found it.',askP);continue}
    if(P.l.some(L=>vs.some(v=>Math.abs(v-L*L)<1e-6))||P.l.some(L=>vs.some((v,i)=>Math.abs(v-L)<1e-6&&/^[\d.]+\/2$/.test(ns[0])))){part=true;continue}
    return say('That does not give '+P.t+'.',(vs.length?'It gives about '+Math.round(vs[0]*100)/100+(sq&&P.v.some(L=>Math.abs(vs[0]-L)<1e-6)||one&&area?'. Look again: is it the length or the length squared?':'.'):'')+' Use Pythagoras in the right-angled triangle that has '+P.t+' as its longest side.');
  }
  if(!py&&!part)return false;if(py)q.pyOk=true;add(u);ip();return say('✓ Good step.',py?next():'Go on with Pythagoras.');
}
/* SUBSTITUTION: whenever numbers are filled into a formula, or one equation into another, that line must be typed, at every level.
   SUBT: question type -> which lines of the solution are the substitution: a = every line with a calculation, f = the first, l = the last,
   e = the first equation with an unknown, or a function that makes the lines from the question. */
const subTx=h=>{let s=String(h||'').replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<table[\s\S]*?<\/table>/g,' ; ').replace(/<br\s*\/?>|<\/(?:p|div|li)>/g,' ; ');
  const d=document.createElement('div');d.innerHTML=s;
  for(let e;(e=[...d.querySelectorAll('.rt,.fr,sup:not(.ix)')].find(x=>!x.querySelector('.rt,.fr,sup:not(.ix)')));){const g=c=>e.querySelector(c).textContent;
    if(e.matches('.rt')){const ix=e.querySelector('.ix'),n=ix?ix.textContent.trim():'';e.replaceWith((n==='3'?'³':n&&n!=='2'?n:'')+'√('+g('.ov')+')')}
    else if(e.matches('.fr'))e.replaceWith('('+g('.nu')+')/('+g('.de')+')');
    else e.replaceWith(/^[\w.]+$/.test(e.textContent.trim())?'^'+e.textContent.trim():'^('+e.textContent+')')}
  return d.textContent.replace(/\s+/g,' ').replace(/(\d) (?=\d{3}(?!\d))/g,'$1').trim()};
/* one way of writing: minus signs, times, division, powers, no units and no labels */
const subNm=t=>dv(supN(String(t).replace(/sqrt/gi,'√').replace(/^\s*(?!sqrt)[A-Za-z][A-Za-z ]{2,}\s*:\s*/,'').replace(/^\s*(?:(?:if|at|for|put)\s+)?[A-Za-z]\s*=\s*\(?\s*[-−]?\s*[\d.]+\s*\)?\s*[:,;]\s+(?=.*[=+*(−-])/i,''))).replace(/[−–—]/g,'-').replace(/\s+/g,' ').replace(/½/g,'(1/2)').replace(/⅓/g,'(1/3)').replace(/⅔/g,'(2/3)').replace(/¼/g,'(1/4)').replace(/¾/g,'(3/4)').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d) (?=\d{3}(?!\d))/g,'$1').replace(/[°€£]/g,'').replace(/≈/g,'=').replace(/[α-ω]/g,m=>m==='π'?m:'x').replace(/\?/g,'x')
  .replace(/(\d|\))\s*[×·∙•]\s*/g,'$1*').replace(/(\d|\)|π)\s*[xX]\s*(?=[\d(√π])/g,'$1*').replace(/[×·∙•]/g,'*').replace(/(\d)\s*(?:km\/h|m\/s|km|dm|cm|mm|kg|litres?|hours?|euros?|years?|[mL])(?:\^[23])?\s*(?==|$)/g,'$1')
  .replace(/^\s*(?:if |at |for |put )?\s*[A-Za-z]\s*=\s*\(?\s*-?\s*[\d.]+\s*\)?\s*[:,;]\s*/i,'')
  .replace(/(^|[^A-Za-z])(?:[A-Za-z]{1,2}\d?|[A-Z][a-z]{3,8})\s*\(\s*(?:-?\s*[\d.]+|\(-?[\d.]+\)|[A-Za-z](?:\s*[+-]\s*[\d.]+)?)\s*\)\s*(?==|$)/g,(m,a)=>/^[^A-Za-z]?[xX]\s*\(/.test(m)?m:a+'NN ').replace(/P\s*\([^()=]*(?:=[^()=]*)?\)/g,'NN ').replace(/(?<![A-Za-z])[A-Z]{2,3}(?![A-Za-z(])/g,'NN').trim();
const subSd=t=>subNm(t).split('=').map(x=>x.trim()).filter(Boolean);
const subLt=t=>[...new Set(String(t).replace(/NN/g,'X').replace(/sqrt|pi/g,'').match(/[A-Za-z]/g)||[])];
const subEv=(t,o)=>{try{const e={};let r=String(t).replace(/NN/g,'X').replace(/(\d+(?:\.\d+)?)\s*%/g,'($1/100)');E.evalAt(r,e);const m={};for(const k of Object.keys(e))m[k]=typeof o==='function'?o(k):o;return E.evalAt(r,m)}catch(x){return NaN}};
const subOp=t=>/[+*\/^√²³(]|[\dA-Za-z)]\s*-|\d[A-Za-z]/.test(t);
/* the numbers in a line; powers ², ³ do not count, √49 counts as 7, ½ as 0.5 */
const subTk=t=>(String(t).replace(/\^\s*\(?[23]\)?(?![\d.])/g,'').replace(/\(?(?<![\d.])([1-9])\s*\/\s*([248])(?![\d.])\)?/g,(m,a,b)=>+a<+b?' '+a/b+' ':m).replace(/√\s*\(?\s*(\d+)\s*\)?(?!\s*[\d.*+\-\/])/g,(m,n)=>Number.isInteger(Math.sqrt(+n))?String(Math.sqrt(+n)):m).match(/\d+(?:\.\d+)?|\.\d+/g)||[]).map(Number);
const subNd=t=>subTk(String(t).replace(/\(?1\s*\/\s*3(?![\d.])\)?/g,' 3 ').replace(/(?<![\d.])1\s*\*\s*/g,'').replace(/\*\s*1\s*\)/g,')').replace(/(?<=[\d)A-Za-z]\s*)[+-]\s*0(?![\d.])/g,''));
const subZ=t=>String(t).replace(/(?<=[\d)A-Za-z]\s*)[+-]\s*0(?![\d.])/g,'');
const subP2=t=>String(t).replace(/(\(-?\d+(?:\.\d+)?\)|(?<![\d.])\d+(?:\.\d+)?)\s*\^\s*\(?([23])\)?(?![\d.])/g,(m,a,n)=>n==='2'?a+'*'+a:a+'*'+a+'*'+a);   /* 2² is 2 · 2 */
const subHas0=(line,need)=>subHs(line,need)||subZ(line)!==line&&subHs(subZ(line),need);
const subHs=(line,need)=>{const L=subTk(line);return need.every(n=>{let i=L.findIndex(x=>Math.abs(x-n)<1e-9);if(i<0&&n===.5&&/\/\s*2(?!\d)/.test(line))i=L.indexOf(2);if(i<0&&n>1&&Number.isInteger(Math.sqrt(n))){const k=Math.sqrt(n);if(new RegExp('(?<![\\d.])'+k+'\\s*\\)?\\s*(?:\\^\\s*2|\\*\\s*\\(?-?'+k+')(?![\\d.])').test(line))i=L.indexOf(k)}if(i<0)return false;L.splice(i,1);return true})};
const subEq=(a,b)=>isFinite(a)&&isFinite(b)&&Math.abs(a-b)<=1e-6*Math.max(1,Math.abs(a));
/* f(x) or y = ... in the question: [name, letter, right side] */
const subFs=q=>{const T=subTx(q.html).replace(/[−–]/g,'-').replace(/(\d)\. /g,'$1 ; '),r=[];T.replace(/([A-Za-z])(?:_?\d)?\s*(?:\(\s*([a-z])\s*\))?\s*=\s*([^=;?]*?)(?=\s*(?:;|\?|,(?! ?\d)|\.(?!\d)|=|\b(?:and|with|in|on|is|the|for|Calculate|Plan|Taxi|has|where|which|intersects?|cross(?:es)?|[a-z]:|metres|litres|euros?|if|after|to|gives?|passes|goes|belongs?|for)\b|\((?=[A-Za-z]{1,2} (?:in|and))|$))/g,(m,n,v,ex)=>{ex=ex.trim();const L=subLt(ex);if(L.length===1&&!/[A-Za-z]{3}/.test(ex)&&(L[0]===v||!v)&&n!==L[0])r.push([n+(v?'('+v+')':''),L[0],ex])});return r};
const subIn=(ex,v,x)=>{const X=x<0||/^\(/.test(x)?'('+x+')':String(x);return subNm(ex).replace(new RegExp('(\\d|\\))?\\s*(?<![A-Za-z])'+v+'(?![A-Za-z])','g'),(m,d)=>(d?d+'*':'')+X)};
const subNo=q=>(subTx(q.html).replace(/[−–]/g,'-').match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);
const subPt=q=>{const m=subTx(q.html).replace(/[−–]/g,'-').match(/\(\s*(-?[\d.]+|[a-z])\s*,\s*(-?[\d.]+|[a-z])\s*\)/);return m?[+m[1],+m[2]]:null};
const subLines=q=>subTx(q.steps).split(/;|, (?=so\b|and\b)|\b(?:gives|and|so|or)\b|→|(?<=\d)\. |(?<=π)\. |✓|✗/).map(s=>s.replace(/^\s*(?:so\b|because\b|[A-Z][a-z]+ \d+,[^:=]*:|(?:Gradient|y-intercept|Substitute|Check|Last term|bottom|left|right|midpoints)\b[^:=]*:(?:\s*put[^:]*:)?)\s*/,'').trim()).filter(Boolean);
const subIsN=t=>!subLt(t).length&&!/NN/.test(t),subCalc=l=>{const s=subSd(l.replace(/\((?=[A-Za-z]{3})[^()]*\)/g,''));const i=s.findIndex(t=>subIsN(t)&&subOp(t)&&!/^\(?-?[\d.]+\)?$/.test(t)&&!/^\(?-?\d+\)?\/\(?\d+\)?$/.test(t)&&isFinite(subEv(t,1)));return i<0?'':s[i].replace(/^\((.*)\)$/,(m,x)=>/^[^()]*$/.test(x)?x:m)};
const subAll=q=>subLines(q).map(subCalc).filter(Boolean),subEqs=q=>subLines(q).filter(l=>{const s=subSd(l);return s.length>=2&&subLt(s.join(' ')).length===1&&subTk(l).length>1&&!s.some(t=>/NN/.test(t)&&!subLt(t.replace(/NN/g,'')).length&&/^NN$/.test(t))});
const subF0=(q,x)=>{const f=subFs(q)[0];return f&&isFinite(x)?[f[0].replace(/\([a-z]\)/,'('+x+')')+' = '+subIn(f[2],f[1],x)]:[]};
const subY=(q,y)=>{const f=subFs(q)[0];return f&&isFinite(y)?[subNm(f[2])+' = '+y]:[]};
const subVal=(q,n)=>{const m=subTx(q.html).replace(/[−–]/g,'-').match(new RegExp('(?:^|[^A-Za-z])(?:'+n+')\\s*(?:=|is)\\s*(-?[\\d.]*\\d)(?![\\d.]*[A-Za-z(√^*·])(?!\\s*[-+·*/√])'));return m?+m[1]:NaN};
const subYof=q=>{const f=subFs(q)[0];if(!f)return[];const n=f[0].replace(/[()]/g,'\\$&').replace(/^([A-Za-z]).*$/,(m,a)=>a+'(?:\\([a-z]\\))?');let y=subVal(q,n);return subY(q,isNaN(y)&&subPt(q)?subPt(q)[1]:y)};
const subSys=q=>{const T=subTx(/x \+ y|[a-z] [+-] \d*[a-z]/.test(subTx(q.html).replace(/−/g,'-'))?q.html:String(q.steps).replace(/<\/p>|<br>|<\/?div[^>]*>|<p[^>]*>/g,' ; '));return (T.replace(/−/g,'-').match(/-?\s*[\d.]*[a-z]\s*[+-]\s*[\d.]*[a-z]\s*=\s*-?[\d.]*\d/g)||[]).slice(0,2)};
const subBack=q=>{const A=q.ans,e=subSys(q);return e.flatMap(s=>{const L=(s.match(/[a-z]/g)||[]);return L.length<2?[]:[subIn(s.replace(/=.*/,''),L[0],A[0])+' ='+s.split('=')[1],subIn(s.replace(/=.*/,''),L[1],A[1])+' ='+s.split('=')[1]]})};
const subD=q=>{const L=subAll(q);return L.filter(t=>/4\s*\*/.test(t)&&/-/.test(t)).slice(0,1).map(t=>{const s=t.replace(/^\s*\(?(-?\d+(?:\.\d+)?)\)?\s*\^\s*\(?2\)?/,(m,b)=>String(+(b*b).toFixed(6)));return s===t?t:[t,s]})};   /* 16 - 4 * 1 * 6: the square may be worked out in the head */
const subGrow=q=>{const T=subTx(q.html+' ; '+q.steps).replace(/−/g,'-'),m=T.match(/(\d+(?:\.\d+)?)\s*·\s*(\d+(?:\.\d+)?)\^(?:\(?t)/)||(/€\s*([\d.]+) at ([\d.]+)%/.test(T)?[0,RegExp.$1,1+RegExp.$2/100]:null);if(!m)return[];const g=+(+m[2]).toFixed(6);return [m[1]+'*'+g+'^'+q.ans]};
const subPy=q=>{const L=subLines(q).filter(l=>/\d\)*(?:\^2|²)/.test(l)&&/[+]|-/.test(l)&&/=/.test(l)).map(l=>l.split('=').slice(0,2).map(x=>x.trim()).join(' = '));return L.filter(l=>subTk(subNm(l)).length>=2).slice(0,2)};
/* "calculate" with a point or a choice as answer: the calculation goes in the same extra box, but it is called a calculation */
const CALCT=new Set('midpoint rightCircumcentre vertexFromCentroid endpoint circumCentre equalDistanceAxis checkQuotients'.split(' '));
const subW=q=>CALCT.has(String(genName(q)||'').replace(/^X/,''))?'calculation':'substitution';
const subPts=q=>[...subTx(q.html).replace(/[−–]/g,'-').matchAll(/\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/g)].map(m=>[+m[1],+m[2]]);
const subB=n=>n<0?'('+n+')':String(n);
/* the two averages for the midpoint of A and B; an equal coordinate needs no calculation */
const subMid=(A,B,more)=>[0,1].filter(i=>A[i]!==B[i]).map(i=>['('+A[i]+' + '+subB(B[i])+') / 2',...(more?more(i):[])]);
/* a line through (0, b): the y-intercept b may be read off, so no substitution for b and nothing to calculate when the gradient is known */
const readB=q=>{if(!/^X?(?:formulaFromPoints|lineTwoPoints|lineThrough|parallelThrough)$/.test(genName(q)||''))return null;const P=subPts(q),p=/\bparallel\b/.test(q.html)&&P.length>1?null:P.find(p=>p[0]===0);return p?p[1]:null};
const SUBT={};
(o=>Object.keys(o).forEach(k=>k.split(' ').forEach(n=>SUBT[n]=o[k])))({
  'substitute substQuad valueAt tableValue context inverseContext squareArea symmetryLine yIntercept startValue sqrtValue rootValue evalLinear evalQuad fValue powerValue powerTable evalFp substituteTwo completeTable averageCost gradTwoPoints gradientTwoPoints canCalc onLine circleO':'f',
  'makeFormula':'l',
  'midpoint':q=>{const P=subPts(q);return q.type!=='point'||P.length<2?[]:subMid(P[0],P[1])},
  'rightCircumcentre':q=>{const P=subPts(q);return subMid(P[1],P[2])},
  'vertexFromCentroid':q=>{const [K,L,Z]=subPts(q);return [0,1].map(i=>['('+K[i]+' + '+subB(L[i])+') / 2','3 * '+subB(Z[i])+' - '+subB(K[i])+' - '+subB(L[i])])},
  'endpoint':q=>subLines(q).filter(l=>/=\s*0$/.test(l)).slice(0,1),
  'circumCentre':q=>{const [,B,C]=subPts(q),h=B[0]/2;return [[h+'^2 + k^2 = ('+h+' - '+C[0]+')^2 + (k - '+C[1]+')^2',h+'^2 + k^2 = ('+C[0]+' - '+h+')^2 + ('+C[1]+' - k)^2']]},
  'equalDistanceAxis':q=>{const [A,B]=subPts(q),d=(P,s)=>'(x - '+subB(P[0])+')^2 + '+(s?P[1]*P[1]:subB(P[1])+'^2');return [[d(A)+' = '+d(B),d(A,1)+' = '+d(B,1)]]},
  'checkQuotients':q=>{const d=document.createElement('div');d.innerHTML=q.html;const r=[...d.querySelectorAll('tr')].map(t=>[...t.children].slice(1).map(c=>+c.textContent.replace(/[^\d.]/g,''))).pop()||[];return r.slice(1).map((v,i)=>v+' / '+r[i])},
  'triArea rightTriArea areaParallelogram areaKite areaTrapezium cuboidVolume cubeVolume surfaceArea areaRect':'f',
  'circumference':q=>{const v=subNo(q)[0],d=/diameter/.test(q.html);return [[(d?'π*':'2*π*')+v,d?'2*π*'+v/2:'π*'+2*v]]},   /* the diameter is twice the radius: that may be done in the head */
  'circleArea':q=>subAll(q).filter(t=>/π/.test(t)).slice(0,1),   /* π × 10²; halving the diameter may be done in the head or in the same line */
  'perimeterRect':q=>/calculate the perimeter/i.test(subTx(q.html))?subAll(q).slice(0,1):[],   /* back from the perimeter to a side: any right working counts */
  'volPrism volPyramid volCylinder volCone volSphere volHemisphere surfSphere surfCylinder surfCone surfCuboid':q=>subAll(q).filter(t=>/\*|\d[πa-z(]/.test(t)&&subTk(t).length>1),
  'maxHeight bridgeArch vertexPoint vertexAbc maxMin table quadTable howManyOn checkSol checkSolution':'a',
  'yAxisCross':q=>subF0(q,0),
  'factoredVertex maxMinFactored':q=>subAll(q).slice(-1),
  'findA vertexFormFind factoredFind bFromGradientPoint shiftThroughPoint':'e',
  'formulaFromPoints lineTwoPoints':q=>{const p=[...subTx(q.html).replace(/−/g,'-').matchAll(/\((-?[\d.]+), (-?[\d.]+)\)/g)].map(m=>[+m[1],+m[2]]);if(p.length<2)return[];const m=Array.isArray(q.ans)?q.ans[0]:+(subEv(q.ans,1)-subEv(q.ans,0)).toFixed(6);return readB(q)!==null?[subAll(q)[0]]:[subAll(q)[0],p.map(a=>a[1]+' = '+m+'*'+(a[0]<0?'('+a[0]+')':a[0])+'+b')]},
  'parallelThrough':q=>readB(q)!==null?[]:subEqs(q).slice(0,1),
  'lineThrough':q=>{if(readB(q)!==null)return [];const p=subPt(q),m=subEv(q.ans,1)-subEv(q.ans,0);return p?[p[1]+' = '+m+'*'+(p[0]<0?'('+p[0]+')':p[0])+'+b']:[]},
  'fahrenheit':q=>subF0(q,subVal(q,'F')),
  'onGraph':q=>q.type==='num'?subEqs(q).slice(0,1):subPt(q)?subF0(q,subPt(q)[0]):[],
  'plotLine':q=>{const T=subTx(q.html).match(/x = (\S+) and x = ([^\s.]+)/);return T&&subOp(subFs(q)[0]?subNm(subFs(q)[0][2]):'')?[T[1],T[2]].map(x=>subF0(q,+x.replace('−','-'))[0]):[]},
  'avgGradient':q=>{const m=subTx(q.html).replace(/−/g,'-').match(/\[(-?[\d.]+), (-?[\d.]+)\]/);return m?[subF0(q,+m[1])[0],subF0(q,+m[2])[0]]:[]},
  'avgSpeed':q=>{const m=subTx(q.html).match(/t = ([\d.]+) and t = ([\d.]*\d)/);return m?[subF0(q,+m[1])[0],subF0(q,+m[2])[0]]:[]},
  'difference':q=>{const m=subTx(q.html).replace(/−/g,'-').match(/[a-z]\((-?[\d.]+)\) - [a-z]\((-?[\d.]+)\)/);return m?[subF0(q,+m[1])[0],subF0(q,+m[2])[0]]:[]},
  'missingCoord':q=>{const p=subPt(q);return p&&isFinite(p[0])?subF0(q,p[0]):subYof(q)},
  'solveFx fSolve solveFromY solveRoot':subYof,
  'xIntercept xIntercepts rationalZero vertexFormZeros factoredZeros tankDrain':q=>subY(q,0),
  'vertexFromZeros':q=>subF0(q,q.ans[0]),
  'axisPoints':q=>q.ans[0]===0?subF0(q,0):subY(q,0),
  'axisIntercepts':q=>{const s=(subTx(q.html).replace(/−/g,'-').match(/-?[\d.]*x\s*[+-]\s*[\d.]*y\s*=\s*-?[\d.]*\d/)||[])[0];if(!s)return[];const v=q.ans[0]===0?'x':'y';return [subIn(s.split('=')[0],v,0)+' ='+s.split('=')[1]]},
  'intersect':q=>{const f=subFs(q);return f.length<2?[]:[subNm(f[0][2])+' = '+subNm(f[1][2]),[subIn(f[0][2],f[0][1],q.ans[0]),subIn(f[1][2],f[1][1],q.ans[0])]]},
  'equalCost':q=>subFs(q).slice(0,2).map(f=>f[0]+' = '+subIn(f[2],f[1],q.ans[0])),
  'eulerEdges':q=>subAll(q).slice(0,1),
  'newFunction':q=>{const l=subLines(q)[0];return [subNm(l).split('=')[1].trim()]},
  'oneSolution':q=>[subNm(subLines(q)[0]).split('=')[1].trim()],
  'discriminant numSolutions intersectCount':subD,
  'abcExact abcRounded abcRearrange parabolaLine':q=>{const L=subAll(q);return [subD(q)[0],L.filter(t=>/√/.test(t)&&/\//.test(t)).slice(0,2)]},
  'substitution':q=>[subEqs(q).filter(l=>/\([^()]*[a-z]/.test(subNm(l))).slice(0,1),subBack(q)],
  'elimination cafePrices':q=>[subBack(q)],
  'tickets':q=>[subEqs(q).filter(l=>/\([^()]*[a-z]/.test(subNm(l))).slice(0,1).concat(subBack(q))],
  'deerYears whenBelow savingsGoal':q=>[subGrow(q)[0]],
  'doublingTime':q=>{const g=subLines(q).map(subNm).join(' ').match(/([\d.]+)\^([\d.]+)/);return g?[[g[1]+'^'+g[2],...subGrow(q)]]:[]},
  'trialRound':q=>[subAll(q).filter(t=>/\^/.test(t))],
  'hypInt findHyp findLeg legInt exactSide rootSides hypotenuse leg rectDiag faceDiag':q=>subPy(q).slice(0,1),
  'isoHeight trapSide rhombusSide apothem spaceDiag twoTriangles isoTrapArea kiteAux areaThenHyp':subPy
});
/* the substitutions that this question needs: each one a list with other ways that are also right */
function subNeed(q){
  if(!q||q.pyth||q.own||q.subs)return q&&q.subs||[];
  const k=String(genName(q)||'').replace(/^X/,''),f=SUBT[k];let r=[];
  if(f)try{r=typeof f==='function'?f(q):f==='a'?subAll(q):f==='f'?subAll(q).slice(0,1):f==='l'?subAll(q).slice(-1):subEqs(q).slice(0,1)}catch(e){r=[]}
  q.subs=(r||[]).map(a=>(Array.isArray(a)?a:[a]).filter(Boolean)).filter(a=>a.length).map(a=>{const alt=a.map(t=>subNm(t).split('=').slice(0,2).map(x=>x.trim()).join(' = '));return {t:alt[0],p:a[0],alt}}).filter(s=>subTk(s.t).length>1||/[a-z].*=.*[a-z]/.test(s.t)||/π/.test(s.t)||/[\^√]/.test(s.t)&&!/=/.test(s.t));
  /* the solution shows the line too */
  const L=subLines(q),miss=q.subs.filter(s=>!L.some(l=>subOK(q,l,s)));
  if(miss.length)q.steps='<p>'+(subW(q)==='calculation'?'Calculation: ':'Substitution: ')+miss.map(s=>subShow(s.p)).join(' &nbsp;and&nbsp; ')+'</p>'+q.steps;
  const rb=readB(q);if(rb!==null&&!/Shorter: the line goes/.test(q.steps))q.steps+='<p>Shorter: the line goes through (0, '+subShow(rb)+'), so you can read off <i>b</i> = '+subShow(rb)+'.</p>';
  if(rb!==null&&q.type==='multi')q.subOpt={alt:subPts(q).map(a=>a[1]+' = '+q.ans[0]+'*'+subB(a[0])+'+b')};   /* filling in a point is still a good step */
  if(fillTable(q))q.subs=[];   /* the solution shows the lines, but the student does not have to */
  return q.subs}
/* does the typed line show substitution s? */
function subOK(q,line,s){
  if(/NN/.test(s.t))line=String(line).replace(/(?<![A-Za-z])[a-z]{2}(?![A-Za-z(])/g,m=>m.toUpperCase());
  const sd=subSd(line);if(!sd.length)return false;
  const num=sd.filter(subIsN).map(t=>subEv(t,1));if(num.some(v=>!isFinite(v))||num.some((v,i)=>i&&Math.abs(v-num[i-1])>Math.max(1e-6,.006*Math.abs(v),subRd(v,num[i-1],sd.join()))))return false;
  if(!q.subKn){const k=new Set(),A=[].concat(q.ans).map(a=>typeof a==='number'?a:subEv(a,0)),add=v=>{if(isFinite(v)){k.add(v);k.add(-v)}};A.forEach(a=>{add(a);add(a*a)});subLines(q).concat(subTx(q.html)).forEach(l=>{subTk(l).forEach(add);subSd(l).filter(subIsN).forEach(t=>add(subEv(t,1)))});[...k].forEach(v=>{if(v>0)add(Math.sqrt(v))});if(q.type==='expr')add(subEv(q.ans,1)-subEv(q.ans,0));q.subKn=[...k]}
  const kn=q.subKn,ax=q.type==='expr'?x=>subEv(q.ans,x):null;
  return s.alt.some(t=>{const subHas=(l,n)=>subHas0(l,n)||!/\^/.test(t)&&subHs(subP2(l),n),S=subSd(t).filter(x=>!/^(?:NN|[A-Za-z])$/.test(x)),need=subNd(S.join(' = ')),n1=S.length===1&&subIsN(S[0])?subEv(S[0],1):NaN,eq=S.length>1,vs=S.length===1&&!subIsN(S[0]);
    if(sd.some(c=>subIsN(c)&&subOp(c)&&subHas(c,need)&&(isFinite(n1)?subEq(subEv(c,1),n1)||subPyV(c,n1)||q.subs&&q.subs.length===1&&typeof q.ans==='number'&&Math.abs(subEv(c,1)-q.ans)<=Math.max(q.tol||0,1e-6*Math.max(1,Math.abs(q.ans))):eq&&kn.some(v=>subEq(v,subEv(c,1))))))return true;
    if(vs&&sd.some(c=>!subIsN(c)&&subHas(c,need)&&([1.3,2.7].every(x=>subEq(subEv(c,x),subEv(S[0],x)))||ax&&[1.3,2.7].every(x=>subEq(subEv(c,x),ax(x))))))return true;
    for(let i=1;i<sd.length;i++){const p=sd[i-1]+' = '+sd[i],L=subLt(p);if(!L.length&&!/NN/.test(p)||!subHas(p,need)||!subOp(sd[i-1])&&!subOp(sd[i]))continue;
      const h=o=>subEq(subEv(sd[i-1],o),subEv(sd[i],o));
      if(L.length===2&&ax&&L.includes('x')&&L.includes('y')&&[1.3,2.7].every(x=>h(k=>k==='y'?ax(x):x)))return true;
      if(L.length<=1||/NN/.test(p)&&L.length===1){if(kn.some(c=>h(c)&&!(h(c+1.1)&&h(c+2.3))))return true}}
    return false})}
/* how far a rounded result may be off: half a unit of its last decimal */
const subRd=(a,b,t)=>{const d=x=>new RegExp('(?<![\\d.])'+String(Math.abs(x)).replace('.','\\.')+'(?![\\d.])').test(t)?(String(x).split('.')[1]||'').length:9,n=Math.min(d(a),d(b));return Number.isInteger(a)&&Number.isInteger(b)||n>8?0:.51*10**-n};
const subPyV=(c,v)=>/√/.test(c)&&v>0&&subEq(subEv(c,1),Math.sqrt(v));
const subShow=t=>esc(String(t).replace(/NN/g,'…').replace(/√\((\d+)\)/g,'√$1').replace(/\*/g,' · ').replace(/\//g,' / ').replace(/\s*=\s*/g,' = ').replace(/([\d)A-Za-z²]|\^\d+)\s*([+-])\s*/g,'$1 $2 ').replace(/-/g,'−').replace(/\s+/g,' ').trim()).replace(/\^\(([^()]*)\)|\^(−?[\d.]+)/g,(m,a,b)=>'<sup>'+(a||b)+'</sup>');
const subBox=q=>!q.two&&q.type!=='num'&&q.type!=='expr'&&q.type!=='proto';
const subWhat=(s,q)=>subW(q)==='calculation'&&!/=/.test(s.t)?'the calculation with the numbers of this question':/=/.test(s.t)&&subLt(s.t).length&&!/^\s*(?:NN|[A-Za-z])\s*=/.test(s.t)?'the equation that you get when you fill in what you know':'the formula again, with the numbers filled in';
function subLabel(q){const W=subW(q),n=q.subs.length,d=q.subs.filter(s=>s.ok).length;return d===n?'✓ You showed the '+W+'. Now give your answer.':W[0].toUpperCase()+W.slice(1)+(n>1?', one line at a time ('+d+' of '+n+' done)'+(q.type==='multi'?'. You can also type a line in the answer box itself, with its result behind it':''):'')+(n>1?'.':':')}
/* the whole calculation in one line, with the value of the answer: 8 × 5 × 9 : 3 shows both substitutions of a pyramid. Every number of the substitutions must be there,
   except a result that is worked out in this line itself. With one substitution the numbers of the question are enough: π × (20 : 2)². */
function subWhole(q,t){
  if(typeof q.ans!=='number'||q.two)return false;
  const ok=v=>Math.abs(v-q.ans)<=Math.max(q.tol||0,1e-6*Math.max(1,Math.abs(q.ans))),sd=subSd(t).filter(subIsN),c=sd.find(subOp),has=n=>subHas0(c,n)||subHs(subP2(c),n);
  if(!c||!sd.every(x=>ok(subEv(x,1))))return false;
  const R=[],need=q.subs.flatMap(s=>{const S=subSd(s.t).filter(subIsN),n=subNd(S.join(' = ')).filter(x=>!R.some(r=>[r,r*r].some(y=>Math.abs(Math.abs(y)-x)<1e-6)));S.forEach(x=>R.push(subEv(x,1)));return n});
  if(q.subs.length>1)return !q.subs.some(s=>/=/.test(s.t)&&!/^NN = /.test(s.t))&&need.length>0&&has(need);
  const Q=[...new Set(subNo({html:String(q.html).replace(/<small>[\s\S]*?<\/small>/g,'').replace(/round[^<]*/gi,'')}).map(Math.abs))];return Q.length>0&&has(Q)}
/* after a right calculation: what is still missing, so that the page never asks for the final number and then refuses it */
function stepNext(q,more){
  const s=subNeed(q).find(x=>!x.ok);if(s)return 'You still have to show the '+subW(q)+': write '+subWhat(s,q)+'.';
  const sm=test?'':workMode(q,''),g=(sm==='enforce'||sm==='trig')&&!q.pyth?stepGap(q):null;
  if(g&&!(q.gapOK||[]).includes(g.n||'last')&&solLines(q).some(l=>!stepLines.some(s=>needKey(s)===needKey(l))))return g.n?'You use '+esc(g.n)+', but where does it come from? Type that calculation too, and then your answer.':'Now type the calculation that gives your answer.';
  return 'Now work it out and type the <b>final number</b>'+(q.pct?', with the <b>% sign</b>':'')+(more||' as your answer.')}
const subNote=q=>!subNeed(q).length?'':'<p class="stepnote"><b>Show the '+subW(q)+'.</b> '+(subBox(q)?(subW(q)==='calculation'?'Type '+(q.subs.length>1?q.subs.length+' calculations, one at a time':'the calculation or the equation that you use')+'. Then give your answer.':'Type '+(q.subs.length>1?'the lines':'the line')+' with the numbers filled in.')+(stepMode(q)==='note'?' Write the rest of your working on paper (in a test you always must).':''):(/^X?(?:abc|solveAbc|parabolaLine)/.test(genName(q)||'')?(/^X?(?:abcRearrange|parabolaLine)$/.test(genName(q))?'Rearrange to … = 0 first. Then type':'Type')+' the quadratic formula with <i>a</i>, <i>b</i> and <i>c</i> filled in, and press Check.':'First type the line with the numbers filled in and press Check.')+(q.two||stepMode(q)==='eq'?'':' Then give your answer.'))+'</p>';
function subHTML(q){if(!subNeed(q).length||!subBox(q))return '';
  return '<div class="subb"><div id="subl" class="stp"></div><label for="sub0" id="subt">'+subLabel(q)+'</label><input type="text" id="sub0" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+subW(q)+'"><div class="subk" id="subk">'+['²','√','·','/','−','(',')'].map(k=>'<button type="button" data-k="'+k+'">'+k+'</button>').join('')+'</div></div>'}
function subWire(){const i=$('#sub0');if(!i)return;document.querySelectorAll('#subk button').forEach(b=>b.onclick=()=>{if(done)return;const s=i.selectionStart,e=i.selectionEnd,k=b.dataset.k;i.value=i.value.slice(0,s)+k+i.value.slice(e);i.focus();i.setSelectionRange(s+k.length,s+k.length)});i.focus()}
function subAsk(q,s,typed){
  if(!typed)askFor={sub:s};if(soft==='kept')return true;
  const n=s.ask=(s.ask||0)+1,many=q.subs.length>1?' You need '+q.subs.length+' of these lines; this is number '+(q.subs.indexOf(s)+1)+'.':'';
  if(test){fb('hint','<b class="h">Show the '+subW(q)+'.</b>Write '+subWhat(s,q)+'.'+many+(typed?'':' Without that line your answer does not count. If you cannot do it, press Check again.'));return true}
  const p=subShow(s.p);if(n>2)hintUsed=true;
  fb('hint','<b class="h">'+(typed?'That is not the '+subW(q)+' yet.':'Show the '+subW(q)+' first.')+'</b>'+(n<2?'Write '+subWhat(s,q)+'.'+many:n===2?'The line looks like this, with a number in every box: <i>'+p.replace(/(<sup>)?[\d.]+/g,(m,a)=>a&&/>[23]$/.test(m)?m:(a||'')+'▢')+'</i>':'This is the line: <i>'+p+'</i>. Look where every number comes from, and type it yourself.'));return true}
/* 8 = -3 x -4 + b: here x is a times sign, although -3x - 4 could also be read as algebra. Only used when the line then shows the substitution. */
const xMin=t=>String(t).replace(/(\d|\))\s*[xX]\s*[-−–]\s*(\d+(?:[.,]\d+)?)(?!\s*[xX])/g,'$1*(-$2)');
/* a question that asks for a point: a line of working in the answer box, such as "x − 9 = 0", "x = 3" or "6x = -12", is a step and never a wrong answer.
   ptStep gives 'ok' (true and it belongs to this question), 'no' (not true) or '' (cannot be checked here) */
const isPt=(q,u)=>q.type!=='point'||typeof u!=='string'||!u.trim()||!E.parsePoint||!!E.parsePoint(u);
function ptStep(q,u){
  if(q.type!=='point'||!E.evalAt)return '';
  const src=subTx(q.steps)+' ; '+subTx(q.html),N=new Set(q.ans),near=(a,b)=>Math.abs(a-b)<=1e-6*Math.max(1,Math.abs(a),Math.abs(b));
  src.replace(/[−–]/g,'-').replace(/(^|[^\d\s)a-z]\s*)-\s*(\d+(?:\.\d+)?)/gi,(m,p,n)=>{N.add(-n);return m}).replace(/\d+(?:\.\d+)?/g,n=>{N.add(+n);return n});
  const T=String(u).replace(/x\s*_?\s*(?:vertex|top)\b/gi,'x').replace(/y\s*_?\s*(?:vertex|top)\b/gi,'y').split(/\s+(?:or|and|so|gives)\s+|;|,(?=\s)/).map(x=>x.trim()).filter(Boolean);if(!T.length)return '';
  let all=true;
  for(const t1 of T){let good=false,num=false;const t0=/=.*[:÷].*=/.test(t1)?t1.replace(/(\d|\))\s*[:÷]\s*(?=[-−(]?\d)/g,'$1/'):t1;   /* y = 10 : 2 = 5 is a division, not the label "y = 10:" */
    for(const t of [t0,xMin(t0)]){let s=subSd(t);const n=s.filter(subIsN);if(n.length&&s.length>1)s=s.filter(x=>subIsN(x)||subLt(x).every(l=>/^[xy]$/i.test(l)));
      const L=subLt(s.join(' ')).filter(l=>/^[xy]$/i.test(l)),vals=n.map(x=>subEv(x,1));if(vals.some(v=>!isFinite(v)))continue;
      if(n.length>1&&vals.some((v,i)=>i&&!near(v,vals[i-1])&&!(/^-?\d+\.\d+$/.test(n[i])&&Math.abs(v-vals[i-1])<=.51*10**-n[i].split('.')[1].length))){num=true;continue}
      if(!L.length){if(n.length&&s.some(subOp)&&[...N].some(k=>near(Math.abs(k),Math.abs(vals[vals.length-1])))){good=true;break}continue}
      if(s.length<2)continue;
      const f=o=>s.slice(1).every((x,i)=>near(subEv(x,o),subEv(s[i],o))),o=L.length>1?[k=>/x/i.test(k)?q.ans[0]:q.ans[1]]:[/x/i.test(L[0])?q.ans[0]:q.ans[1],...N].map(c=>()=>c);
      if(f(k=>/x/i.test(k)?1.37:2.91)&&f(k=>/x/i.test(k)?-2.3:.41))continue;
      if(o.some(f)){good=true;break}}
    if(num&&!good)return 'no';if(!good)all=false}
  return all?'ok':''}
function ptOK(q,u,b,n){const t=String(u).trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();if(b){b.value='';b.focus()}
  fb('hint','<b class="h">✓ Good step.</b>'+(n?'Go on. You still have to show the '+subW(q)+': the line with the numbers filled in.':'Type your next step, and finish with the point, for example <i>(3, −2)</i>.'));return true}
function ptLine(q,u){const r=ptStep(q,u);if(r==='ok')return ptOK(q,u,$('#in0'),0);
  fb('hint',r==='no'?'<b class="h">One = sign is not true.</b>Every = sign must be true. Check that line and type it again.':'<b class="h">That is not a point.</b>Type your answer with two numbers, for example <i>(3, −2)</i>. You can also type a step of your working.');return true}
/* a list of outcomes, such as "HTT, THT, TTH" or "5, 7, 9, 11", is not an answer yet and never a wrong answer */
function isList(q,u){
  if(q.type!=='num'&&q.type!=='expr'||q.two||typeof u!=='string'||/=/.test(u)||/[,;]/.test(String(q.ans)))return false;
  if(/^\s*(?:[HT]{2,6}[\s,;]*(?:and\s+)?)+$/.test(u))return true;
  const w=/\band\b|&/.test(u),p=u.split(/\s*(?:[;,](?=\s)|\band\b|&)\s*/).map(x=>x.trim()).filter(Boolean);
  return p.length>=(w?2:3)&&p.every(x=>x.length<12&&/\d/.test(x)&&!/[A-Za-z]{2}/.test(x))&&!chk(q,p[p.length-1]).ok}
/* true: the message is on the screen; a text: go on with this answer; nothing: go on */
function subGate(q,u){
  const need=subNeed(q);if(!need.length)return;const left=()=>need.filter(s=>!s.ok);if(!left().length&&!q.subOpt&&!($('#sub0')&&$('#sub0').value.trim()))return;
  const xm=t=>{const a=xMin(t);return typeof t==='string'&&!q.two&&a!==t&&!left().some(s=>subOK(q,t,s))&&left().some(s=>subOK(q,a,s))?a:t};u=xm(u);
  const hit=t=>{if(q.two&&/x/i.test(t)&&!twoRight(q,t))return false;if(q.two)t=twoX(t);const h=left().filter(s=>subOK(q,t,s));if(h.length>1&&/^X?(?:formulaFromPoints|lineTwoPoints)$/.test(genName(q)||'')&&!/[A-Za-z]/.test(String(t).replace(/^\s*m\s*=/,'')))h.length=1;   /* the gradient alone does not show the substitution for b */
    if(!h.length)String(t).split(/;|→|,(?=\s)|\bso\b|\band\b/).forEach(x=>left().forEach(s=>{if(subOK(q,x,s))h.push(s)}));
    /* the whole quadratic formula in one line, with 7² − 4 · (−2) · 8 under the root, shows the discriminant too */
    if(q.two&&need.length>1&&/√|sqrt/i.test(t)&&/4\s*\*/.test(need[0].p)&&!/√/.test(need[0].p)&&subHas0(t,subNd(need[0].p)))left().forEach(s=>{if(!h.includes(s))h.push(s)});
    if(left().length>h.length&&subWhole(q,t))left().forEach(s=>{if(!h.includes(s))h.push(s)});
    h.forEach(s=>{s.ok=true});return h.length>0||!!q.subOpt&&subOK(q,t,q.subOpt)};
  if(subBox(q)){
    const b=$('#sub0');if(!b)return;let t=xm(String(cleanAns({...q,type:'num'},b.value.trim()))),got=false;
    const draw=l=>{const d=$('#subl');if(d)d.insertAdjacentHTML('beforeend','<div class="stl"><span class="ci open" aria-label="correct step">○</span><span class="sv">'+(asTyped(l)||subShow(l))+'</span></div>');$('#subt').textContent=subLabel(q)};
    const untrue=t=>{const w=subSd(t).filter(subIsN).map(x=>[x,subEv(x,1)]),i=w.findIndex((x,i)=>i&&Math.abs(x[1]-w[i-1][1])>.51);if(i<1)return false;
      fb('hint','<b class="h">One = sign is not true.</b>'+(asTyped(w[i-1][0])||subShow(w[i-1][0]))+' is '+fmtV(w[i-1][1])+', but '+(asTyped(w[i][0])||subShow(w[i][0]))+' is '+fmtV(w[i][1])+'. Every = sign must be true. Check that line and type it again.');return true};
    if(!t&&q.type==='point'&&!/^\s*\([^()=]*[,;][^()=]*\)\s*$/.test(String(u))&&/[=+*·^²√\/]|\d\s*[-−]/.test(String(u))&&hit(u)){draw(u);$('#in0').value='';u='';got=true}
    if(q.type==='multi'&&left().length&&u.some(v=>/=/.test(v)&&untrue(v)))return true;
    if(q.type==='multi')u.forEach((v,i)=>{if(String(v).trim()&&(left().length||q.subOpt)&&hit(v)){draw(v);got=true;if(q.subOpt&&subOK(q,v,q.subOpt)){const e=$('#in'+i);if(e)e.value='';u[i]=''}}});
    if(t){if(hit(t)){draw(t);b.value='';got=true}else{
      if(left().length&&untrue(t))return true;
      if(left().length&&ptStep(q,t)==='ok')return ptOK(q,t,b,left().length);
      if(left().length)return subAsk(q,left()[0],true);b.value=''}}
    if(!t&&!got&&left().length&&!isPt(q,u)&&ptStep(q,u)==='ok')return ptOK(q,u,$('#in0'),left().length);
    if(left().length){if(got&&(t||q.type!=='multi')){fb('hint','<b class="h">✓ Good step.</b>Now the next '+subW(q)+': '+(need.length-left().length)+' of '+need.length+' done.');b.focus();return true}
      if(test&&left()[0].ask){q.noSub=true;return}
      return subAsk(q,left()[0])}
    if(got&&empty(q,u)){fb('hint','<b class="h">✓ Good step.</b>Now give your answer.');const n=$('#in0');if(n)n.focus();return true}
    return}
  const t=String(u).trim();if(!t)return;const sd=t.split('='),last=sd[sd.length-1].trim(),clear=()=>{const i=$('#in0');i.value='';i.focus();const pv=$('#pv');if(pv)pv.innerHTML=''};
  if(hit(t)){if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();
    if(!left().length&&sd.length>1&&!q.eqStep&&!q.two&&chk(q,last).ok){$('#in0').value=last;return last}
    clear();fb('hint','<b class="h">✓ Good step.</b>You filled in the numbers. '+(left().length?'There is one more substitution to show ('+(need.length-left().length)+' of '+need.length+' done).':'Type your next step, and finish with '+(q.two?'both solutions: x = … or x = …':'the answer.')));return true}
  if(q.two){const p=twoSplit(t.replace(/(\d),(\d)/g,'$1.$2'));if(p.length!==2||p.some(x=>twoVal(x)===null))return;if(test&&left()[0].ask){q.noSub=true;return}return subAsk(q,left()[0])}
  const v=last.replace(/^[A-Za-z]\s*=\s*/,''),fin=q.type==='num'?!isNaN(E.parseNum(v))&&(sd.length<2||chk(q,v).ok||sd.length===2&&/^\s*[A-Za-z]\s*$/.test(sd[0])&&Math.abs(E.parseNum(v)-q.ans)<1e-9):chk(q,v).ok;
  if(!fin)return;
  if(test&&left()[0].ask){q.noSub=true;return}
  return subAsk(q,left()[0])}
/* end of substitution */
/* STEPS: a correct answer includes the steps. needAsk() asks for a missing step, helps a student who is stuck, and never lets the answer count without it.
   In test preparation (testSteps) there is one warning; after that the answer does not count.
   Equations with two solutions (twoOf) have one answer box: first the steps, then both solutions in one line, "x = 3 or x = 5", in either order. */
let probe=null;
const needKey=t=>subLt(t).length+'|'+String(subNm(t)).replace(/\s+/g,'').replace(/√\((\d+)\)/g,'√$1').toLowerCase();
/* lines of the page's own solution that a student could type */
const SOLU=/(\d|\)|π|°|√\d+)\s*(?:cm|mm|km|dm|dam|hm|m|g|kg|mg|L|ml|h|s|min|km\/h|m\/s|euros?|hours?|minutes?|seconds?|routes?|students?|people|tiles|boys|girls|parts|triangles|angles|ways|[a-z]{4,})(?:[²³]|\^[23])?(?: (?:per|for|of|in) [a-z ]+)?\s*$/;
const solLines=q=>{
  const T=subTx(String(q.steps||'').replace(/<tr[^>]*>\s*<t[dh][^>]*>([\s\S]*?)<\/t[dh]>[\s\S]*?<\/tr>/g,' ; $1 ; ').replace(/<\/?table[^>]*>/g,' ; ')).replace(/€\s*/g,'').replace(/(\d+(?:\.\d+)?%) of (?=\d)/g,'$1 × ');
  if(q.two)return T.split(/;|→|\bgives\b|\bso\b/).map(l=>l.replace(/\((?=[^()]*[A-Za-z]{4})[^()]*\)/g,' ').replace(/^.*?[a-z]{3,}[^:=]*:\s*(?=[^:]*=)/,'').replace(/\s*[.,]\s*$/,'').trim()).filter(l=>/x|D\s*=/.test(l)&&/\d/.test(l)&&/=/.test(l)&&!/[A-Za-z]{4,}/.test(l));
  const R=T.split(/;|→|✓|✗|, (?!\d)|\.\s+(?=[A-Z(\d√½⅓¼-])|\.$|\b(?:so|and|then|gives|because)\b/i).map(l=>{
    l=l.replace(/\((?=[^()]*[A-Za-z]{4})[^()]*\)/g,' ').replace(/^.*[A-Za-z]{3,}[^:=]*:\s+(?=[^:]*\d)/,'').replace(/^\s*[a-z ]{1,12}:\s+/i,'');
    let sd=l.split(/\s*[=≈]\s*/).map(x=>{x=x.trim();for(let i=0;i<3;i++)x=x.replace(SOLU,'$1').trim();return x.replace(/^(?:[A-Za-z]{2,}\s+)+(?=[\d√½⅓¼⅔(−-])/,'').trim()}).filter(Boolean);
    const word=x=>/[A-Za-z]{3,}|[A-Za-z]{2,} [A-Za-z]/.test(x.replace(/sin|cos|tan|sqrt|[A-Z]{2,4}/g,''));while(sd.length&&word(sd[0]))sd.shift();const w=sd.findIndex(word);if(w>=0)sd=sd.slice(0,w);
    const v=x=>/[A-Za-z]/.test(x.replace(/sin|cos|tan/g,''))?NaN:subEv(subNm(x),1);if(sd.length>1&&/^[\d.]+$/.test(sd[0])&&isFinite(v(sd[1]))&&Math.abs(v(sd[0])-v(sd[1]))>.01*Math.abs(v(sd[0])))sd.shift();
    return sd.join(' = ').replace(/^[^()]*\)\s*:\s*/,'').replace(/\.$/,'')}).filter((l,i,z)=>z.indexOf(l)===i&&/\d/.test(l)&&l.split('=').some(x=>/[+·×*:÷\/√^²³%−]|sin|cos|tan|\d\s*[-−]\s*\d/.test(x.trim().replace(/^[-−]/,''))||/\d[a-z]|[A-Za-z]\s*[-−+]|^[-−][a-z]$/.test(x.trim())));
  return R.length?R:solX(q)};
/* solutions that give only results: the calculation that they skip, from two numbers of the question or the solution */
const SOLX=new Set('lcmHcfSum frustum volComposite pyramidsCube missingFrac numFracAdd numFracMulDiv'.split(' '));
function solX(q){
  if(q.solX)return q.solX;q.solX=[];if(!SOLX.has(String(genName(q)||'').replace(/^X/,'')))return q.solX;
  const T=(subTx(q.steps)+' ; '+subTx(q.html).replace(/(\d)\((\d+)\)\/\((\d+)\)/g,(m,a,b,c)=>' ('+(+a*+c+ +b)+')/('+c+')')).replace(/⅓/g,' (1)/(3) '),N=[...new Set((T.match(/\(\d+\)\/\(\d+\)|\d+(?:\.\d+)?π?/g)||[]).map(x=>x.replace(/[()]/g,'')))],v=x=>subEv(x.replace('π','*π'),1),A=subEv(String(q.ans),1);
  for(const a of N)for(const b of N)if(a!==b||N.length<3)for(const o of ['−','+','×',':']){const x=v(a),y=v(b),z=o==='−'?x-y:o==='+'?x+y:o==='×'?x*y:x/y;if(Math.abs(z-A)<1e-9&&x!==A&&y!==A&&Math.abs(y)!==1)return q.solX=[a+' '+o+' '+b]}
  return q.solX}
/* ask for a step. k: 'none' (no step yet), 'gap' (g: what is missing) or 'two'. The third time the page shows the line to type over. */
function needAsk(q,k,msg,g){
  if(g&&!solLines(q).some(l=>!stepLines.some(s=>needKey(s)===needKey(l))))return 'pass';   /* every line of the page's own solution is there */
  if(probe){probe.ask=true;return}
  askFor={n:g&&g.n};if(soft==='kept')return;
  const n=q.asked=(q.asked||0)+1;
  if(n<3){fb('hint',msg);return}
  const L=solLines(q).filter(l=>!stepLines.some(s=>needKey(s)===needKey(l))),has=(l,x)=>l.split(/[=≈]/).slice(1).some(p=>plainNums(p).some(m=>nearNum(m,parseFloat(x))||nearNum(String(x),parseFloat(m))));
  const l=q.two?twoShow(q):g&&g.n?L.find(x=>has(x,g.n))||L[0]:g?L.slice().reverse().find(x=>has(x,q.ans))||L[L.length-1]:k==='pyth'?L.find(x=>!/sin|cos|tan/.test(x)&&/√|²|\^2/.test(x)):k==='trig'?L.find(x=>/sin|cos|tan/.test(x)):L.find(x=>subCalc(x)||/=/.test(x))||L[0];
  if(!l){$('#sol').style.display='';fb('hint',msg+' If you do not know how, press <b>Show solution</b> and try the next question.');return}
  hintUsed=true;q.shown=l;q.shownFor=g?(g.n||'last'):k;
  fb('hint',msg.replace(/<\/b>[\s\S]*$/,'</b>')+'This is the line: <i>'+subShow(l)+'</i>. Look where every number comes from, and type it yourself.'+(g?' After that, type your answer again.':''))}
/* the line that the page showed, typed over */
function shownStep(q,u){
  if(!q.shown||typeof u!=='string')return false;const f=t=>needKey(t).replace(/^\d+\|/,''),a=f(u),b=f(q.shown);
  if(a!==b&&a!==b.split('=').slice(0,2).join('=')&&!(a.length>2&&/[+*\/^√(-]/.test(a.slice(1))&&b.split('=').includes(a)))return false;
  if(q.pyth){if(/sin|cos|tan/.test(u))q.trOk=true;else q.pyOk=true}
  if(stepLines.indexOf(u.trim())<0)stepLines.push(u.trim());(q.gapOK=q.gapOK||[]).push(q.shownFor);q.shown=null;drawSteps();
  const i=$('#in0');i.value='';i.focus();const pv=$('#pv');if(pv)pv.innerHTML='';fb('hint','<b class="h">✓ Good step.</b>Type your next step, and finish with the answer.');return true}
/* a calculation that is right but not worked out, such as (3 × 1)/(8 × 10), is a step and not the answer */
function unfinished(q,u){
  if(q.type!=='expr'||typeof u!=='string'||/10\s*\^/.test(u))return false;const a=String(q.ans),t=supN(u).replace(/[−–—]/g,'-').replace(/^\s*\(([^()]*)\)\s*$/,'$1').trim();
  if(/^-?\s*\d+(?:\s*\/\s*\d+)?$/.test(a))return /[*×·:÷^√]|\d\s*[xX]\s*\d|\)\s*\(|\d\s*[+-]\s*\(?-?\d|\/[^\/]*\//.test(t);
  return !/\d\s*[*×·]\s*\d/.test(a)&&/\d\s*[*×·]\s*\d/.test(t)}
/* 5 x 7/7 x 8 typed for (5 x 7)/(7 x 8) */
function bracketHint(q,u){
  if(q.type!=='expr'&&q.type!=='num'||typeof u!=='string')return false;const m=u.replace(/\s+/g,'').match(/^(-?\d+[x×*·]\d+)\/(\d+[x×*·]\d+)$/i);if(!m)return false;
  const e=x=>{try{return E.evalNum(x.replace(/[x×·]/gi,'*'))}catch(z){return NaN}};let a=NaN;try{a=E.evalNum(String(q.ans))}catch(z){}
  if(Math.abs(e(m[1])/e(m[2])-a)>1e-9)return false;
  fb('hint','<b class="h">Put brackets around the top and the bottom.</b>Type <i>('+esc(m[1])+')/('+esc(m[2])+')</i>. Without brackets it means something else.');return true}
/* test preparation: the steps are read as in practice, but a missing step is asked for only once */
function testSteps(q,u){
  if(q.noSub)q.warned=true;
  const T=test,p=probe={};test=null;$('#fb').innerHTML='';let e0=null;try{checkOne()}catch(e){e0=e}finally{test=T;probe=null}if(e0)throw e0;
  const eqn=!q.two&&(/=/.test(u)||q.type==='num'&&isNaN(E.parseNum(u))),line=()=>{fb('hint','<b class="h">I cannot use that line.</b>Check it and type it again, or type only your answer.')};
  if('final' in p){if(eqn&&!chk(q,p.final).ok)return line();return testCheck(q,p.final)}
  const bare=q.two?p.two:u.split('=').pop().replace(/≈/g,'').trim(),isFin=q.two?!!p.two:p.ask||chk(q,bare).ok||!eqn&&q.type==='num'&&!isNaN(E.parseNum(bare));
  if(!isFin||/^\s*✓/.test($('#fb').textContent))return;
  if(eqn&&!chk(q,bare).ok)return line();
  if(!chk(q,bare).ok&&!p.ask)return testCheck(q,bare);
  if(!chk(q,bare).ok||q.warned){if(chk(q,bare).ok)q.noWork=true;return testCheck(q,bare)}
  askFor={};if(soft)return;q.warned=true;fb('hint','<b class="h">Show your steps.</b>A step is missing. Type your working, one line at a time, and then your answer. Without the steps your answer does not count. If you cannot do it, press Check again.')}

/* ---------- two solutions ---------- */
const TWOANS=q=>q.ans.map(fmtN2).join(' or ');const fmtN2=x=>'x = '+String(Math.round(x*1e6)/1e6).replace('-','−');
function twoOf(q){
  if(!q||q.type!=='multi'||!q.fields||q.fields.length!==2||!/^small/.test(plain(q.fields[0]).trim())||!/^larg/.test(plain(q.fields[1]).trim()))return false;
  if(!q.two){q.two=true;q.html=String(q.html).replace(/<p[^>]*>\s*<\/p>/g,'')}
  return true}
{const at=E.answerText;E.answerText=q=>twoOf(q)?q.ans.map(a=>fmtN2(a).replace(/= /,q.tol>1e-6?'≈ ':'= ')).join(' or '):at(q)}
const TWONOTE='<p class="stepnote"><b>Show your steps.</b> Type each step and press Check. This equation has two solutions: finish with both in one line, for example <i>x = 3 or x = 5</i>. The order does not matter.</p>';
const twoG=(L,R)=>x=>subEv(L,x)-subEv(R,x);
/* the equation of the question, the exact solutions */
function twoEq(q){
  if(q.eq2)return q.eq2;const c=[],near=(g,a)=>{const h=Math.max(1e-3,Math.abs(a)*1e-3,q.tol||0);const d=Math.abs(g(a+h)-g(a-h));return Math.abs(g(a))<=Math.max(1e-7,d*1.01)&&d>0};
  [q.html,q.steps].forEach(h=>subTx(h).replace(/\?/g,' ').split(/;|:|, |\.(?!\d)|\bor\b|\band\b/).forEach(s=>{const m=s.replace(/[−–]/g,'-').match(/[-\dx(√][-\d.x()^√+*\/·×²³⁴⁵⁶ ]*=[-\d.x()^√+*\/·×²³⁴⁵⁶ ]+/g);(m||[]).forEach(t=>c.push(t))}));
  for(const t of c){const s=subSd(twoX(t));if(s.length!==2||!/x/.test(t))continue;const g=twoG(s[0],s[1]);if(!q.ans.every(a=>isFinite(g(a))&&near(g,a)))continue;
    const r=q.ans.map(a=>{let x=a;for(let i=0;i<25;i++){const h=1e-6*Math.max(1,Math.abs(x)),d=(g(x+h)-g(x-h))/(2*h);if(!d)break;const n=x-g(x)/d;if(!isFinite(n)||Math.abs(n-a)>.1)break;x=n}return Math.abs(x-a)<1e-7?a:x});
    return q.eq2={L:s[0],R:s[1],r,t}}
  return q.eq2={r:q.ans.slice(),t:''}}
/* key line: a product that is 0, a square (or another power) that is a number, or "… or …" with two easy equations */
function twoKey(t){
  const s=subSd(twoX(t));if(s.length!==2)return '';for(const [a,b] of [[s[0],s[1]],[s[1],s[0]]]){if(!subIsN(b)||!/x/i.test(a))continue;
    const z=a.replace(/\s+/g,'').replace(/(?<=[\dx)])(?=\()|(?<=\))(?=[x\d])/gi,'*');let d=0,top=[''],plus=false;for(const c of z){if(c==='(')d++;if(c===')')d--;if(!d&&/[+-]/.test(c)&&top.join('')!=='')plus=true;if(!d&&c==='*')top.push('');else top[top.length-1]+=c}
    if(plus)continue;const f=top.filter(x=>/x/i.test(x));
    if(Math.abs(subEv(b,1))<1e-12&&f.length>1)return 'product';
    if(f.length===1&&/^-?\d*(?:x|\([^()]*x[^()]*\))\^\(?\d+\)?$/i.test(f[0]))return /\(/.test(f[0])?'square':'power'}
  return ''}
const twoX=t=>String(t).replace(/(\d)\s*x\s*(?=\([^()]*x)/gi,'$1*x*');   /* 2x(x − 7): here the first x is not a times sign */
const twoSplit=t=>twoX(t).replace(/≈/g,'=').replace(/\^\s*\(?([2-9])\)?\s*√/g,(m,n)=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+n]+'√').replace(/\bx\s*_?\s*[12₁₂]\s*=/gi,'x =').trim().replace(/\.$/,'').split(/\s+(?:or|of|and|v)\s+|(?<=\d)\s+(?=x\s*=)|\s*(?:∨|;|,(?=\s))\s*/i).flatMap(p=>/±|\+\s*\/\s*-/.test(p)?[p.replace(/±|\+\s*\/\s*-/,'-'),p.replace(/±|\+\s*\/\s*-/,'+')]:[p]).map(p=>p.replace(/=\s*\+/,'= ').trim()).filter(Boolean);
const twoVal=p=>{const v=p.replace(/^\s*x\s*=\s*/i,'').replace(/\s*=\s*x\s*$/i,'').replace(/[−–—]/g,'-').trim();return /^-?\s*\d+(?:[.,]\d+)?$|^-?\s*(?:\d+\s+)?\d+\s*\/\s*\d+$|^-?\s*[.,]\d+$/.test(v)?v.replace(/^-\s+/,'-'):null};
/* is this typed line true for this question? '' = no, 'one' = right for only one solution, 'all' = right */
function twoRight(q,t){
  const r=twoEq(q).r,ps=twoSplit(t),hit=r.map(()=>false);let any=true;
  for(const p of ps){const s=subSd(p);if(s.length<2||!s.some(x=>/x/i.test(x)))return '';
    const dec=(p.match(/\.\d+/g)||[]).reduce((m,x)=>Math.max(m,x.length-1),0),tol=dec?.51*10**-dec:0,f=x=>Math.max(...s.slice(1).map((y,i)=>Math.abs(subEv(y,x)-subEv(s[i],x)))),ok=r.map(x=>{const e=f(x);return isFinite(e)&&e<=Math.max(tol,1e-6*Math.max(1,Math.abs(subEv(s[0],x))))});
    if([1.1,2.3].every(d=>f(r[0]+d)<1e-9))return '';ok.forEach((o,i)=>{if(o)hit[i]=true});if(!ok.some(Boolean))any=false}
  const res=any?hit.every(Boolean)?'all':'one':'',rt=String(t).replace(/(?<![\d.)x])\s*([3-9])\s*√/gi,(m,n)=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+n]+'√');return res||rt===String(t)?res:twoRight(q,rt)}
/* what must be shown before the solutions: '' nothing, 'any' a key line, 'or' the line with "or", 'square' completing the square */
function twoNeed(q){
  const g=String(genName(q)||'').replace(/^X/,'');if(/^abc|^solveAbc|^parabolaLine/.test(g)&&q.subs&&q.subs.length)return '';
  if(/^(csSolve|completeSquare)$/.test(g))return 'square';const k=twoKey(twoEq(q).t);
  if(k==='product')return '';if(k==='power')return q.ans.every(Number.isInteger)&&/^\s*x\s*\^\s*\d+\s*$/.test(twoEq(q).L)?'':'or';if(k==='square')return 'or';return 'any'}
function twoHas(q){
  const n=twoNeed(q),L=stepLines.filter(t=>twoRight(q,t)==='all'),or=L.some(t=>twoSplit(t).length>1);
  return !n||or&&n!=='square'||n==='any'&&L.some(t=>twoKey(t))||n==='square'&&L.some(t=>twoKey(t)==='square')||(q.gapOK||[]).includes('two')}
/* the line to show to a student who is stuck */
function twoShow(q){
  const n=twoNeed(q),L=solLines(q).filter(t=>twoRight(q,t)==='all'),nt=t=>twoSplit(t).some(p=>twoVal(p)===null),r=twoEq(q).r;
  const l=n==='or'?L.find(t=>twoSplit(t).length>1&&nt(t)):L.find(t=>twoKey(t)&&(n!=='square'||twoKey(t)==='square'));if(l)return l;
  const p=+((r[0]+r[1])/2).toFixed(6),d=+(((r[1]-r[0])/2)**2).toFixed(4),b=p?'x '+(p<0?'+ '+-p:'- '+p):'x',e=twoEq(q),m=e.L&&subNm(e.L).match(/^\(?([^()]*)\)?\^\(?(\d+)\)?$/);
  if(n!=='or')return (p?'('+b+')':'x')+'^2 = '+d;
  if(m&&subIsN(e.R)){const c=subEv(e.R,1),rt=Math.pow(c,1/+m[2]),w=Math.abs(rt-Math.round(rt))<1e-9?String(Math.round(rt)):+m[2]===2?'√'+e.R:'';if(w)return m[1].trim()+' = -'+w+' or '+m[1].trim()+' = '+w}
  const h=Math.sqrt(d);return b+' = '+(Number.isInteger(h)?-h:'-√'+d)+' or '+b+' = '+(Number.isInteger(h)?h:'√'+d)}
/* true: the message is on the screen; an array: both solutions, smallest first */
function twoGate(q,u){
  const t=String(u).trim(),say=(h,x)=>{fb('hint','<b class="h">'+h+'</b>'+x);return true};if(!t)return say('Type a step','or both solutions, for example <i>x = 3 or x = 5</i>.');
  const good=(x,h)=>{if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();const i=$('#in0');i.value='';i.focus();return say(h||'✓ Good step.',x||'Type your next step, and finish with both solutions: x = … or x = …')};
  const ps=twoSplit(t.replace(/(\d),(\d)/g,'$1.$2')),vs=ps.map(twoVal),e=twoEq(q);
  if(ps.length===2&&vs.every(v=>v!==null)){const f=vs.slice().sort((a,b)=>E.parseNum(a)-E.parseNum(b));if(probe)probe.two=f;
    if(!twoHas(q)){needAsk(q,'two',twoNeed(q)==='square'?'<b class="h">One step is missing.</b>Complete the square first: write the equation as <i>(x + …)² = …</i> or <i>(x − …)² = …</i>.':twoNeed(q)==='or'?'<b class="h">Show your working first.</b>Take the root on both sides. Type two equations with <i>or</i> between them, for example <i>x − 1 = −3 or x − 1 = 3</i>.':'<b class="h">'+(stepLines.length?'One step is missing.':'Show your working first.')+'</b>How do you get to the solutions? Type the line with the factors, for example <i>(x + 2)(x − 5) = 0</i>, or another line that gives the two solutions.');return true}
    return f}
  if(ps.length===1&&vs[0]!==null){const v=E.parseNum(vs[0]);return q.ans.some(a=>Math.abs(a-v)<=(q.tol||1e-9))?say('That is one of the two solutions.','Type both in one line: x = … or x = …'):say('This equation has two solutions.','Type both in one line: x = … or x = …')}
  const nk=x=>subNm(x).replace(/\s+/g,'').toLowerCase();
  if(e.t&&nk(e.t)===nk(t)&&subTx(q.html).replace(/[−–]/g,'-').replace(/\s+/g,'').includes(e.t.replace(/\s+/g,'')))return say('That is the question itself.','Type the next line of your working.');
  const abc=t.replace(/[−–]/g,'-').replace(/\band\b/g,',').match(/^\s*a\s*=\s*(-?[\d.]+)\s*[,;]?\s*b\s*=\s*(-?[\d.]+)\s*[,;]?\s*c\s*=\s*(-?[\d.]+)\s*$/i);
  if(abc){const [a,b,c]=abc.slice(1).map(Number);return e.r.every(x=>Math.abs(a*x*x+b*x+c)<1e-5*Math.max(1,Math.abs(b*x)))&&a?good('Now calculate the discriminant.'):say('That is not right.','Make one side 0 first. Then read a, b and c, with their minus signs.')}
  if(!/x/i.test(subSd(t).join(' '))){   /* only numbers: a discriminant, or trying two factors */
    const N=ps.map(p=>subSd(p.replace(/^\s*√?\s*D\s*=/i,'')).map(z=>subEv(z,1)));if(N.some(v=>!v.length||v.some(z=>!isFinite(z))))return say('I cannot read this line.','Type an equation, for example <i>(x + 2)(x − 5) = 0</i>.');
    if(N.some(v=>v.some((z,i)=>i&&Math.abs(z-v[i-1])>.006*Math.max(1,Math.abs(z)))))return say('One = sign is not true.','Check your calculation and type the line again.');
    if(/^\s*D\s*=/i.test(t)&&q.subs&&q.subs[0]){const D=subEv(subSd(q.subs[0].t).filter(subIsN)[0]||'',1);if(isFinite(D)&&Math.abs(D-N[0][0])>1e-6)return say('That is not the discriminant.','D = b² − 4ac. Check your minus signs.')}
    return good()}
  const k=twoRight(q,t);
  if(k==='all')return good();
  if(k==='one')return say('That is right for one solution.','This equation has two solutions. Write both equations in one line, with <i>or</i> between them.');
  return say('That line is not right.','Check that you did the same thing on both sides, and check your minus signs. Then type the line again.')}
/* end of steps */
/* units behind a number: cm, cm², cm^2, cm2, dm³, L, km/h ... [what it measures, how big it is] */
const UNL={mm:.001,cm:.01,dm:.1,m:1,dam:10,hm:100,km:1000},UNO={L:['L3',.001],l:['L3',.001],dl:['L3',1e-4],cl:['L3',1e-5],ml:['L3',1e-6],kg:['M',1000],g:['M',1],mg:['M',.001],'km/h':['V',1/3.6],'m/s':['V',1]};
const UNR='(?:km\\/h|m\\/s|(?:mm|cm|dm|dam|hm|km|m)(?:\\s?(?:²|³|\\^\\s?[23])|[23](?![\\d.]))?|kg|mg|g|ml|cl|dl|[lL])(?![A-Za-z²³^/])';
const unOf=t=>{t=t.replace(/[\s^]/g,'').replace('²','2').replace('³','3');if(UNO[t])return [...UNO[t],t];const m=t.match(/^([a-z]+)([23]?)$/),n=+(m&&m[2]||1);return m&&UNL[m[1]]?['L'+n,UNL[m[1]]**n,m[1]+(n===2?'²':n===3?'³':'')]:null};
/* the unit that the answer must have: from "in cm²" or "how many litres" in the question, or behind the answer in the solution */
function unitWant(q){
  if(q.unW!==undefined)return q.unW;if(q.pct||/°$/.test(E.answerText(q)))return q.unW=null;const H=plain(q.html).replace(/\[figure\]/g,' '),S=plain(q.steps).replace(/(\d)\s(?=\d{3}(?!\d))/g,'$1'),a=q.type==='num'?String(q.ans).replace('.','\\.'):'π';
  const word=/how many litres|in litres/i.test(H)?'L':null,I=[...H.matchAll(new RegExp('(?:\\bin|[Hh]ow many)\\s+('+UNR+')','g'))].pop(),B=[...S.matchAll(new RegExp((a==='π'?'':'(?<![\\d.])')+a+'\\s*('+UNR+')','g'))].pop();
  return q.unW=word?unOf(word):I?unOf(I[1]):B&&!/how many/i.test(H)?unOf(B[1]):null}
/* takes the units out of a typed line. Gives the line, or true when the unit is wrong and the page has said so. */
function unitOut(q,u){
  const T=plain(q.html)+' '+plain(q.steps);if(!new RegExp('\\d(?: |(?=[a-z]{2}|L))'+UNR+'|\\bin '+UNR+'|litre').test(T)||/[mglL]/.test(q.eqStep||'')||/<i>[mgl]<\/i>/.test(q.html+q.steps)||/(?:^|[^A-Za-z\d\s])\s*[mgl]\s*[=·+−-]/.test(T))return u;   /* m, g or l can also be a variable */
  const U=[...u.matchAll(new RegExp('(?<=[\\dπ)])\\s*('+UNR+')','g'))];if(!U.length)return u;
  const K=U.map(m=>unOf(m[1])),e=u.match(new RegExp('^(?:.*=)?\\s*([^=]*[\\dπ)])\\s*('+UNR+')\\s*$')),last=e&&unOf(e[2]),w=unitWant(q);
  if(/=/.test(u)&&K.some(k=>k[0]===K[0][0]&&Math.abs(k[1]/K[0][1]-1)>1e-9))return u;   /* 3.5 m = 350 cm */
  const out=u.replace(new RegExp('(?<=[\\dπ)])\\s*'+UNR,'g'),'');
  if(last&&w&&!probe&&(last[0]!==w[0]||Math.abs(last[1]/w[1]-1)>1e-9)){
    const v=e[1].trim(),n=E.parseNum(v),conv=last[0]===w[0]&&q.type==='num'&&Math.abs(n*last[1]/w[1]-q.ans)<=Math.max(q.tol||0,1e-9*Math.abs(q.ans)),L={L1:'A length',L2:'An area',L3:'A volume',V:'A speed',M:'A mass'};
    if(conv||chk(q,v).ok){fb('hint','<b class="h">Check the unit.</b>'+(conv?'That is the same amount, but this answer must be in '+w[2]+'. Change it to '+w[2]+'.':last[0]===w[0]?'Your number is right, but it is in '+w[2]+', not in '+last[2]+'.':'Your number is right, but '+esc(last[2])+' does not fit. '+(L[w[0]]||'This')+' is measured in '+w[2]+' here.'));return true}}
  return out}
/* a probability question that does not ask for a fraction: 0.72 and 72% are as right as 18/25; a rounded decimal gets a message */
function decProb(q,u){
  const t=plain(String(q.html).replace(/<svg[\s\S]*?<\/svg>/g,''));if(!/probab|chance/i.test(t)||/fraction|simpl/i.test(t))return u;
  const m=String(u).replace(/(\d),(\d)/g,'$1.$2').match(/^((?:.*=)?\s*)(\d*\.\d+|\d+(?:\.\d+)?\s*%)\s*$/);if(!m)return u;
  let A;try{A=E.evalNum(String(q.ans))}catch(e){return u}const pc=/%/.test(m[2]),v=parseFloat(m[2])/(pc?100:1),d=(m[2].replace(/[%\s]/g,'').split('.')[1]||'').length+(pc?2:0);
  if(Math.abs(v-A)<1e-9)return m[1]+q.ans;
  if(!test&&Math.abs(v-A)<=.5*Math.pow(10,-d)+1e-9&&d>1){fb('hint','<b class="h">That is rounded.</b>Give the exact answer, as a fraction.');return true}
  return u}
/* √(2² + 3²) or 2 · √13 typed without an = sign, on a question whose answer is a root or a fraction: a step when the solution uses that value */
function bareStep(q,u){
  if(!/√|\^|[²³]|[+*×·]|[\d)]\s*[-−:]\s*[\d(√]/.test(u)||/[=A-Za-z]/.test(String(u).replace(/(\d|\))\s*[xX]\s*(?=[\d(√])/g,'$1*')))return false;
  const fl=t=>supN(String(t)).replace(/[−–—]/g,'-').replace(/[×·]/g,'*').replace(/[÷:]/g,'/').replace(/[\s()]+/g,'');if(fl(u).length>2&&[fl(subTx(q.html)),fl(subTx(q.html)).replace(/√/g,'')].some(x=>x.includes(fl(u))))return false;   /* the calculation of the question itself */
  u=String(u).replace(/(\d+) (\d+\/\d+)/g,'($1+$2)');
  let v,a;try{v=E.evalNum(dv(supN(u)).replace(/[−–—]/g,'-').replace(/(\d|\))\s*[xX×·]\s*(?=[\d(√])/g,'$1*'));a=E.evalNum(String(q.ans))}catch(e){return false}
  if(!isFinite(v)||Math.abs(v-a)<1e-9||chk(q,u).ok||!stepNums(q).concat(partProds(q)).some(n=>Math.abs(Math.abs(v)-n)<=1e-6*Math.max(1,n)))return false;
  const t=String(u).trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();const i=$('#in0');if(i){i.value='';i.focus()}const p=$('#pv');if(p)p.innerHTML='';
  fb('hint','<b class="h">✓ Good step.</b>That is right. Type your next step, and finish with the answer.');return true}
/* FLEXIBLE ANSWERS (29 Dec 2026): a right answer is not refused for the way it is typed. check() below is what the Check button calls;
   checkOne() is the marking itself. cleanAns() takes away harmless extras, partsOf() cuts a line with several steps, keepAns() and tryKept() remember an
   answer while a step is still missing, freeSlip() and slipTest() tell about a typing problem without counting it, rightBtn() is "I think my answer is right".
   soft: 'mid' (a step from the middle of a line) or 'kept' (the remembered answer): then nothing is ever counted as wrong. */
let soft=null,askFor=null;
const TIMEW={second:1,minute:60,hour:3600,day:86400,week:604800},NOTW='(?!(?:or|and|of|sin|cos|tan|sqrt|pi|remainder|rest|rem|plus|minus|times|divided|percent|so|then|thus|gives|therefore)\\b)';
const mathCap=(q,L)=>q.type!=='expr'&&!q.eqStep&&!q.two||new RegExp('(?<![A-Za-z])'+L+'(?![a-z])').test(String(q.ans))||new RegExp('<i>'+L+'</i>|(?<![A-Za-z])'+L+'(?=\\s*[=+\\-−·×*²³()\\d/])|(?<=[A-Z\\d·×*])'+L+'(?![a-z])').test(plain(q.html));
/* 1,200 is 1200 when the question, its solution or its answer has 1200 and not 1.2 */
function bigNum(q,t){
  if(!q._kn){const s=(plain(q.html)+' ; '+plain(q.steps)+' ; '+[].concat(q.ans).join(' ; ')).replace(/(\d)[ \u00a0\u2009\u202f](?=\d{3}(?!\d))/g,'$1');q._kn=new Set((s.match(/\d+(?:\.\d+)?/g)||[]).map(Number))}
  const K=q._kn,big=[...K].some(n=>n>=1000),dec3=[...K].some(n=>/\.\d{3}/.test(String(n)));
  return t.replace(/(?<![\d.,])[1-9]\d{0,2}(?:,\d{3})+(?:\.\d+)?(?![\d,])/g,m=>{const v=+m.replace(/,/g,''),d=+m.replace(',','.');return /,.*,|\./.test(m)||K.has(v)&&(!K.has(d)||q.ans===v||/^\d+,000$/.test(m))||big&&!dec3&&!K.has(d)?m.replace(/,/g,''):m})}
/* a point typed in another way: A(3, -2), (3 | -2), x = 3, y = -2, (3,5; 2), (4, -7/2) */
function cleanPt(q,t){
  let s=t.replace(/[−–—]/g,'-').replace(/\u00a0/g,' ').trim();
  const num=x=>{x=x.trim().replace(/½/,'1/2').replace(',','.');const m=x.match(/^([+-]?)\s*(\d+(?:\.\d+)?|\.\d+)(?:\s*\/\s*(\d+))?$/);return m&&m[3]!=='0'?(m[1]==='-'?-1:1)*m[2]/(m[3]||1):NaN},out=(a,b)=>'('+a+', '+b+')';
  const xy=s.replace(/^\(|\)$/g,'').match(/^([xy])\s*=\s*([^=]+?)\s*(?:[;,&|]|\band\b|\s)\s*([xy])\s*=\s*([^=]+)$/i);
  if(xy&&xy[1].toLowerCase()!==xy[3].toLowerCase()){const a=num(xy[2]),b=num(xy[4]);if(!isNaN(a)&&!isNaN(b)){const p=/x/i.test(xy[1])?out(a,b):out(b,a);return chk(q,p).ok||!ptStep(q,t)?p:t}}
  const m=s.match(/^(?:(?:the\s+)?[A-Za-z]+\s*(?:=|is|:)?\s*)?[(\[]\s*([^()=]+)\s*[)\]]$/)||s.match(/^([^()=]+)$/);if(!m)return t;
  const c=m[1],p=/[;|]/.test(c)?c.split(/[;|]/):/,\s/.test(c)&&c.split(/,\s+/).length===2?c.split(/,\s+/):c.split(',');if(p.length!==2)return t;
  const a=num(p[0]),b=num(p[1]);return isNaN(a)||isNaN(b)?t:out(a,b)}
function cleanAns(q,t0){
  if(typeof t0!=='string'||!t0.trim())return t0;let t=t0.replace(/\u00a0/g,' ').trim();
  t=t.replace(/^(?:(?:so|then|thus|and|my|the|final|correct)\s+)*(?:answers?|solutions?|results?)\s*(?:is|are|=|:)\s*/i,'').replace(/^(?:it|that)\s+is\s+/i,'').replace(/^(?:so|thus|therefore|then)\b[\s,:]*/i,'')
    .replace(/^(?:≈|~|=|about\b|approximately\b|approx\b\.?|around\b|roughly\b)\s*/i,'').replace(/(?<=[\d\w)\]²³°%π⁰¹⁴-⁹])\s*[.,;]+$/,'').trim();
  if(!t)return t0;
  if(q.type==='point')return cleanPt(q,t);
  t=t.replace(/(\d)\s*(?:per\s?cent|percent|procent|pct)\b\.?/gi,'$1%').replace(/([\d)])\s*(?:times|multiplied by)\s*(?=[-(\d√])/gi,'$1 × ').replace(/([\d)])\s*divided by\s*(?=[-(\d√])/gi,'$1 : ').replace(/([\d)])\s*plus\s*(?=[(\d√])/gi,'$1 + ').replace(/([\d)])\s*minus\s*(?=[(\d√])/gi,'$1 - ');
  t=bigNum(q,t);if(/[:÷]/.test(t))t=t.replace(/(?<![\w.)])\((\d+)\)\/\((\d+)\)/g,'($1/$2)');   /* fractions made with the button, in a division */
  const vars=q.type==='expr'?String(q.ans).replace(/sqrt|pi/g,''):q.eqStep||q.two?'x'+(q.eqStep||''):'';
  if(vars||q.type==='expr'){[...new Set(t.match(/[A-Z]/g)||[])].forEach(L=>{const l=L.toLowerCase();if(vars.includes(l)&&!mathCap(q,L))t=t.replace(new RegExp(L+'(?![a-z]{2})','g'),l)})}
  /* a word behind a number: 17 marbles, 12 degrees + 5 degrees. Units such as cm are read by unitOut(). */
  const un=w=>new RegExp('^'+UNR+'$').test(w),own=w=>[...w.replace(/\s/g,'')].every(c=>vars.includes(c));
  if(q.type==='expr'||q.two||q.eqStep)t=t.replace(new RegExp('(?<=[\\w)²³π])\\s+('+NOTW+'[a-z]{3,}(?:\\s+[a-z]+){0,3})$','i'),(m,w)=>own(w)?m:'');
  else if(q.type==='num'||q.type==='multi')t=t.replace(new RegExp('(\\d|[)%²³])\\s*('+NOTW+'[A-Za-z][a-z]{2,}(?:\\s+'+NOTW+'[a-z]{2,}){0,3})\\s*(?=$|[-=+−×*·:÷/),;→]|[xX]\\s*[\\d(])','g'),(m,a,w)=>un(w)||/^litres?$|^liters?$/i.test(w)?m:a);
  return t.trim()||t0}
/* 2 hours where the question asks for minutes */
function timeOff(q,raw){
  if(q.type!=='num')return false;const m=raw.match(/^(.*\d)\s*(second|minute|hour|day|week)s?\.?$/i),w=plain(q.html).match(/(?:how many|\bin)\s+(second|minute|hour|day|week)s\b/i);
  if(!m||!w||m[2].toLowerCase()===w[1].toLowerCase())return false;const v=E.parseNum(cleanAns(q,m[1]).split('=').pop().trim()),k=TIMEW[m[2].toLowerCase()]/TIMEW[w[1].toLowerCase()];
  if(isNaN(v)||Math.abs(v-q.ans)>(q.tol||1e-9)&&Math.abs(v*k-q.ans)>(q.tol||1e-9))return false;
  fb('hint','<b class="h">Check the unit.</b>The question asks for '+w[1].toLowerCase()+'s, and you typed '+m[2].toLowerCase()+'s.');return true}
/* several steps on one line, with ; , so then → or a new line between them. An arrow behind a calculation can also be an = sign: 12 + 5 → 17 */
function partsOf(q,t0){
  const no=[t0];if(!/^(?:num|expr)$/.test(q.type)&&!q.two||!/\d/.test(t0))return no;if(/^\s*a\s*=.*b\s*=.*c\s*=/i.test(t0)||isList(q,t0))return no;
  let t=t0.replace(/->|=>|⇒|⟶/g,'→').replace(/([^=→;,]*[-+*×·:÷/^²³√][^=→;,]*)→\s*([-−]?\(?\d[\d.,]*(?:\)?\/\(?\d+\)?)?[%°]?)\s*(?=$|→|;|,\s|\bso\b|\bthen\b)/g,'$1= $2');
  const P=[];let d=0,s=0;const cut=(i,n)=>{P.push(t.slice(s,i));s=i+n};
  for(let i=0;i<t.length;i++){const c=t[i];if(c==='(')d++;else if(c===')')d--;if(d>0||i<s)continue;
    const w=/^(?:\s+(?:and\s+)?(?:so|then|thus|therefore|gives)\b[\s,:]*|\s*[;→\n]\s*(?:(?:so|then|thus)\b[\s,:]*)?|\s*,\s+(?:(?:and\s+)?(?:so|then|thus|and)\b[\s,:]*)?)/i.exec(t.slice(i));if(w&&w[0]&&i>=s){cut(i,w[0].length);i=s-1}}
  P.push(t.slice(s));const L=P.map(x=>x.trim()).filter(Boolean);if(L.length<2)return [t];
  const op=x=>/=/.test(x)||/[+*×·:÷/^²³√]|\d\s*[-−xX]\s*[\d(]/.test(x);if(!L.every((x,i)=>/\d/.test(x)&&(op(x)||i===L.length-1)))return /→/.test(t)?[t.replace(/→/g,'=')]:no;
  if(q.two&&L.every(x=>twoVal(x)!==null))return no;
  return L}
const stepSaid=()=>/^\s*✓/.test($('#fb').textContent);
const snap=q=>{const k=['asked','shown','shownFor','gapOK','warned','noWork','noSub','pyOk','trOk'],o=k.map(x=>Array.isArray(q[x])?q[x].slice():q[x]),S=(q.subs||[]).map(s=>[s.ok,s.ask]),L=stepLines.slice(),h=hintUsed,c=$('#fb').className,m=$('#fb').innerHTML;
  return ()=>{k.forEach((x,i)=>{if(o[i]===undefined)delete q[x];else q[x]=o[i]});(q.subs||[]).forEach((s,i)=>{if(S[i]){s.ok=S[i][0];s.ask=S[i][1]}});stepLines=L;hintUsed=h;$('#fb').className=c;$('#fb').innerHTML=m;drawSteps()}};
function keepAns(q,t){
  const b=$('#in0');if(!b||q.type==='point'||subNeed(q).length&&subBox(q))return;const c=cleanAns(q,t),v=q.two?c:c.split('=').pop().trim();if(!v||q.type==='num'&&isNaN(E.parseNum(v)))return;
  q.kept=c;b.value='';const p=$('#pv');if(p)p.innerHTML='';b.focus();
  $('#fb').insertAdjacentHTML('beforeend',' <span class="kept">Your answer <b>'+(asTyped(q.two?c:v)||esc(q.two?c:v))+'</b> is remembered. You only have to type what is missing.</span>')}
function tryKept(q){
  const b=$('#in0'),t=q.kept,head=($('#fb').querySelector('b.h')||{}).outerHTML||'<b class="h">✓ Good step.</b>',back=snap(q),sh='<b>'+(asTyped(q.two?t:t.split('=').pop().trim())||esc(t))+'</b>';
  soft='kept';askFor=null;b.value=t;try{checkOne()}finally{var s=soft;soft=null}
  if(done)return;const a=askFor;askFor=null;back();b.value='';b.focus();
  if(a){fb('hint',head+(a.n?'You use '+esc(a.n)+', but where does it come from? Type that calculation too.':a.sub?'You still have to show the '+subW(q)+': write '+subWhat(a.sub,q)+'.':'One step is still missing.')+' Your answer '+sh+' is remembered.');return}
  q.kept=null;if(s==='wrong')fb('hint',head+'Your earlier answer '+sh+' does not fit. Check your calculation, and then type your answer.')}
/* a typing problem: nothing is counted, the student gets the message and can type it again */
const slipOf=(q,u)=>{if(q.type!=='num'&&q.type!=='expr'||typeof u!=='string'||!u.trim()||!E.check)return null;const r=chk(q,u);if(r.ok)return null;if(r.why==='form')return r.msg||'Write it in the form that is asked for.';
  const w=q.type==='expr'&&(u.match(/[A-Za-z]{4,}/g)||[]).some(x=>!/^(?:sqrt|sin|cos|tan)/i.test(x)&&[...x].some(c=>!String(q.ans).includes(c)&&!plain(q.html).replace(/[A-Za-z]{3,}/g,'').includes(c)));
  return r.why==='parse'&&(()=>{if(q.type==='expr')return true;try{E.parse(u,{noVars:true});return false}catch(e){return true}})()||w?'':null};
function slipMsg(q,m,more){fb('hint',m?'<b class="h">Almost: change how you wrote it.</b>'+esc(m)+more:'<b class="h">I cannot read that answer.</b>Check your brackets and symbols, and type only '+(q.type==='num'?'the number':'the answer')+'.'+more)}
function freeSlip(q,u){
  if(soft){if(chk(q,u).ok)return false;soft='wrong';return true}
  const m=slipOf(q,u);if(m===null)return false;q.slips=(q.slips||0)+1;if(q.slips>2)$('#sol').style.display='';slipMsg(q,m,' This does not count as a wrong try.');return true}
function slipTest(q,u){
  if(soft){if(E.grade(q,u)&&!q.noSub&&!q.noWork)return false;soft='wrong';return true}
  const m=q.slips?null:slipOf(q,u);if(m===null)return false;q.slips=1;slipMsg(q,m,' You get this warning once in every question.');return true}
function checkTry(){
  const q=cur,b=$('#in0'),raw=b?b.value:'';if(b&&!probe&&timeOff(q,raw))return;
  askFor=null;const n=stepLines.length,k=(q.subs||[]).filter(s=>s.ok).length;checkOne();if(done||soft)return;
  if(askFor){if(b&&raw.trim())keepAns(q,raw)}
  else if(q.kept&&b&&stepSaid()&&!/Check that it helps/.test($('#fb').textContent)&&(stepLines.length>n||(q.subs||[]).filter(s=>s.ok).length>k))tryKept(q)}
function checkLine(){
  const q=cur,b=$('#in0'),raw=b?b.value:'',nk=t=>needKey(t).replace(/^\d+\|/,''),P=b?q.shown&&nk(raw)===nk(q.shown)?[cleanAns(q,raw)]:partsOf(q,cleanAns(q,raw)):[''];if(P.length<2){if(b&&P[0]!==cleanAns(q,raw))b.value=P[0];return checkTry()}
  const whole=()=>{const back=snap(q);soft='mid';b.value=raw.replace(/->|=>|⇒|⟶|→/g,'=');checkOne();const s=soft;soft=null;if(done||s!=='wrong'&&!askFor&&stepSaid())return true;back();return false};
  for(let i=0;i<P.length;i++){const last=i===P.length-1;b.value=P[i];
    if(last){if(stepSaid()||i)return checkTry()}
    const back=snap(q);soft='mid';askFor=null;checkOne();const s=soft;soft=null;if(done)return;
    if(s==='wrong'||askFor||!stepSaid()){
      if(!i){const c=$('#fb').className,m=$('#fb').innerHTML;back();if(whole())return;$('#fb').className=c;$('#fb').innerHTML=m}
      if(s==='wrong'||askFor){back();fb('hint','<b class="h">I cannot use this part: '+(asTyped(P[i])||esc(P[i]))+'.</b>'+(i?'The part before it is right. ':'')+'Check it and type it again. This does not count as a wrong try.')}
      b.value=P.slice(i).join('; ');b.focus();return}}}
function check(){
  if(done)return;const q=cur,u=userAns(q,true),s=$('#sub0'),t=[s&&s.value.trim(),typeof u==='string'?u:ansText(q,u)].filter(Boolean).join('  |  ');
  checkLine();if(!t)return;
  const f=$('#fb'),h=f.querySelector('b.h'),said=(h?h.textContent:f.textContent).replace(/\s+/g,' ').trim().slice(0,110);(q.typed=q.typed||[]).push({t,m:/^(?:num|expr|multi)$/.test(q.type)||q.two?1:0,said});
  if(!stepSaid()&&!(done&&f.classList.contains('ok'))){q.refused=(q.refused||0)+1;if(done||tries||q.refused>1)rightBtn(q)}else if(done){const m=$('#mr');if(m)m.remove()}}
/* "I think my answer is right": the question and everything that was typed, in one box to take a screenshot of */
function rightBtn(q){
  if($('#mr'))return;$('#fb').insertAdjacentHTML('afterend','<div id="mr"><button type="button" class="btn alt sm" id="mrb">I think my answer is right</button></div>');
  $('#mrb').onclick=()=>rightShow(q)}
function shotHow(){
  const a=navigator.userAgent||'',tch=navigator.maxTouchPoints>1;
  return /iPhone/.test(a)?'press the side button and the volume up button at the same time':/iPad/.test(a)||/Macintosh/.test(a)&&tch?'press the top button and a volume button (or the home button) at the same time':/Android/.test(a)?'press the power button and the volume down button at the same time':/CrOS/.test(a)?'press Ctrl + Shift + the key with the window and lines':/Macintosh/.test(a)?'press Shift + Command + 4 and draw a box around it':/Windows/.test(a)?'press Windows + Shift + S and draw a box around it':'use the screenshot key of your device'}
function rightShow(q){
  autoT&&clearTimeout(autoT);const h1=document.querySelector('header h1'),pg=missPage&&missPage.t||h1&&h1.textContent||document.title,id=[(missPage&&missPage.u||location.pathname).replace(/\/?#.*$/,'').split('/').filter(Boolean).pop()||'',q.sec,genName(q),'level '+(q.lvl||0)].filter(Boolean).join(' · '),d=new Date(),when=todayISO()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  const T=q.typed||[],ans=done?E.answerText(q):'',txt='I think my answer is right\n'+pg+' ('+id+'), '+when+'\nQuestion: '+logTx(q.html)+(q.type==='choice'?'\nChoices: '+q.opts.map(logTx).join(' / '):'')+'\n'+T.map((x,i)=>(i+1)+'. I typed: '+x.t+'\n   The page said: '+x.said).join('\n')+(ans?'\nAnswer of the page: '+plain(ans):'');
  let R=[];try{R=JSON.parse(localStorage.getItem('mp-right')||'[]')}catch(e){}R=R.filter(x=>x.k!==q.mrK);q.mrK=q.mrK||d.getTime();const old=R.slice().reverse();R.push({k:q.mrK,x:txt});try{localStorage.setItem('mp-right',JSON.stringify(R.slice(-20)))}catch(e){}
  $('#mr').innerHTML='<div class="mrhow"><b>Take a screenshot of the box below and send it to your maths teacher.</b> To take one, '+shotHow()+'. Your teacher can then see exactly what you typed. Sending it does not change your score.</div><div class="mrbox"><p class="mrt"><b>I think my answer is right</b><span>'+esc(pg)+' · '+when+'</span></p><div class="q">'+q.html+'</div>'+(q.type==='choice'?'<ul>'+q.opts.map(o=>'<li>'+o+'</li>').join('')+'</ul>':'')+
    '<table class="mrl"><tr><th>I typed</th><th>The page said</th></tr>'+T.slice(-6).map(x=>'<tr><td>'+(x.m&&!/ \| /.test(x.t)&&asTyped(x.t)||logShow(x.t))+'</td><td>'+esc(x.said)+'</td></tr>').join('')+'</table>'+(ans?'<p>Answer of the page: '+ans+'</p>':'')+'<p class="mrid">For the teacher: '+esc(id)+'</p></div><div class="btns"><button type="button" class="btn alt sm" id="mrc">Copy as text</button><button type="button" class="btn alt sm" id="mrx">Close</button></div>'+
    (old.length?'<details class="mrold"><summary>Questions that you saved before ('+old.length+')</summary>'+old.map(x=>'<pre>'+esc(x.x)+'</pre>').join('')+'</details>':'');
  $('#mrx').onclick=()=>{$('#mr').remove();rightBtn(q)};
  $('#mrc').onclick=()=>{const ok=()=>{$('#mrc').textContent='Copied'},alt=()=>{const a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();try{if(document.execCommand('copy'))ok()}catch(e){}a.remove()};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt).then(ok,alt):alt()};
  $('#mr').scrollIntoView({block:'nearest'})}
/* end of flexible answers */
function checkOne(){
  if(done)return;const q=cur;let u=userAns(q),typed='';
  if(typeof u==='string'&&(q.type==='num'||q.type==='expr'))u=u.replace(/≈/g,'=').replace(/(\d)\s*°\s*C(?![a-z])/g,'$1').replace(/(?<![\d.,\/^])[1-9]\d{0,2}(?:[ \u2009\u202f]\d{3})+(?![\d\/])/g,m=>m.replace(/\D/g,'')).replace(/^\s*term\s*(?:number\s*)?\d+\s*=\s*/i,'');   /* 69 : 4 ≈ 17.25, 45 °C, 1 200 and term 13 = 50 */
  if(typeof u==='string'&&(q.type==='num'||q.type==='expr')&&/\d.*=\s*$/.test(u))u=u.replace(/[\s=]+$/,'');   /* "17 + 4 × 7 =" with nothing behind it */
  /* sin(B) = AC / BC = 16/34 = 0.47, where the ratio itself is the answer */
  if(typeof u==='string'&&(q.type==='num'||q.type==='expr')&&!isRatio(q)&&!/°$/.test(E.answerText(q))){const m=u.match(/^\s*(?:sin|cos|tan)\s*\(?\s*(?:∠|<|angle\s*)?\s*[A-Zα-ω]\s*\)?\s*=\s*(.+)$/),r=m&&m[1].replace(/^[A-Z]{2}\s*[\/:÷]\s*[A-Z]{2}\s*=\s*/,'');if(r&&!/[A-Za-z]/.test(r)){typed=u.trim();u=r}}
  if(typeof u==='string'&&(q.type==='num'||q.type==='expr')){u=unitOut(q,u);if(u===true)return}
  if(typeof u==='string'&&q.form==='frac'){u=decProb(q,u);if(u===true)return}
  if(shownStep(q,u))return;
  if(isList(q,u)){fb('hint','<b class="h">That is a list.</b>Use it to find your answer. Then type '+(q.type==='num'?'one number':'the answer itself')+', not the list.');return}
  if(q.type==='num'&&typeof u==='string'){   /* 47 : 5 = 9 remainder 2 */
    const m=u.match(/^\s*(\d+)\s*[:\/÷]\s*(\d+)\s*=\s*(\d+)\s*(?:remainder|rem\.?|rest|r)\s*(\d+)\s*$/i);
    if(m){const ok=+m[1]===m[2]*m[3]+ +m[4]&&+m[4]<+m[2];if(ok){const t=u.trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();const i=$('#in0');i.value='';i.focus()}
      fb('hint',ok?'<b class="h">✓ Good step.</b>That is right. Type your next step, and finish with the answer.':'<b class="h">That division is not right.</b>Check it and type it again.');return}
    const pt=/^\s*\(.*[,;].*\)\s*$/.test(u)&&E.parsePoint&&E.parsePoint(u);
    if(pt&&pt.some(v=>Math.abs(v-q.ans)<1e-9)){fb('hint','<b class="h">That is a point.</b>The answer to this question is one number. Type only that number.');return}}
  /* the formula or the equation of the question, typed again without doing anything with it */
  if(!probe&&!test&&q.type==='num'&&typeof u==='string'&&!stepLines.length&&stepMode(q)!=='eq'&&/=/.test(u)&&/[A-Za-z?]/.test(u)&&/[-−+*×·:÷\/^²³√(]/.test(u)){const nn=t=>supN(String(t)).replace(/[−–—]/g,'-').replace(/[×·]/g,'*').replace(/[÷:]/g,'/').replace(/\s+/g,'');
    if(nn(subTx(q.html)).includes(nn(u))){const s=subNeed(q).find(x=>!x.ok);fb('hint',s?'<b class="h">That is the formula.</b>Now type the line with the numbers filled in.':'<b class="h">That is the question itself.</b>Type the first calculation that you do.');return}}
  if(!probe){const g=subGate(q,u);if(g===true)return;if(g!==undefined)u=g}
  if(test&&(q.two||q.pyth||/^(?:enforce|trig|eq)$/.test(stepMode(q))||(q.type==='num'||q.type==='expr')&&/=/.test(String(u))||q.type==='num'&&isNaN(E.parseNum(u)))&&typeof u==='string'&&u.trim())return testSteps(q,u);
  if(typeof u==='string'&&(q.type==='num'||q.type==='expr'))u=u.replace(/(?<![\d.])([½⅓⅔¼¾])(?=\s*[a-z(√·×*:÷])/gi,(m,c)=>'('+{'½':'1/2','⅓':'1/3','⅔':'2/3','¼':'1/4','¾':'3/4'}[c]+')');
  if(q.two){u=twoGate(q,u);if(u===true)return}
  if(q.pyth&&!test&&typeof u==='string'&&E.evalNum&&!empty(q,u)){const o=solidStep(q,u);if(o===true)return;if(o)u=o}
  if(empty(q,u)){fb('hint','Fill in your answer first.');return}
  if(!isPt(q,u)){ptLine(q,u);return}
  if(q.type==='num'&&typeof u==='string'){const rt=String(q.steps||'').match(/<sup[^>]*>([3-9])<\/sup>(?:<span[^>]*>)?√/);if(rt)u=u.replace(new RegExp('(^|[^\\d.,^)a-z])'+rt[1]+'\\s*√','g'),(m,p)=>p+'⁰¹²³⁴⁵⁶⁷⁸⁹'[+rt[1]]+'√')}   /* "3√49" typed for the cube root of 49 */
  if((q.type==='expr'&&!/=/.test(String(q.ans))||q.type==='num')&&!test&&!q.eqStep&&!q.pyth&&typeof u==='string'&&/=/.test(u)&&E.evalAt){const o=lineStep(q,u);if(o===true)return;if(o)u=o}
  if(q.type==='expr'&&!test&&!q.eqStep&&!q.pyth&&typeof u==='string'&&stepMode(q)==='enforce'&&bareStep(q,u))return;
  if(q.type!=='choice'&&isRatio(q)){const m=String(u).match(/^\s*(?:sin|cos|tan)\s*[αa]?\s*=\s*(.+)$/i);
    if(m&&chk(q,m[1].split('=').pop().trim()).ok)u=m[1].trim();
    else if(m&&subTx(q.html).replace(/[\s()]/g,'').includes(String(u).replace(/[\s()]/g,''))){fb('hint','<b class="h">That is what you know already.</b>Use it in your first calculation.');return}}
  if(q.type!=='choice'&&isRatio(q)&&/=/.test(String(u))&&/sin|cos|tan/i.test(u)&&!chk(q,String(u).split('=').pop()).ok&&ratioLine(q,u)){const t=String(u).trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();const i0=$('#in0');i0.value='';i0.focus();fb('hint','<b class="h">✓ Good step.</b>Type your next step, and finish with the answer.');return}
  if(q.type==='num'&&/<table/.test(q.html)&&/=/.test(String(u))){   /* "x = 5: y = 14" is the answer 14 */
    const m=String(u).match(/^\s*[a-z]\s*=\s*[-−]?\s*[\d.]+\s*[:,;]\s*[a-z]\s*=\s*([-−]?\s*[\d.]+)\s*$/i);if(m)u=m[1].replace(/\s/g,'');
    else if(tabFormula(q,u)){const t=String(u).trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();const i0=$('#in0');i0.value='';i0.focus();fb('hint','<b class="h">✓ Good step.</b>That formula fits the table. Type your next step, and finish with the answer.');return}}
  if(q.type==='num'&&!q.eqStep&&typeof u==='string'&&/=/.test(u)&&relForm(q,u)){const t=u.trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();const i0=$('#in0');i0.value='';i0.focus();fb('hint','<b class="h">✓ Good step.</b>That formula is right. Type your next step, and finish with the answer.');return}
  if(!test&&typeof u==='string'&&E.evalNum&&(workMode(q,u)==='enforce'||q.paper&&q.mid)){const o=ownStep(q,u);if(o===true)return;if(o)u=o}
  if(q.eqStep&&E.evalAt&&typeof u==='string'){
    const ip=()=>{const i0=$('#in0');if(i0){i0.value='';i0.focus()}const pv=$('#pv');if(pv)pv.innerHTML=''};
    if(u.indexOf('=')>=0){const fin=eqFinal(q,u);
      if(fin!==null&&q.eqAt!==undefined&&!chk(q,fin).ok&&Math.abs(E.parseNum(fin)-q.eqAt)<1e-9){const t=u.trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();ip();fb('hint','<b class="h">✓ Good step.</b>'+esc(t)+' is right, but it is not the answer yet. Read again what the question asks, and calculate that.');return}   /* x is the width, and the question asks for the length */
      if(fin!==null){u=fin}
      else if(test){}
      else if(!stepLines.length&&String(q.html).replace(/<[^>]+>/g,'').replace(/−/g,'-').replace(/\s+/g,'').includes(String(u).replace(/−/g,'-').replace(/\s+/g,''))){fb('hint','<b class="h">That is the question itself.</b>Do the same thing on both sides, and type the new equation.');return}
      else if(eqLine(q,u)){const t=String(u).trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();ip();fb('hint','<b class="h">✓ Good step.</b>Both sides are still in balance. Type your next step, and finish with '+q.eqStep+' = …');return}
      else if(eqChain(q,u)){const c=eqChain(q,u),t=String(u).trim(),add=x=>{if(stepLines.indexOf(x)<0)stepLines.push(x)};
        if(c.fin!==undefined){add(c.pre);drawSteps();const i0=$('#in0');if(i0)i0.value=c.fin;u=c.fin}
        else{if(c.ok){add(t);drawSteps();ip()}
          fb('hint',c.ok?'<b class="h">✓ Good step.</b>Both sides are still in balance. Type your next step, and finish with '+q.eqStep+' = …':c.round?'<b class="h">That is rounded.</b>'+esc(c.round)+' is not exact. Type the exact value of '+q.eqStep+', for example as a fraction.':c.num?'<b class="h">That calculation is right.</b>In the balance method every step is an equation. Type the new equation, for example <i>4'+q.eqStep+' = 12</i>.':'<b class="h">One = sign is not true.</b>Every = sign must be true. Check your calculation and type it again.');return}}
      else{fb('hint','<b class="h">That step is not right.</b>Check that you did the same thing on both sides, and that you calculated correctly. Then type the step again.');return}}
    if(!test&&!stepLines.length&&chk(q,u).ok){needAsk(q,'none','<b class="h">Show your working first.</b>Showing your steps is part of a correct answer. Type the first step of the balance method as an equation (for example <i>4'+q.eqStep+' = 12</i>), then work towards '+q.eqStep+' = …');return}
  }
  if(!q.eqStep&&(q.type==='num'||(q.type==='expr'&&E.check&&!/=/.test(String(q.ans))))&&typeof u==='string'&&u.indexOf('=')>0&&E.parse){
    const raw=u.split('=').map(x=>x.trim()).filter(Boolean);
    /* numeric answers: ignore a bare label such as "∠R", "<R", "R" or "angle R", and a trailing ° (so 360-76-86-111=∠R=87° counts) */
    const parts=q.type==='num'?raw.filter(x=>!/^(?:∠|<|angle\s*)?[A-Za-z]{1,4}°?$/i.test(x)).map(x=>x.replace(/°$/,'').trim()):raw;
    if(raw.length>=2&&parts.length>=1){const fin=parts[parts.length-1],pre=parts.slice(0,-1);
      let okPre=false;try{okPre=pre.every(pt=>stepEq(q,pt))}catch(e){}
      if(okPre&&chk(q,fin).ok){if(!test)stepLines.push(...pre);u=fin;const i0=$('#in0');if(i0)i0.value=fin}}}
  if(stepMode(q)==='trig'&&typeof u==='string'){const deg=/°$/.test(E.answerText(q)),ts=deg&&/=/.test(u)?trigStep(q,u):'';
    const ip=()=>{drawSteps();const i0=$('#in0');i0.value='';i0.focus();const pv=$('#pv');if(pv)pv.innerHTML=''},add=t=>{if(stepLines.indexOf(t)<0)stepLines.push(t)};
    if(ts==='ok'){add(String(u).trim());ip();fb('hint','<b class="h">✓ Good step.</b>That ratio is right. Now use the inverse ('+esc(String(u).match(/sin|cos|tan/i)[0].toLowerCase())+'⁻¹ on your calculator) and type the angle.');return}
    if(ts==='bad'){fb('hint','<b class="h">That ratio is not right.</b>Check which side is opposite the angle, which is adjacent and which is the hypotenuse. SOH CAH TOA: sin = O/H, cos = A/H, tan = O/A.');return}
    const w=trigWork(q,u);
    if(w.ok){add(String(u).trim());ip();fb('hint','<b class="h">✓ Good step.</b>'+(/=/.test(u)&&/[a-z]/i.test(String(u).replace(/(\d|\))\s*[xX]\s*(?=[\d(−-])/g,'$1*').replace(/sin|cos|tan/gi,''))&&!/^\s*[A-Za-z∠]{1,3}\s*=/.test(u)?'That equation is right. Now get '+(deg?'the angle':'the unknown')+' on its own.':'That calculation is right. Now work it out, round it, and type the answer.'));return}
    if(w.bad==='eq'){fb('hint','<b class="h">That equation is not right.</b>Check which side is opposite the angle, which is adjacent and which is the hypotenuse. SOH CAH TOA: sin = O/H, cos = A/H, tan = O/A.');return}
    if(w.bad==='calc'){fb('hint','<b class="h">That calculation does not give the right answer.</b>It gives about '+(Math.round(w.v*100)/100)+'. Check the ratio (SOH CAH TOA) and whether you multiply or divide.');return}
    if(w.fin!==undefined){if(!test)w.steps.forEach(add);u=w.fin}
    else if(w.bad===''){fb('hint','<b class="h">I cannot read this step.</b>Write it like <i>sin(60) = x/8</i>, <i>x = 8 · sin(60)</i> or <i>B = cos⁻¹(15/17)</i>. Use one letter for the unknown.');return}
    if(!test&&!stepLines.length&&/^\s*\d[\d.]*\s*[\/:÷]\s*\d[\d.]*\s*$/.test(u)&&/decimal/i.test(plain(q.html))&&chk(q,u).ok){add(typed||String(u).trim());ip();fb('hint','<b class="h">✓ Good step.</b>That ratio is right. Now write it as a decimal, rounded as asked.');return}   /* tan A = 12/9 */
    if(!stepLines.length&&chk(q,u).ok){needAsk(q,'none','<b class="h">Show your working first.</b>Showing your steps is part of a correct answer. Type a step first, for example <i>sin(60) = x/8</i> or <i>x = 8 · sin(60)</i>, then type the rounded answer.');return}
  }
  else if(workMode(q,u)==='enforce'&&q.type==='num'&&!test&&typeof u==='string'&&E.evalAt&&isNaN(E.parseNum(u))&&!(()=>{try{return E.check({type:'expr',ans:String(q.ans),form:'any',noVars:true},u).ok}catch(e){return false}})()){
    const rl=String(u).replace(/÷|:/g,'/').replace(/(\d),(\d)/g,'$1.$2').match(/^\s*(\d+(?:\.\d+)?\s*\/\s*\d+(?:\.\d+)?)\s*=\s*(\d+)\s*$/),rv=rl?E.evalNum(rl[1]):NaN;
    if(rl&&Math.abs(rv-rl[2])>Math.max(.051,q.tol||0)&&Math.abs(rl[2]-q.ans)<1e-9&&!/round|nearest/i.test(plain(q.html))){const [l,r]=String(u).split('=').map(t=>esc(t.trim()));fb('hint','<b class="h">You are close, but the = sign is not true.</b>'+l+' is about '+Math.round(rv*100)/100+', not '+r+'. Type <i>'+l+'</i> as your step, and then your answer.');return}
    const w=trigWork(q,u),add=t=>{if(stepLines.indexOf(t)<0)stepLines.push(t)},ip=()=>{drawSteps();const i0=$('#in0');i0.value='';i0.focus();const pv=$('#pv');if(pv)pv.innerHTML=''};
    if(w.ok){add(String(u).trim());ip();fb('hint','<b class="h">✓ Good step.</b>'+(/=/.test(u)&&/[a-z]/i.test(String(u).replace(/(\d|\))\s*[xX]\s*(?=[\d(−-])/g,'$1*').replace(/sin|cos|tan|sqrt/gi,''))&&!/^\s*[A-Za-z∠]{1,3}\s*=/.test(u)?'That equation is right. Now get the unknown on its own.':'That is right. Type your next step, and finish with the answer.'));return}
    if(w.bad==='eq'){fb('hint','<b class="h">That equation is not right.</b>Check that you used the right numbers and the right rule. Then type the step again.');return}
    if(w.bad==='calc'&&TRY.has(String(genName(q)||'').replace(/^X/,''))&&plainNums(u).some(n=>plainNums(plain(q.html)).includes(n))){add(String(u).trim());ip();fb('hint','<b class="h">✓ That calculation is right.</b>It gives about '+fmtV(Math.round(w.v*100)/100)+'. Compare it with what you need, and try another value or type your answer.');return}
    if(w.bad==='calc'){const fw=/=/.test(u)&&freeWork(u);if(fw&&fw.bad){fb('hint',badMsg(fw));return}fb('hint','<b class="h">That calculation does not lead to the answer.</b>It gives '+(Math.abs(w.v*100-Math.round(w.v*100))<1e-7?'':'about ')+(Math.round(w.v*100)/100)+'. Check it, or put your steps together in one calculation (for example <i>'+(ANGQ(q)?'180 − 35 − 75':'12 : 8 × 16')+'</i>).');return}
    if(w.fin!==undefined){w.steps.forEach(add);u=w.fin}
  }
  else if(q.type==='num'&&!test&&typeof u==='string'&&E.evalNum&&/=/.test(u)&&/°$/.test(E.answerText(q))){const ts=trigStep(q,u);
    if(ts==='ok'){const t=String(u).trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();const i0=$('#in0');i0.value='';i0.focus();const pv=$('#pv');if(pv)pv.innerHTML='';fb('hint','<b class="h">✓ Good step.</b>That ratio is right. Now use the inverse ('+esc(t.match(/sin|cos|tan/i)[0].toLowerCase())+'⁻¹ on your calculator) and type the angle.');return}
    if(ts===''&&/sin|cos|tan/i.test(u)){const c=String(u).replace(/^\s*(?:∠|<|angle\s*)?\s*[A-Za-z]{1,3}\s*=/,'').replace(/[−–—]/g,'-').replace(/[÷:]/g,'/').replace(/(\d),(\d)/g,'$1.$2').trim();let v=NaN;try{v=E.evalNum(c)}catch(e){}
      if(isFinite(v)&&Math.abs(v-q.ans)<=0.051+(q.tol||0)){const t=String(u).trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();const i0=$('#in0');i0.value='';i0.focus();const pv=$('#pv');if(pv)pv.innerHTML='';fb('hint','<b class="h">✓ That calculation is right.</b>Now work it out on your calculator, round it, and type the angle.');return}
      fb('hint','<b class="h">That calculation does not give the right angle.</b>'+(isFinite(v)?'It gives about '+(Math.round(v*10)/10)+'. ':'')+'Check which ratio you need (SOH CAH TOA) and use the inverse: for example <i>B = cos⁻¹(15/17)</i>.');return}
    if(ts==='bad'){fb('hint','<b class="h">That ratio is not right.</b>Check which side is opposite the angle, which is adjacent and which is the hypotenuse. SOH CAH TOA: sin = O/H, cos = A/H, tan = O/A.');return}}
  if(q.type==='num'&&!q.eqStep&&typeof u==='string'&&E.evalNum&&isNaN(E.parseNum(u))&&(()=>{try{E.parse(String(u),{noVars:true});return false}catch(e){return true}})()){
    const w=freeWork(u);
    if(w&&w.bad&&!test){fb('hint',badMsg(w));return}
    if(w&&!w.bad){if(!test)w.pre.forEach(t=>{if(stepLines.indexOf(t)<0)stepLines.push(t)});u=w.fin}
    else{fb('hint','<b class="h">I cannot read this answer.</b>Use numbers and the signs + − × : (you can type <i>x</i> or <i>*</i> for times, <i>:</i> or <i>/</i> for divide). Put a comma between calculations and end with the final number, for example <i>16 : 8 = 2, 12 x 2 = 24</i>.');return}}
  if(q.type==='multi'&&Array.isArray(u)&&E.evalNum){   /* table boxes etc.: each box may hold working, like "x = 2: y = 3 x 2 + 1 = 7" */
    const v2=u.slice();
    for(let i=0;i<u.length;i++){if(!isNaN(E.parseNum(u[i])))continue;
      const w=freeWork(u[i]),nm=q.fields.length>1?'Box '+(i+1)+(q.fields[i]?' ('+esc(plain(q.fields[i]))+')':'')+': ':'';
      if(w&&w.bad){if(test){v2[i]='';continue}fb('hint',badMsg(w).replace('<b class="h">','<b class="h">'+nm));return}
      if(!w||w.fin===null){if(test)continue;fb('hint','<b class="h">'+nm+'I cannot read this answer.</b>Type the number, or your working ending in the number, for example <i>x = 2: y = 3 x 2 + 1 = 7</i> (you can type <i>x</i> or <i>*</i> for times).');return}
      const fx=String(q.fields[i]||'').match(/\b([A-Za-z])\s*=\s*([-−–]?\d+(?:[.,]\d+)?)/);
      if(w.label&&fx&&fx[1].toLowerCase()===w.label.v.toLowerCase()&&Math.abs(E.parseNum(fx[2])-w.label.x)>1e-9){if(test){v2[i]='';continue}fb('hint','<b class="h">'+nm+'this box is for '+esc(fx[1])+' = '+esc(fx[2])+', but your working starts with '+esc(w.label.v)+' = '+fmtV(w.label.x)+'.</b>Check which value goes in which box.');return}
      v2[i]=w.fin}
    u=v2}
  if(unfinished(q,u)&&chk(q,u).ok){const t=String(u).trim();if(stepLines.indexOf(t)<0)stepLines.push(t);drawSteps();const i0=$('#in0');i0.value='';i0.focus();const pv=$('#pv');if(pv)pv.innerHTML='';fb('hint','<b class="h">✓ Good step.</b>Now work it out and type the final answer.');return}
  if(!test&&bracketHint(q,u))return;
  if(test){if(q.type==='num'&&!isNaN(E.parseNum(u))&&stepLines.length<4){const rf=E.check(q,u);if(!rf.ok&&rf.why==='form'){stepLines.push(String(u).trim());drawSteps();fb('hint','<b class="h">✓ Right value.</b>'+esc(rf.msg||'Now finish it.'));const i0=$('#in0');if(i0){i0.value='';i0.focus()}return}}
    if(q.type==='num'&&isNaN(E.parseNum(u))&&E.evalNum&&stepLines.length<4){let vv=NaN;try{vv=E.evalNum(String(u))}catch(e){}if(isFinite(vv)&&Math.abs(vv-q.ans)<=(q.tol||1e-9)+1e-9){stepLines.push(String(u).trim());drawSteps();fb('hint','<b class="h">✓ That calculation is right.</b>'+stepNext(q,(q.tol?', rounded as asked':'')+'.'));const i0=$('#in0');if(i0){i0.value='';i0.focus()}const pv=$('#pv');if(pv)pv.innerHTML='';return}}   /* a right calculation is a step (open circle); the final number is still needed */
    if(q.type==='expr'&&E.check){const r0=E.check(q,u);if(!r0.ok&&r0.why==='form'&&stepLines.length<4){stepLines.push(String(u).trim());drawSteps();fb('hint','<b class="h">✓ Good step.</b>That has the right value, but it is not finished yet. '+(q.needPi?'Work it out to one number times π (for example 180π).':'Work it out and type the final answer'+(r0.msg?' ('+esc(r0.msg).replace(/\.$/,'')+')':'')+'.'));const i0=$('#in0');if(i0){i0.value='';i0.focus()}const pv=$('#pv');if(pv)pv.innerHTML='';return}}return testCheck(q,u)}   /* test preparation: a right but unfinished expression is a step (open circle), not a wrong answer */
  const sm=workMode(q,u);
  const slashCalc=q.type==='num'&&DIVSTEP.has(String(genName(q)||'').replace(/^X/,''))&&/^\s*\d+(?:[.,]\d+)?\s*\/\s*\d+(?:[.,]\d+)?\s*$/.test(String(u));
  if(sm==='enforce'&&q.type==='num'&&!stepLines.length&&!isNaN(E.parseNum(u))&&!slashCalc){needAsk(q,'none','<b class="h">Show your working first.</b>Showing your steps is part of a correct answer. '+stepEx(q));return}
  if((sm==='enforce'||sm==='trig')&&q.type==='num'&&!q.pyth&&stepLines.length&&chk(q,u).ok){const g=stepGap(q);if(g&&!(q.gapOK||[]).includes(g.n||'last')){if(needAsk(q,'gap','<b class="h">One step is missing.</b>'+(g.n?'You use '+esc(g.n)+', but where does it come from? Type that calculation too, and then your answer again.':'Your answer does not follow from your steps yet. Type the calculation that gives your answer.'),g)!=='pass')return}}
  let calcWrong=false;
  if(q.type==='num'&&(isNaN(E.parseNum(u))||slashCalc)&&E.parse){let calc=false;try{E.parse(String(u),{noVars:true});calc=true}catch(e){}
    if(calc){let rr;if(q.tol&&E.evalNum){let vv=NaN;try{vv=E.evalNum(u)}catch(e){}rr={ok:Math.abs(vv-q.ans)<=q.tol}}else rr=E.check({type:'expr',ans:String(q.ans),form:'any',noVars:true},u);
      if(rr.ok){stepLines.push(String(u).trim());drawSteps();fb('hint','<b class="h">✓ That calculation is right.</b>'+stepNext(q));const i0=$('#in0');i0.value='';i0.focus();const pv=$('#pv');if(pv)pv.innerHTML='';return}calcWrong=true}}
  if(q.type==='expr'&&E.check){const r0=E.check(q,u);
    if(r0.ok&&sm==='enforce'&&!stepLines.length&&(/[*×·:]/.test(u)||/^-?\d+(?:\/\d+)?$/.test(String(q.ans))&&/\d\s*[+−-]\s*\d/.test(u))&&!/10\s*\^/.test(u)&&!/[*]/.test(String(q.ans))){stepLines.push(String(u).trim());drawSteps();const i0=$('#in0');i0.value='';i0.focus();fb('hint','<b class="h">✓ Good step.</b>Now work it out and type the final answer.');return}
    if(r0.ok){if(sm==='enforce'&&!stepLines.length){needAsk(q,'none','<b class="h">Show your working first.</b>Showing your steps is part of a correct answer. Type an in-between step first (for example before you simplify or add things up), then type your final answer.');return}}
    else if(r0.why==='form'&&stepLines.length<4){stepLines.push(String(u).trim());drawSteps();fb('hint','<b class="h">✓ Good step.</b>That has the right value, but it is not finished yet. '+(q.needPi?'Work it out to one number times π (for example 180π).':'Now work it out and type the final answer'+(r0.msg?' ('+esc(r0.msg).replace(/\.$/,'')+')':'')+'.'));const i0=$('#in0');i0.value='';i0.focus();const pv=$('#pv');if(pv)pv.innerHTML='';return}}
  if(probe){probe.final=u;return}
  if(!test&&sm==='enforce'&&q.type==='num'&&stepLines.length&&!isNaN(E.parseNum(u))&&!chk(q,u).ok&&/√/.test(plain(String(q.steps||'')))){const v=E.parseNum(u);   /* 176 after 15² − 7²: right, but still the square */
    if(v>0&&Math.abs(Math.sqrt(v)-q.ans)<=trigTol(q)&&plainNums(plain(String(q.steps))).some(n=>+n===v)&&!stepLines.includes(String(u).trim())){stepLines.push(String(u).trim());drawSteps();const i0=$('#in0');i0.value='';i0.focus();fb('hint','<b class="h">✓ Good step.</b>That is the square of the answer. Now take the square root.');return}}
  if(freeSlip(q,u))return;
  const R_=chk(q,u),ok=R_.ok;tries++;
  logAnswer(q,u,ok);
  const S=focus&&focus.miss?{}:st.stat[st.sec]=st.stat[st.sec]||{n:0,ok:0};
  const counts=free===null&&!focus,lift=free!==null&&!focus&&free>=lvl();   /* free practice at or above your level also counts for levelling up */
  if(ok){
    done=true;if(!focus)st.prog[st.sec]=(st.prog[st.sec]||0)+1;S.n++;if(tries===1)S.ok++;
    const w=hintUsed?0.5:tries===1?1:0.75;record(q,w);
    let up='';
    if(tries===1&&!hintUsed){row++;streak+=counts||lift?1:0;wrongRun=0;if(row>st.bestRow)st.bestRow=row;up+=award('first');if(row>=5)up+=award('row5');if(row>=10)up+=award('row10')}else if(tries>1){row=0;if(counts||lift)streak=0}
    if((counts&&!mix||lift)&&streak>=3){streak=0;
      if(lvl()<3){st.lvl[st.sec]=lift?Math.min(3,free+1):lvl()+1;st.best[st.sec]=Math.max(st.best[st.sec]||0,lvl());up+=' <b>Level up: '+LV[lvl()]+'!</b>'+(lvl()===3?' These are challenge questions.':'')+award('up');if(lvl()>=2)up+=award('spicy')}
      else if(!st.done[st.sec]){st.done[st.sec]=true;up+=' <b>Extra spicy completed! ★ Master Mix is now unlocked for this section (see the menu).</b>'+award('mm')}}
    const g=goalOfQ(q);if(g&&goalScore(g).key==='mastered')up+=award('goal');up+=missNote;
    const dg=q.type==='num'&&/°$/.test(E.answerText(q));
    if(stepLines.length&&(q.type==='num'||q.type==='expr'))drawSteps((q.eqStep?q.eqStep+' = ':'')+String(u).trim().replace(/\s*°$/,'')+(dg?'°':''));save();fb('ok','<b class="h">Correct!'+(tries>1?' (second try)':'')+(dg?' The answer is: '+E.answerText(q):'')+'</b>'+q.steps+(up?'<div>'+up+'</div>':''));finish();
    if(st.auto!==false&&!q.construct&&!(q.type==='click'&&q.reveal&&(q.reveal.segs||q.reveal.polys||[]).length)){   /* a drawing in the answer: time to look at it */clearTimeout(autoT);autoT=setTimeout(()=>{if(done&&cur===q&&!test&&!view)next(false)},1000)}
  }else if(tries===1){
    row=0;if(counts||lift)streak=0;
    $('#sol').style.display='';
    fb('no','<b class="h">Not yet. Try again.</b>'+nearMiss(q,u)+(R_.why==='form'?(R_.msg||'That has the right value, but it is not in the form asked for.')+' ':calcWrong?'That calculation does not give the right answer. ':R_.why==='parse'?'I could not read that answer. ':'')+(q.hint?q.hint:''));
  }else{
    done=true;row=0;wrongRun+=counts?1:0;S.n++;record(q,0);let dn='';
    if(counts&&!mix&&wrongRun>=2&&lvl()>0){st.lvl[st.sec]=lvl()-1;wrongRun=0;dn=' <i>Next questions will be a bit easier.</i>'}
    save();fb('no','<b class="h">The answer is: '+E.answerText(q)+'</b>'+q.steps+dn+missNote);finish();
  }
}
/* how far a picture answer is right already */
function nearMiss(q,u){
  if(q.type==='click'&&!q.valid&&!q.example&&!onePt(q)&&Array.isArray(u)&&(q.ans||[]).length>1){const w=document.querySelector('svg.grid[data-cell]')?'squares':'points',A=q.ans.map(String),n=u.filter(p=>A.includes(String(p))).length;
    return n+' of the '+u.length+' '+(u.length===1?w.slice(0,-1):w)+' that you clicked '+(n===1?'is':'are')+' right'+(u.length<A.length?', and there are more to click':'')+'. '}
  if(q.type==='proto'){const d=Math.abs(u-q.target);return d<=8?'Almost: your arm is a few degrees off. ':Math.abs(180-u-q.target)<=5?'You used the other row of numbers. ':''}
  return ''}
function showSolution(){
  if(done||test)return;const q=cur;done=true;row=0;if(!focus)streak=0;
  const S=focus&&focus.miss?{}:st.stat[st.sec]=st.stat[st.sec]||{n:0,ok:0};S.n++;record(q,0);
  attempts.push({a:'(solution shown)',ok:false});
  save();fb('no','<b class="h">Solution — the answer is: '+E.answerText(q)+'</b>'+q.steps+'<p><i>This question does not count as correct. Try the next one.</i></p>'+missNote);finish();
}
function wireProto(){
  const sv=document.querySelector('svg.proto[data-proto]');if(!sv)return;
  if(sv.getBoundingClientRect().width<480)cur.tol=Math.max(cur.tol||1,3);   /* one degree is only 2 pixels on a phone */
  sv.addEventListener('click',ev=>{if(done)return;
    const r=sv.getBoundingClientRect(),W=+sv.dataset.w,H=+sv.dataset.h,cx=+sv.dataset.cx,cy=+sv.dataset.cy,R=+sv.dataset.r;
    const px=(ev.clientX-r.left)*W/r.width,py=(ev.clientY-r.top)*H/r.height;
    let a=Math.atan2(cy-py,px-cx)*180/Math.PI;if(py>cy)a=px>=cx?0:180;a=Math.max(0,Math.min(180,Math.round(a)));protoAngle=a;
    const t=a*Math.PI/180,x2=cx+(R+22)*Math.cos(t),y2=cy-(R+22)*Math.sin(t),xd=cx+R*Math.cos(t),yd=cy-R*Math.sin(t);
    sv.querySelector('.pm').innerHTML='<line x1="'+cx+'" y1="'+cy+'" x2="'+x2+'" y2="'+y2+'" stroke="#223" stroke-width="3" stroke-linecap="round"/><circle cx="'+xd+'" cy="'+yd+'" r="6" fill="#d1471f" stroke="#fff" stroke-width="1.5"/>';
  });
}
function revealQ(q){
  if(q.type==='proto'){const sv=document.querySelector('svg.proto');if(!sv||sv.querySelector('.rev'))return;const cx=+190,cy=188,R=160,t=q.target*Math.PI/180;
    sv.insertAdjacentHTML('beforeend','<g class="rev"><line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+(R+22)*Math.cos(t))+'" y2="'+(cy-(R+22)*Math.sin(t))+'" stroke="#16803c" stroke-width="3" stroke-dasharray="7 4"/><circle cx="'+(cx+R*Math.cos(t))+'" cy="'+(cy-R*Math.sin(t))+'" r="5.5" fill="#16803c" stroke="#fff" stroke-width="1.5"/></g>');return}
  if(q.type!=='click')return;const sv=document.querySelector('svg.grid[data-click]');if(!sv||sv.querySelector('.rev'))return;
  const u=+sv.dataset.u,pad=+sv.dataset.pad,xmin=+sv.dataset.xmin,ymax=+sv.dataset.ymax,X=x=>pad+(x-xmin)*u,Y=y=>pad+(ymax-y)*u;
  const R=q.reveal||{segs:[],pts:q.targets};let h='';
  (R.polys||[]).forEach(v=>{h+='<polygon points="'+v.map(p=>X(p[0])+','+Y(p[1])).join(' ')+'" fill="rgba(22,128,60,.12)" stroke="#16803c" stroke-width="2.2"/>'});
  (R.segs||[]).forEach(g=>{h+='<line x1="'+X(g.a[0])+'" y1="'+Y(g.a[1])+'" x2="'+X(g.b[0])+'" y2="'+Y(g.b[1])+'" stroke="#16803c" stroke-width="'+(g.w||2.2)+'"'+(g.solid?' stroke-linecap="round"':' stroke-dasharray="6 4" opacity=".75"')+'/>'});
  (R.pts||[]).forEach(p=>{h+=sv.dataset.cell?'<rect x="'+(X(p[0])-u/2+1)+'" y="'+(Y(p[1])-u/2+1)+'" width="'+(u-2)+'" height="'+(u-2)+'" fill="#9be0b3" stroke="#16803c" stroke-width="2" opacity=".85"/>':'<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="5" fill="#16803c" stroke="#fff" stroke-width="1.5"/>'});
  (R.texts||[]).forEach(t=>{h+='<text x="'+X(t.x)+'" y="'+(Y(t.y)+5)+'" font-size="14" font-weight="700" text-anchor="middle" fill="#16803c">'+t.t+'</text>'});
  sv.querySelector('.marks').insertAdjacentHTML('beforebegin','<g class="rev">'+h+'</g>');
}
let finT=0;function finish(){finT=Date.now();revealQ(cur);$('#chk').disabled=true;$('#hnt').disabled=true;$('#sol').style.display='none';$('#nxt').style.display='';$('#nxt').focus();document.querySelectorAll('.choice').forEach(b=>b.disabled=true);document.querySelectorAll('#ans input').forEach(i=>i.disabled=true);document.querySelectorAll('#kp button').forEach(i=>i.disabled=true);renderNavSoft();const lp=document.querySelector('details.hl');if(lp){const o=lp.open;lp.outerHTML=logPanel();const n=document.querySelector('details.hl');if(n)n.open=o}}
function renderNavSoft(){const ms=$('#msb');if(!ms!==!st.miss.length)renderNav();else if(ms)ms.querySelector('.s').textContent=missText();if(items().some(s=>st.done[s.id]&&!document.querySelector('#nav .mm')))renderNav();const bars=document.querySelectorAll('#nav .bar i');items().forEach((s,i)=>{if(bars[i])bars[i].style.width=Math.min(GOAL,st.prog[s.id]||0)*100/GOAL+'%'});const sd=document.querySelectorAll('.goals .sd');}

/* ---------- test preparation ---------- */
function startTest(){view=null;free=null;focus=null;test={qs:E.makeTest(),i:0,score:0,log:[]};renderNav();testShow()}
function testShow(){
  const q=cur=test.qs[test.i];done=false;clicked=[];stepLines=[];choiceSel=null;protoAngle=null;hintUsed=false;
  $('#main').innerHTML='<div class="top"><span class="badge l1">Test preparation</span><span class="streak">Question '+(test.i+1)+' of '+test.qs.length+'</span></div>'+qHTML(q)+
   '<div class="btns"><button class="btn" id="chk">Check</button><button class="btn alt" id="nxt" style="display:none">'+(test.i===test.qs.length-1?'See my result':'Next question')+'</button></div><div class="fb" id="fb"></div>';
  wireProto();$('#chk').onclick=check;$('#nxt').onclick=testNext;
  const tmp=document.createElement('button');tmp.id='hnt';tmp.style.display='none';$('.btns').appendChild(tmp);
  document.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{if(done)return;choiceSel=+b.dataset.i;document.querySelectorAll('.choice').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
  document.querySelectorAll('#ans input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check()}}));
  wireExpr();wireGrid();toTop();
}
function testCheck(q,u){
  if(slipTest(q,u))return;
  done=true;const val=E.grade(q,u),ok=val&&!q.noSub&&!q.noWork;if(ok)test.score++;revealQ(q);record(q,ok?1:0);save();
  test.log.push({q,ok,u});
  fb(ok?'ok':'no',ok?'<b class="h">Correct</b>'+(q.construct?q.steps:''):'<b class="h">'+(val?'Your answer is right, but you did not show '+(q.noSub?'the '+subW(q):'the steps')+', so it does not count.':'Not correct. The answer is: '+E.answerText(q))+'</b>'+q.steps);
  $('#chk').disabled=true;document.querySelectorAll('.choice').forEach(b=>b.disabled=true);document.querySelectorAll('#ans input').forEach(i=>i.disabled=true);document.querySelectorAll('#kp button').forEach(i=>i.disabled=true);
  $('#nxt').style.display='';$('#nxt').focus();
}
function testNext(){
  test.i++;if(test.i<test.qs.length)return testShow();
  const n=test.qs.length,g=Math.round((test.score/n*9+1)*10)/10;
  const wrong=test.log.filter(x=>!x.ok);st.tests.push({d:new Date().toISOString().slice(0,10),s:test.score,n:n});st.tests=st.tests.slice(-20);
  const bd=test.score>=20?award('test'):'';save();
  $('#main').innerHTML='<div class="res"><h2>Your result</h2><div class="grade">'+test.score+' / '+n+'</div><p>That is about '+String(g)+' on a scale of 1 to 10 (a rough guide only).'+bd+'</p>'+
   (wrong.length?'<h3>Look at these again</h3>'+wrong.map(x=>{const gg=goalOfQ(x.q);return '<div class="rev"><div>'+x.q.html+'</div><div><b>Answer: '+E.answerText(x.q)+'</b></div><div class="st">'+x.q.steps+'</div>'+(gg?'<div class="st"><i>Learning goal: '+esc(gg.title)+'</i></div>':'')+'</div>'}).join(''):'<p><b>Everything correct. Great work!</b></p>')+
   (wrong.length?'<p>These questions are saved in <b>My mistakes</b> and come back with new numbers.</p>':'')+'<div class="btns"><button class="btn" id="again">Try a new test</button>'+(wrong.length?'<button class="btn alt" id="tomiss">Practise my mistakes</button>':'')+'</div></div>';
  renderNavSoft();if(wrong.length)$('#tomiss').onclick=startMiss;
  $('#again').onclick=startTest;
}

/* ---------- progress overview ---------- */
function overall(){let n=0,s=0;GL.forEach(g=>{const w=(st.res[g.id]||[]).slice(-6);w.forEach(x=>{n++;s+=x})});return{n,pct:n?Math.round(100*s/n):null}}
function statusChip(key){const S=STAT[key];return '<span class="stc" style="background:'+S[2]+';color:'+S[1]+';border-color:'+S[1]+'">'+S[0]+'</span>'}
function showProgress(){
  test=null;view='progress';renderNav();
  const rows=items().map(s=>{
    const cur_=st.lvl[s.id]||0,best=Math.max(st.best[s.id]||0,cur_),d=!!st.done[s.id],S=st.stat[s.id]||{n:0,ok:0};
    const chips=LV.map((l,i)=>'<span class="chip '+(d||i<best?'ach':i===cur_&&(S.n>0||cur_>0)?'act':'')+'">'+l+'</span>').join('');
    const gs=goalsForItem(s.id),sc=gs.map(goalScore).filter(x=>x.pct!==null);
    return '<tr><td><b>'+s.title+'</b></td><td>'+chips+'</td><td>'+(S.n||0)+'</td><td>'+(d?'★ unlocked':'not yet')+'</td></tr>';
  }).join('');
  const O=overall(),mastered=GL.filter(g=>goalScore(g).key==='mastered').length;
  const bySec={};GL.forEach(g=>{(bySec[g.sec]=bySec[g.sec]||[]).push(g)});
  const goalRows=Object.keys(bySec).map(sec=>{const s=E.SECTIONS.find(x=>x.id===sec);return '<tr class="gsec"><td colspan="3"><b>'+(s?s.title:sec)+'</b></td></tr>'+bySec[sec].map(g=>{const sc=goalScore(g);return '<tr><td>'+esc(g.title)+'</td><td>'+statusChip(sc.key)+'</td><td class="num">'+(sc.pct===null?'–':sc.pct+'%')+' <span class="mut">('+sc.n+')</span></td></tr>'}).join('')}).join('');
  const weak=weakGoals();
  const T=st.tests.length?'<h3>Test preparation results</h3><table><tr><th>Date</th><th>Score</th></tr>'+st.tests.slice().reverse().map(t=>'<tr><td>'+t.d+'</td><td>'+t.s+' / '+t.n+'</td></tr>').join('')+'</table>':'<p>You have not done a test preparation yet.</p>';
  const bad=BADGES.map(b=>'<span class="bdg'+(st.badges[b[0]]?' got':'')+'" title="'+esc(b[2])+'">'+(st.badges[b[0]]?'🏅 ':'🔒 ')+b[1]+'</span>').join('');
  $('#main').innerHTML='<div class="pg"><h2>My progress'+(hasLessons?' ('+(st.mode==='lesson'?'by lesson':'by paragraph')+')':'')+'</h2>'+
    '<div class="cards"><div class="card2"><b>'+O.n+'</b><span>answers counted (last 6 per objective)</span></div><div class="card2"><b>'+(O.pct===null?'–':O.pct+'%')+'</b><span>recent score</span></div><div class="card2"><b>'+mastered+' / '+GL.length+'</b><span>objectives mastered</span></div></div>'+
    '<p class="mut">Recent score: for every learning objective only your <b>last six answers</b> count. Correct on the first try = 100%, first try with a hint = 50%, correct on the second try = 75%, not correct or solution shown = 0%.</p>'+
    '<h3>Levels</h3><p>Green = level reached. Blue = the level you are working on. Reach Extra spicy and answer 3 in a row correctly to unlock the Master Mix.</p><table><tr><th>'+(st.mode==='lesson'&&hasLessons?'Lesson':'Section')+'</th><th>Levels</th><th>Questions</th><th>Master Mix</th></tr>'+rows+'</table>'+
    '<h3>Results by learning objective</h3><p class="stkey">'+['mastered','almost','way','attention','extra','none'].map(statusChip).join(' ')+'</p><p class="mut">The status uses your last six answers on that objective (you need at least three answers).</p><table class="gt"><tr><th>Learning objective</th><th>Status</th><th>Score</th></tr>'+goalRows+'</table>'+
    '<h3>Continue practising</h3>'+(weak.length?'<p>Your weakest objectives right now: '+weak.slice(0,3).map(g=>'<b>'+esc(g.title)+'</b>').join('; ')+'.</p>':'<p>Answer some more questions first, then I can point out what to practise.</p>')+
    '<div class="btns"><button class="btn" id="fprac">Practise my weakest objectives online</button><button class="btn alt" id="wsheet">Printable practice worksheet</button>'+(st.miss.length?'<button class="btn alt" id="pmiss">My mistakes: '+missText()+'</button>':'')+'</div>'+
    '<h3>Badges</h3><p>'+bad+'</p>'+T+
    '<h3>My data</h3><p class="mut">Your progress is stored on this device only (in this browser). Make a backup if you want to continue on another device.</p><div class="btns"><button class="btn alt" id="rep">Progress report (PDF)</button><button class="btn alt" id="bk">Download backup</button><label class="btn alt filebtn" for="rs">Restore backup<input type="file" id="rs" accept=".json,application/json" hidden></label><button class="btn alt danger" id="rst">Start again</button></div><div id="datamsg" class="mut"></div>'+
    '<div class="btns"><button class="btn" id="back">Back to practice</button></div></div>';
  $('#back').onclick=()=>next(true);$('#fprac').onclick=startFocus;if($('#pmiss'))$('#pmiss').onclick=startMiss;$('#wsheet').onclick=showWorksheet;$('#rep').onclick=showReport;$('#bk').onclick=backup;$('#rst').onclick=startAgain;$('#rs').onchange=restore;
}
function weakGoals(){return GL.filter(g=>{const s=goalScore(g);return s.pct!==null&&s.n>=3&&s.key!=='mastered'}).sort((a,b)=>goalScore(a).pct-goalScore(b).pct)}
function weakOrAny(k){let w=weakGoals();if(w.length<k){const att=GL.filter(g=>!w.includes(g)).sort((a,b)=>{const A=goalScore(a),B=goalScore(b);return (A.pct===null?101:A.pct)-(B.pct===null?101:B.pct)});w=w.concat(att)}return w.slice(0,k)}
function startFocus(){const w=weakOrAny(4);if(!w.length)return;free=null;mix=false;focus={ids:w.map(g=>g.id),i:0};next(true)}
function showWorksheet(){
  view='ws';renderNav();const gs=weakOrAny(4);const qs=[];
  gs.forEach(g=>{let k=0,guard=0;while(k<3&&guard++<30){const q=makeFromGoal(g,st.lvl[g.sec]||0);if(['num','expr','choice','point'].includes(q.type)&&!qs.some(x=>x.fp===q.fp)){qs.push(q);k++}}});
  const t0=todayISO();
  const qh=qs.map((q,i)=>'<div class="wq"><div class="wn">'+(i+1)+'</div><div class="wb">'+q.html+(q.type==='choice'?'<ol type="a" class="wo">'+q.opts.map(o=>'<li>'+o+'</li>').join('')+'</ol>':'<div class="wl">Answer: ________________________</div>')+'</div></div>').join('');
  const ah=qs.map((q,i)=>'<div class="wa"><b>'+(i+1)+'.</b> '+(q.type==='choice'?String.fromCharCode(97+q.ans)+') ':'')+'<b>'+E.answerText(q)+'</b><div class="st">'+q.steps+'</div></div>').join('');
  $('#main').innerHTML='<div class="pg ws"><div class="btns noprint"><button class="btn" id="wp">Print / save as PDF</button><button class="btn alt" id="wb">Back to my progress</button></div><h2>Practice worksheet · '+esc(document.querySelector('header h1').textContent)+'</h2><p class="mut">Name: ______________________ &nbsp; Date: '+t0+'</p><p class="mut">Objectives: '+gs.map(g=>esc(g.title)).join(' · ')+'</p>'+qh+'<div class="pbreak"></div><h2>Answers</h2>'+ah+'</div>';
  $('#wp').onclick=()=>{document.body.classList.add('printing');window.print();setTimeout(()=>document.body.classList.remove('printing'),500)};$('#wb').onclick=showProgress;
}
function showReport(){
  view='report';renderNav();const O=overall();
  const bySec={};GL.forEach(g=>{(bySec[g.sec]=bySec[g.sec]||[]).push(g)});
  const gr=Object.keys(bySec).map(sec=>{const s=E.SECTIONS.find(x=>x.id===sec);return '<tr class="gsec"><td colspan="3"><b>'+(s?s.title:sec)+'</b></td></tr>'+bySec[sec].map(g=>{const sc=goalScore(g);return '<tr><td>'+esc(g.title)+'</td><td>'+STAT[sc.key][0]+'</td><td>'+(sc.pct===null?'–':sc.pct+'%')+' ('+sc.n+')</td></tr>'}).join('')}).join('');
  $('#main').innerHTML='<div class="pg ws"><div class="btns noprint"><button class="btn" id="wp">Print / save as PDF</button><button class="btn alt" id="wb">Back to my progress</button></div><h2>Progress report · '+esc(document.querySelector('header h1').textContent)+'</h2><p>Name: <input type="text" id="rn" class="rname" placeholder="your name"> &nbsp; Date: '+todayISO()+'</p><p><b>Recent score:</b> '+(O.pct===null?'–':O.pct+'%')+' over '+O.n+' counted answers. <b>Objectives mastered:</b> '+GL.filter(g=>goalScore(g).key==='mastered').length+' of '+GL.length+'.</p><table class="gt"><tr><th>Learning objective</th><th>Status</th><th>Score (answers)</th></tr>'+gr+'</table>'+(st.tests.length?'<h3>Test preparation</h3><p>'+st.tests.slice(-5).map(t=>t.d+': '+t.s+'/'+t.n).join(' · ')+'</p>':'')+'<p class="mut">Score = average of the last six answers per objective (first try 100%, with hint 50%, second try 75%, wrong 0%).</p></div>';
  $('#wp').onclick=()=>{const n=$('#rn');if(n){n.setAttribute('value',n.value)}document.body.classList.add('printing');window.print();setTimeout(()=>document.body.classList.remove('printing'),500)};$('#wb').onclick=showProgress;
}
function backup(){
  const data={page:KEY,saved:new Date().toISOString(),state:JSON.parse(localStorage.getItem(KEY)||'{}')};
  const blob=new Blob([JSON.stringify(data)],{type:'application/json'}),a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=KEY+'-backup-'+todayISO()+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
  const m=$('#datamsg');if(m)m.textContent='Backup downloaded.';
}
function restore(ev){
  const f=ev.target.files&&ev.target.files[0];if(!f)return;const r=new FileReader();
  r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||d.page!==KEY||!d.state||!d.state.prog)throw new Error('wrong file');
    if(!confirm('Replace the progress on this device with the backup?'))return;localStorage.setItem(KEY,JSON.stringify(d.state));location.reload()}catch(e){const m=$('#datamsg');if(m)m.textContent='That file is not a backup of this page.'}};
  r.readAsText(f);
}
function startAgain(){
  if(!confirm('Delete all your progress on this page and start again?'))return;
  st={mode:st.mode,secs:{},done:{},stat:{},best:{},tests:[],sec:st.sec,prog:{},lvl:{},res:{},gen:{},log:[],badges:{},bestRow:0,goalsAll:st.goalsAll,auto:st.auto,miss:[]};mix=false;free=null;focus=null;place='';save();test=null;renderNav();next(true);
}
document.getElementById('pbtn').onclick=showProgress;
{const m=/^#plan:(.+)$/.exec(location.hash);if(m){   /* a task from the test countdown: #plan:4.2, #plan:goals=g1,g2 or #plan:test */
  const ids=(/^goals=(.+)$/.exec(m[1])||['',''])[1].split(',').filter(goalById),sec=ids.length?goalById(ids[0]).sec:m[1];try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  if(E.SECTIONS.some(x=>x.id===sec)){if(st.mode!=='para'){st.secs[st.mode]=st.sec;st.mode='para'}st.sec=sec}
  const nav=$('.topnav');if(nav)nav.insertAdjacentHTML('afterbegin','<a class="nb" href="../test-countdown/">← My plan</a>');
  if(ids.length)focus={ids,i:0};if(m[1]==='test')setTimeout(startTest,0)}}
{const n=st.miss.length;st.miss=st.miss.filter(m=>m&&findGen(m.g)&&m.d);if(st.miss.length!==n)save();else missIndex()}   /* question types that are no longer on the page */
window.__dbg=()=>cur;window.__next=()=>next(false);renderNav();next(true);
if(startM||E.missPage&&E.missPage.start)startMiss();
})();

