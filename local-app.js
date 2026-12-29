// 동네 산책 페이지: 그림지도(map.svg + 핀) · 목록 · 서울 여행. 지도 이동은 직접 구현했고 바깥 요청이 없다.
const CAT_COL={amenities:'#346261',shop:'#285c76',pharmacy:'#187052',eat:'#e36f55',cafe:'#b27a48',night:'#8a6cc4',walk:'#479a63',view:'#3a7fc2',trip:'#c4527c'}
const CAT_ORDER=['way','eat','cafe','night','walk','view','amenities','trip','course']
let ltab=0,lcat='all',lcam=null,lroute=null,lsel=null
const NUM={};LOCAL.places.forEach((p,i)=>NUM[p.id]=i+1)
const naver=q=>'https://map.naver.com/p/search/'+encodeURIComponent(q)
const gmap=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q)
const HOUSE_Q='서울 종로구 자하문로9길 34-4'
const mapLinks=(nq,gq)=>`<a href="${naver(nq)}" target="_blank" rel="noopener">${t(LOCAL.ui.naver)}${ico.out}</a><a href="${gmap(gq)}" target="_blank" rel="noopener">${t(LOCAL.ui.google)}${ico.out}</a>`
const ico={
map:svg('0 0 16 16','<path d="M8 15s5-4.6 5-8.6A5 5 0 0 0 3 6.4C3 10.4 8 15 8 15z"/><circle cx="8" cy="6.4" r="1.8"/>','i'),
out:svg('0 0 12 12','<path d="M4.5 2H10v5.5M10 2 3 9"/>','i'),
plus:svg('0 0 16 16','<path d="M8 3v10M3 8h10"/>'),minus:svg('0 0 16 16','<path d="M3 8h10"/>'),
home:svg('0 0 16 16','<path d="M2 7.5 8 3l6 4.5M4 6.5V13h8V6.5"/>'),
fit:svg('0 0 16 16','<path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/>'),
roof:svg('0 0 24 24','<path d="M2.5 10.5C7 8.5 17 8.5 21.5 10.5M5 10v9h14v-9M10 19v-5h4v5"/>')}
const GLYPH={shop:'<path d="M5 7h10l1 10H4L5 7zM7.5 8V5a2.5 2.5 0 0 1 5 0v3"/>',pharmacy:'<path d="M10 4v12M4 10h12"/>',eat:'<path d="M3.5 9.5h13a6.5 6.5 0 0 1-13 0z"/><path d="M7 3.5l1.6 4.5M12.5 3l-.8 5"/>',cafe:'<path d="M4 7.5h9v3.5a4.5 4.5 0 0 1-9 0z"/><path d="M13 8.5h1.4a2 2 0 0 1 0 4H13M6.5 3.2v2M10 3.2v2"/>',night:'<path d="M5 3.5h10l-1.2 5.2a3.8 3.8 0 0 1-7.6 0z"/><path d="M10 12.5v4.2M7 16.8h6"/>',walk:'<path d="M10 17V9.5"/><path d="M10 9.5c0-3.6 2.3-6 6-6 0 3.6-2.4 6-6 6zM10 11.5C10 8.6 7.8 6.8 4.5 6.8c0 2.9 2.2 4.7 5.5 4.7z"/>',view:'<circle cx="10" cy="10.5" r="2.6"/><path d="M2 10.5S5 5 10 5s8 5.5 8 5.5-3 5.5-8 5.5-8-5.5-8-5.5z"/><path d="M10 1.6v1.6M15.5 3.6l-1 1.2M4.5 3.6l1 1.2"/>'}
const glyph=c=>`<svg viewBox="0 0 20 20" class="g">${GLYPH[c]}</svg>`
const HANOK=`<svg viewBox="0 0 72 62" class="hanok" aria-hidden="true"><ellipse cx="36" cy="57" rx="24" ry="3.6" fill="rgba(70,50,30,.18)" stroke="none"/><circle cx="54" cy="13" r="8.5" fill="#ffd966" stroke="#f2b84b" stroke-width="1.5"/><rect x="14" y="44" width="44" height="6" rx="2" fill="#d9cfc0" stroke="#a8998a" stroke-width="1.2"/><rect x="18" y="27" width="36" height="18" fill="#fffaf0" stroke="#6b4a33" stroke-width="2"/><path d="M18 32.5h36M30 27v18M42 27v18" stroke="#8b5e3c" stroke-width="2"/><rect x="32.5" y="35" width="7" height="10" rx="1" fill="#a26b42" stroke="none"/><path d="M4 24.5C14 13 58 13 68 24.5c-5.5-1.8-9 0-11 3H15c-2-3-5.5-4.8-11-3z" fill="#4a4542" stroke="#2f2b29" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 21.6c10-4.6 38-4.6 48 0" stroke="#7d7670" stroke-width="1.4"/><circle cx="24" cy="38.5" r="1.6" fill="#ffcf5a" stroke="none"/><circle cx="48" cy="38.5" r="1.6" fill="#ffcf5a" stroke="none"/></svg>`
function localPage(){
  const head=`<header class="ph wrap"><p class="no">03 / 04<span>${en[2]}</span></p><h1>${t(labels[2])}</h1><p class="sub">${t(subtitles[2])}</p></header>`
  const tabs=`<div class="ltabs wrap" role="tablist">${LOCAL.tabs.map((s,i)=>`<button role="tab" aria-selected="${i===ltab}" onclick="lTab(${i})">${t(s)}</button>`).join('')}</div>`
  return head+tabs+(ltab===0?seochon():seoul())}
