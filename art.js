// 선으로만 그린 표식과 가전 그림. 모두 1px 단색 외곽선입니다.
const svg=(v,d,c='')=>`<svg viewBox="${v}" aria-hidden="true" class="${c}">${d}</svg>`
const mark=()=>svg('0 0 60 24','<path d="M1 5.2C8 10.6 22 11.8 44.6 8.2"/><path d="M6 11C13 15.2 25 16.1 41.8 13.2"/><path d="M38 20 47 4l11 16z"/><path d="M47 4v16"/>','mark')
const arrow=dir=>svg('0 0 30 10',dir<0?'<path d="M29 5H1M6 1 1 5l5 4"/>':'<path d="M1 5h28M24 1l5 4-5 4"/>','arrow')
const globe=()=>svg('0 0 20 20','<circle cx="10" cy="10" r="8.2"/><path d="M1.8 10h16.4M10 1.8c2.4 2.3 3.6 5 3.6 8.2s-1.2 5.9-3.6 8.2c-2.4-2.3-3.6-5-3.6-8.2s1.2-5.9 3.6-8.2z"/>','globe')
const NAVI=['<path d="M2.5 11.2C7 8.6 17 8.6 21.5 11.2"/><path d="M5 10.6V20h14v-9.4M10 20v-5h4v5"/>','<rect x="5" y="3.5" width="14" height="17" rx="2"/><circle cx="12" cy="13.2" r="4"/><path d="M8 7h3M15.5 7h.5"/>','<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.4"/>','<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.7v.1"/>']
const navIcon=i=>svg('0 0 24 24',NAVI[i],'ni')
const chevron=()=>svg('0 0 10 18','<path d="M2 2l6 7-6 7"/>','go')
const cross=()=>svg('0 0 20 20','<path d="M3 3l14 14M17 3 3 17"/>')
const pics=[
'<path d="M3 7h42"/><path d="M10 7v6h28V7"/><path d="M14 10h20"/><path d="M15 17c-1.6 2.8-3.6 5-6 7M33 17c1.6 2.8 3.6 5 6 7M24 17v7.5"/><circle cx="16" cy="35.5" r="3"/><path d="M16 29.5v1.6M16 39.9v1.6M10 35.5h1.6M20.4 35.5h1.6"/><path d="M32 30v11M27.2 32.75l9.6 5.5M27.2 38.25l9.6-5.5"/>',
'<rect x="6" y="8" width="36" height="32" rx="1.5"/><rect x="10" y="12" width="28" height="12"/><path d="M14 21.5v-4l3-2.5 3 2.5v4z"/><path d="M24.5 17h7M24.5 20.5h5"/><rect x="10" y="29" width="5" height="6"/><rect x="18" y="28" width="4" height="8" rx="2"/><rect x="26" y="28" width="4" height="8" rx="2"/><rect x="33" y="29" width="5" height="6"/>',
'<rect x="9" y="5" width="30" height="38"/><path d="M9 13h30M14 9h7M32 9h2"/><circle cx="24" cy="28" r="9"/><path d="M18.5 30.5c3.6 2 7.4 2 11 0"/>',
'<rect x="9" y="5" width="30" height="38"/><path d="M9 13h30M14 9h3M28 9h6"/><circle cx="24" cy="28" r="9"/><path d="M20.5 23.5c-1.3 1.5 1.3 2.5 0 4.5s1.3 3 0 4.5M24 23.5c-1.3 1.5 1.3 2.5 0 4.5s1.3 3 0 4.5M27.5 23.5c-1.3 1.5 1.3 2.5 0 4.5s1.3 3 0 4.5"/>',
'<rect x="7" y="6" width="34" height="21"/><rect x="10" y="9" width="28" height="15"/><path d="M24 27v13M16.5 42.5c2.5-2 12.5-2 15 0"/>',
'<rect x="6" y="6" width="36" height="36"/><circle cx="17.5" cy="18.5" r="6.5"/><circle cx="30.5" cy="29" r="7.5"/><path d="M11 37h5M20 37h2"/>',
'<path d="M12 5h24v38H12z"/><path d="M12 13h24M18 18h12v3.5l-2.5 3h-7l-2.5-3z"/><path d="M19.5 29h9v5.5a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3zM28.5 31h1.6a2 2 0 0 1 0 4h-1.6M12 39.5h24"/>',
'<path d="M13.5 38.5 16 13h14l2.5 25.5z"/><path d="M18.5 13c0-2.4 2-3.8 4.5-3.8s4.5 1.4 4.5 3.8M21.5 9.2h3"/><path d="M31 17h4a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1-2.5 2.5h-3"/><path d="M15.2 23.5 9 19.5l.6 3.4 5.2 4.6"/><path d="M22 21.5v12M24 21.5v12"/><path d="M11 42h24M13.5 38.5v3.5M32.5 38.5v3.5"/>',
'<rect x="4" y="11" width="40" height="26"/><circle cx="18" cy="24" r="8"/><path d="M32 11v26"/><circle cx="38" cy="19" r="2.3"/><circle cx="38" cy="28.5" r="2.3"/><path d="M8 37v2.5M40 37v2.5"/>',
'<rect x="3" y="16" width="42" height="16" rx="2"/><circle cx="9" cy="20.8" r="2.3"/><circle cx="9" cy="27.2" r="2.3"/><rect x="15" y="22.5" width="3" height="3"/><path d="M22 24h3M28 24h3M35.5 21.5v5M33 24h5"/><path d="M40 22l1.5-1.5L43 22M40 26l1.5 1.5L43 26"/>']
const device=i=>svg('0 0 48 48',pics[i],'pic')
