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
s.textContent=`.df{position:fixed;right:16px;bottom:16px;width:58px;height:58px;border-radius:50%;border:2px solid #38bdf8;background:linear-gradient(135deg,#0f172a,#1d4ed8,#06b6d4);box-shadow:0 8px 24px rgba(14,165,233,.55);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:9998;touch-action:none;-webkit-tap-highlight-color:transparent;transition:transform .1s}.df:active{transform:scale(.9)}.df svg{width:28px;height:28px;pointer-events:none}.db{position:fixed;inset:0;background:rgba(2,6,23,.55);backdrop-filter:blur(2px);opacity:0;pointer-events:none;transition:.2s;z-index:9999}.db.on{opacity:1;pointer-events:auto}.ds{position:fixed;left:0;right:0;bottom:0;background:linear-gradient(180deg,#0f172a,#1e293b);border-top:1.5px solid #38bdf888;border-radius:24px 24px 0 0;padding:14px 14px 22px;color:#fff;font-family:system-ui;text-align:center;transform:translateY(105%);transition:.24s cubic-bezier(.22,1,.36,1);z-index:10000;box-shadow:0 -10px 30px rgba(0,0,0,.4)}.ds.on{transform:translateY(0)}.dh{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:#38bdf8;font-weight:800;font-size:15px}.dc{background:#38bdf822;color:#7dd3fc;border:1px solid #38bdf866;border-radius:99px;padding:4px 11px;font-size:11px;font-weight:700;cursor:pointer}.dx{width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;cursor:pointer;font-weight:700}.dGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0 12px}.dBtn{position:relative;padding:9px 4px 8px;border-radius:14px;text-align:center;font-weight:800;font-size:11.5px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:1px solid rgba(255,255,255,.7);cursor:pointer;text-decoration:none;box-shadow:0 4px 10px rgba(0,0,0,.15),inset 0 1px 0 rgba(255,255,255,.8);transition:transform .12s ease;-webkit-tap-highlight-color:transparent}.dBtn:active{transform:scale(.92)}.dBtn .icW{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.75);display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 2px 5px rgba(0,0,0,.07)}.dBtn.act{border:2px solid #38bdf8;box-shadow:0 0 0 3px rgba(56,189,248,.4)}.dBtn.act::after{content:'●';position:absolute;top:4px;right:7px;font-size:8px;color:#059669}#dSt{font-size:13.5px;min-height:38px;margin:6px 0 12px;color:#e2e8f0;white-space:pre-line}.dm{width:64px;height:64px;border-radius:50%;border:0;background:linear-gradient(135deg,#0ea5e9,#2563eb);color:#fff;font-size:26px;cursor:pointer;box-shadow:0 6px 22px rgba(14,165,233,.5)}.dm.ls{background:linear-gradient(135deg,#f43f5e,#e11d48);box-shadow:0 0 0 10px rgba(244,63,94,.3)}.da{font-size:11px;color:#94a3b8;margin-top:6px}@media print{.df,.ds,.db{display:none!important}}`;
document.head.appendChild(s);

const pg=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const gS=()=>{try{const d=JSON.parse(localStorage.getItem('dv27')||'{}');d.nv=(d.nv||[]).filter(x=>!"lg,py,so,ac,wt,sc".includes(x.id));DN.forEach(x=>{if(!d.nv.some(n=>n.id==x.id))d.nv.push({...x})});return d}catch{return{nv:DN.map(x=>({...x}))}}};
const getGrad=id=>(DN.find(x=>x.id==id)||{}).bg||'linear-gradient(145deg,#e0f2fe,#bae6fd)';
const renderGrid=el=>{
  const d=gS();
  el.innerHTML=d.nv.filter(b=>b.v).map(b=>{
    const bg=getGrad(b.id),c=b.c||'#0f172a';
    const bUrl=(b.u||'').split('#')[0].replace('./','index.html').toLowerCase();
    const isAct=(pg===''&&bUrl==='index.html')||(pg!=='index.html'&&bUrl===pg);
    return `<a class="dBtn${isAct?' act':''}" href="${b.u}" style="background:${bg};color:${c}"><div class="icW">${b.ic}</div><b>${b.t}</b></a>`;
  }).join('');
};

const w=document.createElement('div');
w.innerHTML=`<button class="df" id="dF" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 3v18M8 7v10M16 7v10M4 10v4M20 10v4"/></svg></button><div class="db" id="dB"></div><div class="ds" id="dSh"><div class="dh"><span>✨ Deva AI</span><div><button class="dc" id="dC" type="button">🔍 Check</button> <button class="dx" id="dX" type="button">✕</button></div></div><div class="dGrid" id="dShGrid"></div><div id="dSt">बोलने के लिए माइक दबाएं</div><button class="dm" id="dM" type="button">🎤</button><div class="da" id="dA">Auto-Listen: बंद</div></div>`;
document.body.appendChild(w);
renderGrid(document.getElementById('dShGrid'));

