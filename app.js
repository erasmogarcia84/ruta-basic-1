(function(){
'use strict';

/* ---------- Nombre del alumno (se guarda solo en este navegador) ---------- */
var NKEY = 'ruta-basic1-nom';
var WHO = {n:'', g:'m'};
try { var rw = JSON.parse(localStorage.getItem(NKEY) || 'null'); if (rw && rw.n) { WHO.n = String(rw.n); WHO.g = rw.g === 'f' ? 'f' : 'm'; } } catch(e) {}
function cleanName(v){
  v = String(v || '').replace(/[^\p{L}\s'’·-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 24);
  return v ? v.charAt(0).toUpperCase() + v.slice(1) : '';
}
function guessG(n){ return /[aà]$/i.test(n) ? 'f' : /[^aàeèéiíïoòóuúü]$|o$/i.test(n) ? 'm' : null; }
function isVowel(n){ return /^[aeiouhàèéíïòóúü]/i.test(n); }
function artOf(n, g){ return isVowel(n) ? "l'" : (g === 'f' ? 'la ' : 'el '); }
var NOM = WHO.n || 'Alumne', ART = WHO.n ? artOf(WHO.n, WHO.g) : "l'";
function pers(v){ return v.replace(/\{art\}/g, ART).replace(/\{nom\}/g, NOM); }
function walk(o){ for (var k in o) { var v = o[k]; if (typeof v === 'string') o[k] = pers(v); else if (v && typeof v === 'object') walk(v); } }
walk(window.TOPICS); walk(window.ORAL); window.PRES_DEFAULT = pers(window.PRES_DEFAULT);
var splash = true;
try { if (sessionStorage.getItem('ruta-skip') === '1') { splash = false; sessionStorage.removeItem('ruta-skip'); } } catch(e) {}
var SP = {edit:false, g:WHO.n ? WHO.g : null, touched:false};

/* ---------- Datos y utilidades ---------- */
var PASS = 0.7;
var TOPICS = window.TOPICS, ORAL = window.ORAL, PLAN = window.PLAN;
var T = {}; TOPICS.forEach(function(t){ T[t.id] = t; });

function svg(inner, cls){ return '<svg class="' + (cls === undefined ? 'ic' : cls) + '" viewBox="0 0 24 24" aria-hidden="true">' + inner + '</svg>'; }
var I = {
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  back:'<path d="M15 5l-7 7 7 7"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  speaker:'<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 9a4 4 0 010 6"/>',
  play:'<path d="M7 5l12 7-12 7z"/>',
  mapa:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  oral:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  examen:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>',
  errors:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5h.01"/>',
  verbs:'<path d="M4 7h9M4 12h9M4 17h6"/><path d="M16 8l3 3-3 3M13 11h6"/>',
  pla:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'
};
var MODES = [
  {k:'flash', n:'Targetes', d:'Memoriza y gira la tarjeta', ic:'<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M8 3h8"/>'},
  {k:'pairs', n:'Parelles', d:'Une cada palabra con su pareja', ic:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="3"/><path d="M9 12h6"/>'},
  {k:'test',  n:'Test', d:'Elige la respuesta correcta', ic:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>'},
  {k:'cloze', n:'Completa', d:'Rellena el hueco de la frase', ic:'<path d="M4 18h16"/><path d="M7 12h3M13 12h4"/>'},
  {k:'order', n:'Ordena', d:'Construye la frase', ic:'<path d="M5 8h11l-3-3"/><path d="M19 16H8l3 3"/>'},
  {k:'type',  n:'Escriu', d:'Traduce y teclea', ic:'<rect x="3" y="7" width="18" height="11" rx="2"/><path d="M7 11h.01M11 11h.01M15 11h.01M8 15h8"/>'}
];
var MODE = {}; MODES.forEach(function(m){ MODE[m.k] = m; });

function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function sample(a, n){ return shuffle(a).slice(0, n); }
function range(n){ var r = []; for (var i = 0; i < n; i++) r.push(i); return r; }
function fmt(x){ return String(Math.round(x * 2) / 2).replace('.', ','); }
function fmt1(x){ return String(Math.round(x * 10) / 10).replace('.', ','); }

function norm(s){
  return String(s).replace(/[’‘´`]/g, "'").replace(/l\s*[.·•]\s*l/gi, 'l·l').toLowerCase()
    .replace(/[.,;:!?¿¡"«»()…]/g, ' ').replace(/[-–—]/g, ' ').replace(/\s+/g, ' ').trim();
}
function flat(s){ return norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/·/g, ''); }

/* ---------- Estado guardado (solo comodidad del visitante) ---------- */
var KEY = 'ruta-basic1-v1';
var DB = {stats:{}, done:{}, exam:{best:null, runs:0}, plan:{}, oral:{}, pres:null};
try { var raw = localStorage.getItem(KEY); if (raw) { var p = JSON.parse(raw); for (var k in p) DB[k] = p[k]; } } catch(e) {}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch(e) {} }

function isLit(tid, m){ return (DB.done[tid + ':' + m] || 0) >= (m === 'flash' ? 1 : PASS); }
function litCount(tid){ return MODES.filter(function(m){ return isLit(tid, m.k); }).length; }
function totalLit(){ return TOPICS.reduce(function(a, t){ return a + litCount(t.id); }, 0); }
function rec(id, s){
  var st = DB.stats[id] || (DB.stats[id] = {ok:0, ko:0, last:null});
  if (s >= 1) { st.ok++; st.last = 'ok'; } else { st.ko++; st.last = 'ko'; }
  save();
}
function getItem(id){
  var p = id.split(':'), t = T[p[0]]; if (!t) return null;
  var k = p[1], i = +p[2];
  if (k === 'v' && t.vocab[i]) return {t:t, k:k, i:i, v:t.vocab[i]};
  if (k === 'c' && t.cloze[i]) return {t:t, k:k, i:i, c:t.cloze[i]};
  if (k === 's' && t.sents[i]) return {t:t, k:k, i:i, s:t.sents[i]};
  return null;
}
function errIds(){ return Object.keys(DB.stats).filter(function(id){ return DB.stats[id].last === 'ko' && getItem(id); }); }

/* ---------- Voz (solo si el navegador tiene voz catalana) ---------- */
var CA = null;
function findVoice(){ try { CA = speechSynthesis.getVoices().filter(function(v){ return /^ca([-_]|$)/i.test(v.lang); })[0] || null; } catch(e) { CA = null; } }
if ('speechSynthesis' in window) {
  findVoice();
  try { speechSynthesis.addEventListener('voiceschanged', function(){ var had = !!CA; findVoice(); if (!!CA !== had && !(S && S.qs && !S.answered && S.qs[S.i] && S.qs[S.i].type === 'type')) render(); }); } catch(e) {}
}
function say(text){
  if (!CA) return;
  try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(String(text).replace(/…/g, '').replace(/___/g, '')); u.voice = CA; u.lang = CA.lang; u.rate = 0.85; speechSynthesis.speak(u); } catch(e) {}
}
function spk(text){ return CA ? '<button class="spk" type="button" data-act="say" data-s="' + esc(text) + '" aria-label="Escuchar">' + svg(I.speaker) + '</button>' : ''; }

/* ---------- Generación de preguntas ---------- */
function vid(t, i){ return t.id + ':v:' + i; }
function distract(t, i, k, n){
  var v = t.vocab[i], g = v[2], txt = v[k];
  var pool = t.vocab.filter(function(x, j){ return j !== i && x[k] !== txt && (!g || x[2] === g); }).map(function(x){ return x[k]; });
  pool = pool.filter(function(x, j){ return pool.indexOf(x) === j; });
  if (pool.length < n) {
    var more = t.vocab.filter(function(x, j){ return j !== i && x[k] !== txt; }).map(function(x){ return x[k]; });
    pool = pool.concat(more).filter(function(x, j, a){ return a.indexOf(x) === j; });
  }
  if (pool.length < n) {
    TOPICS.forEach(function(o){ o.vocab.forEach(function(x){ if (x[k] !== txt && pool.indexOf(x[k]) < 0) pool.push(x[k]); }); });
  }
  return sample(pool, n);
}
function qVocabMC(t, i){
  var v = t.vocab[i], toCa = Math.random() < 0.5, k = toCa ? 0 : 1;
  return {id:vid(t, i), t:t.id, type:'mc', prompt:toCa ? v[1] : v[0],
    sub:toCa ? '¿Cómo se dice en catalán?' : '¿Qué significa en castellano?',
    options:shuffle([v[k]].concat(distract(t, i, k, 3))), answer:v[k],
    note:v[0] + ' = ' + v[1], review:v[0] + ' = ' + v[1], say:v[0]};
}
function qVocabType(t, i){
  var v = t.vocab[i];
  return {id:vid(t, i), t:t.id, type:'type', prompt:v[1], sub:'Escríbelo en catalán', answer:v[0],
    note:'', review:v[1] + ' → ' + v[0], say:v[0]};
}
function qCloze(t, i){
  var c = t.cloze[i];
  return {id:t.id + ':c:' + i, t:t.id, type:'mc', cloze:true, prompt:c[0], sub:'Completa la frase',
    options:shuffle([c[1]].concat(c[2])), answer:c[1], note:c[3],
    review:c[0].replace('___', c[1]), say:c[0].replace('___', c[1])};
}
function qOrder(t, i){
  var s = t.sents[i], toks = s[0].split(' '), sh = toks, tries = 0;
  do { sh = shuffle(range(toks.length)); tries++; } while (tries < 8 && sh.every(function(x, j){ return x === j; }));
  return {id:t.id + ':s:' + i, t:t.id, type:'order', prompt:s[1], sub:'Ordena las palabras para formar la frase', tokens:sh.map(function(x){ return toks[x]; }),
    answer:s[0], note:'', review:s[1] + ' → ' + s[0], say:s[0]};
}
function qSentType(t, i){
  var s = t.sents[i];
  return {id:t.id + ':s:' + i, t:t.id, type:'type', sentence:true, prompt:s[1], sub:'Escribe la frase en catalán', answer:s[0],
    note:'', review:s[1] + ' → ' + s[0], say:s[0]};
}
function buildQs(t, mode){
  var qs = [];
  if (mode === 'test') qs = sample(range(t.vocab.length), 10).map(function(i){ return qVocabMC(t, i); });
  if (mode === 'cloze') qs = sample(range(t.cloze.length), 8).map(function(i){ return qCloze(t, i); });
  if (mode === 'order') qs = sample(range(t.sents.length), 6).map(function(i){ return qOrder(t, i); });
  if (mode === 'type') qs = shuffle(sample(range(t.vocab.length), 6).map(function(i){ return qVocabType(t, i); }).concat(sample(range(t.sents.length), 3).map(function(i){ return qSentType(t, i); })));
  return qs;
}
function makeFromId(id){
  var it = getItem(id); if (!it) return null;
  if (it.k === 'v') return Math.random() < 0.5 ? qVocabMC(it.t, it.i) : qVocabType(it.t, it.i);
  if (it.k === 'c') return qCloze(it.t, it.i);
  return Math.random() < 0.5 ? qOrder(it.t, it.i) : qSentType(it.t, it.i);
}
function buildExam(){
  var specs = shuffle(['v','v','v','v','v','v','c','c','c','c','c','c','tv','tv','ts','ts','o','o','o','o']);
  var order = shuffle(TOPICS), used = {}, qs = [];
  specs.forEach(function(sp, n){
    for (var tries = 0; tries < 14; tries++) {
      var t = tries < 3 ? order[(n + tries) % order.length] : TOPICS[Math.floor(Math.random() * TOPICS.length)];
      var q;
      if (sp === 'v') { var i = Math.floor(Math.random() * t.vocab.length); q = qVocabMC(t, i); }
      else if (sp === 'tv') { var i2 = Math.floor(Math.random() * t.vocab.length); q = qVocabType(t, i2); }
      else if (sp === 'c') { var i3 = Math.floor(Math.random() * t.cloze.length); q = qCloze(t, i3); }
      else if (sp === 'ts') { var i4 = Math.floor(Math.random() * t.sents.length); q = qSentType(t, i4); }
      else { var i5 = Math.floor(Math.random() * t.sents.length); q = qOrder(t, i5); }
      if (!used[q.id + q.type]) { used[q.id + q.type] = 1; qs.push(q); return; }
    }
  });
  return shuffle(qs);
}

function checkType(ans, val){
  var a = norm(ans), u = norm(val);
  if (u === a) return {s:1};
  if (flat(val) === flat(ans)) return {s:0.5, why:'acc'};
  var na = a.replace(/^(?:(?:el|la|els|les) |l')/, '');
  if (na !== a && (u === na || flat(val) === flat(na))) return {s:0.5, why:'art'};
  return {s:0};
}

/* ---------- Estado de la interfaz ---------- */
var view = 'mapa', topicId = null, S = null;
var VIEWS = ['mapa', 'verbs', 'oral', 'examen', 'errors', 'pla'];
function route(){
  var h = (location.hash || '').slice(1) || 'mapa';
  S = null;
  if (h.indexOf('t-') === 0 && T[h.slice(2)]) { view = 'topic'; topicId = h.slice(2); }
  else if (VIEWS.indexOf(h) >= 0) view = h;
  else view = 'mapa';
  render();
  window.scrollTo(0, 0);
}
function go(h){ S = null; if (location.hash === '#' + h) route(); else location.hash = h; }
window.addEventListener('hashchange', route);

/* ---------- Siguiente parada ---------- */
function nextStop(){
  var best = null;
  TOPICS.forEach(function(t){ var c = litCount(t.id); if (c < MODES.length && (!best || c < best.c)) best = {t:t, c:c}; });
  if (best) {
    var m = MODES.filter(function(m){ return !isLit(best.t.id, m.k); })[0];
    return {title:best.t.ca, sub:'Línia ' + best.t.n + ' · Estació: ' + m.n + '. ' + m.d + '.', attrs:'data-act="start" data-t="' + best.t.id + '" data-m="' + m.k + '"', cta:'Sortir'};
  }
  if (errIds().length) return {title:'Repàs d\'errors', sub:errIds().length + ' preguntes pendientes de repasar.', attrs:'data-act="starterrors"', cta:'Sortir'};
  return {title:'Simulacre d\'examen', sub:'Todas las estaciones están iluminadas. Pon a prueba todo el temario.', attrs:'data-act="startexam"', cta:'Sortir'};
}


/* ---------- Pantalla de bienvenida ---------- */
function logoSVG(){
  var stripes = ''; for (var i = 1; i < 9; i += 2) stripes += '<rect y="' + (i * 120 / 9).toFixed(2) + '" width="120" height="' + (120 / 9).toFixed(2) + '" fill="#da121a"/>';
  return '<svg class="logo" viewBox="0 0 120 120" role="img" aria-label="Logotipo de Ruta Bàsic 1: una burbuja de diálogo con la letra ç sobre las barras de la senyera"><defs><clipPath id="lc"><circle cx="60" cy="60" r="56"/></clipPath></defs>' +
    '<g clip-path="url(#lc)"><rect width="120" height="120" fill="#fcdd09"/>' + stripes + '</g><circle cx="60" cy="60" r="56" fill="none" stroke="#0b111b" stroke-width="4"/>' +
    '<path d="M30 36H90A12 12 0 0 1 102 48V74A12 12 0 0 1 90 86H64L44 104V86H30A12 12 0 0 1 18 74V48A12 12 0 0 1 30 36Z" fill="#0b111b"/>' +
    '<text x="60" y="76" text-anchor="middle" font-family="\'Big Shoulders Display\',\'Arial Narrow\',Impact,sans-serif" font-weight="900" font-size="56" fill="#ffb627">ç</text></svg>';
}
function splashView(){
  var has = !!WHO.n && !SP.edit, hi = WHO.g === 'f' ? 'Benvinguda' : 'Benvingut';
  var words = ['Hola', 'Bon dia', 'Bona tarda', 'Bona nit', 'Molt de gust', 'Gràcies', 'Benvinguts', 'Fins aviat'];
  var marquee = words.concat(words).map(function(w){ return '<span>' + w + '</span>'; }).join('');
  var dots = TOPICS.map(function(t, i){ return '<i style="left:' + (i / (TOPICS.length - 1) * 100) + '%;background:' + t.color + '"></i>'; }).join('');
  var card;
  if (has) {
    card = '<div class="sp-card"><p class="sp-hi">' + hi + ',</p><p class="sp-name" lang="ca">' + esc(WHO.n) + '</p>' +
      '<button class="btn amber sp-go" data-act="enter">' + svg(I.play) + 'Entrar</button>' +
      '<button class="sp-link" data-act="rename">No sóc ' + esc(WHO.n) + ' · canviar el nom</button></div>';
  } else {
    var cur = WHO.n && SP.edit ? WHO.n : '', showG = cur ? !isVowel(cur) : true;
    card = '<form class="sp-card" data-form="name" autocomplete="off"><label class="sp-q" for="nm">¿Cómo te llamo?<small>Com et dic?</small></label>' +
      '<input class="input" id="nm" type="text" maxlength="24" lang="ca" autocomplete="given-name" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="Erasmo, Nayví…" value="' + esc(cur) + '">' +
      '<div class="sp-g" id="spg"' + (showG ? '' : ' hidden') + '><span>Para las frases, «Jo sóc…»: elige</span><div class="seg" role="group" aria-label="Artículo delante del nombre">' +
      ['m', 'f'].map(function(g){ return '<button type="button" class="fchip' + (SP.g === g ? ' on' : '') + '" data-act="sg" data-g="' + g + '" aria-pressed="' + (SP.g === g) + '">' + (g === 'm' ? 'el' : 'la') + '</button>'; }).join('') + '</div></div>' +
      '<button class="btn amber sp-go" type="submit">' + svg(I.play) + (WHO.n ? 'Desar' : 'Començar') + '</button></form>';
  }
  return '<main class="splash"><div class="sp-marquee" aria-hidden="true"><div>' + marquee + '</div></div>' +
    '<div class="sp-body">' + logoSVG() + '<p class="sp-kicker">Curs de català · Bàsic 1 · A2</p><h1 class="sp-title">Ruta <em>Bàsic</em> 1</h1>' +
    '<p class="sp-sub">Tu ruta de metro hacia el examen de catalán.</p>' + card + '</div>' +
    '<div class="sp-line" aria-hidden="true"><div class="sp-rail"></div>' + dots + '<span class="sp-train">L1</span></div>' +
    '<p class="sp-credit">Hecha por un alumno de catalán con sus apuntes y la ayuda de la IA.<br><small>Apunts + paciència + IA = una ruta cap a l\'examen. No es material oficial del curso.</small></p></main>';
}
function saveName(raw){
  var n = cleanName(raw); if (!n) return 'name';
  var g = isVowel(n) ? 'm' : (SP.touched ? SP.g : guessG(n));
  if (!g) return 'g';
  try { localStorage.setItem(NKEY, JSON.stringify({n:n, g:g})); } catch(e) {}
  try { sessionStorage.setItem('ruta-skip', '1'); } catch(e) {}
  location.reload(); return 'ok';
}
function leaveSplash(){ splash = false; route(); }

/* ---------- Vistas ---------- */
function tabs(){
  var cur = view === 'topic' ? 'mapa' : view, ne = errIds().length;
  var items = [['mapa','Mapa'], ['verbs','Verbs'], ['oral','Oral'], ['examen','Examen'], ['errors','Errors'], ['pla','Pla']];
  return '<nav class="tabs" aria-label="Navegació">' + items.map(function(x){
    return '<button class="tab" data-act="nav" data-h="' + x[0] + '"' + (cur === x[0] ? ' aria-current="page"' : '') + '>' + svg(I[x[0]]) + '<span>' + x[1] + '</span>' + (x[0] === 'errors' && ne ? '<b class="count">' + ne + '</b>' : '') + '</button>';
  }).join('') + '</nav>';
}
function shell(inner){
  return '<header class="top"><div class="wrap"><button class="brand" data-act="nav" data-h="mapa" aria-label="Ruta Bàsic 1, inicio"><span class="brand-dots">' +
    TOPICS.slice(0, 5).map(function(t){ return '<i style="background:' + t.color + '"></i>'; }).join('') +
    '</span><span class="brand-name">Ruta Bàsic 1</span></button></div></header><main class="wrap">' + inner + '</main>' + tabs();
}
function lineCard(t){
  var lit = MODES.map(function(m){ return isLit(t.id, m.k); }), n = lit.filter(Boolean).length, hi = lit.lastIndexOf(true);
  var w = hi < 0 ? 0 : hi / (MODES.length - 1) * 100;
  return '<article class="line" style="--c:' + t.color + ';--fg:' + t.fg + '">' +
    '<button class="line-head" data-act="topic" data-t="' + t.id + '"><span class="badge">' + t.n + '</span><span class="line-title"><b>' + esc(t.ca) + '</b><small>' + esc(t.es) + '</small></span><span class="line-pct">' + n + '/' + MODES.length + '</span></button>' +
    '<div class="route"><div class="rail"><i style="width:' + w + '%"></i></div>' +
    MODES.map(function(m, i){
      return '<button class="stn' + (lit[i] ? ' lit' : '') + '" data-act="start" data-t="' + t.id + '" data-m="' + m.k + '" aria-label="' + m.n + (lit[i] ? ', completada' : '') + '"><span class="dot">' + svg(I.check, '') + '</span><span class="lab">' + m.n + '</span></button>';
    }).join('') + '</div></article>';
}
function viewMapa(){
  var nx = nextStop(), best = DB.exam.best;
  return '<p class="hello">Hola, <b>' + esc(NOM) + '</b></p><section class="board" aria-label="Pròxima parada"><p class="board-k"><span class="blink"></span>PRÒXIMA PARADA</p><p class="board-v">' + esc(nx.title) + '</p><p class="board-s">' + esc(nx.sub) + '</p>' +
    '<button class="btn amber" ' + nx.attrs + '>' + svg(I.play) + nx.cta + '</button></section>' +
    '<div class="kpis"><div class="kpi"><b>' + totalLit() + '/' + (TOPICS.length * MODES.length) + '</b><span>estacions il·luminades</span></div>' +
    '<div class="kpi"><b>' + errIds().length + '</b><span>errors per repassar</span></div>' +
    '<div class="kpi"><b>' + (best === null ? '—' : fmt1(best)) + '</b><span>millor simulacre /10</span></div></div>' +
    '<h2 class="sec">Les teves línies</h2><div class="lines">' + TOPICS.map(lineCard).join('') + '</div>' +
    '<p class="foot">Cada línea es un tema del curso y cada estación un tipo de ejercicio. Se ilumina al superar el 70 %. Hecha por un alumno de catalán a partir de sus apuntes y con ayuda de la IA: puede tener errores y no sustituye a tu libro ni a tu profesora. <button class="sp-link" data-act="rename">Canviar el nom</button></p>';
}
function viewTopic(){
  var t = T[topicId];
  return '<div style="--c:' + t.color + ';--fg:' + t.fg + '"><button class="back" data-act="nav" data-h="mapa">' + svg(I.back) + 'Mapa</button>' +
    '<div class="hero"><span class="badge">' + t.n + '</span><div><h1>' + esc(t.ca) + '</h1><p>' + esc(t.es) + ' · ' + esc(t.sub) + '</p></div></div>' +
    '<section class="card fitxa"><h2>Fitxa de repàs</h2><ul>' + t.fitxa.map(function(f){ return '<li>' + f + '</li>'; }).join('') + '</ul></section>' +
    '<h2 class="sec">Estacions</h2><div class="modes">' + MODES.map(function(m){
      var lit = isLit(t.id, m.k), b = DB.done[t.id + ':' + m.k];
      return '<button class="mode' + (lit ? ' lit' : '') + '" data-act="start" data-t="' + t.id + '" data-m="' + m.k + '"><span class="tick">' + svg(I.check, '') + '</span>' + svg(m.ic) + '<b>' + m.n + '</b><small>' + m.d + (b && m.k !== 'flash' ? ' · mejor ' + Math.round(b * 100) + ' %' : '') + '</small></button>';
    }).join('') + '</div>' +
    '<details class="vocab card"><summary>Vocabulari (' + t.vocab.length + ')<span aria-hidden="true">▾</span></summary><div class="vlist">' +
    t.vocab.map(function(v){ return '<div class="vrow"><b>' + esc(v[0]) + '</b>' + spk(v[0]) + '<span>' + esc(v[1]) + '</span></div>'; }).join('') + '</div></details></div>';
}
function viewOral(){
  var pres = DB.pres === null || DB.pres === undefined ? window.PRES_DEFAULT : DB.pres;
  return '<div class="pagehead"><h1>Oral</h1></div><p class="lead">Lee la pregunta, respóndela en voz alta y después abre el modelo para comparar. Repite hasta que te salga sin mirar.</p>' +
    '<div class="oral" style="margin-top:14px">' + ORAL.map(function(o, i){
      return '<details class="o"><summary><div><b>' + esc(o[0]) + '</b><span>' + esc(o[1]) + '</span></div></summary><div class="body"><p class="model">' + esc(o[2]) + '</p>' +
        '<div class="fb-row">' + spk(o[2]) + '<label class="chk"><input type="checkbox" data-act="oraldone" data-i="' + i + '"' + (DB.oral[i] ? ' checked' : '') + '> Ya me sale en voz alta</label></div></div></details>';
    }).join('') + '</div>' +
    '<h2 class="sec">La meva presentació</h2><p class="lead">Es un ejemplo con tu nombre: cámbialo por tus datos reales. Se guarda en este navegador.</p>' +
    '<div style="margin-top:10px"><textarea class="input" id="pres" lang="ca" spellcheck="false" aria-label="La meva presentació">' + esc(pres) + '</textarea>' +
    '<div class="fb-row" style="margin-top:10px">' + (CA ? '<button class="btn ghost" data-act="sayPres">' + svg(I.speaker) + 'Escoltar</button>' : '') + '<button class="btn ghost" data-act="resetPres">Restablir</button></div></div>';
}
function viewExam(){
  var b = DB.exam.best;
  return '<div class="pagehead"><h1>Simulacre d\'examen</h1></div><p class="lead">20 preguntas mezcladas de todos los temas: vocabulario, frases con hueco, ordenar y escribir. Al final recibes una nota sobre 10 y el detalle por línea.</p>' +
    '<div class="kpis" style="margin-top:16px"><div class="kpi"><b>' + (b === null ? '—' : fmt1(b)) + '</b><span>millor nota</span></div><div class="kpi"><b>' + DB.exam.runs + '</b><span>simulacres fets</span></div><div class="kpi"><b>20</b><span>preguntes</span></div></div>' +
    '<button class="btn amber" data-act="startexam" style="margin-top:12px">' + svg(I.play) + 'Començar</button>' +
    '<section class="card tips"><h2 style="font-size:20px">Consejos</h2><ul><li>Hazlo sin mirar apuntes; así el resultado dice lo que sabes de verdad.</li><li>Cuida los acentos al escribir: en el examen cuentan.</li><li>Lo que falles aparece en Errors para repasarlo.</li></ul></section>';
}
function viewErrors(){
  var ids = errIds();
  if (!ids.length) return '<div class="pagehead"><h1>Errors</h1></div><div class="card empty"><h2>Cap error pendent</h2><p class="lead" style="margin:0 auto">Cuando falles una pregunta, aparecerá aquí hasta que la aciertes.</p></div>';
  return '<div class="pagehead"><h1>Errors</h1></div><p class="lead">Estas preguntas fallaste la última vez. Acertarlas las quita de la lista.</p>' +
    '<button class="btn amber" data-act="starterrors" style="margin:14px 0">' + svg(I.play) + 'Repassar ' + Math.min(12, ids.length) + '</button>' +
    '<div class="card elist">' + ids.slice(0, 60).map(function(id){
      var it = getItem(id), txt;
      if (it.k === 'v') txt = '<b>' + esc(it.v[0]) + '</b><span>' + esc(it.v[1]) + '</span>';
      else if (it.k === 'c') txt = '<b>' + esc(it.c[0].replace('___', it.c[1])) + '</b><span>' + esc(it.c[3]) + '</span>';
      else txt = '<b>' + esc(it.s[0]) + '</b><span>' + esc(it.s[1]) + '</span>';
      return '<div class="rv" style="--c:' + it.t.color + ';--fg:' + it.t.fg + '"><span class="badge">' + it.t.n + '</span><div>' + txt + '</div></div>';
    }).join('') + '</div>';
}
function viewPla(){
  return '<div class="pagehead"><h1>Pla de 15 dies</h1></div><p class="lead">Un tema al día, de 20 a 30 minutos. Los errores y los simulacros del final repasan lo que más se olvida. Marca cada día al terminarlo.</p>' +
    '<div class="plan">' + PLAN.map(function(d, i){
      var n = i + 1, done = !!DB.plan[n];
      return '<div class="day' + (done ? ' done' : '') + '"><div class="n"><small>DIA</small>' + n + '</div><div class="t"><b>' + esc(d.t) + '</b><div class="links">' +
        d.i.map(function(l){ return '<button class="link" data-act="nav" data-h="' + l[1] + '">' + esc(l[0]) + '</button>'; }).join('') + '</div></div>' +
        '<input type="checkbox" data-act="plan" data-d="' + n + '" aria-label="Día ' + n + ' hecho"' + (done ? ' checked' : '') + '></div>';
    }).join('') + '</div>' +
    '<section class="card tips"><h2 style="font-size:20px">Cómo estudiar mejor</h2><ul><li>Intenta recordar la respuesta antes de ver la solución.</li><li>Di las frases en voz alta; el examen también habla.</li><li>Repite lo difícil en días distintos, no todo seguido.</li><li>Termina cada sesión con cinco minutos de Errors.</li></ul></section>';
}


/* ---------- Verbs ---------- */
var PRON = window.PRON, VERBS = window.VERBS, VG = {}, VB = {};
window.VGROUPS.forEach(function(g){ VG[g.id] = g; });
VERBS.forEach(function(v){ VB[v.id] = v; });
var V = {f:'all', sel:'parlar', scope:'sel'};
function vList(){ return VERBS.filter(function(v){ return V.f === 'all' || (V.f === 'reg' ? VG[v.g].reg : !VG[v.g].reg); }); }
function checkVerb(ans, val){
  var u = val.replace(/^\s*(?:jo|tu|ell\s*\/\s*ella|ells\s*\/\s*elles|ell|ella|ells|elles|nosaltres|vosaltres)\s+/i, '');
  return checkType(ans, u);
}
function vq(v, p, kind){
  var q = {t:'vb', vb:v.ca, note:v.tip, say:v.f[p], review:PRON[p][0] + ' ' + v.f[p] + ' (' + v.ca + ')', id:'vb:' + v.id + ':' + p + ':' + kind};
  if (kind === 'type') { q.type = 'type'; q.prompt = PRON[p][0] + ' · ' + v.ca; q.sub = 'Escribe la forma del presente (' + PRON[p][1] + ' · ' + v.es + ')'; q.answer = v.f[p]; }
  else if (kind === 'mc') {
    q.type = 'mc'; q.prompt = PRON[p][0] + ' · ' + v.ca; q.sub = 'Elige la forma correcta del presente'; q.answer = v.f[p];
    q.options = shuffle([v.f[p]].concat(sample(v.f.filter(function(x){ return x !== v.f[p]; }), 3)));
  } else {
    var others = PRON.map(function(x, i){ return i; }).filter(function(i){ return i !== p; });
    q.type = 'mc'; q.prompt = v.f[p]; q.sub = '«' + v.ca + '»: ¿con qué persona va esta forma?'; q.answer = PRON[p][0];
    q.options = shuffle([PRON[p][0]].concat(sample(others, 3).map(function(i){ return PRON[i][0]; })));
  }
  return q;
}
function vTable(v){
  return {id:'vb:' + v.id + ':table', t:'vb', vb:v.ca, type:'table', prompt:v.ca, sub:'Completa las seis formas del presente (' + v.es + ')',
    answer:v.f.join(' · '), forms:v.f, note:v.tip, review:v.ca + ': ' + v.f.join(', '), say:v.f.join(', ')};
}
function vKind(){ var r = Math.random(); return r < 0.4 ? 'type' : r < 0.7 ? 'mc' : 'who'; }
function startVerbs(mode){
  var pool = V.scope === 'sel' ? [VB[V.sel]] : vList(), qs = [];
  if (mode === 'conj') {
    if (pool.length === 1) qs = shuffle(range(6)).map(function(p){ return vq(pool[0], p, vKind()); });
    else {
      var used = {}, tries = 0;
      while (qs.length < 12 && tries++ < 300) {
        var v = pool[Math.floor(Math.random() * pool.length)], p = Math.floor(Math.random() * 6);
        if (used[v.id + p]) continue; used[v.id + p] = 1; qs.push(vq(v, p, vKind()));
      }
    }
  } else qs = sample(pool, Math.min(5, pool.length)).map(vTable);
  startList('verbs', qs); S.vm = mode;
}
function submitTable(){
  if (S.answered) return;
  var q = cur(), cells = [], sum = 0, any = false, acc = false;
  q.forms.forEach(function(f, i){
    var el = document.getElementById('tb' + i), val = el ? el.value.trim() : '';
    if (val) any = true;
    var r = val ? checkVerb(f, val) : {s:0}; sum += r.s; if (r.s === 0.5) acc = true;
    cells.push({s:r.s, val:val});
  });
  if (!any) { var f0 = document.getElementById('tb0'); if (f0) f0.focus(); return; }
  grade(q, {s:sum / q.forms.length, cells:cells, why:acc ? 'acc' : null});
}
function hl(v, i){
  var g = VG[v.g], f = v.f[i];
  if (!g.ends) return '<em class="irr">' + esc(f) + '</em>';
  var e = g.ends[i]; if (!e) return esc(f);
  return esc(f.slice(0, f.length - e.length)) + '<em>' + esc(e) + '</em>';
}
function keysHTML(){
  return '<div class="keys" role="group" aria-label="Caracteres especiales">' + ['à','è','é','í','ï','ò','ó','ú','ü','ç','l·l',"'"].map(function(c){ return '<button type="button" data-act="ins" data-c="' + c + '">' + c + '</button>'; }).join('') + '</div>';
}
function viewVerbs(){
  var list = vList();
  if (!list.some(function(v){ return v.id === V.sel; })) V.sel = list[0].id;
  var v = VB[V.sel], g = VG[v.g];
  var conj = '<section class="card conj" id="conj"><div class="conj-head"><div><h2>' + esc(v.ca) + '</h2><p>' + esc(v.es) + '</p></div><span class="gtag' + (g.reg ? '' : ' irr') + '">' + esc(g.n) + '</span></div>' +
    '<div class="crows">' + PRON.map(function(pr, i){
      return '<div class="crow"><span class="cp"><b>' + pr[0] + '</b><small>' + pr[1] + '</small></span><span class="cf" lang="ca">' + hl(v, i) + '</span>' + spk(pr[0].split(' ')[0] + ' ' + v.f[i]) + '</div>';
    }).join('') + '</div>' +
    '<p class="ctip">' + esc(v.tip) + '</p>' +
    (g.ends ? '<p class="cend">Terminaciones: ' + g.ends.map(function(e){ return '<b>' + (e ? '-' + esc(e) : '—') + '</b>'; }).join(' ') + '</p>' : '') + '</section>';
  var filters = [['all', 'Tots'], ['reg', 'Regulars'], ['irr', 'Irregulars']].map(function(x){
    return '<button class="fchip' + (V.f === x[0] ? ' on' : '') + '" data-act="vfilter" data-f="' + x[0] + '" aria-pressed="' + (V.f === x[0]) + '">' + x[1] + '</button>'; }).join('');
  var groups = window.VGROUPS.map(function(gr){
    var vs = list.filter(function(x){ return x.g === gr.id; }); if (!vs.length) return '';
    return '<h3 class="vg">' + esc(gr.n) + '</h3><div class="vchips">' + vs.map(function(x){
      return '<button class="vchip' + (x.id === V.sel ? ' on' : '') + '" data-act="vsel" data-v="' + x.id + '" aria-pressed="' + (x.id === V.sel) + '">' + esc(x.ca) + '</button>'; }).join('') + '</div>';
  }).join('');
  var scope = '<div class="seg" role="group" aria-label="Qué verbos practicar"><button class="fchip' + (V.scope === 'sel' ? ' on' : '') + '" data-act="vscope" data-s="sel" aria-pressed="' + (V.scope === 'sel') + '">Només «' + esc(v.ca) + '»</button>' +
    '<button class="fchip' + (V.scope === 'list' ? ' on' : '') + '" data-act="vscope" data-s="list" aria-pressed="' + (V.scope === 'list') + '">Tots els de la llista (' + list.length + ')</button></div>';
  var regs = window.VGROUPS.filter(function(x){ return x.reg; });
  var ends = '<details class="vocab card" style="margin-top:14px"><summary>Terminacions regulars<span aria-hidden="true">▾</span></summary><div class="etable"><div class="er head"><span></span>' +
    ['jo', 'tu', 'ell', 'nos.', 'vos.', 'ells'].map(function(x){ return '<b>' + x + '</b>'; }).join('') + '</div>' +
    regs.map(function(x){ return '<div class="er"><span>' + esc(x.n.replace('conjugació · ', '')) + '</span>' + x.ends.map(function(e){ return '<b>' + (e ? '-' + esc(e) : '—') + '</b>'; }).join('') + '</div>'; }).join('') + '</div></details>';
  return '<div class="pagehead"><h1>Verbs</h1></div><p class="lead">Presente de indicativo. Elige un verbo, mira cómo cambia con cada persona y practica. En los regulares, la terminación va resaltada.</p>' + conj +
    '<h2 class="sec">Tria un verb</h2><div class="filters" role="group" aria-label="Filtro">' + filters + '</div>' + groups +
    '<h2 class="sec">Practicar</h2>' + scope +
    '<div class="modes" style="--c:var(--amber);--fg:#1b1200;margin-top:12px">' +
    '<button class="mode" data-act="startverbs" data-m="conj">' + svg('<path d="M4 7h9M4 12h9M4 17h6"/><path d="M16 8l3 3-3 3M13 11h6"/>') + '<b>Conjuga</b><small>' + (V.scope === 'sel' ? 'Las 6 personas, en orden mezclado' : '12 preguntas mezcladas') + '</small></button>' +
    '<button class="mode" data-act="startverbs" data-m="table">' + svg('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 15h16M10 4v16"/>') + '<b>Taula</b><small>Escribe las 6 formas de cada verbo</small></button></div>' + ends;
}

/* ---------- Sesiones ---------- */
function scrollTop(){ window.scrollTo(0, 0); }
function startMode(tid, mode){
  var t = T[tid];
  if (mode === 'flash') {
    var idx = sample(range(t.vocab.length), Math.min(14, t.vocab.length));
    S = {kind:'topic', tid:tid, mode:mode, queue:idx, total:idx.length, flipped:false, dir:'es', again:0};
  } else if (mode === 'pairs') {
    var cs = {}, es = {};
    var uniq = shuffle(range(t.vocab.length)).filter(function(i){ var v = t.vocab[i]; if (cs[v[0]] || es[v[1]]) return false; cs[v[0]] = 1; es[v[1]] = 1; return true; });
    var per = Math.min(6, uniq.length), rounds = Math.max(1, Math.min(2, Math.floor(uniq.length / per))), rs = [];
    for (var r = 0; r < rounds; r++) rs.push(uniq.slice(r * per, (r + 1) * per));
    S = {kind:'topic', tid:tid, mode:mode, rounds:rs, r:0, errors:0, total:rs.reduce(function(a, x){ return a + x.length; }, 0)};
    newRound();
  } else {
    S = {kind:'topic', tid:tid, mode:mode, qs:buildQs(t, mode), i:0, results:[], answered:false, sel:null, typed:'', ans:[]};
  }
  render(); scrollTop();
}
function startList(kind, qs){
  S = {kind:kind, qs:qs, i:0, results:[], answered:false, sel:null, typed:'', ans:[]};
  render(); scrollTop();
}
function newRound(){ var it = S.rounds[S.r]; S.round = {items:it, left:shuffle(it), right:shuffle(it), sel:null, matched:[], bad:null}; }
function cur(){ return S.qs[S.i]; }
function grade(q, r){
  S.answered = true; S.last = r; S.results[S.i] = {q:q, s:r.s, r:r}; rec(q.id, r.s);
  render();
  var n = document.querySelector('[data-act="next"]'); if (n) { try { n.focus({preventScroll:true}); n.scrollIntoView({block:'nearest', behavior:'smooth'}); } catch(e) {} }
}
function pick(n){ var q = cur(); if (S.answered) return; S.sel = n; grade(q, {s:q.options[n] === q.answer ? 1 : 0}); }
function submitType(){
  if (S.answered) return;
  var el = document.getElementById('ti'); var val = el ? el.value.trim() : '';
  if (!val) { if (el) el.focus(); return; }
  S.typed = val; grade(cur(), cur().vb ? checkVerb(cur().answer, val) : checkType(cur().answer, val));
}
function submitOrder(){
  if (S.answered) return;
  var q = cur(); if (S.ans.length !== q.tokens.length) return;
  var typed = S.ans.map(function(i){ return q.tokens[i]; }).join(' ');
  grade(q, {s:norm(typed) === norm(q.answer) ? 1 : 0, typed:typed});
}
function nextQ(){
  if (!S.answered) return;
  if (S.i + 1 >= S.qs.length) { finish(); return; }
  S.i++; S.answered = false; S.sel = null; S.typed = ''; S.ans = []; S.last = null;
  render(); scrollTop();
}
function finish(){
  var res = {};
  if (S.mode === 'flash') { res.ratio = 1; res.sum = S.total; res.total = S.total; }
  else if (S.mode === 'pairs') { res.total = S.total; res.sum = S.total; res.ratio = S.total / (S.total + S.errors); res.errors = S.errors; }
  else { res.total = S.qs.length; res.sum = S.results.reduce(function(a, x){ return a + (x ? x.s : 0); }, 0); res.ratio = res.sum / res.total; }
  if (S.kind === 'topic') {
    var key = S.tid + ':' + S.mode;
    DB.done[key] = Math.max(DB.done[key] || 0, S.mode === 'flash' ? 1 : res.ratio);
    res.lit = S.mode === 'flash' ? true : res.ratio >= PASS;
  }
  if (S.kind === 'exam') {
    res.grade = res.sum / res.total * 10; DB.exam.runs++;
    DB.exam.best = DB.exam.best === null || DB.exam.best === undefined ? res.grade : Math.max(DB.exam.best, res.grade);
  }
  S.result = res; S.finished = true; save(); render(); scrollTop();
}
function pairTap(side, i){
  var R = S.round; if (R.bad || R.matched.indexOf(i) >= 0) return;
  if (!R.sel || R.sel.side === side) { R.sel = {side:side, i:i}; render(); return; }
  var o = R.sel; R.sel = null;
  var l = side === 'l' ? i : o.i, r = side === 'r' ? i : o.i, t = T[S.tid];
  if (l === r) {
    R.matched.push(l); rec(vid(t, l), 1);
    if (R.matched.length === R.items.length) { render(); setTimeout(function(){ if (S && S.round === R) nextRound(); }, 650); return; }
  } else {
    S.errors++; rec(vid(t, l), 0); rec(vid(t, r), 0); R.bad = {l:l, r:r};
    setTimeout(function(){ if (S && S.round === R) { R.bad = null; render(); } }, 450);
  }
  render();
}
function nextRound(){ if (S.r + 1 < S.rounds.length) { S.r++; newRound(); render(); } else finish(); }
function flashKnow(){
  var t = T[S.tid], i = S.queue.shift(); rec(vid(t, i), 1); S.flipped = false;
  if (!S.queue.length) finish(); else render();
}
function flashAgain(){
  var t = T[S.tid], i = S.queue.shift(); rec(vid(t, i), 0); S.again++;
  S.queue.splice(Math.min(3, S.queue.length), 0, i); S.flipped = false; render();
}

/* ---------- Vista de sesión ---------- */
function accent(){
  if (S.kind === 'topic') return T[S.tid];
  if (S.kind === 'exam' || S.kind === 'errors') {
    var q = S.qs && !S.finished ? S.qs[S.i] : null;
    if (q && T[q.t]) return T[q.t];
    return {color:'#ffb627', fg:'#1b1200'};
  }
  return {color:'#ffb627', fg:'#1b1200'};
}
function sessionView(){
  var a = accent(), head = '', body = '';
  if (S.finished) body = resultView();
  else {
    var top;
    if (S.mode === 'flash') top = '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + S.total + '" aria-valuenow="' + (S.total - S.queue.length) + '"><i style="width:' + ((S.total - S.queue.length) / S.total * 100) + '%"></i></div>';
    else if (S.mode === 'pairs') { var done = 0; for (var r = 0; r < S.r; r++) done += S.rounds[r].length; done += S.round.matched.length; top = '<div class="bar"><i style="width:' + (done / S.total * 100) + '%"></i></div>'; }
    else top = '<div class="ticks" aria-label="Pregunta ' + (S.i + 1) + ' de ' + S.qs.length + '">' + S.qs.map(function(q, i){
      var r = S.results[i], c = r ? (r.s >= 1 ? 'ok' : r.s > 0 ? 'half' : 'bad') : ''; return '<i class="' + c + (i === S.i ? ' cur' : '') + '"></i>'; }).join('') + '</div>';
    head = '<div class="sbar"><button class="x" data-act="exit" aria-label="Sortir">' + svg(I.close) + '</button>' + top + '</div>';
    if (S.mode === 'flash') body = flashView();
    else if (S.mode === 'pairs') body = pairsView();
    else body = questionView();
  }
  return '<main class="sess" style="--c:' + a.color + ';--fg:' + a.fg + '">' + head + body + '</main>';
}
function tag(q){ if (q.vb) return '<div class="stag"><i></i>Verbs · ' + esc(q.vb) + '</div>'; var t = T[q.t]; return '<div class="stag"><i></i>Línia ' + t.n + ' · ' + esc(t.ca) + '</div>'; }
function flashView(){
  var t = T[S.tid], i = S.queue[0], v = t.vocab[i], es = S.dir === 'es';
  var front = es ? v[1] : v[0], back = es ? v[0] : v[1];
  return '<div class="stag"><i></i>Línia ' + t.n + ' · Targetes · ' + (S.total - S.queue.length) + '/' + S.total + '</div>' +
    '<button class="fcard' + (S.flipped ? ' flip' : '') + '" data-act="flip" aria-label="Girar la tarjeta">' +
    '<span class="face front"><small>' + (es ? 'Castellano' : 'Català') + '</small><b>' + esc(front) + '</b></span>' +
    '<span class="face back"><small>' + (es ? 'Català' : 'Castellano') + '</small><b>' + esc(back) + '</b></span></button>' +
    (S.flipped ? '<div class="two"><button class="btn ghost" data-act="again">Repassar</button><button class="btn" data-act="know">Ho sé</button></div>' + (CA ? '<div style="text-align:center;margin-top:12px">' + spk(v[0]) + '</div>' : '')
      : '<p class="hint">Piensa la respuesta y toca la tarjeta para girarla.</p>') +
    '<div style="text-align:center"><button class="dir" data-act="dir">Cambiar dirección (' + (es ? 'ES → CA' : 'CA → ES') + ')</button></div>';
}
function pairsView(){
  var t = T[S.tid], R = S.round;
  function btn(side, i){
    var txt = side === 'l' ? t.vocab[i][0] : t.vocab[i][1];
    var cls = 'pb'; if (R.matched.indexOf(i) >= 0) cls += ' done'; if (R.sel && R.sel.side === side && R.sel.i === i) cls += ' sel';
    if (R.bad && ((side === 'l' && R.bad.l === i) || (side === 'r' && R.bad.r === i))) cls += ' bad';
    return '<button class="' + cls + '" data-act="pp" data-side="' + side + '" data-i="' + i + '"' + (R.matched.indexOf(i) >= 0 ? ' disabled' : '') + '>' + esc(txt) + '</button>';
  }
  return '<div class="stag"><i></i>Línia ' + t.n + ' · Parelles · ronda ' + (S.r + 1) + '/' + S.rounds.length + '</div><p class="q-sub">Toca una palabra catalana y su significado en castellano.</p>' +
    '<div class="pairs"><div class="col">' + R.left.map(function(i){ return btn('l', i); }).join('') + '</div><div class="col">' + R.right.map(function(i){ return btn('r', i); }).join('') + '</div></div>';
}
function questionView(){
  var q = cur(), ans = S.answered, h = '';
  h += tag(q) + '<p class="q-sub">' + esc(q.sub) + '</p>';
  if (q.type === 'mc') {
    var p = esc(q.prompt);
    if (q.cloze) p = p.replace('___', ans ? '<mark class="fill">' + esc(q.answer) + '</mark>' : '<span class="blank"></span>');
    h += '<h1 class="q-prompt' + (q.cloze ? ' sentence' : '') + '">' + p + '</h1><div class="opts">' + q.options.map(function(o, i){
      var c = 'opt';
      if (ans) { if (o === q.answer) c += ' ok'; else if (S.sel === i) c += ' bad'; else c += ' dim'; }
      return '<button class="' + c + '" data-act="pick" data-i="' + i + '"' + (ans ? ' disabled' : '') + '><kbd>' + (i + 1) + '</kbd>' + esc(o) + '</button>';
    }).join('') + '</div>';
  } else if (q.type === 'type') {
    h += '<h1 class="q-prompt' + (q.sentence ? ' sentence' : '') + '">' + esc(q.prompt) + '</h1>' +
      '<form data-form="type" autocomplete="off"><input class="input" id="ti" type="text" lang="ca" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" value="' + esc(S.typed) + '"' + (ans ? ' readonly' : '') + ' aria-label="Tu respuesta en catalán">' +
      (ans ? '' : '<div class="keys" role="group" aria-label="Caracteres especiales">' + ['à','è','é','í','ï','ò','ó','ú','ü','ç','l·l',"'"].map(function(c){ return '<button type="button" data-act="ins" data-c="' + c + '">' + c + '</button>'; }).join('') + '</div><button class="btn cont" type="submit">Comprova</button>') + '</form>';
  } else if (q.type === 'table') {
    var rr = S.last;
    h += '<h1 class="q-prompt">' + esc(q.prompt) + '</h1><form data-form="table" autocomplete="off"><div class="trows">' + PRON.map(function(pr, i){
      var c = ans && rr.cells ? rr.cells[i] : null, cc = c ? (c.s >= 1 ? ' ok' : c.s > 0 ? ' half' : ' bad') : '';
      return '<label class="trow' + cc + '"><span class="cp"><b>' + pr[0] + '</b><small>' + pr[1] + '</small></span><input class="input" id="tb' + i + '" type="text" lang="ca" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="' + (i < 5 ? 'next' : 'done') + '" value="' + esc(c ? c.val : '') + '"' + (ans ? ' readonly' : '') + ' aria-label="' + esc(pr[0]) + '">' +
        (c && c.s < 1 ? '<span class="tfix">' + esc(q.forms[i]) + '</span>' : '') + '</label>';
    }).join('') + '</div>' + (ans ? '' : keysHTML() + '<button class="btn cont" type="submit">Comprova</button>') + '</form>';
  } else {
    h += '<h1 class="q-prompt sentence">' + esc(q.prompt) + '</h1><div class="ansline" aria-label="Tu frase">' + S.ans.map(function(ti){
      return '<button class="chip in" data-act="ordrm" data-i="' + ti + '"' + (ans ? ' disabled' : '') + '>' + esc(q.tokens[ti]) + '</button>'; }).join('') + '</div>' +
      '<div class="bank">' + q.tokens.map(function(tk, i){ var u = S.ans.indexOf(i) >= 0; return '<button class="chip' + (u ? ' used' : '') + '" data-act="ordadd" data-i="' + i + '"' + (u || ans ? ' disabled' : '') + '>' + esc(tk) + '</button>'; }).join('') + '</div>' +
      (ans ? '' : '<button class="btn cont" data-act="chkorder"' + (S.ans.length === q.tokens.length ? '' : ' disabled') + '>Comprova</button>');
  }
  if (ans) {
    var r = S.last, cls = r.s >= 1 ? 'ok' : r.s > 0 ? 'half' : 'bad';
    var ttl = r.s >= 1 ? ['Molt bé!', 'Perfecte!', 'Exacte!'][Math.floor(Math.random() * 3)] : r.s > 0 ? 'Gairebé!' : 'Repassa-ho';
    var msg = '';
    if (r.s < 1) msg += '<p>Respuesta: <span class="ans">' + esc(q.answer) + '</span></p>';
    if (r.why === 'acc') msg += '<p>Casi. Revisa los acentos, la «l·l» o la ortografía.</p>';
    if (r.why === 'art') msg += '<p>Falta el artículo (el, la, l\'…): indica el género.</p>';
    if (q.note && q.type === 'mc') msg += '<p>' + esc(q.note) + '</p>';
    else if (q.note && r.s < 1) msg += '<p>' + esc(q.note) + '</p>';
    if (q.type === 'order' && r.s < 1) msg += '<p>Tu frase: ' + esc(r.typed) + '</p>';
    h += '<div class="fb ' + cls + '" role="status"><h3>' + ttl + '</h3>' + msg + (CA ? '<div class="fb-row">' + spk(q.say) + '</div>' : '') + '</div>' +
      '<button class="btn cont" data-act="next">' + (S.i + 1 >= S.qs.length ? 'Veure resultat' : 'Continua') + '</button>';
  }
  return h;
}
function trackHTML(t, mode, lit){
  var idx = MODES.map(function(m){ return m.k; }).indexOf(mode), n = MODES.length - 1;
  var to = lit ? idx / n * 100 : Math.max(idx - 1, 0) / n * 100 + (idx === 0 ? 7 : 8);
  return '<div class="track"><div class="rail"><i></i></div>' + MODES.map(function(m, i){
    var l = isLit(t.id, m.k); return '<span class="st' + (l ? ' lit' : '') + '" style="left:' + (i / n * 100) + '%" title="' + m.n + '"></span>'; }).join('') +
    '<span class="train" style="--to:' + to + '%">L' + t.n + '</span></div>';
}
function mistakesHTML(){
  var bad = S.results ? S.results.filter(function(r){ return r && r.s < 1; }) : [];
  if (!bad.length) return '';
  return '<section class="review"><h2>Per repassar</h2>' + bad.map(function(r){ return '<div class="rv"><b>' + esc(r.q.review) + '</b>' + (r.q.note && r.q.type === 'mc' && r.q.cloze ? '<span>' + esc(r.q.note) + '</span>' : '') + '</div>'; }).join('') + '</section>';
}
function resultView(){
  var R = S.result, t = S.tid ? T[S.tid] : null;
  if (S.kind === 'exam') {
    var g = R.grade, v = g >= 9 ? 'Excel·lent' : g >= 7 ? 'Notable' : g >= 5 ? 'Aprovat' : 'Cal repassar';
    var by = {}; S.results.forEach(function(r){ if (!r) return; var b = by[r.q.t] || (by[r.q.t] = {s:0, n:0}); b.s += r.s; b.n++; });
    var bars = TOPICS.filter(function(x){ return by[x.id]; }).map(function(x){ var b = by[x.id], p = Math.round(b.s / b.n * 100);
      return '<div class="tbar" style="--c:' + x.color + ';--fg:' + x.fg + '"><span class="badge">' + x.n + '</span><div class="bar"><i style="width:' + p + '%"></i></div><b>' + p + '%</b></div>'; }).join('');
    return '<div class="res"><p class="eyebrow">Simulacre d\'examen</p><h1>' + v + '</h1><div class="score">' + fmt1(g) + '<small> / 10</small></div><p class="verdict">' + fmt(R.sum) + ' de ' + R.total + ' puntos</p>' +
      '<div class="tbars">' + bars + '</div><div class="acts"><button class="btn amber" data-act="startexam">Un altre simulacre</button><button class="btn ghost" data-act="nav" data-h="mapa">Tornar al mapa</button></div></div>' + mistakesHTML();
  }
  if (S.kind === 'verbs') {
    return '<div class="res"><p class="eyebrow">Verbs · ' + (S.vm === 'table' ? 'Taula' : 'Conjuga') + '</p><h1>' + (R.ratio >= PASS ? 'Molt bé' : 'Segueix així') + '</h1><div class="score">' + fmt(R.sum) + '<small> / ' + R.total + '</small></div><p class="verdict">' + (R.ratio >= PASS ? 'Vas bien. Repite con otros verbos para fijarlo.' : 'Repasa la conjugación y vuelve a intentarlo.') + '</p>' +
      '<div class="acts"><button class="btn amber" data-act="startverbs" data-m="' + S.vm + '">Tornar a provar</button><button class="btn ghost" data-act="nav" data-h="verbs">Tornar a Verbs</button></div></div>' + mistakesHTML();
  }
  if (S.kind === 'errors') {
    return '<div class="res"><p class="eyebrow">Repàs d\'errors</p><h1>' + (R.ratio >= PASS ? 'Molt bé' : 'Segueix així') + '</h1><div class="score">' + fmt(R.sum) + '<small> / ' + R.total + '</small></div><p class="verdict">Lo que aciertas sale de la lista.</p>' +
      '<div class="acts">' + (errIds().length ? '<button class="btn amber" data-act="starterrors">Repassar més</button>' : '') + '<button class="btn ghost" data-act="nav" data-h="mapa">Tornar al mapa</button></div></div>' + mistakesHTML();
  }
  var m = MODE[S.mode], nextM = null, mi = MODES.map(function(x){ return x.k; }).indexOf(S.mode);
  for (var j = mi + 1; j < MODES.length; j++) { if (!isLit(t.id, MODES[j].k)) { nextM = MODES[j]; break; } }
  if (!nextM) for (var j2 = 0; j2 < mi; j2++) { if (!isLit(t.id, MODES[j2].k)) { nextM = MODES[j2]; break; } }
  var title = R.lit ? 'Estació il·luminada' : 'Gairebé arribes';
  var verdict = S.mode === 'flash' ? 'Has repassat ' + R.total + ' targetes' + (S.again ? ' (' + S.again + ' vegades has demanat repàs)' : '') + '.' :
    S.mode === 'pairs' ? 'Fallos: ' + R.errors + '. Necesitas un 70 % para iluminar la estación.' :
    R.lit ? 'Has superado el 70 %.' : 'Necesitas un 70 % para iluminar la estación. Prueba otra vez.';
  var score = S.mode === 'flash' ? '' : S.mode === 'pairs' ? '<div class="score">' + Math.round(R.ratio * 100) + '<small> %</small></div>' : '<div class="score">' + fmt(R.sum) + '<small> / ' + R.total + '</small></div>';
  return '<div class="res"><p class="eyebrow">Línia ' + t.n + ' · ' + esc(t.ca) + ' · ' + m.n + '</p><h1>' + title + '</h1>' + trackHTML(t, S.mode, R.lit) + score + '<p class="verdict">' + verdict + '</p>' +
    '<div class="acts">' + (R.lit && nextM ? '<button class="btn amber" data-act="start" data-t="' + t.id + '" data-m="' + nextM.k + '">Següent: ' + nextM.n + '</button>' : '<button class="btn amber" data-act="start" data-t="' + t.id + '" data-m="' + S.mode + '">Tornar a provar</button>') +
    '<button class="btn ghost" data-act="nav" data-h="t-' + t.id + '">Tornar a la línia</button></div></div>' + mistakesHTML();
}

/* ---------- Render y eventos ---------- */
function render(){
  var app = document.getElementById('app');
  try { document.body.classList.toggle('is-splash', splash); } catch(e) {}
  if (splash) { app.innerHTML = splashView(); var nm = document.getElementById('nm'); if (nm && !(/Mobi|Android/i.test(navigator.userAgent))) { try { nm.focus({preventScroll:true}); nm.setSelectionRange(nm.value.length, nm.value.length); } catch(e) {} } return; }
  if (S) { app.innerHTML = sessionView(); }
  else {
    var inner = view === 'topic' ? viewTopic() : view === 'verbs' ? viewVerbs() : view === 'oral' ? viewOral() : view === 'examen' ? viewExam() : view === 'errors' ? viewErrors() : view === 'pla' ? viewPla() : viewMapa();
    app.innerHTML = shell(inner);
  }
  var ti = document.getElementById('ti') || document.getElementById('tb0'); if (ti && S && !S.answered) { try { ti.focus({preventScroll:true}); } catch(e) {} }
}

document.addEventListener('click', function(e){
  var el = e.target.closest('[data-act]'); if (!el) return;
  var a = el.dataset.act;
  if (a === 'oraldone' || a === 'plan') return;
  if (a === 'nav') { go(el.dataset.h); }
  else if (a === 'topic') { go('t-' + el.dataset.t); }
  else if (a === 'start') { startMode(el.dataset.t, el.dataset.m); }
  else if (a === 'startexam') { startList('exam', buildExam()); }
  else if (a === 'starterrors') {
    var qs = sample(errIds(), 12).map(makeFromId).filter(Boolean);
    if (qs.length) startList('errors', qs);
  }
  else if (a === 'vfilter') { V.f = el.dataset.f; render(); }
  else if (a === 'vsel') { V.sel = el.dataset.v; render(); var cj = document.getElementById('conj'); if (cj) window.scrollTo(0, Math.max(0, cj.getBoundingClientRect().top + window.pageYOffset - 70)); }
  else if (a === 'vscope') { V.scope = el.dataset.s; render(); }
  else if (a === 'startverbs') { startVerbs(el.dataset.m); }
  else if (a === 'enter') { leaveSplash(); }
  else if (a === 'rename') { SP.edit = true; SP.touched = false; SP.g = WHO.g; splash = true; S = null; render(); window.scrollTo(0, 0); }
  else if (a === 'sg') { SP.g = el.dataset.g; SP.touched = true; var sgx = document.getElementById('spg'); if (sgx) sgx.classList.remove('need'); var sgb = el.parentNode.querySelectorAll('.fchip'); for (var si = 0; si < sgb.length; si++) { var son = sgb[si].dataset.g === SP.g; sgb[si].classList.toggle('on', son); sgb[si].setAttribute('aria-pressed', son); } }
  else if (a === 'exit') { S = null; render(); }
  else if (a === 'flip') { S.flipped = !S.flipped; render(); }
  else if (a === 'know') { flashKnow(); }
  else if (a === 'again') { flashAgain(); }
  else if (a === 'dir') { S.dir = S.dir === 'es' ? 'ca' : 'es'; S.flipped = false; render(); }
  else if (a === 'say') { say(el.dataset.s); }
  else if (a === 'pick') { pick(+el.dataset.i); }
  else if (a === 'pp') { pairTap(el.dataset.side, +el.dataset.i); }
  else if (a === 'ordadd') { if (!S.answered) { S.ans.push(+el.dataset.i); render(); } }
  else if (a === 'ordrm') { if (!S.answered) { S.ans = S.ans.filter(function(x){ return x !== +el.dataset.i; }); render(); } }
  else if (a === 'chkorder') { submitOrder(); }
  else if (a === 'next') { nextQ(); }
  else if (a === 'ins') {
    var inp = lastIn && document.body.contains(lastIn) ? lastIn : document.getElementById('ti'); if (!inp) return;
    var c = el.dataset.c, s = inp.selectionStart == null ? inp.value.length : inp.selectionStart, en = inp.selectionEnd == null ? s : inp.selectionEnd;
    inp.value = inp.value.slice(0, s) + c + inp.value.slice(en); inp.focus(); inp.setSelectionRange(s + c.length, s + c.length);
  }
  else if (a === 'sayPres') { var ta = document.getElementById('pres'); if (ta) say(ta.value); }
  else if (a === 'resetPres') { DB.pres = null; save(); render(); }
});
document.addEventListener('change', function(e){
  var el = e.target.closest('[data-act]'); if (!el) return;
  if (el.dataset.act === 'oraldone') { DB.oral[el.dataset.i] = el.checked; save(); }
  if (el.dataset.act === 'plan') { DB.plan[el.dataset.d] = el.checked; save(); var day = el.closest('.day'); if (day) day.classList.toggle('done', el.checked); }
});
document.addEventListener('input', function(e){ if (e.target && e.target.id === 'nm') { var gg = document.getElementById('spg'), nv = cleanName(e.target.value); if (gg) gg.hidden = !!nv && isVowel(nv); if (!SP.touched && nv) { SP.g = guessG(nv); if (gg) gg.classList.remove('need'); var bs = gg ? gg.querySelectorAll('.fchip') : []; for (var bi = 0; bi < bs.length; bi++) { var on = !!SP.g && bs[bi].dataset.g === SP.g; bs[bi].classList.toggle('on', on); bs[bi].setAttribute('aria-pressed', on); } } } if (e.target && e.target.id === 'pres') { DB.pres = e.target.value; save(); } });
var lastIn = null;
document.addEventListener('focusin', function(e){ if (e.target && e.target.classList && e.target.classList.contains('input')) lastIn = e.target; });
document.addEventListener('submit', function(e){ var f = e.target.dataset && e.target.dataset.form; if (f === 'name') { e.preventDefault(); var nmi = document.getElementById('nm'), rs = saveName(nmi ? nmi.value : ''); if (rs === 'name' && nmi) { nmi.classList.add('shake'); nmi.focus(); setTimeout(function(){ nmi.classList.remove('shake'); }, 400); } else if (rs === 'g') { var sg = document.getElementById('spg'); if (sg) { sg.classList.add('need'); sg.scrollIntoView({block:'nearest'}); } } } else if (f === 'type') { e.preventDefault(); submitType(); } else if (f === 'table') { e.preventDefault(); submitTable(); } });
document.addEventListener('pointerdown', function(e){ if (e.target.closest && e.target.closest('.keys button')) e.preventDefault(); });
document.addEventListener('keydown', function(e){
  if (!S || S.finished || !S.qs) return;
  var tag = e.target.tagName;
  var tm = /^tb([0-4])$/.exec(e.target.id || '');
  if (tm && e.key === 'Enter') { e.preventDefault(); var nx = document.getElementById('tb' + (+tm[1] + 1)); if (nx) nx.focus(); return; }
  if (e.key === 'Enter' && S.answered && tag !== 'BUTTON' && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); nextQ(); return; }
  var q = cur();
  if (q && q.type === 'mc' && !S.answered && /^[1-4]$/.test(e.key) && tag !== 'INPUT' && +e.key <= q.options.length) pick(+e.key - 1);
});

route();
})();