function chips(){return `<div class="chips" role="group" aria-label="${t(LOCAL.tabs[0])}">${['all',...CAT_ORDER].map(c=>`<button data-cat="${c}" aria-pressed="${lcat===c}" onclick="lCat('${c}')">${c==='all'?t(LOCAL.ui.all):t(LOCAL.cats[c])}</button>`).join('')}</div>`}
function seochon(){
  const W=GEO.w,H=GEO.h
  const pins=LOCAL.places.map(p=>{const [x,y]=GEO.places[p.id];return `<button class="pin ${p.cat}" data-id="${p.id}" data-cat="${p.cat}" data-x="${x}" data-y="${y}" style="left:${x}px;top:${y}px;--c:${CAT_COL[p.kind || p.cat]}" onclick="lPick('${p.id}')" aria-label="${NUM[p.id]}. ${t(p.n).replace(/"/g,'')}"><span>${glyph(p.kind || p.cat)}</span><em>${t(p.s||p.n).split(' (')[0]}</em></button>`}).join('')
  const labs=LOCAL.labels.map((l,i)=>{const [x,y]=GEO.labels[i];return `<span class="lbl ${l[3]}" style="left:${x}px;top:${y}px">${l[3]==='station'?'<b>3</b>':''}${t(l[0])}</span>`}).join('')
  const [hx,hy]=GEO.house
  const map=`<div class="mapwrap"><div class="map" id="map"><div class="stage" style="width:${W}px;height:${H}px"><img src="map.svg" width="${W}" height="${H}" alt="" draggable="false"><svg class="routes" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"></svg>${labs}${pins}<div class="home" style="left:${hx}px;top:${hy}px"><span>${t('한유담|Hanyudam|ハニュダム|Hanyudam')}</span>${HANOK}</div><div class="bubble" hidden></div></div>
<div class="zoom"><button onclick="lZoom(1.6)" aria-label="${t(LOCAL.ui.zin)}">${ico.plus}</button><button onclick="lZoom(1/1.6)" aria-label="${t(LOCAL.ui.zout)}">${ico.minus}</button><button onclick="lHome()" aria-label="${t(LOCAL.ui.home)}">${ico.home}</button><button onclick="lFit()" aria-label="${t(LOCAL.ui.fit)}">${ico.fit}</button></div>
<p class="osm">© OpenStreetMap</p></div>${chips()}</div>`
  return `<div class="lwrap">${map}<div class="llist"><p class="lintro wrap">${t(LOCAL.intro)}</p><p class="mapnote wrap">${t(LOCAL.maps)}</p>${CAT_ORDER.map(section).join('')}<p class="asof wrap">${t(LOCAL.asof)}</p></div></div>`}
