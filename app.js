const $=q=>document.querySelector(q),main=$('main'),modal=$('dialog'),langs=['ko-KR','en-US','ja-JP','zh-CN']
let lang=0,slide=0
try{lang=Number(localStorage.lang)||0}catch{}
$('select').value=String(lang)
$('.brand').innerHTML=mark()+'<span>HANYUDAM</span>'
$('.lang').insertAdjacentHTML('afterbegin',globe())
const LANG_NAMES=['한국어','English','日本語','中文']
const LANG_ORDER=[0,1,3,2]   // 한국어 · English · 中文 · 日本語 (texts stay stored as ko|en|ja|zh)
function setLang(i){lang=i;$('select').value=String(i);try{localStorage.lang=i}catch{}render()}
const t=s=>s.split('|')[lang]||s.split('|')[0]
const en=['OUR HANOK','HOUSE MANUAL','NEIGHBOURHOOD','GUEST GUIDE']
const ui={
welcome:'한유담에 오신 걸 환영합니다|Welcome to Hanyudam|ハニュダムへようこそ|欢迎来到Hanyudam',
alt:['창가의 긴 탁자와 종이 조명|The long table and paper pendant by the windows|窓辺の長いテーブルと紙の照明|窗边的长桌与纸灯','대들보와 서까래 아래 주방|The kitchen beneath beams and rafters|梁と垂木の下の台所|梁与椽下的厨房','올려다본 대들보와 둥근 서까래|Looking up at the beams and round rafters|見上げた梁と丸い垂木|仰望大梁与圆椽'],
prev:'이전 사진|Previous photo|前の写真|上一张',next:'다음 사진|Next photo|次の写真|下一张',
map:'네이버 지도|Naver Map|NAVER地図|Naver地图',gmap:'구글 지도|Google Maps|Googleマップ|谷歌地图',keys:'버튼 설명|What the buttons do|ボタンの説明|按钮说明',listen:'설명 듣기|Listen|音声案内|播放讲解',stop:'정지|Stop|停止|停止',
demo:'시안 · 이용 정보는 예시입니다.|Preview · Sample information|見本・仮の情報です|样稿 · 示例信息',
demoItem:'예시 안내 · 실제 제품과 다를 수 있어요.|Example only|説明例です|示例说明',
fail:'이 기기에서 음성을 재생할 수 없습니다.|Audio unavailable|音声を再生できません|无法播放'}
const two=n=>String(n).padStart(2,'0')
function home(){
const s=sections[0]
return `<section class="hero" aria-roledescription="carousel"><div class="slides"><img class="on" src="table.jpg" alt="${t(ui.alt[0])}" fetchpriority="high"><img data-src="light.jpg" alt="${t(ui.alt[1])}"><img data-src="beams.jpg" alt="${t(ui.alt[2])}"></div>
<div class="cap"><h1 translate="no">Hanyudam</h1><p translate="no">SEOCHON, SEOUL</p></div>
<div class="ctl"><button class="prev" aria-label="${t(ui.prev)}">${arrow(-1)}</button><span class="count" aria-live="polite">01 / 03</span><button class="next" aria-label="${t(ui.next)}">${arrow(1)}</button></div></section>
`+langBar()+welcomePower()+`<div class="story wrap"><h2 class="welcome">${t(ui.welcome)}</h2>
<div class="lede"><h3>${t(s[0][0])}</h3><p>${t(s[0][1])}</p></div></div>`+houseBlock()}

