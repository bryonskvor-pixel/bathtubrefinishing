/* Finite Refinishing Field Guide — app
   Hash-routed single page. Views: #home, #phase-N, #products, #hazards, #defects, #qc, #care */
(function(){
  const G = window.GUIDE;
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
  const tag = kind => el('span', {class:'tag '+kind}, kind === 'added' ? 'best practice' : 'verify');
  const icon = {
    eye: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    cam: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    gate: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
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
      pre.classList.toggle('hidden'); btn.textContent = pre.classList.contains('hidden') ? 'image prompt' : 'hide prompt';
    }}, 'image prompt');
    return el('figure', {class:'slot'},
      img ? el('img', {src: img, alt: fig.cap, loading:'lazy'}) : el('div', {class:'art'}, 'illustration slot · generate from prompt'),
      el('figcaption', {}, el('span', {}, fig.cap), btn),
      pre);
  }

  const hero = (eyebrow, title, lede, extra) => el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, eyebrow), el('h2', {}, title),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, lede, extra || null)));
  const panel = (title, ...kids) => el('div', {class:'panel'}, el('h3', {}, title), ...kids);
  const kv = rows => el('dl', {class:'read kv'}, rows.map(([k,d]) => [el('dt', {}, k), el('dd', {}, d)]));

  function etch(){
    const E = G.etch; const v = el('div');
    v.append(hero('Decision record', 'Etch decision', E.summary, tag('added')));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      panel('What the bottle is', el('ul', {class:'plain'}, E.whatItIs.map(x => el('li', {}, x)))),
      panel('Decision by substrate', el('table', {class:'tbl'}, el('tbody', {}, E.decision.map(([a,b]) => el('tr', {}, el('td', {}, a), el('td', {}, b))))))))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'}, E.routes.map((r,i) => el('div', {class:'panel route' + (i===0 ? ' std' : '')},
      el('div', {class:'eyebrow'}, i===0 ? 'Company standard' : 'Exception only'), el('h3', {}, r.name),
      el('ol', {class:'plain'}, r.steps.map(x => el('li', {}, x))),
      el('h4', {style:'margin-top:14px;color:var(--ok)'}, 'For'), el('ul', {class:'plain'}, r.pros.map(x => el('li', {}, x))),
      el('h4', {style:'margin-top:14px;color:var(--safety)'}, 'Against'), el('ul', {class:'plain'}, r.cons.map(x => el('li', {}, x)))))))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      panel('How to settle it with data', el('ol', {class:'plain'}, E.validate.map(x => el('li', {}, x)))),
      panel('One phone call', el('p', {}, E.ask), el('p', {class:'muted'}, 'Until that answer is on this page, Route A stands as the standard because it is the manufacturer-label reading, the safer process, and the one that keeps HF out of a hotel.'))))));
    return v;
  }

  function safety(){
    const S = G.safety; const v = el('div');
    v.append(hero('Who is protected', 'Safety: personal, staff, guest', 'Three groups of people are in or near every job. Each one gets its own rules. The Hazard Center lists the chemicals; this page lists the people.', tag('added')));
    [S.personal, S.staff, S.guest].forEach(grp => v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('h2', {}, grp.h))),
      el('div', {class:'panel'}, kv(grp.items))))));
    return v;
  }

  function surrounds(){
    const R = G.surrounds; const v = el('div');
    v.append(hero('Beyond the tub', 'Surrounds and tile', R.intro, tag('added')));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'}, R.types.map(t => panel(t.t, el('ol', {class:'plain'}, t.steps.map(x => el('li', {}, x)))))))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'watch'}, el('h4', {html: icon.warn + ' What to watch for'}), el('ul', {}, R.watch.map(x => el('li', {}, x)))))));
    return v;
  }

  function antislip(){
    const A = G.antislip; const v = el('div');
    v.append(hero('Phase 7 detail', 'Anti-slip floor', A.why, tag('added')));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      panel('Procedure', el('p', {class:'muted'}, A.when), el('ol', {class:'plain'}, A.steps.map(x => el('li', {}, x)))),
      el('div', {}, el('img', {src:'assets/photos/antislip.jpg', alt:'Anti-slip granules bottle', style:'border-radius:10px;box-shadow:var(--shadow);width:100%;max-height:420px;object-fit:cover'}))))));
    return v;
  }

  function supply(){
    const U = G.supply; const v = el('div');
    v.append(hero('Reorder', 'Suppliers and truck kit', U.note, tag('added')));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      panel('Vendors', el('table', {class:'tbl'}, el('thead', {}, el('tr', {}, el('th', {}, 'Vendor'), el('th', {}, 'Contact'), el('th', {}, 'What'))), el('tbody', {}, U.vendors.map(r => el('tr', {}, r.map(c => el('td', {}, c))))))),
      panel('Truck kit, per job', el('ul', {class:'plain'}, U.kit.map(x => el('li', {}, x))))))));
    return v;
  }

  /* ---------- views ---------- */
  function home(){
    const v = el('div');
    v.append(el('section', {class:'hero'}, el('div', {class:'wrap'},
      el('div', {},
        el('div', {class:'eyebrow'}, `${G.meta.org} · Standard Operating Procedure · ${G.meta.version}`),
        el('h1', {html:'One process.<br>One standard.<br><span>Every tub.</span>'}),
        el('p', {class:'lede'}, 'The company-wide field guide for bathtub refinishing: twelve phases, hold points between them, the real products in the kit, and the hazards that have hurt people in this trade. Built for the tech in the room and the supervisor who signs the job off.'),
        el('div', {class:'cta'},
          el('a', {class:'btn', href:'#phase-1'}, 'Start at Phase 1'),
          el('a', {class:'btn ghost', href:'#products'}, 'Product system'),
          el('a', {class:'btn haz', href:'#hazards'}, 'Hazard center'))),
      el('figure', {class:'hero-photo'},
        el('img', {src:'assets/photos/finished-surround.jpg', alt:'Finished tub surround with fresh topcoat'}),
        el('span', {class:'stamp'}, 'Field photo · finished surround'),
        el('figcaption', {}, 'HSLD-5000 topcoat on a surround, masking still up. The standard every job is measured against.')))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('div', {class:'eyebrow'}, 'Before anything else'), el('h2', {}, 'Three hard stops')),
        el('p', {}, 'If any one of these is not true, the job does not start. No exceptions for schedule, for the property, or for a tub that “looks easy.”')),
      el('div', {class:'stops'}, G.hardStops.map(s => el('div', {class:'stop'},
        el('div', {class:'k'}, s.k), el('h3', {}, s.t, s.added ? tag('added') : null), el('p', {}, s.d)))))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('div', {class:'eyebrow'}, 'The process'), el('h2', {}, 'Twelve phases, eleven gates')),
        el('p', {}, 'Each phase ends at a hold point. The next one does not open until the gate is met. That is the whole system.')),
      el('div', {class:'phasemap'}, G.phases.map(p => el('a', {href:`#phase-${p.n}`},
        el('span', {class:'n'}, String(p.n).padStart(2,'0')), el('span', {class:'t'}, p.title), el('span', {class:'e'}, p.est)))))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('div', {class:'eyebrow'}, 'Reference'), el('h2', {}, 'The rest of the kit')),
        el('p', {}, 'Everything a tech should be able to pull up in the room, on a phone, with gloves on.')),
      el('div', {class:'phasemap'},
        [['#technique','Spray technique','The six controls, the tub sequence, the drills'],['#safety','Safety','Personal, staff, guest: who is protected and how'],['#etch','Etch decision','Why porcelain is sanded and bonded, not acid-etched'],['#surrounds','Surrounds and tile','Fiberglass panels and ceramic tile walls'],['#antislip','Anti-slip floor','Standard on hotel tubs'],['#supply','Suppliers and kit','Who to call and what rides on the truck'],['#products','Product system','Mix ratios, flash, cure, read off the labels'],['#hazards','Hazard center','What can hurt you, and the rule for each'],['#defects','Defect library','Name it, find the cause, fix it'],['#qc','Final QC','18 points, split into finish and return-to-service'],['#care','Customer care','The handoff card'],['#phase-12','Job record','What closes a job']]
        .map(([h,t,d]) => el('a', {href:h}, el('span', {class:'t'}, t), el('span', {class:'e', style:'margin-top:4px;text-transform:none;letter-spacing:0;font-family:var(--body);font-size:.82rem'}, d)))))));
    return v;
  }

  function phase(n){
    const p = G.phases.find(x => x.n === n); if (!p) return home();
    const prev = G.phases.find(x => x.n === n-1), next = G.phases.find(x => x.n === n+1);
    const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'},
      el('div', {class:'eyebrow'}, `Phase ${n} of ${G.phases.length}`),
      el('div', {class:'row'}, el('div', {class:'n'}, String(n).padStart(2,'0')),
        el('div', {style:'flex:1;min-width:260px'}, el('h2', {}, p.title), el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:62ch'}, p.objective),
          el('div', {class:'meta'}, el('span', {}, `Est. ${p.est}`), el('span', {}, `${p.steps.length} step group${p.steps.length>1?'s':''}`), el('span', {}, `${p.photos.length} required photo${p.photos.length===1?'':'s'}`)))))));

    const steps = el('div', {class:'steps'}, n===7 ? el('a', {href:'#technique', class:'tech-link'}, el('span', {class:'eyebrow'}, 'Before this phase'), el('b', {}, 'Read Spray Technique: the six controls →')) : null, p.steps.map(s => el('div', {class:'step'},
      el('h3', {}, s.h, s.added ? tag('added') : null),
      el('ul', {}, s.items.map(i => el('li', {}, i))),
      s.note ? el('div', {class:'note'}, s.note) : null,
      s.tip ? el('div', {class:'tip'}, el('b', {}, 'Field tip. '), s.tip, s.tipAdded ? tag('added') : null) : null)));

    const aside = el('div', {class:'aside'},
      slot(p.fig, figSrc(String(p.n).padStart(2,'0')+'-'+p.slug)),
      el('div', {class:'watch'}, el('h4', {html: icon.warn + ' What to watch for'}),
        el('ul', {}, p.watch.map(w => typeof w === 'string' ? el('li', {}, w) : el('li', {}, w.t, w.added ? tag('added') : null)))),
      p.photos.length ? el('div', {class:'photos'}, el('h4', {html: icon.cam + ' Required photos'}), el('ul', {}, p.photos.map(x => el('li', {}, x)))) : null,
      el('div', {class:'gate'}, el('h4', {html: icon.gate + ' Hold point'}), el('p', {}, p.gate)));

    v.append(el('div', {class:'wrap'}, el('div', {class:'phase-body'}, steps, aside),
      el('div', {class:'phase-nav'},
        prev ? el('a', {href:`#phase-${prev.n}`}, el('span', {class:'eyebrow'}, `← Phase ${prev.n}`), el('b', {}, prev.title)) : el('a', {href:'#home'}, el('span', {class:'eyebrow'}, '← Overview'), el('b', {}, 'Field guide home')),
        next ? el('a', {href:`#phase-${next.n}`, style:'text-align:right'}, el('span', {class:'eyebrow'}, `Phase ${next.n} →`), el('b', {}, next.title)) : el('a', {href:'#qc', style:'text-align:right'}, el('span', {class:'eyebrow'}, 'Next →'), el('b', {}, 'Final QC checklist')))));
    return v;
  }

  function products(){
    const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, 'Reference'), el('h2', {}, 'The product system'),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, 'Read off the labels in the kit, with photos of the actual containers. Where a label was worn or cut off in the photo it is marked verify. The label and the technical data sheet always win over this page.'))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'prod-grid'}, G.products.map(pr => el('div', {class:'prod' + (pr.danger ? ' danger' : '')},
      el('div', {class:'ph'}, el('img', {src: pr.img, alt: pr.name, loading:'lazy'})),
      el('div', {class:'body'},
        el('div', {class:'role'}, `${pr.role} · Phase ${pr.phase}`),
        el('h3', {}, pr.name), el('div', {class:'muted', style:'font-size:.85rem'}, pr.maker),
        el('dl', {class:'facts'}, pr.facts.map(([k,val,flag]) => [el('dt', {}, k), el('dd', {}, val, flag ? tag(flag) : null)])),
        pr.hazards.length ? el('div', {class:'haz'}, el('ul', {}, pr.hazards.map(h => el('li', {}, h)))) : null)))))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('div', {class:'eyebrow'}, 'Field photo'), el('h2', {}, 'Measure, every time'))),
      el('div', {style:'display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center'},
        el('img', {src:'assets/photos/tech-mixing.jpg', alt:'Technician measuring catalyst into a mixing cup', style:'border-radius:10px;box-shadow:var(--shadow);max-height:520px;object-fit:cover;width:100%'}),
        el('div', {}, el('p', {style:'font-size:1.1rem'}, 'Resin and catalyst, into a marked cup, to the line. Then induction time, then reducer, then the gun. The tub never sees a guessed ratio.'),
          el('p', {class:'muted'}, 'The 2K enamel is 1:1. The primer ratio on the kit label is partly worn; it gets confirmed and printed on a card in every kit before this guide goes live.'))))));
    return v;
  }

  function hazards(){
    const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow', style:'color:var(--safety)'}, 'Read before your first job'), el('h2', {}, 'Hazard center'),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, 'Refinishing has killed people, and not in exotic ways: a closed bathroom, a strong chemical, nobody else around. Every rule here traces back to a real incident or a real product label in our kit.'))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {style:'display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px'}, el('a', {class:'btn ghost', href:'#safety'}, 'Safety by person: tech, staff, guest →'), el('a', {class:'btn ghost', href:'#etch'}, 'Etch decision →')),
      el('div', {class:'haz-list'}, G.hazards.map(h => el('div', {class:'hz ' + h.level},
        el('div', {class:'lvl'}, h.level === 'stop' ? 'Stop & call' : h.level === 'ban' ? 'Banned' : 'Caution'),
        el('div', {}, el('h3', {}, h.title, h.added ? tag('added') : null), el('p', {class:'why'}, h.why), el('ol', {}, h.rules.map(r => el('li', {}, r))))))),
      el('div', {class:'emerg'},
        el('div', {}, el('div', {class:'eyebrow'}, 'Poison control'), el('b', {}, '1-800-222-1222')),
        el('div', {}, el('div', {class:'eyebrow'}, 'Etch emergency (INFOTRAC)'), el('b', {}, '1-800-535-5053')),
        el('div', {}, el('div', {class:'eyebrow'}, 'Supervisor'), el('b', {}, 'On the job card')),
        el('div', {}, el('div', {class:'eyebrow'}, 'Nearest ER'), el('b', {}, 'On the job card'))))));
    return v;
  }

  function defects(){
    const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, 'Reference'), el('h2', {}, 'Defect library'),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, 'What it looks like, what usually caused it, and what to do. Nearly every defect on this page is a prep or technique problem, which is good news: those are fixable on the next job.'))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'def-grid'}, G.defects.map(d => el('div', {class:'def'},
      el('h3', {}, d.name), el('dl', {}, el('dt', {}, 'Looks like'), el('dd', {}, d.look), el('dt', {}, 'Usual cause'), el('dd', {}, d.cause), el('dt', {}, 'Fix'), el('dd', {}, d.fix))))))));
    return v;
  }

  function technique(){
    const T = G.technique; const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, 'The art'), el('h2', {}, 'Spray technique'),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, T.intro, tag('added')))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'},
      el('div', {class:'sec-head'}, el('div', {}, el('div', {class:'eyebrow'}, 'Six controls'), el('h2', {}, 'What your hands decide')),
        el('p', {}, 'Each one has a number, a reason, and a drill. Numbers are starting points for turbine HVLP with the kit coatings; the coating TDS overrides them.')),
      slot({img:figSrc('tech-six-controls'), cap:'The six controls on one pass: distance, angle, travel, overlap, trigger, wet edge', prompt:'(see assets/PROMPTS.md)'}, null),
      el('div', {class:'ctrl-grid'}, T.controls.map((c,i) => el('div', {class:'ctrl'},
        el('div', {class:'ctrl-head'}, el('span', {class:'idx'}, String(i+1).padStart(2,'0')), el('h3', {}, c.k), el('span', {class:'num'}, c.n)),
        el('p', {}, c.body),
        el('div', {class:'drill'}, el('b', {}, 'Drill. '), c.drill)))))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      el('div', {class:'panel'}, el('h3', {}, T.setup.h), el('ul', {class:'plain'}, T.setup.items.map(x => el('li', {}, x))),
        slot({img:figSrc('tech-test-pattern'), cap:'Reading the test pattern: good, fluid-heavy, tails, split', prompt:'Flat vector instructional illustration, navy on warm off-white with one teal accent, four spray-pattern shapes in a row as if sprayed on paper: a clean even vertical cigar shape, a shape heavy in the center and thin at the ends, a shape with spattered tails at top and bottom, and a split shape heavy at both ends and thin in the middle. No text, no people, consistent line weight, no gradients.'}, null)),
      el('div', {class:'panel'}, el('h3', {}, T.sequence.h), el('p', {class:'muted'}, T.sequence.intro),
        el('ol', {class:'seq'}, T.sequence.steps.map(([h,d]) => el('li', {}, el('b', {}, h), el('span', {}, d)))))))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      el('div', {class:'panel'}, el('h3', {}, T.coats.h),
        el('table', {class:'tbl'}, el('thead', {}, el('tr', {}, el('th', {}, 'Product'), el('th', {}, 'Coats'), el('th', {}, 'Between coats'))),
          el('tbody', {}, T.coats.rows.map(r => el('tr', {}, r.map(c => el('td', {}, c)))))),
        el('div', {class:'note'}, T.coats.note)),
      el('div', {class:'panel'}, el('h3', {}, T.reading.h),
        el('dl', {class:'read'}, T.reading.items.map(([k,d]) => [el('dt', {}, k), el('dd', {}, d)])))))));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'two'},
      el('div', {class:'panel'}, el('h3', {}, T.drills.h), el('ul', {class:'plain'}, T.drills.items.map(x => el('li', {}, x)))),
      el('div', {class:'panel'}, el('h3', {}, 'Where this comes from'), el('ul', {class:'plain src'}, T.sources.map(([s,d]) => el('li', {}, el('b', {}, s), ' ', el('span', {class:'muted'}, d)))),
        el('p', {class:'muted', style:'font-size:.85rem;margin-top:12px'}, 'Next step for this page: film the crew lead spraying one tub, cut it to the six controls, and put the clips here. The best reference is our own best tech.'))))));
    return v;
  }

  /* ---------- QC checklist (state kept per viewer) ---------- */
  const QC_KEY = 'frfg-qc-v1';
  let qcState = {};
  try { qcState = JSON.parse(localStorage.getItem(QC_KEY) || '{}'); } catch(e){ qcState = {}; }
  function saveQc(){ try { localStorage.setItem(QC_KEY, JSON.stringify(qcState)); } catch(e){} }

  function qc(){
    const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, 'Phase 10'), el('h2', {}, 'Final QC inspection'),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, 'Eighteen points, split in two. The Finish sign-off happens on spray day. The Return-to-Service sign-off happens after cure, when hardware, caulk and plumbing can be checked for real. Any Fail needs a note and a correction before approval.',
        tag('added')))));

    const info = el('div', {class:'qc-card', style:'margin-bottom:20px'},
      el('h3', {}, 'Job'), el('div', {style:'display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:10px'},
        ...['Job number','Property / room','Technician','Inspector'].map((lab,i) => {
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
        count.textContent = `${pass+fail+na}/${items.length} answered`;
        const done = pass+fail+na === items.length;
        status.className = 'pill ' + (done && fail===0 ? 'ok' : fail>0 ? 'bad' : '');
        status.textContent = fail>0 ? `${fail} fail · correct before approval` : done ? 'Ready for sign-off' : 'In progress';
      }
      card.append(el('h3', {}, title, count));
      items.forEach((it,i) => {
        const k = prefix+i; const seg = el('div', {class:'seg'});
        const note = el('div', {class:'qc-note hidden'}, el('input', {placeholder:'Fail note or N/A explanation (required)', value: qcState[k+'n'] || '', oninput: e => { qcState[k+'n']=e.target.value; saveQc(); }}));
        const set = val => { qcState[k] = val; saveQc(); paint(); };
        const paint = () => {
          [...seg.children].forEach(b => b.className = (qcState[k]===b.dataset.v) ? 'on-'+b.dataset.v : '');
          note.classList.toggle('hidden', !(qcState[k]==='fail' || qcState[k]==='na'));
          refresh();
        };
        ['pass','fail','na'].forEach(val => seg.append(el('button', {'data-v':val, onclick:()=>set(val)}, val==='na'?'N/A':val[0].toUpperCase()+val.slice(1))));
        card.append(el('div', {class:'qc-row'}, el('span', {}, `${i+1}. ${it}`), seg, note));
        paint();
      });
      card.append(el('div', {class:'qc-foot'}, status, el('button', {class:'btn ghost', style:'padding:8px 14px;font-size:.85rem', onclick:()=>{ items.forEach((_,i)=>{ delete qcState[prefix+i]; delete qcState[prefix+i+'n']; }); saveQc(); render(); }}, 'Clear')));
      return card;
    }

    const out = el('textarea', {class:'copyout hidden', readonly:true});
    const tools = el('div', {class:'qc-tools'},
      el('button', {class:'btn', onclick: () => {
        const lines = [`FINAL QC · ${G.meta.org}`, `Job: ${qcState['qc-f0']||'-'} · ${qcState['qc-f1']||'-'}`, `Tech: ${qcState['qc-f2']||'-'} · Inspector: ${qcState['qc-f3']||'-'}`, `Date: ${new Date().toLocaleString()}`, '', 'FINISH SIGN-OFF'];
        G.qc.finish.forEach((it,i)=> lines.push(`${(qcState['f'+i]||'—').toUpperCase().padEnd(5)} ${it}${qcState['f'+i+'n']?'  ['+qcState['f'+i+'n']+']':''}`));
        lines.push('', 'RETURN-TO-SERVICE SIGN-OFF');
        G.qc.rts.forEach((it,i)=> lines.push(`${(qcState['r'+i]||'—').toUpperCase().padEnd(5)} ${it}${qcState['r'+i+'n']?'  ['+qcState['r'+i+'n']+']':''}`));
        out.value = lines.join('\n'); out.classList.remove('hidden');
        navigator.clipboard?.writeText(out.value).catch(()=>{});
      }}, 'Copy report text'),
      el('span', {class:'muted', style:'font-size:.85rem;align-self:center'}, 'Saved in this browser only. Paste the report into the job record until the app exists.'));

    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, info, el('div', {class:'qc'}, list('Finish sign-off (spray day)', G.qc.finish, 'f'), list('Return-to-service sign-off (after cure)', G.qc.rts, 'r')), tools, out)));
    return v;
  }

  function care(){
    const v = el('div');
    v.append(el('section', {class:'phase-hero'}, el('div', {class:'wrap'}, el('div', {class:'eyebrow'}, 'Phase 11'), el('h2', {}, 'Customer care card'),
      el('p', {class:'lede', style:'font-size:1.05rem;color:var(--ink-2);max-width:66ch'}, 'Handed over in writing before the job closes. Written for the person who will actually clean the tub.'))));
    v.append(el('section', {class:'block'}, el('div', {class:'wrap'}, el('div', {class:'care'},
      el('div', {}, el('div', {class:'eyebrow'}, 'Your refinished tub'), el('h3', {}, 'The first 36 hours'),
        el('ul', {}, el('li', {}, 'Do not use the tub, run water into it, or set anything in it until the return-to-service time on your job card.'), el('li', {}, 'Keep the bathroom ventilated and the door open where possible.'), el('li', {}, 'Leave the caulk alone until it has fully cured.')),
        el('h3', {style:'margin-top:20px'}, 'Cleaning'),
        el('ul', {}, el('li', {}, 'Use a non-abrasive liquid cleaner and a soft cloth or sponge.'), el('li', {}, 'No scouring powders, no abrasive pads, no bleach-soaked soaks.'), el('li', {}, 'Rinse the tub after cleaning; do not let cleaner sit.'))),
      el('div', {}, el('div', {class:'eyebrow'}, 'Protect the finish'), el('h3', {}, 'What damages it'),
        el('ul', {}, el('li', {}, el('b', {}, 'Suction-cup bath mats.'), ' They pull the finish off. Ask us about a built-in anti-slip floor instead.'), el('li', {}, el('b', {}, 'Dripping faucets.'), ' A constant drip wears a spot through. Report leaks right away.'), el('li', {}, el('b', {}, 'Dropped objects, cans and sharp tools.'), ' Chips can be repaired; call before they spread.'), el('li', {}, el('b', {}, 'Failed caulk.'), ' Water behind the finish lifts it. Recaulk when it cracks.')),
        el('h3', {style:'margin-top:20px'}, 'Questions or concerns'),
        el('p', {class:'muted'}, 'Contact the supervisor listed on your job card. Photos help.'))),
      slot({img:figSrc('11-customer'), cap:'Care card pictograms', prompt: G.phases[10].fig.prompt}, null))));
    return v;
  }

  /* ---------- router ---------- */
  const routes = { home, products, technique, hazards, safety, etch, surrounds, antislip, supply, defects, qc, care };
  const view = $('#view');
  function render(){
    const h = (location.hash || '#home').slice(1);
    let node;
    if (h.startsWith('phase-')) node = phase(parseInt(h.slice(6),10));
    else node = (routes[h] || home)();
    view.replaceChildren(node);
    document.querySelectorAll('nav.main a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+(h.startsWith('phase-') ? 'phase-1' : h)));
    window.scrollTo({top:0});
  }
  addEventListener('hashchange', render);
  render();
})();
