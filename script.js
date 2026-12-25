'use strict';
/* 267 Interview Prep AI - local rule-based demo, not a cloud LLM.
   Coverage = keyword matching against fixed model points. */
var STORAGE_KEY = 'tousi267_attempts_v1';

function P(label, keywords) { return { label: label, keywords: keywords }; }
function Q(id, category, difficulty, question, points) {
  return { id: id, category: category, difficulty: difficulty, question: question, points: points };
}

var QUESTIONS = [
  Q('fe1','Frontend','Easy','What is the difference between let, const and var in JavaScript?',[
    P('Block scope for let and const',['block scope','block-scoped']),
    P('var is function scoped and hoisted',['function scope','function-scoped','hoisted','hoisting']),
    P('const cannot be reassigned',['cannot be reassigned','not reassigned','reassignment']),
    P('Prefer const, then let, avoid var',['prefer const','avoid var','use const'])]),
  Q('fe2','Frontend','Medium','How does the browser render a web page, from HTML to pixels?',[
    P('Parses HTML into the DOM tree',['dom','parse','parsing']),
    P('Parses CSS into the CSSOM',['cssom']),
    P('Layout calculates sizes and positions',['layout','reflow']),
    P('Paint and composite draw the pixels',['paint','composite','compositing'])]),
  Q('fe3','Frontend','Medium','What is event delegation and why is it useful?',[
    P('One listener on a parent element',['parent','ancestor']),
    P('Events bubble up from children',['bubble','bubbling','propagat']),
    P('Works for dynamically added elements',['dynamic','added later','new elements']),
    P('Fewer listeners means less memory and setup',['fewer listeners','memory','performance'])]),
  Q('fe4','Frontend','Hard','How would you make a slow web page load faster?',[
    P('Measure first with profiling or Lighthouse',['measure','lighthouse','profile','profiling']),
    P('Reduce and compress assets, lazy load images',['compress','minify','lazy load','lazy-load','bundle']),
    P('Cache static assets and use a CDN',['cache','caching','cdn']),
    P('Reduce render-blocking work and main-thread blocking',['render-blocking','render blocking','main thread','blocking'])]),
  Q('fe5','Frontend','Easy','What does responsive design mean and how do you build it?',[
    P('Layout adapts to screen size',['screen size','viewport','adapts']),
    P('Media queries change styles at breakpoints',['media quer','breakpoint']),
    P('Flexible units and fluid grids instead of fixed pixels',['flexible','fluid','percentage','rem','flexbox','grid']),
    P('Test on real devices or device sizes',['test','device','mobile'])]),

  Q('be1','Backend','Easy','What is the difference between GET and POST in HTTP?',[
    P('GET retrieves data and should not change state',['retrieve','read','idempotent','safe']),
    P('POST sends data to create or process',['create','submit','send data']),
    P('GET parameters go in the URL query string',['query string','url']),
    P('POST data goes in the request body',['request body','body'])]),
  Q('be2','Backend','Medium','How do you store user passwords safely?',[
    P('Never store plain text passwords',['plain text','plaintext','never store']),
    P('Hash with a slow algorithm such as bcrypt or Argon2',['bcrypt','argon2','hash']),
    P('Use a unique salt per password',['salt']),
    P('Add rate limiting or lockout against brute force',['rate limit','brute force','lockout'])]),
  Q('be3','Backend','Medium','What is database indexing and what does it cost?',[
    P('An index speeds up lookups like a book index',['lookup','search','faster queries','speed']),
    P('Commonly a B-tree structure',['b-tree','btree','b tree']),
    P('Costs extra storage space',['storage','space','disk']),
    P('Slows down writes because the index must update',['write','insert','update cost','slower writes'])]),
  Q('be4','Backend','Hard','How would you design a URL shortener service?',[
    P('Generate a short unique code per long URL',['unique code','short code','base62','encode']),
    P('Store the code to URL mapping in a database',['mapping','database','store']),
    P('Redirect requests with a 301 or 302 response',['redirect','301','302']),
    P('Cache hot links and handle collisions or expiry',['cache','collision','expiry','expire'])]),
  Q('be5','Backend','Medium','What is the difference between authentication and authorization?',[
    P('Authentication proves who you are',['who you are','identity','login','verify identity']),
    P('Authorization decides what you may access',['permission','access','allowed','what you can']),
    P('Authentication happens first',['first','before authorization']),
    P('Example: login versus admin-only page',['admin','example','role'])]),

  Q('py1','Python and Data','Easy','What is the difference between a list and a tuple in Python?',[
    P('Lists are mutable, tuples are immutable',['mutable','immutable']),
    P('Syntax: square brackets versus parentheses',['bracket','parenthes']),
    P('Tuples can be dictionary keys when hashable',['dictionary key','hashable','dict key']),
    P('Use tuples for fixed data, lists for changing data',['fixed','changing','collection'])]),
  Q('py2','Python and Data','Medium','How do you remove duplicate values from a list while keeping order?',[
    P('Track values already seen in a set',['seen','set']),
    P('Iterate once through the list',['iterate','loop','once']),
    P('Append only values not seen before',['append','not seen','first time']),
    P('This runs in linear time',['linear','o(n)','time complexity'])]),
  Q('py3','Python and Data','Medium','What is the difference between SQL and NoSQL databases?',[
    P('SQL uses tables with a fixed schema',['table','schema','relational']),
    P('NoSQL stores documents or key-value pairs with flexible schema',['document','key-value','flexible']),
    P('SQL supports joins and strong consistency',['join','consistency','acid']),
    P('Choose based on data shape and scale needs',['scale','data shape','use case','depends'])]),
  Q('py4','Python and Data','Hard','A query is slow in production. How do you debug it?',[
    P('Reproduce and measure with EXPLAIN or query plan',['explain','query plan','measure']),
    P('Check for missing indexes and full table scans',['index','table scan','full scan']),
    P('Look at data volume and N+1 query patterns',['n+1','volume','rows']),
    P('Fix, then re-measure to confirm improvement',['re-measure','verify','confirm','benchmark'])]),
  Q('py5','Python and Data','Easy','What does an API return and how do you handle its errors?',[
    P('Usually JSON data with a status code',['json','status code']),
    P('Check for 4xx client and 5xx server errors',['4xx','5xx','client error','server error']),
    P('Handle timeouts and network failures',['timeout','network']),
    P('Retry only safe or idempotent requests, with backoff',['retry','backoff','idempotent'])]),

  Q('bh1','Behavioural','Easy','Tell me about yourself.',[
    P('Present: current role or focus',['currently','present','working on','focus']),
    P('Past: relevant experience or projects',['experience','project','built','background']),
    P('Future: what you want next and why this role',['next','goal','this role','looking for']),
    P('Keep it short and relevant to the job',['relevant','brief','short'])]),
  Q('bh2','Behavioural','Medium','Tell me about a difficult bug you fixed.',[
    P('Situation: what was broken and its impact',['situation','broken','impact','users']),
    P('How you investigated: logs, reproduction, isolation',['log','reproduce','debug','isolate','investigat']),
    P('The root cause you found',['root cause','cause was','found that']),
    P('Fix, verification and what you learned',['fix','verif','learned','test'])]),
  Q('bh3','Behavioural','Medium','How do you handle a deadline you cannot meet?',[
    P('Flag the risk early, not at the deadline',['early','flag','communicate','inform']),
    P('Explain impact with facts, not excuses',['impact','facts','reason']),
    P('Propose options: cut scope, add help, move date',['scope','options','priorit','trade-off','tradeoff']),
    P('Agree a new plan and update stakeholders',['plan','update','agree'])]),
  Q('bh4','Behavioural','Hard','Describe a disagreement with a teammate and how you resolved it.',[
    P('State the disagreement neutrally, without blame',['disagreement','different view','blame']),
    P('Listened to their reasoning and data',['listened','their reasoning','understood']),
    P('Decided with evidence or a small experiment',['evidence','data','experiment','test']),
    P('Outcome and what changed afterwards',['outcome','result','afterwards','learned'])]),
  Q('bh5','Behavioural','Easy','Why should we hire you?',[
    P('Match your skills to the job requirements',['skills','requirements','match']),
    P('Give proof: projects, results or numbers',['project','result','built','proof','example']),
    P('Show how you learn and take ownership',['learn','ownership','responsibility']),
    P('Connect your goals with the company direction',['goal','company','grow','long term','long-term'])])
];

