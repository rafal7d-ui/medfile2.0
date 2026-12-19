/* MedPro2.0 – offline aplikacja trenera medycznego (vanilla JS, dane w localStorage) */
'use strict';

/* ---------- Stałe ---------- */
const LS_KEY = 'medpro2_v1';
const MEAS_FIELDS = [
  ['weight','Masa ciała','kg'],['neck','Szyja','cm'],['shoulders','Barki','cm'],
  ['chest','Klatka piersiowa','cm'],['waist','Talia','cm'],['belt','Pas','cm'],['hips','Biodra','cm'],
  ['thighL','Udo lewe','cm'],['thighR','Udo prawe','cm'],['calfL','Łydka lewa','cm'],['calfR','Łydka prawa','cm'],
  ['armL','Ramię lewe','cm'],['armR','Ramię prawe','cm'],['forearmL','Przedramię lewe','cm'],['forearmR','Przedramię prawe','cm']
];
const PAIN_ZONES_FRONT = [
  ['glowa','Głowa','Głowa i szyja',100,26],['szyja','Szyja','Głowa i szyja',100,56],
  ['barkL','Bark lewy','Kończyna górna',140,72],['barkP','Bark prawy','Kończyna górna',60,72],
  ['ramieL','Ramię lewe','Kończyna górna',152,104],['ramieP','Ramię prawe','Kończyna górna',48,104],
  ['lokiecL','Łokieć lewy','Kończyna górna',158,138],['lokiecP','Łokieć prawy','Kończyna górna',42,138],
  ['przedramieL','Przedramię lewe','Kończyna górna',162,170],['przedramieP','Przedramię prawe','Kończyna górna',38,170],
  ['nadgarstekL','Nadgarstek lewy','Kończyna górna',165,198],['nadgarstekP','Nadgarstek prawy','Kończyna górna',35,198],
  ['dlonL','Dłoń lewa','Kończyna górna',167,222],['dlonP','Dłoń prawa','Kończyna górna',33,222],
  ['klatka','Klatka piersiowa','Tułów',100,96],['brzuch','Brzuch','Tułów',100,140],
  ['biodroL','Biodro lewe','Kończyna dolna',124,172],['biodroP','Biodro prawe','Kończyna dolna',76,172],
  ['udoPrzodL','Udo lewe (przód)','Kończyna dolna',118,214],['udoPrzodP','Udo prawe (przód)','Kończyna dolna',82,214],
  ['kolanoL','Kolano lewe','Kończyna dolna',116,260],['kolanoP','Kolano prawe','Kończyna dolna',84,260],
  ['lydkaPrzodL','Podudzie lewe (przód)','Kończyna dolna',115,304],['lydkaPrzodP','Podudzie prawe (przód)','Kończyna dolna',85,304],
  ['kostkaL','Kostka lewa','Kończyna dolna',114,350],['kostkaP','Kostka prawa','Kończyna dolna',86,350],
  ['stopaL','Stopa lewa','Kończyna dolna',114,378],['stopaP','Stopa prawa','Kończyna dolna',86,378]
];
const PAIN_ZONES_BACK = [
  ['glowaTyl','Głowa (tył)','Głowa i szyja',100,26],['kark','Kark','Głowa i szyja',100,56],
  ['barkTylL','Bark lewy (tył)','Kończyna górna',60,72],['barkTylP','Bark prawy (tył)','Kończyna górna',140,72],
  ['lopatkaL','Łopatka lewa','Tułów',78,96],['lopatkaP','Łopatka prawa','Tułów',122,96],
  ['plecyGorne','Plecy górne','Tułów',100,112],['plecyDolne','Plecy dolne / lędźwie','Tułów',100,152],
  ['ramieTylL','Ramię lewe (tył)','Kończyna górna',48,104],['ramieTylP','Ramię prawe (tył)','Kończyna górna',152,104],
  ['lokiecTylL','Łokieć lewy (tył)','Kończyna górna',42,138],['lokiecTylP','Łokieć prawy (tył)','Kończyna górna',158,138],
  ['przedramieTylL','Przedramię lewe (tył)','Kończyna górna',38,170],['przedramieTylP','Przedramię prawe (tył)','Kończyna górna',162,170],
  ['nadgarstekTylL','Nadgarstek lewy (tył)','Kończyna górna',35,198],['nadgarstekTylP','Nadgarstek prawy (tył)','Kończyna górna',165,198],
  ['dlonTylL','Dłoń lewa (tył)','Kończyna górna',33,222],['dlonTylP','Dłoń prawa (tył)','Kończyna górna',167,222],
  ['posladekL','Pośladek lewy','Kończyna dolna',80,182],['posladekP','Pośladek prawy','Kończyna dolna',120,182],
  ['udoTylL','Udo lewe (tył)','Kończyna dolna',82,220],['udoTylP','Udo prawe (tył)','Kończyna dolna',118,220],
  ['kolanoTylL','Dół podkolanowy lewy','Kończyna dolna',84,262],['kolanoTylP','Dół podkolanowy prawy','Kończyna dolna',116,262],
  ['lydkaL','Łydka lewa','Kończyna dolna',85,306],['lydkaP','Łydka prawa','Kończyna dolna',115,306],
  ['kostkaTylL','Kostka lewa (tył)','Kończyna dolna',86,350],['kostkaTylP','Kostka prawa (tył)','Kończyna dolna',114,350],
  ['pietaL','Pięta lewa','Kończyna dolna',86,376],['pietaP','Pięta prawa','Kończyna dolna',114,376]
];
const ALL_ZONES = [...PAIN_ZONES_FRONT, ...PAIN_ZONES_BACK];
const zoneLabel = (id) => { const z = ALL_ZONES.find((x) => x[0] === id); return z ? z[1] : id; };

const TESTS = [
  ['przysiad','Przysiad – ocena wzorca','pkt (0–10)','Funkcjonalne',false,'higher','Głębokość, ustawienie kolan, tułowia i pięt.'],
  ['stanie1noga','Stanie na jednej nodze','s','Równowaga',true,'higher','Czas utrzymania równowagi, oczy otwarte.'],
  ['sitReach','Sit and reach (skłon w siadzie)','cm','Mobilność',false,'higher','Zasięg palców względem stóp.'],
  ['barkMobilnosc','Mobilność barku (zasięg za plecami)','cm','Mobilność',true,'lower','Odległość między dłońmi za plecami; mniej = lepiej.'],
  ['kneeWall','Knee-to-wall (kostka)','cm','ROM',true,'higher','Odległość palców od ściany przy kolanie dotykającym ściany.'],
  ['thomas','Test Thomasa','°','ROM',true,null,'Kąt zgięcia biodra / ustawienie uda.'],
  ['slr','SLR – unoszenie wyprostowanej nogi','°','ROM',true,'higher','Kąt uniesienia nogi bez rotacji miednicy.'],
  ['most1nog','Most biodrowy jednonóż','powt.','Siła',true,'higher','Liczba powtórzeń do zmęczenia / utraty techniki.'],
  ['pompki','Pompki – maks. powtórzeń','powt.','Siła',false,'higher','Pełny zakres, techniczna poprawność.'],
  ['plank','Plank (deska)','s','Wytrzymałość',false,'higher','Czas utrzymania pozycji.'],
  ['sidePlank','Deska boczna','s','Wytrzymałość',true,'higher','Czas utrzymania pozycji na stronę.'],
  ['ybalance','Y-balance reach','cm','Równowaga',true,'higher','Zasięg nogi wolnej (kierunek przedni).'],
  ['rotacjaTulowia','Rotacja tułowia siedząc','°','ROM',true,'higher','Zakres rotacji odcinka piersiowego.'],
  ['zgiecieBiodra','Zgięcie biodra (ROM)','°','ROM',true,'higher','Pomiar goniometrem/aplikacją.'],
  ['wyprostBiodra','Wyprost biodra (ROM)','°','ROM',true,'higher','Pomiar w leżeniu na brzuchu.'],
  ['zgiecieKolana','Zgięcie kolana (ROM)','°','ROM',true,'higher','Pełne zgięcie ok. 135°.'],
  ['wyprostKolana','Wyprost kolana (ROM)','°','ROM',true,'higher','0° = pełny wyprost; zapisuj deficyt jako wartość ujemną.'],
  ['zgiecieBarku','Zgięcie barku (ROM)','°','ROM',true,'higher','Uniesienie ramienia przodem, norma ok. 180°.'],
  ['odwodzenieBarku','Odwodzenie barku (ROM)','°','ROM',true,'higher','Uniesienie ramienia bokiem, norma ok. 180°.'],
  ['rotZewBarku','Rotacja zewnętrzna barku (ROM)','°','ROM',true,'higher','Łokieć przy tułowiu, norma ok. 90°.'],
  ['zgiecieLokcia','Zgięcie łokcia (ROM)','°','ROM',true,'higher','Norma ok. 140–150°.'],
  ['wyprostLokcia','Wyprost łokcia (ROM)','°','ROM',true,'higher','0° = pełny wyprost.'],
  ['zgiecieNadgarstka','Zgięcie nadgarstka (ROM)','°','ROM',true,'higher','Norma ok. 80°.'],
  ['wyprostNadgarstka','Wyprost nadgarstka (ROM)','°','ROM',true,'higher','Norma ok. 70°.'],
  ['rotacjaSzyi','Rotacja szyi (ROM)','°','ROM',true,'higher','Norma ok. 80° na stronę.'],
  ['zgiecieSzyi','Zgięcie szyi (ROM)','°','ROM',false,'higher','Norma ok. 45–50°.'],
  ['sitStand','Sit to stand 30 s','powt.','Funkcjonalne',false,'higher','Liczba wstań z krzesła w 30 s.'],
  ['wspiecia','Wspięcia na palce jednonóż','powt.','Siła',true,'higher','Pełny zakres, tempo kontrolowane.'],
  ['stepDown','Step-down – kontrola kolana','pkt (0–10)','Funkcjonalne',true,'higher','Ocena ustawienia kolana i miednicy.'],
  ['deadHang','Zwis na drążku','s','Siła chwytu',false,'higher','Czas zwisu oburącz.'],
  ['skokWDal','Skok w dal z miejsca','cm','Moc',false,'higher','Najlepsza z 3 prób.'],
  ['marsz6min','Test marszu 6 minut','m','Wydolność',false,'higher','Dystans w 6 minut.']
].map(([id,name,unit,category,sides,better,desc]) => ({id,name,unit,category,sides,better,desc}));

/* ---------- Stan i dane ---------- */
let db = loadDb();
let route = { view:'dashboard', clientId:null, tab:'pomiary' };
let ui = { period:'month', measChart:'weight', testChart:'', progExercise:'', exQ:'', exCat:'', exMuscle:'', exEquip:'', clientQ:'', reportPreset:'all', reportFrom:'', reportTo:'' };

/* ---------- Personalizacja (localStorage, poza bazą pacjentów) ---------- */
const PREFS_KEY='medpro2_prefs_v1';
const ACCENTS={
  blekit:{label:'Błękit',accent:'#0b7fab',dark:'#064a68',light:'#22a7d8'},
  granat:{label:'Granat',accent:'#1e40af',dark:'#172554',light:'#3b82c4'},
  turkus:{label:'Turkus',accent:'#0f766e',dark:'#0b4f4a',light:'#14b8a6'},
  fiolet:{label:'Fiolet',accent:'#6d28d9',dark:'#4c1d95',light:'#8b5cf6'},
  grafit:{label:'Grafit',accent:'#475569',dark:'#1e293b',light:'#64748b'}
};
let prefs=(()=>{ try{ return Object.assign({accent:'blekit',textSize:'normal',trainerName:'Rafał',theme:'light'},
  JSON.parse(localStorage.getItem(PREFS_KEY)||'{}')); }catch(e){ return {accent:'blekit',textSize:'normal',trainerName:'Rafał',theme:'light'}; } })();
function savePrefs(){ try{ localStorage.setItem(PREFS_KEY,JSON.stringify(prefs)); }catch(e){} }
function effectiveTheme(){
  if(prefs.theme==='dark') return 'dark';
  if(prefs.theme==='system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  return 'light';
}
function applyPrefs(){
  const a=ACCENTS[prefs.accent]||ACCENTS.blekit;
  const root=document.documentElement;
  const theme=effectiveTheme();
  root.dataset.theme=theme;
  root.style.setProperty('--accent',a.accent);
  root.style.setProperty('--accent-dark',a.dark);
  root.style.setProperty('--accent-light',a.light);
  root.style.setProperty('--blue',a.accent);
  root.style.setProperty('--blue-dark',a.dark);
  root.style.fontSize=prefs.textSize==='large'?'18px':'16px';
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute('content',theme==='dark'?'#0b1620':a.accent);
}
function setTheme(v){ prefs.theme=['light','dark','system'].includes(v)?v:'light'; savePrefs(); applyPrefs(); render(); }
if(window.matchMedia){ try{ window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{ if(prefs.theme==='system') applyPrefs(); }); }catch(e){} }
function setAccent(key){ if(!ACCENTS[key]) return; prefs.accent=key; savePrefs(); applyPrefs(); render(); }
function setTextSize(v){ prefs.textSize=v==='large'?'large':'normal'; savePrefs(); applyPrefs(); render(); }
function setTrainerName(v){ prefs.trainerName=String(v||'').trim(); savePrefs(); }
function personalizationHtml(){
  return plainSection('settings-personalization','Personalizacja',`
  <div class="card">
    <label>Motyw</label>
    <div class="chips">
      <button type="button" class="chip ${prefs.theme!=='dark'&&prefs.theme!=='system'?'on':''}" onclick="App.setTheme('light')" aria-pressed="${prefs.theme!=='dark'&&prefs.theme!=='system'}">Jasny</button>
      <button type="button" class="chip ${prefs.theme==='dark'?'on':''}" onclick="App.setTheme('dark')" aria-pressed="${prefs.theme==='dark'}">Ciemny</button>
      <button type="button" class="chip ${prefs.theme==='system'?'on':''}" onclick="App.setTheme('system')" aria-pressed="${prefs.theme==='system'}">Systemowy</button>
    </div>
    <label>Kolor akcentu</label>
    <div class="chips">${Object.entries(ACCENTS).map(([k,a])=>
      `<button type="button" class="chip ${prefs.accent===k?'on':''}" onclick="App.setAccent('${k}')" aria-pressed="${prefs.accent===k}"><span class="accent-dot" style="background:${a.accent}"></span>${a.label}</button>`).join('')}</div>
    <label>Rozmiar tekstu</label>
    <div class="chips">
      <button type="button" class="chip ${prefs.textSize!=='large'?'on':''}" onclick="App.setTextSize('normal')" aria-pressed="${prefs.textSize!=='large'}">Normalny</button>
      <button type="button" class="chip ${prefs.textSize==='large'?'on':''}" onclick="App.setTextSize('large')" aria-pressed="${prefs.textSize==='large'}">Duży</button>
    </div>
    <label for="trainerName">Imię trenera (powitanie na panelu głównym)</label>
    <input id="trainerName" type="text" value="${esc(prefs.trainerName||'')}" placeholder="np. Rafał" oninput="App.setTrainerName(this.value)">
    <p class="hint">Zmiany działają od razu i zapisują się na tym urządzeniu.</p>
  </div>`,true);
}

function emptyDb(){ return { clients:[], measurements:[], painEntries:[], testEntries:[], templates:[], sessions:[], customExercises:[], notes:[], plans:[] }; }
function loadDb(){
  try { const raw = localStorage.getItem(LS_KEY); if (raw){ const d=Object.assign(emptyDb(), JSON.parse(raw)); d.notes ||= []; d.plans ||= []; return d; } } catch(e) {}
  return emptyDb();
}
let localChangeSeq = 0;
function saveDb(opts){
  opts = opts || {};
  try { localStorage.setItem(LS_KEY, JSON.stringify(db)); }
  catch(e) { toast('Brak miejsca w pamięci przeglądarki'); return; }
  if (!opts.fromSync && !suppressAutoBackup) {
    localChangeSeq++;
    markLocalDirty();
    scheduleAutoBackup();
  }
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,8);
const today = () => new Date().toISOString().slice(0,10);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = (v) => { const n = parseFloat(String(v ?? '').replace(',','.')); return Number.isFinite(n) ? n : null; };
const fmt = (v, d=1) => (v === null || v === undefined || v === '') ? '—' : Number(v).toLocaleString('pl-PL',{maximumFractionDigits:d,minimumFractionDigits:0});
const fmtDate = (iso) => { if(!iso) return '—'; const [y,m,d] = iso.split('-'); return `${d}.${m}.${y}`; };
const byDate = (a,b) => (a.date||'').localeCompare(b.date||'') || String(a.id).localeCompare(String(b.id));
const clientById = (id) => db.clients.find((c) => c.id === id);
const allExercises = () => [...(window.MEDPRO_EXERCISES || []), ...db.customExercises];
const exById = (id) => allExercises().find((e) => e.id === id);
const clientMeasurements = (cid) => db.measurements.filter((m) => m.clientId === cid).sort(byDate);
const clientSessions = (cid) => db.sessions.filter((s) => s.clientId === cid).sort(byDate);
const clientPain = (cid) => db.painEntries.filter((p) => p.clientId === cid).sort(byDate);
const clientTests = (cid) => db.testEntries.filter((t) => t.clientId === cid).sort(byDate);
const initials = (name) => (name||'?').trim().split(/\s+/).map((w)=>w[0]).slice(0,2).join('').toUpperCase();

function toast(msg){
  const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
}
function openModal(html){ document.getElementById('modalRoot').innerHTML = `<div class="modal-back" onclick="if(event.target===this)App.closeModal()"><div class="modal" role="dialog" aria-modal="true"><button class="modal-close" aria-label="Zamknij" onclick="App.closeModal()">×</button>${html}</div></div>`; }
function closeModal(){ document.getElementById('modalRoot').innerHTML = ''; }
function go(view, clientId, tab){
  route.view = view; if (clientId !== undefined) route.clientId = clientId; if (tab) route.tab = tab;
  render(); window.scrollTo({top:0});
}
function diffHtml(cur, prev, unit='', invert=false){
  if (cur === null || cur === undefined || prev === null || prev === undefined) return '<span class="flat">—</span>';
  const d = Math.round((cur - prev) * 10) / 10;
  if (d === 0) return '<span class="flat">0</span>';
  const good = invert ? d < 0 : d > 0;
  return `<span class="${good ? 'up' : 'down'}">${d > 0 ? '+' : ''}${fmt(d)} ${unit}</span>`;
}