const $=i=>document.getElementById(i),F=$('dF'),B=$('dB'),S=$('dSh'),T=$('dSt'),M=$('dM'),A=$('dA');
let dr=0,mv=0,sx=0,sy=0,ox=0,oy=0,au=0,rc=null,justDragged=0;
const op=()=>{renderGrid($('dShGrid'));S.classList.add('on');B.classList.add('on')};

// फास्ट टच + स्मूथ ड्रैग (हल्का टच करते ही तुरंत खुलेगा)
const st=e=>{const r=F.getBoundingClientRect();dr=1;mv=0;sx=e.clientX;sy=e.clientY;ox=r.left;oy=r.top;};
const mo=e=>{if(!dr)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>18||Math.abs(dy)>18)mv=1;if(!mv)return;F.style.left=Math.max(4,Math.min(innerWidth-62,ox+dx))+'px';F.style.top=Math.max(4,Math.min(innerHeight-62,oy+dy))+'px';F.style.right=F.style.bottom='auto'};
const en=()=>{if(!dr)return;dr=0;if(mv){justDragged=1;setTimeout(()=>justDragged=0,120)}};
F.addEventListener('pointerdown',st);window.addEventListener('pointermove',mo);window.addEventListener('pointerup',en);window.addEventListener('pointercancel',()=>{dr=0});
F.addEventListener('click',()=>{if(!justDragged)op()});

const cl=()=>{au=0;A.textContent='Auto-Listen: बंद';S.classList.remove('on');B.classList.remove('on');M.classList.remove('ls');if(rc)try{rc.stop()}catch{}if('speechSynthesis'in window)speechSynthesis.cancel()};
const sp=(t,rs)=>{if(!('speechSynthesis'in window)){if(rs&&au)setTimeout(lm,400);return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='hi-IN';u.rate=.96;u.onend=()=>{if(rs&&au)setTimeout(lm,400)};speechSynthesis.speak(u)};
const syD=async()=>{try{const r=await fetch(`${URL}?action=get&_=${Date.now()}`),d=await r.json();if(d&&typeof d=='object'){localStorage.setItem('dv27',JSON.stringify(d));renderGrid($('dShGrid'));return d}}catch{}return null};
const ck=async()=>{T.textContent='चेक कर रही हूँ...';if(!navigator.onLine){const m='इंटरनेट बंद है।';T.textContent=m;sp(m,au);return}const d=await syD();if(!d){const m='शीट का डेटा नहीं मिला।';T.textContent=m;sp(m,au);return}const m=d.au==0?'ऑटो लाइट मोड बंद है।':'सब कुछ ठीक चल रहा है।';T.textContent=m;sp(m,au)};
const lm=()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){T.textContent='Chrome इस्तेमाल करें';return}rc=new R;rc.lang='hi-IN';rc.onstart=()=>{M.classList.add('ls');T.textContent='सुन रही हूँ...'};rc.onresult=e=>{const q=e.results[0][0].transcript;/check|status|चेक|स्टेटस/i.test(q)?ck():sq(q)};rc.onerror=()=>{M.classList.remove('ls');if(au&&!speechSynthesis.speaking)setTimeout(lm,800)};rc.onend=()=>M.classList.remove('ls');try{rc.start()}catch{}};
const sq=async q=>{T.textContent='सोच रही हूँ...';try{const b={action:'ai',q:q,page:pg};const r=await fetch(URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b)}),d=await r.json(),m=d.reply||d.error||'जवाब नहीं मिला।';T.textContent=m;sp(m,1);await syD()}catch{const m='कनेक्शन में दिक्कत है।';T.textContent=m;sp(m,1)}};
M.onclick=()=>{if(au){au=0;A.textContent='Auto-Listen: बंद';M.classList.remove('ls');if(rc)try{rc.stop()}catch{}T.textContent='रुक गई हूँ।'}else{au=1;A.textContent='Auto-Listen: चालू';lm()}};
B.onclick=$('dX').onclick=cl;$('dC').onclick=ck;

// Home page par auto Welcome / Good Morning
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
  box.style.cssText='position:fixed;bottom:82px;right:12px;left:12px;max-width:420px;margin:auto;background:#0f172a;color:#fff;padding:10px 12px;border-radius:12px;font-size:12.5px;z-index:9999;border:1px solid #38bdf866;box-shadow:0 4px 16px rgba(0,0,0,.35);display:flex;justify-content:space-between;align-items:center;gap:8px';
  box.innerHTML=`<span>🤖 ${msg}</span><button type="button" style="background:#334155;color:#fff;border:0;border-radius:6px;padding:4px 8px;cursor:pointer">✕</button>`;
  box.querySelector('button').onclick=()=>box.remove();
  document.body.appendChild(box);
  sp(msg,0);
  setTimeout(()=>box.remove(),8000);
});
})();
