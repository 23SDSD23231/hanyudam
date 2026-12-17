// 동네 산책 페이지: 그림지도(map.svg + 핀) · 목록 · 서울 여행. 지도 이동은 직접 구현했고 바깥 요청이 없다.
const CAT_COL={eat:'#e36f55',cafe:'#b27a48',night:'#8a6cc4',walk:'#479a63',view:'#3a7fc2'}
const CAT_ORDER=['way','eat','cafe','night','walk','view','course']
let ltab=0,lcat='all',lcam=null,lroute=null,lsel=null
const NUM={};LOCAL.places.forEach((p,i)=>NUM[p.id]=i+1)
const naver=q=>'https://map.naver.com/p/search/'+encodeURIComponent(q)
const ico={
map:svg('0 0 16 16','<path d="M8 15s5-4.6 5-8.6A5 5 0 0 0 3 6.4C3 10.4 8 15 8 15z"/><circle cx="8" cy="6.4" r="1.8"/>','i'),
out:svg('0 0 12 12','<path d="M4.5 2H10v5.5M10 2 3 9"/>','i'),
plus:svg('0 0 16 16','<path d="M8 3v10M3 8h10"/>'),minus:svg('0 0 16 16','<path d="M3 8h10"/>'),
home:svg('0 0 16 16','<path d="M2 7.5 8 3l6 4.5M4 6.5V13h8V6.5"/>'),
fit:svg('0 0 16 16','<path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/>'),
roof:svg('0 0 24 24','<path d="M2.5 10.5C7 8.5 17 8.5 21.5 10.5M5 10v9h14v-9M10 19v-5h4v5"/>')}
function localPage(){
  const head=`<header class="ph wrap"><p class="no">03 / 04<span>${en[2]}</span></p><h1>${t(labels[2])}</h1><p class="sub">${t(subtitles[2])}</p></header>`
  const tabs=`<div class="ltabs wrap" role="tablist">${LOCAL.tabs.map((s,i)=>`<button role="tab" aria-selected="${i===ltab}" onclick="lTab(${i})">${t(s)}</button>`).join('')}</div>`
  return head+tabs+(ltab===0?seochon():seoul())}
function chips(){return `<div class="chips" role="group">${['all',...CAT_ORDER].map(c=>`<button aria-pressed="${lcat===c}" onclick="lCat('${c}')" style="--c:${CAT_COL[c]||'var(--ink)'}">${c==='all'?t(LOCAL.ui.all):t(LOCAL.cats[c])}</button>`).join('')}</div>`}
function seochon(){
  const W=GEO.w,H=GEO.h
  const pins=LOCAL.places.map(p=>{const [x,y]=GEO.places[p.id];return `<button class="pin" data-id="${p.id}" data-cat="${p.cat}" style="left:${x}px;top:${y}px;--c:${CAT_COL[p.cat]}" onclick="lPick('${p.id}')" aria-label="${NUM[p.id]}. ${t(p.n).replace(/"/g,'')}"><span>${NUM[p.id]}</span></button>`}).join('')
  const labs=LOCAL.labels.map((l,i)=>{const [x,y]=GEO.labels[i];return `<span class="lbl ${l[3]}" style="left:${x}px;top:${y}px">${l[3]==='station'?'<b>3</b>':''}${t(l[0])}</span>`}).join('')
  const [hx,hy]=GEO.house
  const map=`<div class="mapwrap"><div class="map" id="map"><div class="stage" style="width:${W}px;height:${H}px"><img src="map.svg" width="${W}" height="${H}" alt="" draggable="false"><svg class="routes" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"></svg>${labs}${pins}<div class="home" style="left:${hx}px;top:${hy}px"><i>${ico.roof}</i><span>${t('한유담|Hanyudam|ハニュダム|Hanyudam')}</span></div><div class="bubble" hidden></div></div>
<div class="zoom"><button onclick="lZoom(1.6)" aria-label="${t(LOCAL.ui.zin)}">${ico.plus}</button><button onclick="lZoom(1/1.6)" aria-label="${t(LOCAL.ui.zout)}">${ico.minus}</button><button onclick="lHome()" aria-label="${t(LOCAL.ui.home)}">${ico.home}</button><button onclick="lFit()" aria-label="${t(LOCAL.ui.fit)}">${ico.fit}</button></div>
<p class="osm">© OpenStreetMap</p></div>${chips()}</div>`
  return `<div class="lwrap">${map}<div class="llist"><p class="lintro wrap">${t(LOCAL.intro)}</p>${CAT_ORDER.map(section).join('')}<p class="asof wrap">${t(LOCAL.asof)}</p></div></div>`}