/* ---------- Wykres SVG ---------- */
function lineChart(points, unit='', color='#0b7fab'){
  const pts = points.filter((p) => p.y !== null && p.y !== undefined);
  if (!pts.length) return '<p class="muted small">Brak danych do wykresu.</p>';
  const W=640,H=220,P=44;
  const ys = pts.map((p)=>p.y); let min=Math.min(...ys), max=Math.max(...ys);
  if (min === max){ min -= 1; max += 1; }
  const pad = (max-min)*0.15; min-=pad; max+=pad;
  const X = (i) => pts.length===1 ? W/2 : P + i*(W-2*P)/(pts.length-1);
  const Y = (v) => H-P - (v-min)*(H-2*P)/(max-min);
  const line = pts.map((p,i)=>`${X(i)},${Y(p.y)}`).join(' ');
  const dots = pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.y)}" r="5" fill="${color}"><title>${esc(p.x)}: ${fmt(p.y)} ${esc(unit)}</title></circle><text x="${X(i)}" y="${Y(p.y)-10}" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--heading)">${fmt(p.y)}</text>`).join('');
  const labels = pts.map((p,i)=> (pts.length<=8 || i%Math.ceil(pts.length/8)===0 || i===pts.length-1)
    ? `<text x="${X(i)}" y="${H-12}" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">${esc(p.x)}</text>` : '').join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Wykres">
    <line x1="${P}" y1="${H-P}" x2="${W-P}" y2="${H-P}" style="stroke:var(--line)" stroke-width="2"/>
    <line x1="${P}" y1="${P-14}" x2="${P}" y2="${H-P}" style="stroke:var(--line)" stroke-width="2"/>
    ${pts.length>1?`<polyline points="${line}" fill="none" stroke="${color}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`:''}
    ${dots}${labels}</svg>`;
}

/* ---------- Ilustracja ćwiczenia: sylwetka człowieka (wypełnione kształty) ---------- */
const POSES = {
  push_h:{handL:[58,86],handR:[142,86],footL:[74,186],footR:[126,186],hipY:116,lean:0},
  push_v:{handL:[66,34],handR:[134,34],footL:[78,186],footR:[122,186],hipY:116,lean:0},
  pull_h:{handL:[56,104],handR:[144,104],footL:[72,186],footR:[128,186],hipY:112,lean:14},
  pull_v:{handL:[64,26],handR:[136,26],footL:[84,178],footR:[116,184],hipY:118,lean:0},
  squat:{handL:[70,92],handR:[130,92],footL:[60,186],footR:[140,186],hipY:132,lean:8},
  hinge:{handL:[72,128],handR:[128,128],footL:[74,186],footR:[126,186],hipY:112,lean:22},
  lunge:{handL:[64,104],handR:[136,104],footL:[52,186],footR:[148,178],hipY:126,lean:4},
  fly:{handL:[40,74],handR:[160,74],footL:[76,186],footR:[124,186],hipY:116,lean:0},
  lateral:{handL:[38,66],handR:[162,66],footL:[78,186],footR:[122,186],hipY:116,lean:0},
  shrug:{handL:[58,124],handR:[142,124],footL:[78,186],footR:[122,186],hipY:116,lean:0},
  iso_arm:{handL:[64,82],handR:[136,118],footL:[78,186],footR:[122,186],hipY:116,lean:0},
  iso_leg:{handL:[62,108],handR:[138,108],footL:[72,186],footR:[142,150],hipY:116,lean:0},
  calf:{handL:[60,104],handR:[140,104],footL:[82,182],footR:[118,182],hipY:112,lean:0},
  core:{handL:[56,150],handR:[144,150],footL:[66,186],footR:[134,186],hipY:140,lean:26},
  rotation:{handL:[44,88],handR:[118,76],footL:[70,186],footR:[130,186],hipY:116,lean:6},
  carry:{handL:[52,126],handR:[148,126],footL:[70,186],footR:[132,180],hipY:114,lean:0},
  cardio:{handL:[52,78],handR:[146,116],footL:[58,182],footR:[140,164],hipY:118,lean:8},
  mobility:{handL:[46,52],handR:[150,96],footL:[64,186],footR:[136,186],hipY:118,lean:6},
  balance:{handL:[42,78],handR:[158,78],footL:[96,188],footR:[140,140],hipY:116,lean:0},
  stretch:{handL:[52,44],handR:[148,60],footL:[62,186],footR:[138,186],hipY:118,lean:10}
};

/* ---------- Grafika ćwiczenia: dobór pozycji do nazwy/sprzętu ---------- */
function artPoseFor(ex){
  const n=(ex.name||'').toLowerCase(), eq=(ex.equipment||'').toLowerCase(), cat=ex.category||'';
  const has=(...ws)=>ws.some(w=>n.includes(w));

  if(has('plank punch','wypychaniem kettlebell'))return'plank-punch-kb';
  /* Lista Rafała 2026-12-15: osobne grafiki per ćwiczenie */
  if(has('wall slides'))return'wall-slides';
  if(has('finger ladder','wspinaczka palcami'))return'finger-ladder';
  if(has('zgięcie barku z laską'))return'shoulder-flexion-stick';
  if(has('retrakcja łopatek'))return'scapular-retraction-band';
  if(has('spanish squat'))return'spanish-squat';
  if(has('prone t'))return'prone-t';
  if(has('prone w'))return'prone-w';
  if(has('prone y'))return'prone-y';
  if(has('odwodzenie biodra stojąc'))return'hip-abduction-band';
  if(has('rotacja zewnętrzna biodra'))return'hip-er-seated';
  if(has('star excursion'))return'star-excursion';
  if(has('y-balance'))return'y-balance';
  if(has('neuromobilizacja nerwu łokciowego'))return'neuro-ulnar';
  if(has('neuromobilizacja nerwu pośrodkowego'))return'neuro-median';
  if(has('ślizgi ścięgien'))return'tendon-glides';
  if(has('rozciąganie dźwigacza'))return'levator-stretch';
  if(has('rozciąganie mięśnia czworobocznego'))return'trap-stretch';
  if(has('shrimp'))return'shrimp-squat';
  if(has('bułgarski z masą ciała'))return'bulgarian-bw';

  /* Audyt grafik 2026-12-15: poprawne przypisania */
  if(has('podciąganie chwytem neutralnym'))return'pullup-neutral';
  if(has('unoszenie nóg w zwisie'))return'hanging-leg-raise2';
  if(has('air bike'))return'air-bike';
  if(has('battle ropes'))return'battle-ropes';
  if(has('farmer walk'))return'farmer-walk';
  if(has('sanki','sled'))return'sled-push';
  if(has('wiosłowanie na ergometrze'))return'rowing-erg';
  if(has('clean and press'))return'clean-press';
  if(has('thruster'))return'thruster';
  if(has('snatch'))return'kb-snatch';
  if(has('crab walk'))return'crab-walk';
  if(has('inchworm'))return'inchworm';
  if(has('curtsy','skrzyżny'))return'curtsy-lunge';
  if(has('wykrok boczny'))return'side-lunge';
  if(has('most biodrowy jednonóż'))return'glute-bridge-1leg';
  if(has('chwytem neutralnym')&&has('ściąganie'))return'lat-neutral2';
  if(has('wiosłowanie na wyciągu siedząc'))return'seated-row2';
  if(has('uginanie ramion na wyciągu'))return'cable-curl2';
  if(has('wspięcia na palce na suwnicy'))return'calf-legpress';
  if(has('toe yoga','short foot','unoszenie palców','tibialis'))return'balance-1leg';

  /* Poprawki grafik wg listy Rafała 2026-12-15 */
  if(has('butterfly'))return'butterfly2';
  if(has('dipy na poręczach'))return'dips-parallel';
  if(has('dipy na krześle'))return'dips-chair';
  if(has('suwnicy smitha')&&has('wyciskanie'))return'smith-bench2';
  if(has('landmine'))return'landmine2';
  if(has('podciąganie z asystą'))return'assisted-pullup';
  if(has('t-bar'))return'tbar2';
  if(has('pullover'))return'pullover2b';
  if(has('shrugsy'))return'shrugs';
  if(has('ławce rzymskiej'))return'roman-chair';
  if(has('rumuński'))return'rdl2';
  if(has('good morning'))return'good-morning2';
  if(has('zginanie nóg na maszynie siedząc'))return'leg-curl-seated2';
  if(has('zginanie nóg na maszynie leżąc'))return'leg-curl-lying2';
  if(has('wyciskanie hantli na ławce płaskiej'))return'db-bench2';
  if(has('bokiem na wyciągu'))return'cable-lateral-low';
  if(has('odwrotne rozpiętki'))return'reverse-fly2';
  if(has('odwodzenie ramion w tył na bramie'))return'cable-reverse-fly';
  if(has('odwodzenie ramienia w bok jednorącz'))return'incline-lateral-1arm';
  if(has('nad głowę siedząc'))return'ohp-db-seated';
  if(has('przysiad ze sztangą z przodu','przysiad przedni'))return'front-squat2';
  if(has('leg press','suwnicy ukośnej'))return has('wspięcia')?'calf-legpress':'leg-press2';
  if(has('hack squat'))return'hack-squat2';
  if(has('bułgarski'))return'bulgarian2';
  if(has('box jump','wskoki na skrzynię'))return'box-jump2';
  if(has('wejścia na skrzynię','wejście na skrzynię'))return'step-up2';
  if(has('odwodzenie nóg na maszynie'))return'abduction2';
  if(has('odwodzenie nogi na wyciągu'))return'cable-abduction';
  if(has('kickback na wyciągu'))return'cable-kickback2';
  if(has('przywodzenie nóg'))return'adduction2';
  if(has('plank kopenhaski'))return'copenhagen';
  if(has('wspięcia na palce siedząc'))return'calf-seated2';
  if(has('młotkowe na modlitewniku'))return'preacher-hammer';
  if(has('młotkowe'))return'hammer-neutral';
  if(has('bayesian'))return'bayesian-curl';
  if(has('modlitewniku ze sztangą'))return'preacher-bb';
  if(has('modlitewniku z hantlą'))return'preacher-db';
  if(has('pushdown','prostowanie ramion na wyciągu'))return'pushdown2';
  if(has('prostowanie ramion nad głową'))return'overhead-ext2';
  if(has('woodchopper'))return'woodchopper2';
  if(has('ski erg','ergometr narciarski'))return'ski-erg';
  if(has('tureckie'))return'turkish-getup';
  if(has('pompki diamentowe'))return'pushup-diamond';
  if(has('pompki szerokie'))return'pushup-wide';
  if(has('pompki z nogami'))return'pushup-feet-box';
  if(has('pompki o podwyższenie'))return'pushup-incline2';
  if(has('łucznika'))return'pushup-archer';
  if(has('pseudo planche'))return'pushup-planche';
  if(has('hinduskie'))return'pushup-hindu';
  if(has('pike'))return'pike2';
  if(has('pompki przy ścianie'))return'pushup-wall';
  if(has('pompki'))return'pushup-classic';
  if(has('snow angel'))return'snow-angel2';
  if(has('podciąganie nachwytem'))return'pullup-over2';
  if(has('podciąganie podchwytem'))return'pullup-under2';
  if(has('australijskie'))return'australian2';
  if(has('scapular'))return'scapular-pull';
  if(has('zwis na drążku'))return'dead-hang2';
  if(has('superman'))return'superman2';
  if(has('bird'))return'bird-dog2';
  if(has('wyciskanie na maszynie siedząc'))return'machine-press';
  if(has('prostowanie nóg'))return'leg-extension2';
  if(has('ściąganie drążka'))return'lat-pulldown2';

  /* Warianty szczegółowe: kąt ławki, chwyt, sprzęt */
  if(has('skosie dodatnim')&&eq.includes('hantle'))return'bench-incline-db';
  if(has('skosie dodatnim'))return'bench-incline-bb';
  if(has('wąskim chwytem'))return'bench-close-grip';
  if(has('suwnicy smitha')&&has('wyciskanie'))return'smith-bench';
  if(has('suwnicy smitha'))return'smith-squat';
  if(has('wyciskanie hantli na ławce płaskiej'))return'bench-flat-db';
  if(has('wyciskanie sztangi na ławce płaskiej'))return'bench-flat-bb';
  if(has('spider'))return'spider-curl';
  if(has('dipy na krześle','dipy na ławce'))return'dips-bench';
  if(has('przysiad przedni'))return'squat-front';
  if(has('goblet'))return'goblet-squat';
  if(has('sumo'))return'deadlift-sumo';
  if(has('rumuński'))return'rdl';
  if(has('good morning'))return'good-morning';
  if(has('martwy ciąg klasyczny'))return'deadlift-classic';
  if(has('wykroki chodzone'))return'walking-lunge';
  if(has('zakroki','zakrok'))return'reverse-lunge';
  if(has('wejścia na skrzynię z hantlami'))return'step-up-db';
  if(has('zginanie nóg na maszynie siedząc'))return'leg-curl-seated';
  if(has('przywodzenie nóg'))return'adduction-machine';
  if(has('wspięcia na palce siedząc'))return'calf-seated';
  if(has('wspięcia na palce jednonóż','ekscentryczne wspięcia'))return'calf-1leg';
  if(has('przysiad z masą ciała','mini przysiad','spanish squat','przysiad przy ścianie z piłką'))return'squat-bw';
  if(has('szerokim nachwytem'))return'lat-wide';
  if(has('chwytem neutralnym')&&has('ściąganie'))return'lat-neutral';
  if(has('podciąganie nachwytem'))return'pullup-overhand';
  if(has('podciąganie podchwytem'))return'pullup-underhand';
  if(has('zwis na drążku'))return'dead-hang';
  if(has('t-bar'))return'tbar-row';
  if(has('wzruszenia barków ze sztangą'))return'shrug-bb';
  if(has('nad głowę siedząc'))return'db-ohp-seated';
  if(has('arnolda'))return'arnold-press';
  if(has('bokiem na wyciągu'))return'cable-lateral';
  if(has('do brody'))return'upright-row';
  if(has('snow angel'))return'snow-angel';
  if(has('prone w'))return'prone-w';
  if(has('sztangą łamaną','sztanga ez')&&has('uginanie'))return'ez-curl';
  if(has('naprzemiennie'))return'db-curl-alt';
  if(has('młotkowe'))return'hammer-curl';
  if(has('uginanie ramion na wyciągu'))return'cable-curl';
  if(has('nad głową na wyciągu'))return'overhead-extension';
  if(has('kickback tricepsa'))return'triceps-kickback';
  if(has('zginanie nadgarstków'))return'wrist-curl';
  if(has('odwrotne uginanie'))return'reverse-curl';
  if(has('woodchopper'))return'woodchopper';
  if(has('pallof'))return'pallof';
  if(has('ab wheel','kółko'))return'ab-wheel';
  if(has('russian twist'))return'russian-twist';
  if(has('plank z obciążeniem'))return'plank-weighted';
  if(has('hollow'))return'hollow-hold';
  if(has('unoszenie nóg leżąc'))return'leg-raise-lying';
  if(has('flutter'))return'flutter-kicks';
  if(has('clamshell'))return'clamshell';
  if(has('bird'))return'bird-dog';
  if(has('chin tuck'))return'chin-tuck';
  if(has('cat-cow'))return'cat-cow';
  if(has('open book','thread the needle'))return'open-book';
  if(has('mckenzie'))return'mckenzie';
  if(has('kolan do klatki'))return'knees-to-chest';
  if(has('sleeper'))return'sleeper';
  if(has('codman'))return'codman';
  if(has('nadgarstk','palców','palcow','ścięgien','chwyt','piłeczki','pronacja','neuromobilizacja'))return'wrist-stretch';
  if(has('rotacja zewnętrzna barku','rotacja wewnętrzna barku','serratus','retrakcja łopatek','wall slides','finger ladder','laską','cross-body','snow angel'))return'shoulder-er-band';
  if(has('prone y','prone t','prone w'))return'prone-y';
  if(has('szyi','czworobocznego','dźwigacza'))return'chin-tuck';
  if(has('heel slides'))return'heel-slides';
  if(has('slr','wyprostowanej nogi','quad sets','terminal knee'))return'slr';
  if(has('wstawanie z krzesła'))return'sit-to-stand';
  if(has('wałkiem','automasaż'))return'calf-roller';
  if(has('równowag','tandem','y-balance','star excursion','toe yoga','short foot','pięta-palce'))return'balance-1leg';
  if(has('knee-to-wall','alfabet kostką','zgięcie grzbietowe','unoszenie palców'))return'balance-1leg';
  if(has('odwodzenie biodra','rotacja zewnętrzna biodra'))return'clamshell';
  if(has('pelvic','oddychanie','90/90'))return'dead-bug';
  if(has('deska boczna'))return'side-plank';
  if(has('dead bug','martwy robak'))return'dead-bug';
  if(has('most biodrowy','mostek'))return'glute-bridge';
  if(has('hip thrust'))return'hip-thrust';
  if(has('face pull'))return'face-pull2';
  if(has('pullover'))return'pullover';
  if(has('landmine'))return'landmine';
  if(has('butterfly'))return'butterfly';
  if(has('crossover','rozpiętki na linkach'))return'crossover';
  if(has('rozpiętki'))return has('odwrotne')?'reverse-fly':'db-fly';
  if(has('dipy'))return'dips';
  if(has('wyciskanie francuskie'))return'french-press';
  if(has('pushdown','prostowanie ramion na wyciągu'))return'pushdown';
  if(has('kickback tricepsa','prostowanie ramion nad głową'))return'pushdown';
  if(has('koncentracyjne','spider'))return'concentration-curl';
  if(has('uginanie','odwrotne uginanie'))return eq.includes('hantle')?'biceps-db':'bb-curl';
  if(has('zginanie nadgarstków'))return'wrist-stretch';
  if(has('wzruszenia'))return'shrug-db';
  if(has('unoszenie hantli bokiem','unoszenie ramienia bokiem'))return'lateral-raise';
  if(has('unoszenie hantli przodem'))return'front-raise';
  if(has('wiosłowanie sztangi do brody'))return'lateral-raise';
  if(has('żołnierskie','arnolda','nad głowę siedząc','thruster','clean and press','snatch'))return'ohp';
  if(has('ściąganie drążka','podciąganie z asystą'))return'lat-pulldown';
  if(has('australijskie'))return'australian-row';
  if(has('podciąganie','zwis','scapular'))return'pullup';
  if(has('wiosłowanie na wyciągu'))return'seated-row';
  if(has('wiosłowanie hantlem'))return'db-row';
  if(has('wiosłowanie na maszynie','t-bar'))return'machine-row';
  if(has('wiosłowanie sztangą'))return'bb-row';
  if(has('ergometr','wiosłowanie na ergometrze'))return'seated-row';
  if(has('prostowanie tułowia','good morning'))return'back-extension';
  if(has('superman'))return'superman';
  if(has('martwy ciąg','rumuński'))return'deadlift';
  if(has('swing'))return'kb-swing';
  if(has('leg press','suwnicy ukośnej','wspięcia na palce na suwnicy'))return'leg-press';
  if(has('hack squat'))return'hack-squat';
  if(has('bułgarski'))return'bulgarian';
  if(has('prostowanie nóg'))return'leg-extension';
  if(has('zginanie nóg'))return'leg-curl-lying';
  if(has('odwodzenie nóg','przywodzenie nóg'))return'abduction-machine';
  if(has('odwodzenie nogi na wyciągu','kickback na wyciągu'))return'cable-kickback';
  if(has('wspięcia na palce'))return'calf-machine';
  if(has('wejścia na skrzynię','wejście na skrzynię','step-down'))return'step-up';
  if(has('box jump','wskoki'))return'jump-squat';
  if(has('pistol','shrimp'))return'pistol';
  if(has('nordic'))return'nordic';
  if(has('wall sit','przysiad przy ścianie'))return'wall-sit';
  if(has('kozacki','wykrok boczny'))return'cossack';
  if(has('wykrok','zakrok','curtsy'))return'lunge-db';
  if(has('przysiad'))return cat==='Siłownia'?'squat-bar':(has('wyskokiem')?'jump-squat':'squat-bar');
  if(has('goblet'))return'squat-bar';
  if(has('pompki z nogami'))return'pushup-feet-up';
  if(has('pike'))return'pike-pushup';
  if(has('stanie na rękach'))return'handstand';
  if(has('pompki o podwyższenie','pompki przy ścianie'))return'incline-pushup';
  if(has('pompki'))return'pushup';
  if(has('wyciskanie na maszynie siedząc'))return'butterfly';
  if(has('wyciskanie hantli na skosie'))return'incline-db-press';
  if(has('wyciskanie'))return'bench-press';
  if(has('deska','plank'))return'plank';
  if(has('mountain climbers'))return'mountain-climbers';
  if(has('bicycle'))return'bicycle-crunch';
  if(has('hollow','unoszenie nóg leżąc','flutter'))return'dead-bug';
  if(has('unoszenie nóg w zwisie'))return'hanging-leg-raise';
  if(has('cable crunch','spięcia brzucha'))return'cable-crunch';
  if(has('woodchopper','pallof','russian twist','rotacją tułowia'))return'cable-crunch';
  if(has('ab wheel','kółko'))return'plank';
  if(has('burpee'))return'burpee';
  if(has('bear crawl','crab walk','inchworm'))return'bear-crawl';
  if(has('farmer walk'))return'lunge-db';
  if(has('sanki','sled'))return'bear-crawl';
  if(has('battle ropes','liny'))return'kb-swing';
  if(has('air bike','rower','ski erg'))return'mountain-climbers';
  if(has('tureckie'))return'slr';
  const byPattern={push_h:'bench-press',push_v:'ohp',pull_h:'bb-row',pull_v:'pullup',squat:'squat-bar',hinge:'deadlift',lunge:'lunge-db',fly:'db-fly',lateral:'lateral-raise',shrug:'shrug-db',iso_arm:'biceps-db',iso_leg:'leg-extension',calf:'calf-machine',core:'plank',rotation:'cable-crunch',carry:'lunge-db',cardio:'burpee',mobility:'cat-cow',balance:'balance-1leg',stretch:'wrist-stretch'};
  return byPattern[ex.pattern]||'squat-bar';
}

function exerciseIllustration(ex){
  if (ex.photo && String(ex.photo).startsWith('data:image/')) return `<img src="${esc(ex.photo)}" alt="Zdjęcie: ${esc(ex.name)}" style="width:100%;height:100%;object-fit:cover">`;
  if (ex.imageUrl) return `<img src="${esc(ex.imageUrl)}" alt="Ilustracja: ${esc(ex.name)}" style="width:100%;height:100%;object-fit:cover">`;
  const art = window.MEDPRO_ART && window.MEDPRO_ART[artPoseFor(ex)];
  if (art) return `<img src="${art}" alt="Ilustracja: ${esc(ex.name)}" style="width:100%;height:100%;object-fit:contain;background:#fff">`;
  const p = POSES[ex.pattern] || POSES.mobility;
  const hip = [100, p.hipY], neck = [100 + p.lean, p.hipY - 52], head = [100 + p.lean, p.hipY - 76];
  const shL = [neck[0]-16, neck[1]+8], shR = [neck[0]+16, neck[1]+8];
  const elL = [(shL[0]+p.handL[0])/2, (shL[1]+p.handL[1])/2 + 8], elR = [(shR[0]+p.handR[0])/2, (shR[1]+p.handR[1])/2 + 8];
  const knL = [(hip[0]-12+p.footL[0])/2, (hip[1]+p.footL[1])/2], knR = [(hip[0]+12+p.footR[0])/2, (hip[1]+p.footR[1])/2];
  const eq = (ex.equipment||'').toLowerCase();
  let equip = '';
  if (eq.includes('sztanga') || eq.includes('smith')) equip = `<line x1="26" y1="${p.handL[1]}" x2="174" y2="${p.handR[1]}" stroke="#33566b" stroke-width="6" stroke-linecap="round"/><rect x="18" y="${p.handL[1]-20}" width="14" height="40" rx="5" fill="#0b7fab"/><rect x="168" y="${p.handR[1]-20}" width="14" height="40" rx="5" fill="#0b7fab"/>`;
  else if (eq.includes('hantle')) equip = `<g fill="#33566b"><rect x="${p.handL[0]-13}" y="${p.handL[1]-7}" width="26" height="14" rx="5"/><rect x="${p.handR[0]-13}" y="${p.handR[1]-7}" width="26" height="14" rx="5"/></g>`;
  else if (eq.includes('kettlebell')) equip = `<circle cx="${p.handR[0]}" cy="${p.handR[1]+16}" r="13" fill="#33566b"/><path d="M${p.handR[0]-9} ${p.handR[1]+8} a9 9 0 0 1 18 0" fill="none" stroke="#33566b" stroke-width="5"/>`;
  else if (eq.includes('wyciąg')) equip = `<line x1="178" y1="14" x2="${p.handR[0]}" y2="${p.handR[1]}" stroke="#7fb8cf" stroke-width="4"/><rect x="166" y="8" width="24" height="34" rx="5" fill="#cfeef9" stroke="#0b7fab"/>`;
  else if (eq.includes('guma')) equip = `<path d="M${p.handL[0]} ${p.handL[1]} Q100 ${Math.max(p.handL[1],p.handR[1])+34} ${p.handR[0]} ${p.handR[1]}" fill="none" stroke="#e08a00" stroke-width="6" stroke-linecap="round"/>`;
  else if (eq.includes('maszyna') || eq.includes('suwnica') || eq.includes('ergometr') || eq.includes('rower')) equip = `<rect x="158" y="52" width="30" height="128" rx="9" fill="#cfeef9" stroke="#0b7fab" stroke-width="3"/><circle cx="173" cy="82" r="11" fill="#fff" stroke="#0b7fab" stroke-width="3"/>`;
  else if (eq.includes('drążek') || eq.includes('poręcze')) equip = `<line x1="34" y1="24" x2="166" y2="24" stroke="#33566b" stroke-width="7" stroke-linecap="round"/>`;
  else if (eq.includes('piłka')) equip = `<circle cx="146" cy="158" r="27" fill="#57bfe6" opacity=".75"/>`;
  else if (eq.includes('wałek')) equip = `<rect x="52" y="172" width="96" height="17" rx="8" fill="#57bfe6"/>`;
  else if (eq.includes('mata')) equip = `<ellipse cx="100" cy="190" rx="76" ry="8" fill="#bfe9f7"/>`;
  else if (eq.includes('skrzynia') || eq.includes('stopień') || eq.includes('krzesło')) equip = `<rect x="128" y="150" width="52" height="38" rx="6" fill="#cfeef9" stroke="#0b7fab" stroke-width="3"/>`;
  else if (eq.includes('liny')) equip = `<path d="M${p.handL[0]} ${p.handL[1]} Q30 150 18 186 M${p.handR[0]} ${p.handR[1]} Q170 150 182 186" fill="none" stroke="#33566b" stroke-width="6" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 200 200" role="img" aria-label="Ilustracja ćwiczenia ${esc(ex.name)}">
    <ellipse cx="100" cy="190" rx="78" ry="7" fill="#dceef6"/>
    <path d="M${hip[0]-12} ${hip[1]} L${knL[0]} ${knL[1]} L${p.footL[0]} ${p.footL[1]}" fill="none" stroke="#1d4e68" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M${hip[0]+12} ${hip[1]} L${knR[0]} ${knR[1]} L${p.footR[0]} ${p.footR[1]}" fill="none" stroke="#276582" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="${p.footL[0]}" cy="${p.footL[1]+3}" rx="13" ry="6" fill="#12303d"/>
    <ellipse cx="${p.footR[0]}" cy="${p.footR[1]+3}" rx="13" ry="6" fill="#12303d"/>
    <path d="M${neck[0]} ${neck[1]} L${hip[0]} ${hip[1]}" stroke="#0b7fab" stroke-width="38" stroke-linecap="round"/>
    <path d="M${hip[0]-19} ${hip[1]-4} h38 l4 24 h-46 z" fill="#123f57"/>
    <path d="M${shL[0]} ${shL[1]} L${elL[0]} ${elL[1]} L${p.handL[0]} ${p.handL[1]}" fill="none" stroke="#e8b088" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M${shR[0]} ${shR[1]} L${elR[0]} ${elR[1]} L${p.handR[0]} ${p.handR[1]}" fill="none" stroke="#f2c49b" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${p.handL[0]}" cy="${p.handL[1]}" r="8" fill="#e8b088"/><circle cx="${p.handR[0]}" cy="${p.handR[1]}" r="8" fill="#f2c49b"/>
    <circle cx="${head[0]}" cy="${head[1]}" r="17" fill="#f2c49b"/>
    <path d="M${head[0]-17} ${head[1]-2} a17 17 0 0 1 34 0 l0 -5 a17 13 0 0 0 -34 0 z" fill="#5b3a29"/>
    ${equip}</svg>`;
}

/* ---------- Diagram anatomiczny przód/tył ---------- */
function bodyDiagram(side, selectedIds, interactive, sex){
  const zones = side === 'front' ? PAIN_ZONES_FRONT : PAIN_ZONES_BACK;
  const sel = new Set(selectedIds || []);
  const female = sex === 'female';
  const detail = side === 'front'
    ? (female
      ? `<circle cx="92" cy="26" r="2.4" fill="#33566b"/><circle cx="108" cy="26" r="2.4" fill="#33566b"/>
         <path d="M92 40 q8 5 16 0" fill="none" stroke="#33566b" stroke-width="2.4" stroke-linecap="round"/>
         <path d="M68 92 q14 16 30 6 q2 -2 2 -6 q0 4 2 6 q16 10 30 -6" fill="none" stroke="#7fb8cf" stroke-width="3.4"/>
         <path d="M70 100 q13 13 28 5 M130 100 q-13 13 -28 5" fill="none" stroke="#a8d4e6" stroke-width="3"/>
         <path d="M100 122 v30" stroke="#7fb8cf" stroke-width="3" stroke-linecap="round"/>
         <circle cx="100" cy="146" r="2.2" fill="#7fb8cf"/>`
      : `<circle cx="92" cy="26" r="2.4" fill="#33566b"/><circle cx="108" cy="26" r="2.4" fill="#33566b"/>
         <path d="M92 40 q8 5 16 0" fill="none" stroke="#33566b" stroke-width="2.4" stroke-linecap="round"/>
         <path d="M74 92 q13 10 26 2 q13 8 26 -2" fill="none" stroke="#7fb8cf" stroke-width="3"/>
         <path d="M100 108 v44 M84 124 h32 M85 140 h30" stroke="#7fb8cf" stroke-width="3" stroke-linecap="round"/>`)
    : `<path d="M100 58 v104" stroke="#7fb8cf" stroke-width="3.4" stroke-linecap="round"/>
       <path d="M66 82 q14 22 30 24 M134 82 q-14 22 -30 24" fill="none" stroke="#7fb8cf" stroke-width="3"/>
       <path d="M72 176 q14 12 28 2 q14 10 28 -2" fill="none" stroke="#7fb8cf" stroke-width="3"/>`;
  const dots = zones.map(([id,label,,x,y]) =>
    `<g class="zone-dot ${sel.has(id)?'selected':''}" data-zone="${id}" ${interactive?`tabindex="0" role="button" aria-label="${esc(label)}" onclick="App.toggleZone('${id}')"`:''}>
       <title>${esc(label)}</title><circle cx="${x}" cy="${y}" r="11"/></g>`).join('');
  const hairBack = female
    ? `<path d="M74 30 a26 28 0 0 1 52 0 l5 58 q-12 7 -17 -1 l-2 -30 a12 13 0 0 0 -24 0 l-2 30 q-5 8 -17 1 z" fill="#5b3a29"/>`
    : '';
  const hair = female
    ? (side === 'back'
      ? `<path d="M77 32 a23 27 0 0 1 46 0 l4 54 q-13 8 -18 -1 l-1 -22 a12 13 0 0 0 -16 0 l-1 22 q-5 9 -18 1 z" fill="#5b3a29"/>
         <path d="M88 14 q-4 34 0 66 M100 10 v74 M112 14 q4 34 0 66" fill="none" stroke="#7a5138" stroke-width="2.4" stroke-linecap="round"/>`
      : `<path d="M79 27 a21 25 0 0 1 42 0 q-10 -9 -21 -9 q-11 0 -21 9 z" fill="#5b3a29"/>`)
    : `<path d="M79 28 a21 25 0 0 1 42 0 l0 -8 a21 18 0 0 0 -42 0 z" fill="#5b3a29"/>`;
  const torso = female
    ? `<path d="M64 68 Q100 54 136 68 L124 128 Q122 148 130 162 Q100 174 70 162 Q78 148 76 128 Z" fill="#bfe0ef" stroke="#7fb8cf" stroke-width="2"/>
       <path d="M70 160 Q100 174 130 160 L142 200 Q100 214 58 200 Z" fill="#8fcbe4"/>`
    : `<path d="M54 64 Q100 50 146 64 L136 112 Q130 140 128 158 Q100 170 72 158 Q70 140 64 112 Z" fill="#bfe0ef" stroke="#7fb8cf" stroke-width="2"/>
       <path d="M72 156 Q100 170 128 156 L126 196 Q100 206 74 196 Z" fill="#8fcbe4"/>`;
  const armW = female ? 21 : 25;
  const legW = female ? 28 : 31;
  return `<svg viewBox="0 0 200 410" role="img" aria-label="Diagram anatomiczny – ${side==='front'?'przód':'tył'}${female?' (kobieta)':' (mężczyzna)'}">
    ${hairBack}
    <ellipse cx="100" cy="30" rx="21" ry="26" fill="#f2c49b"/>
    ${hair}
    <rect x="90" y="50" width="20" height="18" rx="7" fill="#e8b088"/>
    <path d="M${female?64:56} 72 L38 196" stroke="#e8b088" stroke-width="${armW}" stroke-linecap="round"/>
    <path d="M${female?136:144} 72 L162 196" stroke="#f2c49b" stroke-width="${armW}" stroke-linecap="round"/>
    <ellipse cx="35" cy="220" rx="11" ry="17" fill="#e8b088"/><ellipse cx="165" cy="220" rx="11" ry="17" fill="#f2c49b"/>
    ${torso}
    <path d="M82 194 L85 356" stroke="#e8b088" stroke-width="${legW}" stroke-linecap="round"/>
    <path d="M118 194 L115 356" stroke="#f2c49b" stroke-width="${legW}" stroke-linecap="round"/>
    <ellipse cx="84" cy="380" rx="15" ry="9" fill="#e8b088"/><ellipse cx="116" cy="380" rx="15" ry="9" fill="#f2c49b"/>
    ${detail}${dots}</svg>`;
}
function zoneChips(side, selectedIds){
  const zones = side === 'front' ? PAIN_ZONES_FRONT : PAIN_ZONES_BACK;
  const sel = new Set(selectedIds || []);
  const groups = {};
  zones.forEach((z) => { (groups[z[2]] = groups[z[2]] || []).push(z); });
  return Object.entries(groups).map(([g, zs]) =>
    `<h3>${esc(g)} (${side==='front'?'przód':'tył'})</h3><div class="chips">${zs.map(([id,label]) =>
      `<button type="button" class="chip ${sel.has(id)?'selected':''}" data-chip="${id}" onclick="App.toggleZone('${id}')">${esc(label)}</button>`).join('')}</div>`).join('');
}

/* ---------- Render główny ---------- */
function render(){
  document.querySelectorAll('.nav-btn').forEach((b) => {
    const v = b.dataset.nav;
    const active = route.view === v || (v === 'clients' && route.view === 'client') || (v === 'more' && route.view === 'tests');
    b.classList.toggle('active', active);
  });
  const gear=document.getElementById('settingsBtn');
  if(gear) gear.classList.toggle('active', route.view==='more'||route.view==='tests');
  const app = document.getElementById('app');
  if (route.view === 'dashboard') app.innerHTML = viewDashboard();
  else if (route.view === 'clients') app.innerHTML = viewClients();
  else if (route.view === 'client') app.innerHTML = viewClient();
  else if (route.view === 'plans') app.innerHTML = viewPlans();
  else if (route.view === 'trainings') app.innerHTML = viewTrainings();
  else if (route.view === 'exercises') app.innerHTML = viewExercises();
  else if (route.view === 'tests') app.innerHTML = viewTestsGlobal();
  else app.innerHTML = viewMore();
  if(typeof renderLiveBar==='function') renderLiveBar();
}
function weekRange(offsetWeeks=0){
  const d = new Date(); const day = (d.getDay()+6)%7;
  const mon = new Date(d); mon.setDate(d.getDate()-day+offsetWeeks*7); mon.setHours(0,0,0,0);
  const sun = new Date(mon); sun.setDate(mon.getDate()+6);
  return [mon.toISOString().slice(0,10), sun.toISOString().slice(0,10)];
}
function emptyState(icon,title,text,btnHtml=''){
  return `<div class="empty"><div class="empty-ico" aria-hidden="true">${icon}</div>
  <div class="empty-title">${title}</div><p>${text}</p>${btnHtml?`<div class="actions" style="justify-content:center">${btnHtml}</div>`:''}</div>`;
}

/* ---------- Sekcje zwijane/rozwijane (chevron) ---------- */
const COLLAPSED_KEY='medpro2_collapsed_v1';
let collapsedState=(()=>{ try{ const v=JSON.parse(localStorage.getItem(COLLAPSED_KEY)||'{}');
  return (v&&typeof v==='object'&&!Array.isArray(v))?v:{}; }catch(e){ return {}; } })();
function sectionOpen(id, defaultOpen){
  return Object.prototype.hasOwnProperty.call(collapsedState,id) ? !!collapsedState[id] : !!defaultOpen;
}
function slugId(v){
  return String(v||'').toLowerCase()
    .replace(/ą/g,'a').replace(/ć/g,'c').replace(/ę/g,'e').replace(/ł/g,'l').replace(/ń/g,'n')
    .replace(/ó/g,'o').replace(/ś/g,'s').replace(/ź/g,'z').replace(/ż/g,'z')
    .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'sekcja';
}
/* titleHtml/bodyHtml to gotowy HTML (wywołujący esc()-uje dane).
   opts: {cls, level:2|3, empty, forceOpen, small}
   empty=true: pusty stan zawsze widoczny, bez chevrona. */
function plainSection(id, titleHtml, bodyHtml, defaultOpen, opts){
  opts=opts||{};
  const level=opts.level===3?3:2;
  const cls=opts.cls?(' '+opts.cls):'';
  return `<section class="collapse${cls}"><h${level} class="sec collapse-static">${titleHtml}</h${level}>${bodyHtml}</section>`;
}
function collapsible(id, titleHtml, bodyHtml, defaultOpen, opts){
  opts=opts||{};
  const level=opts.level===3?3:2;
  const cls=opts.cls?(' '+opts.cls):'';
  if(opts.empty){
    return `<section class="collapse${cls}"><h${level} class="sec collapse-static">${titleHtml}</h${level}>${bodyHtml}</section>`;
  }
  const open=opts.forceOpen?true:sectionOpen(id,defaultOpen);
  const bodyId='collapse-'+slugId(id);
  return `<section class="collapse${cls}${open?'':' is-closed'}" data-collapsible="${esc(id)}">
    <h${level} class="sec collapse-head-wrap"><button type="button" class="collapse-head" aria-expanded="${open}" aria-controls="${bodyId}" onclick="App.toggleSection('${esc(id)}')">
      <span class="collapse-title">${titleHtml}</span>
      <span class="collapse-chevron" aria-hidden="true">▾</span>
    </button></h${level}>
    <div class="collapse-body" id="${bodyId}"${open?'':' hidden'}>${bodyHtml}</div>
  </section>`;
}
function toggleSection(id){
  const sec=document.querySelector(`[data-collapsible="${CSS.escape(id)}"]`);
  if(!sec) return;
  const open=sec.classList.contains('is-closed');
  sec.classList.toggle('is-closed',!open);
  const btn=sec.querySelector('.collapse-head');
  const body=sec.querySelector('.collapse-body');
  if(btn) btn.setAttribute('aria-expanded',String(open));
  if(body) body.hidden=!open;
  collapsedState[id]=open;
  try{ localStorage.setItem(COLLAPSED_KEY,JSON.stringify(collapsedState)); }catch(e){}
}

/* ---------- Ekran powitalny (pierwsze uruchomienie) ---------- */
const WELCOME_KEY='medpro2_welcomed_v1';
const WELCOME_STEPS=[
  {icon:'👥',title:'Podopieczni',text:'Profile osób, z którymi pracujesz: pomiary obwodów i masy, diagram bólu, testy funkcjonalne, notatki i raporty PDF z postępami.'},
  {icon:'🏋️',title:'Treningi',text:'Składaj szablony treningów z biblioteki ćwiczeń, przypisuj je podopiecznym na konkretną datę i prowadź trening na żywo z odhaczaniem serii i timerem przerwy.'},
  {icon:'📚',title:'Ćwiczenia',text:'Biblioteka siłowni, masy ciała i kinezyterapii z grafikami, techniką, prewencją urazów i typowymi błędami. Możesz dodawać własne wersje ćwiczeń.'},
  {icon:'🔒',title:'Dane bezpieczne',text:'Aplikacja działa offline, a dane podopiecznych zapisują się na urządzeniu i synchronizują wyłącznie w formie zaszyfrowanej. Backup ustawisz w ustawieniach (zębatka ⚙ u góry ekranu).'}
];
let welcomeStep=0;
function showWelcome(step=0){
  welcomeStep=Math.max(0,Math.min(step,WELCOME_STEPS.length-1));
  const st=WELCOME_STEPS[welcomeStep], last=welcomeStep===WELCOME_STEPS.length-1;
  let root=document.getElementById('welcomeRoot');
  if(!root){ root=document.createElement('div'); root.id='welcomeRoot'; document.body.appendChild(root); }
  root.innerHTML=`<div class="welcome-back"><div class="welcome" role="dialog" aria-modal="true" aria-label="Wprowadzenie do MedPro2.0">
    <div class="welcome-brand"><img src="icon.svg" alt="" width="54" height="54"><div><b>MedPro2.0</b><span>Twój gabinet trenera medycznego</span></div></div>
    <div class="welcome-ico" aria-hidden="true">${st.icon}</div>
    <h2>${st.title}</h2><p>${st.text}</p>
    <div class="welcome-dots" aria-hidden="true">${WELCOME_STEPS.map((_,i)=>`<i class="${i===welcomeStep?'on':''}"></i>`).join('')}</div>
    <div class="welcome-actions">
      ${welcomeStep>0?`<button class="btn secondary" onclick="App.showWelcome(${welcomeStep-1})">Wstecz</button>`:''}
      <button class="btn" onclick="${last?'App.finishWelcome()':`App.showWelcome(${welcomeStep+1})`}">${last?'Zaczynamy':'Dalej'}</button>
    </div>
    ${last?'':'<button class="btn ghost welcome-skip" onclick="App.finishWelcome()">Pomiń wprowadzenie</button>'}
  </div></div>`;
}
function finishWelcome(){
  try{ localStorage.setItem(WELCOME_KEY,'1'); }catch(e){}
  const root=document.getElementById('welcomeRoot'); if(root) root.remove();
}
function maybeShowWelcome(){
  let seen=false; try{ seen=!!localStorage.getItem(WELCOME_KEY); }catch(e){}
  if(!seen) showWelcome(0);
}

function viewDashboard(){
  const [wStart,wEnd] = weekRange();
  const weekSessions = db.sessions.filter((s)=>s.date>=wStart && s.date<=wEnd);
  const activity = [
    ...db.measurements.map((m)=>({date:m.date,text:`Pomiar: ${clientById(m.clientId)?.name||''} – ${fmt(m.weight)} kg`})),
    ...db.sessions.map((s)=>({date:s.date,text:`Trening ${s.status==='done'?'wykonany':'zaplanowany'}: ${clientById(s.clientId)?.name||''} – ${s.name||''}`})),
    ...db.painEntries.map((p)=>({date:p.date,text:`Ból VAS ${fmt(p.vas,0)}/10 (${(p.zones||[]).map(zoneLabel).join(', ')||'bez strefy'}): ${clientById(p.clientId)?.name||''}`})),
    ...db.testEntries.map((t)=>({date:t.date,text:`Test: ${clientById(t.clientId)?.name||''} – ${TESTS.find((x)=>x.id===t.testId)?.name||''}`}))
  ].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,8);
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour<5?'Dobry wieczór':hour<12?'Dzień dobry':hour<18?'Cześć':'Dobry wieczór';
  const dateLabel = now.toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'long'});
  const todaySessions = db.sessions.filter((x)=>x.date===today());
  const todayDone = todaySessions.filter((x)=>x.status==='done').length;
  const heroSub = todaySessions.length
    ? `Dziś: ${todaySessions.length} ${todaySessions.length===1?'trening':'treningi'} · wykonane ${todayDone}/${todaySessions.length}`
    : `Brak treningów na dziś · w tym tygodniu ${weekSessions.filter((x)=>x.status==='done').length}/${weekSessions.length} wykonanych`;
  return `
  <section class="hero">
    <svg class="hero-pulse" viewBox="0 0 320 90" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,58 70,58 92,58 108,26 126,74 140,44 152,58 320,58"/></svg>
    <div class="hero-date">${dateLabel}</div>
    <h1>${greeting}, ${esc(prefs.trainerName||'Rafał')}</h1>
    <p class="hero-sub">${heroSub}</p>
    <div class="actions"><button class="btn hero-btn-main launch-hero-btn" onclick="App.openLaunch()">▶ Uruchom trening</button></div>
    </section>
  <div class="grid2">
    <div class="stat"><div class="num">${db.clients.length}</div><div class="lbl">Podopieczni</div></div>
    <div class="stat"><div class="num">${weekSessions.length}</div><div class="lbl">Treningi w tym tygodniu (${weekSessions.filter((s)=>s.status==='done').length} wykonanych)</div></div>
  </div>
  ${db.clients.length===0?`<div class="card" style="margin-top:14px"><div class="title">Zacznij od pierwszego podopiecznego</div>
    <p class="muted">Albo wczytaj dane przykładowe, żeby od razu zobaczyć wykresy, diagram bólu i raport PDF.</p>
    <div class="actions"><button class="btn" onclick="App.clientForm()">Dodaj podopiecznego</button>
    <button class="btn secondary" onclick="App.loadSample()">Wczytaj dane przykładowe</button></div></div>`:''}
  ${remindersHtml()}
  ${todaySessions.length?plainSection('dash-today',`Treningi na dziś (${todaySessions.length})`,
    `<div class="list">${todaySessions.map((x)=>sessionCard(x,true,'today')).join('')}</div>`,true):''}
  ${plainSection('dash-clients',`Podopieczni – szybki dostęp (${db.clients.length})`,
    `<div class="list">${db.clients.slice(0,5).map(clientRow).join('') || emptyState('👥','Brak podopiecznych','Dodaj pierwszą osobę, aby prowadzić jej pomiary, treningi i raporty.','<button class="btn" onclick="App.clientForm()">+ Dodaj podopiecznego</button>')}</div>`,
    true,{empty:!db.clients.length})}
  ${plainSection('dash-activity',`Ostatnia aktywność (${activity.length})`,
    `<div class="card">${activity.length?activity.map((a)=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--line)"><span>${esc(a.text)}</span><span class="muted small">${fmtDate(a.date)}</span></div>`).join(''):'<span class="muted">Brak aktywności.</span>'}</div>`,
    false,{empty:!activity.length})}`;
}
function clientRow(c){
  const ms = clientMeasurements(c.id); const last = ms[ms.length-1];
  const ss = clientSessions(c.id).filter((s)=>s.status==='done');
  return `<button class="row-item" onclick="App.go('client','${c.id}','pomiary')">
    <span class="avatar">${esc(initials(c.name))}</span>
    <span class="grow"><span class="title">${esc(c.name)}</span><br>
    <span class="muted small">${esc(c.goal||'Bez określonego celu')}${last?` • ${fmt(last.weight)} kg (${fmtDate(last.date)})`:''} • treningów: ${ss.length}</span></span>
    <span aria-hidden="true">›</span></button>`;
}
function viewClients(){
  return `<h1 class="page">Podopieczni</h1><p class="sub">Profile, pomiary obwodów i masy, treningi, testy, ból i raporty PDF.</p>
  <div class="actions"><button class="btn" onclick="App.clientForm()">+ Dodaj podopiecznego</button></div>
  <label for="clientSearch">Szukaj podopiecznego</label>
  <input id="clientSearch" type="search" placeholder="Imię i nazwisko…" value="${esc(ui.clientQ)}" oninput="App.clientSearch(this.value)">
  <div class="list" id="clientList" style="margin-top:14px">${clientListHtml()}</div>`;
}
function clientListHtml(){
  const q = ui.clientQ.toLowerCase();
  const list = db.clients.filter((c)=>c.name.toLowerCase().includes(q));
  if(list.length) return list.map(clientRow).join('');
  return ui.clientQ
    ? emptyState('🔍','Nie znaleziono podopiecznych','Sprawdź pisownię albo wyczyść wyszukiwanie.')
    : emptyState('👥','Brak podopiecznych','Dodaj pierwszą osobę, aby prowadzić jej pomiary, treningi i raporty.','<button class="btn" onclick="App.clientForm()">+ Dodaj podopiecznego</button>');
}
function clientAge(c){
  const y = Number(c && c.birthYear);
  if (!y || y < 1920 || y > new Date().getFullYear()) return null;
  return new Date().getFullYear() - y;
}
function clientForm(id){
  const c = id ? clientById(id) : {name:'',sex:'',birthYear:'',goal:'',phone:'',notes:'',medical:'',packageSize:'',packageEnd:''};
  openModal(`<h2>${id?'Edytuj podopiecznego':'Nowy podopieczny'}</h2>
  <form onsubmit="return App.saveClient(event,'${id||''}')">
    <label>Imię i nazwisko *<input name="name" required value="${esc(c.name)}" autocomplete="name"></label>
    <label>Rok urodzenia (wiek policzy się sam)<input name="birthYear" type="number" min="1920" max="2100" step="1" value="${c.birthYear??''}" placeholder="np. 1990"></label>
    <label>Płeć<select name="sex">
      <option value="" ${!c.sex?'selected':''}>— wybierz —</option>
      <option value="female" ${c.sex==='female'?'selected':''}>Kobieta</option>
      <option value="male" ${c.sex==='male'?'selected':''}>Mężczyzna</option>
    </select></label>
    <label>Cel współpracy<input name="goal" value="${esc(c.goal)}" placeholder="np. redukcja masy, powrót po urazie kolana"></label>
    <label>Telefon (opcjonalnie)<input name="phone" type="tel" value="${esc(c.phone)}"></label>
    <label>Przeciwwskazania / uwagi medyczne<textarea name="medical" placeholder="Urazy, choroby, leki, zalecenia lekarza…">${esc(c.medical)}</textarea></label>
    <label>Uwagi własne<textarea name="notes">${esc(c.notes)}</textarea></label>
    <div class="form-grid">
      <label>Pakiet treningów (liczba, opcjonalnie)<input name="packageSize" type="number" min="0" step="1" value="${c.packageSize??''}" placeholder="np. 12"></label>
      <label>Data końca pakietu (opcjonalnie)<input name="packageEnd" type="date" value="${esc(c.packageEnd||'')}"></label>
    </div>
    <div class="actions"><button class="btn" type="submit">Zapisz</button>
    ${id?`<button class="btn danger" type="button" onclick="App.deleteClient('${id}')">Usuń podopiecznego</button>`:''}</div>
  </form>`);
}
function saveClient(ev,id){
  ev.preventDefault(); const f = new FormData(ev.target);
  const data = {name:f.get('name').trim(),sex:f.get('sex')||'',birthYear:num(f.get('birthYear')),goal:f.get('goal').trim(),phone:f.get('phone').trim(),medical:f.get('medical').trim(),notes:f.get('notes').trim(),packageSize:num(f.get('packageSize')),packageEnd:f.get('packageEnd')||''};
  if (id) Object.assign(clientById(id), data);
  else { const c = {id:uid(),createdAt:today(),reportNotes:'',...data}; db.clients.push(c); route.clientId = c.id; route.view='client'; route.tab='pomiary'; }
  saveDb(); closeModal(); render(); toast('Zapisano podopiecznego'); return false;
}
function deleteClient(id){
  const c = clientById(id);
  if (!confirm(`Usunąć podopiecznego ${c.name} wraz z pomiarami, treningami, testami i wpisami bólu?`)) return;
  db.clients = db.clients.filter((x)=>x.id!==id);
  db.measurements = db.measurements.filter((x)=>x.clientId!==id);
  db.sessions = db.sessions.filter((x)=>x.clientId!==id);
  db.painEntries = db.painEntries.filter((x)=>x.clientId!==id);
  db.testEntries = db.testEntries.filter((x)=>x.clientId!==id);
  db.notes = (db.notes||[]).filter((x)=>x.clientId!==id);
  saveDb(); closeModal(); go('clients'); toast('Usunięto podopiecznego');
}
function viewClient(){
  const c = clientById(route.clientId);
  if (!c) return '<div class="empty">Nie znaleziono podopiecznego.</div>';
  const tabs = [['pomiary','Pomiary'],['treningi','Treningi'],['testy','Testy'],['bol','Ból'],['notatki','Notatki'],['raport','Raport']];
  let body = '';
  if (route.tab==='pomiary') body = tabMeasurements(c);
  else if (route.tab==='treningi') body = tabClientTrainings(c);
  else if (route.tab==='testy') body = tabTests(c);
  else if (route.tab==='bol') body = tabPain(c);
  else if (route.tab==='notatki') body = tabNotes(c);
  else body = tabReport(c);
  return `<button class="btn ghost" onclick="App.go('clients')">‹ Podopieczni</button>
  <div class="card"><div style="display:flex;gap:13px;align-items:center">
    <span class="avatar" style="width:58px;height:58px;font-size:1.2rem">${esc(initials(c.name))}</span>
    <div class="grow" style="flex:1"><div class="title" style="font-size:1.25rem">${esc(c.name)}</div>
    <div class="muted small">${esc(c.goal||'Bez określonego celu')}${c.sex?` • ${c.sex==='female'?'Kobieta':'Mężczyzna'}`:''}${clientAge(c)!==null?` • ${clientAge(c)} lat`:''}${c.phone?' • '+esc(c.phone):''}</div></div></div>
    ${c.medical?`<p><span class="badge warn">Uwagi medyczne</span><br>${esc(c.medical)}</p>`:''}
    ${c.notes?`<p class="muted">${esc(c.notes)}</p>`:''}
    <div class="actions"><button class="btn secondary small" onclick="App.clientForm('${c.id}')">Edytuj profil</button></div></div>
  <div class="tabs" role="tablist">${tabs.map(([id,label])=>`<button class="tab ${route.tab===id?'active':''}" onclick="App.go('client','${c.id}','${id}')">${label}</button>`).join('')}</div>
  ${body}`;
}

