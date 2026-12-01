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
  pla:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  hores:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  rutina:'<path d="M3 19h18M6.5 19a5.5 5.5 0 0111 0M12 5v3M4.9 9.9l1.8 1.8M19.1 9.9l-1.8 1.8"/>'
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
var VIEWS = ['mapa', 'hores', 'rutina', 'verbs', 'oral', 'examen', 'errors', 'pla'];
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
  var items = [['mapa','Mapa'], ['hores','Hores'], ['rutina','Rutina'], ['verbs','Verbs'], ['oral','Oral'], ['examen','Examen'], ['errors','Errors']];
  if (cur === 'pla') items.push(['pla','Pla']);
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
  var modes = t.modes || MODES, lit = modes.map(function(m){ return isLit(t.id, m.k); }), n = lit.filter(Boolean).length, hi = lit.lastIndexOf(true);
  var w = hi < 0 ? 0 : hi / (modes.length - 1) * 100;
  return '<article class="line" style="--c:' + t.color + ';--fg:' + t.fg + '">' +
    '<button class="line-head" data-act="topic" data-t="' + t.id + '"><span class="badge">' + t.n + '</span><span class="line-title"><b>' + esc(t.ca) + '</b><small>' + esc(t.es) + '</small></span><span class="line-pct">' + n + '/' + modes.length + '</span></button>' +
    '<div class="route" style="--n:' + modes.length + '"><div class="rail"><i style="width:' + w + '%"></i></div>' +
    modes.map(function(m, i){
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
    '<h2 class="sec">Per a la prova final</h2><p class="lead" style="margin-bottom:12px">La prova final és una rutina: hores, freqüència i verbs conjugats. Aquí tens les dues línies per preparar-la.</p><div class="lines">' + lineCard(PR.hores) + lineCard(PR.rutina) + '</div>' +
    '<button class="btn ghost plan-btn" data-act="nav" data-h="pla">' + svg(I.pla) + 'Pla de 15 dies</button>' +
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
  if (PR[tid]) return startPrac(tid, mode);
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
  S.typed = val; grade(cur(), cur().chk ? cur().chk(val) : cur().vb ? checkVerb(cur().answer, val) : checkType(cur().answer, val));
}
function submitOrder(){
  if (S.answered) return;
  var q = cur(); if (S.ans.length !== q.tokens.length) return;
  var typed = S.ans.map(function(i){ return q.tokens[i]; }).join(' ');
  grade(q, {s:norm(typed) === norm(q.answer) || (q.alts || []).some(function(a){ return norm(typed) === norm(a); }) ? 1 : 0, typed:typed});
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
  if (S.kind === 'prac') { var pk = S.pid + ':' + S.mode; DB.done[pk] = Math.max(DB.done[pk] || 0, res.ratio); res.lit = res.ratio >= PASS; }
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
  if (S.kind === 'prac') return PR[S.pid];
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
function tag(q){ if (q.tg) return '<div class="stag"><i></i>' + esc(q.tg) + '</div>'; if (q.vb) return '<div class="stag"><i></i>Verbs · ' + esc(q.vb) + '</div>'; var t = T[q.t]; return '<div class="stag"><i></i>Línia ' + t.n + ' · ' + esc(t.ca) + '</div>'; }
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
  h += tag(q) + '<p class="q-sub">' + esc(q.sub) + '</p>' + (q.vis ? '<div class="qvis">' + q.vis + '</div>' : '');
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
    if (r.why === 'part') msg += '<p>Falta el momento del día: del matí, del migdia, de la tarda, del vespre, de la nit o de la matinada.</p>';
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
  if (S.kind === 'prac') return pracResult();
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

/* ---------- Hores y Rutina ---------- */
var RUTD = window.RUT, RV = {}, FQ = {}, FQN = {};
RUTD.verbs = RUTD.verbs.map(function(a){ var o = {id:a[0], ca:a[1], es:a[2], f:a[3], refl:!!a[4]}; RV[o.id] = o; return o; });
RUTD.freq.forEach(function(f, i){ FQ[f[0]] = {k:f[0], ca:f[1], es:f[2], p:f[3], dots:6 - i}; });
var NUMW = ['', 'una', 'dues', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou', 'deu', 'onze', 'dotze'];
var MINW = {5:'cinc', 10:'deu', 20:'vint', 25:'vint-i-cinc'};
var NUMS = 'una|dues|tres|quatre|cinc|sis|set|vuit|nou|deu|onze|dotze';
var PARTS = [
  {k:'matinada', n:'Matinada', de:'de la matinada', a:0, b:6, ic:'🌌', c:'#5b5bf0', sky:['#080c26', '#27377a'], fg:'#ffffff'},
  {k:'mati', n:'Matí', de:'del matí', a:6, b:12, ic:'🌅', c:'#f5a524', sky:['#ff9a8b', '#ffd67a'], fg:'#2a1300'},
  {k:'migdia', n:'Migdia', de:'del migdia', a:12, b:15, ic:'☀️', c:'#f0780a', sky:['#47b8f0', '#fff0a8'], fg:'#082235'},
  {k:'tarda', n:'Tarda', de:'de la tarda', a:15, b:20, ic:'🌤️', c:'#e5484d', sky:['#ff8f5e', '#ffc46b'], fg:'#2a0e04'},
  {k:'vespre', n:'Vespre', de:'del vespre', a:20, b:22, ic:'🌆', c:'#a14ee8', sky:['#6a2f98', '#ee6a80'], fg:'#ffffff'},
  {k:'nit', n:'Nit', de:'de la nit', a:22, b:24, ic:'🌙', c:'#3b5bdb', sky:['#070b22', '#33266b'], fg:'#ffffff'}
];
var PCOL = {}; PARTS.forEach(function(p){ PCOL[p.k] = p; });
function pad(n){ return (n < 10 ? '0' : '') + n; }
function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
function h12(h){ return h % 12 === 0 ? 12 : h % 12; }
function hArt(n){ return n === 1 ? 'la una' : 'les ' + NUMW[n]; }
function hDe(n){ return (n === 1 || n === 11) ? 'd\'' + NUMW[n] : 'de ' + NUMW[n]; }
function horaCore(h, m){
  var hr = h12(h), nx = hr % 12 + 1;
  if (m === 0) return hArt(hr);
  if (MINW[m]) return hArt(hr) + ' i ' + MINW[m];
  if (m === 15) return 'un quart ' + hDe(nx);
  if (m === 30) return 'dos quarts ' + hDe(nx);
  if (m === 45) return 'tres quarts ' + hDe(nx);
  return hArt(nx) + ' menys ' + MINW[60 - m];
}
function horaVerb(core){ return /^(la una|un quart)/.test(core) ? 'És' : 'Són'; }
function horaPart(h, m){
  var t = h * 60 + m; if (t === 0) return PARTS[5];
  for (var i = 0; i < PARTS.length; i++) if (t < PARTS[i].b * 60) return PARTS[i];
  return PARTS[5];
}
function horaFull(h, m, wp){ var c = horaCore(h, m); return horaVerb(c) + ' ' + c + (wp ? ' ' + horaPart(h, m).de : ''); }
function horaA(h, m, wp){ return 'a ' + horaCore(h, m) + (wp ? ' ' + horaPart(h, m).de : ''); }
function horaAlts(h, m, wp){
  var cores = [horaCore(h, m)], hr = h12(h), nx = hr % 12 + 1, out = [], pp = horaPart(h, m).de;
  if (m === 15) cores.push(hArt(hr) + ' i quart');
  if (m === 45) cores.push(hArt(nx) + ' menys quart');
  if (m === 0) cores.push(hArt(hr) + ' en punt');
  cores.forEach(function(c){ var b = horaVerb(c) + ' ' + c; out.push(wp ? b + ' ' + pp : b); out.push(wp ? c + ' ' + pp : c); });
  return out;
}
function horaNote(m){
  if (m === 0) return 'En punt: la hora exacta. «Són les tres» o «Són les tres en punt».';
  if (m === 15 || m === 30 || m === 45) return 'Los «quarts» miran hacia la hora siguiente: 3:15 = un quart de quatre, 3:30 = dos quarts de quatre, 3:45 = tres quarts de quatre.';
  if (m > 30) return 'Pasada la mitad se dice la hora siguiente «menys» los minutos que faltan: 3:50 = les quatre menys deu.';
  return 'Hasta la mitad: la hora + «i» + los minutos: 3:10 = les tres i deu.';
}
function clockSVG(h, m, cls){
  var ma = m * 6, ha = (h % 12) * 30 + m * 0.5, nums = '', ticks = '', i, a;
  for (i = 1; i <= 12; i++) { a = i * 30 * Math.PI / 180; nums += '<text x="' + (100 + 71 * Math.sin(a)).toFixed(1) + '" y="' + (100 - 71 * Math.cos(a) + 6).toFixed(1) + '" text-anchor="middle" class="cn">' + i + '</text>'; }
  for (i = 0; i < 60; i++) { a = i * 6 * Math.PI / 180; var big = i % 5 === 0, r1 = big ? 87 : 91;
    ticks += '<line class="' + (big ? 'tk big' : 'tk') + '" x1="' + (100 + r1 * Math.sin(a)).toFixed(1) + '" y1="' + (100 - r1 * Math.cos(a)).toFixed(1) + '" x2="' + (100 + 96 * Math.sin(a)).toFixed(1) + '" y2="' + (100 - 96 * Math.cos(a)).toFixed(1) + '"/>'; }
  return '<svg class="clk ' + (cls || '') + '" viewBox="0 0 200 200" role="img" aria-label="Rellotge: ' + pad(h12(h)) + ':' + pad(m) + '"><circle class="cf" cx="100" cy="100" r="98"/>' + ticks + nums +
    '<line class="ch" x1="100" y1="104" x2="100" y2="56" transform="rotate(' + ha + ' 100 100)"/><line class="cm" x1="100" y1="108" x2="100" y2="24" transform="rotate(' + ma + ' 100 100)"/><circle class="cc" cx="100" cy="100" r="5.5"/></svg>';
}

/* --- ejercicios de Hores --- */
function pick1(a){ return a[Math.floor(Math.random() * a.length)]; }
var MIN_EASY = [0, 15, 30, 45], MIN_ALL = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
function hqWrongs(h, m, wp){
  var good = horaAlts(h, m, wp).map(norm), out = [], seen = {};
  var cands = [[h + 1, m], [h - 1, m], [h, (m + 30) % 60], [h + 1, (m + 15) % 60], [h, (m + 15) % 60], [h, (m + 45) % 60], [h + 2, m], [h - 2, (m + 30) % 60]];
  shuffle(cands).forEach(function(c){
    var hh = (c[0] + 24) % 24, t = horaFull(hh, c[1], wp), n = norm(t);
    if (good.indexOf(n) < 0 && !seen[n] && out.length < 3) { seen[n] = 1; out.push(t); }
  });
  return out;
}
function hqRead(h, m){
  var ans = horaFull(h, m, false);
  return {id:'hz:r:' + h + ':' + m, t:'hz', tg:'Hores · Llegeix el rellotge', type:'mc', prompt:'Quina hora és?', sub:'Mira el reloj y elige la frase correcta', vis:clockSVG(h, m, 'q'),
    options:shuffle([ans].concat(hqWrongs(h, m, false))), answer:ans, note:horaNote(m), review:pad(h12(h)) + ':' + pad(m) + ' → ' + ans, say:ans};
}
function hqWrite(h, m){
  var ans = horaFull(h, m, true);
  return {id:'hz:w:' + h + ':' + m, t:'hz', tg:'Hores · Escriu l\'hora', type:'type', prompt:pad(h) + ':' + pad(m), sub:'Escribe la hora en catalán, con el momento del día', vis:clockSVG(h, m, 'q'),
    answer:ans, alts:horaAlts(h, m, true), altsNP:horaAlts(h, m, false), chk:function(v){ return checkHora(this, v); }, note:horaNote(m), review:pad(h) + ':' + pad(m) + ' → ' + ans, say:ans};
}
function checkHora(q, val){
  var best = {s:0};
  q.alts.forEach(function(a){ var r = checkType(a, val); if (r.s > best.s) best = r; });
  if (best.s === 0) for (var i = 0; i < q.altsNP.length; i++) if (checkType(q.altsNP[i], val).s > 0) return {s:0.5, why:'part'};
  return best;
}
var PART_H = {matinada:[1, 2, 3, 4, 5], mati:[7, 8, 9, 10], migdia:[12, 13, 14], tarda:[16, 17, 18], vespre:[20, 21], nit:[22, 23]};
function hqPart(){
  var pt = pick1(PARTS), h = pick1(PART_H[pt.k]), m = pick1(MIN_ALL);
  if (Math.random() < 0.5) {
    var others = PARTS.filter(function(x){ return x.k !== pt.k; });
    return {id:'hz:p:' + h + ':' + m, t:'hz', tg:'Hores · Moment del dia', type:'mc', cloze:true, prompt:horaFull(h, m, false) + ' ___ (' + pad(h) + ':' + pad(m) + ')', sub:'Elige el momento del día',
      options:shuffle([pt.de].concat(sample(others, 3).map(function(x){ return x.de; }))), answer:pt.de, note:pt.n + ': de ' + pt.a + ' a ' + pt.b + ' h, más o menos.', review:horaFull(h, m, true) + ' (' + pad(h) + ':' + pad(m) + ')', say:horaFull(h, m, true)};
  }
  var d = pad(h) + ':' + pad(m), w = {}; w[d] = 1;
  var wr = [pad((h + 12) % 24) + ':' + pad(m), pad(h) + ':' + pad((m + 30) % 60), pad((h + 1) % 24) + ':' + pad(m), pad((h + 11) % 24) + ':' + pad(m)].filter(function(x){ if (w[x]) return false; w[x] = 1; return true; });
  return {id:'hz:p:' + h + ':' + m + ':b', t:'hz', tg:'Hores · Moment del dia', type:'mc', prompt:horaFull(h, m, true), sub:'¿Qué hora es en formato 24 h?',
    options:shuffle([d].concat(wr.slice(0, 3))), answer:d, note:horaFull(h, m, true) + ' = ' + d + '. ' + pt.n + ': de ' + pt.a + ' a ' + pt.b + ' h.', review:horaFull(h, m, true) + ' = ' + d, say:horaFull(h, m, true)};
}
function hqCloze(i){
  var c = RUTD.hcloze[i];
  return {id:'hz:c:' + i, t:'hz', tg:'Hores · Completa', type:'mc', cloze:true, prompt:c[0], sub:'Completa la frase', options:shuffle([c[1]].concat(c[2])), answer:c[1], note:c[3], review:c[0].replace('___', c[1]), say:c[0].replace('___', c[1])};
}
function buildHores(mode){
  var qs = [], used = {}, n, i;
  if (mode === 'read' || mode === 'write') {
    n = mode === 'read' ? 10 : 8;
    for (i = 0; i < n; i++) { var tm, tries = 0; do { var hh = Math.floor(Math.random() * 24); tm = [mode === 'read' ? (hh % 12 || 12) : hh, pick1(i < 4 ? MIN_EASY : MIN_ALL)]; tries++; } while (used[tm.join(':')] && tries < 40); used[tm.join(':')] = 1; qs.push(mode === 'read' ? hqRead(tm[0], tm[1]) : hqWrite(tm[0], tm[1])); }
  } else if (mode === 'part') {
    for (i = 0; i < 10; i++) { var q = hqPart(); if (used[q.id]) { i--; continue; } used[q.id] = 1; qs.push(q); }
  } else qs = sample(range(RUTD.hcloze.length), 10).map(hqCloze);
  return qs;
}

/* --- frases de la rutina --- */
function stParts(st, p, conn){
  var v = RV[st.v], f = v.f[p], parts = [];
  if (conn) parts.push({k:'cn', t:conn + ','});
  if (st.fq === 'mai') parts.push({k:'fq', t:conn ? 'no' : 'No'}, {k:'v', t:f}, {k:'fq', t:'mai'});
  else parts.push({k:'fq', t:st.fq}, {k:'v', t:f});
  if (st.c) parts.push({k:'c', t:st.c});
  if (st.t && st.fq !== 'mai') parts.push({k:'t', t:horaA(st.t[0], st.t[1], true)});
  parts[0] = {k:parts[0].k, t:cap(parts[0].t)};
  return parts;
}
function partsText(parts){ return parts.map(function(x){ return x.t; }).join(' ') + '.'; }
function partsHTML(parts){ return parts.map(function(x){ return '<span class="w-' + x.k + '">' + esc(x.t) + '</span>'; }).join(' ') + '.'; }
function stAlt(st){
  if (st.fq === 'mai') return null;
  var v = RV[st.v].f[0], parts = [cap(v), st.fq]; if (st.c) parts.push(st.c); if (st.t) parts.push(horaA(st.t[0], st.t[1], true));
  return parts.join(' ') + '.';
}
function tokOrderQ(ca, es, alt, id){
  var toks = ca.split(' '), sh, tries = 0;
  do { sh = shuffle(range(toks.length)); tries++; } while (tries < 8 && sh.every(function(x, j){ return x === j; }));
  return {id:id, t:'rt', tg:'Rutina · Ordena', type:'order', prompt:es, sub:'Ordena las palabras para formar la frase', tokens:sh.map(function(x){ return toks[x]; }), answer:ca, alts:alt ? [alt] : [], note:'', review:es + ' → ' + ca, say:ca};
}
function rqConj(v, p){
  return {id:'rt:c:' + v.id + ':' + p, t:'rt', tg:'Rutina · Conjuga', type:'type', prompt:PRON[p][0] + ' · ' + v.ca, sub:'Presente de «' + v.es + '» con ' + PRON[p][1] + (v.refl ? ' (con su pronombre)' : ''),
    answer:v.f[p], chk:function(x){ return checkVerb(v.f[p], x); }, note:v.refl ? 'Verbo reflexivo: el pronombre va delante (em, et, es, ens, us, es).' : '', review:PRON[p][0] + ' ' + v.f[p] + ' (' + v.ca + ')', say:v.f[p]};
}
function rqFq(i){
  var c = RUTD.fq[i], cloze = !!c[5];
  return {id:'rt:f:' + i, t:'rt', tg:'Rutina · Freqüència', type:'mc', cloze:cloze, prompt:c[0], sub:c[1], options:shuffle([c[2]].concat(c[3])), answer:c[2], note:c[4], review:(cloze ? c[0].replace('___', c[2]) : c[0] + ' → ' + c[2]), say:cloze ? c[0].replace('___', c[2]) : (c[1] === '¿Qué significa?' ? c[0] : c[2])};
}
function buildRutina(mode){
  var qs = [], i, used = {};
  if (mode === 'conj') {
    var vs = RUTD.verbs;
    while (qs.length < 10) { var v = pick1(vs), p = Math.floor(Math.random() * 6); if (used[v.id + p]) continue; used[v.id + p] = 1; qs.push(rqConj(v, p)); }
  } else if (mode === 'order') {
    var pool = [];
    RUTD.stations.forEach(function(st, k){ if (st.fq === 'mai') return; var ca = partsText(stParts(st, 0)); if (ca.split(' ').length <= 11) pool.push(tokOrderQ(ca, st.es, stAlt(st), 'rt:o:s' + k)); });
    RUTD.sents.forEach(function(s, k){ pool.push(tokOrderQ(s[0], s[1], null, 'rt:o:e' + k)); });
    qs = sample(pool, 8);
  } else qs = sample(range(RUTD.fq.length), 10).map(rqFq);
  return qs;
}

/* --- prácticas (líneas especiales del mapa) --- */
var PR = {
  hores:{id:'hores', n:'H', ca:'Les hores', es:'Decir la hora', sub:'quarts, menys i moments del dia', color:'#06b6d4', fg:'#012026', modes:[
    {k:'read', n:'Llegeix', d:'Mira el reloj y elige la frase', ic:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'},
    {k:'write', n:'Escriu', d:'Escribe la hora con su momento del día', ic:'<rect x="3" y="7" width="18" height="11" rx="2"/><path d="M7 11h.01M11 11h.01M15 11h.01M8 15h8"/>'},
    {k:'part', n:'Moment', d:'Matí, tarda, nit… y formato 24 h', ic:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>'},
    {k:'cloze', n:'Completa', d:'Rellena el hueco: a, de, d\', menys…', ic:'<path d="M4 18h16"/><path d="M7 12h3M13 12h4"/>'}]},
  rutina:{id:'rutina', n:'R', ca:'La rutina', es:'Describir tu día', sub:'hores, freqüència i verbs', color:'#f43f5e', fg:'#ffffff', modes:[
    {k:'conj', n:'Conjuga', d:'Escribe la forma, con su pronombre', ic:'<path d="M4 7h9M4 12h9M4 17h6"/><path d="M16 8l3 3-3 3M13 11h6"/>'},
    {k:'order', n:'Ordena', d:'Construye la frase de tu día', ic:'<path d="M5 8h11l-3-3"/><path d="M19 16H8l3 3"/>'},
    {k:'freq', n:'Freqüència', d:'sempre, a vegades, mai…', ic:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'},
    {k:'taller', n:'Taller', d:'Escribe tu rutina y pasa la rúbrica', ic:'<path d="M4 20l4-1 10-10-3-3L5 16z"/><path d="M13 7l3 3"/>'}]}
};
function startPrac(pid, mode){
  if (mode === 'taller') { go('rutina'); setTimeout(function(){ var el = document.getElementById('taller'); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - 70)); }, 60); return; }
  var qs = pid === 'hores' ? buildHores(mode) : buildRutina(mode);
  S = {kind:'prac', pid:pid, mode:mode, qs:qs, i:0, results:[], answered:false, sel:null, typed:'', ans:[]};
  render(); scrollTop();
}
function pracResult(){
  var R = S.result, P = PR[S.pid], pm = P.modes.filter(function(x){ return x.k === S.mode; })[0], lit = R.ratio >= PASS, nextM = null, mi = P.modes.indexOf(pm), j;
  for (j = 1; j < P.modes.length; j++) { var c = P.modes[(mi + j) % P.modes.length]; if (!isLit(P.id, c.k)) { nextM = c; break; } }
  var main = lit && nextM ? '<button class="btn amber" data-act="start" data-t="' + P.id + '" data-m="' + nextM.k + '">Següent: ' + esc(nextM.n) + '</button>' : '<button class="btn amber" data-act="start" data-t="' + P.id + '" data-m="' + S.mode + '">Tornar a provar</button>';
  return '<div class="res"><p class="eyebrow">' + esc(P.ca) + ' · ' + esc(pm.n) + '</p><h1>' + (lit ? 'Estació il·luminada' : 'Gairebé arribes') + '</h1><div class="score">' + fmt(R.sum) + '<small> / ' + R.total + '</small></div>' +
    '<p class="verdict">' + (lit ? 'Has superado el 70 %.' : 'Necesitas un 70 % para iluminar la estación. Prueba otra vez.') + '</p><div class="acts">' + main +
    '<button class="btn ghost" data-act="nav" data-h="' + P.id + '">Tornar a ' + (P.id === 'hores' ? 'Hores' : 'Rutina') + '</button></div></div>' + mistakesHTML();
}
function pracModes(pid){
  var P = PR[pid];
  return '<div class="modes" style="--c:' + P.color + ';--fg:' + P.fg + '">' + P.modes.filter(function(m){ return m.k !== 'taller'; }).map(function(m){
    var lit = isLit(P.id, m.k), b = DB.done[P.id + ':' + m.k];
    return '<button class="mode' + (lit ? ' lit' : '') + '" data-act="start" data-t="' + P.id + '" data-m="' + m.k + '"><span class="tick">' + svg(I.check, '') + '</span>' + svg(m.ic) + '<b>' + m.n + '</b><small>' + m.d + (b ? ' · mejor ' + Math.round(b * 100) + ' %' : '') + '</small></button>';
  }).join('') + '</div>';
}

/* --- vista Hores --- */
var HZ = {t:(function(){ var d = new Date(); return (Math.round((d.getHours() * 60 + d.getMinutes()) / 5) * 5) % 1440; })()};
var QA = [
  ['Quina hora és?', 'Són les tres i deu.', '¿Qué hora es?'],
  ['Tens hora? / Em pots dir l\'hora?', 'Sí, són dos quarts de nou.', '¿Tienes hora? / ¿Me dices la hora?'],
  ['A quina hora et lleves?', 'Em llevo a les set del matí.', '¿A qué hora te levantas?'],
  ['Cap a quina hora dines?', 'Dino cap a les dues del migdia.', '«Cap a» = hacia / sobre las…'],
  ['Fins a quina hora treballes?', 'Treballo fins a les sis de la tarda.', '«Fins a» = hasta'],
  ['De quina hora a quina hora treballes?', 'De les nou del matí a les sis de la tarda.', 'de … a … = de … a …'],
  ['A quina hora comença la classe?', 'A tres quarts de sis de la tarda.', '17:45'],
  ['Amb quina freqüència dorms menys de cinc hores?', 'Gairebé mai.', '¿Con qué frecuencia duermes menos de cinco horas?']
];
function hzTop(){
  var h = Math.floor(HZ.t / 60), m = HZ.t % 60, pt = horaPart(h, m), ph = horaFull(h, m, true);
  return '<div class="sky-clock">' + clockSVG(h, m) + '</div><div class="sky-txt"><p class="sky-part"><span aria-hidden="true">' + pt.ic + '</span>' + pt.n + '</p><p class="sky-dig">' + pad(h) + ':' + pad(m) + '</p>' +
    '<p class="sky-ca">' + esc(ph) + '</p>' + (CA ? '<button class="spk sky-spk" type="button" data-act="say" data-s="' + esc(ph) + '" aria-label="Escuchar">' + svg(I.speaker) + '</button>' : '') + '</div>';
}
function hzMap(){
  var h = Math.floor(HZ.t / 60), m = HZ.t % 60, hr = h12(h), nx = hr % 12 + 1;
  return '<p class="hm-leg"><span><i class="a"></i>habla de ' + hArt(hr) + '</span><span><i class="b"></i>mira hacia ' + hArt(nx) + '</span></p><ol class="hmap">' + range(12).map(function(i){
    var mm = i * 5, next = mm === 15 || mm === 30 || mm >= 35;
    return '<li><button class="hm-row' + (next ? ' nx' : '') + (mm === m ? ' on' : '') + '" data-act="hz-set" data-t="' + (h * 60 + mm) + '"><i class="hm-dot"></i><b>' + pad(h) + ':' + pad(mm) + '</b><span>' + esc(cap(horaCore(h, mm))) + '</span></button></li>';
  }).join('') + '</ol>';
}
function hzUpdate(){
  var sky = document.getElementById('hz-sky'); if (!sky) return;
  var h = Math.floor(HZ.t / 60), m = HZ.t % 60, pt = horaPart(h, m);
  sky.style.setProperty('--sk1', pt.sky[0]); sky.style.setProperty('--sk2', pt.sky[1]); sky.style.setProperty('--skf', pt.fg);
  document.getElementById('hz-top').innerHTML = hzTop();
  document.getElementById('hz-map').innerHTML = hzMap();
  var cards = document.querySelectorAll('.pcard'); for (var i = 0; i < cards.length; i++) cards[i].classList.toggle('on', cards[i].dataset.k === pt.k);
  var sl = document.getElementById('hz'); if (sl) { if (+sl.value !== HZ.t) sl.value = HZ.t; sl.setAttribute('aria-valuetext', horaFull(h, m, true)); }
}
function viewHores(){
  var h = Math.floor(HZ.t / 60), m = HZ.t % 60, pt = horaPart(h, m), acc = 0;
  var grad = 'linear-gradient(90deg,' + PARTS.map(function(p){ var a = p.a / 24 * 100, b = p.b / 24 * 100; return p.c + ' ' + a.toFixed(2) + '%,' + p.c + ' ' + b.toFixed(2) + '%'; }).join(',') + ')';
  var sky = '<section class="sky" id="hz-sky" style="--sk1:' + pt.sky[0] + ';--sk2:' + pt.sky[1] + ';--skf:' + pt.fg + '" aria-label="Rellotge interactiu">' +
    '<div class="sky-in" id="hz-top">' + hzTop() + '</div>' +
    '<div class="sky-ctl"><input class="tsl" id="hz" type="range" min="0" max="1435" step="5" value="' + HZ.t + '" style="--dl:' + grad + '" aria-label="Moure l\'hora" aria-valuetext="' + esc(horaFull(h, m, true)) + '">' +
    '<div class="dl" aria-hidden="true">' + PARTS.map(function(p){ return '<span style="flex:' + (p.b - p.a) + '">' + p.ic + '</span>'; }).join('') + '</div>' +
    '<div class="sky-btns"><button type="button" data-act="hz-step" data-d="-60">−1 h</button><button type="button" data-act="hz-step" data-d="-5">−5 min</button><button type="button" data-act="hz-now">Ara</button><button type="button" data-act="hz-step" data-d="5">+5 min</button><button type="button" data-act="hz-step" data-d="60">+1 h</button></div></div></section>';
  var parts = '<div class="parts">' + PARTS.map(function(p){
    var ex = p.k === 'matinada' ? 3 : p.k === 'mati' ? 9 : p.k === 'migdia' ? 13 : p.k === 'tarda' ? 17 : p.k === 'vespre' ? 21 : 23;
    return '<button class="pcard' + (p.k === pt.k ? ' on' : '') + '" style="--pc:' + p.c + '" data-act="hz-set" data-t="' + (ex * 60) + '" data-k="' + p.k + '" data-up="1"><span class="pi" aria-hidden="true">' + p.ic + '</span><b>' + p.n + '</b><small>' + p.a + ' – ' + p.b + ' h</small><em>«' + esc(horaFull(ex, 0, true).replace(/^Són /, '').replace(/^És /, '')) + '»</em></button>';
  }).join('') + '</div>';
  var qa = '<div class="qa">' + QA.map(function(x){
    return '<div class="qa-r"><p class="qa-q">' + esc(x[0]) + '</p><p class="qa-a">' + esc(x[1]) + spk(x[1]) + '</p><small>' + esc(x[2]) + '</small></div>';
  }).join('') + '</div>';
  var rules = '<div class="rules"><div class="card rule"><b>És la una · Són les dues</b><p>Una sola hora va en singular («<i>És la una</i>»); de les dues en endavant, plural («<i>Són les dues</i>»). Un quart també és singular: «<i>És un quart de tres</i>».</p></div>' +
    '<div class="card rule"><b>Els quarts miren endavant</b><p>En catalán el cuarto se cuenta hacia la hora que viene: 3:15 = <i>un quart de quatre</i>; 3:30 = <i>dos quarts de quatre</i>; 3:45 = <i>tres quarts de quatre</i>. Delante de «una» y «onze»: <i>d\'una, d\'onze</i>.</p></div>' +
    '<div class="card rule"><b>I… menys…</b><p>Hasta la mitad se suma: <i>les tres i cinc</i>. Pasada la mitad se resta a la hora siguiente: <i>les quatre menys cinc</i>. «<i>En punt</i>» = en punto.</p></div>' +
    '<div class="card rule"><b>A quina hora?</b><p>«<i>A les set</i>», «<i>a la una</i>», «<i>a tres quarts de nou</i>». Aproximado: «<i>cap a les set</i>». Hasta: «<i>fins a les sis</i>». Migdia = las 12 · mitjanit = las 24 h.</p></div></div>';
  return '<div class="pagehead"><h1>Hores</h1></div><p class="lead">Mueve el cursor y mira cómo suena cada hora en catalán. Empieza con la hora real, la de ahora mismo.</p>' + sky +
    '<h2 class="sec">El mapa de l\'hora</h2><p class="lead">Una hora entera como una línia de metro: toca una estación y el reloj salta ahí.</p><div id="hz-map">' + hzMap() + '</div>' +
    '<h2 class="sec">Les regles, en curt</h2>' + rules +
    '<h2 class="sec">Els moments del dia</h2><p class="lead">Después de la hora se añade el momento del día. Los límites son orientativos: toca uno para verlo en el reloj.</p>' + parts +
    '<h2 class="sec">Preguntes i respostes</h2>' + qa +
    '<h2 class="sec">Practica</h2>' + pracModes('hores');
}

/* --- vista Rutina --- */
var RT = {p:0, conn:false, open:null, fq:'sempre', pr:0};
var CONNS = ['Primer', 'Després', 'Més tard', 'A continuació', 'Després', 'Més tard', 'A continuació', 'Després'];
function connFor(i, n){ return i === 0 ? 'Primer' : i === n - 1 ? 'Finalment' : CONNS[(i - 1) % CONNS.length]; }
function fqDots(k){ var d = FQ[k].dots, s = ''; for (var i = 0; i < 6; i++) s += '<i' + (i < d ? ' class="on"' : '') + '></i>'; return '<span class="fqd" title="' + esc(FQ[k].ca + ' · ' + FQ[k].es) + '">' + s + '</span>'; }
function dayText(){
  var sts = RUTD.stations; return sts.map(function(st, i){ return partsText(stParts(st, RT.p, RT.conn ? connFor(i, sts.length) : null)); }).join(' ');
}
function stationRow(st, i){
  var sts = RUTD.stations, v = RV[st.v], parts = stParts(st, RT.p, RT.conn ? connFor(i, sts.length) : null), open = RT.open === i;
  var pt = st.t ? horaPart(st.t[0], st.t[1]) : null, sent = partsText(parts);
  var timeCol = st.t ? '<b>' + pad(st.t[0]) + ':' + pad(st.t[1]) + '</b><small>' + pt.n + '</small>' : '<b>—</b><small>mai</small>';
  var more = '';
  if (open) {
    more = '<div class="st-more"><p class="st-inf"><b>' + esc(v.ca) + '</b> · ' + esc(v.es) + '</p>' + (RT.p === 0 ? '<p class="st-es">' + esc(st.es) + '</p>' : '') +
      '<div class="st-forms">' + PRON.map(function(pr, k){ return '<span class="' + (k === RT.p ? 'on' : '') + '"><small>' + pr[0] + '</small>' + esc(v.f[k]) + '</span>'; }).join('') + '</div>' +
      '<div class="fb-row">' + spk(sent) + '<span class="st-t">' + (st.t ? esc(horaFull(st.t[0], st.t[1], true)) + '.' : 'Con «mai»: no + verbo + mai.') + '</span></div></div>';
  }
  return '<li class="st-row' + (st.t ? '' : ' never') + (open ? ' open' : '') + '" style="--pc:' + (pt ? pt.c : '#8b95a8') + '"><button class="st-btn" data-act="rst" data-i="' + i + '" aria-expanded="' + open + '">' +
    '<span class="st-time">' + timeCol + '</span><span class="st-dot" aria-hidden="true">' + st.ic + '</span><span class="st-text">' + partsHTML(parts) + '</span>' + fqDots(st.fq) + '</button>' + more + '</li>';
}
function rubric(txt){
  var t = ' ' + norm(txt) + ' ', words = norm(txt) ? norm(txt).split(' ').length : 0;
  function has(list){ var seen = 0; list.forEach(function(w){ if (t.indexOf(' ' + w + ' ') >= 0) seen++; }); return seen; }
  function cnt(re){ return (t.match(re) || []).length; }
  var nTimes = cnt(new RegExp(' (?:les|la) (?:' + NUMS + ')(?= )', 'g')) + cnt(new RegExp(' (?:un|dos|tres) quarts? d(?:e |\')(?:' + NUMS + ')(?= )', 'g')) + cnt(/ a les \d+(?= )/g);
  var nParts = 0; PARTS.forEach(function(p){ var re = new RegExp(' ' + p.de + ' ', 'g'); nParts += cnt(re); });
  var nFq = has(['sempre', 'normalment', 'sovint', 'a vegades', 'de tant en tant', 'gairebé mai', 'mai', 'estranyament', 'rarament', 'poques vegades', 'cada dia', 'cada matí', 'cada tarda', 'cada nit', 'cada setmana', 'els caps de setmana', 'tots els dies']);
  var nCn = has(['primer', 'després', 'més tard', 'a continuació', 'finalment', 'abans de', 'després de', 'al final', 'per acabar']);
  var found = [], refl = 0, seenV = {};
  ALLF.forEach(function(x){ if (t.indexOf(' ' + x.f + ' ') >= 0 && !seenV[x.v]) { seenV[x.v] = 1; found.push(x.f); if (x.r) refl++; } });
  var inf = [], re2 = new RegExp(' (?:jo|tu|ell|ella|nosaltres|vosaltres|ells|elles|sempre|normalment|sovint|després|primer|finalment|mai) (' + INFS + ')(?= )', 'g'), mm;
  while ((mm = re2.exec(t))) inf.push(mm[0].trim());
  var items = [
    {k:'Hores', need:4, have:nTimes, tip:'a les set, a un quart de vuit, a la una…'},
    {k:'Moment del dia', need:2, have:nParts, tip:'del matí, del migdia, de la tarda, del vespre, de la nit'},
    {k:'Freqüència', need:2, have:nFq, tip:'sempre, normalment, a vegades, mai…'},
    {k:'Verbs conjugats', need:6, have:found.length, tip:'em llevo, dino, faig, sopo…'},
    {k:'Un verb reflexiu', need:1, have:refl, tip:'em desperto, em dutxo, me\'n vaig…'},
    {k:'Connectors', need:2, have:nCn, tip:'primer, després, més tard, finalment'}
  ];
  items.forEach(function(x){ x.ok = x.have >= x.need; });
  return {items:items, all:items.every(function(x){ return x.ok; }), words:words, found:found, inf:inf};
}
function rubricHTML(txt){
  var r = rubric(txt);
  if (r.all && (DB.done['rutina:taller'] || 0) < 1) { DB.done['rutina:taller'] = 1; save(); }
  return '<ul class="rub">' + r.items.map(function(x){
    return '<li class="' + (x.ok ? 'ok' : '') + '"><span class="rk">' + (x.ok ? svg(I.check, '') : '') + '</span><div><b>' + x.k + '</b><small>' + (x.ok ? 'Fet' : x.tip) + '</small></div><em>' + Math.min(x.have, 99) + '/' + x.need + '</em></li>';
  }).join('') + '</ul>' +
    '<p class="rub-sum">' + r.words + ' palabras' + (r.all ? ' · <b>Rúbrica completa</b>: ya tienes todos los ingredientes.' : '') + '</p>' +
    (r.found.length ? '<p class="rub-f">Verbos que reconozco: ' + r.found.slice(0, 14).map(function(f){ return '<span>' + esc(f) + '</span>'; }).join('') + '</p>' : '') +
    (r.inf.length ? '<p class="rub-w">Ojo, parece un infinitivo sin conjugar: ' + r.inf.map(function(x){ return '«' + esc(x) + '»'; }).join(', ') + '. Conjuga el verbo (jo dino, nosaltres dinem…).</p>' : '') +
    '<p class="rub-n">Esto no corrige la gramática: solo comprueba que no se te olvida ningún ingrediente. Enséñasela a tu profesora.</p>';
}
var ALLF = [], INFS = '';
(function(){
  var infs = [];
  RUTD.verbs.forEach(function(v){ v.f.forEach(function(f){ ALLF.push({f:norm(f), v:v.id, r:v.refl}); }); infs.push(norm(v.ca).split(' ')[0].replace(/ /g, '')); });
  VERBS.forEach(function(v){ v.f.forEach(function(f){ ALLF.push({f:norm(f), v:v.id, r:/^(em|et|es|ens|us) /.test(f)}); }); });
  INFS = infs.filter(function(x, i){ return infs.indexOf(x) === i && x.length > 3; }).join('|');
})();
var RPROMPTS = [
  ['Un dia de feina', 'Describe un día normal de trabajo o de estudio, desde que te levantas hasta que te acuestas.'],
  ['Un cap de setmana', '¿Cómo es tu sábado o domingo? Puedes compararlo con los días de diario.'],
  ['El dia ideal', 'Tu día perfecto: a qué hora te levantas, qué haces, con quién…']
];
function viewRutina(){
  var sts = RUTD.stations, txt = DB.rut || '', pr = RPROMPTS[RT.pr];
  var hero = '<section class="rhero"><p class="rk">LÍNIA 24 H</p><h2>El teu dia, estació per estació</h2><p class="rs">Elige la persona y todo el día se vuelve a conjugar. Toca una estación para ver las seis formas del verbo.</p>' +
    '<div class="rchips" role="group" aria-label="Persona">' + PRON.map(function(pr2, i){ return '<button class="fchip' + (RT.p === i ? ' on' : '') + '" data-act="rp" data-p="' + i + '" aria-pressed="' + (RT.p === i) + '">' + pr2[0] + '</button>'; }).join('') + '</div>' +
    '<div class="rtools"><button class="fchip' + (RT.conn ? ' on' : '') + '" data-act="rconn" aria-pressed="' + RT.conn + '">Amb connectors</button>' + (CA ? '<button class="btn amber sm" data-act="say" data-s="' + esc(dayText()) + '">' + svg(I.speaker) + 'Escoltar el dia</button>' : '') +
    '<button class="btn ghost sm lt" data-act="rgo">Ves al taller ↓</button></div></section>';
  var tl = '<ol class="tl">' + sts.map(stationRow).join('') + '</ol>';
  var recipe = '<div class="card recipe"><p class="rc-k">LA RECEPTA DE LA FRASE</p><div class="rc-f"><span class="w-cn">Després,</span><i>+</i><span class="w-fq">normalment</span><i>+</i><span class="w-v">agafo</span><i>+</i><span class="w-c">el metro</span><i>+</i><span class="w-t">a les vuit i cinc del matí</span></div>' +
    '<p class="rc-l"><span class="w-cn">connector</span> <span class="w-fq">freqüència</span> <span class="w-v">verb conjugat</span> <span class="w-c">què</span> <span class="w-t">hora + moment</span></p><p class="rc-n">Si el verb és reflexiu, el pronom va davant: <b>em</b> llevo, <b>et</b> lleves, <b>es</b> lleva… Amb «mai», la frase es nega: <b>No</b> bereno <b>mai</b>.</p></div>';
  var fqSel = FQ[RT.fq], ex = stParts({v:'llevar', c:'', t:[7, 0], fq:RT.fq}, 0);
  var meter = '<div class="card fm"><ul class="fm-l">' + RUTD.freq.map(function(f){ var on = RT.fq === f[0];
    return '<li><button class="fm-r' + (on ? ' on' : '') + '" data-act="rfq" data-k="' + f[0] + '"><b>' + esc(f[1]) + '</b><span class="fm-bar"><i style="width:' + Math.max(f[3], 3) + '%"></i></span><small>' + esc(f[2]) + '</small></button></li>'; }).join('') + '</ul>' +
    '<p class="fm-ex">' + partsHTML(ex) + (CA ? spk(partsText(ex)) : '') + '</p><p class="fm-note">En tus apuntes: <b>estranyament</b> = casi nunca. Es más habitual decir <b>gairebé mai</b> o <b>rarament</b>; confírmalo con tu profesora.</p></div>';
  var conns = '<div class="card cn"><div class="cn-g"><b>Seqüència</b><p class="cn-c"><span>Primer</span><span>Després</span><span>Més tard</span><span>A continuació</span><span>Finalment</span></p></div>' +
    '<div class="cn-g"><b>Abans i després</b><p>«<i>Abans de dinar</i>, compro el pa.» · «<i>Després de sopar</i>, miro una sèrie.»</p><small>Abans de / Després de + infinitivo.</small></div>' +
    '<div class="cn-g"><b>Quan?</b><p class="cn-c"><span>cada dia</span><span>cada matí</span><span>cada nit</span><span>els caps de setmana</span><span>de dilluns a divendres</span><span>dos cops per setmana</span><span>un cop al mes</span></p><small>cop = vez · cap de setmana = fin de semana</small></div>' +
    '<div class="cn-g"><b>Preguntes de la prova</b><p>«<i>A quina hora et lleves?</i>» · «<i>Amb quina freqüència fas exercici?</i>» · «<i>Quan dines?</i>»</p></div></div>';
  var refl = '<div class="card refl"><b>Verbs reflexius: el pronom va davant</b><div class="st-forms">' + RV.despertar.f.map(function(f, k){ return '<span><small>' + PRON[k][0] + '</small>' + esc(f) + '</span>'; }).join('') + '</div>' +
    '<p>Delante de vocal: <i>em → m\'</i>, <i>et → t\'</i>, <i>es → s\'</i> (<i>m\'afaito, t\'adorms, s\'adorm</i>). «Ens» y «us» no se apostrofan: <i>ens adormim, us adormiu</i>.</p>' +
    '<p><b>anar-se\'n</b> (irse): ' + RV.anarse.f.map(esc).join(' · ') + '.</p></div>';
  var meals = '<div class="meals"><div><span>☕</span><b>esmorzar</b><small>desayunar · del matí</small></div><div><span>🍽️</span><b>dinar</b><small>comer · del migdia</small></div><div><span>🍎</span><b>berenar</b><small>merendar · de la tarda</small></div><div><span>🍝</span><b>sopar</b><small>cenar · del vespre</small></div></div>' +
    '<p class="lead" style="margin-top:8px">El nombre es igual que el verbo: <i>el dinar, el sopar</i>. Del migdia sale la <b>migdiada</b> (la siesta): «Maria fa la migdiada».</p>';
  var taller = '<section class="card taller" id="taller"><p class="rc-k">LA PROVA FINAL</p><h2>Descriu el teu dia</h2><p class="lead">La prueba final es una rutina: cuenta qué haces, a qué hora y con qué frecuencia, con los verbos conjugados. Escribe aquí y la rúbrica te dice qué ingrediente falta.</p>' +
    '<div class="rchips" role="group" aria-label="Tema">' + RPROMPTS.map(function(x, i){ return '<button class="fchip' + (RT.pr === i ? ' on' : '') + '" data-act="rpr" data-i="' + i + '" aria-pressed="' + (RT.pr === i) + '">' + x[0] + '</button>'; }).join('') + '</div>' +
    '<p class="t-hint">' + esc(pr[1]) + '</p>' +
    '<textarea class="input" id="rut" lang="ca" spellcheck="false" aria-label="La meva rutina" placeholder="Els dies de feina em llevo a les set del matí. Després…">' + esc(txt) + '</textarea>' + keysHTML() +
    '<div class="fb-row" style="margin:10px 0">' + (CA ? '<button class="btn ghost sm" data-act="rsayt">' + svg(I.speaker) + 'Escoltar</button>' : '') + '<button class="btn ghost sm" data-act="rclear">Esborrar</button></div>' +
    '<div id="rub">' + rubricHTML(txt) + '</div>' +
    '<details class="vocab card" style="margin-top:14px"><summary>Veure un model<span aria-hidden="true">▾</span></summary><p class="model" style="margin:10px 0">' + esc(RUTD.model) + '</p><div class="fb-row">' + spk(RUTD.model) + '</div></details></section>';
  return '<div class="pagehead"><h1>Rutina</h1></div><p class="lead">Aprende a contar tu día de principio a fin: horas, frecuencia y verbos. Es justo lo que te piden en la prueba final.</p>' + hero + tl +
    '<h2 class="sec">La recepta</h2>' + recipe + '<h2 class="sec">Freqüència-metre</h2>' + meter + '<h2 class="sec">Connectors</h2>' + conns +
    '<h2 class="sec">Verbs de la rutina</h2>' + refl + '<h2 class="sec">Els àpats</h2>' + meals +
    '<h2 class="sec">Practica</h2>' + pracModes('rutina') + '<h2 class="sec">Taller</h2>' + taller;
}

/* ---------- Render y eventos ---------- */
function render(){
  var app = document.getElementById('app');
  try { document.body.classList.toggle('is-splash', splash); } catch(e) {}
  if (splash) { app.innerHTML = splashView(); var nm = document.getElementById('nm'); if (nm && !(/Mobi|Android/i.test(navigator.userAgent))) { try { nm.focus({preventScroll:true}); nm.setSelectionRange(nm.value.length, nm.value.length); } catch(e) {} } return; }
  if (S) { app.innerHTML = sessionView(); }
  else {
    var inner = view === 'topic' ? viewTopic() : view === 'verbs' ? viewVerbs() : view === 'hores' ? viewHores() : view === 'rutina' ? viewRutina() : view === 'oral' ? viewOral() : view === 'examen' ? viewExam() : view === 'errors' ? viewErrors() : view === 'pla' ? viewPla() : viewMapa();
    app.innerHTML = shell(inner);
  }
  var ti = document.getElementById('ti') || document.getElementById('tb0'); if (ti && S && !S.answered) { try { ti.focus({preventScroll:true}); } catch(e) {} }
}

document.addEventListener('click', function(e){
  var el = e.target.closest('[data-act]'); if (!el) return;
  var a = el.dataset.act;
  if (a === 'oraldone' || a === 'plan') return;
  if (a === 'nav') { go(el.dataset.h); }
  else if (a === 'topic') { go(PR[el.dataset.t] ? el.dataset.t : 't-' + el.dataset.t); }
  else if (a === 'hz-step') { HZ.t = (HZ.t + (+el.dataset.d) + 1440) % 1440; hzUpdate(); }
  else if (a === 'hz-now') { var dn = new Date(); HZ.t = (Math.round((dn.getHours() * 60 + dn.getMinutes()) / 5) * 5) % 1440; hzUpdate(); }
  else if (a === 'hz-set') { HZ.t = +el.dataset.t; hzUpdate(); if (el.dataset.up) { var sk = document.getElementById('hz-sky'); if (sk) window.scrollTo(0, Math.max(0, sk.getBoundingClientRect().top + window.pageYOffset - 70)); } }
  else if (a === 'rp') { RT.p = +el.dataset.p; render(); }
  else if (a === 'rconn') { RT.conn = !RT.conn; render(); }
  else if (a === 'rst') { var ri = +el.dataset.i; RT.open = RT.open === ri ? null : ri; render(); }
  else if (a === 'rfq') { RT.fq = el.dataset.k; render(); }
  else if (a === 'rpr') { RT.pr = +el.dataset.i; render(); var tx = document.getElementById('rut'); if (tx) { try { tx.focus({preventScroll:true}); } catch(e) {} } }
  else if (a === 'rgo') { var tl = document.getElementById('taller'); if (tl) window.scrollTo(0, Math.max(0, tl.getBoundingClientRect().top + window.pageYOffset - 70)); }
  else if (a === 'rsayt') { var rt = document.getElementById('rut'); if (rt) say(rt.value); }
  else if (a === 'rclear') { DB.rut = ''; save(); render(); }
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
    inp.value = inp.value.slice(0, s) + c + inp.value.slice(en); inp.focus(); inp.setSelectionRange(s + c.length, s + c.length); inp.dispatchEvent(new Event('input', {bubbles:true}));
  }
  else if (a === 'sayPres') { var ta = document.getElementById('pres'); if (ta) say(ta.value); }
  else if (a === 'resetPres') { DB.pres = null; save(); render(); }
});
document.addEventListener('change', function(e){
  var el = e.target.closest('[data-act]'); if (!el) return;
  if (el.dataset.act === 'oraldone') { DB.oral[el.dataset.i] = el.checked; save(); }
  if (el.dataset.act === 'plan') { DB.plan[el.dataset.d] = el.checked; save(); var day = el.closest('.day'); if (day) day.classList.toggle('done', el.checked); }
});
document.addEventListener('input', function(e){ if (e.target && e.target.id === 'nm') { var gg = document.getElementById('spg'), nv = cleanName(e.target.value); if (gg) gg.hidden = !!nv && isVowel(nv); if (!SP.touched && nv) { SP.g = guessG(nv); if (gg) gg.classList.remove('need'); var bs = gg ? gg.querySelectorAll('.fchip') : []; for (var bi = 0; bi < bs.length; bi++) { var on = !!SP.g && bs[bi].dataset.g === SP.g; bs[bi].classList.toggle('on', on); bs[bi].setAttribute('aria-pressed', on); } } } if (e.target && e.target.id === 'pres') { DB.pres = e.target.value; save(); } if (e.target && e.target.id === 'hz') { HZ.t = +e.target.value; hzUpdate(); } if (e.target && e.target.id === 'rut') { DB.rut = e.target.value; save(); var rb = document.getElementById('rub'); if (rb) rb.innerHTML = rubricHTML(e.target.value); } });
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