function credit(k){const c=GEO.credits[k];return c?`<small class="cr">Photo: <a href="${c.u}" target="_blank" rel="noopener">${c.a}</a> · ${c.l} · Wikimedia Commons</small>`:''}
function walkMin(p){return p.up?t(LOCAL.ui.uphill):t(LOCAL.ui.walk).replace('{n}',GEO.places[p.id][2])}
function section(c){
  const hide=lcat!=='all'&&lcat!==c?' hidden':''
  let body=''
  if(c==='way')body=LOCAL.ways.map(w=>{const r=GEO.routes[w.id];return `<article class="card way" id="pl-${w.id}"><p class="ch"><span class="tag" style="--c:#f08a24">${t(LOCAL.cats.way)}</span><span class="min">${t(LOCAL.ui.walk).replace('{n}',r.min)} · ${r.m}m</span></p><h3>${t(w.title)}</h3><ol>${w.steps.map((s,i)=>`<li><span>${two(i+1)}</span>${t(s)}</li>`).join('')}</ol><p class="info">${t(w.tip)}</p><div class="act"><button onclick="lRoute('${w.id}')">${ico.map}${t(LOCAL.ui.route)}</button></div></article>`}).join('')
  else if(c==='course')body=LOCAL.courses.map(o=>{const r=GEO.routes[o.id];return `<article class="card course" id="pl-${o.id}"><p class="ch"><span class="tag" style="--c:${CAT_COL.walk}">${t(LOCAL.cats.course)}</span><span class="min">${t(LOCAL.ui.walk).replace('{n}',r.min)} · ${(r.m/1000).toFixed(1)}km</span></p><h3>${t(o.title)}</h3><p>${t(o.stops)}</p><p class="info">${t(o.note)}</p><div class="act"><button onclick="lRoute('${o.id}')">${ico.map}${t(LOCAL.ui.course)}</button></div></article>`}).join('')
  else body=LOCAL.places.filter(p=>p.cat===c).map(p=>`<article class="card pl${lsel===p.id?' on':''}" id="pl-${p.id}" style="--c:${CAT_COL[c]}">${p.ph?`<figure><img loading="lazy" decoding="async" src="places/${p.ph}.jpg" alt="" width="720" height="480"></figure>${credit(p.ph)}`:''}<p class="ch"><span class="num">${NUM[p.id]}</span><span class="tag">${t(LOCAL.cats[c])}</span><span class="min">${walkMin(p)}</span></p><h3>${t(p.n)}</h3>${lang?`<p class="kn"><span>${t(LOCAL.ui.kname)}</span> <b lang="ko">${p.k}</b></p>`:''}<p>${t(p.d)}</p><p class="info">${t(p.i)}</p><div class="act"><button onclick="lPick('${p.id}',1)">${ico.map}${t(LOCAL.ui.map)}</button><a href="${naver(p.q||p.k)}" target="_blank" rel="noopener">${t(LOCAL.ui.naver)}${ico.out}</a></div></article>`).join('')
  return `<section class="lsec wrap" data-cat="${c}"${hide}><h2><i style="--c:${CAT_COL[c]||(c==='course'?CAT_COL.walk:'#f08a24')}"></i>${t(LOCAL.cats[c])}</h2>${body}</section>`}
function seoul(){
  return `<p class="lintro wrap">${t(LOCAL.seoulIntro)}</p><nav class="gnav wrap">${LOCAL.groups.map(([g,s])=>`<a href="#local" onclick="event.preventDefault();document.getElementById('g-${g}').scrollIntoView({behavior:'smooth'})">${t(s)}</a>`).join('')}</nav>`+
  LOCAL.groups.map(([g,s])=>`<section class="sgrp wrap" id="g-${g}"><h2>${t(s)}</h2><div class="sgrid">${LOCAL.seoul.filter(a=>a.g===g).map(a=>{const kq=a.n.split('|')[0].split(/과 | · |\(/)[0];return `<article class="sp"><figure><img loading="lazy" decoding="async" src="places/s_${a.id}.jpg" alt="" width="720" height="480"></figure>${credit('s_'+a.id)}<h3>${t(a.n)}</h3><p>${t(a.w)}</p><dl><dt>${t(LOCAL.ui.how)}</dt><dd>${t(a.h)}</dd><dt>${t(LOCAL.ui.when)}</dt><dd>${t(a.t)}</dd><dt>${t(LOCAL.ui.tip)}</dt><dd>${t(a.p)}</dd></dl><p class="links"><a href="${a.url}" target="_blank" rel="noopener">${t(LOCAL.ui.site)}${ico.out}</a>${a.id==='cherry_blossoms'?'':`<a href="${naver(kq)}" target="_blank" rel="noopener">${t(LOCAL.ui.naver)}${ico.out}</a>`}</p></article>`}).join('')}</div></section>`).join('')+`<p class="asof wrap">${t(LOCAL.asof)}</p>`}