/* ---------- Pomiary (bez ROM) ---------- */
function tabMeasurements(c){
  const ms = clientMeasurements(c.id);
  const last = ms[ms.length-1], prev = ms[ms.length-2];
  const chartField = MEAS_FIELDS.find(([k])=>k===ui.measChart) || MEAS_FIELDS[0];
  const compare = last ? `<div class="card"><div class="title">Ostatni pomiar vs poprzedni</div>
    <p class="muted small">${fmtDate(last.date)}${prev?' vs '+fmtDate(prev.date):' – brak poprzedniego pomiaru do porównania'}</p>
    <div class="table-wrap"><table><tr><th>Parametr</th><th>Wartość</th><th>Zmiana</th></tr>
    ${MEAS_FIELDS.map(([k,label,unit])=>`<tr><td>${label}</td><td><b>${fmt(last[k])} ${unit}</b></td><td>${prev?diffHtml(last[k],prev[k],unit,k!=='chest'&&k!=='shoulders'&&!k.startsWith('arm')&&!k.startsWith('thigh')):'—'}</td></tr>`).join('')}
    </table></div></div>` : '';
  return `<div class="actions">
      <button class="btn" onclick="App.measurementForm('${c.id}')">+ Nowy pomiar</button></div>
    ${compare}
    <div class="chart"><label for="measChartSel">Wykres parametru w czasie</label>
      <select id="measChartSel" onchange="App.setMeasChart(this.value)">
      ${MEAS_FIELDS.map(([k,label,unit])=>`<option value="${k}" ${ui.measChart===k?'selected':''}>${label} (${unit})</option>`).join('')}</select>
      ${lineChart(ms.map((m)=>({x:fmtDate(m.date).slice(0,5),y:m[chartField[0]]})), chartField[2])}</div>
    ${periodSummaryHtml(c)}
    ${collapsible('client-meas-'+c.id,`Historia pomiarów (${ms.length})`,
      `<div class="list">${[...ms].reverse().map((m,i,arr)=>{
      const p = ms[ms.indexOf(m)-1];
      return `<div class="card"><div style="display:flex;justify-content:space-between;gap:10px">
        <b>${fmtDate(m.date)}</b><span>${fmt(m.weight)} kg ${p?diffHtml(m.weight,p.weight,'kg',true):''}</span></div>
        <div style="margin-top:7px">${MEAS_FIELDS.slice(1).filter(([k])=>m[k]!==null&&m[k]!==undefined).map(([k,label,unit])=>`<span class="badge">${label}: ${fmt(m[k])} ${unit}</span>`).join('')}
</div>
        ${m.notes?`<p class="muted small">${esc(m.notes)}</p>`:''}
        <div class="actions"><button class="btn secondary small" onclick="App.measurementForm('${c.id}','${m.id}')">Edytuj</button>
        <button class="btn danger small" onclick="App.deleteMeasurement('${m.id}')">Usuń</button></div></div>`;
    }).join('') || emptyState('📏','Brak pomiarów','Dodaj pierwszy pomiar obwodów i masy – kolejne pokażą postęp na wykresie i w raporcie.',`<button class="btn" onclick="App.measurementForm('${c.id}')">+ Dodaj pomiar</button>`)}</div>`,
      false,{empty:!ms.length})}`;
}
function periodKey(date, period){
  if (period==='year') return date.slice(0,4);
  if (period==='month') return date.slice(0,7);
  const d = new Date(date+'T12:00:00'); const day=(d.getDay()+6)%7; d.setDate(d.getDate()-day);
  return d.toISOString().slice(0,10);
}
function periodLabel(key, period){
  if (period==='year') return key;
  if (period==='month'){ const [y,m]=key.split('-'); return `${m}.${y}`; }
  return 'tydz. od '+fmtDate(key);
}
function periodSummaryHtml(c){
  const period = ui.period;
  const buckets = {};
  const ensure = (k)=>buckets[k]=buckets[k]||{weights:[],meas:0,sessions:0,volume:0};
  clientMeasurements(c.id).forEach((m)=>{ const b=ensure(periodKey(m.date,period)); b.meas++; if(m.weight!==null)b.weights.push(m.weight); });
  clientSessions(c.id).filter((s)=>s.status==='done').forEach((s)=>{ const b=ensure(periodKey(s.date,period)); b.sessions++; b.volume+=sessionVolume(s); });
  const keys = Object.keys(buckets).sort();
  const avg = (a)=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
  const rows = keys.map((k,i)=>{
    const b=buckets[k], pb=i>0?buckets[keys[i-1]]:null;
    const w=avg(b.weights), pw=pb?avg(pb.weights):null;
    return `<tr><td><b>${periodLabel(k,period)}</b></td><td>${w===null?'—':fmt(w)+' kg'} ${pw!==null&&w!==null?diffHtml(w,pw,'kg',true):''}</td>
      <td>${b.sessions}</td><td>${fmt(b.volume,0)} kg</td><td>${b.meas}</td></tr>`;
  }).join('');
  return `<div class="card"><div class="title">Podsumowania i porównanie okresów</div>
    <div class="tabs">${[['week','Tygodniowe'],['month','Miesięczne'],['year','Roczne']].map(([k,l])=>`<button class="tab ${period===k?'active':''}" onclick="App.setPeriod('${k}')">${l}</button>`).join('')}</div>
    ${keys.length?`<div class="table-wrap"><table><tr><th>Okres</th><th>Śr. masa</th><th>Treningi</th><th>Objętość</th><th>Pomiary</th></tr>${rows}</table></div>`
      :'<p class="muted small">Brak danych do podsumowania.</p>'}
    <p class="hint">Zmiana liczona względem poprzedniego okresu z danymi.</p></div>`;
}
function measurementForm(cid, id){
  const m = id ? db.measurements.find((x)=>x.id===id) : {date:today(),vas:null,notes:''};
  openModal(`<h2>${id?'Edytuj pomiar':'Nowy pomiar'}</h2><p class="muted small">Obwody w cm, masa w kg. ROM zapisuj w zakładce Testy.</p>
  <form onsubmit="return App.saveMeasurement(event,'${cid}','${id||''}')">
    <label>Data<input type="date" name="date" required value="${m.date||today()}"></label>
    <div class="form-grid">${MEAS_FIELDS.map(([k,label,unit])=>`<label>${label} (${unit})<input name="${k}" type="number" step="0.1" min="0" inputmode="decimal" value="${m[k]??''}"></label>`).join('')}</div>
    <p class="hint">Ból (VAS) zapisuj w zakładce Ból — przy konkretnych strefach, bo miejscowo może być różny.</p>
    <label>Uwagi własne<textarea name="notes" placeholder="Samopoczucie, sen, dieta, okoliczności pomiaru…">${esc(m.notes||'')}</textarea></label>
    <div class="actions"><button class="btn" type="submit">Zapisz pomiar</button></div></form>`);
}
function saveMeasurement(ev,cid,id){
  ev.preventDefault(); const f=new FormData(ev.target);
  const data={clientId:cid,date:f.get('date'),notes:f.get('notes').trim()};
  MEAS_FIELDS.forEach(([k])=>data[k]=num(f.get(k)));
  if (id) Object.assign(db.measurements.find((x)=>x.id===id), data);
  else db.measurements.push({id:uid(),...data});
  saveDb(); closeModal(); render(); toast('Zapisano pomiar'); return false;
}
function deleteMeasurement(id){
  if(!confirm('Usunąć ten pomiar?')) return;
  db.measurements=db.measurements.filter((x)=>x.id!==id); saveDb(); render(); toast('Usunięto pomiar');
}

/* ---------- Ból: diagram + VAS ---------- */
let painFormZones = new Set();
function tabPain(c){
  const entries = clientPain(c.id);
  const last = entries[entries.length-1];
  return `<div class="actions"><button class="btn" onclick="App.painForm('${c.id}')">+ Nowy wpis bólowy</button></div>
  <div class="card"><div class="title">Diagram anatomiczny – ostatnio zaznaczone strefy</div>
    <div class="body-diagram">
      <div class="body-box"><b>Przód</b>${bodyDiagram('front', last?last.zones:[], false, c.sex)}</div>
      <div class="body-box"><b>Tył</b>${bodyDiagram('back', last?last.zones:[], false, c.sex)}</div>
    </div>
    ${last?`<p class="small">${fmtDate(last.date)} • VAS <b>${fmt(last.vas,0)}/10</b> • ${last.zones.map(zoneLabel).map(esc).join(', ')||'bez stref'}</p>`:'<p class="muted small">Brak wpisów bólowych.</p>'}
  </div>
  <div class="chart"><div class="title">VAS w czasie</div>
    ${lineChart(entries.map((p)=>({x:fmtDate(p.date).slice(0,5),y:p.vas})),'/10','#c0392b')}</div>
  ${collapsible('client-pain-'+c.id,`Historia bólu (${entries.length})`,
    `<div class="list">${[...entries].reverse().map((p,i)=>{
    const prev = entries[entries.indexOf(p)-1];
    return `<div class="card"><div style="display:flex;justify-content:space-between;gap:10px">
      <b>${fmtDate(p.date)}</b><span>VAS <b>${fmt(p.vas,0)}/10</b> ${prev?diffHtml(p.vas,prev.vas,'',true):''}</span></div>
      <div style="margin:7px 0">${p.zones.map((z)=>`<span class="badge bad">${esc(zoneLabel(z))}</span>`).join('')||'<span class="muted small">Bez zaznaczonych stref</span>'}</div>
      ${p.character?`<p class="small"><b>Charakter:</b> ${esc(p.character)}</p>`:''}
      ${p.notes?`<p class="muted small">${esc(p.notes)}</p>`:''}
      <div class="actions"><button class="btn secondary small" onclick="App.painForm('${c.id}','${p.id}')">Edytuj</button>
      <button class="btn danger small" onclick="App.deletePain('${p.id}')">Usuń</button></div></div>`;
  }).join('') || '<div class="empty">Brak wpisów. Dodaj wpis, zaznaczając strefy na diagramie lub liście.</div>'}</div>`,
    false,{empty:!entries.length})}`;
}
function painForm(cid,id){
  const c = clientById(cid);
  const p = id ? db.painEntries.find((x)=>x.id===id) : {date:today(),zones:[],vas:0,character:'',notes:''};
  painFormZones = new Set(p.zones||[]);
  openModal(`<h2>${id?'Edytuj wpis bólowy':'Nowy wpis bólowy'}</h2>
  <p class="muted small">Zaznacz strefy klikając diagram przód/tył albo czytelne przyciski poniżej.</p>
  <form onsubmit="return App.savePain(event,'${cid}','${id||''}')">
    <label>Data<input type="date" name="date" required value="${p.date||today()}"></label>
    <div class="body-diagram">
      <div class="body-box"><b>Przód</b><div id="painFront">${bodyDiagram('front',[...painFormZones],true,c?c.sex:'')}</div></div>
      <div class="body-box"><b>Tył</b><div id="painBack">${bodyDiagram('back',[...painFormZones],true,c?c.sex:'')}</div></div>
    </div>
    <div id="painChips">${zoneChips('front',[...painFormZones])}${zoneChips('back',[...painFormZones])}</div>
    <label>VAS – natężenie bólu (0–10)</label>
    <input type="hidden" name="vas" id="painVas" value="${p.vas??0}">
    <div class="vas-scale" role="group" aria-label="Skala VAS">${Array.from({length:11},(_,i)=>`<button type="button" data-vas="${i}" class="${Number(p.vas)===i?'selected':''}" onclick="App.setVas(${i})">${i}</button>`).join('')}</div>
    <label>Charakter bólu
      <select name="character">
        ${['','Ostry','Tępy','Kłujący','Palący','Promieniujący','Sztywność','Drętwienie / mrowienie','Ból przy ruchu','Ból spoczynkowy'].map((o)=>`<option ${p.character===o?'selected':''} value="${o}">${o||'— wybierz —'}</option>`).join('')}
      </select></label>
    <label>Uwagi<textarea name="notes" placeholder="Co nasila / łagodzi, okoliczności, leki…">${esc(p.notes||'')}</textarea></label>
    <div class="actions"><button class="btn" type="submit">Zapisz wpis bólowy</button></div></form>`);
}
function toggleZone(id){
  if (painFormZones.has(id)) painFormZones.delete(id); else painFormZones.add(id);
  document.querySelectorAll(`[data-zone="${id}"]`).forEach((el)=>el.classList.toggle('selected',painFormZones.has(id)));
  document.querySelectorAll(`[data-chip="${id}"]`).forEach((el)=>el.classList.toggle('selected',painFormZones.has(id)));
}
function setVas(v){
  document.getElementById('painVas').value=v;
  document.querySelectorAll('[data-vas]').forEach((b)=>b.classList.toggle('selected',Number(b.dataset.vas)===v));
}
function savePain(ev,cid,id){
  ev.preventDefault(); const f=new FormData(ev.target);
  const data={clientId:cid,date:f.get('date'),zones:[...painFormZones],vas:num(f.get('vas'))??0,character:f.get('character'),notes:f.get('notes').trim()};
  if (id) Object.assign(db.painEntries.find((x)=>x.id===id),data);
  else db.painEntries.push({id:uid(),...data});
  saveDb(); closeModal(); render(); toast('Zapisano wpis bólowy'); return false;
}
function deletePain(id){
  if(!confirm('Usunąć wpis bólowy?')) return;
  db.painEntries=db.painEntries.filter((x)=>x.id!==id); saveDb(); render(); toast('Usunięto wpis');
}

/* ---------- Testy funkcjonalne i ROM ---------- */
function testValueLabel(t, entry){
  const def = TESTS.find((x)=>x.id===t);
  if (!def) return '—';
  if (def.sides) return `L: ${fmt(entry.left)} / P: ${fmt(entry.right)} ${def.unit}`;
  return `${fmt(entry.left)} ${def.unit}`;
}
function tabTests(c){
  const entries = clientTests(c.id);
  const usedIds = [...new Set(entries.map((e)=>e.testId))];
  if (!ui.testChart || !usedIds.includes(ui.testChart)) ui.testChart = usedIds[0]||'';
  const chartEntries = entries.filter((e)=>e.testId===ui.testChart);
  const chartDef = TESTS.find((t)=>t.id===ui.testChart);
  return `<div class="actions"><button class="btn" onclick="App.testForm('${c.id}')">+ Nowy wynik testu</button></div>
  <p class="sub">Testy funkcjonalne i zakresy ruchu (ROM) – osobno od pomiarów obwodów.</p>
  ${chartDef?`<div class="chart"><label for="testChartSel">Porównanie wyników w czasie – test</label>
    <select id="testChartSel" onchange="App.setTestChart(this.value)">
    ${usedIds.map((id)=>{const d=TESTS.find((t)=>t.id===id);return `<option value="${id}" ${ui.testChart===id?'selected':''}>${esc(d.name)} (${esc(d.unit)})</option>`;}).join('')}</select>
    ${lineChart(chartEntries.map((e)=>({x:fmtDate(e.date).slice(0,5),y:chartDef.sides&&e.left!==null&&e.right!==null?(e.left+e.right)/2:e.left})),chartDef.unit)}
    ${chartDef.sides?'<p class="hint">Wykres pokazuje średnią L/P; dokładne wartości w tabeli historii.</p>':''}</div>`:''}
  ${collapsible('client-tests-'+c.id,`Historia testów (${entries.length})`,
    `<div class="list">${[...entries].reverse().map((e)=>{
    const def=TESTS.find((t)=>t.id===e.testId);
    const same=entries.filter((x)=>x.testId===e.testId);
    const prev=same[same.indexOf(e)-1];
    const invert = def && def.better==='lower';
    return `<div class="card"><div style="display:flex;justify-content:space-between;gap:10px">
      <b>${esc(def?def.name:e.testId)}</b><span class="muted small">${fmtDate(e.date)}</span></div>
      <p style="margin:7px 0"><b>${testValueLabel(e.testId,e)}</b>
      ${prev?` <span class="muted small">vs poprzedni:</span> ${def&&def.sides?`L ${diffHtml(e.left,prev.left,def.unit,invert)} • P ${diffHtml(e.right,prev.right,def.unit,invert)}`:diffHtml(e.left,prev.left,def?def.unit:'',invert)}`:''}</p>
      ${e.rating?`<span class="badge">${esc(e.rating)}</span>`:''}
      ${e.notes?`<p class="muted small">${esc(e.notes)}</p>`:''}
      <div class="actions"><button class="btn secondary small" onclick="App.testForm('${c.id}','${e.id}')">Edytuj</button>
      <button class="btn danger small" onclick="App.deleteTest('${e.id}')">Usuń</button></div></div>`;
  }).join('') || '<div class="empty">Brak wyników testów.</div>'}</div>`,
    false,{empty:!entries.length})}
  ${collapsible('tests-catalog',`Katalog testów (${TESTS.length})`,
    `<div class="card">${TESTS.map((t)=>`<p style="margin:8px 0"><b>${esc(t.name)}</b> <span class="badge">${esc(t.category)}</span><span class="badge">${esc(t.unit)}</span><br><span class="muted small">${esc(t.desc)}</span></p>`).join('')}</div>`,
    false)}`;
}
function testForm(cid,id){
  const e = id ? db.testEntries.find((x)=>x.id===id) : {date:today(),testId:TESTS[0].id,left:null,right:null,rating:'',notes:''};
  openModal(`<h2>${id?'Edytuj wynik testu':'Nowy wynik testu'}</h2>
  <form onsubmit="return App.saveTest(event,'${cid}','${id||''}')">
    <label>Data<input type="date" name="date" required value="${e.date||today()}"></label>
    <label>Test<select name="testId" id="testSelect" onchange="App.testSelectChanged()">${TESTS.map((t)=>`<option value="${t.id}" ${e.testId===t.id?'selected':''}>${esc(t.name)} (${esc(t.unit)})${t.sides?' – L/P':''}</option>`).join('')}</select></label>
    <p class="hint" id="testDesc"></p>
    <div class="form-grid">
      <label><span id="leftLabel">Wynik</span><input name="left" type="number" step="0.1" inputmode="decimal" value="${e.left??''}"></label>
      <label id="rightWrap">Wynik – prawa strona<input name="right" type="number" step="0.1" inputmode="decimal" value="${e.right??''}"></label>
    </div>
    <label>Ocena<select name="rating">${['','Bardzo dobra','Dobra','Przeciętna','Słaba','Do poprawy / asymetria','Ból podczas testu'].map((o)=>`<option ${e.rating===o?'selected':''} value="${o}">${o||'— brak —'}</option>`).join('')}</select></label>
    <label>Uwagi<textarea name="notes">${esc(e.notes||'')}</textarea></label>
    <div class="actions"><button class="btn" type="submit">Zapisz wynik</button></div></form>`);
  testSelectChanged();
}
function testSelectChanged(){
  const sel=document.getElementById('testSelect'); if(!sel) return;
  const def=TESTS.find((t)=>t.id===sel.value);
  document.getElementById('testDesc').textContent=def?`${def.desc} Jednostka: ${def.unit}.`:'';
  document.getElementById('leftLabel').textContent=def&&def.sides?'Wynik – lewa strona':'Wynik';
  document.getElementById('rightWrap').style.display=def&&def.sides?'':'none';
}
function saveTest(ev,cid,id){
  ev.preventDefault(); const f=new FormData(ev.target);
  const def=TESTS.find((t)=>t.id===f.get('testId'));
  const data={clientId:cid,date:f.get('date'),testId:f.get('testId'),left:num(f.get('left')),right:def&&def.sides?num(f.get('right')):null,rating:f.get('rating'),notes:f.get('notes').trim()};
  if (id) Object.assign(db.testEntries.find((x)=>x.id===id),data);
  else db.testEntries.push({id:uid(),...data});
  ui.testChart=data.testId;
  saveDb(); closeModal(); render(); toast('Zapisano wynik testu'); return false;
}
function deleteTest(id){
  if(!confirm('Usunąć wynik testu?')) return;
  db.testEntries=db.testEntries.filter((x)=>x.id!==id); saveDb(); render(); toast('Usunięto wynik');
}
function viewTestsGlobal(){
  return `<h1 class="page">Testy funkcjonalne i ROM</h1>
  <p class="sub">Wybierz podopiecznego, aby dodać lub porównać wyniki testów w czasie.</p>
  <div class="list">${db.clients.map((c)=>`<button class="row-item" onclick="App.go('client','${c.id}','testy')"><span class="avatar">${esc(initials(c.name))}</span><span class="grow"><span class="title">${esc(c.name)}</span><br><span class="muted small">Wyników testów: ${clientTests(c.id).length}</span></span><span>›</span></button>`).join('')||emptyState('👥','Najpierw dodaj podopiecznego','Testy funkcjonalne i ROM zapisujesz w profilu konkretnej osoby.','<button class="btn" onclick="App.clientForm()">+ Dodaj podopiecznego</button>')}</div>
  ${collapsible('tests-catalog',`Katalog testów (${TESTS.length})`,
    `<div class="card">${TESTS.map((t)=>`<p style="margin:8px 0"><b>${esc(t.name)}</b> <span class="badge">${esc(t.category)}</span><span class="badge">${esc(t.unit)}</span>${t.sides?'<span class="badge">L/P</span>':''}<br><span class="muted small">${esc(t.desc)}</span></p>`).join('')}</div>`,
    false)}`;
}


/* === PR-LOGIC-START === */
/* ---------- Rekordy (PR), typy serii, superserie ---------- */
const SET_TYPES={robocza:'Robocza',rozgrzewkowa:'Rozgrzewkowa',drop:'Drop set',upadek:'Do upadku'};
const setTypeLabel=(t)=>SET_TYPES[t]||SET_TYPES.robocza;
const isWarmup=(e)=>!!e&&e.setType==='rozgrzewkowa';
const epley1rm=(weight,reps)=>{ const w=Number(weight)||0,r=Number(reps)||0;
  return (w>0&&r>0)?w*(1+r/30):0; };
function normText(t){
  return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
}
/* Rekordy podopiecznego w ćwiczeniu z wykonanych sesji (bez rozgrzewkowych).
   excludeSessionId: pomiń sesję edytowaną; beforeSession: tylko sesje wcześniejsze. */
function exerciseRecords(clientId,exerciseId,excludeSessionId,beforeSession){
  const rec={bestWeight:0,bestWeightReps:0,bestReps:0,best1rm:0,count:0,lastDate:''};
  if(!clientId||!exerciseId) return rec;
  clientSessions(clientId).forEach((sess)=>{
    if(sess.status!=='done'||sess.id===excludeSessionId) return;
    if(beforeSession && byDate(sess,beforeSession)>=0) return;
    (sess.exercises||[]).forEach((e)=>{
      if(e.exerciseId!==exerciseId||isWarmup(e)) return;
      const w=Number(e.weight)||0,r=Number(e.reps)||0;
      if(w<=0&&r<=0) return;
      rec.count++;
      if(sess.date>rec.lastDate) rec.lastDate=sess.date;
      if(w>rec.bestWeight||(w===rec.bestWeight&&r>rec.bestWeightReps)){ rec.bestWeight=w; rec.bestWeightReps=r; }
      if(r>rec.bestReps) rec.bestReps=r;
      const rm=epley1rm(w,r); if(rm>rec.best1rm) rec.best1rm=rm;
    });
  });
  return rec;
}
/* Czy wynik bije rekord? Wymaga wcześniejszego rekordu (pierwsze wykonanie to nie „nowy PR”). */
function beatsRecord(rec,weight,reps){
  const w=Number(weight)||0,r=Number(reps)||0;
  if(!rec||!rec.count||(w<=0&&r<=0)) return false;
  if(w>rec.bestWeight) return true;
  if(w===rec.bestWeight&&w>0&&r>rec.bestWeightReps) return true;
  if(epley1rm(w,r)>rec.best1rm&&rec.best1rm>0) return true;
  return false;
}
/* candidates: [{exerciseId,name,weight,reps,setType}] -> lista nowych PR-ów (1 na ćwiczenie, najlepszy wynik). */
function detectNewPRs(clientId,candidates,excludeSessionId){
  const byEx={};
  (candidates||[]).forEach((c)=>{
    if(!c||!c.exerciseId||isWarmup(c)) return;
    const cur=byEx[c.exerciseId];
    const score=epley1rm(c.weight,c.reps)*1000+(Number(c.weight)||0);
    if(!cur||score>cur._score) byEx[c.exerciseId]={...c,_score:score};
  });
  const out=[];
  Object.values(byEx).forEach((c)=>{
    const rec=exerciseRecords(clientId,c.exerciseId,excludeSessionId);
    if(beatsRecord(rec,c.weight,c.reps)){
      out.push({exerciseId:c.exerciseId,name:c.name||(exById(c.exerciseId)?.name)||'Ćwiczenie',
        weight:Number(c.weight)||0,reps:Number(c.reps)||0,oneRm:epley1rm(c.weight,c.reps),
        prevWeight:rec.bestWeight,prev1rm:rec.best1rm});
    }
  });
  return out;
}
/* Indeksy ćwiczeń sesji, które w chwili jej wykonania były rekordem. */
function sessionPRIndexes(sess){
  const out=new Set();
  if(!sess||sess.status!=='done') return out;
  (sess.exercises||[]).forEach((e,i)=>{
    if(isWarmup(e)) return;
    const rec=exerciseRecords(sess.clientId,e.exerciseId,sess.id,sess);
    if(beatsRecord(rec,e.weight,e.reps)) out.add(i);
  });
  return out;
}
function prBadgeHtml(){ return '<span class="badge pr-badge" title="Rekord życiowy (PR)">🏆 PR</span>'; }
function exerciseMetaBadges(e){
  let h='';
  if(e&&e.superset) h+=`<span class="badge superset-badge ss-${esc(e.superset)}">Superseria ${esc(e.superset)}</span>`;
  if(e&&e.setType&&e.setType!=='robocza') h+=`<span class="badge settype-badge">${esc(setTypeLabel(e.setType))}</span>`;
  return h;
}
function recordsHtml(clientId,exerciseId){
  const rec=exerciseRecords(clientId,exerciseId);
  if(!rec.count) return '<p class="muted small">Brak wykonanych treningów z tym ćwiczeniem – rekord pojawi się po pierwszym treningu.</p>';
  return `<div class="grid3" style="margin:10px 0">
    <div class="stat"><div class="num">${rec.bestWeight?fmt(rec.bestWeight)+' kg':'—'}</div><div class="lbl">Rekord ciężaru${rec.bestWeightReps?' × '+rec.bestWeightReps+' powt.':''}</div></div>
    <div class="stat"><div class="num">${rec.bestReps||'—'}</div><div class="lbl">Najwięcej powtórzeń</div></div>
    <div class="stat"><div class="num">${rec.best1rm?fmt(rec.best1rm)+' kg':'—'}</div><div class="lbl">Szacunkowe 1RM (Epley)</div></div>
  </div><p class="muted small">Wykonań w historii: ${rec.count}${rec.lastDate?' • ostatnie: '+fmtDate(rec.lastDate):''} (bez serii rozgrzewkowych)</p>`;
}
/* Wyszukiwarka globalna: podopieczni, ćwiczenia, szablony, plany (bez polskich znaków). */
function globalSearchResults(q){
  const nq=normText(String(q||'').trim());
  const empty={clients:[],exercises:[],templates:[],plans:[]};
  if(!nq) return empty;
  const hit=(t)=>normText(t).includes(nq);
  const limit=8;
  return {
    clients:db.clients.filter((c)=>hit(c.name+' '+(c.goal||''))).slice(0,limit),
    exercises:allExercises().filter((e)=>hit(e.name+' '+e.muscle+' '+e.equipment+' '+e.category)).slice(0,limit),
    templates:(db.templates||[]).filter((t)=>hit(t.name+' '+(t.description||''))).slice(0,limit),
    plans:[...(db.plans||[]).map((pl)=>({id:pl.id,name:pl.name,desc:pl.desc||'',kind:'own'})),
           ...BUILTIN_PLANS.map((pl)=>({id:pl.id,name:pl.name,desc:pl.desc||'',kind:'builtin'}))]
      .filter((pl)=>hit(pl.name+' '+pl.desc)).slice(0,limit)
  };
}
/* === PR-LOGIC-END === */

/* ---------- Treningi: szablony, przypisania, wykonanie, progresja ---------- */
function sessionVolume(s){
  return (s.exercises||[]).filter((e)=>!isWarmup(e))
    .reduce((sum,e)=>sum+(Number(e.sets)||0)*(Number(e.reps)||0)*(Number(e.weight)||0),0);
}
function exerciseOptions(selectedId){
  const cats=['Siłownia','Masa ciała','Kinezyterapia'];
  return cats.map((cat)=>{
    const list=allExercises().filter((e)=>e.category===cat);
    return `<optgroup label="${cat}">${list.map((e)=>`<option value="${e.id}" ${e.id===selectedId?'selected':''}>${esc(e.name)} – ${esc(e.muscle)}</option>`).join('')}</optgroup>`;
  }).join('');
}