var RUBRIC = [
  { key:'clarity', label:'Clarity', hint:'Could a listener follow it first time?' },
  { key:'depth', label:'Depth', hint:'Did you explain why, not only what?' },
  { key:'examples', label:'Examples', hint:'Did you give a concrete example?' },
  { key:'structure', label:'Structure', hint:'Clear opening, points in order, clean close?' }
];

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function normalize(s){return ' '+String(s||'').toLowerCase().replace(/[^a-z0-9+]+/g,' ').replace(/\s+/g,' ').trim()+' ';}
function checkCoverage(question, answer){
  var hay = normalize(answer);
  var results = question.points.map(function(point){
    var matched = null;
    for (var i=0;i<point.keywords.length;i++){
      var kw = normalize(point.keywords[i]).trim();
      /* allow keyword stems like "propagat" to match "propagation" */
      if (hay.indexOf(' '+kw) !== -1) { matched = point.keywords[i]; break; }
    }
    return { label: point.label, keywords: point.keywords.slice(), covered: !!matched, matched: matched };
  });
  var covered = results.filter(function(r){return r.covered;}).length;
  return { results: results, covered: covered, total: results.length,
           percent: results.length ? Math.round(covered/results.length*100) : 0 };
}
function storageGet(){
  try { var raw = localStorage.getItem(STORAGE_KEY); var v = raw ? JSON.parse(raw) : []; return Array.isArray(v) ? v : []; }
  catch(e){ return []; }
}
function storageSet(v){ try { localStorage.setItem(STORAGE_KEY, JSON.stringify(v)); return true; } catch(e){ return false; } }

