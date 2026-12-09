var months = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
var isAdmin = false, db = null;
var swState = JSON.parse(localStorage.getItem("dev_sw")) || { motor: false, sw1: false, sw2: false, sw3: false, sw4: false };
var billMonth = localStorage.getItem("dev_m") || "दिसंबर 2026";
var data = JSON.parse(localStorage.getItem("dev_res")) || [
  { flat: "F-01", name: "विष्णु दत्त तिवारी", phone: "9891357562", amt: 591, paid: false },
  { flat: "F-02", name: "बलराम जी (B.S. Chauhan)", phone: "", amt: 482, paid: false },
  { flat: "F-03", name: "अंकुर श्रीवास्तव", phone: "", amt: 482, paid: true },
  { flat: "F-04", name: "सुमित सिंह", phone: "", amt: 482, paid: false },
  { flat: "F-05", name: "अनुज राय", phone: "", amt: 591, paid: false },
  { flat: "F-06", name: "अंकित पांडे", phone: "", amt: 941, paid: false },
  { flat: "F-07", name: "दीक्षित जी", phone: "", amt: 591, paid: false },
  { flat: "F-08", name: "राजेंद्र गोसाई", phone: "", amt: 591, paid: false },
  { flat: "F-09", name: "सचिन ठाकुर", phone: "", amt: 591, paid: false },
  { flat: "F-10", name: "मुकेश रावत", phone: "", amt: 591, paid: false },
  { flat: "F-11", name: "अलीमुद्दीन हुसैन", phone: "", amt: 591, paid: false }
];

try {
  firebase.initializeApp({
    apiKey: "AIzaSyB4am9oHjk-oJIKtHBMMdABcpakYleUZog",
    authDomain: "dev-apartment-noida.firebaseapp.com",
    databaseURL: "https://dev-apartment-noida-default-rtdb.firebaseio.com",
    projectId: "dev-apartment-noida"
  });
  db = firebase.database();
  db.ref("switches").on("value", function(s) {
    if (s.val()) { swState = s.val(); localStorage.setItem("dev_sw", JSON.stringify(swState)); drawSwitches(); }
  });
  db.ref("billing").on("value", function(s) {
    var v = s.val();
    if (v && Array.isArray(v.residents)) data = v.residents;
    if (v && v.month) billMonth = v.month;
    drawList();
  });
} catch (e) {}

function updateTime() {
  var d = new Date(), day = d.getDate(), m = months[d.getMonth()];
  document.getElementById("clockTime").innerText = d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).toUpperCase();
  document.getElementById("clockDate").innerText = day + " " + m + " " + d.getFullYear();
  document.getElementById("alertBox").innerHTML = (day >= 1 && day <= 10)
    ? "🔔 <b>मेंटेनेंस अलर्ट (1–10 तारीख़):</b> आज " + day + " " + m + " है। कृपया 10 तारीख़ तक बिल जमा करें।"
    : "⚠️ <b>बकाया सूचना:</b> आज " + day + " " + m + " है। बकाया निवासी शीघ्र भुगतान करें।";
}
setInterval(updateTime, 1000); updateTime();

function showTab(id, btn) {
  document.querySelectorAll(".panel").forEach(function(p) { p.classList.remove("active"); });
  document.querySelectorAll(".tab-btn").forEach(function(b) { b.classList.remove("active"); });
  document.getElementById(id).classList.add("active"); btn.classList.add("active");
}

function togglePin() {
  if (isAdmin) {
    isAdmin = false; document.getElementById("adminBtn").innerText = "🔒 Admin";
    document.getElementById("lockStatus").innerText = "👁️ View Only (PIN: 4427)";
    document.getElementById("adminTools").style.display = "none"; drawList(); return;
  }
  var box = document.getElementById("pinBox");
  box.style.display = (box.style.display === "flex") ? "none" : "flex";
}

function checkPin() {
  if (document.getElementById("pinInput").value.trim() === "4427") {
    isAdmin = true; document.getElementById("pinBox").style.display = "none";
    document.getElementById("adminBtn").innerText = "🔓 Logout";
    document.getElementById("lockStatus").innerText = "✅ Admin Unlocked";
    document.getElementById("adminTools").style.display = "flex"; drawList();
  } else { alert("गलत PIN! 4427 डालें।"); }
}

function toggleSw(key) {
  if (!isAdmin) { alert("स्विच चलाने के लिए पहले ऊपर Admin दबाकर PIN (4427) डालें।"); togglePin(); return; }
  swState[key] = !swState[key];
  localStorage.setItem("dev_sw", JSON.stringify(swState));
  if (db) db.ref("switches").set(swState);
  drawSwitches();
  fetch("https://dev-apartment-bridge.onrender.com/toggle", {
    method: "POST", mode: "no-cors", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ deviceId: key, state: swState[key] })
  }).catch(function() {});
}

function drawSwitches() {
  var mBtn = document.getElementById("motorBtn"), mTxt = document.getElementById("motorTxt");
  mBtn.innerText = swState.motor ? "ON" : "OFF";
  mBtn.className = swState.motor ? "toggle-pill on" : "toggle-pill";
  mTxt.innerText = swState.motor ? "स्थिति: चालू (ON)" : "स्थिति: बंद (OFF)";
  mTxt.style.color = swState.motor ? "#059669" : "#4b5563";
  ["sw1", "sw2", "sw3", "sw4"].forEach(function(k) {
    var b = document.getElementById(k + "Btn"), t = document.getElementById(k + "Txt");
    b.className = swState[k] ? "sw-btn on" : "sw-btn";
    t.innerText = swState[k] ? "● चालू (ON)" : "● बंद (OFF)";
    t.style.color = swState[k] ? "#059669" : "#6b7280";
  });
}