function credit(k){const c=GEO.credits[k];return c?`<small class="cr">Photo: <a href="${c.u}" target="_blank" rel="noopener">${c.a}</a> · ${c.l} · Wikimedia Commons</small>`:''}
function dishCredit(f){
  const link=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
  const license=f.license?' · '+link(f.license,f.licenseLabel||'CC BY-NC-ND 4.0'):''
  const original=f.original?' · '+link(f.original,t('원본|Original|原本|原图')):''
  return `<small class="cr food-credit">${t('사진|Photo|写真|图片')} · ${link(f.url,f.by+' ('+f.site+')')}${license}${original}</small>`
}
function dishPhoto(p){
  const f=LOCAL.food[p.id],alt=t(f.alt),expand=t('사진 크게 보기|Enlarge photo|写真を拡大|查看大图')
  const ratio=f.h>f.w?'4/3':f.h===f.w?'5/4':'3/2'
  return `<figure class="food-shot" style="aspect-ratio:${ratio}"><button type="button" aria-haspopup="dialog" aria-label="${expand} · ${alt}" onclick="openDish('${p.id}')"><img loading="lazy" decoding="async" src="${f.src}" width="${f.w}" height="${f.h}" style="object-position:50% ${f.focus||50}%" alt="${alt}">${svg('0 0 20 20','<path d="M4 8V4h4m4 0h4v4m0 4v4h-4m-4 0H4v-4"/>','expand')}</button></figure>${dishCredit(f)}`
}
function openDish(id){
  const f=LOCAL.food[id],p=LOCAL.places.find(item=>item.id===id)||LOCAL.trip.find(item=>item.id===id)
  modal.innerHTML=`<div class="dish-view"><div><h2 id="dialog-title">${t(p.n)}</h2><button class="close" aria-label="${t('닫기|Close|閉じる|关闭')}" autofocus onclick="modal.close()">${cross()}</button></div><img src="${f.src}" alt="${t(f.alt)}" width="${f.w}" height="${f.h}"><p>${t(f.alt)}</p>${dishCredit(f)}</div>`
  modal.showModal()
  modal.scrollTop=0
}
const bdg=p=>p.b&&p.b.length?`<p class="bdg">${p.b.map(k=>`<span class="b-${k}">${t(LOCAL.badges[k])}</span>`).join('')}</p>`:''
const kname=p=>lang?`<p class="kn"><span>${t(LOCAL.ui.kname)}</span> <b lang="ko">${p.k}</b></p>`:''
function walkMin(p){return p.up?t(LOCAL.ui.uphill):t(LOCAL.ui.walk).replace('{n}',GEO.places[p.id][2])}
function section(c){
  const hide=lcat!=='all'&&lcat!==c?' hidden':''
  let body=''
  if(c==='way')body=LOCAL.ways.map(w=>{const r=GEO.routes[w.id];return `<article class="card way" id="pl-${w.id}"><p class="ch"><span class="tag" style="--c:#f08a24">${t(LOCAL.cats.way)}</span><span class="min">${t(LOCAL.ui.walk).replace('{n}',r.min)} · ${r.m}m</span></p><h3>${t(w.title)}</h3><ol>${w.steps.map((s,i)=>`<li><span>${two(i+1)}</span>${t(s)}</li>`).join('')}</ol><p class="info">${t(w.tip)}</p><div class="act"><button onclick="lRoute('${w.id}')">${ico.map}${t(LOCAL.ui.route)}</button>${mapLinks(HOUSE_Q,HOUSE_Q)}</div></article>`}).join('')
  else if(c==='course')body=LOCAL.courses.map(o=>{const r=GEO.routes[o.id];return `<article class="card course" id="pl-${o.id}"><p class="ch"><span class="tag" style="--c:${CAT_COL.walk}">${t(LOCAL.cats.course)}</span><span class="min">${t(LOCAL.ui.walk).replace('{n}',r.min)} · ${(r.m/1000).toFixed(1)}km</span></p><h3>${t(o.title)}</h3><p>${t(o.stops)}</p><p class="info">${t(o.note)}</p><div class="act"><button onclick="lRoute('${o.id}')">${ico.map}${t(LOCAL.ui.course)}</button></div></article>`}).join('')
  else if(c==='trip')body=`<p class="info tnote">${t(LOCAL.ui.tripNote)}</p>`+LOCAL.trip.map(p=>`<article class="card pl trip" id="tr-${p.id}" style="--c:${CAT_COL.trip}"><p class="ch"><span class="tag">${t(LOCAL.cats.trip)}</span><span class="min">${t(LOCAL.ui.walk).replace('{n}',p.w)}</span></p>${bdg(p)}<h3>${t(p.n)}</h3>${kname(p)}${LOCAL.food?.[p.id]?dishPhoto(p):''}<p>${t(p.d)}</p><p class="info">${t(p.i)}</p><div class="act">${mapLinks(p.q||p.k,p.k+' 서울')}</div></article>`).join('')
  else body=LOCAL.places.filter(p=>p.cat===c).map(p=>`<article class="card pl${lsel===p.id?' on':''}" id="pl-${p.id}" style="--c:${CAT_COL[p.kind || p.cat]}"><p class="ch"><span class="num">${NUM[p.id]}</span><span class="tag">${t(LOCAL.cats[p.kind || p.cat])}</span><span class="min">${walkMin(p)}</span></p>${bdg(p)}<h3>${t(p.n)}</h3>${kname(p)}${LOCAL.food?.[p.id]?dishPhoto(p):p.ph?`<figure><img loading="lazy" decoding="async" src="places/${p.ph}.jpg" alt="" width="720" height="480"></figure>${credit(p.ph)}`:''}<p>${t(p.d)}</p><p class="info">${t(p.i)}</p><div class="act"><button onclick="lPick('${p.id}',1)">${ico.map}${t(LOCAL.ui.map)}</button>${mapLinks(p.q||p.k,p.a?p.k+' 서울 종로구 '+p.a:p.k+' 서울')}</div></article>`).join('')
  return `<section class="lsec wrap" data-cat="${c}"${hide}><h2><i style="--c:${CAT_COL[c]||(c==='course'?CAT_COL.walk:'#f08a24')}"></i>${t(LOCAL.cats[c])}</h2>${body}</section>`}
