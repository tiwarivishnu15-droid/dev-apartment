try {
  firebase.initializeApp({
    apiKey: "AIzaSyB4am9oHjk-oJIKtHBMMdABcpakYleUZog",
    authDomain: "dev-apartment-noida.firebaseapp.com",
    projectId: "dev-apartment-noida"
  });
  db = firebase.firestore();

  db.collection("apartment_controls").doc("billing_data").onSnapshot(function(doc) {
    if (doc.exists) {
      var v = doc.data();
      if (Array.isArray(v.residents)) data = v.residents;
      if (v.month) billMonth = v.month;
      if (v.notice) noticeMsg = v.notice;
      if (v.tyohar) customTyohar = v.tyohar;
      if (v.water) waterAlert = v.water;
      if (v.solar) solarData = v.solar;
      if (Array.isArray(v.expenses)) expenses = v.expenses;
      drawList(); drawExpenses(); updateTyoharBanner(); drawWaterBanner();
    }
  });
} catch (e) {}

function updateTime() {
  var d = new Date(), day = d.getDate(), m = months[d.getMonth()];
  document.getElementById("clockTime").innerText = d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).toUpperCase();
  document.getElementById("clockDate").innerText = day + " " + m + " " + d.getFullYear();
  document.getElementById("alertBox").innerHTML = (day >= 1 && day <= 10)
    ? "🔔 <b>मेंटेनेंस अलर्ट (1–10 तारीख़):</b> आज " + day + " " + m + " है। कृपया 10 तारीख़ तक बिल जमा करें।"
    : "⚠️ <b>बकाया सूचना:</b> आज " + day + " " + m + " है। बकाया निवासी शीघ्र भुगतान करें।";
  updateTyoharBanner();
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
    document.getElementById("lockStatus").innerText = "👁️ View Only";
    document.getElementById("adminTools").style.display = "none";
    document.getElementById("editNoticeBtn").style.display = "none";
    document.getElementById("editSolarBtn").style.display = "none";
    document.getElementById("editTyoharBtn").style.display = "none";
    document.getElementById("toggleRedWarnBtn").style.display = "none";
    drawList(); drawExpenses(); return;
  }
  var box = document.getElementById("pinBox");
  box.style.display = (box.style.display === "flex") ? "none" : "flex";
}

function checkPin() {
  if (document.getElementById("pinInput").value.trim() === "4427") {
    isAdmin = true; document.getElementById("pinBox").style.display = "none";
    document.getElementById("adminBtn").innerText = "🔓 Logout";
    document.getElementById("lockStatus").innerText = "✅ Admin Unlocked";
    document.getElementById("adminTools").style.display = "flex";
    document.getElementById("editNoticeBtn").style.display = "inline-block";
    document.getElementById("editSolarBtn").style.display = "inline-block";
    document.getElementById("editTyoharBtn").style.display = "inline-block";
    document.getElementById("toggleRedWarnBtn").style.display = "inline-block";
    drawList(); drawExpenses();
  } else { alert("गलत PIN! 4427 डालें।"); }
}

function saveAll() {
  localStorage.setItem("dev_res", JSON.stringify(data));
  localStorage.setItem("dev_m", billMonth);
  localStorage.setItem("dev_notice", noticeMsg);
  localStorage.setItem("dev_tyohar", JSON.stringify(customTyohar));
  localStorage.setItem("dev_water", JSON.stringify(waterAlert));
  localStorage.setItem("dev_solar", JSON.stringify(solarData));
  localStorage.setItem("dev_exp", JSON.stringify(expenses));
  if (db) {
    db.collection("apartment_controls").doc("billing_data").set({
      month: billMonth, notice: noticeMsg, tyohar: customTyohar, water: waterAlert, solar: solarData, residents: data, expenses: expenses
    }, { merge: true });
  }
}

