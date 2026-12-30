(()=>{
if(document.getElementById('dSh'))return;
const URL='https://script.google.com/macros/s/AKfycbxWY8hN8hjMQFoh_bIir_4d9j2I5y_j1pA1IPzjqYrn-K0zScyLyAlLoeIemYZ9V6oKSA/exec';
const DN=[
  {id:'hm',ic:'🏠',t:'होम',u:'./',bg:'linear-gradient(145deg,#fef3c7,#fde68a)',c:'#78350f',v:1},
  {id:'lt',ic:'💡',t:'लाइट्स',u:'lights.html',bg:'linear-gradient(145deg,#fef9c3,#fde047)',c:'#713f12',v:1},
  {id:'kh',ic:'📒',t:'खर्च',u:'kharch.html',bg:'linear-gradient(145deg,#ffedd5,#fdba74)',c:'#9a3412',v:1},
  {id:'nt',ic:'📢',t:'नोटिस',u:'notice.html',bg:'linear-gradient(145deg,#ede9fe,#c4b5fd)',c:'#4c1d95',v:1},
  {id:'mt',ic:'🧮',t:'मीटर',u:'meter.html',bg:'linear-gradient(145deg,#fef3c7,#fbbf24)',c:'#78350f',v:1},
  {id:'cc',ic:'📹',t:'CCTV',u:'cctv.html',bg:'linear-gradient(145deg,#dbeafe,#93c5fd)',c:'#1e3a8a',v:1},
  {id:'tk',ic:'🚰',t:'टंकी',u:'water.html#tank',bg:'linear-gradient(145deg,#cffafe,#67e8f9)',c:'#164e63',v:1},
  {id:'wr',ic:'🌤️',t:'AQI',u:'weather.html',bg:'linear-gradient(145deg,#e0f2fe,#7dd3fc)',c:'#0c4a6e',v:1},
  {id:'hl',ic:'🛠️',t:'हेल्प',u:'help.html',bg:'linear-gradient(145deg,#fce7f3,#f9a8d4)',c:'#831843',v:1}
];

const s=document.createElement('style');
s.textContent=`.df{position:fixed;right:16px;bottom:16px;width:56px;height:56px;border-radius:50%;border:2px solid #38bdf8;background:linear-gradient(135deg,#0f172a,#1d4ed8,#06b6d4);box-shadow:0 8px 24px rgba(14,165,233,.55);display:flex;align-items:center;justify-content:center;cursor:grab;z-index:9998;touch-action:none;-webkit-tap-highlight-color:transparent}.df svg{width:28px;height:28px;pointer-events:none}.db{position:fixed;inset:0;background:rgba(2,6,23,.55);backdrop-filter:blur(2px);opacity:0;pointer-events:none;transition:.25s;z-index:9999}.db.on{opacity:1;pointer-events:auto}.ds{position:fixed;left:0;right:0;bottom:0;background:linear-gradient(180deg,#0f172a,#1e293b);border-top:1.5px solid #38bdf888;border-radius:24px 24px 0 0;padding:14px 14px 22px;color:#fff;font-family:system-ui;text-align:center;transform:translateY(105%);transition:.28s cubic-bezier(.22,1,.36,1);z-index:10000;box-shadow:0 -10px 30px rgba(0,0,0,.4)}.ds.on{transform:translateY(0)}.dh{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:#38bdf8;font-weight:800;font-size:15px}.dc{background:#38bdf822;color:#7dd3fc;border:1px solid #38bdf866;border-radius:99px;padding:4px 11px;font-size:11px;font-weight:700;cursor:pointer}.dx{width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;cursor:pointer;font-weight:700}.dGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0 12px}.dBtn{position:relative;padding:9px 4px 8px;border-radius:14px;text-align:center;font-weight:800;font-size:11.5px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:1px solid rgba(255,255,255,.7);cursor:pointer;text-decoration:none;box-shadow:0 4px 10px rgba(0,0,0,.08),inset 0 1px 0 rgba(255,255,255,.8);transition:transform .12s ease,box-shadow .12s ease;-webkit-tap-highlight-color:transparent}.dBtn:active{transform:scale(.92);box-shadow:0 1px 3px rgba(0,0,0,.15)}.dBtn .icW{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.75);display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 2px 5px rgba(0,0,0,.07)}.dBtn.act{border:2px solid #0f172a;box-shadow:0 0 0 3px rgba(245,158,11,.45),0 6px 14px rgba(0,0,0,.14);transform:translateY(-1px)}.dBtn.act::after{content:'●';position:absolute;top:4px;right:7px;font-size:8px;color:#059669}.dBtn .mvR{display:flex;gap:3px;margin-top:2px}.dBtn .mvR button{border:0;border-radius:6px;padding:3px 6px;font-size:10px;cursor:pointer;background:#0f172a;color:#fff;font-weight:800;box-shadow:0 2px 4px rgba(0,0,0,.2)}.dTopNav{max-width:450px;margin:7px auto;padding:8px;background:rgba(255,255,255,.92);backdrop-filter:blur(6px);border:1.5px solid #fde68a;border-radius:16px;box-shadow:0 4px 14px rgba(120,53,15,.08)}.dTopH{display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#78350f;margin-bottom:6px;font-weight:800;padding:0 2px}.dTopH button{border:0;border-radius:99px;padding:4px 10px;font-size:10.5px;font-weight:800;cursor:pointer;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;box-shadow:0 2px 6px rgba(217,119,6,.35)}#dSt{font-size:13.5px;min-height:38px;margin:6px 0 12px;color:#e2e8f0;white-space:pre-line}.dm{width:64px;height:64px;border-radius:50%;border:0;background:linear-gradient(135deg,#0ea5e9,#2563eb);color:#fff;font-size:26px;cursor:pointer;box-shadow:0 6px 22px rgba(14,165,233,.5)}.dm.ls{background:linear-gradient(135deg,#f43f5e,#e11d48);box-shadow:0 0 0 10px rgba(244,63,94,.3)}.da{font-size:11px;color:#94a3b8;margin-top:6px}@media print{.df,.ds,.db,.dTopNav{display:none!important}}`;
document.head.appendChild(s);

const pg=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const gS=()=>{try{const d=JSON.parse(localStorage.getItem('dv27')||'{}');d.nv=(d.nv||[]).filter(x=>!"lg,py,so,ac,wt,sc".includes(x.id));DN.forEach(x=>{if(!d.nv.some(n=>n.id==x.id))d.nv.push({...x})});return d}catch{return{nv:DN.map(x=>({...x}))}}};
const sS=d=>{try{localStorage.setItem('dv27',JSON.stringify(d))}catch{}fetch(URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(d)}).catch(()=>{})};
let mvMode=0;

const getGrad=id=>(DN.find(x=>x.id==id)||{}).bg||'linear-gradient(145deg,#e0f2fe,#bae6fd)';
const renderGrid=(el,isTop)=>{
  const d=gS(),ad=localStorage.getItem('dvAd')==1;
  el.innerHTML=d.nv.filter(b=>b.v).map(b=>{
    const idx=d.nv.findIndex(x=>x.id==b.id);
    const bg=getGrad(b.id),c=b.c||'#0f172a';
    const bUrl=(b.u||'').split('#')[0].replace('./','index.html').toLowerCase();
    const isAct=(pg===''&&bUrl==='index.html')||(pg!=='index.html'&&bUrl===pg);
    if(isTop&&mvMode&&ad){
      return `<div class="dBtn" style="background:${bg};color:${c}"><div class="icW">${b.ic}</div><b>${b.t}</b><div class="mvR"><button onclick="window._dMv(${idx},-1)">◀</button><button onclick="window._dEd(${idx})">✏️</button><button onclick="window._dMv(${idx},1)">▶</button></div></div>`;
    }
    return `<a class="dBtn${isAct?' act':''}" href="${b.u}" style="background:${bg};color:${c}"><div class="icW">${b.ic}</div><b>${b.t}</b></a>`;
  }).join('');
};

window._dMv=(i,dir)=>{
  const d=gS(),vis=d.nv.map((x,k)=>x.v?k:-1).filter(k=>k>=0),p=vis.indexOf(i),n=p+dir;
  if(n>=0&&n<vis.length){[d.nv[vis[p]],d.nv[vis[n]]]=[d.nv[vis[n]],d.nv[vis[p]]];sS(d);refreshAll()}
};
window._dEd=i=>{
  const d=gS(),t=prompt('बटन का नाम:',d.nv[i].t);
  if(t&&t.trim()){d.nv[i].t=t.trim();sS(d);refreshAll()}
};
const refreshAll=()=>{
  const g1=document.getElementById('dShGrid'),g2=document.getElementById('dPageGrid');
  if(g1)renderGrid(g1,0);
  if(g2)renderGrid(g2,1);
};

// Deva AI sheet
const w=document.createElement('div');
w.innerHTML=`<button class="df" id="dF" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 3v18M8 7v10M16 7v10M4 10v4M20 10v4"/></svg></button><div class="db" id="dB"></div><div class="ds" id="dSh"><div class="dh"><span>✨ Deva AI</span><div><button class="dc" id="dC" type="button">🔍 Check</button> <button class="dx" id="dX" type="button">✕</button></div></div><div class="dGrid" id="dShGrid"></div><div id="dSt">बोलने के लिए माइक दबाएं</div><button class="dm" id="dM" type="button">🎤</button><div class="da" id="dA">Auto-Listen: बंद</div></div>`;
document.body.appendChild(w);

// Sabhi doosre pages par Premium Movable Buttons
if(pg!=='index.html'&&pg!==''){
  const navBox=document.createElement('div');
  navBox.className='dTopNav';
  navBox.innerHTML=`<div class="dTopH"><span>🧭 स्मार्ट मेन्यू</span><button type="button" id="dMvT">↔️ Move</button></div><div class="dGrid" id="dPageGrid" style="margin:0"></div>`;
  const hd=document.querySelector('.hd');
  if(hd&&hd.parentNode)hd.parentNode.insertBefore(navBox,hd.nextSibling);
  else document.body.insertBefore(navBox,document.body.firstChild);
  navBox.querySelector('#dMvT').onclick=()=>{
    if(localStorage.getItem('dvAd')!=1){
      const pin=(gS().pin)||'4427';
      if(prompt('Admin PIN:')!==pin)return alert('गलत PIN!');
      localStorage.setItem('dvAd',1);
    }
    mvMode^=1;
    navBox.querySelector('#dMvT').textContent=mvMode?'✅ Done':'↔️ Move';
    refreshAll();
  };
}
refreshAll();

const $=i=>document.getElementById(i),F=$('dF'),B=$('dB'),S=$('dSh'),T=$('dSt'),M=$('dM'),A=$('dA');
let dr=0,mv=0,sx=0,sy=0,ox=0,oy=0,au=0,rc=null;
const op=()=>{refreshAll();S.classList.add('on');B.classList.add('on')};
const st=e=>{const r=F.getBoundingClientRect();dr=1;mv=0;sx=e.clientX;sy=e.clientY;ox=r.left;oy=r.top;try{F.setPointerCapture(e.pointerId)}catch{}};
const mo=e=>{if(!dr)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>10||Math.abs(dy)>10)mv=1;if(!mv)return;F.style.left=Math.max(4,Math.min(innerWidth-60,ox+dx))+'px';F.style.top=Math.max(4,Math.min(innerHeight-60,oy+dy))+'px';F.style.right=F.style.bottom='auto'};
const en=e=>{if(!dr)return;dr=0;try{F.releasePointerCapture(e.pointerId)}catch{}if(!mv)op()};
F.addEventListener('pointerdown',st);F.addEventListener('pointermove',mo);F.addEventListener('pointerup',en);F.addEventListener('pointercancel',()=>{dr=0});
const cl=()=>{au=0;A.textContent='Auto-Listen: बंद';S.classList.remove('on');B.classList.remove('on');M.classList.remove('ls');if(rc)try{rc.stop()}catch{}if('speechSynthesis'in window)speechSynthesis.cancel()};
const sp=(t,rs)=>{if(!('speechSynthesis'in window)){if(rs&&au)setTimeout(lm,400);return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='hi-IN';u.rate=.96;u.onend=()=>{if(rs&&au)setTimeout(lm,400)};speechSynthesis.speak(u)};
const syD=async()=>{try{const r=await fetch(`${URL}?action=get&_=${Date.now()}`),d=await r.json();if(d&&typeof d=='object'){localStorage.setItem('dv27',JSON.stringify(d));refreshAll();return d}}catch{}return null};
const ck=async()=>{T.textContent='चेक कर रही हूँ...';if(!navigator.onLine){const m='इंटरनेट बंद है।';T.textContent=m;sp(m,au);return}const d=await syD();if(!d){const m='शीट का डेटा नहीं मिला।';T.textContent=m;sp(m,au);return}const m=d.au==0?'ऑटो लाइट मोड बंद है।':'सब कुछ ठीक चल रहा है।';T.textContent=m;sp(m,au)};
const lm=()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){T.textContent='Chrome इस्तेमाल करें';return}rc=new R;rc.lang='hi-IN';rc.onstart=()=>{M.classList.add('ls');T.textContent='सुन रही हूँ...'};rc.onresult=e=>{const q=e.results[0][0].transcript;/check|status|चेक|स्टेटस/i.test(q)?ck():sq(q)};rc.onerror=()=>{M.classList.remove('ls');if(au&&!speechSynthesis.speaking)setTimeout(lm,800)};rc.onend=()=>M.classList.remove('ls');try{rc.start()}catch{}};
const sq=async q=>{T.textContent='सोच रही हूँ...';try{const b={action:'ai',q:q,page:pg};const r=await fetch(URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b)}),d=await r.json(),m=d.reply||d.error||'जवाब नहीं मिला।';T.textContent=m;sp(m,1);await syD()}catch{const m='कनेक्शन में दिक्कत है।';T.textContent=m;sp(m,1)}};
M.onclick=()=>{if(au){au=0;A.textContent='Auto-Listen: बंद';M.classList.remove('ls');if(rc)try{rc.stop()}catch{}T.textContent='रुक गई हूँ।'}else{au=1;A.textContent='Auto-Listen: चालू';lm()}};
B.onclick=$('dX').onclick=cl;$('dC').onclick=ck;