/* ---------- Wybór ćwiczenia: wyszukiwarka + filtry ---------- */
function exercisePickLabel(id){
  const ex = id ? exById(id) : null;
  if(!ex) return '<span class="ex-pick-name muted">Wybierz ćwiczenie…</span><span class="ex-pick-arrow">›</span>';
  return `<span class="ex-pick-main"><span class="ex-pick-name">${esc(ex.name)}</span>
    <span class="ex-pick-meta">${esc(ex.category)} · ${esc(ex.muscle)} · ${esc(ex.equipment)}</span></span>
    <span class="ex-pick-arrow">›</span>`;
}
let pickerState = null;
function openExercisePicker(btn){
  pickerState = {row: btn.closest('.exercise-row'), q:'', cat:'', muscle:''};
  let root = document.getElementById('pickerRoot');
  if(!root){ root = document.createElement('div'); root.id='pickerRoot'; document.body.appendChild(root); }
  root.innerHTML = `<div class="picker-back" onclick="if(event.target===this)App.closeExercisePicker()">
    <div class="picker" role="dialog" aria-modal="true" aria-label="Wybór ćwiczenia">
      <div class="picker-head">
        <div class="picker-title">Wybierz ćwiczenie</div>
        <button type="button" class="picker-close" aria-label="Zamknij" onclick="App.closeExercisePicker()">×</button>
      </div>
      <input id="pickerSearch" class="picker-search" type="search" placeholder="Szukaj: np. wyciskanie, przysiad, bark…"
        autocomplete="off" oninput="App.pickerSearch(this.value)">
      <div class="picker-chips" id="pickerCats"></div>
      <div class="picker-chips picker-muscles" id="pickerMuscles"></div>
      <div class="picker-list" id="pickerList"></div>
    </div></div>`;
  renderPicker();
  setTimeout(()=>{ const i=document.getElementById('pickerSearch'); if(i) i.focus(); }, 60);
}
function closeExercisePicker(){
  const root=document.getElementById('pickerRoot'); if(root) root.innerHTML='';
  pickerState=null;
}
function pickerSearch(v){ if(pickerState){ pickerState.q=v.trim().toLowerCase(); renderPickerList(); } }
function pickerSetCat(c){ if(pickerState){ pickerState.cat=c; pickerState.muscle=''; renderPicker(); } }
function pickerSetMuscle(m){ if(pickerState){ pickerState.muscle=(pickerState.muscle===m?'':m); renderPicker(); } }
function pickerChoose(id){
  if(!pickerState) return;
  if(pickerState.liveAdd){ closeExercisePicker(); liveAddExercise(id); return; }
  const row=pickerState.row;
  row.querySelector('.ex-id').value=id;
  row.querySelector('.ex-pick').innerHTML=exercisePickLabel(id);
  closeExercisePicker();
}
function renderPicker(){
  const cats=['','Siłownia','Masa ciała','Kinezyterapia'];
  document.getElementById('pickerCats').innerHTML = cats.map((c)=>
    `<button type="button" class="chip ${pickerState.cat===c?'on':''}" onclick="App.pickerSetCat('${c}')">${c||'Wszystkie'}</button>`).join('');
  const muscles=[...new Set(allExercises()
    .filter((e)=>!pickerState.cat||e.category===pickerState.cat)
    .map((e)=>e.muscle).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pl'));
  document.getElementById('pickerMuscles').innerHTML = muscles.map((m)=>
    `<button type="button" class="chip chip-sm ${pickerState.muscle===m?'on':''}" onclick="App.pickerSetMuscle('${esc(m).replace(/'/g,"\\'")}')">${esc(m)}</button>`).join('');
  renderPickerList();
}
function renderPickerList(){
  const {q,cat,muscle,row}=pickerState;
  const currentId=row?row.querySelector('.ex-id').value:'';
  const norm=(t)=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
  const nq=norm(q);
  const list=allExercises().slice().sort((a,b)=>a.muscle.localeCompare(b.muscle,'pl')||a.name.localeCompare(b.name,'pl')).filter((e)=>
    (!cat||e.category===cat) && (!muscle||e.muscle===muscle) &&
    (!nq || norm(e.name+' '+e.muscle+' '+e.equipment+' '+e.category).includes(nq)));
  const el=document.getElementById('pickerList');
  if(!list.length){ el.innerHTML='<div class="empty">Brak ćwiczeń dla tych filtrów. Zmień wyszukiwanie albo kategorię.</div>'; return; }
  const groups={};
  list.forEach((e)=>{ (groups[e.muscle||'Inne'] ||= []).push(e); });
  el.innerHTML = Object.keys(groups).sort((a,b)=>a.localeCompare(b,'pl')).map((g)=>`
    <div class="picker-group">${esc(g)} <span class="muted">(${groups[g].length})</span></div>
    ${groups[g].map((e)=>`<button type="button" class="picker-item ${e.id===currentId?'sel':''}" onclick="App.pickerChoose('${esc(e.id)}')">
      <span class="picker-thumb">${exerciseIllustration(e)}</span>
      <span class="picker-item-main"><span class="picker-item-name">${esc(e.name)}</span>
      <span class="picker-item-meta">${esc(e.category)} · ${esc(e.equipment)} · ${esc(e.level)}</span></span>
      ${e.id===currentId?'<span class="picker-check">✓</span>':''}
    </button>`).join('')}`).join('');
}

let exerciseRowClientId='';
function exerciseRowHtml(e={}){
  return `<div class="exercise-row">
    <label>Ćwiczenie</label>
    <input type="hidden" class="ex-id" value="${esc(e.exerciseId||'')}">
    <button type="button" class="ex-pick" onclick="App.openExercisePicker(this)">${exercisePickLabel(e.exerciseId)}</button>
    <div class="form-grid">
      <label>Serie<input class="ex-sets" type="number" min="1" step="1" value="${e.sets??3}"></label>
      <label>Powtórzenia<input class="ex-reps" type="number" min="0" step="1" value="${e.reps??10}"></label>
      <label>Ciężar (kg)<input class="ex-weight" type="number" min="0" step="0.5" value="${e.weight??''}"></label>
      <label>RIR / RPE<input class="ex-rir" type="text" placeholder="np. RIR 2" value="${esc(e.rir||'')}"></label>
      <label>Przerwa (s)<input class="ex-rest" type="number" min="0" step="15" value="${e.rest??90}"></label>
      <label>Tempo<input class="ex-tempo" type="text" placeholder="np. 3-1-1" value="${esc(e.tempo||'')}"></label>
      <label>Superseria<select class="ex-superset">
        <option value="" ${!e.superset?'selected':''}>— brak —</option>
        ${['A','B','C','D','E','F'].map((L)=>`<option value="${L}" ${e.superset===L?'selected':''}>Superseria ${L}</option>`).join('')}
      </select></label>
      <label>Typ serii<select class="ex-settype">
        ${Object.entries(SET_TYPES).map(([v,label])=>`<option value="${v}" ${(e.setType||'robocza')===v?'selected':''}>${label}</option>`).join('')}
      </select></label>
    </div>
    <p class="hint">Ćwiczenia z tą samą literą superserii wykonuje się jedno po drugim, bez przerwy. Serie rozgrzewkowe nie liczą się do objętości ani rekordów.</p>
    <label>Uwagi techniczne / prewencja<input class="ex-notes" type="text" value="${esc(e.notes||'')}" placeholder="np. kolana na zewnątrz, bez bólu barku"></label>
    ${exerciseRowClientId&&e.exerciseId?suggestionHtml(exerciseRowClientId,e.exerciseId,''):''}
    <button type="button" class="btn danger small" onclick="this.closest('.exercise-row').remove()">Usuń ćwiczenie z treningu</button>
  </div>`;
}
function collectExerciseRows(containerId){
  return [...document.querySelectorAll(`#${containerId} .exercise-row`)].map((row)=>{
    const ex=exById(row.querySelector('.ex-id').value);
    return {exerciseId:row.querySelector('.ex-id').value,name:ex?ex.name:'Ćwiczenie',
      sets:num(row.querySelector('.ex-sets').value)??0,reps:num(row.querySelector('.ex-reps').value)??0,
      weight:num(row.querySelector('.ex-weight').value)??0,rir:row.querySelector('.ex-rir').value.trim(),
      rest:num(row.querySelector('.ex-rest').value)??0,tempo:row.querySelector('.ex-tempo').value.trim(),
      superset:row.querySelector('.ex-superset')?.value||'',
      setType:row.querySelector('.ex-settype')?.value||'robocza',
      notes:row.querySelector('.ex-notes').value.trim()};
  });
}
function templateCard(t){
  return `<div class="card"><div class="title">${esc(t.name)}</div>
    <p class="muted small">${esc(t.description||'')} • ćwiczeń: ${t.exercises.length}</p>
    ${t.exercises.length?collapsible('tpl-ex-'+t.id,`Ćwiczenia (${t.exercises.length})`,
      `<div>${t.exercises.map((e)=>`<span class="badge">${esc(e.name)} ${e.sets}×${e.reps}${e.weight?' @ '+fmt(e.weight)+' kg':''}</span>${exerciseMetaBadges(e)}`).join('')}</div>`,
      false,{cls:'collapse-small',level:3}):''}
    <div class="actions">
      <button class="btn small" onclick="App.assignForm('${t.id}')">Przypisz podopiecznym</button>
      <button class="btn secondary small" onclick="App.printWorkoutCard('template','${t.id}')">Karta dla podopiecznego</button>
      <button class="btn secondary small" onclick="App.templateForm('${t.id}')">Edytuj</button>
      <button class="btn danger small" onclick="App.deleteTemplate('${t.id}')">Usuń</button></div></div>`;
}
function sessionCard(s, showClient, ctx){
  const c=clientById(s.clientId);
  const prIdx=sessionPRIndexes(s);
  return `<div class="card"><div style="display:flex;justify-content:space-between;gap:10px">
    <b>${esc(s.name||'Trening')}</b><span class="badge ${s.status==='done'?'good':'warn'}">${s.status==='done'?'Wykonany':'Zaplanowany'}</span></div>
    <p class="muted small">${fmtDate(s.date)}${showClient&&c?' • '+esc(c.name):''} • objętość: ${fmt(sessionVolume(s),0)} kg</p>
    ${(s.exercises||[]).length?collapsible('ses-ex-'+(ctx||'ses')+'-'+s.id,`Ćwiczenia (${s.exercises.length})`,
      `<div>${s.exercises.map((e,i)=>`<span class="badge">${esc(e.name)} ${e.sets}×${e.reps}${e.weight?' @ '+fmt(e.weight)+' kg':''}${e.rir?' • '+esc(e.rir):''}</span>${prIdx.has(i)?prBadgeHtml():''}${exerciseMetaBadges(e)}`).join('')}</div>`,
      false,{cls:'collapse-small',level:3}):''}
    ${s.notes?`<p class="muted small">${esc(s.notes)}</p>`:''}
    <div class="actions">
      ${s.status!=='done'?`<button class="btn small launch-play" aria-label="Uruchom trening ${esc(s.name||'')}" title="Uruchom trening" onclick="App.startLive('${s.id}')">▶</button>
      <button class="btn secondary small" onclick="App.sessionForm('${s.clientId}','${s.id}')">Zarejestruj wykonanie</button>`:''}
      <button class="btn secondary small" onclick="App.printWorkoutCard('session','${s.id}')">Karta dla podopiecznego</button>
      <button class="btn secondary small" onclick="App.sessionForm('${s.clientId}','${s.id}')">Edytuj</button>
      <button class="btn danger small" onclick="App.deleteSession('${s.id}')">Usuń</button></div></div>`;
}
function progressionHtml(clientId){
  const sessions=(clientId?clientSessions(clientId):[...db.sessions].sort(byDate)).filter((s)=>s.status==='done');
  const used=[...new Map(sessions.flatMap((s)=>s.exercises||[]).map((e)=>[e.exerciseId,e.name])).entries()];
  if(!used.length) return `<div class="card"><div class="title">Progresja ciężaru</div><p class="muted small">Brak wykonanych treningów – progresja pojawi się po zarejestrowaniu treningu.</p></div>`;
  if(!ui.progExercise || !used.some(([id])=>id===ui.progExercise)) ui.progExercise=used[0][0];
  const points=[]; let maxWeight=0,maxVolume=0,best1rm=0;
  sessions.forEach((s)=>{
    const exs=(s.exercises||[]).filter((e)=>e.exerciseId===ui.progExercise&&!isWarmup(e));
    if(!exs.length) return;
    const mw=Math.max(...exs.map((e)=>Number(e.weight)||0));
    const vol=exs.reduce((a,e)=>a+(e.sets||0)*(e.reps||0)*(e.weight||0),0);
    const rm=Math.max(...exs.map((e)=>(Number(e.weight)||0)*(1+(Number(e.reps)||0)/30)));
    maxWeight=Math.max(maxWeight,mw); maxVolume=Math.max(maxVolume,vol); best1rm=Math.max(best1rm,rm);
    points.push({x:fmtDate(s.date).slice(0,5),y:mw});
  });
  return `<div class="card"><div class="title">Progresja ciężaru</div>
    <label>Ćwiczenie<select onchange="App.setProgExercise(this.value)">
    ${used.map(([id,name])=>`<option value="${id}" ${ui.progExercise===id?'selected':''}>${esc(name)}</option>`).join('')}</select></label>
    <div class="grid3" style="margin:12px 0">
      <div class="stat"><div class="num">${fmt(maxWeight)} kg</div><div class="lbl">Maks. ciężar</div></div>
      <div class="stat"><div class="num">${fmt(maxVolume,0)} kg</div><div class="lbl">Maks. objętość / trening</div></div>
      <div class="stat"><div class="num">${fmt(best1rm)} kg</div><div class="lbl">Szacunkowe 1RM (Epley)</div></div>
    </div>${lineChart(points,'kg')}</div>`;
}
function viewTrainings(){
  const upcoming=[...db.sessions].sort(byDate).filter((s)=>s.status!=='done');
  const recent=[...db.sessions].sort(byDate).reverse().slice(0,10);
  return `<h1 class="page">Treningi</h1>
  ${collapsible('train-templates',`Szablony treningów (${db.templates.length})`,
    `<div class="list">${db.templates.map(templateCard).join('')||emptyState('🏋️','Brak szablonów treningów','Utwórz własny trening z biblioteki ćwiczeń albo skorzystaj z zakładki Plany.','<button class="btn" onclick="App.templateForm()">+ Nowy szablon treningu</button>')}</div>`,
    true,{empty:!db.templates.length})}
  ${collapsible('train-planned',`Zaplanowane (${upcoming.length})`,
    `<div class="list">${upcoming.map((s)=>sessionCard(s,true,'planned')).join('')||emptyState('📅','Brak zaplanowanych treningów','Przypisz szablon treningu podopiecznemu na konkretną datę, a pojawi się tutaj i na panelu głównym.')}</div>`,
    true,{empty:!upcoming.length})}
  ${collapsible('train-recent',`Ostatnie treningi (${recent.length})`,
    `<div class="list">${recent.map((s)=>sessionCard(s,true,'recent')).join('')||emptyState('🏋️','Brak treningów','Zarejestruj pierwszy trening albo wybierz plan z zakładki Plany.','<button class="btn" onclick="App.sessionForm(\'\')">+ Zarejestruj trening</button>')}</div>`,
    false,{empty:!recent.length})}`;
}
function tabClientTrainings(c){
  const sessions=clientSessions(c.id);
  return `<div class="actions launch-actions">
      <button class="btn" onclick="App.openLaunch('${c.id}')">▶ Uruchom trening/plan</button>
      <button class="btn secondary" onclick="App.sessionForm('${c.id}')">+ Dodaj trening</button>
      <button class="btn secondary" onclick="App.addPlanForClient('${c.id}')">+ Dodaj plan</button></div>
    ${progressionHtml(c.id)}
    ${collapsible('client-trainings-'+c.id,`Historia i plan treningów (${sessions.length})`,
      `<div class="list">${[...sessions].reverse().map((s)=>sessionCard(s,false,'client')).join('')||emptyState('🏋️','Brak treningów tego podopiecznego','Uruchom trening przyciskiem powyżej albo dodaj trening lub plan.')}</div>`,
      false,{empty:!sessions.length})}`;
}
let pendingPlanId=null;
function templateForm(id, presetExerciseId, planId){
  pendingPlanId=planId||null;
  const t=id?db.templates.find((x)=>x.id===id):{name:'',description:'',exercises:presetExerciseId?[{exerciseId:presetExerciseId,sets:3,reps:10}]:[{}]};
  exerciseRowClientId='';
  openModal(`<h2>${id?'Edytuj szablon treningu':'Nowy szablon treningu'}</h2>
  <form onsubmit="return App.saveTemplate(event,'${id||''}')">
    <label>Nazwa treningu *<input name="name" required value="${esc(t.name)}" placeholder="np. FBW A – siła + kinezyterapia kolana"></label>
    <label>Opis<input name="description" value="${esc(t.description||'')}"></label>
    <h3>Ćwiczenia</h3><div id="tplExercises">${t.exercises.map(exerciseRowHtml).join('')}</div>
    <button type="button" class="btn secondary" onclick="App.addExerciseRow('tplExercises')">+ Dodaj kolejne ćwiczenie</button>
    <div class="actions"><button class="btn" type="submit">Zapisz szablon</button></div></form>`);
}
function saveTemplate(ev,id){
  ev.preventDefault(); const f=new FormData(ev.target);
  const data={name:f.get('name').trim(),description:f.get('description').trim(),exercises:collectExerciseRows('tplExercises')};
  if(!data.exercises.length){ toast('Dodaj co najmniej jedno ćwiczenie'); return false; }
  if(id) Object.assign(db.templates.find((x)=>x.id===id),data);
  else { const nt={id:uid(),...data}; db.templates.push(nt);
    if(pendingPlanId){ const pl=(db.plans||[]).find((x)=>x.id===pendingPlanId);
      if(pl && !pl.templateIds.includes(nt.id)) pl.templateIds.push(nt.id); } }
  pendingPlanId=null;
  saveDb(); closeModal(); if(route.view!=='plans') route.view='plans'; render(); toast('Zapisano szablon treningu'); return false;
}
function deleteTemplate(id){
  if(!confirm('Usunąć szablon treningu? Zapisane treningi podopiecznych zostaną.')) return;
  db.templates=db.templates.filter((x)=>x.id!==id);
  (db.plans||[]).forEach((pl)=>{ pl.templateIds=(pl.templateIds||[]).filter((tid)=>tid!==id); });
  saveDb(); render(); toast('Usunięto szablon');
}
function assignForm(templateId){
  const t=db.templates.find((x)=>x.id===templateId);
  if(!db.clients.length){ toast('Najpierw dodaj podopiecznego'); return; }
  openModal(`<h2>Przypisz trening: ${esc(t.name)}</h2>
  <form onsubmit="return App.assignTemplate(event,'${templateId}')">
    <label>Data treningu<input type="date" name="date" required value="${today()}"></label>
    <h3>Podopieczni</h3>
    ${db.clients.map((c)=>`<label class="checkline"><input type="checkbox" name="client" value="${c.id}"> ${esc(c.name)}</label>`).join('')}
    <div class="actions"><button class="btn" type="submit">Przypisz jako zaplanowany</button></div></form>`);
}
function assignTemplate(ev,templateId){
  ev.preventDefault(); const f=new FormData(ev.target);
  const t=db.templates.find((x)=>x.id===templateId);
  const ids=f.getAll('client');
  if(!ids.length){ toast('Wybierz co najmniej jednego podopiecznego'); return false; }
  ids.forEach((cid)=>db.sessions.push({id:uid(),clientId:cid,templateId,date:f.get('date'),name:t.name,status:'planned',
    exercises:JSON.parse(JSON.stringify(t.exercises)),notes:''}));
  saveDb(); closeModal(); render(); toast(`Przypisano trening do ${ids.length} os.`); return false;
}
function sessionForm(cid,id){
  const s=id?db.sessions.find((x)=>x.id===id):{clientId:cid||'',date:today(),name:'',status:'done',exercises:[{}],notes:''};
  exerciseRowClientId=s.clientId||cid||'';
  openModal(`<h2>${id?'Edytuj / zarejestruj trening':'Zarejestruj trening'}</h2>
  <p class="muted small">Wpisz rzeczywisty ciężar i powtórzenia – na tej podstawie liczy się progresja.</p>
  <form onsubmit="return App.saveSession(event,'${id||''}')">
    <label>Podopieczny<select name="clientId" required>
      <option value="">— wybierz —</option>
      ${db.clients.map((c)=>`<option value="${c.id}" ${s.clientId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
    <div class="form-grid">
      <label>Data<input type="date" name="date" required value="${s.date||today()}"></label>
      <label>Status<select name="status">
        <option value="done" ${s.status==='done'?'selected':''}>Wykonany</option>
        <option value="planned" ${s.status==='planned'?'selected':''}>Zaplanowany</option></select></label>
    </div>
    <label>Wczytaj z dostępnych treningów<select id="sesTemplatePick" onchange="App.loadTemplateIntoSession(this.value)">
      <option value="">— wybierz szablon lub przypisany trening —</option>
      ${db.templates.length?`<optgroup label="Szablony treningów">${db.templates.map((t)=>`<option value="tpl:${t.id}">${esc(t.name)} (${(t.exercises||[]).length} ćw.)</option>`).join('')}</optgroup>`:''}
      ${(()=>{const planned=db.sessions.filter((x)=>x.status==='planned'&&x.id!==id);return planned.length?`<optgroup label="Przypisane (zaplanowane)">${planned.map((x)=>{const c=clientById(x.clientId);return `<option value="ses:${x.id}">${esc(x.name)}${c?' – '+esc(c.name):''} (${x.date||''})</option>`}).join('')}</optgroup>`:''})()}
    </select></label>
    <label>Nazwa treningu<input name="name" value="${esc(s.name||'')}" placeholder="np. FBW A"></label>
    <h3>Ćwiczenia</h3><div id="sesExercises">${(s.exercises&&s.exercises.length?s.exercises:[{}]).map(exerciseRowHtml).join('')}</div>
    <button type="button" class="btn secondary" onclick="App.addExerciseRow('sesExercises')">+ Dodaj kolejne ćwiczenie</button>
    <label>Uwagi po treningu<textarea name="notes" placeholder="Samopoczucie, ból, technika…">${esc(s.notes||'')}</textarea></label>
    <div class="actions"><button class="btn" type="submit">Zapisz trening</button></div></form>`);
}
function loadTemplateIntoSession(val){
  if(!val) return;
  const [kind,id]=val.split(':');
  const src=kind==='tpl'?db.templates.find((x)=>x.id===id):db.sessions.find((x)=>x.id===id);
  if(!src) return;
  const form=document.querySelector('#modalRoot form')||document.querySelector('form');
  if(form&&form.elements.name) form.elements.name.value=src.name||'';
  if(kind==='ses'&&form&&form.elements.clientId&&src.clientId) form.elements.clientId.value=src.clientId;
  const box=document.getElementById('sesExercises');
  if(box) box.innerHTML=(src.exercises&&src.exercises.length?src.exercises:[{}]).map(exerciseRowHtml).join('');
  toast('Wczytano trening: '+(src.name||''));
}
function saveSession(ev,id){
  ev.preventDefault(); const f=new FormData(ev.target);
  const data={clientId:f.get('clientId'),date:f.get('date'),status:f.get('status'),name:f.get('name').trim()||'Trening',
    exercises:collectExerciseRows('sesExercises'),notes:f.get('notes').trim()};
  const old=id?db.sessions.find((x)=>x.id===id):null;
  const oldPRs=old?new Set([...sessionPRIndexes(old)].map((i)=>old.exercises[i]?.exerciseId)):new Set();
  const prs=data.status==='done'
    ? detectNewPRs(data.clientId,data.exercises,id||null).filter((pr)=>!oldPRs.has(pr.exerciseId)) : [];
  if(id) Object.assign(db.sessions.find((x)=>x.id===id),data);
  else db.sessions.push({id:uid(),templateId:null,...data});
  saveDb(); closeModal(); render();
  toast(prs.length?`Zapisano trening 🏆 Nowy rekord: ${prs.map((pr)=>pr.name).join(', ')}`:'Zapisano trening');
  return false;
}
function deleteSession(id){
  if(!confirm('Usunąć ten trening?')) return;
  db.sessions=db.sessions.filter((x)=>x.id!==id); saveDb(); render(); toast('Usunięto trening');
}

/* ---------- Biblioteka ćwiczeń ---------- */
function exerciseCard(e){
  return `<button class="ex-card" onclick="App.exerciseDetail('${e.id}')">
    <span class="ex-thumb">${exerciseIllustration(e)}</span>
    <span class="grow" style="flex:1;min-width:0"><span class="title">${esc(e.name)}</span><br>
    <span class="badge">${esc(e.category)}</span><span class="badge">${esc(e.muscle)}</span><span class="badge">${esc(e.equipment)}</span><span class="badge">${esc(e.level)}</span>
    ${e.custom?'<span class="badge good">Własne</span>':''}</span><span aria-hidden="true">›</span></button>`;
}
function exerciseListHtml(){
  const q=ui.exQ.toLowerCase();
  let list=allExercises().filter((e)=>
    (!q || (e.name+' '+e.muscle+' '+e.equipment+' '+e.category).toLowerCase().includes(q)) &&
    (!ui.exCat || e.category===ui.exCat) &&
    (!ui.exMuscle || e.muscle===ui.exMuscle) &&
    (!ui.exEquip || e.equipment===ui.exEquip));
  if(!list.length) return emptyState('🔍','Brak ćwiczeń dla wybranych filtrów','Zmień wyszukiwanie albo wyczyść filtry, aby zobaczyć całą bibliotekę.','<button class="btn secondary" onclick="App.clearExFilters()">Wyczyść filtry</button>');
  let html=`<p class="muted small">Znaleziono: ${list.length}</p>`;
  const filtering=!!(q||ui.exCat||ui.exMuscle||ui.exEquip);
  ['Siłownia','Masa ciała','Kinezyterapia'].forEach((cat)=>{
    const inCat=list.filter((e)=>e.category===cat);
    if(!inCat.length) return;
    const muscles=[...new Set(inCat.map((e)=>e.muscle))].sort((a,b)=>a.localeCompare(b,'pl'));
    const body=muscles.map((m)=>{
      const inMuscle=inCat.filter((e)=>e.muscle===m).sort((a,b)=>a.name.localeCompare(b.name,'pl'));
      return collapsible('ex-'+slugId(cat)+'-'+slugId(m),`${esc(m)} (${inMuscle.length})`,
        `<div class="list">${inMuscle.map(exerciseCard).join('')}</div>`,
        false,{level:3,forceOpen:filtering});
    }).join('');
    html+=collapsible('ex-cat-'+slugId(cat),`${cat} (${inCat.length})`,body,
      false,{forceOpen:filtering});
  });
  const other=list.filter((e)=>!['Siłownia','Masa ciała','Kinezyterapia'].includes(e.category));
  if(other.length) html+=collapsible('ex-cat-inne',`Inne (${other.length})`,
    `<div class="list">${other.map(exerciseCard).join('')}</div>`,false,{forceOpen:filtering});
  return html;
}
function viewExercises(){
  const muscles=[...new Set(allExercises().map((e)=>e.muscle))].sort((a,b)=>a.localeCompare(b,'pl'));
  const equips=[...new Set(allExercises().map((e)=>e.equipment))].sort((a,b)=>a.localeCompare(b,'pl'));
  const counts=['Siłownia','Masa ciała','Kinezyterapia'].map((cat)=>`${cat}: ${allExercises().filter((e)=>e.category===cat).length}`).join(' • ');
  return `<h1 class="page">Biblioteka ćwiczeń</h1>
  <p class="sub">${counts}. Każde ćwiczenie ma technikę, prewencję urazów, typowe błędy i link wideo (online).</p>
  <div class="actions"><button class="btn" onclick="App.customExerciseForm()">+ Własne ćwiczenie / wersja</button></div>
  <div class="searchbar">
    <label for="exSearch">Szukaj ćwiczenia</label>
    <input id="exSearch" type="search" placeholder="np. przysiad, bark, guma…" value="${esc(ui.exQ)}" oninput="App.exSearch(this.value)">
    <div class="filters">
      <label>Kategoria<select onchange="App.setExFilter('exCat',this.value)">
        <option value="">Wszystkie</option>${['Siłownia','Masa ciała','Kinezyterapia'].map((c)=>`<option ${ui.exCat===c?'selected':''}>${c}</option>`).join('')}</select></label>
      <label>Grupa mięśniowa<select onchange="App.setExFilter('exMuscle',this.value)">
        <option value="">Wszystkie</option>${muscles.map((m)=>`<option ${ui.exMuscle===m?'selected':''}>${esc(m)}</option>`).join('')}</select></label>
      <label>Sprzęt<select onchange="App.setExFilter('exEquip',this.value)">
        <option value="">Wszystkie</option>${equips.map((m)=>`<option ${ui.exEquip===m?'selected':''}>${esc(m)}</option>`).join('')}</select></label>
      <label>&nbsp;<button class="btn secondary block" onclick="App.clearExFilters()">Wyczyść filtry</button></label>
    </div>
  </div>
  <div id="exerciseList">${exerciseListHtml()}</div>`;
}
function exerciseDetail(id, clientId){
  const e=exById(id); if(!e) return;
  const recClientId=clientId!==undefined?clientId:(route.view==='client'?route.clientId:'');
  openModal(`<h2>${esc(e.name)}</h2>
    <div class="ex-hero">${exerciseIllustration(e)}</div>
    <div><span class="badge">${esc(e.category)}</span><span class="badge">Grupa: ${esc(e.muscle)}</span>
    <span class="badge">Sprzęt: ${esc(e.equipment)}</span><span class="badge">Poziom: ${esc(e.level)}</span></div>
    <h3>Technika</h3><p>${esc(e.technique)}</p>
    <h3>Prewencja urazów</h3><p>${esc(e.prevention)}</p>
    <h3>Typowe błędy</h3><p>${esc(e.mistakes)}</p>
    ${e.annotation?`<h3>Moje adnotacje</h3><p>${esc(e.annotation)}</p>`:''}
    <h3>🏆 Rekordy podopiecznego</h3>
    <label>Podopieczny<select onchange="App.exerciseDetail('${e.id}',this.value)">
      <option value="">— wybierz podopiecznego —</option>
      ${db.clients.map((c)=>`<option value="${c.id}" ${recClientId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}
    </select></label>
    ${recClientId?recordsHtml(recClientId,e.id):'<p class="muted small">Wybierz podopiecznego, aby zobaczyć jego rekordy w tym ćwiczeniu.</p>'}
    <div class="actions">
      <a class="btn secondary" href="${esc(e.video)}" target="_blank" rel="noopener">Wideo (YouTube, online)</a>
      <button class="btn" onclick="App.templateForm('', '${e.id}')">Dodaj do nowego treningu</button>
      <button class="btn secondary" onclick="App.customExerciseForm('', '${e.id}')">Utwórz własną wersję</button>
      ${e.custom?`<button class="btn secondary" onclick="App.customExerciseForm('${e.id}')">Edytuj</button>
      <button class="btn danger" onclick="App.deleteCustomExercise('${e.id}')">Usuń</button>`:''}
    </div>`);
}
let pendingCustomPhoto='';
function photoTargetSize(w,h,max){
  const m=max||800, longest=Math.max(w,h);
  if(!longest||longest<=m) return {w:Math.max(1,Math.round(w)),h:Math.max(1,Math.round(h))};
  const k=m/longest; return {w:Math.max(1,Math.round(w*k)),h:Math.max(1,Math.round(h*k))};
}
function customPhotoPreviewHtml(){
  return pendingCustomPhoto
    ? `<img class="photo-preview" src="${esc(pendingCustomPhoto)}" alt="Podgląd zdjęcia ćwiczenia">
       <span class="muted small">Zdjęcie zapisane w aplikacji (ok. ${Math.max(1,Math.round(pendingCustomPhoto.length*3/4/1024))} KB), działa offline.</span>`
    : '<span class="muted small">Brak zdjęcia — pokaże się ilustracja z biblioteki.</span>';
}
function customPhotoChanged(input){
  const file=input.files&&input.files[0]; input.value='';
  if(!file) return;
  const url=URL.createObjectURL(file), img=new Image();
  img.onload=()=>{
    URL.revokeObjectURL(url);
    const size=photoTargetSize(img.naturalWidth,img.naturalHeight,800);
    const canvas=document.createElement('canvas'); canvas.width=size.w; canvas.height=size.h;
    canvas.getContext('2d').drawImage(img,0,0,size.w,size.h);
    const done=(blob)=>{
      if(!blob){ toast('Nie udało się przetworzyć zdjęcia'); return; }
      const reader=new FileReader();
      reader.onload=()=>{ pendingCustomPhoto=String(reader.result||'');
        const box=document.getElementById('customPhotoBox'); if(box) box.innerHTML=customPhotoPreviewHtml();
        const rm=document.getElementById('customPhotoRemove'); if(rm) rm.style.display='';
        toast('Dodano zdjęcie ćwiczenia'); };
      reader.readAsDataURL(blob);
    };
    if(canvas.toBlob) canvas.toBlob((b)=>{ if(b&&b.type==='image/webp') done(b); else canvas.toBlob(done,'image/jpeg',0.8); },'image/webp',0.8);
    else { pendingCustomPhoto=canvas.toDataURL('image/jpeg',0.8);
      const box=document.getElementById('customPhotoBox'); if(box) box.innerHTML=customPhotoPreviewHtml(); }
  };
  img.onerror=()=>{ URL.revokeObjectURL(url); toast('Nie udało się wczytać zdjęcia'); };
  img.src=url;
}
function customPhotoRemove(){
  pendingCustomPhoto='';
  const box=document.getElementById('customPhotoBox'); if(box) box.innerHTML=customPhotoPreviewHtml();
  const rm=document.getElementById('customPhotoRemove'); if(rm) rm.style.display='none';
}
function customExerciseForm(id, cloneId){
  const base=id?exById(id):(cloneId?exById(cloneId):null);
  pendingCustomPhoto=(base&&base.photo&&String(base.photo).startsWith('data:image/'))?base.photo:'';
  const e=base?{...base,name:id?base.name:base.name+' – moja wersja'}:
    {name:'',category:'Kinezyterapia',muscle:'',equipment:'Masa ciała',level:'Początkujący',pattern:'mobility',technique:'',prevention:'',mistakes:'',annotation:'',video:'',imageUrl:''};
  openModal(`<h2>${id?'Edytuj własne ćwiczenie':'Własne ćwiczenie / wersja'}</h2>
  <form onsubmit="return App.saveCustomExercise(event,'${id||''}')">
    <label>Nazwa *<input name="name" required value="${esc(e.name)}"></label>
    <div class="form-grid">
      <label>Kategoria<select name="category">${['Siłownia','Masa ciała','Kinezyterapia'].map((c)=>`<option ${e.category===c?'selected':''}>${c}</option>`).join('')}</select></label>
      <label>Grupa mięśniowa<input name="muscle" required value="${esc(e.muscle)}" placeholder="np. Pośladki"></label>
      <label>Sprzęt<input name="equipment" value="${esc(e.equipment)}"></label>
      <label>Poziom<select name="level">${['Początkujący','Średni','Zaawansowany'].map((c)=>`<option ${e.level===c?'selected':''}>${c}</option>`).join('')}</select></label>
      <label>Wzorzec ruchu (ilustracja)<select name="pattern">${Object.keys(POSES).map((p)=>`<option value="${p}" ${e.pattern===p?'selected':''}>${p}</option>`).join('')}</select></label>
    </div>
    <label>Opis techniki<textarea name="technique">${esc(e.technique)}</textarea></label>
    <label>Prewencja urazów<textarea name="prevention">${esc(e.prevention)}</textarea></label>
    <label>Typowe błędy<textarea name="mistakes">${esc(e.mistakes)}</textarea></label>
    <label>Moje adnotacje techniczne<textarea name="annotation" placeholder="Wskazówki dla konkretnych podopiecznych, regresje/progresje…">${esc(e.annotation||'')}</textarea></label>
    <label>Link wideo (opcjonalnie)<input name="video" type="url" value="${esc(e.video||'')}" placeholder="https://…"></label>
    <div class="photo-field">
      <span class="photo-label">Własne zdjęcie ćwiczenia (opcjonalnie)</span>
      <div id="customPhotoBox" class="photo-box">${customPhotoPreviewHtml()}</div>
      <div class="actions">
        <label class="btn secondary photo-btn">📷 Dodaj zdjęcie<input type="file" accept="image/*" hidden onchange="App.customPhotoChanged(this)"></label>
        <button type="button" class="btn danger small" id="customPhotoRemove" style="${pendingCustomPhoto?'':'display:none'}" onclick="App.customPhotoRemove()">Usuń zdjęcie</button>
      </div>
      <p class="hint">Zdjęcie zmniejsza się na urządzeniu (maks. 800 px, zwykle poniżej 200 KB), działa offline i synchronizuje się w zaszyfrowanym backupie. Duże zdjęcia zwiększają rozmiar backupu, więc nie dodawaj ich bez potrzeby.</p>
    </div>
    <label>Link do własnego obrazu (opcjonalnie, online)<input name="imageUrl" type="url" value="${esc(e.imageUrl||'')}" placeholder="https://…"></label>
    <div class="actions"><button class="btn" type="submit">Zapisz ćwiczenie</button></div></form>`);
}
function saveCustomExercise(ev,id){
  ev.preventDefault(); const f=new FormData(ev.target);
  const name=f.get('name').trim();
  const data={name,category:f.get('category'),muscle:f.get('muscle').trim(),equipment:f.get('equipment').trim()||'Masa ciała',
    level:f.get('level'),pattern:f.get('pattern'),technique:f.get('technique').trim(),prevention:f.get('prevention').trim(),
    mistakes:f.get('mistakes').trim(),annotation:f.get('annotation').trim(),
    video:f.get('video').trim()||('https://www.youtube.com/results?search_query='+encodeURIComponent(name+' technika')),
    imageUrl:f.get('imageUrl').trim(),
    photo:(pendingCustomPhoto&&pendingCustomPhoto.startsWith('data:image/'))?pendingCustomPhoto:'',custom:true};
  if(id) Object.assign(db.customExercises.find((x)=>x.id===id),data);
  else db.customExercises.push({id:'custom-'+uid(),...data});
  saveDb(); closeModal(); render(); toast('Zapisano ćwiczenie'); return false;
}
function deleteCustomExercise(id){
  if(!confirm('Usunąć własne ćwiczenie?')) return;
  db.customExercises=db.customExercises.filter((x)=>x.id!==id); saveDb(); closeModal(); render(); toast('Usunięto ćwiczenie');
}

/* ---------- Raport PDF (drukowanie) ---------- */
const REP_ICONS={
  scale:'<svg class="icon" viewBox="0 0 24 24"><path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm7 3a3.5 3.5 0 0 0-3.5 3.5h7A3.5 3.5 0 0 0 12 6z"/></svg>',
  ruler:'<svg class="icon" viewBox="0 0 24 24"><path d="M3 17 17 3l4 4L7 21H3v-4zm4.5-1.5 1.8 1.8M10.5 12.5l1.8 1.8M13.5 9.5l1.8 1.8"/></svg>',
  pulse:'<svg class="icon" viewBox="0 0 24 24"><path d="M3 12h4l2.5-6 4 12L16 12h5" fill="none" stroke="#0b7fab" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  dumbbell:'<svg class="icon" viewBox="0 0 24 24"><path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11" stroke="#0b7fab" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>'
};

function reportRange(){
  const t=today();
  const days={'30d':30,'3m':90,'6m':180,'1y':365}[ui.reportPreset];
  if (days){
    const d=new Date(t+'T12:00:00'); d.setDate(d.getDate()-days+1);
    return {from:d.toISOString().slice(0,10), to:t};
  }
  if (ui.reportPreset==='custom') return {from:ui.reportFrom||'', to:ui.reportTo||t};
  return {from:'', to:''};
}
function volumeComparisonHtml(volume){
  if (!volume || volume<=0) return '';
  const refs=[
    [25,'🐘','worków cementu'],[300,'🎹','fortepianów'],[500,'🐴','koni'],
    [1500,'🚗','samochodów osobowych'],[6000,'🐘','słoni afrykańskich'],
    [12000,'🚌','autobusów'],[20000,'🚛','załadowanych ciężarówek'],
    [70000,'✈️','samolotów pasażerskich'],[150000,'🐋','płetwali błękitnych']
  ];
  const fmtCount=(n)=> n>=10 ? String(Math.round(n)) : String(Math.round(n*10)/10).replace('.',',');
  const picks=refs.filter(([kg])=>{const n=volume/kg; return n>=0.8 && n<=30;}).slice(-3);
  const chosen=picks.length?picks:[refs[0]];
  const parts=chosen.map(([kg,ico,label])=>`${ico} <b>ok. ${fmtCount(volume/kg)} ${label}</b>`);
  return `<div class="rep-compare">Przerzucone kilogramy to tyle, co ${parts.join(' — albo ')}. Dobra robota!</div>`;
}

function painPanelHtml(c, p, title){
  const zones=(p.zones||[]).map(zoneLabel);
  return `<div class="pain-panel"><h4>${title}</h4><div class="pain-date">${fmtDate(p.date)}</div>
    <div class="pain-figs">
      <figure>${bodyDiagram('front',p.zones||[],false,c.sex)}<figcaption>Przód</figcaption></figure>
      <figure>${bodyDiagram('back',p.zones||[],false,c.sex)}<figcaption>Tył</figcaption></figure>
    </div>
    <div class="pain-vas">VAS ${fmt(p.vas,0)}/10</div>
    <div class="pain-zones">${zones.length?zones.map(esc).join(', '):'Bez zaznaczonych stref'}</div></div>`;
}
function painCompareHtml(c, pain){
  if(!pain.length) return '<p>Brak wpisów bólowych w wybranym okresie.</p>';
  const first=pain[0], last=pain[pain.length-1];
  if(pain.length===1 || first===last){
    return `<div class="pain-compare" style="grid-template-columns:1fr">${painPanelHtml(c,last,'Aktualnie')}</div>
      <p class="pain-diff">Brak wcześniejszego wpisu bólowego w wybranym okresie, więc nie ma jeszcze porównania „przed / po”.</p>`;
  }
  const fz=new Set(first.zones||[]), lz=new Set(last.zones||[]);
  const gone=[...fz].filter((z)=>!lz.has(z)).map(zoneLabel);
  const added=[...lz].filter((z)=>!fz.has(z)).map(zoneLabel);
  const stayed=[...lz].filter((z)=>fz.has(z)).map(zoneLabel);
  const dv=(Number(last.vas)||0)-(Number(first.vas)||0);
  const cls=dv<0?'good':dv>0?'bad':'';
  const verdict=dv<0?`poprawa o ${Math.abs(dv)}`:dv>0?`pogorszenie o ${dv}`:'bez zmian';
  const list=(arr)=>arr.length?arr.map(esc).join(', '):'—';
  return `<div class="pain-compare">${painPanelHtml(c,first,'Przed')}${painPanelHtml(c,last,'Po / aktualnie')}</div>
    <div class="pain-diff ${cls}"><span class="vas-change">VAS: ${fmt(first.vas,0)} → ${fmt(last.vas,0)} (${verdict})</span><br>
    Strefy, które zniknęły: <b>${list(gone)}</b><br>
    Strefy nowe: <b>${list(added)}</b><br>
    Strefy bez zmian: <b>${list(stayed)}</b></div>`;
}
function reportHtml(c){
  const range=reportRange();
  const inRange=(date)=> (!range.from || date>=range.from) && (!range.to || date<=range.to);
  const ms=clientMeasurements(c.id).filter((m)=>inRange(m.date)), first=ms[0], last=ms[ms.length-1];
  const pain=clientPain(c.id).filter((p)=>inRange(p.date)), lastPain=pain[pain.length-1], firstPain=pain[0];
  const sessions=clientSessions(c.id).filter((s)=>s.status==='done' && inRange(s.date));
  const tests=clientTests(c.id).filter((t)=>inRange(t.date));
  const totalVolume=sessions.reduce((sum,s)=>sum+sessionVolume(s),0);
  const massChange=(first&&last&&first!==last&&first.weight!==null&&last.weight!==null)?last.weight-first.weight:null;
  const periodLabel=range.from||range.to?`okres: ${range.from?fmtDate(range.from):'…'} – ${range.to?fmtDate(range.to):'…'}`:'cały okres współpracy';
  const latestTests={}; tests.forEach((t)=>latestTests[t.testId]=t);
  const progMap={};
  sessions.forEach((s)=>(s.exercises||[]).forEach((e)=>{
    const w=Number(e.weight)||0; if(!w) return;
    if(!progMap[e.exerciseId]) progMap[e.exerciseId]={name:e.name,first:w,last:w,max:w};
    progMap[e.exerciseId].last=w; progMap[e.exerciseId].max=Math.max(progMap[e.exerciseId].max,w);
  }));
  const change=(k)=>first&&last&&first!==last?diffHtml(last[k],first[k],'',k==='weight'||k==='waist'||k==='belt'||k==='hips'): '—';
  return `<div class="report">
    <div class="rep-head"><div><h1>MedPro2.0</h1><div class="muted">Raport postępów podopiecznego</div></div>
      <div style="text-align:right"><b>${esc(c.name)}</b><br><span class="muted">${esc(c.goal||'')}</span><br>
      <span class="muted small">Wygenerowano: ${fmtDate(today())} • ${periodLabel}</span></div></div>
    <div class="rep-grid">
      <div class="rep-stat">${REP_ICONS.scale}<b>${last?fmt(last.weight)+' kg':'—'}</b>Masa ciała</div>
      <div class="rep-stat">${REP_ICONS.ruler}<b>${massChange===null?'—':(massChange>0?'+':'')+fmt(massChange)+' kg'}</b>Zmiana masy w okresie</div>
      <div class="rep-stat">${REP_ICONS.dumbbell}<b>${sessions.length}</b>Treningów w okresie</div>
      <div class="rep-stat">${REP_ICONS.pulse}<b>${fmt(totalVolume,0)} kg</b>Przerzuconych kilogramów</div>
    </div>
    ${volumeComparisonHtml(totalVolume)}
    <h3>Masa ciała w czasie</h3>
    <div class="chart">${lineChart(ms.map((m)=>({x:fmtDate(m.date).slice(0,5),y:m.weight})),'kg')}</div>
    <h3>Pomiary i zmiany obwodów</h3>
    ${last?`<div class="table-wrap"><table><tr><th>Parametr</th><th>Początek</th><th>Aktualnie</th><th>Zmiana</th></tr>
      ${MEAS_FIELDS.map(([k,label,unit])=>`<tr><td>${label}</td><td>${first?fmt(first[k]):'—'} ${unit}</td><td><b>${fmt(last[k])} ${unit}</b></td><td>${change(k)}</td></tr>`).join('')}
      </table></div>`:'<p>Brak pomiarów.</p>'}
    <h3>Ból – przed i po (diagram VAS)</h3>
    ${painCompareHtml(c,pain)}
    ${first&&last&&first!==last?`<p class="small">Zmiany obwodów: klatka ${change('chest')}, talia ${change('waist')}, biodra ${change('hips')}, udo L ${change('thighL')}, ramię L ${change('armL')} (cm).</p>`:''}
    <h3>Progresja ciężarów</h3>
    ${Object.values(progMap).length?`<div class="table-wrap"><table><tr><th>Ćwiczenie</th><th>Początek</th><th>Aktualnie</th><th>Maks.</th><th>Zmiana</th></tr>
      ${Object.values(progMap).map((p)=>`<tr><td>${esc(p.name)}</td><td>${fmt(p.first)} kg</td><td><b>${fmt(p.last)} kg</b></td><td>${fmt(p.max)} kg</td><td>${diffHtml(p.last,p.first,'kg')}</td></tr>`).join('')}</table></div>`:'<p>Brak danych treningowych z ciężarem.</p>'}
    <h3>Najnowsze wyniki testów</h3>
    ${Object.values(latestTests).length?`<div class="table-wrap"><table><tr><th>Test</th><th>Wynik</th><th>Data</th></tr>
      ${Object.values(latestTests).map((t)=>{const d=TESTS.find((x)=>x.id===t.testId);return `<tr><td>${esc(d?d.name:t.testId)}</td><td><b>${testValueLabel(t.testId,t)}</b></td><td>${fmtDate(t.date)}</td></tr>`;}).join('')}</table></div>`:'<p>Brak wyników testów.</p>'}
    <h3>Wnioski i uwagi trenera</h3>
    <p>${esc(c.reportNotes||'—')}</p>
    <p class="muted small">Raport wygenerowany w MedPro2.0.</p>
  </div>`;
}
function tabReport(c){
  const presets=[['30d','30 dni'],['3m','3 mies.'],['6m','6 mies.'],['1y','Rok'],['all','Całość'],['custom','Własny okres']];
  return `<div class="card"><div class="title">Okres raportu</div>
    <div class="tabs">${presets.map(([k,l])=>`<button class="tab ${ui.reportPreset===k?'active':''}" onclick="App.setReportPreset('${k}')">${l}</button>`).join('')}</div>
    ${ui.reportPreset==='custom'?`<div class="form-grid">
      <label>Od<input type="date" value="${ui.reportFrom}" onchange="App.setReportDate('from',this.value)"></label>
      <label>Do<input type="date" value="${ui.reportTo}" onchange="App.setReportDate('to',this.value)"></label></div>`:''}
    <p class="hint">Kafelki, wykres, pomiary i progresja liczą się tylko z wybranego okresu.</p></div>
  <div class="actions"><button class="btn" onclick="App.printReport('${c.id}')">Pobierz / drukuj PDF</button>
  <button class="btn secondary" onclick="App.downloadReportHtml('${c.id}')">Pobierz raport jako plik HTML</button></div>
  <p class="sub">Podgląd raportu. Po kliknięciu wybierz „Zapisz jako PDF” w oknie drukowania telefonu/przeglądarki.
  Jeśli drukowanie nie działa (np. w aplikacji APK), pobierz raport jako plik HTML i otwórz go w przeglądarce.</p>
  <div class="card"><label for="reportNotes">Wnioski i uwagi do raportu</label>
    <textarea id="reportNotes" placeholder="Podsumowanie okresu, zalecenia, plan na kolejne tygodnie…">${esc(c.reportNotes||'')}</textarea>
    <div class="actions"><button class="btn secondary" onclick="App.saveReportNotes('${c.id}')">Zapisz wnioski</button></div></div>
  <div class="card">${reportHtml(c)}</div>`;
}
let currentPrintTitle='MedPro2.0';
function printDocument(title){
  const t=title||currentPrintTitle||'MedPro2.0';
  if(window.AndroidPrint && typeof AndroidPrint.printPage==='function'){
    AndroidPrint.printPage(t);
  } else {
    window.print();
  }
}
function printReport(cid){
  const c=clientById(cid); if(!c) return;
  document.getElementById('printArea').innerHTML=reportHtml(c);
  currentPrintTitle='Raport – '+c.name;
  setTimeout(()=>printDocument(currentPrintTitle),60);
}
function standaloneHtml(title, bodyHtml){
  return `<!DOCTYPE html><html lang="pl"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><style>
body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#0d2b3a;margin:24px;line-height:1.5}
.report h1{color:#064a68;margin:0}
.rep-head{display:flex;justify-content:space-between;gap:16px;border-bottom:3px solid #0b7fab;padding-bottom:12px;margin-bottom:14px}
.rep-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:12px 0}
.rep-stat{border:1px solid #d3e6ee;border-radius:12px;padding:10px;background:#f4fafc}
.rep-stat b{display:block;font-size:1.25rem;color:#064a68}
.rep-compare{border:1px solid #d3e6ee;border-radius:12px;padding:12px;background:#eef7fb;margin:0 0 12px}
.icon{width:20px;height:20px;vertical-align:-4px;fill:#0b7fab}
table{width:100%;border-collapse:collapse;font-size:.9rem}
th,td{padding:9px 8px;border-bottom:1px solid #d3e6ee;text-align:left;vertical-align:top}
th{color:#064a68;background:#e6f5fb}
.table-wrap{overflow-x:auto;border:1px solid #d3e6ee;border-radius:14px}
.body-diagram{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.body-box{border:1px solid #c3e6f4;border-radius:18px;padding:10px;text-align:center}
.body-box svg{width:100%;max-width:230px;height:auto}
.zone-dot circle{fill:rgba(192,57,43,0);stroke:rgba(11,127,171,.35);stroke-width:1.4}.zone-dot.selected circle{fill:rgba(192,57,43,.85);stroke:#7e1d12;stroke-width:2}
.pain-compare{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:10px 0}
.pain-panel{border:1px solid #c3e6f4;border-radius:16px;padding:12px;background:#fbfdff;text-align:center;min-width:0}
.pain-panel h4{margin:0 0 2px;font-size:1.1rem;color:#064a68}.pain-date{color:#456273;font-weight:700}
.pain-figs{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pain-figs figure{margin:6px 0 0}
.pain-figs figcaption{font-weight:700;color:#456273}.pain-figs svg{width:100%;max-width:170px;height:auto}
.pain-vas{font-size:1.6rem;font-weight:900;color:#b02a1e;margin:8px 0 2px}
.pain-zones{font-size:1rem;font-weight:700;line-height:1.45}
.pain-diff{border-radius:14px;padding:12px 14px;font-size:1.05rem;line-height:1.55;margin:0 0 12px;border:1px solid #d3e6ee;background:#f4fafc}
.pain-diff.good{border-color:#9fd8bf;background:#e9f7f0}.pain-diff.bad{border-color:#f0b3ab;background:#fdf0ee}
.vas-change{font-size:1.25rem;font-weight:900}
@media(max-width:640px){.pain-compare{grid-template-columns:1fr}}
@media print{.pain-compare{grid-template-columns:1fr 1fr}.pain-vas{font-size:18pt}.pain-zones,.pain-diff{font-size:11.5pt}}
.chart svg{width:100%;height:auto}
.badge{display:inline-block;background:#e6f5fb;color:#064a68;border:1px solid #c3e6f4;border-radius:999px;padding:2px 9px;font-size:.74rem;font-weight:700;margin:2px 3px 2px 0}
.muted{color:#456273}.small{font-size:.85rem}
.up{color:#0d6e4f;font-weight:800}.down{color:#b02a1e;font-weight:800}.flat{color:#456273;font-weight:700}
.wc-ex{display:flex;gap:14px;border:1px solid #d3e6ee;border-radius:14px;padding:12px;margin-bottom:12px}
.wc-thumb{flex:none;width:110px;height:110px;border:1px solid #c3e6f4;border-radius:12px;overflow:hidden}
.wc-thumb svg,.wc-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.wc-name{font-weight:800;font-size:1.05rem;color:#064a68}
.wc-dose{font-weight:700;margin:3px 0 6px}
.wc-tech{margin:4px 0;font-size:.92rem}
.wc-notes{margin:8px 0 0;color:#456273;font-size:.9rem}
@media print{body{margin:0}@page{margin:10mm}}
</style></head><body>${bodyHtml}</body></html>`;
}
function downloadPrintHtml(title, filename){
  const area=document.getElementById('printArea');
  if(!area || !area.innerHTML.trim()){ toast('Najpierw otwórz raport lub kartę treningową'); return; }
  const blob=new Blob([standaloneHtml(title, area.innerHTML)],{type:'text/html;charset=utf-8'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  toast('Pobrano plik HTML');
}
function downloadReportHtml(cid){
  const c=clientById(cid); if(!c) return;
  document.getElementById('printArea').innerHTML=reportHtml(c);
  currentPrintTitle='Raport – '+c.name;
  const slug=c.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/ł/g,'l').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'podopieczny';
  downloadPrintHtml(currentPrintTitle, `raport-${slug}-${today()}.html`);
}
function saveReportNotes(cid){
  clientById(cid).reportNotes=document.getElementById('reportNotes').value.trim();
  saveDb(); render(); toast('Zapisano wnioski do raportu');
}

/* ---------- Automatyczny szyfrowany backup (GitHub, osobne prywatne repo) ----------
   Ustawienia backupu (w tym token i ewentualnie zapamiętane hasło) trzymane są
   w OSOBNYM kluczu localStorage, poza bazą pacjentów. Dzięki temu nie trafiają
   do eksportu JSON ani do zaszyfrowanego backupu, a zapis ustawień/statusu
   nie wywołuje kolejnego backupu danych. */
const BACKUP_CFG_KEY = 'medpro2_backup_cfg_v1';
const BACKUP_DEBOUNCE_MS = 25000;
const BACKUP_PBKDF2_ITERATIONS = 310000;
let backupSessionPassword = '';
let backupTimer = null;
let backupInProgress = false;
let backupDirtyDuring = false;
let suppressAutoBackup = false;
let syncTimer = null;
let lastSyncAttemptAt = 0;

function defaultBackupCfg(){
  return { owner:'rafal7d-ui', repo:'medfile2.0bazapacj', branch:'main',
    path:'backup/medpro2-backup.enc.json', token:'', auto:false, sync:true, rememberPassword:false,
    password:'', lastSha:'', lastKnownRemoteSha:'', lastSuccessAt:'', lastSyncAt:'',
    lastUploadedAt:'', lastDownloadedAt:'', lastLocalChangeAt:'', localDirty:false,
    conflictRemoteSha:'', conflictRemoteCreatedAt:'', conflictNotifiedSha:'',
    lastError:'', lastCheckAt:'', lastCheckMsg:'', pending:false, conflict:false };
}
function loadBackupCfg(){
  try {
    const raw = localStorage.getItem(BACKUP_CFG_KEY);
    if (raw) {
      const cfg = Object.assign(defaultBackupCfg(), JSON.parse(raw));
      if (!cfg.lastKnownRemoteSha && cfg.lastSha) cfg.lastKnownRemoteSha = cfg.lastSha;
      if (!cfg.lastSha && cfg.lastKnownRemoteSha) cfg.lastSha = cfg.lastKnownRemoteSha;
      return cfg;
    }
  } catch(e) {}
  return defaultBackupCfg();
}
function saveBackupCfg(cfg){
  try { localStorage.setItem(BACKUP_CFG_KEY, JSON.stringify(cfg)); } catch(e) {}
}
function backupPassword(cfg){ return backupSessionPassword || cfg.password || ''; }
function syncEnabled(cfg){ return !!(cfg && cfg.auto && cfg.sync !== false); }
function isDbEmpty(data){
  data = data || db;
  return Object.keys(emptyDb()).every((key) => !Array.isArray(data[key]) || data[key].length === 0);
}
function markLocalDirty(){
  try {
    const cfg = loadBackupCfg();
    cfg.localDirty = true;
    cfg.pending = true;
    cfg.lastLocalChangeAt = new Date().toISOString();
    saveBackupCfg(cfg);
  } catch(e) {}
}
function fmtDateTime(iso){
  if (!iso) return '—';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleString('pl-PL');
}
function backupStatusHtml(cfg){
  cfg = cfg || loadBackupCfg();
  const parts = [];
  const state = cfg.conflict
    ? '<span class="badge bad">Konflikt — wybierz wersję poniżej</span>'
    : (cfg.localDirty ? '<span class="badge warn">Niewysłane zmiany na tym urządzeniu</span>'
      : (cfg.pending ? '<span class="badge warn">Oczekuje na synchronizację</span>'
        : '<span class="badge good">Zsynchronizowane</span>'));
  parts.push(`<dt>Stan synchronizacji</dt><dd>${state}</dd>`);
  parts.push(`<dt>Ostatnia synchronizacja</dt><dd>${esc(fmtDateTime(cfg.lastSyncAt || cfg.lastSuccessAt))}</dd>`);
  parts.push(`<dt>Ostatnie wysłanie z tego urządzenia</dt><dd>${esc(fmtDateTime(cfg.lastUploadedAt || cfg.lastSuccessAt))}</dd>`);
  parts.push(`<dt>Ostatnie pobranie na to urządzenie</dt><dd>${esc(fmtDateTime(cfg.lastDownloadedAt))}</dd>`);
  if (cfg.lastLocalChangeAt) parts.push(`<dt>Ostatnia zmiana na tym urządzeniu</dt><dd>${esc(fmtDateTime(cfg.lastLocalChangeAt))}</dd>`);
  if (cfg.lastCheckAt) parts.push(`<dt>Ostatnie sprawdzenie połączenia</dt><dd>${esc(fmtDateTime(cfg.lastCheckAt))}${cfg.lastCheckMsg ? ' – ' + esc(cfg.lastCheckMsg) : ''}</dd>`);
  if (cfg.lastError) parts.push(`<dt>Ostatni błąd</dt><dd class="status-error">${esc(cfg.lastError)}</dd>`);
  let html = `<dl class="kv">${parts.join('')}</dl>`;
  if (cfg.conflict) {
    html += `<div class="warn-box" style="margin-top:12px">
      <strong>Konflikt synchronizacji.</strong> Dane zmieniły się na obu urządzeniach (albo to urządzenie
      nie było jeszcze synchronizowane). Nic nie zostało nadpisane automatycznie.
      Wersja na GitHubie: <strong>${esc(fmtDateTime(cfg.conflictRemoteCreatedAt))}</strong>;
      ostatnia zmiana na tym urządzeniu: <strong>${esc(fmtDateTime(cfg.lastLocalChangeAt))}</strong>.
      Wybierz, która wersja ma zostać — druga zostanie zastąpiona (wcześniejsze wersje pliku
      nadal są w historii commitów prywatnego repo).</div>
      <div class="actions">
        <button type="button" class="btn secondary" onclick="App.resolveSyncConflict('remote')">Pobierz wersję z GitHuba (nadpisz to urządzenie)</button>
        <button type="button" class="btn" onclick="App.resolveSyncConflict('local')">Wyślij wersję z tego urządzenia (nadpisz GitHub)</button>
      </div>`;
  }
  return html;
}
function updateBackupStatusUi(){
  const el = document.getElementById('backupStatus');
  if (el) el.innerHTML = backupStatusHtml();
}
function backupSectionHtml(){
  const cfg = loadBackupCfg();
  const hasPassword = !!backupPassword(cfg);
  return plainSection('settings-backup','Backup i synchronizacja PC ↔ telefon (GitHub)',`
  <div class="card">
    <div class="warn-box">
      <strong>Jedna aplikacja na telefon i PC.</strong> Na telefonie zobaczysz układ mobilny z dolną
      nawigacją, na komputerze układ desktopowy z menu bocznym — dane są te same, bo synchronizują się
      przez zaszyfrowany plik backupu. Wpisz ten sam token i to samo hasło na obu urządzeniach.<br>
      <strong>Bezpieczeństwo danych pacjentów.</strong>
      Backup trafia wyłącznie w formie zaszyfrowanej (AES-GCM, hasło znasz tylko Ty) do
      <strong>osobnego, prywatnego</strong> repozytorium GitHub — nigdy do publicznego repozytorium z kodem aplikacji.
      Aplikacja przed zapisem sprawdza, czy repozytorium jest prywatne, i wstrzymuje backup, jeśli nie jest.
      Token ma być <strong>fine-grained</strong>, tylko do tego jednego repozytorium, z uprawnieniem
      <strong>Contents: Read and write</strong> i ustawioną datą ważności.
      Hasła szyfrowania <strong>nie da się odzyskać</strong> — jego utrata oznacza brak możliwości przywrócenia backupu.
    </div>
    <div class="form-grid">
      <div><label for="bkOwner">Właściciel repozytorium</label>
        <input id="bkOwner" value="${esc(cfg.owner)}" autocomplete="off" autocapitalize="none"></div>
      <div><label for="bkRepo">Repozytorium (prywatne)</label>
        <input id="bkRepo" value="${esc(cfg.repo)}" autocomplete="off" autocapitalize="none"></div>
      <div><label for="bkBranch">Gałąź</label>
        <input id="bkBranch" value="${esc(cfg.branch)}" autocomplete="off" autocapitalize="none"></div>
      <div><label for="bkPath">Ścieżka pliku backupu</label>
        <input id="bkPath" value="${esc(cfg.path)}" autocomplete="off" autocapitalize="none"></div>
    </div>
    <label for="bkToken">Token GitHub (fine-grained)</label>
    <input id="bkToken" type="password" autocomplete="off" autocapitalize="none"
      placeholder="${cfg.token ? 'Token zapisany na tym urządzeniu — wpisz nowy, aby go zmienić' : 'Wklej token z uprawnieniem Contents: Read and write'}">
    <p class="hint">Token zapisuje się tylko w pamięci tego urządzenia (localStorage). Nie trafia do eksportu JSON ani do backupu.
      Kto ma odblokowany telefon, może go odczytać — ustaw blokadę ekranu i datę ważności tokena.</p>
    <div class="actions">
      <button type="button" class="btn danger small" onclick="App.removeBackupToken()">Usuń token z urządzenia</button>
    </div>
    <label for="bkPassword">Hasło szyfrowania backupu</label>
    <input id="bkPassword" type="password" autocomplete="new-password"
      placeholder="${hasPassword ? 'Hasło ustawione — wpisz nowe, aby je zmienić' : 'Ustaw silne hasło, którego nie zapomnisz'}">
    <p class="hint">Domyślnie hasło trzymane jest tylko w pamięci bieżącej sesji aplikacji — po jej zamknięciu
      synchronizacja poczeka, aż wpiszesz je ponownie.</p>
    <label class="checkline"><input type="checkbox" id="bkRemember" ${cfg.rememberPassword ? 'checked' : ''}>
      <span>Zapamiętaj hasło na tym urządzeniu
      <span class="muted small">(wygodniej: backup działa też po restarcie aplikacji, ale hasło zapisze się w localStorage telefonu — tylko przy włączonej blokadzie ekranu)</span></span></label>
    <label class="checkline"><input type="checkbox" id="bkAuto" ${cfg.auto ? 'checked' : ''}>
      <span>Automatyczny backup po zmianie danych
      <span class="muted small">(ok. 25 s po ostatniej zmianie; offline wyśle się po powrocie połączenia)</span></span></label>
    <label class="checkline"><input type="checkbox" id="bkSync" ${cfg.sync !== false ? 'checked' : ''}>
      <span>Synchronizuj automatycznie między urządzeniami
      <span class="muted small">(pobiera nowsze dane z drugiego urządzenia przy starcie, po powrocie do karty,
      po odzyskaniu internetu i co ok. 60 s; przy konflikcie zapyta, którą wersję zachować.
      To synchronizacja przez zaszyfrowany plik, nie edycja jednoczesna — najlepiej nie zmieniaj
      tych samych danych równocześnie na PC i telefonie)</span></span></label>
    <div class="actions">
      <button type="button" class="btn" onclick="App.syncNow()">Synchronizuj teraz</button>
      <button type="button" class="btn secondary" onclick="App.saveBackupSettings()">Zapisz ustawienia</button>
      <button type="button" class="btn secondary" onclick="App.backupNow()">Backup teraz (wyślij)</button>
    </div>
    <div class="actions">
      <button type="button" class="btn secondary" onclick="App.restoreBackup()">Przywróć z GitHuba</button>
      <button type="button" class="btn secondary" onclick="App.checkBackupConnection()">Sprawdź połączenie</button>
    </div>
    <div id="backupStatus">${backupStatusHtml(cfg)}</div>
  </div>`,true);
}
function collectBackupForm(){
  const cfg = loadBackupCfg();
  const get = (id) => document.getElementById(id);
  if (!get('bkOwner')) return cfg;
  cfg.owner = get('bkOwner').value.trim();
  cfg.repo = get('bkRepo').value.trim();
  cfg.branch = get('bkBranch').value.trim() || 'main';
  cfg.path = get('bkPath').value.trim().replace(/^\/+/, '');
  const token = get('bkToken').value.trim();
  if (token) cfg.token = token;
  const password = get('bkPassword').value;
  if (password) backupSessionPassword = password;
  cfg.rememberPassword = !!get('bkRemember').checked;
  cfg.password = (cfg.rememberPassword && backupSessionPassword) ? backupSessionPassword : '';
  cfg.auto = !!get('bkAuto').checked;
  if (get('bkSync')) cfg.sync = !!get('bkSync').checked;
  saveBackupCfg(cfg);
  return cfg;
}
function validateBackupCfg(cfg, opts){
  opts = opts || {};
  if (!cfg.owner || !cfg.repo) throw new Error('Uzupełnij właściciela i nazwę prywatnego repozytorium backupu.');
  if (!cfg.branch) throw new Error('Uzupełnij gałąź repozytorium backupu.');
  if (!cfg.path) throw new Error('Uzupełnij ścieżkę pliku backupu.');
  if (opts.needToken && !cfg.token) throw new Error('Brak tokena GitHub. Wklej fine-grained token tylko do repozytorium backupu (Contents: Read and write).');
  if (opts.needPassword && !backupPassword(cfg)) throw new Error('Brak hasła szyfrowania. Wpisz hasło w sekcji backupu — bez niego nie da się zaszyfrować ani odszyfrować danych.');
}
function validateDbShape(data){
  if (!data || typeof data !== 'object' || Array.isArray(data) || !Array.isArray(data.clients)) {
    throw new Error('Plik nie zawiera prawidłowej bazy MedPro2.0.');
  }
  const out = emptyDb();
  for (const key of Object.keys(out)) {
    if (data[key] === undefined) continue;
    if (!Array.isArray(data[key])) throw new Error('Plik nie zawiera prawidłowej bazy MedPro2.0.');
    out[key] = data[key];
  }
  out.customExercises = out.customExercises.map((e)=>{
    if (!e || typeof e !== 'object') return e;
    if (e.photo !== undefined && !(typeof e.photo === 'string' && e.photo.startsWith('data:image/'))) {
      const copy = {...e}; delete copy.photo; return copy;
    }
    return e;
  });
  return out;
}
/* --- Kodowanie base64 / UTF-8 --- */
function bytesToB64(bytes){
  let bin = '';
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
  }
  return btoa(bin);
}
function b64ToBytes(b64){
  const bin = atob(String(b64 || '').replace(/\s+/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}
function utf8ToB64(text){ return bytesToB64(new TextEncoder().encode(text)); }
function b64ToUtf8(b64){ return new TextDecoder().decode(b64ToBytes(b64)); }
/* --- Szyfrowanie WebCrypto: PBKDF2-HMAC-SHA-256 + AES-GCM-256 --- */
async function deriveBackupKey(password, salt, iterations){
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name:'PBKDF2', hash:'SHA-256', salt, iterations },
    material, { name:'AES-GCM', length:256 }, false, ['encrypt','decrypt']);
}
async function encryptBackupData(data, password){
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveBackupKey(password, salt, BACKUP_PBKDF2_ITERATIONS);
  const plaintext = new TextEncoder().encode(JSON.stringify(data));
  const ciphertext = new Uint8Array(await crypto.subtle.encrypt({ name:'AES-GCM', iv }, key, plaintext));
  return {
    app:'MedPro2.0', kind:'encrypted-backup', version:1,
    createdAt:new Date().toISOString(),
    kdf:{ name:'PBKDF2', hash:'SHA-256', iterations:BACKUP_PBKDF2_ITERATIONS, salt:bytesToB64(salt) },
    cipher:{ name:'AES-GCM', iv:bytesToB64(iv) },
    ciphertext:bytesToB64(ciphertext)
  };
}
async function decryptBackupEnvelope(envelope, password){
  if (!envelope || envelope.app !== 'MedPro2.0' || envelope.kind !== 'encrypted-backup' ||
      !envelope.kdf || !envelope.cipher || !envelope.ciphertext) {
    throw new Error('Plik na GitHubie nie jest zaszyfrowanym backupem MedPro2.0.');
  }
  const iterations = Number(envelope.kdf.iterations);
  if (!Number.isFinite(iterations) || iterations < 100000) {
    throw new Error('Plik backupu ma nieprawidłowe parametry szyfrowania.');
  }
  let plaintext;
  try {
    const key = await deriveBackupKey(password, b64ToBytes(envelope.kdf.salt), iterations);
    plaintext = await crypto.subtle.decrypt(
      { name:'AES-GCM', iv:b64ToBytes(envelope.cipher.iv) }, key, b64ToBytes(envelope.ciphertext));
  } catch(e) {
    throw new Error('Nie udało się odszyfrować backupu. Sprawdź hasło szyfrowania — dane na urządzeniu nie zostały zmienione.');
  }
  try { return JSON.parse(new TextDecoder().decode(plaintext)); }
  catch(e) { throw new Error('Odszyfrowany backup jest uszkodzony (nieprawidłowy JSON). Dane na urządzeniu nie zostały zmienione.'); }
}
/* --- GitHub Contents API --- */
function githubRepoUrl(cfg){
  return `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`;
}
function githubContentsUrl(cfg){
  const path = cfg.path.split('/').map(encodeURIComponent).join('/');
  return `${githubRepoUrl(cfg)}/contents/${path}?ref=${encodeURIComponent(cfg.branch)}`;
}
function githubErrorMessage(status){
  if (status === 401) return 'GitHub odrzucił token (401). Token jest nieprawidłowy, wygasł albo został unieważniony — utwórz nowy fine-grained token tylko do repozytorium backupu.';
  if (status === 403) return 'Brak uprawnień do repozytorium backupu (403). Sprawdź, czy token obejmuje to repo i ma uprawnienie Contents: Read and write (możliwy też limit zapytań GitHuba).';
  if (status === 404) return 'Nie znaleziono repozytorium, gałęzi albo pliku backupu (404) lub token nie ma do nich dostępu. Sprawdź nazwę repozytorium i zakres tokena.';
  if (status === 409) return 'Konflikt wersji pliku backupu na GitHubie (409). Plik zmienił się w międzyczasie — spróbuj ponownie albo wymuś backup ręcznie.';
  if (status === 422) return 'GitHub odrzucił zapis backupu (422). Sprawdź gałąź, ścieżkę pliku i czy repozytorium nie jest puste bez gałęzi main.';
  return `Błąd GitHub API (${status}). Spróbuj ponownie za chwilę.`;
}
async function githubRequest(cfg, url, options){
  options = options || {};
  let res;
  try {
    res = await fetch(url, {
      method: options.method || 'GET',
      headers: {
        'Authorization': `Bearer ${cfg.token}`,
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(options.body ? { 'Content-Type':'application/json' } : {})
      },
      body: options.body ? JSON.stringify(options.body) : undefined
    });
  } catch(e) {
    throw new Error('Brak połączenia z GitHubem. Backup poczeka i spróbuje ponownie po powrocie internetu.');
  }
  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch(e) {}
  if (!res.ok) {
    const err = new Error(githubErrorMessage(res.status));
    err.status = res.status;
    throw err;
  }
  return json;
}
async function assertBackupRepoPrivate(cfg){
  const repo = await githubRequest(cfg, githubRepoUrl(cfg));
  if (!repo || repo.private !== true) {
    throw new Error(`Repozytorium ${cfg.owner}/${cfg.repo} nie jest prywatne. Backup wstrzymany — dane pacjentów mogą trafiać wyłącznie do osobnego prywatnego repozytorium.`);
  }
  return repo;
}
async function fetchRemoteBackupFile(cfg){
  let file;
  try { file = await githubRequest(cfg, githubContentsUrl(cfg)); }
  catch(e) { if (e.status === 404) return null; throw e; }
  if (!file || !file.sha || typeof file.content !== 'string') {
    throw new Error('GitHub zwrócił nieprawidłową odpowiedź dla pliku backupu.');
  }
  let envelope;
  try { envelope = JSON.parse(b64ToUtf8(file.content)); }
  catch(e) { throw new Error('Plik backupu na GitHubie jest uszkodzony (nieprawidłowy JSON).'); }
  return { sha:file.sha, envelope };
}
async function uploadBackupData(cfg, remote, opts){
  opts = opts || {};
  const seqAtStart = localChangeSeq;
  const envelope = await encryptBackupData(JSON.parse(JSON.stringify(db)), backupPassword(cfg));
  const body = {
    message: `MedPro2.0 encrypted backup ${envelope.createdAt}`,
    content: utf8ToB64(JSON.stringify(envelope, null, 2)),
    branch: cfg.branch
  };
  if (remote && remote.sha) body.sha = remote.sha;
  const result = await githubRequest(cfg, githubContentsUrl(cfg).split('?')[0], { method:'PUT', body });
  const now = new Date().toISOString();
  cfg.lastSha = (result && result.content && result.content.sha) || '';
  cfg.lastKnownRemoteSha = cfg.lastSha;
  cfg.lastSuccessAt = now;
  cfg.lastUploadedAt = now;
  cfg.lastSyncAt = now;
  cfg.conflict = false; cfg.conflictRemoteSha = ''; cfg.conflictRemoteCreatedAt = ''; cfg.conflictNotifiedSha = '';
  cfg.lastError = '';
  if (localChangeSeq !== seqAtStart) {
    cfg.localDirty = true; cfg.pending = true;
    saveBackupCfg(cfg); updateBackupStatusUi();
    scheduleAutoBackup(5000);
  } else {
    cfg.localDirty = false; cfg.pending = false;
    saveBackupCfg(cfg); updateBackupStatusUi();
  }
  if (opts.toast) toast(opts.toast);
  return true;
}
async function downloadBackupData(cfg, remote, opts){
  opts = opts || {};
  const seqAtStart = localChangeSeq;
  const data = validateDbShape(await decryptBackupEnvelope(remote.envelope, backupPassword(cfg)));
  if (localChangeSeq !== seqAtStart && !opts.force) {
    cfg.conflict = true; cfg.pending = true;
    cfg.conflictRemoteSha = remote.sha;
    cfg.conflictRemoteCreatedAt = remote.envelope.createdAt || '';
    cfg.lastError = 'Konflikt synchronizacji: dane zmieniły się na tym urządzeniu podczas pobierania. Wybierz wersję w sekcji backupu.';
    saveBackupCfg(cfg); updateBackupStatusUi();
    return false;
  }
  suppressAutoBackup = true;
  db = data;
  saveDb({ fromSync:true });
  suppressAutoBackup = false;
  const now = new Date().toISOString();
  cfg.lastSha = remote.sha;
  cfg.lastKnownRemoteSha = remote.sha;
  cfg.lastDownloadedAt = now;
  cfg.lastSyncAt = now;
  cfg.localDirty = false; cfg.pending = false;
  cfg.conflict = false; cfg.conflictRemoteSha = ''; cfg.conflictRemoteCreatedAt = ''; cfg.conflictNotifiedSha = '';
  cfg.lastError = '';
  saveBackupCfg(cfg);
  render();
  if (opts.toast) toast(opts.toast);
  return true;
}
function setSyncConflict(cfg, remote, manual){
  cfg.conflict = true; cfg.pending = true;
  cfg.conflictRemoteSha = remote ? remote.sha : '';
  cfg.conflictRemoteCreatedAt = remote && remote.envelope ? (remote.envelope.createdAt || '') : '';
  cfg.lastError = 'Konflikt synchronizacji: wersja na GitHubie różni się od danych na tym urządzeniu i są niewysłane zmiany. Nic nie nadpisano — wybierz wersję w ustawieniach (koło zębate), sekcja „Backup i synchronizacja”.';
  const firstNotice = cfg.conflictNotifiedSha !== cfg.conflictRemoteSha;
  cfg.conflictNotifiedSha = cfg.conflictRemoteSha;
  saveBackupCfg(cfg); updateBackupStatusUi();
  if (manual || firstNotice) toast('Konflikt synchronizacji — wybierz wersję w ustawieniach (koło zębate)');
  if (manual && route.view !== 'more') go('more');
  return 'conflict';
}
async function performSync(opts){
  opts = opts || {};
  const manual = !!opts.manual;
  if (backupInProgress) { backupDirtyDuring = true; return false; }
  const cfg = manual ? collectBackupForm() : loadBackupCfg();
  if (!manual && cfg.conflict) return false;
  if (!manual && !syncEnabled(cfg)) {
    if (cfg.auto && cfg.pending) return performBackup({ manual:false });
    return false;
  }
  try { validateBackupCfg(cfg, { needToken:true, needPassword:true }); }
  catch(e) {
    cfg.pending = true; cfg.lastError = e.message; saveBackupCfg(cfg); updateBackupStatusUi();
    if (manual) toast(e.message);
    return false;
  }
  if (!navigator.onLine) {
    cfg.pending = true;
    cfg.lastError = 'Brak połączenia z internetem — synchronizacja poczeka i wykona się po powrocie połączenia.';
    saveBackupCfg(cfg); updateBackupStatusUi();
    if (manual) toast('Offline — synchronizacja wykona się po powrocie połączenia');
    return false;
  }
  backupInProgress = true;
  lastSyncAttemptAt = Date.now();
  try {
    await assertBackupRepoPrivate(cfg);
    const remote = await fetchRemoteBackupFile(cfg);
    if (!remote) {
      await uploadBackupData(cfg, null, { toast: manual ? 'Wysłano dane na GitHub (pierwszy backup)' : '' });
      return 'uploaded';
    }
    const knownSha = cfg.lastKnownRemoteSha || cfg.lastSha || '';
    if (remote.sha === knownSha) {
      if (cfg.localDirty || cfg.pending) {
        await uploadBackupData(cfg, remote, { toast: manual ? 'Wysłano zmiany na GitHub' : '' });
        return 'uploaded';
      }
      cfg.lastSyncAt = new Date().toISOString();
      cfg.conflict = false; cfg.lastError = '';
      saveBackupCfg(cfg); updateBackupStatusUi();
      if (manual) toast('Dane są już zsynchronizowane');
      return 'up-to-date';
    }
    /* Zdalny plik inny niż ostatnio znany na tym urządzeniu. */
    if (isDbEmpty()) {
      const ok = await downloadBackupData(cfg, remote, { toast:'Pobrano dane z GitHuba na to urządzenie' });
      return ok ? 'downloaded' : 'conflict';
    }
    if (!cfg.localDirty && knownSha) {
      const ok = await downloadBackupData(cfg, remote, { toast:'Pobrano nowsze dane z innego urządzenia' });
      return ok ? 'downloaded' : 'conflict';
    }
    return setSyncConflict(cfg, remote, manual);
  } catch(e) {
    cfg.pending = true; cfg.lastError = e.message || 'Nie udało się zsynchronizować danych.';
    saveBackupCfg(cfg); updateBackupStatusUi();
    if (manual) toast(cfg.lastError);
    return false;
  } finally {
    backupInProgress = false;
    if (backupDirtyDuring) { backupDirtyDuring = false; scheduleAutoBackup(5000); }
  }
}
async function resolveSyncConflict(choice){
  const cfg = collectBackupForm();
  try {
    validateBackupCfg(cfg, { needToken:true, needPassword:true });
    if (!navigator.onLine) throw new Error('Brak połączenia z internetem — rozwiązanie konfliktu wymaga GitHuba.');
    const remoteDate = fmtDateTime(cfg.conflictRemoteCreatedAt);
    const localDate = fmtDateTime(cfg.lastLocalChangeAt);
    const question = choice === 'remote'
      ? `Pobrać wersję z GitHuba (${remoteDate}) i nadpisać dane na tym urządzeniu (ostatnia zmiana: ${localDate})?`
      : `Wysłać wersję z tego urządzenia (ostatnia zmiana: ${localDate}) i nadpisać wersję na GitHubie (${remoteDate})?`;
    if (!confirm(question)) { toast('Anulowano — obie wersje bez zmian'); return false; }
    await assertBackupRepoPrivate(cfg);
    const remote = await fetchRemoteBackupFile(cfg);
    if (!remote) throw new Error('W repozytorium backupu nie ma pliku backupu.');
    if (choice === 'remote') {
      const ok = await downloadBackupData(cfg, remote, { force:true, toast:'Pobrano wersję z GitHuba' });
      if (ok) go('dashboard');
      return ok;
    }
    await uploadBackupData(cfg, remote, { toast:'Wysłano wersję z tego urządzenia na GitHub' });
    render();
    return true;
  } catch(e) {
    cfg.lastError = e.message; saveBackupCfg(cfg); updateBackupStatusUi();
    toast(e.message);
    return false;
  }
}
async function performBackup(opts){
  opts = opts || {};
  const manual = !!opts.manual;
  if (backupInProgress) { backupDirtyDuring = true; return false; }
  const cfg = manual ? collectBackupForm() : loadBackupCfg();
  if (!manual && cfg.conflict) return false;
  try { validateBackupCfg(cfg, { needToken:true, needPassword:true }); }
  catch(e) {
    cfg.pending = true; cfg.lastError = e.message; saveBackupCfg(cfg); updateBackupStatusUi();
    if (manual) toast(e.message);
    return false;
  }
  if (!navigator.onLine) {
    cfg.pending = true;
    cfg.lastError = 'Brak połączenia z internetem — backup oczekuje i wyśle się po powrocie połączenia.';
    saveBackupCfg(cfg); updateBackupStatusUi();
    if (manual) toast('Offline — backup wyśle się po powrocie połączenia');
    return false;
  }
  backupInProgress = true;
  try {
    await assertBackupRepoPrivate(cfg);
    const remote = await fetchRemoteBackupFile(cfg);
    const remoteSha = remote ? remote.sha : '';
    const knownSha = cfg.lastKnownRemoteSha || cfg.lastSha || '';
    const conflict = !!remote && !!knownSha && remoteSha !== knownSha;
    if (conflict && !opts.force) {
      if (!manual) return setSyncConflict(cfg, remote, false) === 'conflict' ? false : false;
      if (!confirm('Plik backupu na GitHubie zmienił się od ostatniego backupu z tego urządzenia (np. synchronizacja z PC/telefonu). Nadpisać go danymi z tego urządzenia? Bezpieczniej: anuluj i użyj „Synchronizuj teraz”.')) {
        setSyncConflict(cfg, remote, true);
        toast('Backup anulowany — wybierz wersję w sekcji synchronizacji');
        return false;
      }
    }
    await uploadBackupData(cfg, remote, { toast: manual ? 'Zaszyfrowany backup zapisany na GitHubie' : '' });
    return true;
  } catch(e) {
    cfg.pending = true; cfg.lastError = e.message || 'Nie udało się wykonać backupu.';
    saveBackupCfg(cfg); updateBackupStatusUi();
    if (manual) toast(cfg.lastError);
    return false;
  } finally {
    backupInProgress = false;
    if (backupDirtyDuring) { backupDirtyDuring = false; scheduleAutoBackup(5000); }
  }
}
function scheduleAutoBackup(delay){
  if (suppressAutoBackup) return;
  const cfg = loadBackupCfg();
  if (!cfg.auto) return;
  if (!cfg.pending) { cfg.pending = true; saveBackupCfg(cfg); }
  clearTimeout(backupTimer);
  backupTimer = setTimeout(() => {
    if (syncEnabled(loadBackupCfg())) performSync({ manual:false, reason:'change' });
    else performBackup({ manual:false });
  }, delay === undefined ? BACKUP_DEBOUNCE_MS : delay);
}
function maybeAutoBackupPending(){
  const cfg = loadBackupCfg();
  if (syncEnabled(cfg)) scheduleSyncCheck(2500);
  else if (cfg.auto && cfg.pending) scheduleAutoBackup(3000);
}
function scheduleSyncCheck(delay){
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    const cfg = loadBackupCfg();
    const modalOpen = document.getElementById('modalRoot') && document.getElementById('modalRoot').innerHTML;
    if (modalOpen) { scheduleSyncCheck(30000); return; }
    if (syncEnabled(cfg) && navigator.onLine && cfg.token && backupPassword(cfg)) {
      performSync({ manual:false, reason:'check' });
    }
  }, delay === undefined ? 1500 : delay);
}
function startSyncWatchers(){
  window.addEventListener('online', () => { updateNetBadge(); scheduleSyncCheck(1200); maybeAutoBackupPending(); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && Date.now() - lastSyncAttemptAt > 15000) scheduleSyncCheck(800);
  });
  window.addEventListener('focus', () => {
    if (Date.now() - lastSyncAttemptAt > 15000) scheduleSyncCheck(800);
  });
  setInterval(() => {
    if (document.visibilityState === 'visible') scheduleSyncCheck(0);
  }, 60000);
}
function saveBackupSettings(){
  const cfg = collectBackupForm();
  try { validateBackupCfg(cfg, {}); }
  catch(e) { toast(e.message); return; }
  toast(syncEnabled(cfg)
    ? 'Zapisano ustawienia — synchronizacja włączona. Kliknij „Synchronizuj teraz”, aby połączyć to urządzenie.'
    : (cfg.auto ? 'Zapisano ustawienia — automatyczny backup włączony' : 'Zapisano ustawienia backupu'));
  render();
}
function removeBackupToken(){
  const cfg = collectBackupForm();
  cfg.token = '';
  saveBackupCfg(cfg);
  toast('Usunięto token GitHub z tego urządzenia');
  render();
}
async function checkBackupConnection(){
  const cfg = collectBackupForm();
  try {
    validateBackupCfg(cfg, { needToken:true });
    if (!navigator.onLine) throw new Error('Brak połączenia z internetem.');
    await assertBackupRepoPrivate(cfg);
    const remote = await fetchRemoteBackupFile(cfg);
    cfg.lastCheckAt = new Date().toISOString();
    cfg.lastCheckMsg = remote
      ? `repozytorium prywatne, plik backupu istnieje (z ${fmtDateTime(remote.envelope.createdAt)})`
      : 'repozytorium prywatne, pliku backupu jeszcze nie ma — utworzy go pierwsza synchronizacja/backup';
    cfg.lastError = '';
    saveBackupCfg(cfg); updateBackupStatusUi();
    toast('Połączenie OK: ' + cfg.lastCheckMsg);
  } catch(e) {
    cfg.lastCheckAt = new Date().toISOString();
    cfg.lastCheckMsg = '';
    cfg.lastError = e.message;
    saveBackupCfg(cfg); updateBackupStatusUi();
    toast(e.message);
  }
}
async function restoreBackup(){
  const cfg = collectBackupForm();
  try {
    validateBackupCfg(cfg, { needToken:true, needPassword:true });
    if (!navigator.onLine) throw new Error('Brak połączenia z internetem — przywracanie wymaga pobrania backupu z GitHuba.');
    await assertBackupRepoPrivate(cfg);
    const remote = await fetchRemoteBackupFile(cfg);
    if (!remote) throw new Error('W repozytorium backupu nie ma jeszcze pliku backupu. Najpierw wykonaj „Synchronizuj teraz” albo „Backup teraz”.');
    const data = validateDbShape(await decryptBackupEnvelope(remote.envelope, backupPassword(cfg)));
    const summary = `podopieczni: ${data.clients.length}, pomiary: ${data.measurements.length}, treningi: ${data.sessions.length}`;
    if (!confirm(`Przywrócić backup z ${fmtDateTime(remote.envelope.createdAt)} (${summary})? Obecne dane na tym urządzeniu zostaną zastąpione.`)) {
      toast('Przywracanie anulowane');
      return false;
    }
    suppressAutoBackup = true;
    db = data;
    saveDb({ fromSync:true });
    suppressAutoBackup = false;
    const now = new Date().toISOString();
    cfg.lastSha = remote.sha; cfg.lastKnownRemoteSha = remote.sha;
    cfg.lastDownloadedAt = now; cfg.lastSyncAt = now;
    cfg.localDirty = false; cfg.pending = false; cfg.conflict = false;
    cfg.conflictRemoteSha = ''; cfg.conflictRemoteCreatedAt = ''; cfg.lastError = '';
    saveBackupCfg(cfg);
    go('dashboard');
    toast('Przywrócono dane z zaszyfrowanego backupu');
    return true;
  } catch(e) {
    cfg.lastError = e.message;
    saveBackupCfg(cfg); updateBackupStatusUi();
    toast(e.message);
    return false;
  }
}

/* ---------- Więcej / ustawienia / dane ---------- */
function viewMore(){
  return `<h1 class="page">Ustawienia i więcej</h1><p class="sub">Personalizacja, testy, dane, backup i informacje o aplikacji.</p>
  ${personalizationHtml()}
  ${plainSection('settings-install','Instalacja aplikacji',`
  <div class="card">
    <p>Zainstaluj MedPro2.0 jako osobną aplikację z własną ikoną na ekranie głównym.
    Działa offline i otwiera się na cały ekran, bez paska przeglądarki.</p>
    <div class="actions"><button class="btn" id="installBtn" onclick="App.installApp()">Zainstaluj MedPro2.0</button></div>
    <p class="muted small" id="installHint">Jeśli przycisk nie zadziała, otwórz tę stronę w Chrome na Androidzie,
    odśwież ją i wybierz z menu ⋮ opcję „Zainstaluj aplikację” albo „Dodaj do ekranu głównego”.</p>
  </div>`,false)}
  <div class="list" style="margin-top:14px">
    <button class="row-item" onclick="App.showWelcome(0)"><span class="grow"><span class="title">Pokaż wprowadzenie ponownie</span><br><span class="muted small">Krótki przewodnik: podopieczni, treningi, ćwiczenia i bezpieczeństwo danych</span></span><span>›</span></button>
    <button class="row-item" onclick="App.go('tests')"><span class="grow"><span class="title">Testy funkcjonalne i ROM</span><br><span class="muted small">Katalog ${TESTS.length} testów, wyniki L/P, porównania w czasie</span></span><span>›</span></button>
    <button class="row-item" onclick="App.go('exercises')"><span class="grow"><span class="title">Biblioteka ćwiczeń (${allExercises().length})</span><br><span class="muted small">Siłownia, masa ciała, kinezyterapia + własne wersje</span></span><span>›</span></button>
  </div>
  ${backupSectionHtml()}
  ${plainSection('settings-art','Grafiki ćwiczeń',`
  <div class="card"><p class="muted small">Część ilustracji ćwiczeń pochodzi z projektu
  <a href="https://github.com/everkinetic/data" target="_blank" rel="noopener">Everkinetic</a>
  (© Greg Priday i współtwórcy Everkinetic) i jest używana na licencji
  <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pl" target="_blank" rel="noopener">CC BY-SA 4.0</a>.
  Pozostałe grafiki są oryginalnymi ilustracjami przygotowanymi dla MedPro2.0.</p></div>`,false)}
  ${plainSection('settings-data','Dane i backup ręczny',`
  <div class="card">
    <p class="muted small">Dane zapisują się lokalnie na urządzeniu (localStorage) i działają offline.
      Eksport JSON to kopia jawna — trzymaj ją w bezpiecznym miejscu. Token i hasło backupu GitHub
      nie trafiają do eksportu JSON.</p>
    <div class="actions">
      <button class="btn" onclick="App.exportData()">Eksportuj backup JSON</button>
      <label class="btn secondary" style="margin:0">Importuj JSON<input type="file" accept="application/json,.json" hidden onchange="App.importData(event)"></label>
    </div>
    <div class="actions">
      <button class="btn secondary" onclick="App.loadSample()">Wczytaj dane przykładowe</button>
      <button class="btn danger" onclick="App.clearData()">Wyczyść dane</button>
    </div>
    <dl class="kv">
      <dt>Podopieczni</dt><dd>${db.clients.length}</dd>
      <dt>Pomiary</dt><dd>${db.measurements.length}</dd>
      <dt>Treningi (sesje)</dt><dd>${db.sessions.length}</dd>
      <dt>Szablony treningów</dt><dd>${db.templates.length}</dd>
      <dt>Własne plany</dt><dd>${(db.plans||[]).length}</dd>
      <dt>Wyniki testów</dt><dd>${db.testEntries.length}</dd>
      <dt>Wpisy bólowe</dt><dd>${db.painEntries.length}</dd>
      <dt>Własne ćwiczenia</dt><dd>${db.customExercises.length}</dd>
    </dl>
  </div>`,false)}
  ${plainSection('settings-phone-pc','Telefon i PC – jedna aplikacja',`
  <div class="card">
  <p>To ta sama aplikacja na obu urządzeniach: na telefonie układ mobilny z dolną nawigacją,
    na PC układ desktopowy z menu bocznym i szerszymi listami.</p>
  <p>1. Otwórz ten sam adres aplikacji na telefonie i na PC (hosting HTTPS albo lokalny serwer).</p>
  <p>2. Na telefonie wybierz „Dodaj do ekranu głównego”, na PC „Zainstaluj aplikację” w przeglądarce.</p>
  <p>3. Na obu urządzeniach wpisz ten sam token GitHub i to samo hasło szyfrowania w sekcji
    „Backup i synchronizacja” powyżej, włącz automatyczną synchronizację i kliknij „Synchronizuj teraz”.</p>
  <p>4. Po pierwszym wczytaniu aplikacja działa offline. Zmiany offline wyślą się po powrocie internetu,
    a nowsze dane z drugiego urządzenia pobiorą się automatycznie. Linki wideo do YouTube wymagają internetu.</p>
  <p class="muted small">Synchronizacja działa przez zaszyfrowany plik, nie w czasie rzeczywistym —
    najlepiej nie edytuj tych samych danych równocześnie na PC i telefonie. Przy konflikcie aplikacja
    zapyta, którą wersję zachować. Dane pacjentów poza urządzeniami istnieją wyłącznie jako zaszyfrowany
    plik w Twoim prywatnym repozytorium GitHub.</p></div>`,false)}`;
}
function exportData(){
  const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=`medpro2-backup-${today()}.json`;
  a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  toast('Pobrano backup JSON');
}
function importData(ev){
  const file=ev.target.files[0]; if(!file) return;
  file.text().then((text)=>{
    const data=validateDbShape(JSON.parse(text));
    if(!confirm('Import zastąpi obecne dane. Kontynuować?')) return;
    db=data; saveDb(); go('dashboard'); toast('Zaimportowano dane');
  }).catch(()=>toast('Nie udało się wczytać pliku JSON'));
}
function clearData(){
  if(!confirm('Wyczyścić wszystkie dane MedPro2.0 z tego urządzenia? Tej operacji nie można cofnąć bez backupu JSON.')) return;
  db=emptyDb(); saveDb(); go('dashboard'); toast('Wyczyszczono dane');
}
function loadSample(){
  if(db.clients.length && !confirm('Dodać dane przykładowe do obecnych danych?')) return;
  const d=(offset)=>{const x=new Date();x.setDate(x.getDate()-offset);return x.toISOString().slice(0,10);};
  const anna={id:uid(),name:'Anna Przykładowa',goal:'Redukcja masy i wzmocnienie kolana',phone:'',medical:'Ból kolana prawego przy schodzeniu ze schodów.',notes:'Trening 2× w tygodniu.',reportNotes:'Dobra systematyczność. Masa i talia spadają, ból kolana maleje. Kontynuujemy progresję przysiadów i step-down.',createdAt:d(90)};
  const marek={id:uid(),name:'Marek Przykładowy',goal:'Budowa siły i masy mięśniowej',phone:'',medical:'',notes:'',reportNotes:'Siła rośnie, masa stabilnie w górę. Pilnować techniki martwego ciągu.',createdAt:d(90)};
  db.clients.push(anna,marek);
  [[84,78.4,88,76,102,58,56,36,35.5,32,31.5,6],[56,77.1,87,74,100,57.5,55.5,35.8,35.4,32.2,31.8,5],
   [28,75.8,86.5,72,99,57,55,35.6,35.3,32.4,32,4],[2,74.6,86,70.5,98,56.5,54.8,35.4,35.2,32.6,32.3,3]]
   .forEach(([off,w,ch,wa,hip,thL,thR,calf,calfR,arm,armR,vas])=>db.measurements.push({id:uid(),clientId:anna.id,date:d(off),
     weight:w,neck:34,shoulders:104,chest:ch,waist:wa,belt:wa+3,hips:hip,thighL:thL,thighR:thR,calfL:calf,calfR:calfR,armL:arm,armR:armR,forearmL:24,forearmR:24,vas,notes:''}));
  [[84,82.0,102,86,98,58,58,38,38,34,34,null],[42,83.4,104,87,99,59,59,38.5,38.5,35,35,null],[3,84.7,106,88,100,60,60,39,39,35.6,35.6,null]]
   .forEach(([off,w,ch,wa,hip,thL,thR,calf,calfR,arm,armR,vas])=>db.measurements.push({id:uid(),clientId:marek.id,date:d(off),
     weight:w,neck:39,shoulders:118,chest:ch,waist:wa,belt:wa+2,hips:hip,thighL:thL,thighR:thR,calfL:calf,calfR:calfR,armL:arm,armR:armR,forearmL:29,forearmR:29,vas,notes:''}));
  db.painEntries.push(
    {id:uid(),clientId:anna.id,date:d(70),zones:['kolanoP','udoPrzodP'],vas:6,character:'Ból przy ruchu',notes:'Schody w dół.'},
    {id:uid(),clientId:anna.id,date:d(35),zones:['kolanoP'],vas:4,character:'Ból przy ruchu',notes:'Lepiej po wzmacnianiu czworogłowego.'},
    {id:uid(),clientId:anna.id,date:d(4),zones:['kolanoP'],vas:2,character:'Sztywność',notes:'Tylko po dłuższym siedzeniu.'});
  db.testEntries.push(
    {id:uid(),clientId:anna.id,date:d(80),testId:'kneeWall',left:11,right:7,rating:'Do poprawy / asymetria',notes:''},
    {id:uid(),clientId:anna.id,date:d(5),testId:'kneeWall',left:12,right:10.5,rating:'Dobra',notes:''},
    {id:uid(),clientId:anna.id,date:d(80),testId:'stanie1noga',left:28,right:14,rating:'',notes:''},
    {id:uid(),clientId:anna.id,date:d(5),testId:'stanie1noga',left:42,right:35,rating:'Dobra',notes:''},
    {id:uid(),clientId:marek.id,date:d(80),testId:'pompki',left:22,right:null,rating:'',notes:''},
    {id:uid(),clientId:marek.id,date:d(5),testId:'pompki',left:34,right:null,rating:'Bardzo dobra',notes:''});
  const squat=exById('gym-087')||allExercises()[0];
  const goblet=allExercises().find((e)=>e.name.includes('Goblet'))||squat;
  const bench=allExercises().find((e)=>e.name.includes('Wyciskanie sztangi na ławce'))||squat;
  const dead=allExercises().find((e)=>e.name==='Martwy ciąg klasyczny')||squat;
  const stepDown=allExercises().find((e)=>e.name.includes('Step-down'))||goblet;
  const tpl={id:uid(),name:'FBW A – siła + kolano',description:'Przykładowy szablon',
    exercises:[{exerciseId:goblet.id,name:goblet.name,sets:3,reps:10,weight:16,rir:'RIR 2',rest:90,tempo:'3-1-1',notes:'Kolana na zewnątrz'},
               {exerciseId:bench.id,name:bench.name,sets:4,reps:8,weight:50,rir:'RIR 2',rest:120,tempo:'',notes:''},
               {exerciseId:stepDown.id,name:stepDown.name,sets:3,reps:8,weight:0,rir:'',rest:60,tempo:'3-0-1',notes:'Bez bólu kolana'}]};
  db.templates.push(tpl);
  [63,42,21,3].forEach((off,i)=>db.sessions.push({id:uid(),clientId:anna.id,templateId:tpl.id,date:d(off),name:tpl.name,status:'done',
    exercises:tpl.exercises.map((e)=>({...e,weight:e.exerciseId===goblet.id?12+i*2:(e.exerciseId===bench.id?35+i*2.5:e.weight)})),notes:''}));
  [56,28,2].forEach((off,i)=>db.sessions.push({id:uid(),clientId:marek.id,templateId:null,date:d(off),name:'Siła – ciąg i wyciskanie',status:'done',
    exercises:[{exerciseId:dead.id,name:dead.name,sets:4,reps:5,weight:110+i*10,rir:'RIR 1',rest:180,tempo:'',notes:''},
               {exerciseId:bench.id,name:bench.name,sets:4,reps:6,weight:70+i*5,rir:'RIR 2',rest:150,tempo:'',notes:''}],notes:''}));
  db.sessions.push({id:uid(),clientId:anna.id,templateId:tpl.id,date:d(-2),name:tpl.name,status:'planned',
    exercises:JSON.parse(JSON.stringify(tpl.exercises)),notes:''});
  saveDb(); go('dashboard'); toast('Wczytano dane przykładowe');
}


/* ---------- Progresja automatyczna + ostatnie wykonanie ---------- */
function parseRir(v){
  if(v===null||v===undefined||v==='') return null;
  const m=String(v).match(/-?\d+(?:[.,]\d+)?/);
  if(!m) return null;
  let n=parseFloat(m[0].replace(',','.'));
  if(/rpe/i.test(String(v))) n=10-n; /* RPE 8 = RIR 2 */
  return Number.isFinite(n)?n:null;
}
function lastExercisePerformance(clientId, exerciseId, excludeSessionId){
  const sessions=clientSessions(clientId).filter((s)=>s.status==='done' && s.id!==excludeSessionId);
  for(let i=sessions.length-1;i>=0;i--){
    const e=(sessions[i].exercises||[]).find((x)=>x.exerciseId===exerciseId);
    if(e) return {session:sessions[i], exercise:e};
  }
  return null;
}
function progressionSuggestion(clientId, exerciseId, excludeSessionId){
  const last=lastExercisePerformance(clientId,exerciseId,excludeSessionId);
  if(!last) return null;
  const e=last.exercise, ex=exById(exerciseId);
  const weight=Number(e.weight)||0, reps=Number(e.reps)||0, rir=parseRir(e.rir);
  const equip=(ex&&ex.equipment)||'';
  const loadable=/sztanga|maszyna|suwnica|wyciąg|hantl|kettlebell/i.test(equip);
  const lastLabel=`Ostatnio: ${weight?fmt(weight)+' kg × ':''}${reps} powt.${rir!==null?', RIR '+fmt(rir,0):''} (${fmtDate(last.session.date)})`;
  let text, kind='keep';
  if(rir!==null && rir>=2){
    kind='up';
    text=loadable&&weight?`Sugestia: +2,5 kg → ${fmt(weight+2.5)} kg (zapas RIR ${fmt(rir,0)})`
                          :`Sugestia: +1–2 powtórzenia → ${reps+1}–${reps+2} (zapas RIR ${fmt(rir,0)})`;
  } else if(rir!==null && rir<=0 && reps<=5){
    kind='down';
    text=loadable&&weight>2.5?`Sugestia: utrzymaj albo −2,5 kg → ${fmt(weight-2.5)} kg (RIR 0, mało powtórzeń)`
                              :'Sugestia: utrzymaj obciążenie i dobuduj powtórzenia (RIR 0)';
  } else if(rir!==null && rir<=0){
    text='Sugestia: utrzymaj ciężar, celuj w +1 powtórzenie (RIR 0)';
  } else {
    text='Sugestia: utrzymaj ciężar i dobuduj powtórzenie, aż RIR ≥ 2';
  }
  return {lastLabel, text, kind, weight, reps, rir};
}
function suggestionHtml(clientId, exerciseId, excludeSessionId){
  const s=progressionSuggestion(clientId,exerciseId,excludeSessionId);
  if(!s) return '';
  return `<div class="prog-hint ${s.kind}"><span>${esc(s.lastLabel)}</span><b>${esc(s.text)}</b></div>`;
}

/* ---------- Przypomnienia „Do ogarnięcia dziś” ---------- */
function daysAgo(iso){ return Math.floor((new Date(today()+'T12:00:00')-new Date(iso+'T12:00:00'))/864e5); }
function reminders(){
  const out=[];
  const t=today();
  db.sessions.filter((s)=>s.status!=='done' && s.date===t).forEach((s)=>
    out.push({clientId:s.clientId,tab:'treningi',icon:'▶',cls:'good',text:`Trening dziś: ${clientById(s.clientId)?.name||''} – ${s.name||'Trening'}`}));
  db.sessions.filter((s)=>s.status!=='done' && s.date<t).forEach((s)=>
    out.push({clientId:s.clientId,tab:'treningi',icon:'!',cls:'bad',text:`Zaległy trening (${fmtDate(s.date)}): ${clientById(s.clientId)?.name||''} – ${s.name||'Trening'}`}));
  db.clients.forEach((c)=>{
    const ms=clientMeasurements(c.id), lastM=ms[ms.length-1];
    if(!lastM) out.push({clientId:c.id,tab:'pomiary',icon:'◎',cls:'warn',text:`${c.name}: brak pomiarów – zrób pierwszy pomiar`});
    else if(daysAgo(lastM.date)>30) out.push({clientId:c.id,tab:'pomiary',icon:'◎',cls:'warn',text:`${c.name}: ostatni pomiar ${daysAgo(lastM.date)} dni temu (${fmtDate(lastM.date)})`});
    const done=clientSessions(c.id).filter((s)=>s.status==='done');
    const lastS=done[done.length-1];
    if(lastS && daysAgo(lastS.date)>14) out.push({clientId:c.id,tab:'treningi',icon:'◷',cls:'warn',text:`${c.name}: ostatni wykonany trening ${daysAgo(lastS.date)} dni temu`});
    const painRecent=clientPain(c.id).filter((p)=>daysAgo(p.date)<=14 && p.vas!==null && p.vas!==undefined);
    const worstPain=painRecent.length?painRecent.reduce((a,b)=>b.vas>a.vas?b:a):null;
    if(worstPain && worstPain.vas>=7) out.push({clientId:c.id,tab:'bol',icon:'♥',cls:'bad',text:`${c.name}: wysoki ból VAS ${fmt(worstPain.vas,0)}/10 (${(worstPain.zones||[]).map(zoneLabel).join(', ')||'bez strefy'}) w ostatnich 14 dniach`});
    const pack=Number(c.packageSize)||0;
    if(pack>0){
      const used=done.length, pct=Math.round(used/pack*100);
      if(used>=pack) out.push({clientId:c.id,tab:'treningi',icon:'▣',cls:'bad',text:`${c.name}: pakiet wykorzystany (${used}/${pack} treningów)`});
      else if(pct>=80) out.push({clientId:c.id,tab:'treningi',icon:'▣',cls:'warn',text:`${c.name}: pakiet na wykończeniu (${used}/${pack}, ${pct}%)`});
    }
    if(c.packageEnd){
      const left=-daysAgo(c.packageEnd);
      if(left<0) out.push({clientId:c.id,tab:'treningi',icon:'▣',cls:'bad',text:`${c.name}: pakiet skończył się ${fmtDate(c.packageEnd)}`});
      else if(left<=7) out.push({clientId:c.id,tab:'treningi',icon:'▣',cls:'warn',text:`${c.name}: koniec pakietu za ${left} ${left===1?'dzień':'dni'} (${fmtDate(c.packageEnd)})`});
    }
  });
  return out;
}
function remindersHtml(){
  const list=reminders();
  if(!db.clients.length) return '';
  return plainSection('dash-reminders',`📌 Do ogarnięcia dziś${list.length?` (${list.length})`:''}`,
    `<div class="list reminders">${list.length?list.map((r)=>`<button class="row-item" onclick="App.go('client','${r.clientId}','${r.tab}')">
    <span class="rem-ico ${r.cls}">${r.icon}</span><span class="grow"><span class="title" style="font-weight:600">${esc(r.text)}</span></span><span aria-hidden="true">›</span></button>`).join('')
    :'<div class="empty">Wszystko ogarnięte – brak zaległości, pomiarów i wysokiego VAS. ✓</div>'}</div>`,
    true,{cls:'collapse-alert',empty:!list.length});
}

/* ---------- Notatki głosowe / tekstowe ---------- */
const clientNotes=(cid)=>(db.notes||[]).filter((n)=>n.clientId===cid).sort((a,b)=>String(b.date).localeCompare(String(a.date))||String(b.id).localeCompare(String(a.id)));
let recognition=null, recognizing=false;
function tabNotes(c){
  const notes=clientNotes(c.id);
  const supported=!!(window.SpeechRecognition||window.webkitSpeechRecognition);
  return `<div class="card"><div class="title">Nowa notatka</div>
    ${supported?`<p class="muted small">Dotknij mikrofon i dyktuj po polsku. Dyktowanie w Chrome wymaga internetu; bez sieci wpisz notatkę ręcznie.</p>
    <div class="actions"><button class="btn" id="micBtn" onclick="App.toggleDictation('${c.id}')">🎙 Dyktuj notatkę</button></div>`
    :`<p class="muted small">Ta przeglądarka nie obsługuje dyktowania – wpisz notatkę ręcznie. (Dyktowanie działa w Chrome i wymaga internetu.)</p>`}
    <label>Treść notatki<textarea id="noteText" placeholder="np. Ból barku 3/10 przy wyciskaniu, następnym razem landmine zamiast sztangi…"></textarea></label>
    <div class="actions"><button class="btn secondary" onclick="App.saveNote('${c.id}')">Zapisz notatkę</button></div></div>
  ${collapsible('client-notes-'+c.id,`Notatki (${notes.length})`,
    `<div class="list">${notes.map((n)=>`<div class="card">
    <div style="display:flex;justify-content:space-between;gap:10px"><b>${fmtDate(String(n.date).slice(0,10))}</b>
    <span class="muted small">${esc(String(n.date).slice(11,16))}</span></div>
    <p style="margin:8px 0">${esc(n.text)}</p>
    <div class="actions"><button class="btn danger small" onclick="App.deleteNote('${n.id}')">Usuń notatkę</button></div></div>`).join('')
    ||'<div class="empty">Brak notatek. Podyktuj pierwszą po treningu.</div>'}</div>`,
    false,{empty:!notes.length})}`;
}
function toggleDictation(cid){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const btn=document.getElementById('micBtn'), ta=document.getElementById('noteText');
  if(!SR){ toast('Brak obsługi dyktowania w tej przeglądarce'); return; }
  if(recognizing && recognition){ recognition.stop(); return; }
  recognition=new SR();
  recognition.lang='pl-PL'; recognition.interimResults=true; recognition.continuous=true;
  const base=ta.value?ta.value.trim()+' ':'';
  recognition.onresult=(ev)=>{
    let txt='';
    for(const r of ev.results) txt+=r[0].transcript;
    ta.value=base+txt;
  };
  recognition.onerror=(ev)=>{ toast(ev.error==='not-allowed'?'Brak zgody na mikrofon':'Błąd dyktowania: '+ev.error); };
  recognition.onend=()=>{ recognizing=false; if(btn) btn.textContent='🎙 Dyktuj notatkę'; };
  recognizing=true;
  if(btn) btn.textContent='⏹ Zatrzymaj dyktowanie…';
  try{ recognition.start(); }catch(e){ recognizing=false; toast('Nie udało się uruchomić mikrofonu'); }
}
function saveNote(cid){
  const ta=document.getElementById('noteText');
  const text=(ta?ta.value:'').trim();
  if(!text){ toast('Notatka jest pusta'); return; }
  if(recognizing && recognition) recognition.stop();
  db.notes=db.notes||[];
  db.notes.push({id:uid(),clientId:cid,date:new Date().toISOString().slice(0,16),text});
  saveDb(); render(); toast('Zapisano notatkę');
}
function deleteNote(id){
  if(!confirm('Usunąć tę notatkę?')) return;
  db.notes=(db.notes||[]).filter((n)=>n.id!==id);
  saveDb(); render(); toast('Usunięto notatkę');
}

/* ---------- Plany (wbudowane + własne, na dole zakładki Treningi) ---------- */
const PLAN_EX=(id,sets,reps,rest,notes)=>({exerciseId:id,sets,reps,weight:0,rir:'',rest,tempo:'',notes:notes||''});
const BUILTIN_PLANS=[
 {id:'plan-bark',name:'Powrót po urazie barku',desc:'Stopniowa odbudowa rotatorów i kontroli łopatki, bez bólu >3/10.',
  trainings:[
   {name:'Bark A – rotatory i łopatka',exercises:[PLAN_EX('kin-007',3,12,60,'Łokieć przy tułowiu, bez bólu'),PLAN_EX('kin-006',3,10,60,'Protrakcja łopatki, bark nie wędruje do ucha'),PLAN_EX('kin-005',2,10,45,'Ślizg po ścianie, żebra opuszczone'),PLAN_EX('gym-027',3,12,60,'Łokcie wysoko, ściągaj łopatki')]},
   {name:'Bark B – siła bez bólu',exercises:[PLAN_EX('kin-009',3,10,60,'Kciuki w górę, czoło na macie'),PLAN_EX('gym-022',3,10,90),PLAN_EX('gym-013',3,8,90,'Wyciskanie w torze bez bólu'),PLAN_EX('bw-047',3,8,60,'Miednica nieruchoma')]}]},
 {id:'plan-redukcja',name:'Redukcja / kondycja',desc:'Treningi obwodowe FBW + kondycja, wysoka objętość, krótkie przerwy.',
  trainings:[
   {name:'Redukcja A – FBW obwodowy',exercises:[PLAN_EX('gym-085',3,12,60),PLAN_EX('gym-022',3,12,60),PLAN_EX('bw-017',3,10,60),PLAN_EX('gym-041',3,12,60),PLAN_EX('bw-038',3,40,60,'Sekundy deski')]},
   {name:'Redukcja B – kondycja',exercises:[PLAN_EX('gym-048',4,15,60,'Technika biodra, nie przysiad'),PLAN_EX('gym-034',3,20,60,'Kroki łącznie'),PLAN_EX('gym-088',4,30,60,'Sekundy fal linami'),PLAN_EX('gym-044',3,15,45)]},
   {name:'Redukcja C – FBW siłowy',exercises:[PLAN_EX('gym-036',3,10,90,'Na stronę'),PLAN_EX('gym-017',3,10,90),PLAN_EX('gym-001',3,10,90),PLAN_EX('gym-016',3,10,90)]}]},
 {id:'plan-sila',name:'Siła – podstawy',desc:'Klasyczne boje, progresja +2,5 kg przy RIR ≥ 2.',
  trainings:[
   {name:'Siła A – przysiad + wyciskanie',exercises:[PLAN_EX('gym-029',4,5,180,'RIR 1–2'),PLAN_EX('gym-001',4,5,180,'RIR 1–2'),PLAN_EX('gym-020',3,8,120),PLAN_EX('gym-060',2,10,60)]},
   {name:'Siła B – ciąg + OHP',exercises:[PLAN_EX('gym-014',4,5,180,'RIR 1–2'),PLAN_EX('gym-051',4,5,180,'RIR 1–2'),PLAN_EX('gym-017',3,8,120),PLAN_EX('gym-067',2,12,60)]}]},
 {id:'plan-kregoslup',name:'Zdrowy kręgosłup / core',desc:'Stabilizacja, mobilność piersiowa i pośladki – baza pod ból pleców.',
  trainings:[
   {name:'Kręgosłup A – stabilizacja',exercises:[PLAN_EX('bw-040',3,8,45,'Wydech, żebra w dół'),PLAN_EX('bw-047',3,8,45,'Na stronę'),PLAN_EX('bw-039',3,30,45,'Sekundy na stronę'),PLAN_EX('bw-031',3,12,60)]},
   {name:'Kręgosłup B – mobilność i pośladki',exercises:[PLAN_EX('kin-027',2,10,30),PLAN_EX('kin-028',2,8,30,'Na stronę'),PLAN_EX('kin-039',3,12,45,'Na stronę'),PLAN_EX('gym-076',3,10,60,'Na stronę, bez rotacji')]}]}
];
function builtinTrainingTemplate(plan, t, idx){
  const key=plan.id+':'+idx;
  let tpl=db.templates.find((x)=>x.builtinKey===key)
        || db.templates.find((x)=>x.name===`${t.name} (${plan.name})`);
  if(!tpl){
    tpl={id:uid(),builtinKey:key,name:`${t.name} (${plan.name})`,description:plan.desc,
      exercises:t.exercises.map((e)=>{const ex=exById(e.exerciseId);return {...e,name:ex?ex.name:'Ćwiczenie'};})};
    db.templates.push(tpl);
    return {tpl, added:true};
  }
  if(!tpl.builtinKey) tpl.builtinKey=key;
  return {tpl, added:false};
}
function usePlan(planId){
  const plan=BUILTIN_PLANS.find((x)=>x.id===planId);
  if(!plan) return;
  let added=0;
  plan.trainings.forEach((t,idx)=>{ if(builtinTrainingTemplate(plan,t,idx).added) added++; });
  saveDb(); render();
  toast(added?`Dodano ${added} trening(ów) planu „${plan.name}” do szablonów`
             :`Treningi planu „${plan.name}” są już w szablonach`);
}
function assignBuiltinTraining(planId, idx){
  const plan=BUILTIN_PLANS.find((x)=>x.id===planId);
  if(!plan || !plan.trainings[idx]) return;
  const {tpl}=builtinTrainingTemplate(plan, plan.trainings[idx], idx);
  saveDb();
  if(!db.clients.length){ render(); toast('Dodano trening do szablonów. Najpierw dodaj podopiecznego, aby go przypisać.'); return; }
  assignForm(tpl.id);
}
function planTrainingRow(t){
  return `<div class="plan-training">
    <span class="grow"><b>${esc(t.name)}</b><br><span class="muted small">ćwiczeń: ${(t.exercises||[]).length}</span></span>
    <button class="btn small" onclick="App.assignForm('${t.id}')">Przypisz</button>
    <button class="btn secondary small" onclick="App.templateForm('${t.id}')">Edytuj szablon</button>
  </div>`;
}
function customPlanCard(pl){
  const tpls=(pl.templateIds||[]).map((id)=>db.templates.find((t)=>t.id===id)).filter(Boolean);
  return `<div class="card">
    <div class="title">${esc(pl.name)} <span class="badge good">własny plan</span></div>
    ${pl.desc?`<p class="muted small">${esc(pl.desc)}</p>`:''}
    ${tpls.length?collapsible('plan-trainings-'+pl.id,`Treningi w planie (${tpls.length})`,
      tpls.map(planTrainingRow).join(''),true,{cls:'collapse-small',level:3})
      :'<p class="muted small">Brak treningów w planie – dodaj nowy albo wybierz istniejące szablony przy edycji planu.</p>'}
    <div class="actions">
      <button class="btn small" onclick="App.assignPlanForm('own','${pl.id}')">Przypisz plan</button>
      <button class="btn secondary small" onclick="App.templateForm('','', '${pl.id}')">+ Nowy trening w planie</button>
      <button class="btn secondary small" onclick="App.planForm('${pl.id}')">Edytuj plan</button>
      <button class="btn danger small" onclick="App.deletePlan('${pl.id}')">Usuń plan</button>
    </div></div>`;
}
function builtinPlanCard(plan){
  return `<div class="card">
    <div class="title">${esc(plan.name)} <span class="badge">wbudowany</span></div>
    <p class="muted small">${esc(plan.desc)} Treningów: ${plan.trainings.length}.</p>
    ${collapsible('plan-trainings-'+plan.id,`Treningi w planie (${plan.trainings.length})`,
      plan.trainings.map((t,idx)=>`<div class="plan-training">
      <span class="grow"><b>${esc(t.name)}</b><br>
      <span class="muted small">${t.exercises.map((e)=>esc(exById(e.exerciseId)?.name||'Ćwiczenie')).join(' • ')}</span></span>
      <button class="btn small" onclick="App.assignBuiltinTraining('${plan.id}',${idx})">Przypisz</button>
    </div>`).join(''),false,{cls:'collapse-small',level:3})}
    <div class="actions"><button class="btn small" onclick="App.assignPlanForm('builtin','${plan.id}')">Przypisz plan</button>
    <button class="btn secondary small" onclick="App.usePlan('${plan.id}')">Dodaj treningi planu do szablonów</button></div>
  </div>`;
}
function viewPlans(){
  const own=db.plans||[];
  return `<h1 class="page">Plany</h1>
  ${collapsible('plans-own',`Moje plany (${own.length})`,
    own.length?`<div class="list">${own.map(customPlanCard).join('')}</div>`
    :emptyState('🗂️','Nie masz jeszcze własnych planów','Złóż plan z istniejących szablonów treningów albo utwórz nowe treningi w planie.','<button class="btn" onclick="App.planForm()">+ Nowy plan</button>'),
    true,{empty:!own.length})}
  ${collapsible('plans-builtin',`Plany wbudowane (${BUILTIN_PLANS.length})`,
    `<div class="list">${BUILTIN_PLANS.map(builtinPlanCard).join('')}</div>`,true)}`;
}
function planTemplates(kind, planId){
  if(kind==='builtin'){
    const plan=BUILTIN_PLANS.find((x)=>x.id===planId);
    if(!plan) return null;
    return {name:plan.name, templates:plan.trainings.map((t,idx)=>builtinTrainingTemplate(plan,t,idx).tpl)};
  }
  const pl=(db.plans||[]).find((x)=>x.id===planId);
  if(!pl) return null;
  return {name:pl.name, templates:(pl.templateIds||[]).map((id)=>db.templates.find((t)=>t.id===id)).filter(Boolean)};
}
function addDaysStr(dateStr, days){
  const d=new Date(dateStr+'T12:00:00'); d.setDate(d.getDate()+days);
  return d.toISOString().slice(0,10);
}
function assignPlanForm(kind, planId, presetClientId){
  const info=kind==='builtin'
    ? (()=>{const p=BUILTIN_PLANS.find((x)=>x.id===planId); return p?{name:p.name,count:p.trainings.length}:null;})()
    : (()=>{const p=(db.plans||[]).find((x)=>x.id===planId); return p?{name:p.name,count:(p.templateIds||[]).length}:null;})();
  if(!info) return;
  if(!db.clients.length){ toast('Najpierw dodaj podopiecznego'); return; }
  if(!info.count){ toast('Plan nie ma jeszcze treningów'); return; }
  openModal(`<h2>Przypisz plan: ${esc(info.name)}</h2>
  <p class="muted small">Treningów w planie: ${info.count}. Zostaną zaplanowane w kolejności, co wybrany odstęp dni.</p>
  <form onsubmit="return App.assignPlan(event,'${kind}','${planId}')">
    <div class="form-grid">
      <label>Data startu<input type="date" name="date" required value="${today()}"></label>
      <label>Odstęp między treningami (dni)<input type="number" name="gap" min="1" max="7" step="1" value="2" required></label>
    </div>
    <h3>Podopieczni</h3>
    ${db.clients.map((c)=>`<label class="checkline"><input type="checkbox" name="client" value="${c.id}" ${c.id===presetClientId?'checked':''}> ${esc(c.name)}</label>`).join('')}
    <div class="actions"><button class="btn" type="submit">Przypisz plan jako zaplanowany</button></div></form>`);
}
function assignPlan(ev, kind, planId){
  ev.preventDefault(); const f=new FormData(ev.target);
  const ids=f.getAll('client');
  if(!ids.length){ toast('Wybierz co najmniej jednego podopiecznego'); return false; }
  const gap=Math.min(7,Math.max(1,parseInt(f.get('gap'),10)||2));
  const start=f.get('date')||today();
  const res=planTemplates(kind, planId);
  if(!res||!res.templates.length){ toast('Plan nie ma treningów'); return false; }
  let created=0;
  ids.forEach((cid)=>res.templates.forEach((t,idx)=>{
    db.sessions.push({id:uid(),clientId:cid,templateId:t.id,planName:res.name,
      date:addDaysStr(start, idx*gap),name:t.name,status:'planned',
      exercises:JSON.parse(JSON.stringify(t.exercises||[])),notes:''});
    created++;
  }));
  saveDb(); closeModal(); render();
  toast(`Przypisano plan „${res.name}”: utworzono ${created} zaplanowanych treningów`);
  return false;
}
function planForm(id){
  const pl=id?(db.plans||[]).find((x)=>x.id===id):{name:'',desc:'',templateIds:[]};
  if(!pl) return;
  const sel=new Set(pl.templateIds||[]);
  openModal(`<h2>${id?'Edytuj plan':'Nowy plan'}</h2>
  <p class="muted small">Plan grupuje treningi pod jedną potrzebę, np. „Siła – FBW” albo „Uraz barku – wzmacnianie obręczy”.</p>
  <form onsubmit="return App.savePlan(event,'${id||''}')">
    <label>Nazwa planu *<input name="name" required value="${esc(pl.name)}" placeholder="np. Plan pod siłę"></label>
    <label>Opis<input name="desc" value="${esc(pl.desc||'')}" placeholder="np. FBW A i B, progresja co tydzień"></label>
    <h3>Treningi z istniejących szablonów</h3>
    ${db.templates.length?db.templates.map((t)=>`<label class="checkline"><input type="checkbox" name="tpl" value="${t.id}" ${sel.has(t.id)?'checked':''}> ${esc(t.name)} <span class="muted small">(ćwiczeń: ${(t.exercises||[]).length})</span></label>`).join('')
      :'<p class="muted small">Brak szablonów – dodaj nowe treningi poniżej.</p>'}
    <label>Nowe treningi planu (jeden wiersz = nazwa nowego szablonu)
      <textarea name="newTrainings" placeholder="np. FBW A – siła&#10;FBW B – siła"></textarea></label>
    <p class="hint">Nowe szablony powstaną puste – ćwiczenia uzupełnisz przyciskiem „Edytuj szablon” w planie.</p>
    <div class="actions"><button class="btn" type="submit">Zapisz plan</button></div></form>`);
}
function savePlan(ev,id){
  ev.preventDefault(); const f=new FormData(ev.target);
  const name=String(f.get('name')||'').trim();
  if(!name){ toast('Podaj nazwę planu'); return false; }
  const templateIds=f.getAll('tpl').filter((tid)=>db.templates.some((t)=>t.id===tid));
  String(f.get('newTrainings')||'').split('\n').map((x)=>x.trim()).filter(Boolean).forEach((n)=>{
    const nt={id:uid(),name:n,description:'',exercises:[]};
    db.templates.push(nt); templateIds.push(nt.id);
  });
  db.plans=db.plans||[];
  if(id){ const pl=db.plans.find((x)=>x.id===id); if(pl) Object.assign(pl,{name,desc:String(f.get('desc')||'').trim(),templateIds}); }
  else db.plans.push({id:uid(),name,desc:String(f.get('desc')||'').trim(),templateIds});
  saveDb(); closeModal(); if(route.view!=='trainings') route.view='trainings'; render(); toast('Zapisano plan'); return false;
}
function deletePlan(id){
  if(!confirm('Usunąć plan? Szablony treningów z planu zostaną na liście szablonów.')) return;
  db.plans=(db.plans||[]).filter((x)=>x.id!==id);
  saveDb(); render(); toast('Usunięto plan');
}

/* ---------- Karta dla podopiecznego (plan domowy / do druku) ---------- */
function workoutCardHtml(title, exercises, clientName){
  return `<div class="report workout-card">
    <div class="rep-head"><div><h1>MedPro2.0</h1><div class="muted">Karta treningowa</div></div>
      <div style="text-align:right"><b>${esc(title||'Trening')}</b>
      ${clientName?`<br><span class="muted">${esc(clientName)}</span>`:''}
      <br><span class="muted small">${fmtDate(today())}</span></div></div>
    ${(exercises||[]).map((e,i)=>{
      const ex=exById(e.exerciseId);
      return `<div class="wc-ex">
        <div class="wc-thumb">${ex?exerciseIllustration(ex):''}</div>
        <div class="wc-main">
          <div class="wc-name">${i+1}. ${esc(e.name||(ex?ex.name:'Ćwiczenie'))}${e.superset?' <span class="badge superset-badge">Superseria '+esc(e.superset)+'</span>':''}${e.setType&&e.setType!=='robocza'?' <span class="badge settype-badge">'+esc(setTypeLabel(e.setType))+'</span>':''}</div>
          <div class="wc-dose">${e.sets||0} serie × ${e.reps||0} powt.${e.weight?' • '+fmt(e.weight)+' kg':''}${e.rir?' • '+esc(e.rir):''}${e.rest?' • przerwa '+e.rest+' s':''}${e.tempo?' • tempo '+esc(e.tempo):''}</div>
          ${e.superset?`<p class="wc-tech"><b>Superseria ${esc(e.superset)}:</b> wykonaj ćwiczenia z tą literą jedno po drugim, bez przerwy między nimi.</p>`:''}
          ${ex&&ex.technique?`<p class="wc-tech"><b>Technika:</b> ${esc(ex.technique)}</p>`:''}
          ${e.notes?`<p class="wc-tech"><b>Uwaga trenera:</b> ${esc(e.notes)}</p>`:''}
          <p class="wc-notes">Notatki: …………………………………………………………………………</p>
        </div></div>`;
    }).join('')}
    <p class="muted small">Wykonuj ćwiczenia w zakresie bez bólu (maks. 3/10). Przy ostrym bólu przerwij i skontaktuj się z trenerem. Karta wygenerowana w MedPro2.0.</p>
  </div>`;
}
function printWorkoutCard(kind,id){
  let title,exercises,clientName='';
  if(kind==='template'){ const t=db.templates.find((x)=>x.id===id); if(!t) return; title=t.name; exercises=t.exercises; }
  else { const s=db.sessions.find((x)=>x.id===id); if(!s) return; title=s.name; exercises=s.exercises; clientName=clientById(s.clientId)?.name||''; }
  document.getElementById('printArea').innerHTML=workoutCardHtml(title,exercises,clientName);
  currentPrintTitle='Karta treningowa – '+(title||'Trening');
  openModal(`<h2>Karta dla podopiecznego</h2>
    <p class="muted small">Podgląd karty z grafikami i techniką. Wydrukuj albo zapisz jako PDF i wyślij podopiecznemu.
    Jeśli drukowanie nie działa, pobierz kartę jako plik HTML.</p>
    <div class="actions"><button class="btn" onclick="App.printDocument()">Drukuj / zapisz PDF</button>
    <button class="btn secondary" onclick="App.downloadPrintHtml()">Pobierz jako plik HTML</button></div>
    <div class="card">${workoutCardHtml(title,exercises,clientName)}</div>`);
}


/* ---------- Szybkie uruchamianie treningu z podopiecznym ---------- */
let launchClientId=null;
function launchPlannedSessions(cid){
  const t=today();
  return clientSessions(cid).filter((x)=>x.status!=='done')
    .sort((a,b)=>((a.date===t?0:a.date>t?1:2)-(b.date===t?0:b.date>t?1:2))||String(a.date).localeCompare(String(b.date)));
}
function launchRow(onclick, title, meta, badge){
  return `<button type="button" class="row-item launch-row" onclick="${onclick}">
    <span class="launch-play-ico" aria-hidden="true">▶</span>
    <span class="grow"><span class="title">${esc(title)}</span>${badge?` <span class="badge good">${esc(badge)}</span>`:''}<br>
    <span class="muted small">${esc(meta)}</span></span><span aria-hidden="true">›</span></button>`;
}
function openLaunch(cid){
  if(!db.clients.length){ toast('Najpierw dodaj podopiecznego'); return clientForm(); }
  if(cid) return launchPickClient(cid);
  launchClientId=null;
  openModal(`<h2>▶ Uruchom trening</h2>
    <p class="muted small">Wybierz podopiecznego.</p>
    ${db.clients.length>5?`<input id="launchSearch" type="search" placeholder="Szukaj podopiecznego…" autocomplete="off" oninput="App.launchSearch(this.value)">`:''}
    <div class="list" id="launchClientList" style="margin-top:12px">${launchClientListHtml('')}</div>`);
}
function launchClientListHtml(q){
  const nq=normText(q);
  const list=db.clients.filter((c)=>!nq||normText(c.name).includes(nq));
  if(!list.length) return '<div class="empty">Nie znaleziono podopiecznego.</div>';
  return list.map((c)=>{
    const planned=launchPlannedSessions(c.id);
    const todayS=planned.find((x)=>x.date===today());
    const meta=todayS?`Na dziś: ${todayS.name||'Trening'}`:(planned.length?`Zaplanowane: ${planned.length}`:(c.goal||'Brak zaplanowanych treningów'));
    return `<button type="button" class="row-item launch-row" onclick="App.launchPickClient('${c.id}')">
      <span class="avatar">${esc(initials(c.name))}</span>
      <span class="grow"><span class="title">${esc(c.name)}</span>${todayS?' <span class="badge good">dziś</span>':''}<br>
      <span class="muted small">${esc(meta)}</span></span><span aria-hidden="true">›</span></button>`;
  }).join('');
}
function launchSearch(v){
  const box=document.getElementById('launchClientList');
  if(box) box.innerHTML=launchClientListHtml(v);
}
function launchPickClient(cid){
  const c=clientById(cid); if(!c) return;
  launchClientId=cid;
  const planned=launchPlannedSessions(cid);
  const todayS=planned.filter((x)=>x.date===today());
  const rest=planned.filter((x)=>x.date!==today());
  const own=db.plans||[];
  const section=(title,rows)=>rows?`<h3>${title}</h3><div class="list">${rows}</div>`:'';
  openModal(`<h2>▶ Uruchom trening</h2>
    <p class="muted small">${esc(c.name)} — dotknij trening, aby zacząć od razu.</p>
    ${section('Na dziś',todayS.map((x)=>launchRow(`App.launchSession('${x.id}')`,x.name||'Trening',
      `${fmtDate(x.date)}${x.planName?' • plan: '+x.planName:''} • ćwiczeń: ${(x.exercises||[]).length}`,'dziś')).join(''))}
    ${section('Zaplanowane',rest.map((x)=>launchRow(`App.launchSession('${x.id}')`,x.name||'Trening',
      `${fmtDate(x.date)}${x.planName?' • plan: '+x.planName:''} • ćwiczeń: ${(x.exercises||[]).length}`)).join(''))}
    ${section('Szablony treningów',db.templates.map((t)=>launchRow(`App.launchTemplate('${cid}','${t.id}')`,t.name,
      `ćwiczeń: ${(t.exercises||[]).length}${t.description?' • '+t.description:''}`)).join(''))}
    ${section('Plany',[
      ...own.map((pl)=>launchRow(`App.launchPlanPick('${cid}','own','${pl.id}')`,pl.name,
        `Twój plan • treningów: ${(pl.templateIds||[]).length}`)),
      ...BUILTIN_PLANS.map((pl)=>launchRow(`App.launchPlanPick('${cid}','builtin','${pl.id}')`,pl.name,
        `Plan wbudowany • treningów: ${pl.trainings.length}`))
    ].join(''))}
    <h3>Od zera</h3>
    <div class="list">${launchRow(`App.launchEmpty('${cid}')`,'Pusty trening','Dodasz ćwiczenia w trakcie treningu')}</div>
    <div class="actions"><button class="btn ghost" onclick="App.openLaunch()">‹ Zmień podopiecznego</button></div>`);
}
function launchPlanPick(cid, kind, planId){
  const c=clientById(cid); if(!c) return;
  let name='', rows='';
  if(kind==='builtin'){
    const plan=BUILTIN_PLANS.find((x)=>x.id===planId); if(!plan) return;
    name=plan.name;
    rows=plan.trainings.map((t,idx)=>launchRow(`App.launchPlanTraining('${cid}','builtin','${planId}',${idx})`,
      t.name,`ćwiczeń: ${(t.exercises||[]).length}`)).join('');
  }else{
    const pl=(db.plans||[]).find((x)=>x.id===planId); if(!pl) return;
    name=pl.name;
    const tpls=(pl.templateIds||[]).map((id)=>db.templates.find((t)=>t.id===id)).filter(Boolean);
    rows=tpls.map((t)=>launchRow(`App.launchPlanTraining('${cid}','own','${planId}','${t.id}')`,
      t.name,`ćwiczeń: ${(t.exercises||[]).length}`)).join('')
      ||'<div class="empty">Plan nie ma jeszcze treningów.</div>';
  }
  openModal(`<h2>▶ ${esc(name)}</h2>
    <p class="muted small">${esc(c.name)} — wybierz trening z planu.</p>
    <div class="list">${rows}</div>
    <div class="actions"><button class="btn ghost" onclick="App.launchPickClient('${cid}')">‹ Wróć do wyboru treningu</button></div>`);
}
function launchCreateSession(cid, name, exercises, templateId, planName){
  const s={id:uid(),clientId:cid,templateId:templateId||null,date:today(),name:name||'Trening',
    status:'planned',exercises:JSON.parse(JSON.stringify(exercises||[])),notes:''};
  if(planName) s.planName=planName;
  db.sessions.push(s); saveDb(); closeModal(); startLive(s.id,{created:true});
  return s;
}
function launchSession(sessionId){ closeModal(); startLive(sessionId); }
function launchTemplate(cid, templateId){
  const t=db.templates.find((x)=>x.id===templateId); if(!t) return;
  launchCreateSession(cid,t.name,t.exercises,t.id,null);
}
function launchPlanTraining(cid, kind, planId, ref){
  if(kind==='builtin'){
    const plan=BUILTIN_PLANS.find((x)=>x.id===planId);
    const t=plan&&plan.trainings[ref]; if(!t) return;
    const {tpl}=builtinTrainingTemplate(plan,t,ref);
    launchCreateSession(cid,tpl.name,tpl.exercises,tpl.id,plan.name);
  }else{
    const pl=(db.plans||[]).find((x)=>x.id===planId);
    const t=db.templates.find((x)=>x.id===ref); if(!pl||!t) return;
    launchCreateSession(cid,t.name,t.exercises,t.id,pl.name);
  }
}
function launchEmpty(cid){ launchCreateSession(cid,'Trening',[],null,null); }
function addPlanForClient(cid){
  const c=clientById(cid); if(!c) return;
  const own=db.plans||[];
  const row=(kind,id,name,meta)=>`<button type="button" class="row-item launch-row" onclick="App.assignPlanForm('${kind}','${id}','${cid}')">
    <span class="grow"><span class="title">${esc(name)}</span><br><span class="muted small">${esc(meta)}</span></span>
    <span aria-hidden="true">›</span></button>`;
  openModal(`<h2>+ Dodaj plan</h2>
    <p class="muted small">Wybierz plan dla: ${esc(c.name)}. Treningi planu zostaną zaplanowane w kolejności.</p>
    ${own.length?`<h3>Moje plany</h3><div class="list">${own.map((pl)=>row('own',pl.id,pl.name,`treningów: ${(pl.templateIds||[]).length}`)).join('')}</div>`:''}
    <h3>Plany wbudowane</h3>
    <div class="list">${BUILTIN_PLANS.map((pl)=>row('builtin',pl.id,pl.name,`treningów: ${pl.trainings.length}`)).join('')}</div>`);
}

/* ---------- Trening na żywo ---------- */
const LIVE_KEY='medpro2_live_v1';
let live=null, liveTimer=null, liveAudio=null, liveScrollTop=0;
function saveLive(){ try{ if(live) localStorage.setItem(LIVE_KEY,JSON.stringify(live)); else localStorage.removeItem(LIVE_KEY); }catch(e){} }
function loadLive(){ try{ const raw=localStorage.getItem(LIVE_KEY); if(raw) live=JSON.parse(raw); }catch(e){} }
function startLive(sessionId,opts){
  const s=db.sessions.find((x)=>x.id===sessionId);
  if(!s){ toast('Nie znaleziono treningu'); return; }
  if(live && live.sessionId!==sessionId){
    if(!confirm('Trwa inny trening na żywo. Porzucić go i zacząć ten?')) return;
    discardLiveSession(live); live=null; saveLive();
  }
  if(!live || live.sessionId!==sessionId){
    live={sessionId:s.id,clientId:s.clientId,name:s.name||'Trening',startedAt:Date.now(),restEndsAt:null,restTotal:0,
      created:!!(opts&&opts.created),
      original:JSON.parse(JSON.stringify({date:s.date,status:s.status,name:s.name,notes:s.notes||'',
        templateId:s.templateId||null,planName:s.planName||null,exercises:s.exercises||[]})),
      exercises:(s.exercises||[]).map((e)=>({exerciseId:e.exerciseId,name:e.name,rest:Number(e.rest)||90,
        superset:e.superset||'',setType:e.setType||'robocza',
        sets:Array.from({length:Math.max(1,Number(e.sets)||1)},()=>({weight:e.weight??'',reps:e.reps??'',done:false}))}))};
    saveLive(); liveScrollTop=0;
  }
  renderLive();
}
function liveRoot(){
  let root=document.getElementById('liveRoot');
  if(!root){ root=document.createElement('div'); root.id='liveRoot'; document.body.appendChild(root); }
  return root;
}
function renderLive(opts){
  if(!live) return;
  const prevList=document.querySelector('.live-list');
  if(prevList) liveScrollTop=prevList.scrollTop;
  const bar=document.getElementById('liveBar'); if(bar) bar.remove();
  document.body.classList.remove('has-live-bar');
  clearInterval(liveBarClock); liveBarClock=null;
  const c=clientById(live.clientId);
  const totalSets=live.exercises.reduce((a,e)=>a+e.sets.length,0);
  const doneSets=live.exercises.reduce((a,e)=>a+e.sets.filter((x)=>x.done).length,0);
  liveRoot().innerHTML=`<div class="live-back"><div class="live" role="dialog" aria-modal="true" aria-label="Trening na żywo">
    <div class="live-head">
      <div><div class="live-title">▶ ${esc(live.name)}</div>
      <div class="muted small">${esc(c?c.name:'')} • serie ${doneSets}/${totalSets} • czas: <b id="liveElapsed">0:00</b></div></div>
      <button type="button" class="picker-close" aria-label="Zamknij (trening zapisze się w tle)" onclick="App.closeLive()">×</button>
    </div>
    <div class="progress live-progress"><i style="width:${totalSets?Math.round(doneSets/totalSets*100):0}%"></i></div>
    <div id="liveTimer"></div>
    <div class="live-list" onscroll="App.liveListScroll(this.scrollTop)">
    ${live.exercises.map((e,ei)=>{
      const ss=e.superset||'';
      const ssPrev=ss&&ei>0&&live.exercises[ei-1].superset===ss;
      const ssNext=ss&&ei<live.exercises.length-1&&live.exercises[ei+1].superset===ss;
      const rec=exerciseRecords(live.clientId,e.exerciseId,live.sessionId);
      const isPR=!isWarmup(e)&&e.sets.some((set)=>set.done&&beatsRecord(rec,set.weight,set.reps));
      const liveEx=exById(e.exerciseId);
      return `<div class="live-ex${ss?' live-ss ss-'+esc(ss):''}${ssPrev?' ss-not-first':''}${ssNext?' ss-not-last':''}">
      <div class="live-ex-head">${liveEx?`<span class="live-thumb">${exerciseIllustration(liveEx)}</span>`:''}<div class="live-ex-name">${ei+1}. ${esc(e.name)} ${isPR?prBadgeHtml():''}${exerciseMetaBadges(e)}</div>
      <button type="button" class="btn secondary small" aria-label="Usuń ćwiczenie" onclick="App.liveRemoveExercise(${ei})">Usuń</button></div>
      ${suggestionHtml(live.clientId,e.exerciseId,live.sessionId)}
      ${e.sets.map((set,si)=>`<div class="live-set ${set.done?'done':''}">
        <button type="button" class="live-check" aria-label="Seria ${si+1} ${set.done?'zrobiona':'do zrobienia'}"
          onclick="App.liveToggleSet(${ei},${si})">${set.done?'✓':si+1}</button>
        <label class="live-field"><span>kg</span><input type="number" inputmode="decimal" min="0" step="0.5" value="${set.weight}"
          onchange="App.liveSetField(${ei},${si},'weight',this.value)"></label>
        <label class="live-field"><span>powt.</span><input type="number" inputmode="numeric" min="0" step="1" value="${set.reps}"
          onchange="App.liveSetField(${ei},${si},'reps',this.value)"></label>
      </div>`).join('')}
      <div class="live-set-btns">
        <button type="button" class="btn secondary small" onclick="App.liveAddSet(${ei})">+ seria</button>
        ${e.sets.length>1?`<button type="button" class="btn secondary small" onclick="App.liveRemoveSet(${ei})">− seria</button>`:''}
      </div>
    </div>`;}).join('') || '<div class="empty">Brak ćwiczeń – dodaj pierwsze przyciskiem poniżej.</div>'}
    <button type="button" class="btn secondary live-add-btn" onclick="App.liveOpenAdd()">+ Dodaj ćwiczenie</button>
    </div>
    <div class="live-foot">
    <button type="button" class="btn live-finish-btn" onclick="App.finishLive()">Zakończ trening</button>
    <div class="live-sub-actions">
      <button type="button" class="btn secondary small" title="Pauza (zapisz w tle)" aria-label="Pauza (zapisz w tle)" onclick="App.closeLive()">⏸ Pauza</button>
      <button type="button" class="btn danger small" title="Anuluj trening (nie zapisuj)" aria-label="Anuluj trening (nie zapisuj)" onclick="App.cancelLive()">Anuluj</button>
    </div>
    </div>
  </div></div>`;
  const list=document.querySelector('.live-list');
  if(list){
    if(opts&&opts.scrollToBottom){ list.scrollTop=list.scrollHeight; }
    else { list.scrollTop=liveScrollTop; }
    liveScrollTop=list.scrollTop;
  }
  tickLiveTimer();
}
function liveListScroll(v){ liveScrollTop=v; }
let liveBarClock=null;
function renderLiveBar(){
  let bar=document.getElementById('liveBar');
  const liveOpen=!!document.querySelector('.live-back');
  if(!live||liveOpen){ if(bar) bar.remove(); document.body.classList.remove('has-live-bar');
    clearInterval(liveBarClock); liveBarClock=null; return; }
  document.body.classList.add('has-live-bar');
  if(!bar){ bar=document.createElement('button'); bar.id='liveBar'; bar.type='button';
    bar.onclick=()=>renderLive(); document.body.appendChild(bar); }
  const total=live.exercises.reduce((a,e)=>a+e.sets.length,0);
  const done=live.exercises.reduce((a,e)=>a+e.sets.filter((x)=>x.done).length,0);
  const c=clientById(live.clientId);
  const rest=live.restEndsAt?Math.max(0,Math.ceil((live.restEndsAt-Date.now())/1000)):null;
  bar.innerHTML=`<span class="live-bar-sets">${done}/${total}</span>
    <span class="live-bar-main"><b>▶ ${esc(live.name)}</b>${c?' • '+esc(c.name):''}</span>
    <span class="live-bar-time">${rest!==null?'przerwa '+fmtElapsed(rest*1000):fmtElapsed(Date.now()-(live.startedAt||Date.now()))}</span>`;
  clearInterval(liveBarClock); liveBarClock=setInterval(renderLiveBar,1000);
}
function closeLive(){
  clearInterval(liveTimer); liveTimer=null;
  clearInterval(liveClock); liveClock=null;
  const root=document.getElementById('liveRoot'); if(root) root.innerHTML='';
  render(); renderLiveBar();
}
function liveOpenAdd(){
  pickerState={row:null,liveAdd:true,q:'',cat:'',muscle:''};
  let root=document.getElementById('pickerRoot');
  if(!root){ root=document.createElement('div'); root.id='pickerRoot'; document.body.appendChild(root); }
  root.innerHTML=`<div class="picker-back" onclick="if(event.target===this)App.closeExercisePicker()">
    <div class="picker" role="dialog" aria-modal="true" aria-label="Dodaj ćwiczenie do treningu">
      <div class="picker-head"><div class="picker-title">Dodaj ćwiczenie</div>
      <button type="button" class="picker-close" aria-label="Zamknij" onclick="App.closeExercisePicker()">×</button></div>
      <input id="pickerSearch" class="picker-search" type="search" placeholder="Szukaj: np. wyciskanie, przysiad, bark…"
        autocomplete="off" oninput="App.pickerSearch(this.value)">
      <div class="picker-chips" id="pickerCats"></div>
      <div class="picker-chips picker-muscles" id="pickerMuscles"></div>
      <div class="picker-list" id="pickerList"></div>
    </div></div>`;
  renderPicker();
  setTimeout(()=>{ const i=document.getElementById('pickerSearch'); if(i) i.focus(); },60);
}
function liveAddExercise(id){
  if(!live) return;
  const ex=exById(id); if(!ex) return;
  const lastPerf=lastExercisePerformance(live.clientId,id,live.sessionId); const last=lastPerf?lastPerf.exercise:null;
  live.exercises.push({exerciseId:id,name:ex.name,rest:90,superset:'',setType:'robocza',
    sets:Array.from({length:3},()=>({weight:last?last.weight??'':'',reps:last?last.reps??'':'',done:false}))});
  saveLive(); renderLive({scrollToBottom:true}); toast('Dodano: '+ex.name);
}
function liveRemoveExercise(ei){
  if(!live) return;
  const e=live.exercises[ei];
  if(e.sets.some((x)=>x.done) && !confirm('Usunąć „'+e.name+'” mimo odhaczonych serii?')) return;
  live.exercises.splice(ei,1); saveLive(); renderLive();
}
function liveAddSet(ei){
  if(!live) return;
  const sets=live.exercises[ei].sets, last=sets[sets.length-1]||{weight:'',reps:''};
  sets.push({weight:last.weight,reps:last.reps,done:false}); saveLive(); renderLive();
}
function liveRemoveSet(ei){
  if(!live) return;
  const sets=live.exercises[ei].sets;
  if(sets.length>1) sets.pop();
  saveLive(); renderLive();
}
function fmtElapsed(ms){
  const sec=Math.max(0,Math.floor(ms/1000)), h=Math.floor(sec/3600), m=Math.floor(sec%3600/60), ss=String(sec%60).padStart(2,'0');
  return h?h+':'+String(m).padStart(2,'0')+':'+ss:m+':'+ss;
}
function liveSetField(ei,si,field,value){
  if(!live) return;
  live.exercises[ei].sets[si][field]=value===''?'':Number(String(value).replace(',','.'));
  saveLive();
}
function liveToggleSet(ei,si){
  if(!live) return;
  const set=live.exercises[ei].sets[si];
  set.done=!set.done;
  saveLive();
  if(set.done){
    const rest=Number(live.exercises[ei].rest)||90;
    live.restTotal=rest; live.restEndsAt=Date.now()+rest*1000; saveLive();
  }
  renderLive();
}
function liveRestAdjust(sec){
  if(!live||!live.restEndsAt) return;
  live.restEndsAt=Math.max(Date.now(),live.restEndsAt+sec*1000);
  live.restTotal=Math.max(1,Math.round((live.restEndsAt-Date.now())/1000));
  saveLive(); tickLiveTimer();
}
function liveRestSkip(){
  if(!live) return;
  live.restEndsAt=null; saveLive(); tickLiveTimer();
}
function beepLive(){
  try{
    liveAudio=liveAudio||new (window.AudioContext||window.webkitAudioContext)();
    [0,0.25,0.5].forEach((off)=>{
      const o=liveAudio.createOscillator(), g=liveAudio.createGain();
      o.frequency.value=880; o.connect(g); g.connect(liveAudio.destination);
      g.gain.setValueAtTime(0.001,liveAudio.currentTime+off);
      g.gain.exponentialRampToValueAtTime(0.25,liveAudio.currentTime+off+0.03);
      g.gain.exponentialRampToValueAtTime(0.001,liveAudio.currentTime+off+0.22);
      o.start(liveAudio.currentTime+off); o.stop(liveAudio.currentTime+off+0.25);
    });
  }catch(e){}
  if(navigator.vibrate) navigator.vibrate([200,100,200,100,400]);
}
let liveClock=null;
function tickLiveClock(){
  const el=document.getElementById('liveElapsed');
  if(!el||!live){ clearInterval(liveClock); liveClock=null; return; }
  el.textContent=fmtElapsed(Date.now()-(live.startedAt||Date.now()));
}
function tickLiveTimer(){
  const el=document.getElementById('liveTimer');
  clearInterval(liveTimer); liveTimer=null;
  clearInterval(liveClock); liveClock=setInterval(tickLiveClock,1000); tickLiveClock();
  if(!live||!el) return;
  const draw=()=>{
    const box=document.getElementById('liveTimer');
    if(!box||!live){ clearInterval(liveTimer); liveTimer=null; return; }
    if(!live.restEndsAt){ box.innerHTML=''; clearInterval(liveTimer); liveTimer=null; return; }
    const left=Math.ceil((live.restEndsAt-Date.now())/1000);
    if(left<=0){
      live.restEndsAt=null; saveLive();
      box.innerHTML='<div class="live-timer done">Przerwa skończona – następna seria! 💪</div>';
      beepLive(); clearInterval(liveTimer); liveTimer=null; return;
    }
    const mm=Math.floor(left/60), ss=String(left%60).padStart(2,'0');
    box.innerHTML=`<div class="live-timer"><span>Przerwa: <b>${mm}:${ss}</b></span>
      <span class="live-timer-btns"><button type="button" class="btn secondary small" onclick="App.liveRestAdjust(30)">+30 s</button>
      <button type="button" class="btn small" onclick="App.liveRestSkip()">Pomiń</button></span></div>`;
  };
  draw();
  if(live.restEndsAt) liveTimer=setInterval(draw,250);
}
let lastFinishedLive=null;
function discardLiveSession(info){
  if(!info||!info.sessionId) return false;
  const idx=db.sessions.findIndex((x)=>x.id===info.sessionId);
  if(idx<0) return false;
  if(info.created){ db.sessions.splice(idx,1); }
  else{
    const s=db.sessions[idx], o=info.original;
    if(o){
      s.status=o.status||'planned'; s.date=o.date||s.date; s.name=o.name||s.name;
      s.notes=o.notes||''; s.templateId=o.templateId||null;
      if(o.planName) s.planName=o.planName; else delete s.planName;
      s.exercises=JSON.parse(JSON.stringify(o.exercises||[]));
    }else{ s.status='planned'; }
  }
  saveDb(); return true;
}
function clearLiveState(){
  live=null; saveLive();
  clearInterval(liveTimer); liveTimer=null;
  clearInterval(liveClock); liveClock=null;
  const root=document.getElementById('liveRoot'); if(root) root.innerHTML='';
  render(); renderLiveBar();
}
function cancelLive(){
  if(!live) return;
  const doneCount=live.exercises.reduce((a,e)=>a+e.sets.filter((x)=>x.done).length,0);
  const warn=doneCount?` Masz odhaczone serie (${doneCount}) – też znikną.`:'';
  if(!confirm('Anulować ten trening? Nie zostanie zapisany w historii podopiecznego.'+warn)) return;
  discardLiveSession(live);
  clearLiveState();
  toast('Trening anulowany — nie zapisano');
}
function deleteFinishedLive(){
  if(!lastFinishedLive) return;
  const warn=lastFinishedLive.doneCount?` Wykonane serie (${lastFinishedLive.doneCount}) też znikną.`:'';
  if(!confirm('Usunąć ten trening? Nie zostanie zapisany w historii podopiecznego.'+warn)) return;
  discardLiveSession(lastFinishedLive);
  lastFinishedLive=null;
  closeModal(); render();
  toast('Trening usunięty — nie zapisano');
}
function finishLive(){
  if(!live) return;
  const s=db.sessions.find((x)=>x.id===live.sessionId);
  const doneCount=live.exercises.reduce((a,e)=>a+e.sets.filter((x)=>x.done).length,0);
  if(doneCount===0 && !confirm('Nie odhaczono żadnej serii. Zakończyć mimo to?')) return;
  const volume=live.exercises.filter((e)=>!isWarmup(e)).reduce((a,e)=>
    a+e.sets.filter((x)=>x.done).reduce((b,set)=>b+(Number(set.weight)||0)*(Number(set.reps)||0),0),0);
  const prCandidates=live.exercises.flatMap((e)=>e.sets.filter((x)=>x.done)
    .map((set)=>({exerciseId:e.exerciseId,name:e.name,weight:set.weight,reps:set.reps,setType:e.setType})));
  const prs=detectNewPRs(live.clientId,prCandidates,live.sessionId);
  const clientName=clientById(live.clientId)?.name||'';
  const workoutName=live.name;
  if(s){
    s.status='done'; s.date=today();
    s.exercises=live.exercises.map((e,i)=>{
      const orig=(s.exercises||[])[i]||{};
      const doneSets=e.sets.filter((x)=>x.done);
      const use=doneSets.length?doneSets:e.sets;
      const weights=use.map((x)=>Number(x.weight)||0);
      const repsList=use.map((x)=>Number(x.reps)||0);
      return {...orig,exerciseId:e.exerciseId,name:e.name,
        superset:e.superset||'',setType:e.setType||'robocza',
        sets:doneSets.length||e.sets.length,
        reps:repsList.length?Math.round(repsList.reduce((a,b)=>a+b,0)/repsList.length):0,
        weight:weights.length?Math.max(...weights):0};
    });
    saveDb();
  }
  const dur=fmtElapsed(Date.now()-(live.startedAt||Date.now()));
  lastFinishedLive={sessionId:live.sessionId,created:!!live.created,original:live.original||null,doneCount};
  clearLiveState();
  openModal(`<h2>✅ Trening zakończony</h2>
    <p class="muted small">${esc(workoutName)}${clientName?' • '+esc(clientName):''}</p>
    <div class="grid3" style="margin:12px 0">
      <div class="stat"><div class="num">${dur}</div><div class="lbl">Czas treningu</div></div>
      <div class="stat"><div class="num">${fmt(volume,0)} kg</div><div class="lbl">Objętość (bez rozgrzewkowych)</div></div>
      <div class="stat"><div class="num">${doneCount}</div><div class="lbl">Wykonane serie</div></div>
    </div>
    ${prs.length?`<h3>🏆 Nowe rekordy (${prs.length})</h3>
      ${prs.map((pr)=>`<p style="margin:8px 0">${prBadgeHtml()} <b>${esc(pr.name)}</b> – ${pr.weight?fmt(pr.weight)+' kg × ':''}${pr.reps} powt.${pr.oneRm?' • 1RM ok. '+fmt(pr.oneRm)+' kg':''}</p>`).join('')}`
      :'<p class="muted">Bez nowych rekordów – solidna robota, progresja przyjdzie z kolejnymi treningami.</p>'}
    <div class="actions summary-actions"><button class="btn summary-close" onclick="App.closeModal()">Zamknij</button>
      <button class="btn danger summary-delete" title="Usuń ten trening" aria-label="Usuń ten trening" onclick="App.deleteFinishedLive()">🗑 Usuń</button></div>`);
}
loadLive();


/* ---------- Szybkie akcje (FAB) + wyszukiwarka globalna ---------- */
function toggleFab(force){
  const menu=document.getElementById('fabMenu'), btn=document.getElementById('fabBtn');
  if(!menu||!btn) return;
  const open=force!==undefined?force:menu.hidden;
  menu.hidden=!open;
  btn.setAttribute('aria-expanded',String(open));
  btn.classList.toggle('open',open);
}
function quickAction(kind){
  toggleFab(false);
  if(kind==='client') return clientForm();
  if(kind==='session') return sessionForm('');
  if(kind==='template') return templateForm();
  if(kind==='plan') return planForm();
  if(kind==='measurement'||kind==='note'){
    if(!db.clients.length){ toast('Najpierw dodaj podopiecznego'); return clientForm(); }
    if(db.clients.length===1) return quickPick(kind,db.clients[0].id);
    openModal(`<h2>${kind==='measurement'?'Nowy pomiar':'Nowa notatka'} – wybierz podopiecznego</h2>
      <div class="list">${db.clients.map((c)=>`<button class="row-item" onclick="App.quickPick('${kind}','${c.id}')">
        <span class="avatar">${esc(initials(c.name))}</span>
        <span class="grow"><span class="title">${esc(c.name)}</span></span><span>›</span></button>`).join('')}</div>`);
  }
}
function quickPick(kind,cid){
  closeModal();
  if(kind==='measurement'){ go('client',cid,'pomiary'); measurementForm(cid); }
  else go('client',cid,'notatki');
}
function openGlobalSearch(){
  toggleFab(false);
  let root=document.getElementById('searchRoot');
  if(!root){ root=document.createElement('div'); root.id='searchRoot'; document.body.appendChild(root); }
  root.innerHTML=`<div class="picker-back search-back" onclick="if(event.target===this)App.closeGlobalSearch()">
    <div class="picker" role="dialog" aria-modal="true" aria-label="Wyszukiwarka">
      <div class="picker-head"><div class="picker-title">🔍 Szukaj</div>
      <button type="button" class="picker-close" aria-label="Zamknij" onclick="App.closeGlobalSearch()">×</button></div>
      <input id="globalSearchInput" class="picker-search" type="search" autocomplete="off"
        placeholder="Podopieczny, ćwiczenie, szablon, plan…" oninput="App.globalSearchInput(this.value)">
      <div class="picker-list" id="globalSearchResults"></div>
    </div></div>`;
  renderGlobalSearchResults('');
  setTimeout(()=>{ const i=document.getElementById('globalSearchInput'); if(i) i.focus(); },60);
}
function closeGlobalSearch(){
  const root=document.getElementById('searchRoot'); if(root) root.innerHTML='';
}
function globalSearchInput(v){ renderGlobalSearchResults(v); }
function renderGlobalSearchResults(q){
  const box=document.getElementById('globalSearchResults'); if(!box) return;
  if(!String(q||'').trim()){
    box.innerHTML=`<div class="empty"><div class="empty-ico" aria-hidden="true">🔍</div>
      <div class="empty-title">Czego szukasz?</div>
      <p>Wpisz nazwisko podopiecznego, nazwę ćwiczenia, szablonu albo planu. Działa też bez polskich znaków.</p></div>`;
    return;
  }
  const r=globalSearchResults(q);
  const item=(kind,id,name,meta)=>`<button type="button" class="picker-item" onclick="App.searchGo('${kind}','${esc(id)}')">
    <span class="picker-item-main"><span class="picker-item-name">${esc(name)}</span>
    <span class="picker-item-meta">${esc(meta)}</span></span><span>›</span></button>`;
  const group=(title,items)=>items.length?`<div class="picker-group">${title} <span class="muted">(${items.length})</span></div>${items.join('')}`:'';
  const html=
    group('Podopieczni',r.clients.map((c)=>item('client',c.id,c.name,c.goal||'Profil podopiecznego')))+
    group('Ćwiczenia',r.exercises.map((e)=>item('exercise',e.id,e.name,`${e.category} · ${e.muscle} · ${e.equipment}`)))+
    group('Szablony treningów',r.templates.map((t)=>item('template',t.id,t.name,`ćwiczeń: ${(t.exercises||[]).length}`)))+
    group('Plany',r.plans.map((pl)=>item('plan',pl.id,pl.name,pl.kind==='builtin'?'Plan wbudowany':'Twój plan')));
  box.innerHTML=html||'<div class="empty">Brak wyników. Sprawdź pisownię albo wpisz krótszą frazę.</div>';
}
function searchGo(kind,id){
  closeGlobalSearch();
  if(kind==='client') go('client',id,'pomiary');
  else if(kind==='exercise') exerciseDetail(id);
  else if(kind==='template') go('trainings');
  else if(kind==='plan') go('plans');
}

/* ---------- API dla widoków + start ---------- */
let deferredInstallPrompt=null;
window.addEventListener('beforeinstallprompt',(e)=>{e.preventDefault();deferredInstallPrompt=e;});
window.addEventListener('appinstalled',()=>{deferredInstallPrompt=null;toast('MedPro2.0 zainstalowana');});
async function installApp(){
  if(window.matchMedia('(display-mode: standalone)').matches){toast('Aplikacja jest już zainstalowana');return;}
  if(deferredInstallPrompt){
    deferredInstallPrompt.prompt();
    const choice=await deferredInstallPrompt.userChoice.catch(()=>null);
    deferredInstallPrompt=null;
    if(choice&&choice.outcome==='accepted')toast('Instaluję MedPro2.0…');
    return;
  }
  toast('Otwórz w Chrome i wybierz z menu ⋮: Zainstaluj aplikację');
  const hint=document.getElementById('installHint');
  if(hint)hint.textContent='Chrome nie udostępnił jeszcze instalacji automatycznie. Odśwież stronę w Chrome na Androidzie, poczekaj kilka sekund i wybierz z menu ⋮ opcję „Zainstaluj aplikację” albo „Dodaj do ekranu głównego”. Jeśli używasz innej przeglądarki (np. Samsung Internet), przełącz się na Chrome.';
}
window.App={
  go, closeModal, clientForm, saveClient, deleteClient,
  measurementForm, saveMeasurement, deleteMeasurement,
  painForm, savePain, deletePain, toggleZone, setVas,
  testForm, saveTest, deleteTest, testSelectChanged,
  templateForm, saveTemplate, deleteTemplate, assignForm, assignTemplate,
  sessionForm, saveSession, deleteSession, loadTemplateIntoSession,
  exerciseDetail, customExerciseForm, saveCustomExercise, deleteCustomExercise, customPhotoChanged, customPhotoRemove,
  printReport, saveReportNotes, exportData, importData, clearData, loadSample,
  openLaunch, launchSearch, launchPickClient, launchPlanPick, launchSession, launchTemplate, launchPlanTraining, launchEmpty, addPlanForClient,
  startLive, closeLive, finishLive, cancelLive, deleteFinishedLive, liveToggleSet, liveSetField, liveListScroll, liveRestAdjust, liveRestSkip,
  liveOpenAdd, liveRemoveExercise, liveAddSet, liveRemoveSet,
  toggleDictation, saveNote, deleteNote, usePlan, assignBuiltinTraining, assignPlanForm, assignPlan, planForm, savePlan, deletePlan,
  printWorkoutCard, printDocument, downloadReportHtml,
  downloadPrintHtml:()=>downloadPrintHtml(currentPrintTitle,'medpro2-dokument-'+today()+'.html'),
  setAccent, setTextSize, setTrainerName, setTheme, showWelcome, finishWelcome, toggleSection,
  toggleFab, quickAction, quickPick, openGlobalSearch, closeGlobalSearch, globalSearchInput, searchGo,
  saveBackupSettings, removeBackupToken, checkBackupConnection, restoreBackup, resolveSyncConflict,
  installApp, openExercisePicker, closeExercisePicker, pickerSearch, pickerSetCat, pickerSetMuscle, pickerChoose,
  syncNow:()=>performSync({manual:true}),
  backupNow:()=>performBackup({manual:true}),
  clientSearch:(v)=>{ui.clientQ=v;document.getElementById('clientList').innerHTML=clientListHtml();},
  exSearch:(v)=>{ui.exQ=v;document.getElementById('exerciseList').innerHTML=exerciseListHtml();},
  setExFilter:(k,v)=>{ui[k]=v;render();},
  clearExFilters:()=>{ui.exQ='';ui.exCat='';ui.exMuscle='';ui.exEquip='';render();},
  setPeriod:(p)=>{ui.period=p;render();},
  setReportPreset:(p)=>{ui.reportPreset=p;render();},
  setReportDate:(which,val)=>{if(which==='from')ui.reportFrom=val;else ui.reportTo=val;render();},
  setMeasChart:(v)=>{ui.measChart=v;render();},
  setTestChart:(v)=>{ui.testChart=v;render();},
  setProgExercise:(v)=>{ui.progExercise=v;render();},
  addExerciseRow:(containerId)=>{document.getElementById(containerId).insertAdjacentHTML('beforeend',exerciseRowHtml({}));}
};
document.querySelectorAll('.nav-btn').forEach((b)=>b.addEventListener('click',()=>go(b.dataset.nav)));
function updateNetBadge(){
  const el=document.getElementById('netBadge');
  el.textContent=navigator.onLine?'Online • offline-ready':'Offline – dane lokalne';
}
window.addEventListener('offline',updateNetBadge);
updateNetBadge();
applyPrefs();
render();
maybeShowWelcome();
startSyncWatchers();
maybeAutoBackupPending();
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then((reg)=>{
    reg.update().catch(()=>{});
  }).catch(()=>{});
  // Nowa wersja przejęła kontrolę w trakcie używania: pokaż pasek odświeżenia
  // zamiast przeładowywać stronę pod ręką (np. w połowie formularza).
  navigator.serviceWorker.addEventListener('controllerchange', ()=>{
    if(!hadController || document.getElementById('updateBar')) return;
    const bar = document.createElement('button');
    bar.id = 'updateBar';
    bar.type = 'button';
    bar.textContent = 'Dostępna nowa wersja MedPro2.0 — dotknij, aby odświeżyć';
    bar.addEventListener('click', ()=>location.reload());
    document.body.appendChild(bar);
  });
}
