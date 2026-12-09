function scanReceipt(event) {
  var file = event.target.files[0]; if (!file) return;
  var reader = new FileReader(); reader.onload = function(e) { document.getElementById("scanPreview").src = e.target.result; document.getElementById("scanPreviewBox").style.display = "block"; }; reader.readAsDataURL(file);
  var st = document.getElementById("scanStatus"); st.style.display = "block"; st.innerText = "⏳ रसीद स्कैन हो रही है...";
  Tesseract.recognize(file, "eng").then(function(res) {
    var text = res.data.text || "", amt = 0, m = text.match(/(?:total|net\s*amount|payable|amount|rs\.?|₹)\s*[:\-]?\s*([0-9,]+(?:\.[0-9]{1,2})?)/i);
    if (m) amt = Math.round(parseFloat(m[1].replace(/,/g, "")));
    if (!document.getElementById("scanTitle").value) document.getElementById("scanTitle").value = "स्कैन किया गया बिल";
    if (amt > 0) document.getElementById("scanAmount").value = amt;
    st.innerText = amt > 0 ? "✅ स्कैन पूरा! राशि ₹" + amt + " पहचानी गई।" : "⚠️ राशि नीचे लिख दें।";
  });
}
function saveScannedExpense(alsoSplit) {
  if (!isAdmin) { alert("पहले Admin (4427) खोलें।"); togglePin(); return; }
  var title = document.getElementById("scanTitle").value.trim() || "बिल्डिंग खर्च", amt = parseFloat(document.getElementById("scanAmount").value) || 0;
  if (amt <= 0) { alert("सही राशि लिखें।"); return; }
  var d = new Date(); expenses.unshift({ title: title, amt: amt, date: d.getDate() + " " + months[d.getMonth()] });
  if (alsoSplit) { var per = Math.ceil(amt / data.length); if (confirm("सभी 11 फ्लैट में प्रति फ्लैट ₹" + per + " सेट करें?")) data.forEach(function(r) { r.amt = per; }); }
  saveAll(); drawExpenses(); drawList(); document.getElementById("scanTitle").value = ""; document.getElementById("scanAmount").value = ""; alert("✅ जुड़ गया!");
}
function delExpense(i) { if (isAdmin && confirm("हटाएं?")) { expenses.splice(i, 1); saveAll(); drawExpenses(); } }
function editSolar() { if (!isAdmin) return; var u = prompt("सोलर यूनिट:", solarData.units); if (u === null) return; var r = prompt("दर:", solarData.rate); if (r === null) return; solarData = { units: parseFloat(u) || 0, rate: parseFloat(r) || 7 }; saveAll(); drawExpenses(); }
function editNotice() { if (!isAdmin) return; var n = prompt("नया नोटिस:", noticeMsg); if (n !== null && n.trim()) { noticeMsg = n.trim(); saveAll(); drawExpenses(); } }
function drawExpenses() {
  var u = solarData.units || 0, r = solarData.rate || 7, s = Math.round(u * r);
  document.getElementById("solarUnitsTxt").innerText = u + " kWh"; document.getElementById("solarRateTxt").innerText = "₹" + r;
  document.getElementById("solarSaveTxt").innerText = "₹" + s.toLocaleString("en-IN"); document.getElementById("headerSolarSave").innerText = "₹" + s.toLocaleString("en-IN");
  document.getElementById("noticeText").innerText = noticeMsg;
  var box = document.getElementById("expenseList"), tot = 0; box.innerHTML = "";
  expenses.forEach(function(e, i) { tot += e.amt; var del = isAdmin ? " <button type='button' onclick='delExpense(" + i + ")' class='btn-sm btn-red' style='padding:3px 8px;'>✕</button>" : ""; box.innerHTML += "<div class='res-card'><div><b>" + e.title + "</b><div style='font-size:0.75rem;color:#64748b;'>" + e.date + "</div></div><div><b style='color:#e11d48;'>₹" + e.amt + "</b>" + del + "</div></div>"; });
  document.getElementById("expTotalBadge").innerText = "कुल: ₹" + tot;
}
