(function(){
'use strict';
var VER='v1';
var $=function(s,r){return (r||document).querySelector(s);};
var view=$('#view');
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function fmt(sec){sec=Math.max(0,Math.round(sec));var m=Math.floor(sec/60),s=sec%60;return m+':'+(s<10?'0':'')+s;}
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return 'c'+(h>>>0).toString(36);}

/* ---------- storage ---------- */
var KEY='dpscsr.v1';
var S=load();
function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');o.hist=o.hist||[];o.cards=o.cards||{};o.quiz=o.quiz||[];o.notes=o.notes||{};o.type=o.type||{};o.kind=o.kind||{};o.seen=o.seen||{};return o;}catch(e){return {hist:[],cards:{},quiz:[],notes:{},type:{},kind:{},seen:{}};}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}

/* ---------- sources ---------- */
function chips(keys){return '<div class="chips">'+keys.map(function(k){var s=SRC[k];if(!s)return '';var t=esc(s.t)+' <span class="mute">('+esc(s.d)+')</span>';return s.u?'<a class="chip" target="_blank" rel="noopener" href="'+esc(s.u)+'">'+t+'</a>':'<span class="chip">'+t+'</span>';}).join('')+'</div>';}

/* ---------- nav ---------- */
var TABS=[['home','Home'],['shift','Shift simulator'],['study','Study'],['interview','Interview prep'],['compare','MD vs TX'],['job','The job'],['progress','Progress'],['sources','Sources']];
function nav(cur){$('#nav').innerHTML=TABS.map(function(t){return '<a href="#/'+t[0]+'"'+(t[0]===cur?' class="on" aria-current="page"':'')+'>'+t[1]+'</a>';}).join('');}

/* ---------- router ---------- */
var timer=null;
function stopTimer(){if(timer){clearInterval(timer);timer=null;}}
function route(){stopTimer();var h=(location.hash||'#/home').replace(/^#\/?/,'');var p=h.split('/');var r=p[0]||'home';nav(r);
  var fn={home:rHome,shift:rShift,study:rStudy,interview:rInterview,compare:rCompare,job:rJob,progress:rProgress,sources:rSources}[r]||rHome;
  fn(p.slice(1));window.scrollTo(0,0);}
window.addEventListener('hashchange',route);

/* ---------- HOME ---------- */
function rHome(){
  var n=SCEN.length,steps=SCEN.reduce(function(a,s){return a+s.steps.length;},0);
  var best=S.hist.reduce(function(a,h){return Math.max(a,h.acc);},0);
  var known=Object.keys(S.cards).filter(function(k){return S.cards[k].k>=2;}).length;
  view.innerHTML='<section class="hero"><h1>Practice the Texas driver license counter</h1>'+
  '<p>Work a shift with fictional customers, get instant feedback with the rule and the source, study fees and documents, and prepare for the interview. Built for the DPS License Specialist / Customer Service Representative counter job.</p>'+
  '<div class="row"><a class="btn amber" href="#/shift">Start a shift</a><a class="btn ghost" style="color:#fff;border-color:#fff" href="#/study">Study cards</a></div></section>'+
  '<div class="notice"><b>Practice simulator &mdash; not affiliated with Texas DPS.</b> No DPS logo or seal is used. Every customer, name and document here is made up and uses no real ID numbers. Do not type real personal information.</div>'+
  '<div class="grid g4"><div class="card"><span class="stat">'+n+'</span><span class="sec">Customer scenarios ('+steps+' decisions)</span></div>'+
  '<div class="card"><span class="stat">'+CARDS.length+'</span><span class="sec">Study cards</span></div>'+
  '<div class="card"><span class="stat">'+S.hist.length+'</span><span class="sec">Shifts completed</span></div>'+
  '<div class="card"><span class="stat">'+(S.hist.length?best+'%':'&mdash;')+'</span><span class="sec">Best accuracy ('+known+' cards mastered)</span></div></div>'+
  '<h2>What you can do here</h2><div class="grid g2">'+
  '<div class="card"><h3>Shift simulator</h3><p>A queue of fictional customers. For each one you verify documents, decide eligibility, pick the fee, choose the next step, or word a refusal. Score, timer and accuracy at the end.</p><a class="btn" href="#/shift">Open</a></div>'+
  '<div class="card"><h3>Study mode</h3><p>Flashcards and quizzes on fees, documents, teen rules, new residents, special services and privacy.</p><a class="btn" href="#/study">Open</a></div>'+
  '<div class="card"><h3>Interview prep</h3><p>Likely questions with STAR answer frameworks built from your real work history. Fill in your true details.</p><a class="btn" href="#/interview">Open</a></div>'+
  '<div class="card"><h3>Maryland MVA vs Texas DPS</h3><p>A cheat sheet of differences from your 2024 Maryland experience.</p><a class="btn" href="#/compare">Open</a></div>'+
  '<div class="card"><h3>The job</h3><p>Duties, qualifications, salary from state sources and the posting I could read, how to apply, and gaps.</p><a class="btn" href="#/job">Open</a></div>'+
  '<div class="card"><h3>Sources</h3><p>Every rule links to an official page with the date I checked it.</p><a class="btn" href="#/sources">Open</a></div></div>';
}

/* ---------- SHIFT ---------- */
var SH=null;
var MOODS={calm:'\ud83d\ude0c',friendly:'\ud83d\ude42',worried:'\ud83d\ude1f',anxious:'\ud83d\ude30',angry:'\ud83d\ude20',agitated:'\ud83d\ude24',nervous:'\ud83d\ude2c',hopeful:'\ud83d\ude42'};
var COLS=['#14325c','#0f8b8d','#7a4b9a','#b5651d','#2f7d32','#a23b5b','#375d9e'];
function rShift(p){
  if(SH&&SH.phase==='play'){return drawPlay();}
  if(SH&&SH.phase==='sum'){return drawSum();}
  drawSetup();
}
function drawSetup(){
  var types='<option value="all">All scenario types</option>'+Object.keys(TYPES).map(function(k){return '<option value="'+k+'">'+esc(TYPES[k])+' ('+SCEN.filter(function(s){return s.type===k;}).length+')</option>';}).join('');
  view.innerHTML='<h1>Shift simulator</h1><p class="lead">You are the License Specialist. Customers arrive one at a time. Read their documents, then make each call. Every answer gets the rule and source right away.</p>'+
  '<div class="card"><div class="form">'+
  '<div><label for="cfgN">Customers this shift</label><select id="cfgN"><option>5</option><option selected>8</option><option>12</option><option>20</option></select></div>'+
  '<div><label for="cfgD">Difficulty</label><select id="cfgD"><option value="0">Mixed</option><option value="1">Easy ('+SCEN.filter(function(s){return s.diff===1;}).length+')</option><option value="2">Medium ('+SCEN.filter(function(s){return s.diff===2;}).length+')</option><option value="3">Hard ('+SCEN.filter(function(s){return s.diff===3;}).length+')</option></select></div>'+
  '<div><label for="cfgT">Scenario type</label><select id="cfgT">'+types+'</select></div></div>'+
  '<p class="tiny">Scoring: 10 points per correct decision (x1.5 on Medium, x2 on Hard) plus 3 bonus points if you answer correctly within 20 seconds. One try per decision. All customers and documents are fictional.</p>'+
  '<button class="btn amber" id="go">Open the window &mdash; start shift</button></div>'+
  '<div class="notice info">Tip: type 1&ndash;4 to pick an answer and Enter for the next step.</div>';
  $('#go').onclick=function(){
    var n=+$('#cfgN').value,d=+$('#cfgD').value,t=$('#cfgT').value;
    var pool=SCEN.filter(function(s){return (!d||s.diff===d)&&(t==='all'||s.type===t);});
    pool=shuffle(pool);
    // prefer ones not seen recently
    pool.sort(function(a,b){return (S.seen[a.id]||0)-(S.seen[b.id]||0)||0;});
    var q=pool.slice(0,n);q=shuffle(q);
    if(!q.length){alert('No scenarios match that filter.');return;}
    SH={phase:'play',q:q,ci:0,si:0,pts:0,max:0,cor:0,tot:0,t0:Date.now(),st0:Date.now(),done:false,sel:-1,opts:null,log:[],short:q.length<n,cfg:{n:n,d:d,t:t}};
    drawPlay();
  };
}
function mult(d){return d===3?2:d===2?1.5:1;}
function initials(n){var w=n.replace(/\(.*\)/,'').trim().split(/\s+/);return (w[0][0]+(w[1]?w[1][0]:'')).toUpperCase();}
function drawPlay(){
  stopTimer();
  var sc=SH.q[SH.ci],step=sc.steps[SH.si];
  if(!SH.opts){SH.opts=shuffle([step.a].concat(step.w));SH.sel=-1;SH.done=false;SH.st0=Date.now();}
  var col=COLS[(sc.name.length+sc.id.charCodeAt(2))%COLS.length];
  var narr=sc.says.charAt(0)==='(';
  var h='<div class="hud"><span><b>Customer '+(SH.ci+1)+' of '+SH.q.length+'</b> &middot; decision '+(SH.si+1)+' of '+sc.steps.length+'</span><span class="tm">\u23f1 <span id="clk">'+fmt((Date.now()-SH.t0)/1000)+'</span></span><span><b>'+SH.pts+'</b> pts</span><button class="btn sm ghost" style="color:#fff;border-color:#fff" id="quit">End shift</button></div>';
  h+='<div class="card"><div class="cust"><div class="av" style="background:'+col+'">'+esc(initials(sc.name))+'</div><div style="flex:1"><div><b>'+esc(sc.name)+'</b> <span class="pill">fictional customer</span> <span class="pill">age '+sc.age+'</span> <span class="pill">'+esc(TYPES[sc.type])+'</span> <span class="pill '+(sc.diff===3?'bad':sc.diff===2?'warn':'ok')+'">'+['','Easy','Medium','Hard'][sc.diff]+'</span></div>'+
  '<div class="mute">Mood: '+(MOODS[sc.mood]||'')+' '+esc(sc.mood)+' &middot; Request: <b>'+esc(sc.request)+'</b></div>'+
  '<div class="quote'+(narr?' narr':'')+'">'+(narr?esc(sc.says):'\u201c'+esc(sc.says)+'\u201d')+'</div>'+
  '<b>Documents presented (described in text; sample only):</b><ul class="docs">'+sc.docs.map(function(d){return '<li>'+esc(d)+'</li>';}).join('')+'</ul></div></div></div>';
  h+='<div class="card"><span class="kind">'+esc(KIND[step.k])+'</span><div class="q" id="q">'+esc(step.q)+'</div><div class="opts" id="opts">'+SH.opts.map(function(o,i){return '<button class="opt" data-i="'+i+'"><span class="n">'+(i+1)+'</span><span>'+esc(o)+'</span></button>';}).join('')+'</div><div id="fb" aria-live="polite"></div></div>';
  view.innerHTML=h;
  timer=setInterval(function(){var c=$('#clk');if(c)c.textContent=fmt((Date.now()-SH.t0)/1000);},1000);
  $('#quit').onclick=function(){if(confirm('End the shift now and see your summary?')){finish();}};
  Array.prototype.forEach.call(view.querySelectorAll('.opt'),function(b){b.onclick=function(){answer(+b.getAttribute('data-i'));};});
}
function answer(i){
  if(!SH||SH.done)return;SH.done=true;SH.sel=i;
  var sc=SH.q[SH.ci],step=sc.steps[SH.si];
  var right=SH.opts[i]===step.a;var el=(Date.now()-SH.st0)/1000;
  var base=Math.round(10*mult(sc.diff));var bonus=right&&el<=20?3:0;
  SH.max+=base+3;SH.tot++;if(right){SH.cor++;SH.pts+=base+bonus;}
  S.type[sc.type]=S.type[sc.type]||{c:0,t:0};S.type[sc.type].t++;if(right)S.type[sc.type].c++;
  S.kind[step.k]=S.kind[step.k]||{c:0,t:0};S.kind[step.k].t++;if(right)S.kind[step.k].c++;
  SH.log.push({id:sc.id,name:sc.name,type:sc.type,k:step.k,q:step.q,a:step.a,mine:SH.opts[i],ok:right,why:step.why,s:step.s,sec:el});
  save();
  Array.prototype.forEach.call(view.querySelectorAll('.opt'),function(b,j){b.disabled=true;if(SH.opts[j]===step.a)b.classList.add('right');else if(j===i)b.classList.add('wrong');});
  var last=(SH.si===sc.steps.length-1);var lastC=(SH.ci===SH.q.length-1);
  $('#fb').innerHTML='<div class="fb '+(right?'ok':'bad')+'"><b>'+(right?'Correct'+(bonus?' \u2014 +'+(base+bonus)+' pts (speed bonus)':' \u2014 +'+base+' pts'):'Not quite')+'</b>'+(right?'':'<div>Correct answer: <b>'+esc(step.a)+'</b></div>')+'<div style="margin-top:6px"><b>Rule:</b> '+esc(step.why)+'</div>'+chips(step.s)+'<div class="row" style="margin-top:12px"><button class="btn amber" id="nx">'+(last?(lastC?'Finish shift':'Call next customer'):'Next decision')+'</button><span class="tiny">answered in '+fmt(el)+'</span></div></div>';
  var nx=$('#nx');nx.focus();nx.onclick=next;
}
function next(){
  var sc=SH.q[SH.ci];S.seen[sc.id]=(S.seen[sc.id]||0)+1;
  SH.opts=null;
  if(SH.si<sc.steps.length-1){SH.si++;drawPlay();return;}
  save();
  if(SH.ci<SH.q.length-1){SH.ci++;SH.si=0;drawPlay();return;}
  finish();
}
function finish(){
  stopTimer();
  if(!SH.tot){SH=null;location.hash='#/shift';drawSetup();return;}
  var secs=(Date.now()-SH.t0)/1000;var acc=Math.round(100*SH.cor/SH.tot);
  var bt={};SH.log.forEach(function(l){bt[l.type]=bt[l.type]||{c:0,t:0};bt[l.type].t++;if(l.ok)bt[l.type].c++;});
  SH.sum={secs:secs,acc:acc,bt:bt};
  S.hist.unshift({d:new Date().toISOString(),n:SH.q.length,pts:SH.pts,max:SH.max,acc:acc,secs:Math.round(secs),dec:SH.tot,cor:SH.cor,bt:bt});
  S.hist=S.hist.slice(0,40);save();
  SH.phase='sum';drawSum();
}
function rating(acc){return acc>=90?'Counter-ready: sharp work':acc>=75?'Solid: a few rules to tighten':acc>=60?'Getting there: review the missed rules':'Keep practicing: use Study mode first';}
function drawSum(){
  var u=SH.sum,m=SH.log.filter(function(l){return !l.ok;});
  var h='<h1>Shift summary</h1><div class="grid g4"><div class="card"><span class="stat">'+SH.pts+' / '+SH.max+'</span><span class="sec">Points</span></div><div class="card"><span class="stat">'+u.acc+'%</span><span class="sec">Accuracy ('+SH.cor+' of '+SH.tot+' decisions)</span></div><div class="card"><span class="stat">'+fmt(u.secs)+'</span><span class="sec">Total shift time</span></div><div class="card"><span class="stat">'+(SH.tot?Math.round(u.secs/SH.tot):0)+'s</span><span class="sec">Average per decision</span></div></div>';
  h+='<div class="notice info"><b>'+rating(u.acc)+'.</b> This rating is only for practice. It is not a DPS score.</div>';
  if(SH.short)h+='<div class="tiny">Fewer customers than requested were available for that filter.</div>';
  h+='<div class="card"><h2>By scenario type</h2><table><tr><th>Type</th><th>Correct</th><th>Accuracy</th></tr>'+Object.keys(u.bt).map(function(k){var b=u.bt[k];return '<tr><td>'+esc(TYPES[k])+'</td><td>'+b.c+' / '+b.t+'</td><td>'+Math.round(100*b.c/b.t)+'%</td></tr>';}).join('')+'</table></div>';
  h+='<div class="card"><h2>Decisions to review ('+m.length+')</h2>'+(m.length?m.map(function(l){return '<details open><summary>'+esc(l.name)+' &mdash; '+esc(KIND[l.k])+'</summary><p><b>Question:</b> '+esc(l.q)+'</p><p><b>You chose:</b> '+esc(l.mine)+'</p><p><b>Correct:</b> '+esc(l.a)+'</p><p><b>Rule:</b> '+esc(l.why)+'</p>'+chips(l.s)+'</details>';}).join(''):'<p>No misses. Perfect shift.</p>')+'</div>';
  h+='<div class="row"><button class="btn amber" id="again">New shift</button><a class="btn ghost" href="#/study">Study cards</a><a class="btn ghost" href="#/progress">Progress</a></div>';
  view.innerHTML=h;$('#again').onclick=function(){SH=null;drawSetup();};
}
document.addEventListener('keydown',function(e){
  if(location.hash.indexOf('#/shift')!==0||!SH||SH.phase!=='play')return;
  if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;
  if(!SH.done&&e.key>='1'&&e.key<='4'){var i=+e.key-1;if(SH.opts&&i<SH.opts.length)answer(i);}
  else if(SH.done&&e.key==='Enter'){var nx=$('#nx');if(nx&&document.activeElement!==nx){e.preventDefault();next();}}
});

/* ---------- STUDY ---------- */
var CATS=['All'].concat(CARDS.map(function(c){return c.c;}).filter(function(v,i,a){return a.indexOf(v)===i;}));
var ST={tab:'cards',cat:'All',mode:'all',deck:[],i:0,flip:false,quiz:null};
function rStudy(p){ST.tab=p[0]||ST.tab;drawStudy();}
function drawStudy(){
  var tabs=[['cards','Flashcards'],['quiz','Quiz'],['fees','Fee table']];
  var h='<h1>Study mode</h1><div class="row" style="margin-bottom:8px">'+tabs.map(function(t){return '<a class="btn '+(ST.tab===t[0]?'':'ghost')+' sm" href="#/study/'+t[0]+'">'+t[1]+'</a>';}).join('')+'</div>';
  view.innerHTML=h+'<div id="sb"></div>';
  if(ST.tab==='quiz')return drawQuiz();
  if(ST.tab==='fees')return drawFees();
  drawCards();
}
function buildDeck(){
  var d=CARDS.map(function(c){c.id=hash(c.q);return c;}).filter(function(c){return (ST.cat==='All'||c.c===ST.cat)&&(ST.mode==='all'||!(S.cards[c.id]&&S.cards[c.id].k>=2));});
  ST.deck=shuffle(d);ST.i=0;ST.flip=false;
}
function drawCards(){
  if(!ST.deck.length&&!ST._built){buildDeck();ST._built=true;}
  var sb=$('#sb');
  var opts=CATS.map(function(c){return '<option'+(c===ST.cat?' selected':'')+'>'+esc(c)+'</option>';}).join('');
  var top='<div class="card"><div class="form"><div><label for="fcat">Category</label><select id="fcat">'+opts+'</select></div><div><label for="fmode">Show</label><select id="fmode"><option value="all"'+(ST.mode==='all'?' selected':'')+'>All cards</option><option value="due"'+(ST.mode==='due'?' selected':'')+'>Cards I have not mastered</option></select></div></div></div>';
  if(!ST.deck.length){sb.innerHTML=top+'<div class="notice info">No cards to show here. Try another category, or choose All cards.</div>';bindCat();return;}
  var c=ST.deck[ST.i];
  sb.innerHTML=top+'<div class="tiny">Card '+(ST.i+1)+' of '+ST.deck.length+' &middot; '+esc(c.c)+'</div><div class="prog"><i style="width:'+Math.round(100*(ST.i+1)/ST.deck.length)+'%"></i></div>'+
  '<button class="fc'+(ST.flip?' back':'')+'" id="fc">'+(ST.flip?esc(c.a)+'<small>Tap to flip back</small>':esc(c.q)+'<small>Tap to show the answer</small>')+'</button>'+
  (ST.flip?chips(c.s)+'<div class="row" style="margin-top:12px"><button class="btn teal" id="kn">I knew it</button><button class="btn ghost" id="rv">Review again</button></div>':'<div class="row" style="margin-top:12px"><button class="btn ghost sm" id="sk">Skip</button></div>');
  bindCat();
  $('#fc').onclick=function(){ST.flip=!ST.flip;drawCards();};
  if(ST.flip){$('#kn').onclick=function(){rate(true);};$('#rv').onclick=function(){rate(false);};}else{$('#sk').onclick=function(){advance();};}
}
function bindCat(){var a=$('#fcat'),b=$('#fmode');if(a)a.onchange=function(){ST.cat=a.value;buildDeck();drawCards();};if(b)b.onchange=function(){ST.mode=b.value;buildDeck();drawCards();};}
function rate(ok){var c=ST.deck[ST.i];var r=S.cards[c.id]||{k:0,n:0};r.n++;r.k=ok?r.k+1:0;S.cards[c.id]=r;save();advance();}
function advance(){ST.flip=false;ST.i++;if(ST.i>=ST.deck.length){buildDeck();if(!ST.deck.length){ST._built=true;}}drawCards();}
function qpool(){return CARDS.filter(function(c){return c.a.length<=120;});}
function drawQuiz(){
  var sb=$('#sb');
  if(!ST.quiz){
    sb.innerHTML='<div class="card"><h2>Quick quiz</h2><p>Ten multiple-choice questions drawn from the study cards. Short answers only.</p><div class="form"><div><label for="qcat">Category</label><select id="qcat">'+CATS.map(function(c){return '<option'+(c===ST.cat?' selected':'')+'>'+esc(c)+'</option>';}).join('')+'</select></div></div><br><button class="btn amber" id="qs">Start quiz</button></div>'+(S.quiz.length?'<div class="card"><h3>Recent quizzes</h3>'+S.quiz.slice(0,5).map(function(q){return '<div>'+new Date(q.d).toLocaleDateString()+' &middot; '+q.c+' / '+q.t+' ('+esc(q.cat)+')</div>';}).join('')+'</div>':'');
    $('#qs').onclick=function(){
      ST.cat=$('#qcat').value;
      var pool=qpool().filter(function(c){return ST.cat==='All'||c.c===ST.cat;});
      var all=qpool();var qs=shuffle(pool).slice(0,10).map(function(c){
        var same=all.filter(function(x){return x!==c&&x.c===c.c&&x.a!==c.a;});
        if(same.length<3)same=all.filter(function(x){return x!==c&&x.a!==c.a;});
        var dd=shuffle(same).slice(0,3).map(function(x){return x.a;});
        return {c:c,opts:shuffle([c.a].concat(dd))};});
      ST.quiz={qs:qs,i:0,cor:0,done:false};drawQuiz();};
    return;
  }
  var Q=ST.quiz;
  if(Q.i>=Q.qs.length){
    S.quiz.unshift({d:new Date().toISOString(),c:Q.cor,t:Q.qs.length,cat:ST.cat});S.quiz=S.quiz.slice(0,20);save();
    sb.innerHTML='<div class="card"><h2>Quiz finished</h2><p class="stat">'+Q.cor+' / '+Q.qs.length+'</p><div class="row"><button class="btn amber" id="qa">Another quiz</button><a class="btn ghost" href="#/study/cards">Flashcards</a></div></div>';
    $('#qa').onclick=function(){ST.quiz=null;drawQuiz();};return;
  }
  var q=Q.qs[Q.i];
  sb.innerHTML='<div class="tiny">Question '+(Q.i+1)+' of '+Q.qs.length+' &middot; '+esc(q.c.c)+'</div><div class="prog"><i style="width:'+Math.round(100*Q.i/Q.qs.length)+'%"></i></div><div class="card"><div class="q">'+esc(q.c.q)+'</div><div class="opts">'+q.opts.map(function(o,i){return '<button class="opt" data-i="'+i+'"><span class="n">'+(i+1)+'</span><span>'+esc(o)+'</span></button>';}).join('')+'</div><div id="fb" aria-live="polite"></div></div>';
  Array.prototype.forEach.call(sb.querySelectorAll('.opt'),function(b){b.onclick=function(){
    var i=+b.getAttribute('data-i');var ok=q.opts[i]===q.c.a;if(ok)Q.cor++;
    Array.prototype.forEach.call(sb.querySelectorAll('.opt'),function(x,j){x.disabled=true;if(q.opts[j]===q.c.a)x.classList.add('right');else if(j===i)x.classList.add('wrong');});
    $('#fb').innerHTML='<div class="fb '+(ok?'ok':'bad')+'"><b>'+(ok?'Correct':'Not quite')+'</b><div>'+esc(q.c.a)+'</div>'+chips(q.c.s)+'<div style="margin-top:10px"><button class="btn amber" id="qn">Next</button></div></div>';
    $('#qn').focus();$('#qn').onclick=function(){Q.i++;drawQuiz();};};});
}
function drawFees(){
  var f=CARDS.filter(function(c){return c.c==='Fees';});
  $('#sb').innerHTML='<div class="card"><h2>Fee quick table</h2><p class="tiny">Texas fees include a $1 administrative fee (not charged by mail). Source: DPS Driver License Fees page, checked '+CHECKED+'.</p><table><tr><th>Service</th><th>Fee and term</th></tr>'+f.map(function(c){return '<tr><td>'+esc(c.q.replace(/\?$/,''))+'</td><td>'+esc(c.a)+'</td></tr>';}).join('')+'</table>'+chips(['fees','vets'])+'</div>';
}

/* ---------- INTERVIEW ---------- */
function rInterview(){
  var h='<h1>Interview prep</h1><p class="lead">DPS does not publish its interview list, so these are practice questions. Each has a STAR answer (Situation, Task, Action, Result) built from your real work history. Fill in the [brackets] with true details.</p><div class="notice"><b>Rules for your answers</b><ul>'+IV_RULES.map(function(r){return '<li>'+esc(r)+'</li>';}).join('')+'</ul></div><div class="row"><button class="btn teal" id="rq">Random question</button></div>';
  IV.forEach(function(x,i){var id='iv'+i;
    h+='<details id="'+id+'"><summary>'+(i+1)+'. '+esc(x.q)+'</summary><p class="mute"><i>Why they ask:</i> '+esc(x.why)+'</p>'+
    (x.bg.length?'<div class="chips">'+x.bg.map(function(b){return '<span class="chip">'+esc(BG[b])+'</span>';}).join('')+'</div>':'')+
    '<div class="star"><b>Situation</b><span>'+esc(x.S)+'</span><b>Task</b><span>'+esc(x.T)+'</span><b>Action</b><span>'+esc(x.A)+'</span><b>Result</b><span>'+esc(x.R)+'</span></div>'+
    '<ul>'+x.tips.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul>'+
    '<label for="n'+i+'">My real example (saved on this device only)</label><textarea id="n'+i+'" data-k="'+i+'" placeholder="Write your true story here. Do not include any customer\u2019s real personal information.">'+esc(S.notes[i]||'')+'</textarea></details>';});
  h+='<div class="notice info">Education question: you did not finish your Kaplan University degree. Say \u201ccoursework, not completed.\u201d Never claim a degree.</div>';
  view.innerHTML=h;
  Array.prototype.forEach.call(view.querySelectorAll('textarea'),function(t){t.oninput=function(){S.notes[t.getAttribute('data-k')]=t.value;save();};});
  $('#rq').onclick=function(){var d=document.getElementById('iv'+Math.floor(Math.random()*IV.length));d.open=true;d.scrollIntoView({behavior:'smooth',block:'center'});};
}

/* ---------- COMPARE ---------- */
function rCompare(){
  view.innerHTML='<h1>Maryland MVA vs Texas DPS</h1><p class="lead">Quick differences from your 2024 Maryland MVA work. Maryland figures come from the MVA fee listing effective September 1, 2025 and MVA pages. Texas figures come from DPS pages.</p>'+
  COMPARE.map(function(r){return '<div class="card"><h3>'+esc(r.t)+'</h3><div class="cmp"><div class="md"><b>Maryland MVA</b><br>'+esc(r.md)+'</div><div class="tx"><b>Texas DPS</b><br>'+esc(r.tx)+'</div></div>'+chips(r.s)+'</div>';}).join('');
}

/* ---------- JOB ---------- */
function rJob(){
  view.innerHTML='<h1>The job</h1><div class="notice">'+esc(JOB.titleNote)+'</div>'+
  '<h2>Facts with sources</h2>'+JOB.facts.map(function(f){return '<div class="card"><h3>'+esc(f.l)+'</h3><p>'+esc(f.v)+'</p>'+chips(f.s)+'</div>';}).join('')+
  '<h2>How you compare to the minimums</h2><div class="card"><ul><li><b>Customer service experience (1 year):</b> your Maryland MVA Customer Service Representative job in 2024 and earlier office and customer-facing roles. List exact dates on the application.</li><li><b>High school diploma or equivalent:</b> confirm yours before applying. This app does not know it.</li><li><b>Education:</b> Kaplan University coursework, not completed. Never write a degree.</li><li><b>Hours:</b> see the first gap below.</li></ul></div>'+
  '<h2>Gaps and honest cautions</h2><div class="card"><ul>'+JOB.gaps.map(function(g){return '<li>'+esc(g)+'</li>';}).join('')+'</ul></div>'+
  '<h2>Where to apply</h2><div class="card"><p>Search for \u201cDPS - DLD - License Specialist\u201d on <a target="_blank" rel="noopener" href="'+esc(SRC.capps.u)+'">CAPPS Recruit</a> or <a target="_blank" rel="noopener" href="'+esc(SRC.wit.u)+'">WorkInTexas</a>. DPS offices I saw in postings near you: Plano, McKinney, Denton and Garland (job-board listings, not a guarantee any are open now).</p></div>';
}

/* ---------- PROGRESS ---------- */
function rProgress(){
  var h='<h1>Progress</h1>';
  if(!S.hist.length){h+='<div class="notice info">No shifts yet. Start one in the Shift simulator.</div>';}
  else{
    var tot=S.hist.reduce(function(a,x){return a+x.dec;},0),cor=S.hist.reduce(function(a,x){return a+x.cor;},0);
    h+='<div class="grid g4"><div class="card"><span class="stat">'+S.hist.length+'</span><span class="sec">Shifts</span></div><div class="card"><span class="stat">'+Math.round(100*cor/tot)+'%</span><span class="sec">Overall accuracy</span></div><div class="card"><span class="stat">'+S.hist.reduce(function(a,x){return Math.max(a,x.pts);},0)+'</span><span class="sec">Best score</span></div><div class="card"><span class="stat">'+Object.keys(S.cards).filter(function(k){return S.cards[k].k>=2;}).length+' / '+CARDS.length+'</span><span class="sec">Cards mastered</span></div></div>';
    h+='<div class="card"><h2>Accuracy by scenario type (all time)</h2><table><tr><th>Type</th><th>Correct</th><th>Accuracy</th></tr>'+Object.keys(TYPES).filter(function(k){return S.type[k];}).map(function(k){var b=S.type[k];return '<tr><td>'+esc(TYPES[k])+'</td><td>'+b.c+' / '+b.t+'</td><td>'+Math.round(100*b.c/b.t)+'%</td></tr>';}).join('')+'</table></div>';
    h+='<div class="card"><h2>Accuracy by decision type</h2><table><tr><th>Decision</th><th>Correct</th><th>Accuracy</th></tr>'+Object.keys(KIND).filter(function(k){return S.kind[k];}).map(function(k){var b=S.kind[k];return '<tr><td>'+esc(KIND[k])+'</td><td>'+b.c+' / '+b.t+'</td><td>'+Math.round(100*b.c/b.t)+'%</td></tr>';}).join('')+'</table></div>';
    h+='<div class="card"><h2>Recent shifts</h2><table><tr><th>Date</th><th>Customers</th><th>Score</th><th>Accuracy</th><th>Time</th></tr>'+S.hist.slice(0,12).map(function(x){return '<tr><td>'+new Date(x.d).toLocaleString()+'</td><td>'+x.n+'</td><td>'+x.pts+' / '+x.max+'</td><td>'+x.acc+'%</td><td>'+fmt(x.secs)+'</td></tr>';}).join('')+'</table></div>';
  }
  h+='<div class="card"><h3>Your data</h3><p class="tiny">Saved only in this browser on this device. No accounts, no personal information collected.</p><button class="btn danger sm" id="rs">Reset all progress</button></div>';
  view.innerHTML=h;$('#rs').onclick=function(){if(confirm('Erase all shifts, card progress, quiz scores and interview notes on this device?')){localStorage.removeItem(KEY);S=load();SH=null;ST.deck=[];ST._built=false;rProgress();}};
}

/* ---------- SOURCES ---------- */
function rSources(){
  var keys=Object.keys(SRC).filter(function(k){return k!=='practice';});
  view.innerHTML='<h1>Sources</h1><p class="lead">All rules in the app come from these pages. Dates show the page date when the page shows one and the day I checked it. DPS pages can change. Always follow current DPS policy and your supervisor.</p>'+
  '<div class="notice"><b>Not official.</b> This is an independent practice app. It is not affiliated with Texas DPS and uses no DPS logo or seal. Coaching items marked \u201cGeneral customer-service practice\u201d are not DPS rules.</div>'+
  '<div class="card"><table><tr><th>Source</th><th>Date</th></tr>'+keys.map(function(k){var s=SRC[k];return '<tr><td><a target="_blank" rel="noopener" href="'+esc(s.u)+'">'+esc(s.t)+'</a></td><td>'+esc(s.d)+'</td></tr>';}).join('')+'</table></div>'+
  '<h2>Known gaps</h2><div class="card"><ul>'+JOB.gaps.map(function(g){return '<li>'+esc(g)+'</li>';}).join('')+'<li>I did not find the knowledge-test passing score or the exact vision standard on a DPS page I could read, so they are not in the app.</li><li>DPS publishes its Driver License fee page with the original date September 29, 2020. I used the fees shown on the page on '+CHECKED+'.</li></ul></div>';
}

/* ---------- boot + service worker ---------- */
route();
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('sw.js').then(function(reg){
    function show(){var u=$('#update');u.hidden=false;$('#updBtn').onclick=function(){if(reg.waiting)reg.waiting.postMessage('skipWaiting');setTimeout(function(){location.reload();},300);};}
    if(reg.waiting&&navigator.serviceWorker.controller)show();
    reg.addEventListener('updatefound',function(){var w=reg.installing;if(!w)return;w.addEventListener('statechange',function(){if(w.state==='installed'&&navigator.serviceWorker.controller)show();});});
    setInterval(function(){reg.update().catch(function(){});},3600000);
  }).catch(function(){});
  navigator.serviceWorker.addEventListener('controllerchange',function(){});
}
})();