function welcomePower(){
  const labels=['ko','en','ja','zh']
  const title=t('웰컴 프로젝터 끄기|Turn off the welcome projector|ウェルカムプロジェクターを切る|关闭欢迎投影仪')
  const note=t('한유담 Wi-Fi에서만 이용할 수 있어요|Connect to Hanyudam Wi-Fi first|ハニュダムのWi-Fi専用です|请先连接 Hanyudam 的 Wi-Fi')
  return `<div class="wrap"><a class="welcome-power" href="http://192.168.45.176:17830/${labels[lang]||'ko'}" referrerpolicy="no-referrer" rel="noreferrer nofollow" style="display:flex;align-items:center;gap:16px;border-block:1px solid var(--rule);padding:18px 2px;margin-top:22px">
<svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true" style="flex:none"><path d="M12 2v10M6.6 5.6a9 9 0 1 0 10.8 0" style="stroke-width:1.5"/></svg>
<span style="flex:1;line-height:1.5;font-size:16px;word-break:normal">${title}<small style="display:block;color:#62615e;margin-top:3px;font-size:13px">${note}</small></span>
<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style="flex:none"><path d="M2 10h15m-6-6 6 6-6 6"/></svg></a></div>`
}
function langBar(){return `<div class="langbar wrap" role="group" aria-label="Language"><p>${globe()}<span>Language · 언어 · 语言 · 言語</span></p><div>${LANG_ORDER.map(i=>`<button type="button" lang="${langs[i]}" aria-pressed="${i===lang}" onclick="setLang(${i})">${LANG_NAMES[i]}</button>`).join('')}</div></div>`}
function archBlock(r){if(!r)return ''
const three='<svg viewBox="0 0 160 112" class="ry" aria-hidden="true"><path class="roof" d="M8 64 80 22l72 42"/><path class="post" d="M30 104V60M130 104V60M80 60V28"/><path class="beam" d="M18 60h124"/><circle cx="30" cy="55" r="5.5"/><circle cx="130" cy="55" r="5.5"/><circle cx="80" cy="25" r="5.5"/></svg>'
const five='<svg viewBox="0 0 160 112" class="ry" aria-hidden="true"><path class="roof" d="M4 68 48 42 80 20l32 22 44 26"/><path class="post" d="M20 104V64M140 104V64M50 64V46M110 64V46M80 46V24"/><path class="beam" d="M10 64h140"/><path class="beam2" d="M40 46h80"/><circle cx="20" cy="59" r="5.5"/><circle cx="140" cy="59" r="5.5"/><circle cx="50" cy="41" r="5.5"/><circle cx="110" cy="41" r="5.5"/><circle cx="80" cy="20" r="5.5"/></svg>'
const dia=`<div class="rydia"><figure>${three}<figcaption>${t(r.three)}</figcaption></figure><figure class="on">${five}<figcaption>${t(r.five)}</figcaption></figure></div><p class="leg">${t(r.legend)}</p>`
return `<section class="arch" aria-labelledby="arch-h"><h2 id="arch-h">${t(r.title)}</h2>
<p class="arch-intro">${t(r.intro||"")}</p>
<ol class="feats">${r.items.map((f,i)=>`<li class="feat"><figure><div class="fph"><img loading="lazy" decoding="async" src="${f.photo}" alt="${t(f.cap)}" width="${f.w}" height="${f.h}" style="object-position:${f.pos}"></div><figcaption>${t(f.cap)}</figcaption></figure><h3><span>${two(i+1)}</span>${t(f.title)}</h3><p>${t(f.body)}</p></li>`).join('')}</ol>
<div class="arch-pair"><div class="arch-diagram">${r.items.some(f=>f.diagram)?dia:""}</div>
<p class="arch-invitation">${t(r.invitation||"")}</p></div></section>`}
function houseBlock(){const h=house
return `<section class="house wrap"><p class="kick">${t(h.kicker)}</p><h2>${t(h.title)}</h2>${h.body.map(b=>`<p>${t(b)}</p>`).join('')}<p class="facts">${t(h.facts)}</p>
<ul class="rooms">${h.rooms.map(([img,n,d])=>`<li><figure><img loading="lazy" decoding="async" src="rooms/${img}.jpg" alt="${t(n)}" width="1000" height="667"></figure><h3>${t(n)}</h3><p>${t(d)}</p></li>`).join('')}</ul>
${archBlock(h.arch)}
<div class="host"><h2>${t(h.hostTitle)}</h2><p>${t(h.host)}</p><p class="farewell">${t(h.closing)}</p></div>
<div class="notes"><h2>${t(h.notesTitle)}</h2><ol>${h.notes.map((n,i)=>`<li><span>${two(i+1)}</span>${t(n)}</li>`).join('')}</ol></div></section>`}
function page(p){
if(p===2)return localPage()
const head=`<header class="ph wrap"><p class="no">${two(p+1)} / 04<span>${en[p]}</span></p><h1>${t(labels[p])}</h1><p class="sub">${t(subtitles[p])}</p></header>`
// The photo and icon arrays still use the original item indices.
const first=[floorHeatingItem,hotWaterItem]
const list=p===1?[...first,...items.filter(item=>!first.includes(item))].map(item=>{
const i=items.indexOf(item),[a,b]=item
return `<li><button aria-haspopup="dialog" onclick="detail(${i})">${manualIcon(i)}<span class="n">${t(a)}</span><span class="loc">${t(b)}</span>${chevron()}</button></li>`}):
sections[p].map(([a,b,url,gurl],i)=>{
const directions=url?`${lang?`<p class="address-ko" lang="ko">${HOUSE_Q}</p>`:''}
<div class="directions"><a href="${url}" target="_blank" rel="noopener">${t(ui.map)} ${arrow(1)}</a>
<a href="${gurl}" target="_blank" rel="noopener">${t(ui.gmap)} ${arrow(1)}</a></div>`:''
return `<li><span class="k">${two(i+1)}</span><div><h2>${t(a)}</h2><p>${t(b)}</p>${directions}</div></li>`})
return head+`<ul class="list wrap ${p===1?'devices':'entries'}">${list.join('')}</ul>`}
function render(){
disposeLocal()
let p=pages.indexOf(location.hash.slice(1));if(p<0)p=0
document.documentElement.lang=langs[lang]
document.title=t(labels[p])+' · HANYUDAM'
$('body > nav').setAttribute('aria-label',t('안내|Pages|メニュー|菜单'))
$('select').setAttribute('aria-label',t('언어|Language|言語|语言'))
document.body.dataset.page=pages[p]
$('body > nav').innerHTML=pages.map((id,i)=>`<a href="#${id}" ${p===i?'aria-current="page"':''}>${navIcon(i)}<span>${t(labels[i])}</span></a>`).join('')
main.innerHTML=(p===0?home():page(p))+`<footer class="wrap">${config.contact?`<a href="tel:${config.contact}">${config.contact}</a>`:''}${config.demo?`<span>${t(ui.demo)}</span>`:''}</footer>`
if(p===0)carousel()
if(p===2)initLocal()}
function carousel(){
const imgs=[...document.querySelectorAll('.slides img')],count=$('.count')
const go=d=>{slide=(slide+d+imgs.length)%imgs.length;const im=imgs[slide];if(im.dataset.src){im.src=im.dataset.src;im.removeAttribute('data-src')}
imgs.forEach((m,i)=>m.classList.toggle('on',i===slide));count.textContent=`${two(slide+1)} / ${two(imgs.length)}`}
slide=0;$('.prev').onclick=()=>go(-1);$('.next').onclick=()=>go(1)
let x0=null;const box=$('.slides')
box.addEventListener('pointerdown',e=>x0=e.clientX)
box.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40)go(dx<0?1:-1);else if(e.pointerType!=='mouse')go(1)})
box.addEventListener('pointercancel',()=>x0=null)}