// Home page par auto Welcome / Good Morning (dv27 ke fl[u.idx] se asli naam)
window.addEventListener('load',()=>{
  if(pg!=='index.html'&&pg!=='')return;
  if(sessionStorage.getItem('dvWelcomed'))return;
  let u=null,d=null;
  try{u=JSON.parse(localStorage.getItem('dvUser')||'null')}catch{}
  try{d=JSON.parse(localStorage.getItem('dv27')||'null')}catch{}
  if(!u)return;
  const f=(d&&d.fl&&u.idx!=null)?d.fl[u.idx]:null;
  const name=(f&&(f.n||f.id))||u.n||u.id||'सदस्य';
  sessionStorage.setItem('dvWelcomed','1');
  const h=new Date().getHours();
  const g=h<12?'सुप्रभात (Good Morning)':h<17?'नमस्ते (Good Afternoon)':'शुभ संध्या (Good Evening)';
  const msg=`${g} ${name} जी! देवा अपार्टमेंट में आपका स्वागत है।`;
  const box=document.createElement('div');
  box.style.cssText='position:fixed;bottom:80px;right:12px;left:12px;max-width:420px;margin:auto;background:#0f172a;color:#fff;padding:10px 12px;border-radius:12px;font-size:12.5px;z-index:9999;border:1px solid #38bdf866;box-shadow:0 4px 16px rgba(0,0,0,.35);display:flex;justify-content:space-between;align-items:center;gap:8px';
  box.innerHTML=`<span>🤖 ${msg}</span><button type="button" style="background:#334155;color:#fff;border:0;border-radius:6px;padding:4px 8px;cursor:pointer">✕</button>`;
  box.querySelector('button').onclick=()=>box.remove();
  document.body.appendChild(box);
  sp(msg,0);
  setTimeout(()=>box.remove(),8000);
});
})();