function scanReceipt(event) {
  var file = event.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById("scanPreview").src = e.target.result;
    document.getElementById("scanPreviewBox").style.display = "block";
  };
  reader.readAsDataURL(file);

  var st = document.getElementById("scanStatus");
  st.style.display = "block"; st.style.background = "#fef3c7"; st.style.color = "#92400e";
  st.innerText = "⏳ रसीद स्कैन हो रही है, कृपया 5–10 सेकंड रुकें...";

  Tesseract.recognize(file, "eng").then(function(res) {
    var text = res.data.text || "";
    document.getElementById("rawOcrText").innerText = text;
    var amt = 0;
    var totalMatch = text.match(/(?:total|net\s*amount|payable|grand\s*total|amount|rs\.?|₹)\s*[:\-]?\s*([0-9,]+(?:\.[0-9]{1,2})?)/i);
    if (totalMatch) { amt = Math.round(parseFloat(totalMatch[1].replace(/,/g, ""))); }
    else {
      var nums = (text.match(/\b[0-9]{2,6}(?:\.[0-9]{1,2})?\b/g) || []).map(function(n) { return parseFloat(n); }).filter(function(n) { return n >= 50 && n <= 200000; });
      if (nums.length) amt = Math.round(Math.max.apply(null, nums));
    }
    var titleGuess = "स्कैन किया गया बिल";
    if (/uppcl|pvvnl|electricity|power|meter|kwh/i.test(text)) titleGuess = "कॉमन बिजली बिल (PVVNL)";
    else if (/motor|pump|submersible|plumb|pipe/i.test(text)) titleGuess = "मोटर / प्लंबिंग रिपेयर";
    else if (/clean|sweep|garbage|safai/i.test(text)) titleGuess = "सफ़ाई व कचरा प्रबंधन";

    if (!document.getElementById("scanTitle").value) document.getElementById("scanTitle").value = titleGuess;
    if (amt > 0) document.getElementById("scanAmount").value = amt;

    st.style.background = "#dcfce7"; st.style.color = "#166534";
    st.innerText = amt > 0 ? "✅ स्कैन पूरा! राशि ₹" + amt + " पहचानी गई (जरूरत हो तो नीचे सुधारें)।" : "⚠️ राशि साफ़ नहीं दिखी, कृपया नीचे मैन्युअल लिख दें।";
  }).catch(function() {
    st.style.background = "#fee2e2"; st.style.color = "#991b1b";
    st.innerText = "❌ स्कैन नहीं हो पाया, कृपया राशि नीचे टाइप करें।";
  });
}

function saveScannedExpense(alsoSplit) {
  if (!isAdmin) { alert("सेव करने के लिए पहले ऊपर Admin दबाकर PIN (4427) डालें।"); togglePin(); return; }
  var title = document.getElementById("scanTitle").value.trim() || "अन्य बिल्डिंग खर्च";
  var amt = parseFloat(document.getElementById("scanAmount").value) || 0;
  if (amt <= 0) { alert("कृपया सही राशि (₹) लिखें।"); return; }
  var d = new Date(), dt = d.getDate() + " " + months[d.getMonth()];
  expenses.unshift({ title: title, amt: amt, date: dt });
  if (alsoSplit) {
    var per = Math.ceil(amt / data.length);
    if (confirm("खर्च जोड़ दिया गया है। क्या सभी 11 फ्लैट्स में प्रति फ्लैट ₹" + per + " सेट करें?")) { data.forEach(function(r) { r.amt = per; }); }
  }
  saveAll(); drawExpenses(); drawList();
  document.getElementById("scanTitle").value = ""; document.getElementById("scanAmount").value = "";
  alert("✅ '" + title + "' (₹" + amt + ") खर्च खाते में जुड़ गया!");
}

function delExpense(idx) {
  if (!isAdmin) return;
  if (confirm("इस खर्च को हटाएं?")) { expenses.splice(idx, 1); saveAll(); drawExpenses(); }
      }
      
