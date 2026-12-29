(()=>{
if(document.getElementById('dSh'))return;
const URL='https://script.google.com/macros/s/AKfycbxWY8hN8hjMQFoh_bIir_4d9j2I5y_j1pA1IPzjqYrn-K0zScyLyAlLoeIemYZ9V6oKSA/exec';
const s=document.createElement('style');
s.textContent=`.df{position:fixed;right:16px;bottom:16px;width:56px;height:56px;border-radius:50%;border:2px solid #38bdf8;background:linear-gradient(135deg,#0f172a,#1d4ed8,#06b6d4);box-shadow:0 6px 20px #0ea5e988;display:flex;align-items:center;justify-content:center;cursor:grab;z-index:9998;touch-action:none;-webkit-tap-highlight-color:transparent}.df svg{width:28px;height:28px;pointer-events:none}.db{position:fixed;inset:0;background:#02061788;opacity:0;pointer-events:none;transition:.2s;z-index:9999}.db.on{opacity:1;pointer-events:auto}.ds{position:fixed;left:0;right:0;bottom:0;background:#0f172a;border-top:1px solid #38bdf866;border-radius:22px 22px 0 0;padding:12px 14px 20px;color:#fff;font-family:system-ui;text-align:center;transform:translateY(105%);transition:.25s;z-index:10000}.ds.on{transform:translateY(0)}.dh{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;color:#38bdf8;font-weight:700}.dc{background:#38bdf822;color:#7dd3fc;border:1px solid #38bdf855;border-radius:99px;padding:4px 10px;font-size:11px;cursor:pointer}.dx{width:28px;height:28px;border-radius:50%;border:0;background:#fff2;color:#fff;cursor:pointer}.dn{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0 10px}.dn a{background:#1e293b;border:1px solid #334155;color:#e2e8f0;text-decoration:none;border-radius:10px;padding:7px 4px;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:3px}.dn a:active{background:#0ea5e9;color:#fff}#dSt{font-size:13.5px;min-height:38px;margin:6px 0 12px;color:#e2e8f0;white-space:pre-line}.dm{width:64px;height:64px;border-radius:50%;border:0;background:#0ea5e9;color:#fff;font-size:26px;cursor:pointer;box-shadow:0 6px 20px #0ea5e977}.dm.ls{background:#e11d48;box-shadow:0 0 0 10px #f43f5e44}.da{font-size:11px;color:#94a3b8;margin-top:6px}@media print{.df,.ds,.db{display:none!important}}`;
document.head.appendChild(s);
const w=document.createElement('div');
w.innerHTML=`<button class="df" id="dF" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 3v18M8 7v10M16 7v10M4 10v4M20 10v4"/></svg></button><div class="db" id="dB"></div><div class="ds" id="dSh"><div class="dh"><span>Deva AI</span><div><button class="dc" id="dC" type="button">🔍 Check</button> <button class="dx" id="dX" type="button">✕</button></div></div><div class="dn"><a href="./">🏠 Home</a><a href="lights.html">💡 Lights</a><a href="kharch.html">📒 Kharch</a><a href="meter.html">🧮 Meter</a><a href="notice.html">📢 Notice</a><a href="water.html">💧 Water</a><a href="cctv.html">📹 CCTV</a><a href="vehicle.html">🚗 Vehicle</a><a href="help.html">🛠️ Help</a></div><div id="dSt">बोलने के लिए माइक दबाएं</div><button class="dm" id="dM" type="button">🎤</button><div class="da" id="dA">Auto-Listen: बंद</div></div>`;
document.body.appendChild(w);
const $=i=>document.getElementById(i),F=$('dF'),B=$('dB'),S=$('dSh'),T=$('dSt'),M=$('dM'),A=$('dA');
let dr=0,mv=0,sx=0,sy=0,ox=0,oy=0,au=0,rc=null;
const op=()=>{S.classList.add('on');B.classList.add('on')};
const st=e=>{const r=F.getBoundingClientRect();dr=1;mv=0;sx=e.clientX;sy=e.clientY;ox=r.left;oy=r.top;try{F.setPointerCapture(e.pointerId)}catch{}};
const mo=e=>{if(!dr)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>10||Math.abs(dy)>10)mv=1;if(!mv)return;F.style.left=Math.max(4,Math.min(innerWidth-60,ox+dx))+'px';F.style.top=Math.max(4,Math.min(innerHeight-60,oy+dy))+'px';F.style.right=F.style.bottom='auto'};
const en=e=>{if(!dr)return;dr=0;try{F.releasePointerCapture(e.pointerId)}catch{}if(!mv)op()};
F.addEventListener('pointerdown',st);F.addEventListener('pointermove',mo);F.addEventListener('pointerup',en);F.addEventListener('pointercancel',()=>{dr=0});
const cl=()=>{au=0;A.textContent='Auto-Listen: बंद';S.classList.remove('on');B.classList.remove('on');M.classList.remove('ls');if(rc)try{rc.stop()}catch{}if('speechSynthesis'in window)speechSynthesis.cancel()};
const sp=(t,rs)=>{if(!('speechSynthesis'in window)){if(rs&&au)setTimeout(lm,400);return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='hi-IN';u.rate=.96;u.onend=()=>{if(rs&&au)setTimeout(lm,400)};speechSynthesis.speak(u)};
const syD=async()=>{try{const r=await fetch(`${URL}?action=get&_=${Date.now()}`),d=await r.json();if(d&&typeof d=='object'){localStorage.setItem('dv27',JSON.stringify(d));return d}}catch{}return null};
const ck=async()=>{T.textContent='चेक कर रही हूँ...';if(!navigator.onLine){const m='इंटरनेट बंद है।';T.textContent=m;sp(m,au);return}const d=await syD();if(!d){const m='शीट का डेटा नहीं मिला।';T.textContent=m;sp(m,au);return}const m=d.au==0?'ऑटो लाइट मोड बंद है।':'सब कुछ ठीक चल रहा है।';T.textContent=m;sp(m,au)};
const lm=()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){T.textContent='Chrome इस्तेमाल करें';return}rc=new R;rc.lang='hi-IN';rc.onstart=()=>{M.classList.add('ls');T.textContent='सुन रही हूँ...'};rc.onresult=e=>{const q=e.results[0][0].transcript;/check|status|चेक|स्टेटस/i.test(q)?ck():sq(q)};rc.onerror=()=>{M.classList.remove('ls');if(au&&!speechSynthesis.speaking)setTimeout(lm,800)};rc.onend=()=>M.classList.remove('ls');try{rc.start()}catch{}};
const sq=async q=>{T.textContent='सोच रही हूँ...';try{const p=location.pathname.split('/').pop()||'index.html';const b={action:'ai',q:q,page:p};const r=await fetch(URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b)}),d=await r.json(),m=d.reply||d.error||'जवाब नहीं मिला।';T.textContent=m;sp(m,1);await syD()}catch{const m='कनेक्शन में दिक्कत है।';T.textContent=m;sp(m,1)}};
M.onclick=()=>{if(au){au=0;A.textContent='Auto-Listen: बंद';M.classList.remove('ls');if(rc)try{rc.stop()}catch{}T.textContent='रुक गई हूँ।'}else{au=1;A.textContent='Auto-Listen: चालू';lm()}};
B.onclick=$('dX').onclick=cl;$('dC').onclick=ck;

// Home page par auto Welcome / Good Morning (dv27 ke fl[u.idx] se asli naam)
window.addEventListener('load',()=>{
  const pg=(location.pathname.split('/').pop()||'index.html').toLowerCase();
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