var state = { currentId:null, attempts:storageGet(), lastCoverage:null,
              timer:{ total:300, left:300, running:false, handle:null } };
function byId(id){ return document.getElementById(id); }
function currentQuestion(){ for (var i=0;i<QUESTIONS.length;i++) if (QUESTIONS[i].id===state.currentId) return QUESTIONS[i]; return null; }
function wordCount(s){ var t=String(s||'').trim(); return t ? t.split(/\s+/).length : 0; }

function renderStats(){
  var a = state.attempts;
  var distinct = {}; a.forEach(function(x){ distinct[x.questionId]=true; });
  var avgCov = a.length ? Math.round(a.reduce(function(s,x){return s+x.coverage;},0)/a.length) : 0;
  var avgSelf = a.length ? (a.reduce(function(s,x){return s+x.selfAvg;},0)/a.length).toFixed(1) : '0.0';
  var best = a.length ? Math.max.apply(null, a.map(function(x){return x.coverage;})) : 0;
  byId('stats').innerHTML =
    '<div class="stat"><b>'+a.length+'</b><span>Attempts saved</span></div>'+
    '<div class="stat"><b>'+Object.keys(distinct).length+' / '+QUESTIONS.length+'</b><span>Questions attempted</span></div>'+
    '<div class="stat"><b>'+avgCov+'%</b><span>Average coverage</span></div>'+
    '<div class="stat"><b>'+avgSelf+' / 5</b><span>Average self-score</span></div>'+
    '<div class="stat"><b>'+best+'%</b><span>Best coverage</span></div>';
  var cats = [];
  QUESTIONS.forEach(function(q){ if (cats.indexOf(q.category)===-1) cats.push(q.category); });
  byId('catStats').innerHTML = cats.map(function(cat){
    var qs = QUESTIONS.filter(function(q){return q.category===cat;});
    var at = a.filter(function(x){return x.category===cat;});
    var d = {}; at.forEach(function(x){d[x.questionId]=true;});
    var avg = at.length ? Math.round(at.reduce(function(s,x){return s+x.coverage;},0)/at.length)+'%' : 'not attempted';
    return '<tr><td>'+esc(cat)+'</td><td>'+Object.keys(d).length+' / '+qs.length+'</td><td>'+at.length+'</td><td>'+esc(avg)+'</td></tr>';
  }).join('');
}

function renderQuestions(){
  var cat = byId('filterCategory').value, diff = byId('filterDifficulty').value;
  var attempted = {}; state.attempts.forEach(function(x){attempted[x.questionId]=true;});
  var list = QUESTIONS.filter(function(q){
    return (cat==='all'||q.category===cat) && (diff==='all'||q.difficulty===diff);
  });
  byId('bankNote').textContent = 'Showing '+list.length+' of '+QUESTIONS.length+' seeded questions across 4 categories. Model points stay hidden until you check coverage.';
  byId('questionList').innerHTML = list.length ? list.map(function(q){
    return '<button type="button" class="qItem'+(q.id===state.currentId?' active':'')+'" data-qid="'+esc(q.id)+'">'+
      '<span class="tag">'+esc(q.category)+' - '+esc(q.difficulty)+'</span>'+
      (attempted[q.id] ? ' <span class="done">attempted</span>' : '')+
      '<br>'+esc(q.question)+'</button>';
  }).join('') : '<p class="muted">No questions match those filters.</p>';
  Array.prototype.forEach.call(byId('questionList').querySelectorAll('[data-qid]'), function(btn){
    btn.addEventListener('click', function(){ selectQuestion(btn.getAttribute('data-qid')); });
  });
}