function lTab(i){ltab=i;render();scrollTo(0,0)}
function hideBubble(){lsel=null;if(MAP.bubble)MAP.bubble.hidden=true;document.querySelectorAll('.pin.on,.card.on').forEach(e=>e.classList.remove('on'))}
function lCat(c){lcat=c;hideBubble();document.querySelectorAll('.chips button').forEach(b=>b.setAttribute('aria-pressed',b.getAttribute('onclick')===`lCat('${c}')`))
  document.querySelectorAll('.lsec').forEach(s=>s.hidden=c!=='all'&&s.dataset.cat!==c)
  document.querySelectorAll('.pin').forEach(p=>p.classList.toggle('dim',c!=='all'&&c!=='way'&&c!=='course'&&p.dataset.cat!==c))
  if(c==='way')lRoute('station',true);else if(c==='course')lRoute('loopA',true);else{drawRoute(null);const ids=LOCAL.places.filter(p=>c==='all'||p.cat===c).map(p=>p.id);fitIds(ids)}
  const first=document.querySelector('.lsec:not([hidden])');if(first)first.scrollIntoView({behavior:'smooth',block:'start'})}
// ---- map camera ----
const MAP={}
function initLocal(){
  const box=$('#map');if(!box)return
  MAP.box=box;MAP.stage=box.querySelector('.stage');MAP.bubble=box.querySelector('.bubble')
  const sz=()=>{MAP.vw=box.clientWidth;MAP.vh=box.clientHeight;MAP.zmin=Math.min(MAP.vw/GEO.w,MAP.vh/GEO.h);MAP.zmax=3.2}
  sz()
  if(!lcam){const [hx,hy]=GEO.house;lcam={x:hx+110,y:hy+40,z:Math.max(MAP.zmin,MAP.vw/720)}}
  apply(false)
  if(lroute)drawRoute(lroute,false)
  if(lsel)showBubble(lsel)
  new ResizeObserver(()=>{sz();apply(false)}).observe(box)
  const pts=new Map();let last=null,moved=0
  box.addEventListener('pointerdown',e=>{if(e.target.closest('.zoom'))return;pts.set(e.pointerId,[e.clientX,e.clientY]);last=snap();moved=0})
  box.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);const s=snap();
    if(last&&s.n===last.n){const r=box.getBoundingClientRect();
      if(s.n===2&&last.d>0){const k=s.d/last.d;zoomAt(k,s.x-r.left,s.y-r.top)}
      lcam.x-=(s.x-last.x)/lcam.z;lcam.y-=(s.y-last.y)/lcam.z;moved+=Math.abs(s.x-last.x)+Math.abs(s.y-last.y);if(moved>5&&!box.hasPointerCapture(e.pointerId))try{box.setPointerCapture(e.pointerId)}catch{};box.classList.add('drag');apply(false)}
    last=s})
  const up=e=>{pts.delete(e.pointerId);last=pts.size?snap():null;if(!pts.size)box.classList.remove('drag')}
  box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up)
  box.addEventListener('click',e=>{if(moved>6){e.stopPropagation();e.preventDefault()}},true)
  box.addEventListener('wheel',e=>{e.preventDefault();const r=box.getBoundingClientRect();zoomAt(Math.exp(-e.deltaY*0.0015),e.clientX-r.left,e.clientY-r.top);apply(false)},{passive:false})
  function snap(){const v=[...pts.values()];const x=v.reduce((a,p)=>a+p[0],0)/v.length,y=v.reduce((a,p)=>a+p[1],0)/v.length;return {n:v.length,x,y,d:v.length===2?Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]):0}}}