const laundryPanels={
  washer:{
    crop:'washer', points:[[17.1,56.4,8.1,11.5],[45.8,41.7,7.5,18.2]],
    mode:'‘세탁기’ 표시등|“세탁기” (Washer) light|「세탁기」（洗濯機）の表示|“세탁기”（洗衣机）指示灯'
  },
  dryer:{
    crop:'dryer', points:[[65.5,38,10.7,13.3],[53.4,37.8,6,17.9]],
    mode:'‘표준건조’ 화면|“표준건조” (Normal dry) display|「표준건조」（標準乾燥）の表示|“표준건조”（标准烘干）显示'
  },
  lowerDryer:{
    crop:'washer', points:[[16.9,37.4,7.7,11.5],[45.8,41.7,7.5,18.2]],
    mode:'‘건조기’ 표시등|“건조기” (Dryer) light|「건조기」（乾燥機）の表示|“건조기”（烘干机）指示灯'
  }
}
const boilerPower='전원|Power|電源|电源'
const boilerPanels={
  heating:{
    crop:'boiler', first:1, points:[[6.6,51.4,20.8,8.4],[15.9,22.6,18.6,19.9],[14,70.2,13.5,12.6],[33.4,64.5,12.9,25]],
    labels:[boilerPower,'빨간 집 모양|Red house icon|赤い家のマーク|红色房子图标','난방|Heating|暖房|采暖','난방 온도|Heating temperature|暖房の温度|采暖温度']
  },
  hotWater:{
    crop:'boiler', first:1, points:[[6.6,51.4,20.8,8.4],[67.5,22.6,17,19.9],[71.8,71.4,14.1,13.1],[52.7,65,12.8,25]],
    labels:[boilerPower,'빨간 수도꼭지 모양|Red tap icon|赤い蛇口のマーク|红色水龙头图标','온수|Hot water|給湯|热水','온수 온도|Water temperature|お湯の温度|热水温度']
  }
}
const annexPanel={
  crop:'annex', first:1, points:[[20.7,35.2,18.6,9.5],[40.2,43.8,18.6,9.1],[18.6,88,63.2,10.6]],
  labels:['전원|Power|電源|电源','모드|Mode|モード|模式','온도 · 풍량|Temperature · Fan speed|温度・風量|温度 · 风量']
}
const annexPhotos={
  place:[['photos/annex-ac-unit.jpg',720,720,'서까래 아래 벽걸이 본체|Wall unit under the rafters|垂木の下の壁掛け本体|椽下的壁挂空调'],['photos/annex-ac-holder.jpg',720,720,'벽 스위치 옆 리모컨|Remote beside the light switch|壁のスイッチの横のリモコン|墙上开关旁的遥控器']],
  mode:[['photos/annex-ac-heat.jpg',480,392,'‘난방’ · 따뜻하게|“난방” · Heating|「난방」・暖房|“난방” · 制热'],['photos/annex-ac-cool.jpg',480,392,'‘냉방’ · 시원하게|“냉방” · Cooling|「냉방」・冷房|“냉방” · 制冷']]
}
const annexHeaterPanel={
  crop:'heater', letters:true, points:[[65.8,34.5,11.9,14.5],[42.9,14.2,13,14.2],[64.6,14.5,10.7,10.4],[22.3,14.5,10.7,10.4],[44.2,34.5,11.9,14.5],[22,34.5,11.9,14.5]],
  labels:['전원|Power|電源|电源','풍속설정|Mode|モード|模式','온도 올리기|Temperature up|温度を上げる|升温','온도 내리기|Temperature down|温度を下げる|降温','타이머|Timer|タイマー|定时','회전|Oscillation|首振り|左右摆动']
}
const photoPair=list=>`<div class="hair-dryer-photos photo-pair">${list.map(([src,w,h,caption])=>`<figure><img src="${src}" alt="${t(caption)}" width="${w}" height="${h}" decoding="async"><figcaption>${t(caption)}</figcaption></figure>`).join('')}</div>`
function laundryFigure(photo, alt, panel) {
  // Heater buttons do not correspond one-to-one to the numbered instructions.
  const marker=n=>panel.letters?'ABCDEF'[n]:two(n+(panel.first||2))
  const labels=panel.labels?panel.labels.map(t):[t(panel.mode),t('시작 버튼 · 3초 길게|Start · hold for 3 seconds|スタート・3秒長押し|启动键 · 长按3秒')]
  return `<figure class="laundry-figure">
    <div class="laundry-panel laundry-panel-${panel.crop}">
      <img class="shot" src="${photo}" alt="${alt}" decoding="async">
      ${panel.points.map(([x,y,w,h],n)=>`<span class="laundry-target" aria-hidden="true" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><b>${marker(n)}</b></span>`).join('')}
    </div>
    <figcaption class="laundry-key">${labels.map((label,n)=>`<span><b>${marker(n)}</b> ${label}</span>`).join('')}</figcaption>
  </figure>`
}
function detailPhoto(i, label) {
  const photo=config.photos[i]
  if (!photo) return ''
  if (photo.endsWith('/annex-ac-remote.jpg')) return photoPair(annexPhotos.place)+laundryFigure(photo,label,annexPanel)+photoPair(annexPhotos.mode)
  if (photo.endsWith('/annex-heater.jpg')) return laundryFigure(photo,label,annexHeaterPanel)
  if (photo.endsWith('/boiler-on.jpg')) return laundryFigure(photo,label,items[i]===hotWaterItem?boilerPanels.hotWater:boilerPanels.heating)
  if (photo.endsWith('/washer.jpg')) return laundryFigure(photo,label,laundryPanels.washer)
  if (photo.endsWith('/dryer.jpg')) {
    const lower=t('아래 조작부에서 건조기를 쓸 때|Using the dryer from the lower panel|下段のパネルで乾燥機を操作する場合|使用下方面板操控烘干机')
    const lowerPhoto=config.photos.find(src=>src.endsWith('/washer.jpg'))
    return laundryFigure(photo,label,laundryPanels.dryer)+(lowerPhoto?`<details class="laundry-lower"><summary>${lower}</summary>${laundryFigure(lowerPhoto,lower,laundryPanels.lowerDryer)}</details>`:'')
  }
  return `<img class="shot" src="${photo}" alt="${label}" decoding="async">`
}