function seoul(){
  return `<nav class="gnav wrap" aria-label="${t(LOCAL.tabs[1])}">${LOCAL.groups.map(([g,s])=>`<a href="#local" onclick="event.preventDefault();goGroup('g-${g}')">${t(s)}</a>`).join('')}</nav><p class="lintro wrap">${t(LOCAL.seoulIntro)}</p><p class="mapnote wrap">${t(LOCAL.maps)}</p>`+
  LOCAL.groups.map(([g,s])=>`<section class="sgrp wrap" id="g-${g}" tabindex="-1"><h2>${t(s)}</h2><div class="sgrid">${LOCAL.seoul.filter(a=>a.g===g).map(a=>{const kq=a.n.split('|')[0].split(/과 | · |\(/)[0];return `<article class="sp"><figure><img loading="lazy" decoding="async" src="places/s_${a.id}.jpg" alt="" width="720" height="480"></figure>${credit('s_'+a.id)}<h3>${t(a.n)}</h3><p>${t(a.w)}</p><dl><dt>${t(LOCAL.ui.how)}</dt><dd>${t(a.h)}</dd><dt>${t(LOCAL.ui.when)}</dt><dd>${t(a.t)}</dd><dt>${t(LOCAL.ui.tip)}</dt><dd>${t(a.p)}</dd></dl><p class="links"><a href="${a.url}" target="_blank" rel="noopener">${t(LOCAL.ui.site)}${ico.out}</a>${a.id==='cherry_blossoms'?'':mapLinks(kq,a.n.split('|')[1]+' Seoul')}</p></article>`}).join('')}</div></section>`).join('')+`<p class="asof wrap">${t(LOCAL.asof)}</p>`}