function saveAll() {
  localStorage.setItem("dev_res", JSON.stringify(data)); localStorage.setItem("dev_m", billMonth);
  if (db) db.ref("billing").set({ month: billMonth, residents: data });
}
function toggleStatus(idx) { data[idx].paid = !data[idx].paid; saveAll(); drawList(); }

function editItem(idx) {
  var r = data[idx];
  var n = prompt("निवासी का नाम:", r.name); if (n === null) return;
  var a = prompt("बिल राशि (₹):", r.amt); if (a === null) return;
  var p = prompt("WhatsApp नंबर:", r.phone || ""); if (p === null) return;
  data[idx] = { flat: r.flat, name: n.trim() || r.name, amt: parseFloat(a) || 0, phone: p.replace(/\D/g, "").slice(-10), paid: r.paid };
  saveAll(); drawList();
}

function splitAll() {
  var t = parseFloat(prompt("कुल खर्च (₹) लिखें:", "3200")); if (!t || t <= 0) return;
  var per = Math.ceil(t / data.length);
  if (confirm("हर निवासी के लिए ₹" + per + " सेट करें?")) { data.forEach(function(r) { r.amt = per; }); saveAll(); drawList(); }
}

function newMonth() {
  var d = new Date(), m = prompt("नए महीने का नाम:", months[d.getMonth()] + " " + d.getFullYear());
  if (m && confirm(m + " के लिए सभी को बकाया (Pending) करें?")) { billMonth = m.trim(); data.forEach(function(r) { r.paid = false; }); saveAll(); drawList(); }
}

function calcBill() {
  var n = document.getElementById("calcSelect").value, p = parseFloat(document.getElementById("prevR").value) || 0;
  var c = parseFloat(document.getElementById("currR").value) || 0, r = parseFloat(document.getElementById("rateR").value) || 0;
  var f = parseFloat(document.getElementById("fixR").value) || 0;
  if (c < p) { alert("वर्तमान रीडिंग कम नहीं हो सकती!"); return; }
  var u = c - p, tot = (u * r) + f, out = document.getElementById("calcOut");
  out.style.display = "block";
  out.innerHTML = "<b>निवासी:</b> " + n + "<br><b>खपत:</b> " + u + " यूनिट<br><b>कुल राशि:</b> <span style='color:#1d4ed8;font-size:1.1rem;font-weight:800;'>₹" + tot + "</span>";
}

function drawList() {
  document.getElementById("monthLabel").innerText = billMonth;
  var list = document.getElementById("resList"), sel = document.getElementById("calcSelect");
  list.innerHTML = ""; sel.innerHTML = "";
  var tot = 0, pd = 0;
  data.forEach(function(r, i) {
    tot += r.amt; if (r.paid) pd += r.amt;
    sel.innerHTML += "<option value='" + r.name + "'>" + (i + 1) + ". " + r.name + "</option>";
    var upi = "upi://pay?pa=9891357562@ptsbi&pn=Vishnu%20Datt%20Tiwari&am=" + r.amt + "&cu=INR";
    var msg = encodeURIComponent("नमस्ते " + r.name + ",\nदेवा अपार्टमेंट का *" + billMonth + "* का मेंटेनेंस बिल *₹" + r.amt + "* है।\nUPI: 9891357562@ptsbi (विष्णु दत्त तिवारी - 9891357562)");
    var wa = r.phone ? "https://wa.me/91" + r.phone + "?text=" + msg : "https://wa.me/?text=" + msg;
    var adm = isAdmin ? "<button type='button' onclick='toggleStatus(" + i + ")' class='action-btn' style='background:#374151;color:#fff;'>" + (r.paid ? "Unpaid" : "Paid") + "</button> <button type='button' onclick='editItem(" + i + ")' class='action-btn' style='background:#f59e0b;color:#fff;'>✏️</button>" : "";
    list.innerHTML += "<div class='res-item " + (r.paid ? "paid" : "") + "'><div><span class='badge b-flat'>" + r.flat + "</span> <b>" + r.name + "</b><div style='margin-top:4px;'><b>₹" + r.amt + "</b> <span class='badge " + (r.paid ? "b-paid" : "b-due") + "'>" + (r.paid ? "✅ जमा" : "⏳ बकाया") + "</span></div></div><div style='display:flex;gap:5px;flex-wrap:wrap;'>" + (!r.paid ? "<a href='" + upi + "' class='action-btn' style='background:#1d4ed8;color:#fff;'>Pay ₹" + r.amt + "</a>" : "") + "<a href='" + wa + "' target='_blank' class='action-btn' style='background:#16a34a;color:#fff;'>WhatsApp</a>" + adm + "</div></div>";
  });
  document.getElementById("sumTotal").innerText = "₹" + tot;
  document.getElementById("sumPaid").innerText = "₹" + pd;
  document.getElementById("sumDue").innerText = "₹" + (tot - pd);
}

drawSwitches(); drawList();
                                              