function hairDryerGuide(){
  return `<div class="hair-dryer-rooms">${hairDryerLocations.map(room=>`
    <section class="hair-dryer-room">
      <h3>${t(room.room)}</h3>
      <p>${t(room.location)}</p>
      <div class="hair-dryer-photos">
        ${room.photos.map(([src,caption])=>`
          <figure>
            <img src="${src}" alt="${t(caption)}" width="750" height="1000" loading="lazy" decoding="async">
            <figcaption>${t(caption)}</figcaption>
          </figure>`).join('')}
      </div>
    </section>`).join('')}</div>`
}
function manualIcon(i){
  return items[i]===hairDryerItem
    ? svg('0 0 48 48','<path d="M5 11l21-4a10 10 0 1 1 0 20L5 23zM10 10v14M30 8v18M34 11v12M18 26l5 15h7l-4-14M27 41v2q0 2 3 2h6"/><path d="M21 31h3M22 34h3"/>','pic')
    : device(i)
}

function detail(i){
const [a,b,c]=items[i].slice(0,3).map(t),keys=items[i][3]
const note = items[i][4]
const message = note ? t(note.message) : ''
const notice = note ? `<aside class="care-note"><strong>${t(note.title)}</strong><p>${message}</p></aside>` : ''
modal.innerHTML=`<div class="sheet"><div class="top">${manualIcon(i)}<p class="loc">${b}</p><button class="close" aria-label="${t('닫기|Close|閉じる|关闭')}" autofocus onclick="modal.close()">${cross()}</button></div><h2 id="dialog-title">${a}</h2>${notice}${items[i]===hairDryerItem?hairDryerGuide():detailPhoto(i,a)+`<ol>${c.split('/').map((s,k)=>`<li><span>${two(k+1)}</span>${s}</li>`).join('')}</ol>`}${keys?`<h3 class="keyh">${t(ui.keys)}</h3><dl class="keys">${keys.map(([k,v])=>`<dt lang="ko">${k}</dt><dd>${t(v)}</dd>`).join('')}</dl>`:''}<button id="voice">${t(ui.listen)}</button><p role="status"></p>${config.demo?`<em>${t(ui.demoItem)}</em>`:''}</div>`
modal.showModal()
modal.scrollTop=0
const v=$('#voice');let on=false
const idle=()=>{on=false;v.textContent=t(ui.listen)},fail=()=>{$('dialog p[role]').textContent=t(ui.fail);idle()}
v.onclick=()=>{
if(!window.speechSynthesis)return fail()
if(on){speechSynthesis.cancel();return idle()}
const spokenNote = message.replace('1~2시간', '한두 시간').replace('1〜2時間', '1時間から2時間')
const u = new SpeechSynthesisUtterance([a + '.', spokenNote, c.replaceAll('/', ' ')].filter(Boolean).join(' '))
u.lang=langs[lang];u.onend=idle;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))fail()}
on=true;v.textContent=t(ui.stop);speechSynthesis.speak(u)}}
modal.onclose=()=>window.speechSynthesis?.cancel()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('select').onchange=e=>setLang(+e.target.value)
$('body > nav').onclick=e=>{
  const link=e.target.closest('a[aria-current]')
  if(link&&link.hash===location.hash){e.preventDefault();scrollTo(0,0)}
}
onhashchange=()=>{if(modal.open)modal.close();render();scrollTo(0,0)}
render()
if(location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})