function goGroup(id){
  const group=document.getElementById(id)
  group.scrollIntoView({block:'start'})
  group.focus({preventScroll:true})
}
function lTab(i){ltab=i;render();scrollTo(0,0);$('.ltabs [aria-selected=true]').focus({preventScroll:true})}
function hideBubble(){lsel=null;if(MAP.bubble)MAP.bubble.hidden=true;document.querySelectorAll('.pin.on,.card.on').forEach(e=>e.classList.remove('on'))}
function syncCategory(){
  document.querySelectorAll('.chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===lcat))
  const row=$('.chips'),button=row.querySelector('[aria-pressed=true]')
  if(button.offsetLeft<row.scrollLeft||button.offsetLeft+button.offsetWidth>row.scrollLeft+row.clientWidth)
    row.scrollLeft=button.offsetLeft-(row.clientWidth-button.offsetWidth)/2
  document.querySelectorAll('.lsec').forEach(s=>s.hidden=lcat!=='all'&&s.dataset.cat!==lcat)
  document.querySelectorAll('.pin').forEach(p=>p.classList.toggle('dim',!['all','way','course','trip'].includes(lcat)&&p.dataset.cat!==lcat))
  MAP.lz=null
}
function lCat(c){lcat=c;hideBubble();syncCategory()
  if(c==='way')lRoute('station',true);else if(c==='course')lRoute('loopA',true);else if(c==='trip'){drawRoute(null);apply(false)}else{drawRoute(null);const ids=LOCAL.places.filter(p=>c==='all'||p.cat===c).map(p=>p.id);fitIds(ids)}
  const first=document.querySelector('.lsec:not([hidden])');if(first)first.scrollIntoView({block:'start'})}
// ---- map camera ----
const MAP={}
function disposeLocal(){
  MAP.observer?.disconnect()
  clearTimeout(MAP.lt)
  MAP.box=MAP.stage=MAP.bubble=MAP.observer=null
}
function initLocal(){
  $('.ltabs').onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();lTab(1-ltab)}
  }
  const box=$('#map');if(!box)return
  MAP.box=box;MAP.stage=box.querySelector('.stage');MAP.bubble=box.querySelector('.bubble')
  const sz=()=>{MAP.vw=box.clientWidth;MAP.vh=box.clientHeight;MAP.zmin=Math.min(MAP.vw/GEO.w,MAP.vh/GEO.h);MAP.zmax=3.2}
  sz();syncCategory()
  if(!lcam){const [hx,hy]=GEO.house;lcam={x:hx+45,y:hy+40,z:Math.max(MAP.zmin,MAP.vw/520)}}
  apply(false)
  if(lroute)drawRoute(lroute,false)
  if(lsel){box.querySelector(`.pin[data-id="${lsel}"]`)?.classList.add('on');showBubble(lsel)}
  MAP.observer=new ResizeObserver(()=>{
    if(box.clientWidth===MAP.vw&&box.clientHeight===MAP.vh)return
    sz();if(lroute)drawRoute(lroute,false);else apply(false)
  })
  MAP.observer.observe(box)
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
  const s=MAP.stage.style;s.transition=anim&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'transform .6s cubic-bezier(.2,.7,.2,1)':'none'
  s.transform=`translate3d(${MAP.vw/2-c.x*c.z}px,${MAP.vh/2-c.y*c.z}px,0) scale(${c.z})`;s.setProperty('--iz',1/c.z)
  MAP.box.dataset.zoom=c.z<.45?'far':c.z<1.1?'mid':'near'
  if(!MAP.lz||Math.abs(MAP.lz-c.z)/c.z>.03){MAP.lz=c.z;clearTimeout(MAP.lt);MAP.lt=setTimeout(layoutLabels,anim?620:30)}}
// Name tags beside the pins: views first, then food, then the rest; a tag is hidden when it would overlap another tag or pin.
const PRI={view:0,amenities:1,eat:1,night:2,cafe:3,walk:4}
function layoutLabels(){
  if(!MAP.stage||!MAP.stage.isConnected)return
  const z=lcam.z,pins=[...MAP.stage.querySelectorAll('.pin')],boxes=[],hit=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h
  const [hx,hy]=GEO.house,hs=MAP.stage.querySelector('.home span'),hw=Math.max(80,(hs?hs.offsetWidth:0)+8);boxes.push({x:hx*z-hw/2,y:hy*z-97,w:hw,h:99})
  const vis=pins.filter(p=>!p.classList.contains('dim')&&p.offsetWidth)
  vis.forEach(p=>{const x=+p.dataset.x*z,y=+p.dataset.y*z,s=p.classList.contains('view')?36:30;boxes.push({x:x-s/2,y:y-s*1.2,w:s,h:s*1.1})})
  const order=vis.map(p=>({p,x:+p.dataset.x*z,y:+p.dataset.y*z,pr:PRI[p.dataset.cat]??5})).sort((a,b)=>a.pr-b.pr||Math.hypot(a.x-hx*z,a.y-hy*z)-Math.hypot(b.x-hx*z,b.y-hy*z))
  pins.forEach(p=>p.classList.remove('lr','ll','lt','lb'))
  MAP.stage.classList.add('meas');const size=new Map(vis.map(p=>{const e=p.querySelector('em');return [p,[e.offsetWidth,e.offsetHeight]]}));MAP.stage.classList.remove('meas')
  for(const o of order){const [w0,h0]=size.get(o.p),w=w0+2,h=h0+2,s=o.p.classList.contains('view')?36:30,top=o.y-s*1.21-2
    if(z<.42&&o.pr>0)continue
    const c=[['lr',o.x+s/2+1,top],['ll',o.x-s/2-1-w,top],['lt',o.x-w/2,o.y-s*1.21-5-h],['lb',o.x-w/2,o.y+2]]
    for(const [cls,x,y] of c){const b={x,y,w,h};if(!boxes.some(q=>hit(b,q))){o.p.classList.add(cls);boxes.push(b);break}}}}
