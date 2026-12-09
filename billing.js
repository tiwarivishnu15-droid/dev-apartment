function showTab(id, btn) {
  document.querySelectorAll(".panel").forEach(function(p) { p.classList.remove("active"); });
  document.querySelectorAll(".nav-tab").forEach(function(b) { b.classList.remove("active"); });
  document.getElementById(id).classList.add("active"); btn.classList.add("active");
}
function togglePin() {
  if (isAdmin) {
    isAdmin = false; document.getElementById("adminBtn").innerText = "🔒 Admin"; document.getElementById("lockStatus").innerText = "👁️ View Only";
    ["adminTools", "editNoticeBtn", "editSolarBtn", "editTyoharBtn", "toggleRedWarnBtn"].forEach(function(id) { document.getElementById(id).style.display = "none"; });
    drawList(); drawExpenses(); return;
  }
  var box = document.getElementById("pinBox"); box.style.display = (box.style.display === "flex") ? "none" : "flex";
}
function checkPin() {
  if (document.getElementById("pinInput").value.trim() === "4427") {
    isAdmin = true; document.getElementById("pinBox").style.display = "none"; document.getElementById("adminBtn").innerText = "🔓 Logout";
    document.getElementById("lockStatus").innerText = "✅ Admin Unlocked"; document.getElementById("adminTools").style.display = "flex";
    ["editNoticeBtn", "editSolarBtn", "editTyoharBtn", "toggleRedWarnBtn"].forEach(function(id) { document.getElementById(id).style.display = "inline-flex"; });
    drawList(); drawExpenses();
  } else { alert("गलत PIN! 4427 डालें।"); }
}
function addPhoneQuick(idx) { var r = data[idx], p = prompt(r.name + " का मोबाइल नंबर डालें:"); if (!p) return; var clean = p.replace(/\D/g, "").slice(-10); if (clean.length < 10) { alert("10 अंकों का नंबर डालें।"); return; } data[idx].phone = clean; saveAll(); drawList(); window.location.href = "tel:+91" + clean; }
function toggleStatus(idx) { data[idx].paid = !data[idx].paid; saveAll(); drawList(); }
function editItem(idx) { var r = data[idx], n = prompt("नाम:", r.name); if (n === null) return; var a = prompt("राशि (₹):", r.amt); if (a === null) return; var p = prompt("मोबाइल:", r.phone || ""); if (p === null) return; data[idx] = { flat: r.flat, name: n.trim() || r.name, amt: parseFloat(a) || 0, phone: p.replace(/\D/g, "").slice(-10), paid: r.paid }; saveAll(); drawList(); }
function splitAll() { var t = parseFloat(prompt("कुल खर्च (₹):", "3200")); if (!t || t <= 0) return; var per = Math.ceil(t / data.length); if (confirm("हर फ्लैट के लिए ₹" + per + " सेट करें?")) { data.forEach(function(r) { r.amt = per; }); saveAll(); drawList(); } }
function newMonth() { var d = new Date(), m = prompt("नया महीना:", months[d.getMonth()] + " " + d.getFullYear()); if (m && confirm(m + " शुरू करें?")) { billMonth = m.trim(); data.forEach(function(r) { r.paid = false; }); waterAlert.pledges = 0; saveAll(); drawList(); drawWaterBanner(); } }
function calcBill() { var n = document.getElementById("calcSelect").value, p = parseFloat(document.getElementById("prevR").value) || 0, c = parseFloat(document.getElementById("currR").value) || 0, r = parseFloat(document.getElementById("rateR").value) || 0, f = parseFloat(document.getElementById("fixR").value) || 0; if (c < p) { alert("वर्तमान रीडिंग कम नहीं हो सकती!"); return; } var u = c - p, tot = (u * r) + f, out = document.getElementById("calcOut"); out.style.display = "block"; out.innerHTML = "<b>" + n + "</b> • खपत: " + u + " यूनिट • <b>कुल: ₹" + tot + "</b>"; }
function drawList() {
  document.getElementById("monthLabel").innerText = billMonth;
  var list = document.getElementById("resList"), sel = document.getElementById("calcSelect"); list.innerHTML = ""; sel.innerHTML = "";
  var tot = 0, pd = 0;
  data.forEach(function(r, i) {
    tot += r.amt; if (r.paid) pd += r.amt; sel.innerHTML += "<option value='" + r.name + "'>" + (i + 1) + ". " + r.name + "</option>";
    var upi = "upi://pay?pa=9891357562@ptsbi&pn=Vishnu%20Datt%20Tiwari&am=" + r.amt + "&cu=INR", msg = encodeURIComponent("नमस्ते " + r.name + ", देवा अपार्टमेंट का " + billMonth + " का बिल ₹" + r.amt + " है। UPI: 9891357562@ptsbi"), wa = r.phone ? "https://wa.me/91" + r.phone + "?text=" + msg : "https://wa.me/?text=" + msg;
    var callLogo = r.phone ? "<a href='tel:+91" + r.phone + "' class='call-circle'>📞</a>" : "<button type='button' onclick='addPhoneQuick(" + i + ")' class='call-circle empty'>📞</button>";
    var adm = isAdmin ? "<button type='button' onclick='toggleStatus(" + i + ")' class='btn-sm btn-dark'>" + (r.paid ? "Unpaid" : "Paid") + "</button> <button type='button' onclick='editItem(" + i + ")' class='btn-sm btn-amber'>✏️</button>" : "";
    list.innerHTML += "<div class='res-card " + (r.paid ? "is-paid" : "") + "'><div><span class='flat-chip'>" + r.flat + "</span> <b style='margin-left:4px;'>" + r.name + "</b>" + callLogo + "<div style='margin-top:5px;'><b>₹" + r.amt + "</b> <span style='font-size:0.74rem;font-weight:800;color:" + (r.paid ? "#166534" : "#991b1b") + ";'>" + (r.paid ? "✅ जमा" : "⏳ बकाया") + "</span></div></div><div style='display:flex;gap:5px;flex-wrap:wrap;'>" + (!r.paid ? "<a href='" + upi + "' class='btn-sm btn-upi'>Pay ₹" + r.amt + "</a>" : "") + "<a href='" + wa + "' target='_blank' class='btn-sm btn-wa'>WhatsApp</a>" + adm + "</div></div>";
  });
  document.getElementById("sumTotal").innerText = "₹" + tot; document.getElementById("sumPaid").innerText = "₹" + pd; document.getElementById("sumDue").innerText = "₹" + (tot - pd);
}
try {
  firebase.initializeApp({ apiKey: "AIzaSyB4am9oHjk-oJIKtHBMMdABcpakYleUZog", authDomain: "dev-apartment-noida.firebaseapp.com", projectId: "dev-apartment-noida" });
  db = firebase.firestore();
  db.collection("apartment_controls").doc("billing_data").onSnapshot(function(doc) {
    if (doc.exists) {
      var v = doc.data();
      if (Array.isArray(v.residents)) data = v.residents;
      if (v.month) billMonth = v.month; if (v.notice) noticeMsg = v.notice;
      if (v.tyohar) customTyohar = v.tyohar; if (v.water) waterAlert = v.water;
      if (v.solar) solarData = v.solar; if (Array.isArray(v.expenses)) expenses = v.expenses;
      drawList(); drawExpenses(); updateTyoharBanner(); drawWaterBanner();
    }
  });
} catch (e) {}
drawList(); drawExpenses(); drawWaterBanner();
    