function selectQuestion(id){
  state.currentId = id; state.lastCoverage = null;
  var q = currentQuestion(); if (!q) return;
  byId('currentMeta').textContent = q.category+' - '+q.difficulty+' - '+q.points.length+' model points';
  byId('currentQuestion').textContent = q.question;
  byId('coverageBox').hidden = true;
  byId('errorMsg').textContent = ''; byId('saveMsg').textContent = '';
  renderQuestions();
}

function fmt(sec){ var m=Math.floor(sec/60), s=sec%60; return (m<10?'0':'')+m+':'+(s<10?'0':'')+s; }
function renderTimer(){
  var el = byId('timerDisplay'); el.textContent = fmt(state.timer.left);
  el.className = 'timer' + (state.timer.left<=30 && state.timer.left>0 ? ' low' : '');
}
function stopTimer(){ if (state.timer.handle) clearInterval(state.timer.handle); state.timer.handle=null; state.timer.running=false; }
function resetTimer(){
  stopTimer();
  state.timer.total = parseInt(byId('timerMinutes').value,10)*60;
  state.timer.left = state.timer.total;
  byId('timerMsg').textContent = ''; renderTimer();
}
function startTimer(){
  if (state.timer.running) return;
  if (state.timer.left<=0) resetTimer();
  state.timer.running = true;
  byId('timerMsg').textContent = 'Timer running. Answer out loud, then type the key points.';
  state.timer.handle = setInterval(function(){
    state.timer.left -= 1;
    if (state.timer.left<=0){
      state.timer.left = 0; stopTimer();
      byId('timerMsg').textContent = 'Time up. Wrap up with a closing line, then check coverage.';
    }
    renderTimer();
  },1000);
}

function renderRubric(){
  byId('rubric').innerHTML = RUBRIC.map(function(r){
    var opts=''; for (var i=1;i<=5;i++) opts += '<option value="'+i+'"'+(i===3?' selected':'')+'>'+i+'</option>';
    return '<div class="row"><label>'+esc(r.label)+' <select id="rubric-'+esc(r.key)+'">'+opts+'</select></label><p>'+esc(r.hint)+'</p></div>';
  }).join('');
  RUBRIC.forEach(function(r){ byId('rubric-'+r.key).addEventListener('change', renderRubricAvg); });
  renderRubricAvg();
}
function rubricScores(){
  var out={}; RUBRIC.forEach(function(r){ out[r.key]=parseInt(byId('rubric-'+r.key).value,10); }); return out;
}
function rubricAvg(scores){
  var vals = RUBRIC.map(function(r){return scores[r.key];});
  return vals.reduce(function(a,b){return a+b;},0)/vals.length;
}
function renderRubricAvg(){ byId('rubricAvg').textContent = 'Self-score average: '+rubricAvg(rubricScores()).toFixed(1)+' / 5'; }

function doCheck(){
  var q = currentQuestion();
  if (!q){ byId('errorMsg').textContent='Pick a question first.'; return null; }
  var answer = byId('answerText').value;
  if (wordCount(answer) < 10){ byId('errorMsg').textContent='Write at least 10 words before checking coverage.'; return null; }
  byId('errorMsg').textContent='';
  var cov = checkCoverage(q, answer);
  state.lastCoverage = cov;
  byId('coverageBox').hidden = false;
  byId('coverageScore').textContent = cov.covered+' of '+cov.total+' model points ('+cov.percent+'%)';
  byId('coverageFill').style.width = cov.percent+'%';
  byId('coverageList').innerHTML = cov.results.map(function(r){
    return '<li class="'+(r.covered?'hit':'miss')+'"><strong>'+(r.covered?'Covered':'Missed')+':</strong> '+esc(r.label)+
      '<br><span class="kw">'+(r.covered ? 'Matched keyword: '+esc(r.matched) : 'Keywords that would count: '+esc(r.keywords.join(', ')))+'</span></li>';
  }).join('');
  return cov;
}