function fly(x,y,z){lcam.x=x;lcam.y=y;if(z)lcam.z=z;apply(true)}
function lZoom(k){zoomAt(k,MAP.vw/2,MAP.vh/2);apply(true)}
function lHome(){const [hx,hy]=GEO.house;fly(hx,hy,Math.max(lcam.z,1.2))}
function lFit(){fly(GEO.w/2,GEO.h/2,MAP.zmin)}
function fitPts(pts,anim=true){if(!pts.length)return;const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys)
  const padTop=MAP.vh<280?74:104,padBottom=36
  const gutter=lroute==='station'?160:120
  const z=Math.min(MAP.zmax*.6,(MAP.vw-gutter)/Math.max(60,x1-x0),(MAP.vh-padTop-padBottom)/Math.max(60,y1-y0))
  lcam={x:(x0+x1)/2+18/Math.max(z,.1),y:(y0+y1)/2-(padTop-padBottom)/(2*Math.max(z,.1)),z};apply(anim)}
function fitIds(ids){fitPts([...ids.map(i=>GEO.places[i]),GEO.house])}
function lPick(id,fromCard){
  if(lroute)drawRoute(null)
  lsel=id;document.querySelectorAll('.pin').forEach(p=>p.classList.toggle('on',p.dataset.id===id))
  document.querySelectorAll('.card.pl').forEach(c=>c.classList.toggle('on',c.id==='pl-'+id))
  const [x,y]=GEO.places[id],z=Math.max(lcam.z,1.15);fly(x,y-40/z,z);showBubble(id)
  const card=document.getElementById('pl-'+id)
  if(!fromCard&&card){if(card.closest('[hidden]')){lcat='all';syncCategory()}card.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(fromCard)document.getElementById('map').scrollIntoView({behavior:'smooth',block:'nearest'})}
function showBubble(id){const p=LOCAL.places.find(q=>q.id===id),b=MAP.bubble;if(!p||!b)return;const [x,y]=GEO.places[id]
  b.hidden=false;b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--c',CAT_COL[p.kind || p.cat]);b.innerHTML=`<b>${NUM[id]}</b>${t(p.n).split(' (')[0]}<small>${walkMin(p)}</small>`}
function drawRoute(id,anim=true){
  lroute=id;const g=MAP.box&&MAP.box.querySelector('.routes');if(!g)return
  MAP.box.dataset.route=id&&!id.startsWith('loop')?'way':''
  if(!id){g.innerHTML='';return}
  const r=GEO.routes[id],col=id.startsWith('loop')?CAT_COL.walk:'#f08a24'
  const d=r.segs.filter(s=>!s.jump).map(s=>'M'+s.pts.map(p=>p.join(' ')).join('L')).join(''),dj=r.segs.filter(s=>s.jump).map(s=>'M'+s.pts.map(p=>p.join(' ')).join('L')).join('')
  const st=r.segs[0].pts[0]
  g.innerHTML=`<path class="rc" d="${d}"/><path class="rl" style="stroke:${col}" d="${d}"/>${dj?`<path class="rj" style="stroke:${col}" d="${dj}"/>`:''}<circle class="rs" cx="${st[0]}" cy="${st[1]}" style="fill:${col}"/>`
  const all=r.segs.flatMap(s=>s.pts)
  if(id==='station'){
    const station=GEO.labels[LOCAL.labels.findIndex(l=>l[3]==='station')]
    if(station)all.push(station)
  }
  fitPts(all,anim)}
function lRoute(id,silent){hideBubble();drawRoute(id);if(!silent)document.getElementById('map').scrollIntoView({behavior:'smooth',block:'nearest'})}
