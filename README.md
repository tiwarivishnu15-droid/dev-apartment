<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>देवा अपार्टमेंट | सेक्टर 49, नोएडा</title>
<style>
*{box-sizing:border-box;font-family:system-ui,-apple-system,sans-serif}
body{margin:0;background:#f1f5f9;color:#0f172a;padding-bottom:30px}
.hero{background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;padding:16px;border-radius:0 0 22px 22px}
.wrap{max-width:640px;margin:0 auto}
.row{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.btn{padding:8px 12px;border-radius:10px;border:none;font-weight:700;font-size:.8rem;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:4px}
.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:12px;text-align:center}
.stat{background:rgba(255,255,255,.12);padding:9px 8px;border-radius:12px}
.box{background:#fff;border-radius:16px;padding:14px;margin:10px 12px;box-shadow:0 2px 8px rgba(0,0,0,.06)}
.tabs{display:flex;gap:6px;margin:10px 12px;overflow-x:auto}
.tab{background:#fff;border:1px solid #cbd5e1;padding:9px 12px;border-radius:10px;font-weight:700;font-size:.8rem;white-space:nowrap;cursor:pointer}
.tab.active{background:#0f172a;color:#fff;border-color:#0f172a}
.panel{display:none}.panel.active{display:block}
.kpi{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;text-align:center}
.kpi div{background:#f8fafc;padding:8px;border-radius:10px;border:1px solid #e2e8f0}
.item{border:1px solid #e2e8f0;border-radius:12px;padding:10px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.item.paid{background:#f0fdf4;border-color:#bbf7d0}
.call{width:28px;height:28px;border-radius:50%;background:#dbeafe;color:#1d4ed8;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;border:none;cursor:pointer;margin-left:5px}
input,select{width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:9px;margin:4px 0 10px;font-size:.9rem}
</style>
</head>
<body>
<div class="hero"><div class="wrap">
  <div class="row">
    <div><h2 style="margin:0;font-size:1.2rem">🏢 देवा अपार्टमेंट</h2><small style="color:#cbd5e1">हनुमान विहार, सेक्टर 49, नोएडा (11 फ्लैट्स)</small></div>
    <div><a href="tel:+919891357562" class="btn" style="background:#10b981;color:#fff">📞 कॉल</a> <button type="button" id="admBtn" class="btn" style="background:#fbbf24;color:#111" onclick="togglePin()">🔒 Admin</button></div>
  </div>
  <div id="pinBox" style="display:none;margin-top:10px;gap:6px"><input type="tel" id="pinIn" maxlength="4" placeholder="PIN (4427)" style="margin:0;text-align:center"><button type="button" class="btn" style="background:#10b981;color:#fff" onclick="checkPin()">Unlock</button></div>
  <div class="stats">
    <div class="stat"><small style="color:#93c5fd">🕒 लाइव समय</small><div id="clk" style="font-weight:800;font-size:1.05rem">--:--</div><small id="dt">--</small></div>
    <div class="stat"><small style="color:#7dd3fc">🌡️ नोएडा मौसम</small><div id="tmp" style="font-weight:800;font-size:1.05rem">--°C</div><small id="wdesc">तापमान</small></div>
  </div>
</div></div>

<div class="wrap">
  <div id="mAlert" class="box" style="background:#fef3c7;color:#78350f;font-size:.82rem;font-weight:700"></div>

  <div class="tabs">
    <button type="button" class="tab active" onclick="tab('p1',this)">🧾 बिल (11)</button>
    <button type="button" class="tab" onclick="tab('p2',this)">📒 खर्च व नोटिस</button>
    <button type="button" class="tab" onclick="tab('p3',this)">🧮 कैलकुलेटर</button>
    <button type="button" class="tab" onclick="tab('p4',this)">📞 UPI व संपर्क</button>
  </div>

  <div id="p1" class="box panel active">
    <div class="row" style="margin-bottom:10px">
      <div><strong id="mLbl">दिसंबर 2026</strong> • <small id="stLbl" style="color:#b45309;font-weight:700">👁️ View Only</small></div>
      <div id="admTools" style="display:none;gap:5px"><button type="button" class="btn" style="background:#059669;color:#fff" onclick="splitAll()">⚙️ बराबर बाँटें</button><button type="button" class="btn" style="background:#d97706;color:#fff" onclick="newMonth()">🔄 नया माह</button></div>
    </div>
    <div class="kpi"><div><small>कुल बिल</small><b id="sTot">₹0</b></div><div><small>जमा</small><b id="sPd" style="color:#059669">₹0</b></div><div><small>बकाया</small><b id="sDu" style="color:#e11d48">₹0</b></div></div>
    <div id="list"></div>
  </div>

  <div id="p2" class="box panel">
    <div class="row"><strong>📢 नोटिस:</strong><button type="button" id="nBtn" class="btn" style="display:none;background:#fbbf24" onclick="editNotice()">✏️</button></div>
    <p id="nTxt" style="font-size:.85rem;margin:4px 0 12px"></p>
    <div id="expAddBox" style="display:none;background:#f8fafc;padding:10px;border-radius:10px;margin-bottom:10px">
      <input type="text" id="eTitle" placeholder="खर्च का नाम (जैसे: बिजली बिल / सफ़ाई)">
      <input type="number" id="eAmt" placeholder="राशि (₹)">
      <button type="button" class="btn" style="background:#2563eb;color:#fff;width:100%;justify-content:center" onclick="addExp()">➕ खर्च जोड़ें</button>
    </div>
    <div class="row" style="margin-bottom:8px"><strong>📒 मासिक खर्च खाता</strong><b id="eTot" style="color:#e11d48">कुल: ₹0</b></div>
    <div id="eList"></div>
  </div>

  <div id="p3" class="box panel">
    <strong>🧮 मीटर रीडिंग कैलकुलेटर</strong>
    <select id="cSel"></select>
    <input type="number" id="r1" placeholder="पिछली रीडिंग">
    <input type="number" id="r2" placeholder="वर्तमान रीडिंग">
    <input type="number" id="rt" value="10" placeholder="दर (₹/यूनिट)">
    <input type="number" id="fx" value="200" placeholder="फिक्स चार्ज (₹)">
    <button type="button" class="btn" style="background:#2563eb;color:#fff;width:100%;justify-content:center" onclick="calc()">कैलकुलेट करें</button>
    <div id="cOut" style="display:none;margin-top:10px;padding:10px;background:#eff6ff;border-radius:10px"></div>
  </div>

  <div id="p4" class="box panel">
    <strong>विष्णु दत्त तिवारी (मेंटेनेंस व्यवस्थापक)</strong>
    <p style="font-size:.85rem">📞 <a href="tel:+919891357562">9891357562</a> • 💳 <b>9891357562@ptsbi</b></p>
    <a href="upi://pay?pa=9891357562@ptsbi&pn=Vishnu%20Datt%20Tiwari&cu=INR" class="btn" style="background:#059669;color:#fff">💸 Direct UPI Pay</a>
    <div style="text-align:center;margin-top:12px"><img src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=upi%3A%2F%2Fpay%3Fpa%3D9891357562%40ptsbi%26pn%3DVishnu%2520Datt%2520Tiwari%26cu%3DINR" alt="QR"></div>
  </div>
</div>

<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"></script>
<script>
var M=["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"],adm=false,db=null;
var bm=localStorage.getItem("dev_m")||"दिसंबर 2026",nt=localStorage.getItem("dev_notice")||"कृपया 10 तारीख़ तक मेंटेनेंस शुल्क जमा करें।";
var ex=JSON.parse(localStorage.getItem("dev_exp"))||[{title:"सफ़ाई व कॉमन खर्च",amt:1500,date:"01 दिसंबर"}];
var dt=JSON.parse(localStorage.getItem("dev_res"))||[
{flat:"F-01",name:"विष्णु दत्त तिवारी",phone:"9891357562",amt:591,paid:false},
{flat:"F-02",name:"बलराम जी (B.S. Chauhan)",phone:"",amt:482,paid:false},
{flat:"F-03",name:"अंकुर श्रीवास्तव",phone:"",amt:482,paid:true},
{flat:"F-04",name:"सुमित सिंह",phone:"",amt:482,paid:false},
{flat:"F-05",name:"पाल जी",phone:"",amt:591,paid:false},
{flat:"F-06",name:"अंकित पांडे",phone:"",amt:941,paid:false},
{flat:"F-07",name:"दीक्षित जी",phone:"",amt:591,paid:false},
{flat:"F-08",name:"राजेंद्र गोसाई",phone:"",amt:591,paid:false},
{flat:"F-09",name:"सचिन ठाकुर",phone:"",amt:591,paid:false},
{flat:"F-10",name:"मुकेश रावत",phone:"",amt:591,paid:false},
{flat:"F-11",name:"अलीमुद्दीन हुसैन",phone:"",amt:591,paid:false}
];
fetch("https://api.open-meteo.com/v1/forecast?latitude=28.57&longitude=77.37&current_weather=true").then(function(r){return r.json();}).then(function(w){if(w&&w.current_weather){var t=Math.round(w.current_weather.temperature);document.getElementById("tmp").innerText=t+"°C";document.getElementById("wdesc").innerText=t<=16?"❄️ ठंड":"🌤️ सामान्य";}}).catch(function(){});
try{firebase.initializeApp({apiKey:"AIzaSyB4am9oHjk-oJIKtHBMMdABcpakYleUZog",authDomain:"dev-apartment-noida.firebaseapp.com",projectId:"dev-apartment-noida"});db=firebase.firestore();db.collection("apartment_controls").doc("billing_data").onSnapshot(function(d){if(d.exists){var v=d.data();if(v.residents)dt=v.residents;if(v.month)bm=v.month;if(v.notice)nt=v.notice;if(v.expenses)ex=v.expenses;render();}});}catch(e){}
function save(){localStorage.setItem("dev_res",JSON.stringify(dt));localStorage.setItem("dev_m",bm);localStorage.setItem("dev_notice",nt);localStorage.setItem("dev_exp",JSON.stringify(ex));if(db)db.collection("apartment_controls").doc("billing_data").set({month:bm,notice:nt,residents:dt,expenses:ex},{merge:true});}
function tick(){var d=new Date(),day=d.getDate();document.getElementById("clk").innerText=d.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",hour12:true}).toUpperCase();document.getElementById("dt").innerText=day+" "+M[d.getMonth()];document.getElementById("mAlert").innerText=day<=10?"🔔 1–10 तारीख़ अलर्ट: कृपया 10 तारीख़ तक बिल जमा करें।":"⚠️ आज "+day+" "+M[d.getMonth()]+" है। बकाया निवासी शीघ्र जमा करें।";}
setInterval(tick,1000);tick();
function tab(id,b){document.querySelectorAll(".panel").forEach(function(p){p.classList.remove("active");});document.querySelectorAll(".tab").forEach(function(x){x.classList.remove("active");});document.getElementById(id).classList.add("active");b.classList.add("active");}
function togglePin(){if(adm){adm=false;document.getElementById("admBtn").innerText="🔒 Admin";document.getElementById("stLbl").innerText="👁️ View Only";["admTools","nBtn","expAddBox"].forEach(function(i){document.getElementById(i).style.display="none";});render();return;}var b=document.getElementById("pinBox");b.style.display=b.style.display==="flex"?"none":"flex";}
function checkPin(){if(document.getElementById("pinIn").value.trim()==="4427"){adm=true;document.getElementById("pinBox").style.display="none";document.getElementById("admBtn").innerText="🔓 Logout";document.getElementById("stLbl").innerText="✅ Admin";document.getElementById("admTools").style.display="flex";document.getElementById("nBtn").style.display="inline-flex";document.getElementById("expAddBox").style.display="block";render();}else{alert("गलत PIN! 4427 डालें।");}}
function addExp(){var t=document.getElementById("eTitle").value.trim(),a=parseFloat(document.getElementById("eAmt").value)||0;if(!t||a<=0)return alert("नाम व राशि लिखें");var d=new Date();ex.unshift({title:t,amt:a,date:d.getDate()+" "+M[d.getMonth()]});document.getElementById("eTitle").value="";document.getElementById("eAmt").value="";save();render();}
function delExp(i){if(confirm("हटाएं?")){ex.splice(i,1);save();render();}}
function editNotice(){var n=prompt("नोटिस:",nt);if(n){nt=n.trim();save();render();}}
function addPh(i){var p=prompt(dt[i].name+" का मोबाइल नंबर:");if(!p)return;var c=p.replace(/\D/g,"").slice(-10);if(c.length<10)return alert("10 अंक डालें");dt[i].phone=c;save();render();location.href="tel:+91"+c;}
function togSt(i){dt[i].paid=!dt[i].paid;save();render();}
function edIt(i){var r=dt[i],n=prompt("नाम:",r.name);if(n===null)return;var a=prompt("राशि:",r.amt);if(a===null)return;var p=prompt("मोबाइल:",r.phone||"");if(p===null)return;dt[i]={flat:r.flat,name:n.trim()||r.name,amt:parseFloat(a)||0,phone:p.replace(/\D/g,"").slice(-10),paid:r.paid};save();render();}
function splitAll(){var t=parseFloat(prompt("कुल खर्च (₹):","3200"));if(!t||t<=0)return;var per=Math.ceil(t/dt.length);if(confirm("प्रति फ्लैट ₹"+per+" सेट करें?")){dt.forEach(function(r){r.amt=per;});save();render();}}
function newMonth(){var d=new Date(),m=prompt("नया महीना:",M[d.getMonth()]+" "+d.getFullYear());if(m&&confirm(m+" शुरू करें?")){bm=m.trim();dt.forEach(function(r){r.paid=false;});save();render();}}
function calc(){var u=(parseFloat(document.getElementById("r2").value)||0)-(parseFloat(document.getElementById("r1").value)||0),tot=(u*(parseFloat(document.getElementById("rt").value)||0))+(parseFloat(document.getElementById("fx").value)||0),o=document.getElementById("cOut");if(u<0)return alert("रीडिंग गलत है");o.style.display="block";o.innerHTML="खपत: <b>"+u+" यूनिट</b> • कुल राशि: <b>₹"+tot+"</b>";}
function render(){
  document.getElementById("nTxt").innerText=nt;document.getElementById("mLbl").innerText=bm;
  var eb=document.getElementById("eList"),et=0;eb.innerHTML="";ex.forEach(function(e,i){et+=e.amt;eb.innerHTML+="<div class='item'><div><b>"+e.title+"</b><br><small>"+e.date+"</small></div><div><b>₹"+e.amt+"</b>"+(adm?" <button class='btn' style='background:#e11d48;color:#fff;padding:2px 7px' onclick='delExp("+i+")'>✕</button>":"")+"</div></div>";});document.getElementById("eTot").innerText="कुल: ₹"+et;
  var lb=document.getElementById("list"),slc=document.getElementById("cSel"),tot=0,pd=0;lb.innerHTML="";slc.innerHTML="";
  dt.forEach(function(r,i){tot+=r.amt;if(r.paid)pd+=r.amt;slc.innerHTML+="<option>"+r.name+"</option>";var upi="upi://pay?pa=9891357562@ptsbi&pn=Vishnu%20Datt%20Tiwari&am="+r.amt+"&cu=INR",msg=encodeURIComponent("नमस्ते "+r.name+", देवा अपार्टमेंट का "+bm+" का बिल ₹"+r.amt+" है। UPI: 9891357562@ptsbi"),wurl=r.phone?"https://wa.me/91"+r.phone+"?text="+msg:"https://wa.me/?text="+msg,cl=r.phone?"<a href='tel:+91"+r.phone+"' class='call'>📞</a>":"<button type='button' class='call' style='background:#f1f5f9;color:#64748b' onclick='addPh("+i+")'>📞</button>",ad=adm?" <button class='btn' style='background:#334155;color:#fff' onclick='togSt("+i+")'>"+(r.paid?"Unpaid":"Paid")+"</button> <button class='btn' style='background:#f59e0b' onclick='edIt("+i+")'>✏️</button>":"";lb.innerHTML+="<div class='item "+(r.paid?"paid":"")+"'><div><b style='background:#1e293b;color:#fff;padding:2px 6px;border-radius:5px;font-size:.72rem'>"+r.flat+"</b> <b>"+r.name+"</b>"+cl+"<div style='margin-top:4px'><b>₹"+r.amt+"</b> <small style='font-weight:700;color:"+(r.paid?"#166534":"#991b1b")+"'>"+(r.paid?"✅ जमा":"⏳ बकाया")+"</small></div></div><div>"+(!r.paid?"<a href='"+upi+"' class='btn' style='background:#2563eb;color:#fff'>Pay ₹"+r.amt+"</a> ":"")+"<a href='"+wurl+"' target='_blank' class='btn' style='background:#16a34a;color:#fff'>WhatsApp</a>"+ad+"</div></div>";});
  document.getElementById("sTot").innerText="₹"+tot;document.getElementById("sPd").innerText="₹"+pd;document.getElementById("sDu").innerText="₹"+(tot-pd);
}
render();
</script>
</body>
</html>