function renderHistory(){
  var a = state.attempts.slice().reverse();
  byId('historyList').innerHTML = a.length ? a.map(function(x){
    return '<div class="historyItem"><span><strong>'+esc(x.question)+'</strong><br>'+esc(x.category)+' - '+esc(x.date)+
      ' - coverage '+x.coverage+'% - self-score '+Number(x.selfAvg).toFixed(1)+' / 5 - '+x.words+' words</span>'+
      '<button type="button" data-del="'+esc(x.id)+'">Delete</button></div>';
  }).join('') : '<p class="muted">No attempts saved yet. Practise a question, check coverage, score yourself, then save.</p>';
  Array.prototype.forEach.call(byId('historyList').querySelectorAll('[data-del]'), function(btn){
    btn.addEventListener('click', function(){
      state.attempts = state.attempts.filter(function(x){ return String(x.id)!==btn.getAttribute('data-del'); });
      storageSet(state.attempts); renderStats(); renderQuestions(); renderHistory();
    });
  });
}

function init(){
  var cats=[]; QUESTIONS.forEach(function(q){ if(cats.indexOf(q.category)===-1) cats.push(q.category); });
  byId('filterCategory').innerHTML = '<option value="all">All categories</option>' +
    cats.map(function(c){return '<option>'+esc(c)+'</option>';}).join('');
  byId('filterCategory').addEventListener('change', renderQuestions);
  byId('filterDifficulty').addEventListener('change', renderQuestions);
  byId('btnRandom').addEventListener('click', function(){
    var cat=byId('filterCategory').value, diff=byId('filterDifficulty').value;
    var pool=QUESTIONS.filter(function(q){return (cat==='all'||q.category===cat)&&(diff==='all'||q.difficulty===diff);});
    if (!pool.length){ byId('errorMsg').textContent='No question matches those filters.'; return; }
    selectQuestion(pool[Math.floor(Math.random()*pool.length)].id);
  });
  byId('timerMinutes').addEventListener('change', resetTimer);
  byId('btnTimerStart').addEventListener('click', startTimer);
  byId('btnTimerPause').addEventListener('click', function(){ stopTimer(); byId('timerMsg').textContent='Timer paused at '+fmt(state.timer.left)+'.'; });
  byId('btnTimerReset').addEventListener('click', resetTimer);
  byId('answerText').addEventListener('input', function(){
    byId('wordCount').textContent = wordCount(byId('answerText').value)+' words';
  });
  byId('btnCheck').addEventListener('click', doCheck);
  byId('btnClearAnswer').addEventListener('click', function(){
    byId('answerText').value=''; byId('wordCount').textContent='0 words';
    byId('coverageBox').hidden=true; state.lastCoverage=null;
  });
  byId('btnSave').addEventListener('click', function(){
    var q=currentQuestion();
    if (!q){ byId('errorMsg').textContent='Pick a question first.'; return; }
    var cov = state.lastCoverage || doCheck();
    if (!cov) return;
    var scores=rubricScores();
    var attempt={ id:Date.now(), questionId:q.id, question:q.question, category:q.category,
      difficulty:q.difficulty, date:new Date().toISOString().slice(0,10),
      coverage:cov.percent, covered:cov.covered, totalPoints:cov.total,
      scores:scores, selfAvg:Math.round(rubricAvg(scores)*10)/10,
      words:wordCount(byId('answerText').value) };
    state.attempts.push(attempt);
    var saved=storageSet(state.attempts);
    byId('saveMsg').textContent = saved ? 'Attempt saved in this browser.' :
      'Attempt kept for this session only: browser storage was unavailable.';
    renderStats(); renderQuestions(); renderHistory();
  });
  byId('btnClearHistory').addEventListener('click', function(){
    state.attempts=[]; storageSet(state.attempts);
    renderStats(); renderQuestions(); renderHistory();
    byId('saveMsg').textContent='History cleared.';
  });
  renderStats(); renderQuestions(); renderRubric(); renderHistory(); resetTimer();
  selectQuestion(QUESTIONS[0].id);
}
if (typeof document!=='undefined') document.addEventListener('DOMContentLoaded', init);
if (typeof window!=='undefined') window.App267={QUESTIONS:QUESTIONS,RUBRIC:RUBRIC,checkCoverage:checkCoverage,wordCount:wordCount};
