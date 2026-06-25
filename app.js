/* ============================================================================
   Shared shell + feature-callout system for all 5 mockups.
   Each page sets on <body>: data-page, data-title, data-sub.
   Mockup-specific markup lives in <div id="content">. This builds the
   sidebar (logo + nav), topbar (mockup tabs + clock) and the explainer panel.
   Click ANY element carrying data-feat-* attributes to open the panel.
   ========================================================================== */
(function(){
  const PAGES=[
    {id:'index',    href:'index.html',      n:'·', ic:'🧭', t:'Overview'},
    {id:'team',     href:'6-team.html',     n:'★', ic:'📊', t:'Team Performance'},
    {id:'day',      href:'1-day.html',      n:'1', ic:'🗓️', t:'Teacher Day'},
    {id:'grid',     href:'2-grid.html',     n:'2', ic:'🧮', t:'Team Grid'},
    {id:'slot',     href:'3-slot.html',     n:'3', ic:'➕', t:'Add / Edit Slot'},
    {id:'workload', href:'4-workload.html', n:'4', ic:'⚖️', t:'Workload + Finder'},
    {id:'ending',   href:'5-ending.html',   n:'5', ic:'🏁', t:'Ending Soon'},
  ];

  function el(html){ const d=document.createElement('div'); d.innerHTML=html.trim(); return d.firstElementChild; }

  function buildSidebar(page){
    const side=document.getElementById('side'); if(!side) return;
    const nav=PAGES.filter(p=>p.id!=='index').map(p=>(
      `<a class="nav-item sub ${p.id===page?'active':''}" href="${p.href}"><span class="ic">${p.ic}</span> ${p.t}</a>`
    )).join('');
    side.innerHTML=`
      <a class="brand" href="index.html" style="text-decoration:none;color:#fff">
        <img src="logo.png" alt="Ahmed Hassan Academy">
        <div><b>Ahmed Hassan</b><span>Academy · Education</span></div>
      </a>
      <div class="nav-group">Teacher Working-Day</div>
      <a class="nav-item ${page==='index'?'active':''}" href="index.html"><span class="ic">🧭</span> Overview</a>
      ${nav}
      <div class="nav-group">Existing app</div>
      <div class="nav-item"><span class="ic">👥</span> Team roster</div>
      <div class="nav-item"><span class="ic">📋</span> To-Do List</div>
      <div class="nav-item"><span class="ic">📣</span> Complaints</div>
      <div style="margin-top:auto;padding:10px 11px;font-size:10.5px;color:#7E8DC4;font-weight:700;line-height:1.5">
        5 clickable mockups · research-backed.<br>Tap any <span style="color:var(--gold)">ⓘ</span> element to see the feature.
      </div>`;
  }

  function buildTopbar(page,title,sub){
    const bar=document.getElementById('topbar'); if(!bar) return;
    const tabs=PAGES.map(p=>(
      `<a class="${p.id===page?'on':''}" href="${p.href}"><span class="n">${p.n}</span>${p.t}</a>`
    )).join('');
    bar.innerHTML=`
      <div class="col" style="gap:2px;min-width:0">
        <div class="h1" style="font-size:20px">${title||''}</div>
        ${sub?`<div class="muted" style="font-size:12.5px;font-weight:600">${sub}</div>`:''}
      </div>
      <div class="mocknav" style="margin-left:auto">${tabs}</div>
      <div class="clock" id="clock" style="margin-left:14px"></div>`;
  }

  /* ---------- feature explainer panel ---------- */
  function buildPanel(){
    const scrim=el('<div class="featscrim" id="featscrim"></div>');
    const panel=el(`
      <aside class="featpanel" id="featpanel" aria-hidden="true">
        <div class="ph">
          <button class="x" id="featx" aria-label="close">✕</button>
          <div class="eb" id="feat-eb">Feature</div>
          <h3 id="feat-title">—</h3>
        </div>
        <div class="pb">
          <div class="blk"><div class="lab">🔧 What it does</div><p id="feat-what">—</p></div>
          <div class="blk"><div class="lab">🎯 Why you need it</div><p id="feat-why">—</p></div>
          <div class="blk crm" id="feat-crm-wrap"><div class="lab">🏢 How real CRMs do it</div><p id="feat-crm">—</p></div>
          <div class="blk edge" id="feat-edge-wrap" style="display:none"><div class="lab">⭐ Your edge</div><p id="feat-edge">—</p></div>
        </div>
        <div class="pf"><span class="muted" style="font-size:12px">Mockup · not wired to live data yet</span></div>
      </aside>`);
    document.body.appendChild(scrim); document.body.appendChild(panel);
    function close(){ panel.classList.remove('open'); scrim.classList.remove('open'); panel.setAttribute('aria-hidden','true'); }
    scrim.addEventListener('click',close);
    document.getElementById('featx').addEventListener('click',close);
    document.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
  }

  function openFeature(d){
    document.getElementById('feat-eb').textContent  = d.eb || 'Feature';
    document.getElementById('feat-title').textContent = d.title || '';
    document.getElementById('feat-what').textContent = d.what || '';
    document.getElementById('feat-why').textContent  = d.why  || '';
    const crmWrap=document.getElementById('feat-crm-wrap');
    if(d.crm){ crmWrap.style.display=''; document.getElementById('feat-crm').textContent=d.crm; } else crmWrap.style.display='none';
    const edgeWrap=document.getElementById('feat-edge-wrap');
    if(d.edge){ edgeWrap.style.display=''; document.getElementById('feat-edge').textContent=d.edge; } else edgeWrap.style.display='none';
    document.getElementById('featpanel').classList.add('open');
    document.getElementById('featscrim').classList.add('open');
    document.getElementById('featpanel').setAttribute('aria-hidden','false');
  }
  // expose for programmatic calls
  window.showFeature=openFeature;

  // global delegated click: any element (or ancestor) with data-feat-title
  document.addEventListener('click',function(e){
    const node=e.target.closest('[data-feat-title]'); if(!node) return;
    openFeature({
      eb:    node.getAttribute('data-feat-eb'),
      title: node.getAttribute('data-feat-title'),
      what:  node.getAttribute('data-feat-what'),
      why:   node.getAttribute('data-feat-why'),
      crm:   node.getAttribute('data-feat-crm'),
      edge:  node.getAttribute('data-feat-edge'),
    });
  });

  function clock(){
    const c=document.getElementById('clock'); if(!c) return;
    const t=new Date();
    c.textContent=t.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  }

  document.addEventListener('DOMContentLoaded',function(){
    const b=document.body;
    buildSidebar(b.dataset.page||'');
    buildTopbar(b.dataset.page||'', b.dataset.title||'', b.dataset.sub||'');
    buildPanel();
    clock(); setInterval(clock,1000);
    if(window.PAGE_INIT) try{ window.PAGE_INIT(); }catch(err){ console.error('PAGE_INIT',err); }
  });
})();
