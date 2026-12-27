(function () {
  if (document.getElementById('devaSheet')) return;

  const DEVA_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxWY8hN8hjMQFoh_bIir_4d9j2I5y_j1pA1IPzjqYrn-K0zScyLyAlLoeIemYZ9V6oKSA/exec';

  const style = document.createElement('style');
  style.textContent = `
    .deva-fab {
      position: fixed;
      right: 18px;
      bottom: 18px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      border: 2px solid rgba(56, 189, 248, 0.65);
      background: linear-gradient(135deg, #0f172a, #1d4ed8, #06b6d4);
      box-shadow: 0 8px 25px rgba(14, 165, 233, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: grab;
      z-index: 9998;
      touch-action: none;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
    }
    .deva-fab:active { cursor: grabbing; transform: scale(0.94); }
    .deva-fab svg { width: 30px; height: 30px; pointer-events: none; }

    .deva-backdrop {
      position: fixed; inset: 0; background: rgba(2, 6, 23, 0.45);
      backdrop-filter: blur(2px); opacity: 0; pointer-events: none;
      transition: opacity 0.25s ease; z-index: 9999;
    }
    .deva-backdrop.open { opacity: 1; pointer-events: auto; }

    .deva-sheet {
      position: fixed; left: 0; right: 0; bottom: 0;
      background: linear-gradient(180deg, rgba(30, 41, 59, 0.96), rgba(2, 6, 23, 0.98));
      backdrop-filter: blur(14px); border-top: 1px solid rgba(56, 189, 248, 0.35);
      border-radius: 24px 24px 0 0; padding: 12px 18px 26px; color: #f8fafc;
      font-family: system-ui, -apple-system, sans-serif; text-align: center;
      box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.5); transform: translateY(105%);
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1); z-index: 10000;
    }
    .deva-sheet.open { transform: translateY(0); }
    .deva-handle { width: 42px; height: 4px; border-radius: 99px; background: rgba(148, 163, 184, 0.45); margin: 0 auto 12px; }
    .deva-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .deva-brand { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 700; color: #38bdf8; }
    .deva-brand svg { width: 22px; height: 22px; }
    .deva-actions { display: flex; align-items: center; gap: 8px; }
    .deva-chk { background: rgba(56, 189, 248, 0.14); color: #7dd3fc; border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 99px; padding: 5px 10px; font-size: 11.5px; font-weight: 600; cursor: pointer; }
    .deva-close { width: 30px; height: 30px; border-radius: 50%; border: none; background: rgba(255, 255, 255, 0.1); color: #e2e8f0; font-size: 16px; cursor: pointer; }
    #devaStatus { font-size: 14px; color: #e2e8f0; min-height: 42px; line-height: 1.4; margin: 6px 0 18px; padding: 0 6px; }
    .deva-mic-wrap { position: relative; display: inline-flex; align-items: center; justify-content: center; }
    .deva-ring { position: absolute; width: 78px; height: 78px; border-radius: 50%; background: rgba(56, 189, 248, 0.25); opacity: 0; pointer-events: none; }
    .deva-mic-wrap.listening .deva-ring { animation: devaPulse 1.3s infinite ease-out; background: rgba(244, 63, 94, 0.35); }
    @keyframes devaPulse { 0% { transform: scale(1); opacity: 0.85; } 100% { transform: scale(1.75); opacity: 0; } }
    .deva-mic-btn { position: relative; z-index: 2; width: 74px; height: 74px; border-radius: 50%; border: none; background: linear-gradient(145deg, #2563eb, #0ea5e9); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 8px 24px rgba(14, 165, 233, 0.45); -webkit-tap-highlight-color: transparent; }
    .deva-mic-wrap.listening .deva-mic-btn { background: linear-gradient(145deg, #e11d48, #f97316); box-shadow: 0 8px 26px rgba(244, 63, 94, 0.55); }
    .deva-mic-btn svg { width: 32px; height: 32px; }
    .deva-auto-tag { margin-top: 10px; font-size: 11px; color: #94a3b8; }
    @media print { .deva-fab, .deva-sheet, .deva-backdrop { display: none !important; } }
  `;
  document.head.appendChild(style);

  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <button class="deva-fab" id="devaFab" aria-label="Deva AI kholein">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round">
        <path d="M12 3v18M8 7v10M16 7v10M4 10v4M20 10v4"/>
      </svg>
    </button>
    <div id="devaBackdrop" class="deva-backdrop"></div>
    <div id="devaSheet" class="deva-sheet">
      <div class="deva-handle"></div>
      <div class="deva-head">
        <div class="deva-brand">
          <svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round">
            <path d="M12 3v18M8 7v10M16 7v10M4 10v4M20 10v4"/>
          </svg>
          Deva AI
        </div>
        <div class="deva-actions">
          <button class="deva-chk" id="devaChkBtn">🔍 Check</button>
          <button class="deva-close" id="devaCloseBtn">✕</button>
        </div>
      </div>
      <div id="devaStatus">Bolne ke liye Mic dabayein</div>
      <div id="devaMicWrap" class="deva-mic-wrap">
        <div class="deva-ring"></div>
        <button class="deva-mic-btn" id="devaMicBtn" aria-label="Bolna shuru karein">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="2" width="6" height="11" rx="3"/>
            <path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/>
          </svg>
        </button>
      </div>
      <div id="devaAutoTag" class="deva-auto-tag">Auto-Listen: Band</div>
    </div>
  `;
  document.body.appendChild(wrap);

  const fab = document.getElementById('devaFab');
  const devaSheet = document.getElementById('devaSheet');
  const devaBackdrop = document.getElementById('devaBackdrop');
  const devaStatus = document.getElementById('devaStatus');
  const devaMicWrap = document.getElementById('devaMicWrap');
  const devaAutoTag = document.getElementById('devaAutoTag');

  // --- Drag / Move karne ka logic ---
  let isDragging = false, moved = false, startX = 0, startY = 0, origX = 0, origY = 0;

  const onStart = (e) => {
    const p = e.touches ? e.touches[0] : e;
    const rect = fab.getBoundingClientRect();
    isDragging = true; moved = false;
    startX = p.clientX; startY = p.clientY;
    origX = rect.left; origY = rect.top;
  };
  const onMove = (e) => {
    if (!isDragging) return;
    const p = e.touches ? e.touches[0] : e;
    const dx = p.clientX - startX, dy = p.clientY - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
    if (!moved) return;
    const x = Math.max(4, Math.min(window.innerWidth - fab.offsetWidth - 4, origX + dx));
    const y = Math.max(4, Math.min(window.innerHeight - fab.offsetHeight - 4, origY + dy));
    fab.style.left = x + 'px';
    fab.style.top = y + 'px';
    fab.style.right = 'auto';
    fab.style.bottom = 'auto';
    if (e.cancelable) e.preventDefault();
  };
  const onEnd = () => {
    isDragging = false;
    if (!moved) openDevaAI();
  };

  fab.addEventListener('touchstart', onStart, { passive: true });
  fab.addEventListener('touchmove', onMove, { passive: false });
  fab.addEventListener('touchend', onEnd);
  fab.addEventListener('mousedown', onStart);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onEnd);

  let devaAutoMode = false, devaRecognition = null;
  function openDevaAI() { devaSheet.classList.add('open'); devaBackdrop.classList.add('open'); }
  function closeDevaAI() {
    devaAutoMode = false; devaAutoTag.textContent = 'Auto-Listen: Band';
    devaSheet.classList.remove('open'); devaBackdrop.classList.remove('open');
    devaMicWrap.classList.remove('listening');
    if (devaRecognition) try { devaRecognition.stop(); } catch (e) {}
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }
  function devaSpeak(text, resumeAfter = false) {
    if (!('speechSynthesis' in window)) { if (resumeAfter && devaAutoMode) setTimeout(devaStartMic, 400); return; }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'hi-IN'; utter.rate = 0.96;
    utter.onend = () => { if (resumeAfter && devaAutoMode) setTimeout(devaStartMic, 400); };
    window.speechSynthesis.speak(utter);
  }
  async function devaSyncData() {
    try {
      const res = await fetch(`${DEVA_SCRIPT_URL}?action=get&_=${Date.now()}`);
      const d = await res.json();
      if (d && typeof d === 'object') { localStorage.setItem('dv27', JSON.stringify(d)); return d; }
    } catch (e) {}
    return null;
  }
  async function devaSystemCheck() {
    devaStatus.textContent = 'System check kar rahi hoon...';
    if (!navigator.onLine) { const msg = 'Internet band hai. Kripya mobile data ya Wi-Fi chalu karein.'; devaStatus.textContent = msg; devaSpeak(msg, devaAutoMode); return; }
    try {
      const d = await devaSyncData();
      if (!d) { const msg = 'Google Sheet se data nahi mil raha.'; devaStatus.textContent = msg; devaSpeak(msg, devaAutoMode); return; }
      const issues = [];
      if (d.au === 0) issues.push('Auto light mode abhi band hai');
      if (d.sw) { const stuck = Object.keys(d.sw).filter(k => d.sw[k] && d.sw[k].manOff); if (stuck.length) issues.push(`${stuck.length} switch haath se band hone ki wajah se auto par ruke hain`); }
      const msg = issues.length === 0 ? 'Sab kuch bilkul theek chal raha hai. Google Sheet connected hai.' : 'Google Sheet connected hai, lekin: ' + issues.join(', aur ') + '.';
      devaStatus.textContent = msg; devaSpeak(msg, devaAutoMode);
    } catch (err) { const msg = 'Backend se connection fail ho gaya hai.'; devaStatus.textContent = msg; devaSpeak(msg, devaAutoMode); }
  }
  function devaToggleListen() {
    if (devaAutoMode) {
      devaAutoMode = false; devaAutoTag.textContent = 'Auto-Listen: Band'; devaMicWrap.classList.remove('listening');
      if (devaRecognition) try { devaRecognition.stop(); } catch (e) {}
      devaStatus.textContent = 'Ruk gayi hoon. Dobara bolne ke liye mic dabayein.';
    } else { devaAutoMode = true; devaAutoTag.textContent = 'Auto-Listen: Chalu'; devaStartMic(); }
  }
  function devaStartMic() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { devaStatus.textContent = 'Chrome browser use karein'; return; }
    devaRecognition = new SpeechRecognition(); devaRecognition.lang = 'hi-IN'; devaRecognition.interimResults = false;
    devaRecognition.onstart = () => { devaMicWrap.classList.add('listening'); devaStatus.textContent = 'Sun rahi hoon...'; };
    devaRecognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (/check|gadbad|kharabi|problem|status/i.test(transcript)) devaSystemCheck();
      else devaSendQuestion(transcript);
    };
    devaRecognition.onerror = () => { devaMicWrap.classList.remove('listening'); if (devaAutoMode && !window.speechSynthesis.speaking) setTimeout(devaStartMic, 800); };
    devaRecognition.onend = () => { devaMicWrap.classList.remove('listening'); };
    try { devaRecognition.start(); } catch (e) {}
  }
  async function devaSendQuestion(question) {
    devaStatus.textContent = 'Kaam kar rahi hoon...';
    try {
      const url = `${DEVA_SCRIPT_URL}?action=ai&q=${encodeURIComponent(question)}&_=${Date.now()}`;
      const res = await fetch(url); const data = await res.json();
      const reply = data.reply || 'Jawab nahi mila. Shayad AI backend mein error hai.';
      devaStatus.textContent = reply; devaSpeak(reply, true); await devaSyncData();
    } catch (err) { const msg = 'Connection error: Backend se jawab nahi aa raha hai.'; devaStatus.textContent = msg; devaSpeak(msg, true); }
  }

  devaBackdrop.onclick = closeDevaAI;
  document.getElementById('devaCloseBtn').onclick = closeDevaAI;
  document.getElementById('devaChkBtn').onclick = devaSystemCheck;
  document.getElementById('devaMicBtn').onclick = devaToggleListen;
})();
