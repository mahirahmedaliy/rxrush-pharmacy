/* RxSimulator — Exam mode + worldwide leaderboard */
(function(){
const A=window.RxApp,$=A.$,esc=A.esc;
const XK='rx_exam_v1', N=30;
let X=null, timer=null, period='week';
const el=()=>$('exam');
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const L4='ABCD';
function saveX(){try{X?localStorage.setItem(XK,JSON.stringify(X)):localStorage.removeItem(XK)}catch(e){}}
function loadX(){try{const v=JSON.parse(localStorage.getItem(XK)||'null');if(v&&A.user&&v.uid===A.user.id&&!v.done&&(Date.now()-v.t0)/1000<v.limit+20)return v}catch(e){}return null}
function show(html){const e=el();e.innerHTML=html;e.classList.add('on');e.scrollTop=0}
function close(){stopT();el().classList.remove('on');if(true)A.renderMenu()}
function stopT(){if(timer){clearInterval(timer);timer=null}}
function left(){return X?X.limit-(Date.now()-X.t0)/1000:0}
function errMsg(e){const m=(e&&e.message)||String(e||'');
  if(m.includes('daily_limit')||m.includes('pro_required'))return'daily';
  if(m.includes('login_required'))return'login';
  if(m.includes('bad_name'))return'Name must be 2–20 characters.';
  if(m.includes('too_late'))return'Time ran out, so this attempt can’t go on the leaderboard.';
  if(m.includes('already_submitted'))return'This exam was already submitted.';
  return'Something went wrong. Check your connection and try again.'}

function intro(msg){
  stopT();
  const r=loadX(); if(r){X=r;return qView()}
  const signed=!!A.user, pro=A.isPro();
  show(`<div class="xtop"><button class="xback" data-ex="close">← Menu</button></div>
  <h2>Exam mode</h2>
  <div class="xcard">
    <ul class="xrules"><li>30 random questions from 10 topics</li><li>30 minutes — the clock keeps running</li><li>Interactions, calculations, law, antidotes, counseling and more</li><li>Full answer review at the end</li><li>Submit your score to the worldwide top 10</li></ul>
    <p class="note" style="margin:0 0 12px">${pro?'Pro: unlimited exams.':'🔒 Exam mode is for Pro members. Anyone can view the leaderboard.'}</p>
    ${signed&&!pro?`<button class="big go" style="width:100%" data-ex="pro">🔒 Unlock with Pro</button>`:signed?`<button class="big go" style="width:100%" data-ex="start">Start exam</button>`:`<button class="big go" style="width:100%" data-ex="login">Sign in to start</button><p class="note" style="margin:8px 0 0">An account keeps your score and name on the leaderboard.</p>`}
    ${msg?`<p class="xmsg err">${msg}</p>`:''}
  </div>
  <button class="big alt" style="width:100%;background:var(--paper)" data-ex="board">🏆 See the top 10</button>`);
}

async function start(){
  if(!A.sb||!A.user)return intro();
  show(`<div class="xtop"><button class="xback" data-ex="close">← Menu</button></div><div class="xcard" style="text-align:center"><p class="xq">Shuffling your questions…</p></div>`);
  const{data,error}=await A.sb.rpc('start_exam');
  if(error){const m=errMsg(error);
    if(m==='daily')return show(`<div class="xtop"><button class="xback" data-ex="close">← Menu</button></div><h2>Pro only</h2><div class="xcard"><p class="xq" style="font-size:16px">Exam mode is for Pro members.</p><p>Go Pro for unlimited exams, a spot on the worldwide leaderboard, all 12 levels and every new case.</p><button class="big go" style="width:100%" data-ex="pro">Go Pro</button></div><button class="big alt" style="width:100%;background:var(--paper)" data-ex="board">🏆 See the top 10</button>`);
    if(m==='login')return intro();
    return intro(m)}
  X={uid:A.user.id,sid:data.session,q:data.questions,a:Array(data.questions.length).fill(null),i:0,t0:Date.now(),limit:data.limit_sec||1800,done:false};
  saveX();qView();
}

function qView(){
  stopT();
  const q=X.q[X.i],n=X.q.length,ans=X.a.filter(v=>v!=null).length;
  show(`<div class="xtop"><button class="xback" data-ex="quit">✕</button><span style="font:700 13px Silkscreen,monospace">Q ${X.i+1}/${n}</span><span class="xtimer" id="xT">${fmt(left())}</span></div>
  <div class="xprog"><i style="width:${ans/n*100}%"></i></div>
  <div class="xcard"><span class="xchip">${esc(q.topic)}</span><p class="xq">${esc(q.q)}</p>
  ${q.opts.map((o,k)=>`<button class="xopt${X.a[X.i]===k?' sel':''}" data-ex="pick" data-k="${k}"><i>${L4[k]}</i>${esc(o)}</button>`).join('')}
  </div>
  <div class="xnav"><button class="big alt" style="background:var(--paper)" data-ex="prev"${X.i===0?' disabled':''}>← Back</button>${X.i<n-1?`<button class="big" data-ex="next">Next →</button>`:`<button class="big go" data-ex="finish">Finish</button>`}</div>
  <div class="xdots">${X.q.map((_,k)=>`<button class="${X.a[k]!=null?'a':''}${k===X.i?' c':''}" data-ex="go" data-k="${k}">${k+1}</button>`).join('')}</div>
  <p style="text-align:center;margin:14px 0 0"><button class="xback" data-ex="finish">Submit exam (${ans}/${n} answered)</button></p>`);
  timer=setInterval(()=>{const t=left(),e=$('xT');if(e){e.textContent=fmt(t);e.classList.toggle('low',t<120)}if(t<=0){stopT();submit(true)}},1000);
}

function finishAsk(){
  const un=X.a.filter(v=>v==null).length;
  if(!un)return submit(false);
  stopT();
  show(`<div class="xtop"><span class="xtimer" style="margin-left:0">${fmt(left())}</span></div><div class="xcard"><p class="xq">Submit now?</p><p>You have <b>${un}</b> unanswered question${un>1?'s':''}. Unanswered questions count as wrong.</p><div class="xnav"><button class="big alt" data-ex="back">Keep going</button><button class="big go" data-ex="submit">Submit</button></div></div>`);
  timer=setInterval(()=>{if(left()<=0){stopT();submit(true)}},1000);
}

async function submit(auto){
  stopT();
  show(`<div class="xcard" style="text-align:center"><p class="xq">${auto?'Time’s up! ':''}Marking your exam…</p></div>`);
  const{data,error}=await A.sb.rpc('submit_exam',{p_session:X.sid,p_answers:X.a.map(v=>v==null?-1:v)});
  if(error){const m=errMsg(error);X.done=true;saveX();X=null;saveX();return intro(m)}
  X.done=true;X.res=data;saveX();results();
}

function results(){
  const r=X.res,pct=Math.round(r.score/r.total*100),tp={};
  r.review.forEach(q=>{tp[q.topic]=tp[q.topic]||[0,0];tp[q.topic][1]++;if(q.yours===q.ans)tp[q.topic][0]++});
  const msg=pct>=90?'Outstanding! 🔥':pct>=75?'Great work!':pct>=60?'Solid — keep going.':'Keep practising — review your answers below.';
  const nm=(A.profile&&A.profile.display_name)||'';
  show(`<div class="xtop"><button class="xback" data-ex="close">← Menu</button></div>
  <div class="xcard xscore"><span class="xchip">EXAM RESULT</span><div class="big1">${r.score}/${r.total}</div><div class="pct">${pct}% · ${msg}</div>
  <div class="xstats"><div><b>${fmt(r.time_sec)}</b>time</div><div><b>${r.score}</b>correct</div><div><b>${r.total-r.score}</b>wrong</div></div></div>
  <div class="xcard" id="xPub">${r.can_publish&&!X.pub?`<p class="xq" style="font-size:17px;margin:0 0 4px">🏆 Put your score on the worldwide leaderboard?</p><p class="note" style="margin:0">Your name, score and time will be public.</p>
    <input class="xname" id="xName" maxlength="20" placeholder="Your name (e.g. Dr Sara)" value="${esc(nm)}">
    <div class="xnav"><button class="big alt" data-ex="keep">Keep private</button><button class="big go" data-ex="publish">Submit score</button></div><p class="xmsg" id="xMsg"></p>`
    :X.pub?pubDone(X.pub):`<p>${X.kept?'Saved to your account only.':'Time ran out, so this attempt can’t go on the leaderboard.'}</p><button class="big" style="width:100%" data-ex="board">🏆 See the top 10</button>`}</div>
  <div class="xcard"><p class="xq" style="font-size:16px;margin:0 0 6px">By topic</p><ul class="xtopics">${Object.entries(tp).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([t,[c,n]])=>`<li><span>${esc(t)}</span><b class="${c/n>=.75?'hi':c/n<.5?'lo':''}">${c}/${n}</b></li>`).join('')}</ul></div>
  <div class="xnav" style="margin-bottom:10px"><button class="big alt" style="background:var(--paper)" data-ex="review">Review answers</button><button class="big" data-ex="again">New exam</button></div>`);
}
function pubDone(p){return`<p class="xq" style="font-size:18px;margin:0 0 6px">You’re #${p.rank} worldwide 🎉</p><p class="note" style="margin:0 0 10px">Shown as <b>${esc(p.name)}</b>. Only your best score counts.</p><button class="big go" style="width:100%" data-ex="board">🏆 See the top 10</button>`}

async function publish(){
  const name=($('xName').value||'').trim(),m=$('xMsg');
  if(name.length<2){m.className='xmsg err';m.textContent='Enter a name (2–20 characters).';return}
  m.className='xmsg';m.textContent='Submitting…';
  const{data,error}=await A.sb.rpc('publish_exam',{p_session:X.sid,p_name:name});
  if(error){m.className='xmsg err';m.textContent=errMsg(error);return}
  X.pub={rank:data.rank,name};saveX();
  if(A.profile&&!A.profile.display_name){A.sb.from('profiles').update({display_name:name}).eq('id',A.user.id).then(()=>{A.profile.display_name=name;if(true)A.renderAcct()})}
  $('xPub').innerHTML=pubDone(X.pub);
}

function review(){
  const r=X.res;
  show(`<div class="xtop"><button class="xback" data-ex="results">← Result</button><span style="margin-left:auto;font:700 13px Silkscreen,monospace">${r.score}/${r.total}</span></div><h2>Review</h2>
  <div class="xcard">${r.review.map((q,i)=>`<div class="xrev"><span class="xchip">${i+1} · ${esc(q.topic)}</span><p class="xq" style="font-size:16px">${esc(q.q)}</p>
  ${q.opts.map((o,k)=>`<div class="xopt${k===q.ans?' ok':k===q.yours?' bad':''}" style="min-height:44px"><i>${L4[k]}</i>${esc(o)}</div>`).join('')}
  ${q.yours==null||q.yours<0?'<p class="note" style="margin:0">Not answered.</p>':''}<p class="why">${esc(q.why)}</p></div>`).join('')}</div>
  <button class="big" style="width:100%" data-ex="results">← Back to result</button>`);
}

async function board(p){
  stopT();if(p)period=p;
  const back=X&&X.res?'results':'close';
  show(`<div class="xtop"><button class="xback" data-ex="${back}">← ${back==='close'?'Menu':'Result'}</button></div><h2>🏆 Top 10</h2>
  <div class="xtabs"><button class="${period==='week'?'on':''}" data-ex="period" data-p="week">This week</button><button class="${period==='all'?'on':''}" data-ex="period" data-p="all">All time</button></div>
  <div class="xcard" id="xBoard"><p class="xempty">Loading…</p></div>
  <button class="big go" style="width:100%" data-ex="intro">Take the exam</button>`);
  if(!A.sb){$('xBoard').innerHTML='<p class="xempty">Leaderboard unavailable offline.</p>';return}
  const{data,error}=await A.sb.rpc('exam_leaderboard',{p_period:period,p_limit:10});
  const b=$('xBoard');if(!b)return;
  if(error){b.innerHTML='<p class="xempty">Couldn’t load the leaderboard. Try again.</p>';return}
  const M=['🥇','🥈','🥉'],top=data.top||[];
  b.innerHTML=top.length?`<ul class="xb">${top.map(r=>`<li class="${r.me?'me':''}${r.rank===1?' top1':''}"><span class="rk${r.rank<=3?' m':''}">${r.rank<=3?M[r.rank-1]:r.rank}</span><span class="nm">${esc(r.name)}${r.me?' (you)':''}</span><span class="sc">${r.score}/${r.total}<small>${fmt(r.time_sec)}</small></span></li>`).join('')}</ul>`
    +(data.me&&!top.some(r=>r.me)?`<ul class="xb" style="border-top:2px dashed var(--line);margin-top:6px"><li class="me"><span class="rk">${data.me.rank}</span><span class="nm">${esc(data.me.name)} (you)</span><span class="sc">${data.me.score}/${data.me.total}<small>${fmt(data.me.time_sec)}</small></span></li></ul>`:'')
    :`<p class="xempty">${period==='week'?'No scores yet this week.':'No scores yet.'}<br>Be the first on the board!</p>`;
  if(top.length)b.insertAdjacentHTML('beforeend','<p class="note" style="margin:8px 0 0">Ranked by score, then fastest time. Each player’s best attempt counts.</p>');
}

document.addEventListener('click',e=>{
  const t=e.target.closest('[data-ex]');if(!t||t.disabled)return;
  const a=t.dataset.ex;
  switch(a){
    case'intro':X=X&&X.done?null:X;intro();break;
    case'board':board();break;
    case'period':board(t.dataset.p);break;
    case'close':if(X&&X.done){X=null;saveX()}close();break;
    case'login':A.openAuth('up');break;
    case'pro':el().classList.remove('on');A.showPaywall('menu');break;
    case'start':case'again':X=null;saveX();start();break;
    case'pick':X.a[X.i]=+t.dataset.k;saveX();qView();if(X.i<X.q.length-1)setTimeout(()=>{if(X&&!X.done&&X.a[X.i]!=null&&X.i<X.q.length-1){X.i++;saveX();qView()}},260);break;
    case'prev':if(X.i>0){X.i--;saveX();qView()}break;
    case'next':if(X.i<X.q.length-1){X.i++;saveX();qView()}break;
    case'go':X.i=+t.dataset.k;saveX();qView();break;
    case'finish':finishAsk();break;
    case'back':qView();break;
    case'submit':submit(false);break;
    case'quit':stopT();show(`<div class="xcard"><p class="xq">Leave the exam?</p><p>Your answers are saved and the clock keeps running. You can come back from Exam mode.</p><div class="xnav"><button class="big alt" data-ex="back">Stay</button><button class="big" data-ex="leave">Leave</button></div></div>`);break;
    case'leave':close();break;
    case'publish':publish();break;
    case'keep':X.kept=true;saveX();results();break;
    case'review':review();break;
    case'results':results();break;
  }
});
window.RxExam={intro,board};
})();
