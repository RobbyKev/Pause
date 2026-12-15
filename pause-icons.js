/* Pause – Symbole statt Emojis auf Kacheln.
   Sucht Kacheln (.tc-icon + .tc-label, TischGames .tile .ic + h3) und setzt ein Linien-Symbol ein.
   Unbekannte Kacheln behalten ihr Emoji. */
(function(){
const P={
// Übungen / Bedürfnisse
'Beruhigen':'<circle cx="12" cy="5" r="2"/><path d="M4 18c2-1 4-1.5 8-1.5s6 .5 8 1.5M12 7v6M6 13l6-2 6 2"/>',
'Ablenken':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
'Erden':'<path d="M12 21v-8M12 13c0-4 3-7 7-7 0 4-3 7-7 7zM12 15c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5zM5 21h14"/>',
'Bewegen':'<circle cx="14" cy="4.5" r="2"/><path d="M8 21l3-6 3 2v5M6 11l4-3 4 1 3 3M11 15l1.5-6"/>',
'Körper':'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4a1.5 1.5 0 0 1 3 0v7M14 10.5V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-5-2.7L3 15.5a1.5 1.5 0 0 1 2.4-1.8L8 16"/>',
'Theo':'<circle cx="7" cy="9" r="1.8"/><circle cx="12" cy="6.5" r="1.8"/><circle cx="17" cy="9" r="1.8"/><path d="M12 12c-3 0-5 3.5-5 6 0 1.5 1.5 2 2.5 1.5S11 19 12 19s1.5 0 2.5.5S17 19.5 17 18c0-2.5-2-6-5-6z"/>',
'Geruch':'<path d="M12 3c-1 4-3 7-3 11a3 3 0 0 0 6 0M7 17a2 2 0 1 0 3 1.5M17 17a2 2 0 1 1-3 1.5"/>',
'Fokus':'<circle cx="12" cy="12" r="3"/><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/>',
'Atem':'<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 15h15a3 3 0 1 1-3 3"/><path d="M3 12h7"/>',
'Hören':'<path d="M6 15a7 7 0 1 1 12-5c0 3-2 4-3 5.5S13.5 19 12 20s-3 1-4-.5"/><path d="M9.5 10a2.5 2.5 0 0 1 5 0c0 1.5-1.5 2-1.5 3.5"/>',
'Handy':'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
'Rausgehen':'<path d="M14 3h5a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-5M10 17l5-5-5-5M15 12H3"/>',
'Kreativ':'<path d="M12 3a9 9 0 1 0 0 18c1.3 0 2-.8 2-1.8 0-.6-.3-1-.6-1.4-.3-.4-.6-.8-.6-1.4 0-1 .8-1.9 1.9-1.9H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3z"/><circle cx="7.5" cy="11" r="1" fill="currentColor"/><circle cx="10" cy="7" r="1" fill="currentColor"/><circle cx="15" cy="7.5" r="1" fill="currentColor"/>',
'Selbstfürsorge':'<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/>',
'Gedanken':'<path d="M7 17a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 7.5a4.5 4.5 0 0 1 .5 9.5z"/><circle cx="6" cy="20.5" r="1"/>',
'Bewegung':'<circle cx="14" cy="4.5" r="2"/><path d="M8 21l3-6 3 2v5M6 11l4-3 4 1 3 3M11 15l1.5-6"/>',
// Entscheider
'Finger Chooser':'<path d="M9 11V4.5a1.5 1.5 0 0 1 3 0V11M12 10V9a1.5 1.5 0 0 1 3 0v2M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.6-2.2L4 15.5a1.5 1.5 0 0 1 2.3-1.9L9 16"/>',
'Roulette':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6.5M12 14.5V21M3 12h6.5M14.5 12H21M5.6 5.6l4.6 4.6M13.8 13.8l4.6 4.6M18.4 5.6l-4.6 4.6M10.2 13.8l-4.6 4.6"/>',
'Arrow':'<path d="M5 19L19 5M19 5h-7M19 5v7"/>',
'Number':'<path d="M9 4L7 20M17 4l-2 16M4 9h16M3 15h16"/>',
'Coin':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/><path d="M12 9v6"/>',
'Dice':'<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
'Ja / Nein':'<path d="M4 12l3.5 3.5L14 9M14 15l6-6M20 15l-6-6" />',
// Fidget
'Pop It':'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="8.5" cy="8.5" r="2"/><circle cx="15.5" cy="8.5" r="2"/><circle cx="8.5" cy="15.5" r="2"/><circle cx="15.5" cy="15.5" r="2"/>',
'Spinner':'<circle cx="12" cy="12" r="2"/><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="16" r="2.5"/><circle cx="18" cy="16" r="2.5"/><path d="M12 7.5V10M7.8 14.8l2.4-1.6M16.2 14.8l-2.4-1.6"/>',
'Schalter':'<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16" cy="12" r="3"/>',
'Knöpfe':'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>',
'Wählscheibe':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M21 12h-3M12 21v-3M3 12h3"/>',
'Augen':'<ellipse cx="7.5" cy="12" rx="4.5" ry="6"/><ellipse cx="16.5" cy="12" rx="4.5" ry="6"/><circle cx="8.5" cy="13" r="1.5" fill="currentColor"/><circle cx="17.5" cy="13" r="1.5" fill="currentColor"/>',
'Farbrad':'<circle cx="12" cy="12" r="9"/><path d="M12 3v9l7.8 4.5M12 12l-7.8 4.5"/>',
'Kalimba':'<path d="M4 20V10M8 20V6M12 20V4M16 20V6M20 20V10M2 20h20"/>',
'Launchpad':'<rect x="3" y="3" width="5" height="5" rx="1.2"/><rect x="10" y="3" width="5" height="5" rx="1.2"/><rect x="17" y="3" width="4" height="5" rx="1.2"/><rect x="3" y="10" width="5" height="5" rx="1.2"/><rect x="10" y="10" width="5" height="5" rx="1.2"/><rect x="17" y="10" width="4" height="5" rx="1.2"/><rect x="3" y="17" width="5" height="4" rx="1.2"/><rect x="10" y="17" width="5" height="4" rx="1.2"/><rect x="17" y="17" width="4" height="4" rx="1.2"/>',
'Metronom':'<path d="M9 3h6l4 18H5zM12 17l5-10M7 15h10"/>',
// Spiele
'Tipper':'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
'Blasen':'<circle cx="9" cy="10" r="5"/><circle cx="16.5" cy="15.5" r="3.5"/><circle cx="17" cy="6" r="2"/>',
'Tetris':'<path d="M3 15h6v-6h6v6h6v6H3zM9 15h6"/>',
'Snake':'<path d="M4 18c3 0 3-6 6-6s3 6 6 6 3-8 4-12"/><circle cx="20" cy="5" r=".8" fill="currentColor"/>',
'Quick Tap':'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
'Senso':'<path d="M12 3a9 9 0 0 1 9 9h-7.5V3.1zM3 12a9 9 0 0 1 9-9v7.5H3.1zM12 21a9 9 0 0 1-9-9h7.5v8.9zM21 12a9 9 0 0 1-9 9v-7.5h8.9z"/>',
'Breakout':'<rect x="3" y="4" width="5" height="3" rx="1"/><rect x="9.5" y="4" width="5" height="3" rx="1"/><rect x="16" y="4" width="5" height="3" rx="1"/><rect x="6" y="9" width="5" height="3" rx="1"/><rect x="13" y="9" width="5" height="3" rx="1"/><circle cx="12" cy="15.5" r="1.3"/><path d="M8 20h8"/>',
'Reaction':'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
'Tic Tac Toe':'<path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
'Zahlenfolge':'<path d="M4 7l2-2v7M9 6.5a1.8 1.8 0 0 1 3.4.8c0 1.4-3.4 3-3.4 4.7h3.6M15 5.5h3.5l-2 2.5a2 2 0 1 1-1.8 3"/><path d="M4 17h16"/>',
'Schere Stein Papier':'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1L20 20M8.1 15.9L20 4"/>',
'Hot Spot':'<circle cx="12" cy="12" r="2"/><path d="M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
'Abenteuer':'<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
'Theo Jump':'<circle cx="7" cy="9" r="1.8"/><circle cx="12" cy="6.5" r="1.8"/><circle cx="17" cy="9" r="1.8"/><path d="M12 12c-3 0-5 3.5-5 6 0 1.5 1.5 2 2.5 1.5S11 19 12 19s1.5 0 2.5.5S17 19.5 17 18c0-2.5-2-6-5-6z"/>',
'2048':'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
'Air Hockey':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><circle cx="12" cy="7" r="2"/><circle cx="12" cy="17" r="2"/>',
'Flappy Fire':'<path d="M12 22c4 0 7-3 7-7 0-4.5-4-7-4-11-3 2-4 5-4 7-1-1-2-2.5-2-4-2 2-4 5-4 8 0 4 3 7 7 7z"/>',
'Vier Gewinnt':'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.6"/><circle cx="12" cy="9" r="1.6"/><circle cx="16" cy="9" r="1.6"/><circle cx="8" cy="15" r="1.6" fill="currentColor"/><circle cx="12" cy="15" r="1.6" fill="currentColor"/><circle cx="16" cy="15" r="1.6"/>',
'Minesweeper':'<circle cx="11" cy="13" r="6"/><path d="M15 9l3-3M17 4l2 2M11 4v2"/>',
'Pop the Lock':'<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/><circle cx="12" cy="16" r="1.3" fill="currentColor"/>',
'Sokoban':'<path d="M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',
'Boggle':'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 16l2.5-8 2.5 8M9 13.5h3M15 8v8"/>',
'Gravity Cat':'<path d="M5 20V9l3-4 2 3h4l2-3 3 4v11z"/><circle cx="9.5" cy="13" r="1" fill="currentColor"/><circle cx="14.5" cy="13" r="1" fill="currentColor"/>',
'Panda Clue':'<circle cx="12" cy="13" r="7"/><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><ellipse cx="9.3" cy="12.5" rx="1.6" ry="2"/><ellipse cx="14.7" cy="12.5" rx="1.6" ry="2"/><path d="M11 16.5h2"/>',
'Sitzordnung':'<rect x="7" y="8" width="10" height="8" rx="2"/><circle cx="12" cy="4" r="1.6"/><circle cx="12" cy="20" r="1.6"/><circle cx="3.5" cy="12" r="1.6"/><circle cx="20.5" cy="12" r="1.6"/>',
'Minigolf':'<path d="M8 21V3l9 4-9 4"/><ellipse cx="11" cy="21" rx="7" ry="1.5"/>',
'Block Ninja':'<rect x="5" y="7" width="14" height="12" rx="3"/><path d="M5 11h14M3 9l2 2M21 9l-2 2"/><circle cx="9.5" cy="13.5" r="1" fill="currentColor"/><circle cx="14.5" cy="13.5" r="1" fill="currentColor"/>',
'Cub Puzzle':'<circle cx="12" cy="13" r="7"/><circle cx="6.5" cy="6.5" r="2.2"/><circle cx="17.5" cy="6.5" r="2.2"/><circle cx="9.5" cy="12" r="1" fill="currentColor"/><circle cx="14.5" cy="12" r="1" fill="currentColor"/><ellipse cx="12" cy="16" rx="2" ry="1.5"/>',
'robotfindskitten':'<rect x="5" y="8" width="14" height="11" rx="2.5"/><path d="M12 8V4M9 21v-2M15 21v-2"/><circle cx="12" cy="3.5" r="1"/><circle cx="9.5" cy="13" r="1.3" fill="currentColor"/><circle cx="14.5" cy="13" r="1.3" fill="currentColor"/>',
'Hangman':'<path d="M4 21h10M7 21V3h8v3"/><circle cx="15" cy="8.5" r="2.5"/><path d="M15 11v5M13 13.5h4"/>',
// Visuell
'Sand':'<path d="M6 2h12M6 22h12M7 2c0 5 10 5 10 10S7 17 7 22M17 2c0 5-10 5-10 10s10 5 10 10"/>',
'Spirograph':'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18M7 5.5a9 9 0 0 0 10 13M17 5.5a9 9 0 0 0-10 13"/>',
'Blob':'<path d="M12 3c4 0 8 2.5 8 7.5S17 21 11.5 21 4 17 4 12.5 8 3 12 3z"/>',
'Kugeln':'<circle cx="8" cy="15" r="5"/><circle cx="16.5" cy="9" r="4"/><circle cx="18" cy="18" r="2"/>',
'Fluid':'<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/>',
'Zen Pond':'<path d="M2 8c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 13c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 18c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/>',
'Geometrie':'<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 2v20M3 7l18 10M21 7L3 17"/>',
'Zeichnen':'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
'Konfetti':'<path d="M4 20l4-12 8 8z"/><path d="M14 4v2M19 9h2M17 3l-1.5 1.5M20 13l-2-.5M12 8l1-2"/>',
'Lavalampe':'<path d="M9 3h6l2 15H7zM7 18l-1 3h12l-1-3"/><circle cx="12" cy="9" r="1.8"/><circle cx="11" cy="14" r="1.2"/>',
'Tides':'<path d="M2 10c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 16c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/>',
'Shape Grid':'<circle cx="6" cy="6" r="3"/><rect x="15" y="3" width="6" height="6" rx="1"/><path d="M6 15l3.5 6h-7z"/><path d="M18 14l3.5 3.5L18 21l-3.5-3.5z"/>',
'Snake Licht':'<path d="M4 18c3 0 3-6 6-6s3 6 6 6 3-8 4-12"/><path d="M19 2v1.5M22 5h-1.5M21.3 2.7l-1 1"/>',
// TischGames
'Wortflasche':'<path d="M10 2h4v4l1.5 2.5V20a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V8.5L10 6z"/><path d="M8.5 12h7"/>',
'Mäxchen':'<rect x="2" y="7" width="11" height="11" rx="2.5"/><rect x="11" y="3" width="11" height="11" rx="2.5"/><circle cx="7.5" cy="12.5" r="1" fill="currentColor"/><circle cx="14.5" cy="6.5" r="1" fill="currentColor"/><circle cx="18.5" cy="10.5" r="1" fill="currentColor"/>',
'Themenjagd':'<rect x="5" y="3" width="11" height="15" rx="2"/><path d="M9 21h8a2 2 0 0 0 2-2V7"/><circle cx="10.5" cy="10.5" r="2.5"/><path d="M12.3 12.3L14 14"/>',
'Einsilber':'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M12 8v8"/>',
};
const ALIAS={'Übungen':'Beruhigen'};
function svg(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';}
function fix(icon,label){
  if(!icon||!label||icon.dataset.psi)return;
  const key=label.textContent.trim().replace(/^[^\wÄÖÜäöü]+\s*/,'');
  const d=P[key]||P[ALIAS[key]];
  icon.dataset.psi='1';
  icon.classList.add('ps-tileic');
  if(d)icon.innerHTML=svg(d);
}
const EMO=/^[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u200D]+\s*|\s*[\p{Extended_Pictographic}\uFE0F\u200D]+$/gu;
function strip(el){
  if(!el)return;const n=el.firstChild;if(!n||n.nodeType!==3)return;
  const t=n.textContent,u=t.replace(EMO,'');if(u!==t&&u.trim())n.textContent=u;
}
function run(){
  document.querySelectorAll('.hdr-title,.ov-title,.top h1').forEach(strip);
  document.querySelectorAll('.tc').forEach(t=>fix(t.querySelector('.tc-icon'),t.querySelector('.tc-label')));
  document.querySelectorAll('.tile').forEach(t=>fix(t.querySelector('.ic'),t.querySelector('h3')));
}
/* Hell-Modus: helle Wunschfarbe aus den Einstellungen etwas abdunkeln, damit Text lesbar bleibt */
const root=document.documentElement,mq=window.matchMedia?matchMedia('(prefers-color-scheme: light)'):null;
let base='',lastSet='',busy=false;
function hex(v){const m=/^#([0-9a-f]{6})$/i.exec((v||'').trim());return m?m[1]:null;}
function tuneAccent(){
  if(busy||root.dataset.area)return;
  const cur=(root.style.getPropertyValue('--accent')||getComputedStyle(root).getPropertyValue('--accent')).trim();
  if(cur!==lastSet)base=cur;
  const h=hex(base);if(!h)return;
  const n=parseInt(h,16),r=n>>16,g=n>>8&255,b=n&255;
  let R=r,G=g,B=b;
  if(mq&&mq.matches){const L=(0.299*r+0.587*g+0.114*b)/255,k=L>0.6?0.6:L>0.45?0.72:1;R=Math.round(r*k);G=Math.round(g*k);B=Math.round(b*k);}
  const out='#'+((1<<24)|(R<<16)|(G<<8)|B).toString(16).slice(1);
  if(out===cur)return;
  busy=true;try{root.style.setProperty('--accent',out);root.style.setProperty('--aRGB',R+','+G+','+B);lastSet=out;}finally{busy=false;}
}
new MutationObserver(()=>{if(!busy)tuneAccent();}).observe(root,{attributes:true,attributeFilter:['style']});
if(mq&&mq.addEventListener)mq.addEventListener('change',tuneAccent);
tuneAccent();
let q=0;function later(){if(q)return;q=requestAnimationFrame(()=>{q=0;run();});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true});
})();
