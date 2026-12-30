/* Finite Refinishing Field Guide — app
   Hash-routed single page. Views: #home, #phase-N, #technique, #products, #hazards, #safety, #etch,
   #surrounds, #antislip, #supply, #defects, #qc, #care, #printouts.
   Field tools (v0.3): job clock with timers and return-to-service calculator, step check-off per job,
   search across the active language, menu sheet for phones. All state is localStorage, per phone. */
(function(){
  let lang = 'en';
  try { lang = localStorage.getItem('frfg-lang') === 'es' ? 'es' : 'en'; } catch(e){}
  let G = lang === 'es' && window.GUIDE_ES ? window.GUIDE_ES : window.GUIDE;
  const ES = window.UI_ES || {};
  const t = s => (lang === 'es' && ES[s]) ? ES[s] : s;
  function setLang(l){ lang = l; try { localStorage.setItem('frfg-lang', l); } catch(e){} G = (l === 'es' && window.GUIDE_ES) ? window.GUIDE_ES : window.GUIDE; document.documentElement.lang = l; const k = panelKind; applyStatic(); render(); if (k) openPanel(k); }
  function applyStatic(){ document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.getAttribute('data-i18n')); }); const b = document.getElementById('langbtn'); if (b) b.textContent = lang === 'es' ? 'EN' : 'ES'; if (typeof buildMenu === 'function') buildMenu(); if (typeof tick === 'function') tick(); }
  const $ = (s, r=document) => r.querySelector(s);
  const el = (tag, attrs={}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k,v] of Object.entries(attrs)) {
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v);
    }
    for (const k of kids.flat(Infinity)) if (k != null) n.append(k.nodeType ? k : document.createTextNode(k));
    return n;
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const tag = kind => el('span', {class:'tag '+kind}, kind === 'added' ? t('best practice') : t('verify'));
  const icon = {
    eye: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    cam: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    gate: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/></svg>',
    warn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  };

  /* ---------- figure slot with Gemini prompt ---------- */
  const HAVE = new Set(['01-inspection','04-repairs','06-primer','02-protection','03-cleaning','05-final-prep','07-topcoat','08-finish-inspection','09-cure-cleanup','11-customer','tech-test-pattern','tech-six-controls']);
  const figSrc = name => HAVE.has(name) ? `assets/figures/${name}.jpg` : null;
  function slot(fig, img){
    if (!fig) return null;
    img = img || fig.img || null;
    const pre = el('pre', {class:'hidden'}, fig.prompt);
    const btn = el('button', {class:'prompt-btn', onclick: () => {
      pre.classList.toggle('hidden'); btn.textContent = pre.classList.contains('hidden') ? t('image prompt') : t('hide prompt');
    }}, t('image prompt'));
    return el('figure', {class:'slot'},
      img ? el('img', {src: img, alt: fig.cap, loading:'lazy'}) : el('div', {class:'art'}, t('illustration slot · generate from prompt')),
      el('figcaption', {}, el('span', {}, fig.cap), btn),
      pre);
  }

  const hero = (eyebrow, title, lede, extra) => el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, eyebrow), el('h2', {}, title),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, lede, extra || null)));
  const panel = (title, ...kids) => el('div', {class:'panel'}, el('h3', {}, title), ...kids);
  const kv = rows => el('dl', {class:'read kv'}, rows.map(([k,d]) => [el('dt', {}, k), el('dd', {}, d)]));

  function etch(){
    const E = G.etch; const v = el('div');
    v.append(hero(t('Decision record'), t('Etch decision'), E.summary, tag('added')));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      panel(t('What the bottle is'), el('ul', {class:'plain'}, E.whatItIs.map(x => el('li', {}, x)))),
      panel(t('Decision by substrate'), el('table', {class:'tbl'}, el('tbody', {}, E.decision.map(([a,b]) => el('tr', {}, el('td', {}, a), el('td', {}, b))))))))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'}, E.routes.map((r,i) => el('div', {class:'panel route' + (i===0 ? ' std' : '')},
      el('div', {class:'eyebrow'}, i===0 ? t('Company standard') : t('Exception only')), el('h3', {}, r.name),
      el('ol', {class:'plain'}, r.steps.map(x => el('li', {}, x))),
      el('h4', {style:'margin-top:14px;color:var(--ok)'}, t('For')), el('ul', {class:'plain'}, r.pros.map(x => el('li', {}, x))),
      el('h4', {style:'margin-top:14px;color:var(--safety)'}, t('Against')), el('ul', {class:'plain'}, r.cons.map(x => el('li', {}, x)))))))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      panel(t('How to settle it with data'), el('ol', {class:'plain'}, E.validate.map(x => el('li', {}, x)))),
      panel(t('One phone call'), el('p', {}, E.ask), el('p', {class:'muted'}, t('Until that answer is on this page, Route A stands as the standard because it is the manufacturer-label reading, the safer process, and the one that keeps HF out of a hotel.')))))));
    return v;
  }

  function safety(){
    const S = G.safety; const v = el('div');
    v.append(hero(t('Who is protected'), t('Safety: personal, staff, guest'), t('Three groups of people are in or near every job. Each one gets its own rules. The Hazard Center lists the chemicals; this page lists the people.'), tag('added')));
    [S.personal, S.staff, S.guest].forEach(grp => v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('h2', {}, grp.h))),
      el('div', {class:'panel'}, kv(grp.items))))));
    return v;
  }

  function surrounds(){
    const R = G.surrounds; const v = el('div');
    v.append(hero(t('Beyond the tub'), t('Surrounds and tile'), R.intro, tag('added')));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'}, R.types.map(ty => panel(ty.t, el('ol', {class:'plain'}, ty.steps.map(x => el('li', {}, x)))))))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'watch'}, el('h4', {html: icon.warn + t(' What to watch for')}), el('ul', {}, R.watch.map(x => el('li', {}, x)))))));
    return v;
  }

  function antislip(){
    const A = G.antislip; const v = el('div');
    v.append(hero(t('Phase 7 detail'), t('Anti-slip floor'), A.why, tag('added')));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      panel(t('Procedure'), el('p', {class:'muted'}, A.when), el('ol', {class:'plain'}, A.steps.map(x => el('li', {}, x)))),
      el('div', {}, el('img', {src:'assets/photos/antislip.jpg', alt:'Anti-slip granules bottle', style:'border-radius:10px;box-shadow:var(--shadow);width:100%;max-height:420px;object-fit:cover'}))))));
    return v;
  }

  function supply(){
    const U = G.supply; const v = el('div');
    v.append(hero(t('Reorder'), t('Suppliers and truck kit'), U.note, tag('added')));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      panel(t('Vendors'), el('table', {class:'tbl'}, el('thead', {}, el('tr', {}, el('th', {}, 'Vendor'), el('th', {}, t('Contact')), el('th', {}, t('What')))), el('tbody', {}, U.vendors.map(r => el('tr', {}, r.map(c => el('td', {}, c))))))),
      panel(t('Truck kit, per job'), el('ul', {class:'plain'}, U.kit.map(x => el('li', {}, x))))))));
    return v;
  }

  function printouts(){
    const cards = [
      { file:'print/care-card.html', size:'6 × 4 in postcard', title: t('Care card'), who: t('Left in every bathroom we refinish. Front: do-not-use-before date and time. Back: six care rules with pictograms, technician and supervisor line.'), paper: t('14 pt matte postcard stock, double-sided, short-edge flip.'), h: 4/6 },
      { file:'print/safety-card.html', size:'5.5 × 8.5 in', title: t('Safety card'), who: t('Attached to every work order. Front: the three hard stops, the respirator rule, every-job rules. Back: emergency card filled in before the job, HF first aid, room handoff checks.'), paper: t('Half-letter, double-sided, long-edge flip. Two per letter sheet.'), h: 8.5/5.5 },
      { file:'print/signoff-card.html', size:'5.5 × 8.5 in', title: t('Final sign-off card'), who: t('Attached to every work order. Front: job info and the 13-point finish inspection, signed on spray day. Back: 5 return-to-service checks, deficiencies, photo set, approval, signed after cure.'), paper: t('Half-letter, double-sided, long-edge flip.'), h: 8.5/5.5 },
    ];
    const v = el('div');
    v.append(hero(t('Paper'), t('Print-outs'), t('Three cards that leave the site and go into the world: one stays in the bathroom, two ride with the work order. Each opens as its own print-ready page with an English/Spanish switch and a Print button. Print at 100%, no scaling.'), tag('added')));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'print-grid'}, cards.map(c => el('div', {class:'pcard'},
      el('div', {class:'preview'}, el('iframe', {src: c.file, title: c.title, loading:'lazy', scrolling:'no', tabindex:'-1'})),
      el('div', {class:'pbody'},
        el('div', {class:'eyebrow'}, c.size), el('h3', {}, c.title), el('p', {}, c.who), el('p', {class:'muted', style:'font-size:.85rem'}, c.paper),
        el('div', {style:'display:flex;gap:10px;flex-wrap:wrap;margin-top:12px'}, el('a', {class:'btn', href:c.file, target:'_blank', rel:'noopener'}, t('Open and print'))))))))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      panel(t('Printing tips'), el('ul', {class:'plain'},
        el('li', {}, t('Open the card, pick the language, then Print. Set scale to 100% and paper size to match the card; turn off headers and footers.')),
        el('li', {}, t('For a print shop: Print to PDF from the card page, send the PDF. Sizes are set in the file so the PDF comes out at the right dimensions.')),
        el('li', {}, t('Care cards: order 250 at a time. They are the cheapest marketing the company does, and every guest reads one.')),
        el('li', {}, t('Safety and sign-off cards: print on the truck printer as needed, or keep a stack of 50 in each kit.')))),
      panel(t('Why paper'), el('p', {}, t('A phone in a wet bathroom with gloves on is not a great place to sign anything. The cards carry the four things that have to survive the job: the date the room can be used, who to call in an emergency, what was inspected, and who signed. The site is the reference; the cards are the record.')))))));
    return v;
  }

  /* ---------- QC checklist (state kept per viewer) ---------- */
  const QC_KEY = 'frfg-qc-v1';
  let qcState = {};
  try { qcState = JSON.parse(localStorage.getItem(QC_KEY) || '{}'); } catch(e){ qcState = {}; }
  function saveQc(){ try { localStorage.setItem(QC_KEY, JSON.stringify(qcState)); } catch(e){} }

  /* ---------- job state: checked steps and return-to-service (kept per phone) ---------- */
  const JOB_KEY = 'frfg-job-v1';
  let job = {};
  try { job = JSON.parse(localStorage.getItem(JOB_KEY) || '{}'); } catch(e){ job = {}; }
  job.steps = job.steps || {};
  function saveJob(){ try { localStorage.setItem(JOB_KEY, JSON.stringify(job)); } catch(e){} }
  const stepKey = (n, si, ii) => `${n}.${si}.${ii}`;
  function phaseProgress(p){ let total = 0, done = 0; p.steps.forEach((s, si) => s.items.forEach((_, ii) => { total++; if (job.steps[stepKey(p.n, si, ii)]) done++; })); return { total, done }; }
  const pad2 = n => String(n).padStart(2, '0');
  const localIso = d => `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  const fmtWhen = d => d.toLocaleString(lang === 'es' ? 'es-US' : 'en-US', { weekday:'short', month:'short', day:'numeric', hour:'numeric', minute:'2-digit' });
  const CURES = { water: 36, ir: 3 };
  function rtsDate(){ if (!job.lastCoat) return null; const d = new Date(job.lastCoat); if (isNaN(d)) return null; return new Date(d.getTime() + (CURES[job.cure] || 36) * 3600e3); }

  /* ---------- job clock: timers that survive navigation and reload ---------- */
  const TM_KEY = 'frfg-timers-v1';
  let timers = [];
  try { timers = JSON.parse(localStorage.getItem(TM_KEY) || '[]'); } catch(e){ timers = []; }
  function saveTimers(){ try { localStorage.setItem(TM_KEY, JSON.stringify(timers)); } catch(e){} }
  const PRESETS = [
    { name: 'Crosslink III dry', min: 2, src: 'label · turbine air' },
    { name: 'Primer induction', min: 15, src: 'best practice · 2K epoxy' },
    { name: 'Topcoat induction', min: 10, src: 'label · 10 to 15 min' },
    { name: 'Primer recoat window', min: 10, src: 'label · topcoat in 10 to 15 min' },
    { name: 'Tack between coats', min: 20, src: 'label · HSLD-5000' },
    { name: 'Odor check, door closed', min: 30, src: 'return to service' },
  ];
  let actx = null;
  function primeAudio(){ try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch(e){} }
  function alarm(){
    try { if (actx) { const now = actx.currentTime; [0, .25, .5].forEach(off => { const o = actx.createOscillator(), g = actx.createGain(); o.type = 'square'; o.frequency.value = 880; g.gain.setValueAtTime(.0001, now+off); g.gain.exponentialRampToValueAtTime(.2, now+off+.01); g.gain.exponentialRampToValueAtTime(.0001, now+off+.18); o.connect(g).connect(actx.destination); o.start(now+off); o.stop(now+off+.2); }); } } catch(e){}
    try { navigator.vibrate && navigator.vibrate([200,100,200,100,400]); } catch(e){}
  }
  function startTimer(name, min){ primeAudio(); timers.push({ id: Date.now() + Math.random().toString(36).slice(2,6), name, total: min*60e3, end: Date.now() + min*60e3, fired: false }); saveTimers(); tick(); }
  const fmtLeft = ms => { const s = Math.max(0, Math.ceil(ms/1000)); const h = Math.floor(s/3600), m = Math.floor(s%3600/60), sec = s%60; return (h ? h + ':' + pad2(m) : m) + ':' + pad2(sec); };
  const BASE_TITLE = document.title;
  function tick(){
    const now = Date.now(); let changed = false;
    timers.forEach(tm => { if (!tm.fired && tm.end <= now) { tm.fired = true; changed = true; alarm(); } });
    if (changed) saveTimers();
    const btn = $('#clockbtn'), pill = $('#clockpill'); if (!btn || !pill) return;
    const live = timers.filter(tm => !tm.fired).sort((a,b) => a.end - b.end)[0];
    const done = timers.find(tm => tm.fired);
    btn.classList.toggle('running', !!live && !done); btn.classList.toggle('done', !!done);
    if (done) { pill.textContent = t('DONE'); pill.classList.remove('hidden'); }
    else if (live) { pill.textContent = fmtLeft(live.end - now); pill.classList.remove('hidden'); }
    else { pill.textContent = ''; pill.classList.add('hidden'); }
    btn.setAttribute('aria-label', done ? t('Job clock: a timer is done') : live ? `${t('Job clock')}: ${live.name} ${fmtLeft(live.end - now)}` : t('Job clock'));
    document.title = (done ? '● ' : live ? `(${fmtLeft(live.end - now)}) ` : '') + BASE_TITLE;
    if (panelKind === 'clock' && timersEl) paintTimers(now);
  }
  let timersEl = null;
  function paintTimers(now){
    const rows = timers.slice().sort((a,b) => a.end - b.end).map(tm => {
      const left = tm.end - now; const pct = Math.max(0, Math.min(100, 100 - left / tm.total * 100));
      return el('div', {class: 'timer' + (tm.fired ? ' done' : '')},
        el('div', {}, el('b', {}, t(tm.name)), el('small', {}, tm.fired ? t('Done · tap × to dismiss') : `${t('ends')} ${new Date(tm.end).toLocaleTimeString(lang === 'es' ? 'es-US' : 'en-US', {hour:'numeric', minute:'2-digit'})}`)),
        el('div', {class:'left'}, tm.fired ? t('DONE') : fmtLeft(left)),
        el('button', {class:'x', 'aria-label': t('Dismiss'), onclick: () => { timers = timers.filter(x => x.id !== tm.id); saveTimers(); tick(); }}, '×'),
        el('span', {class:'track', style:`width:${pct}%`}));
    });
    timersEl.replaceChildren(...(rows.length ? rows : [el('p', {class:'muted', style:'font-size:.9rem;margin:0'}, t('Nothing running. Start one above when you mix, and stop guessing.'))]));
  }
  setInterval(tick, 1000);

  /* ---------- slide-over panels: search, clock ---------- */
  let panelKind = null;
  const host = $('#panel');
  function closePanel(){ panelKind = null; timersEl = null; host.classList.add('hidden'); host.replaceChildren(); $('#clockbtn').setAttribute('aria-expanded', 'false'); }
  function openPanel(kind){
    if (panelKind === kind) return closePanel();
    closeMenu(); panelKind = kind;
    const body = el('div', {class:'body'});
    const sheet = el('div', {class:'sheet', role:'dialog', 'aria-modal':'true', 'aria-label': kind === 'clock' ? t('Job clock') : t('Search')},
      el('div', {class:'head'}, el('h3', {}, kind === 'clock' ? t('Job clock') : t('Search the guide')), el('button', {class:'close', 'aria-label': t('Close'), onclick: closePanel}, '×')), body);
    host.replaceChildren(sheet); host.classList.remove('hidden');
    $('#clockbtn').setAttribute('aria-expanded', kind === 'clock' ? 'true' : 'false');
    (kind === 'clock' ? clockPanel : searchPanel)(body);
  }
  host.addEventListener('click', e => { if (e.target === host) closePanel(); });

  function clockPanel(body){
    const custom = el('input', {type:'number', min:'1', max:'720', step:'1', placeholder: t('min'), 'aria-label': t('Custom minutes')});
    const startCustom = () => { const m = parseFloat(custom.value); if (m > 0) { startTimer(t('Custom timer'), m); custom.value = ''; } };
    custom.addEventListener('keydown', e => { if (e.key === 'Enter') startCustom(); });
    body.append(
      el('h4', {}, t('Start a timer')),
      el('div', {class:'presets'},
        PRESETS.map(p => el('button', {type:'button', onclick: () => startTimer(p.name, p.min)}, el('b', {}, t(p.name)), el('span', {}, `${p.min} min · ${t(p.src)}`))),
        el('div', {class:'custom'}, custom, el('button', {class:'btn ghost', type:'button', style:'padding:9px 14px', onclick: startCustom}, t('Start')), el('span', {class:'muted', style:'font-size:.82rem'}, t('Pot life, cure, anything else.')))),
      el('h4', {}, t('Running')),
      timersEl = el('div', {class:'timers'}));
    paintTimers(Date.now());

    // Return-to-service calculator: feeds the care card front and the door placard.
    const out = el('div', {class:'rts'});
    const when = el('input', {type:'datetime-local', value: job.lastCoat || localIso(new Date()), oninput: e => { job.lastCoat = e.target.value; saveJob(); paintRts(); }});
    const cure = el('select', {onchange: e => { job.cure = e.target.value; saveJob(); paintRts(); }},
      el('option', {value:'water'}, t('Water cure · 36 h (standard)')), el('option', {value:'ir'}, t('Infrared cure · 3 h')));
    cure.value = job.cure || 'water';
    if (!job.lastCoat) { job.lastCoat = when.value; saveJob(); }
    function paintRts(){
      const d = rtsDate();
      out.replaceChildren(el('div', {class:'eyebrow'}, t('Do not use before')),
        el('div', {class:'big'}, d ? fmtWhen(d) : '—'),
        el('p', {}, t('Write this on the care card front, the door placard and the job record. The room is also not sold until a 30-minute closed-door odor check passes.')),
        d ? el('button', {class:'btn', type:'button', onclick: e => { const s = `${t('Do not use before')}: ${fmtWhen(d)}`; navigator.clipboard?.writeText(s).catch(() => {}); e.target.textContent = t('Copied'); setTimeout(() => e.target.textContent = t('Copy'), 1500); }}, t('Copy')) : null);
    }
    paintRts();
    body.append(el('h4', {}, t('Return to service')),
      el('div', {class:'rtsform'},
        el('label', {}, t('Last coat finished'), when),
        el('label', {}, t('Cure method'), cure)),
      el('div', {style:'margin-top:8px'}, el('button', {class:'btn ghost', type:'button', style:'padding:7px 12px;font-size:.82rem', onclick: () => { when.value = localIso(new Date()); job.lastCoat = when.value; saveJob(); paintRts(); }}, t('Last coat finished just now'))),
      out,
      el('div', {class:'newjob'},
        el('p', {}, t('Checked steps, the QC checklist, timers and the return-to-service time live on this phone until the next job.')),
        el('button', {class:'btn', type:'button', onclick: () => {
          if (!confirm(t('Start a new job? This clears every checked step, the QC checklist, all timers and the return-to-service time on this phone.'))) return;
          job = { steps: {} }; saveJob(); timers = []; saveTimers(); qcState = {}; saveQc(); tick(); closePanel(); render();
        }}, t('New job'))));
  }

  /* ---------- search: everything in the active language ---------- */
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function buildIndex(){
    const ix = [];
    const add = (href, where, title, text, haz) => ix.push({ href, where, title, text: [].concat(text).filter(Boolean).join(' · '), haz: !!haz });
    G.hardStops.forEach(s => add('#home', t('Hard stop'), s.t, s.d, true));
    G.phases.forEach(p => {
      const w = `${t('Phase')} ${p.n}`;
      add(`#phase-${p.n}`, w, p.title, [p.objective, p.gate]);
      p.steps.forEach(s => add(`#phase-${p.n}`, `${w} · ${t('Step')}`, s.h, [...s.items, s.note, s.tip]));
      p.watch.forEach(x => add(`#phase-${p.n}`, `${w} · ${t('Watch for')}`, p.title, typeof x === 'string' ? x : x.t));
    });
    G.products.forEach(pr => add('#products', t('Product'), pr.name, [pr.maker, ...pr.facts.map(f => `${f[0]}: ${f[1]}`), ...pr.hazards], pr.danger));
    G.hazards.forEach(h => add('#hazards', t('Hazard'), h.title, [h.why, ...h.rules], true));
    G.defects.forEach(d => add('#defects', t('Defect'), d.name, [d.look, d.cause, d.fix]));
    const T = G.technique;
    T.controls.forEach(c => add('#technique', t('Technique'), `${c.k} · ${c.n}`, [c.body, c.drill]));
    add('#technique', t('Technique'), T.setup.h, T.setup.items);
    T.sequence.steps.forEach(([h, d]) => add('#technique', `${t('Technique')} · ${T.sequence.h}`, h, d));
    T.coats.rows.forEach(r => add('#technique', T.coats.h, r[0], r.slice(1)));
    T.reading.items.forEach(([k, d]) => add('#technique', T.reading.h, k, d));
    add('#technique', t('Technique'), T.drills.h, T.drills.items);
    const E = G.etch;
    add('#etch', t('Etch decision'), t('Etch decision'), [E.summary, ...E.whatItIs]);
    E.routes.forEach(r => add('#etch', t('Etch decision'), r.name, [...r.steps, ...r.pros, ...r.cons]));
    E.decision.forEach(([a, b]) => add('#etch', t('Etch decision'), a, b));
    [G.safety.personal, G.safety.staff, G.safety.guest].forEach(g => g.items.forEach(([k, d]) => add('#safety', `${t('Safety')} · ${g.h}`, k, d)));
    G.surrounds.types.forEach(ty => add('#surrounds', t('Surrounds and tile'), ty.t, ty.steps));
    G.surrounds.watch.forEach(x => add('#surrounds', `${t('Surrounds and tile')} · ${t('Watch for')}`, t('Surrounds and tile'), x));
    add('#antislip', t('Anti-slip floor'), t('Anti-slip floor'), [G.antislip.when, ...G.antislip.steps, G.antislip.why]);
    G.supply.vendors.forEach(r => add('#supply', t('Suppliers and kit'), r[0], [r[1], r[2]]));
    add('#supply', t('Suppliers and kit'), t('Truck kit, per job'), G.supply.kit);
    G.qc.finish.forEach(x => add('#qc', t('Final QC'), x, ''));
    G.qc.rts.forEach(x => add('#qc', t('Final QC'), x, ''));
    return ix;
  }
  function runSearch(ix, q){
    const words = norm(q).split(/\s+/).filter(w => w.length > 1);
    if (!words.length) return [];
    const out = [];
    for (const e of ix) {
      const ht = norm(e.title), hx = norm(e.text); let score = 0, ok = true;
      for (const w of words) { if (ht.includes(w)) score += 3; else if (hx.includes(w)) score += 1; else { ok = false; break; } }
      if (ok) out.push({ e, score: score + (e.haz ? .5 : 0) });
    }
    return out.sort((a, b) => b.score - a.score).slice(0, 40).map(x => x.e);
  }
  function highlight(text, words, win){
    const chars = [...text]; const map = []; let ns = '';
    chars.forEach((c, i) => { const nc = norm(c); for (let k = 0; k < nc.length; k++) map.push(i); ns += nc; });
    const marks = new Array(chars.length).fill(false);
    for (const w of words) { let pos = 0; while ((pos = ns.indexOf(w, pos)) !== -1) { for (let k = pos; k < pos + w.length; k++) marks[map[k]] = true; pos += w.length; } }
    let first = marks.indexOf(true); if (first < 0) first = 0;
    const start = win ? Math.max(0, first - 60) : 0, end = win ? Math.min(chars.length, start + 170) : chars.length;
    let html = start > 0 ? '… ' : '', open = false;
    for (let i = start; i < end; i++) { if (marks[i] && !open) { html += '<mark>'; open = true; } if (!marks[i] && open) { html += '</mark>'; open = false; } html += esc(chars[i]); }
    if (open) html += '</mark>';
    if (end < chars.length) html += ' …';
    return html;
  }
  function searchPanel(body){
    const ix = buildIndex();
    const inp = el('input', {class:'fld', type:'search', placeholder: t('fisheye, induction, caulk, HF, 36 hours…'), 'aria-label': t('Search the guide'), autocomplete:'off'});
    const res = el('div', {class:'results'});
    const paint = () => {
      const q = inp.value.trim();
      const words = norm(q).split(/\s+/).filter(w => w.length > 1);
      const hits = runSearch(ix, q);
      res.replaceChildren(...(q.length < 2 ? [] : hits.length ? hits.map(e => el('a', {href: e.href},
        el('span', {class:'where' + (e.haz ? ' haz' : '')}, e.where),
        el('b', {html: highlight(e.title, words, false)}),
        e.text ? el('p', {html: highlight(e.text, words, true)}) : null)) : [el('div', {class:'none'}, t('Nothing matched. Try one word, or the English name of a product.'))]));
    };
    inp.addEventListener('input', paint);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = res.querySelector('a'); if (a) a.click(); } });
    body.append(inp, el('div', {class:'hint'}, t('Searches phases, steps, products, hazards, defects, technique and QC in the language you are reading. Enter opens the first result.')), res);
    setTimeout(() => inp.focus(), 50);
  }

  /* ---------- menu sheet (phones and tablets) ---------- */
  const NAV = [['#home','Overview'],['#technique','Technique'],['#products','Products'],['#hazards','Hazards'],['#safety','Safety'],['#etch','Etch decision'],['#surrounds','Surrounds and tile'],['#antislip','Anti-slip floor'],['#supply','Suppliers and kit'],['#defects','Defects'],['#qc','Final QC'],['#care','Care card'],['#printouts','Print-outs']];
  const menuEl = $('#menu'), menuBtn = $('#menubtn');
  function buildMenu(){
    const h = location.hash || '#home';
    menuEl.replaceChildren(el('div', {class:'wrap'},
      el('div', {}, el('h5', {}, t('Phases')), el('div', {class:'chips'}, G.phases.map(p => { const pr = phaseProgress(p); return el('a', {href:`#phase-${p.n}`, class: h === `#phase-${p.n}` ? 'active' : '', 'aria-label': `${t('Phase')} ${p.n}: ${p.title}`}, pad2(p.n), pr.done ? el('span', {class:'bar', style:`width:${Math.round(pr.done / pr.total * 100)}%`}) : null); }))),
      el('div', {}, el('h5', {}, t('Pages')), el('div', {class:'pages'}, NAV.map(([href, l]) => el('a', {href, class: (href === '#hazards' ? 'haz' : '') + (h === href ? ' active' : '')}, t(l))))),
      el('div', {class:'emerg'},
        el('div', {}, el('div', {class:'eyebrow'}, t('Poison control')), el('a', {href:'tel:18002221222'}, el('b', {}, '1-800-222-1222'))),
        el('div', {}, el('div', {class:'eyebrow'}, t('Etch emergency (INFOTRAC)')), el('a', {href:'tel:18005355053'}, el('b', {}, '1-800-535-5053'))))));
  }
  function closeMenu(){ menuEl.classList.add('hidden'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', () => { const open = menuEl.classList.contains('hidden'); if (open) { closePanel(); buildMenu(); } menuEl.classList.toggle('hidden', !open); menuBtn.setAttribute('aria-expanded', String(open)); });
  $('#searchbtn').addEventListener('click', () => openPanel('search'));
  $('#clockbtn').addEventListener('click', () => openPanel('clock'));
  addEventListener('keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    if (e.key === 'Escape') { closePanel(); closeMenu(); return; }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '/') { e.preventDefault(); openPanel('search'); return; }
    const m = /^phase-(\d+)$/.exec((location.hash || '').slice(1));
    if (m && !panelKind) { const n = +m[1]; if (e.key === 'ArrowRight' && n < G.phases.length) location.hash = `#phase-${n+1}`; if (e.key === 'ArrowLeft' && n > 1) location.hash = `#phase-${n-1}`; }
  });

  /* ---------- views ---------- */
  function home(){
    const v = el('div');
    v.append(el('section', {class:'hero'}, el('div', {class:'wrap'},
      el('div', {},
        el('div', {class:'eyebrow'}, `${G.meta.org} · ${t('Standard Operating Procedure')} · ${G.meta.version}`),
        el('h1', {html: t('One process.<br>One standard.<br><span>Every tub.</span>')}),
        el('p', {class:'lede'}, t('The company-wide field guide for bathtub refinishing: twelve phases, hold points between them, the real products in the kit, and the hazards that have hurt people in this trade. Built for the tech in the room and the supervisor who signs the job off.')),
        el('div', {class:'cta'},
          el('a', {class:'btn', href:'#phase-1'}, t('Start at Phase 1')),
          el('a', {class:'btn ghost', href:'#products'}, t('Product system')),
          el('a', {class:'btn haz', href:'#hazards'}, t('Hazard center')))),
      el('figure', {class:'hero-photo'},
        el('img', {src:'assets/photos/finished-surround.jpg', alt:'Finished tub surround with fresh topcoat'}),
        el('span', {class:'stamp'}, t('Field photo · finished surround')),
        el('figcaption', {}, t('HSLD-5000 topcoat on a surround, masking still up. The standard every job is measured against.'))))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('div', {class:'eyebrow'}, t('Before anything else')), el('h2', {}, t('Three hard stops'))),
        el('p', {}, t('If any one of these is not true, the job does not start. No exceptions for schedule, for the property, or for a tub that “looks easy.”'))),
      el('div', {class:'stops'}, G.hardStops.map(s => el('div', {class:'stop'},
        el('div', {class:'k'}, s.k), el('h3', {}, s.t, s.added ? tag('added') : null), el('p', {}, s.d)))))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('div', {class:'eyebrow'}, t('The process')), el('h2', {}, t('Twelve phases, eleven gates'))),
        el('p', {}, t('Each phase ends at a hold point. The next one does not open until the gate is met. That is the whole system.'))),
      el('div', {class:'phasemap'}, G.phases.map(p => { const pr = phaseProgress(p); return el('a', {href:`#phase-${p.n}`},
        el('span', {class:'n'}, String(p.n).padStart(2,'0')), el('span', {class:'t'}, p.title), el('span', {class:'e'}, p.est),
        pr.done ? el('span', {class:'bar', title:`${pr.done}/${pr.total}`}, el('i', {style:`width:${Math.round(pr.done / pr.total * 100)}%`})) : null); })))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('div', {class:'eyebrow'}, t('Reference')), el('h2', {}, t('The rest of the kit'))),
        el('p', {}, t('Everything a tech should be able to pull up in the room, on a phone, with gloves on.'))),
      el('div', {class:'phasemap'},
        [['#technique',t('Spray technique'),t('The six controls, the tub sequence, the drills')],['#safety',t('Safety'),t('Personal, staff, guest: who is protected and how')],['#etch',t('Etch decision'),t('Why porcelain is sanded and bonded, not acid-etched')],['#surrounds',t('Surrounds and tile'),t('Fiberglass panels and ceramic tile walls')],['#antislip',t('Anti-slip floor'),t('Standard on hotel tubs')],['#supply',t('Suppliers and kit'),t('Who to call and what rides on the truck')],['#products',t('Product system'),t('Mix ratios, flash, cure, read off the labels')],['#hazards',t('Hazard center'),t('What can hurt you, and the rule for each')],['#defects',t('Defect library'),t('Name it, find the cause, fix it')],['#qc',t('Final QC'),t('18 points, split into finish and return-to-service')],['#care',t('Customer care'),t('The handoff card')],['#printouts',t('Print-outs'),t('Care card, safety card, sign-off card')],['#phase-12',t('Job record'),t('What closes a job')]]
        .map(([h,t,d]) => el('a', {href:h}, el('span', {class:'t'}, t), el('span', {class:'e', style:'margin-top:4px;text-transform:none;letter-spacing:0;font-family:var(--body);font-size:.82rem'}, d)))))));
    return v;
  }

  function phase(n){
    const p = G.phases.find(x => x.n === n); if (!p) return home();
    const prev = G.phases.find(x => x.n === n-1), next = G.phases.find(x => x.n === n+1);
    const v = el('div');
    const heroProg = el('span', {class:'prog'});
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'},
      el('div', {class:'eyebrow'}, `${t('Phase')} ${n} ${t('of')} ${G.phases.length}`),
      el('div', {class:'row'}, el('div', {class:'n'}, String(n).padStart(2,'0')),
        el('div', {style:'flex:1;min-width:260px'}, el('h2', {}, p.title), el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:62ch'}, p.objective),
          el('div', {class:'meta'}, el('span', {}, `${t('Est.')} ${p.est}`), el('span', {}, `${p.steps.length} ${t('step groups')}`), el('span', {}, `${p.photos.length} ${t('required photos')}`), heroProg))))));

    const stepCards = [];
    function refreshProg(){
      const pr = phaseProgress(p);
      heroProg.textContent = pr.done ? `${pr.done}/${pr.total} ${t('steps done')}` : '';
      stepCards.forEach(({card, prog, s, si}) => { const d = s.items.filter((_, ii) => job.steps[stepKey(n, si, ii)]).length; prog.textContent = d ? `${d}/${s.items.length}` : ''; card.classList.toggle('complete', d === s.items.length); });
    }
    const steps = el('div', {class:'steps'}, n===7 ? el('a', {href:'#technique', class:'tech-link'}, el('span', {class:'eyebrow'}, t('Before this phase')), el('b', {}, t('Read Spray Technique: the six controls →'))) : null,
      el('div', {class:'jobhint', html: icon.check + ' ' + esc(t('Tap a step to check it off. Saved on this phone until New job in the job clock.'))}),
      p.steps.map((s, si) => {
        const prog = el('span', {class:'prog'});
        const card = el('div', {class:'step'},
          el('h3', {}, s.h, s.added ? tag('added') : null, prog),
          el('ul', {}, s.items.map((i, ii) => {
            const k = stepKey(n, si, ii);
            const li = el('li', {role:'checkbox', tabindex:'0', 'aria-checked': job.steps[k] ? 'true' : 'false', class: job.steps[k] ? 'done' : ''}, i);
            const toggle = () => { if (job.steps[k]) delete job.steps[k]; else job.steps[k] = Date.now(); saveJob(); li.classList.toggle('done', !!job.steps[k]); li.setAttribute('aria-checked', job.steps[k] ? 'true' : 'false'); refreshProg(); };
            li.addEventListener('click', toggle);
            li.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } });
            return li; })),
          s.note ? el('div', {class:'note'}, s.note) : null,
          s.tip ? el('div', {class:'tip'}, el('b', {}, t('Field tip. ')), s.tip, s.tipAdded ? tag('added') : null) : null);
        stepCards.push({card, prog, s, si});
        return card; }));
    refreshProg();

    const aside = el('div', {class:'aside'},
      slot(p.fig, figSrc(String(p.n).padStart(2,'0')+'-'+p.slug)),
      el('div', {class:'watch'}, el('h4', {html: icon.warn + t(' What to watch for')}),
        el('ul', {}, p.watch.map(w => typeof w === 'string' ? el('li', {}, w) : el('li', {}, w.t, w.added ? tag('added') : null)))),
      p.photos.length ? el('div', {class:'photos'}, el('h4', {html: icon.cam + t(' Required photos')}), el('ul', {}, p.photos.map(x => el('li', {}, x)))) : null,
      el('div', {class:'gate'}, el('h4', {html: icon.gate + t(' Hold point')}), el('p', {}, p.gate)));

    v.append(el('div', {class:'wrap'}, el('div', {class:'phase-body'}, steps, aside),
      el('div', {class:'phase-nav'},
        prev ? el('a', {href:`#phase-${prev.n}`}, el('span', {class:'eyebrow'}, `← ${t('Phase')} ${prev.n}`), el('b', {}, prev.title)) : el('a', {href:'#home'}, el('span', {class:'eyebrow'}, t('← Overview')), el('b', {}, t('Field guide home'))),
        next ? el('a', {href:`#phase-${next.n}`, style:'text-align:right'}, el('span', {class:'eyebrow'}, `${t('Phase')} ${next.n} →`), el('b', {}, next.title)) : el('a', {href:'#qc', style:'text-align:right'}, el('span', {class:'eyebrow'}, t('Next →')), el('b', {}, t('Final QC checklist'))))));
    return v;
  }

  function products(){
    const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, t('Reference')), el('h2', {}, t('The product system')),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, t('Read off the labels in the kit, with photos of the actual containers. Where a label was worn or cut off in the photo it is marked verify. The label and the technical data sheet always win over this page.')))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'prod-grid'}, G.products.map(pr => el('div', {class:'prod' + (pr.danger ? ' danger' : '')},
      el('div', {class:'ph'}, el('img', {src: pr.img, alt: pr.name, loading:'lazy'})),
      el('div', {class:'body'},
        el('div', {class:'role'}, `${pr.role} · Phase ${pr.phase}`),
        el('h3', {}, pr.name), el('div', {class:'muted', style:'font-size:.85rem'}, pr.maker),
        el('dl', {class:'facts'}, pr.facts.map(([k,val,flag]) => [el('dt', {}, k), el('dd', {}, val, flag ? tag(flag) : null)])),
        pr.hazards.length ? el('div', {class:'haz'}, el('ul', {}, pr.hazards.map(h => el('li', {}, h)))) : null)))))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('div', {class:'eyebrow'}, t('Field photo')), el('h2', {}, t('Measure, every time')))),
      el('div', {style:'display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center'},
        el('img', {src:'assets/photos/tech-mixing.jpg', alt:'Technician measuring catalyst into a mixing cup', style:'border-radius:10px;box-shadow:var(--shadow);max-height:520px;object-fit:cover;width:100%'}),
        el('div', {}, el('p', {style:'font-size:1.1rem'}, t('Resin and catalyst, into a marked cup, to the line. Then induction time, then reducer, then the gun. The tub never sees a guessed ratio.')),
          el('p', {class:'muted'}, t('The 2K enamel is 1:1. The primer ratio on the kit label is partly worn; it gets confirmed and printed on a card in every kit before this guide goes live.')))))));
    return v;
  }

  function hazards(){
    const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow', style:'color:var(--safety)'}, t('Read before your first job')), el('h2', {}, t('Hazard center')),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, t('Refinishing has killed people, and not in exotic ways: a closed bathroom, a strong chemical, nobody else around. Every rule here traces back to a real incident or a real product label in our kit.')))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {style:'display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px'}, el('a', {class:'btn ghost', href:'#safety'}, t('Safety by person: tech, staff, guest →')), el('a', {class:'btn ghost', href:'#etch'}, t('Etch decision →'))),
      el('div', {class:'haz-list'}, G.hazards.map(h => el('div', {class:'hz ' + h.level},
        el('div', {class:'lvl'}, h.level === 'stop' ? t('Stop & call') : h.level === 'ban' ? t('Banned') : t('Caution')),
        el('div', {}, el('h3', {}, h.title, h.added ? tag('added') : null), el('p', {class:'why'}, h.why), el('ol', {}, h.rules.map(r => el('li', {}, r))))))),
      el('div', {class:'emerg'},
        el('div', {}, el('div', {class:'eyebrow'}, t('Poison control')), el('b', {}, '1-800-222-1222')),
        el('div', {}, el('div', {class:'eyebrow'}, t('Etch emergency (INFOTRAC)')), el('b', {}, '1-800-535-5053')),
        el('div', {}, el('div', {class:'eyebrow'}, t('Supervisor')), el('b', {}, t('On the job card'))),
        el('div', {}, el('div', {class:'eyebrow'}, t('Nearest ER')), el('b', {}, t('On the job card')))))));
    return v;
  }

  function defects(){
    const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, t('Reference')), el('h2', {}, t('Defect library')),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, t('What it looks like, what usually caused it, and what to do. Nearly every defect on this page is a prep or technique problem, which is good news: those are fixable on the next job.')))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'def-grid'}, G.defects.map(d => el('div', {class:'def'},
      el('h3', {}, d.name), el('dl', {}, el('dt', {}, t('Looks like')), el('dd', {}, d.look), el('dt', {}, t('Usual cause')), el('dd', {}, d.cause), el('dt', {}, t('Fix')), el('dd', {}, d.fix))))))));
    return v;
  }

  function technique(){
    const T = G.technique; const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, t('The art')), el('h2', {}, t('Spray technique')),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, T.intro, tag('added')))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('div', {class:'eyebrow'}, t('Six controls')), el('h2', {}, t('What your hands decide'))),
        el('p', {}, t('Each one has a number, a reason, and a drill. Numbers are starting points for turbine HVLP with the kit coatings; the coating TDS overrides them.'))),
      slot({img:figSrc('tech-six-controls'), cap:t('The six controls on one pass: distance, angle, travel, overlap, trigger, wet edge'), prompt:'(see assets/PROMPTS.md)'}, null),
      el('div', {class:'ctrl-grid'}, T.controls.map((c,i) => el('div', {class:'ctrl'},
        el('div', {class:'ctrl-head'}, el('span', {class:'idx'}, String(i+1).padStart(2,'0')), el('h3', {}, c.k), el('span', {class:'num'}, c.n)),
        el('p', {}, c.body),
        el('div', {class:'drill'}, el('b', {}, t('Drill. ')), c.drill)))))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      el('div', {class:'panel'}, el('h3', {}, T.setup.h), el('ul', {class:'plain'}, T.setup.items.map(x => el('li', {}, x))),
        slot({img:figSrc('tech-test-pattern'), cap:t('Reading the test pattern: good, fluid-heavy, tails, split'), prompt:'Flat vector instructional illustration, navy on warm off-white with one teal accent, four spray-pattern shapes in a row as if sprayed on paper: a clean even vertical cigar shape, a shape heavy in the center and thin at the ends, a shape with spattered tails at top and bottom, and a split shape heavy at both ends and thin in the middle. No text, no people, consistent line weight, no gradients.'}, null)),
      el('div', {class:'panel'}, el('h3', {}, T.sequence.h), el('p', {class:'muted'}, T.sequence.intro),
        el('ol', {class:'seq'}, T.sequence.steps.map(([h,d]) => el('li', {}, el('b', {}, h), el('span', {}, d)))))))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      el('div', {class:'panel'}, el('h3', {}, T.coats.h),
        el('table', {class:'tbl'}, el('thead', {}, el('tr', {}, el('th', {}, t('Product')), el('th', {}, t('Coats')), el('th', {}, t('Between coats')))),
          el('tbody', {}, T.coats.rows.map(r => el('tr', {}, r.map(c => el('td', {}, c)))))),
        el('div', {class:'note'}, T.coats.note)),
      el('div', {class:'panel'}, el('h3', {}, T.reading.h),
        el('dl', {class:'read'}, T.reading.items.map(([k,d]) => [el('dt', {}, k), el('dd', {}, d)])))))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      el('div', {class:'panel'}, el('h3', {}, T.drills.h), el('ul', {class:'plain'}, T.drills.items.map(x => el('li', {}, x)))),
      el('div', {class:'panel'}, el('h3', {}, t('Where this comes from')), el('ul', {class:'plain src'}, T.sources.map(([s,d]) => el('li', {}, el('b', {}, s), ' ', el('span', {class:'muted'}, d)))),
        el('p', {class:'muted', style:'font-size:.85rem;margin-top:12px'}, t('Next step for this page: film the crew lead spraying one tub, cut it to the six controls, and put the clips here. The best reference is our own best tech.')))))));
    return v;
  }

  /* ---------- QC checklist ---------- */
  function qc(){
    const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, t('Phase 10')), el('h2', {}, t('Final QC inspection')),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, t('Eighteen points, split in two. The Finish sign-off happens on spray day. The Return-to-Service sign-off happens after cure, when hardware, caulk and plumbing can be checked for real. Any Fail needs a note and a correction before approval.'),
        tag('added')))));

    const info = el('div', {class:'qc-card', style:'margin-bottom:20px'},
      el('h3', {}, t('Job')), el('div', {style:'display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:10px'},
        ...[t('Job number'),t('Property / room'),t('Technician'),t('Inspector')].map((lab,i) => {
          const id = 'qc-f'+i; const inp = el('input', {id, placeholder: lab, value: qcState[id] || '', oninput: e => { qcState[id] = e.target.value; saveQc(); }});
          inp.className=''; inp.style.cssText='width:100%;padding:10px;border:1px solid var(--line);border-radius:6px;background:var(--paper);color:var(--ink);font:inherit;font-size:.9rem';
          return inp; })));

    function list(title, items, prefix){
      const rows = []; const card = el('div', {class:'qc-card'});
      const count = el('span', {class:'count'});
      const status = el('span', {class:'pill'});
      function refresh(){
        let pass=0, fail=0, na=0;
        items.forEach((_,i) => { const s = qcState[prefix+i]; if (s==='pass') pass++; else if (s==='fail') fail++; else if (s==='na') na++; });
        count.textContent = `${pass+fail+na}/${items.length} ${t('answered')}`;
        const done = pass+fail+na === items.length;
        status.className = 'pill ' + (done && fail===0 ? 'ok' : fail>0 ? 'bad' : '');
        status.textContent = fail>0 ? `${fail} ${t('fail · correct before approval')}` : done ? t('Ready for sign-off') : t('In progress');
      }
      card.append(el('h3', {}, title, count));
      items.forEach((it,i) => {
        const k = prefix+i; const seg = el('div', {class:'seg'});
        const note = el('div', {class:'qc-note hidden'}, el('input', {placeholder:t('Fail note or N/A explanation (required)'), value: qcState[k+'n'] || '', oninput: e => { qcState[k+'n']=e.target.value; saveQc(); }}));
        const set = val => { qcState[k] = val; saveQc(); paint(); };
        const paint = () => {
          [...seg.children].forEach(b => { const on = qcState[k]===b.dataset.v; b.className = on ? 'on-'+b.dataset.v : ''; b.setAttribute('aria-pressed', String(on)); });
          note.classList.toggle('hidden', !(qcState[k]==='fail' || qcState[k]==='na'));
          refresh();
        };
        ['pass','fail','na'].forEach(val => seg.append(el('button', {'data-v':val, onclick:()=>set(val)}, t(val==='na'?'N/A':val[0].toUpperCase()+val.slice(1)))));
        card.append(el('div', {class:'qc-row'}, el('span', {}, `${i+1}. ${it}`), seg, note));
        paint();
      });
      card.append(el('div', {class:'qc-foot'}, status, el('button', {class:'btn ghost', style:'padding:8px 14px;font-size:.85rem', onclick:()=>{ items.forEach((_,i)=>{ delete qcState[prefix+i]; delete qcState[prefix+i+'n']; }); saveQc(); render(); }}, t('Clear'))));
      return card;
    }

    const out = el('textarea', {class:'copyout hidden', readonly:true});
    const tools = el('div', {class:'qc-tools'},
      el('button', {class:'btn', onclick: () => {
        const rd = rtsDate();
        const lines = [`${t('FINAL QC')} · ${G.meta.org}`, `${t('Job')}: ${qcState['qc-f0']||'-'} · ${qcState['qc-f1']||'-'}`, `${t('Technician')}: ${qcState['qc-f2']||'-'} · ${t('Inspector')}: ${qcState['qc-f3']||'-'}`, `${t('Date')}: ${new Date().toLocaleString()}`, `${t('Do not use before')}: ${rd ? fmtWhen(rd) : '-'}`, '', t('FINISH SIGN-OFF')];
        G.qc.finish.forEach((it,i)=> lines.push(`${(qcState['f'+i]||'—').toUpperCase().padEnd(5)} ${it}${qcState['f'+i+'n']?'  ['+qcState['f'+i+'n']+']':''}`));
        lines.push('', t('RETURN-TO-SERVICE SIGN-OFF'));
        G.qc.rts.forEach((it,i)=> lines.push(`${(qcState['r'+i]||'—').toUpperCase().padEnd(5)} ${it}${qcState['r'+i+'n']?'  ['+qcState['r'+i+'n']+']':''}`));
        out.value = lines.join('\n'); out.classList.remove('hidden');
        navigator.clipboard?.writeText(out.value).catch(()=>{});
      }}, t('Copy report text')),
      el('span', {class:'muted', style:'font-size:.85rem;align-self:center'}, t('Saved in this browser only. Paste the report into the job record until the app exists.')),
      el('button', {class:'btn ghost', style:'padding:10px 14px;font-size:.88rem', onclick: () => openPanel('clock')}, t('Return-to-service time →')));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, info, el('div', {class:'qc'}, list(t('Finish sign-off (spray day)'), G.qc.finish, 'f'), list(t('Return-to-service sign-off (after cure)'), G.qc.rts, 'r')), tools, out)));
    return v;
  }

  function care(){
    const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, t('Phase 11')), el('h2', {}, t('Customer care card')),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, t('Handed over in writing before the job closes. Written for the person who will actually clean the tub.')))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'care'},
      el('div', {}, el('div', {class:'eyebrow'}, t('Your refinished tub')), el('h3', {}, t('The first 36 hours')),
        el('ul', {}, el('li', {}, t('Do not use the tub, run water into it, or set anything in it until the return-to-service time on your job card.')), el('li', {}, t('Keep the bathroom ventilated and the door open where possible.')), el('li', {}, t('Leave the caulk alone until it has fully cured.'))),
        el('h3', {style:'margin-top:20px'}, t('Cleaning')),
        el('ul', {}, el('li', {}, t('Use a non-abrasive liquid cleaner and a soft cloth or sponge.')), el('li', {}, t('No scouring powders, no abrasive pads, no bleach-soaked soaks.')), el('li', {}, t('Rinse the tub after cleaning; do not let cleaner sit.')))),
      el('div', {}, el('div', {class:'eyebrow'}, t('Protect the finish')), el('h3', {}, t('What damages it')),
        el('ul', {}, el('li', {}, el('b', {}, t('Suction-cup bath mats.')), t(' They pull the finish off. Ask us about a built-in anti-slip floor instead.')), el('li', {}, el('b', {}, t('Dripping faucets.')), t(' A constant drip wears a spot through. Report leaks right away.')), el('li', {}, el('b', {}, t('Dropped objects, cans and sharp tools.')), t(' Chips can be repaired; call before they spread.')), el('li', {}, el('b', {}, t('Failed caulk.')), t(' Water behind the finish lifts it. Recaulk when it cracks.'))),
        el('h3', {style:'margin-top:20px'}, t('Questions or concerns')),
        el('p', {class:'muted'}, t('Contact the supervisor listed on your job card. Photos help.')))),
      slot({img:figSrc('11-customer'), cap:t('Care card pictograms'), prompt: G.phases[10].fig.prompt}, null))));
    return v;
  }

  /* ---------- router ---------- */
  const routes = { home, products, technique, hazards, safety, etch, surrounds, antislip, supply, defects, qc, care, printouts };
  const view = $('#view');
  function render(){
    const h = (location.hash || '#home').slice(1);
    let node;
    if (h.startsWith('phase-')) node = phase(parseInt(h.slice(6),10));
    else node = (routes[h] || home)();
    view.replaceChildren(node);
    document.querySelectorAll('nav.main a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+(h.startsWith('phase-') ? 'phase-1' : h)));
    closePanel(); closeMenu(); buildMenu();
    window.scrollTo({top:0});
  }
  addEventListener('hashchange', render);
  const lb = document.getElementById('langbtn'); if (lb) lb.addEventListener('click', () => setLang(lang === 'es' ? 'en' : 'es'));
  document.documentElement.lang = lang; applyStatic(); render();
})();