function zoomAt(k,sx,sy){const z2=Math.min(MAP.zmax,Math.max(MAP.zmin,lcam.z*k));const wx=lcam.x+(sx-MAP.vw/2)/lcam.z,wy=lcam.y+(sy-MAP.vh/2)/lcam.z;lcam.z=z2;lcam.x=wx-(sx-MAP.vw/2)/z2;lcam.y=wy-(sy-MAP.vh/2)/z2}
function apply(anim){
  if(!MAP.stage||!MAP.stage.isConnected)return
  const c=lcam;c.z=Math.min(MAP.zmax,Math.max(MAP.zmin,c.z))
  const hw=MAP.vw/2/c.z,hh=MAP.vh/2/c.z
  c.x=GEO.w<=hw*2?GEO.w/2:Math.min(GEO.w-hw,Math.max(hw,c.x));c.y=GEO.h<=hh*2?GEO.h/2:Math.min(GEO.h-hh,Math.max(hh,c.y))
  const s=MAP.stage.style;s.transition=anim?'transform .6s cubic-bezier(.2,.7,.2,1)':'none'
  s.transform=`translate3d(${MAP.vw/2-c.x*c.z}px,${MAP.vh/2-c.y*c.z}px,0) scale(${c.z})`;s.setProperty('--iz',1/c.z)
  MAP.box.dataset.zoom=c.z<.45?'far':c.z<1.1?'mid':'near'}
function fly(x,y,z){lcam.x=x;lcam.y=y;if(z)lcam.z=z;apply(true)}
function lZoom(k){zoomAt(k,MAP.vw/2,MAP.vh/2);apply(true)}
function lHome(){const [hx,hy]=GEO.house;fly(hx,hy,Math.max(lcam.z,1.2))}
function lFit(){fly(GEO.w/2,GEO.h/2,MAP.zmin)}
function fitPts(pts,anim=true){if(!pts.length)return;const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys)
  const z=Math.min(MAP.zmax*.6,(MAP.vw-70)/Math.max(60,x1-x0),(MAP.vh-90)/Math.max(60,y1-y0));lcam={x:(x0+x1)/2,y:(y0+y1)/2+10/Math.max(z,.1),z};apply(anim)}
function fitIds(ids){fitPts([...ids.map(i=>GEO.places[i]),GEO.house])}
function lPick(id,fromCard){
  lsel=id;document.querySelectorAll('.pin').forEach(p=>p.classList.toggle('on',p.dataset.id===id))
  document.querySelectorAll('.card.pl').forEach(c=>c.classList.toggle('on',c.id==='pl-'+id))
  const [x,y]=GEO.places[id],z=Math.max(lcam.z,1.15);fly(x,y-30/z,z);showBubble(id)
  const card=document.getElementById('pl-'+id)
  if(!fromCard&&card){if(card.closest('[hidden]')){lcat='all';lCatSilent()}card.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(fromCard)document.getElementById('map').scrollIntoView({behavior:'smooth',block:'nearest'})}
function lCatSilent(){document.querySelectorAll('.lsec').forEach(s=>s.hidden=false);document.querySelectorAll('.pin').forEach(p=>p.classList.remove('dim'));document.querySelectorAll('.chips button').forEach(b=>b.setAttribute('aria-pressed',b.getAttribute('onclick')==="lCat('all')"))}
function showBubble(id){const p=LOCAL.places.find(q=>q.id===id),b=MAP.bubble;if(!p||!b)return;const [x,y]=GEO.places[id]
  b.hidden=false;b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--c',CAT_COL[p.cat]);b.innerHTML=`<b>${NUM[id]}</b>${t(p.n).split(' (')[0]}<small>${walkMin(p)}</small>`}
function drawRoute(id,anim=true){
  lroute=id;const g=MAP.box&&MAP.box.querySelector('.routes');if(!g)return
  if(!id){g.innerHTML='';return}
  const r=GEO.routes[id],col=id.startsWith('loop')?CAT_COL.walk:'#f08a24'
  const d=r.segs.filter(s=>!s.jump).map(s=>'M'+s.pts.map(p=>p.join(' ')).join('L')).join(''),dj=r.segs.filter(s=>s.jump).map(s=>'M'+s.pts.map(p=>p.join(' ')).join('L')).join('')
  const st=r.segs[0].pts[0]
  g.innerHTML=`<path class="rc" d="${d}"/><path class="rl" style="stroke:${col}" d="${d}"/>${dj?`<path class="rj" style="stroke:${col}" d="${dj}"/>`:''}<circle class="rs" cx="${st[0]}" cy="${st[1]}" style="fill:${col}"/>`
  const all=r.segs.flatMap(s=>s.pts);fitPts(all,anim)}
function lRoute(id,silent){hideBubble();drawRoute(id);if(!silent)document.getElementById('map').scrollIntoView({behavior:'smooth',block:'nearest'})}
