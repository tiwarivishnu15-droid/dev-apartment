function loadWeather() {
  fetch("https://api.open-meteo.com/v1/forecast?latitude=28.57&longitude=77.37&current_weather=true")
    .then(function(r) { return r.json(); })
    .then(function(w) {
      if (w && w.current_weather) {
        var t = Math.round(w.current_weather.temperature);
        document.getElementById("tempVal").innerText = t + "°C";
        document.getElementById("tempDesc").innerText = t <= 16 ? "❄️ ठंडा मौसम" : (t >= 32 ? "☀️ गर्म मौसम" : "🌤️ सुहावना मौसम");
      }
    }).catch(function() { document.getElementById("tempVal").innerText = "22°C"; document.getElementById("tempDesc").innerText = "नोएडा मौसम"; });
}
function updateTyoharBanner() {
  var d = new Date(), mm = String(d.getMonth() + 1).padStart(2, "0"), dd = String(d.getDate()).padStart(2, "0");
  var key = mm + "-" + dd, todayStr = d.getFullYear() + "-" + key;
  var b = document.getElementById("tyoharBigText"), s = document.getElementById("tyoharSubText");
  if (customTyohar.date === todayStr && customTyohar.text) { b.innerText = customTyohar.text; s.innerText = "📅 आज: " + d.getDate() + " " + months[d.getMonth()]; return; }
  if (tyoharList[key]) { b.innerText = tyoharList[key]; s.innerText = "✨ देवा अपार्टमेंट परिवार की ओर से हार्दिक शुभकामनाएँ!"; }
  else { var days = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"]; b.innerText = "📅 शुभ " + days[d.getDay()] + " • " + d.getDate() + " " + months[d.getMonth()]; s.innerText = "🙏 स्वच्छ देवा अपार्टमेंट, स्वस्थ परिवार — जल व बिजली बचाएँ।"; }
}
function editTyohar() {
  if (!isAdmin) return;
  var d = new Date(), todayStr = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  var t = prompt("आज का त्योहार संदेश लिखें:", document.getElementById("tyoharBigText").innerText);
  if (t !== null && t.trim()) { customTyohar = { date: todayStr, text: t.trim() }; saveAll(); updateTyoharBanner(); }
}
function drawWaterBanner() {
  var c = document.getElementById("waterWarnCard"), t = document.getElementById("waterWarnText"), p = document.getElementById("pledgeCountTxt");
  if (waterAlert.emergency) { c.classList.add("emergency"); t.innerText = waterAlert.msg || "🚨 इमरजेंसी: किसी फ्लैट का नल या वॉल्व खुला है, कृपया तुरंत बंद करें!"; }
  else { c.classList.remove("emergency"); t.innerText = "कृपया उपयोग के तुरंत बाद नल व मेन वॉल्व अच्छी तरह बंद करें। खुला नल या टपकता फ़्लश टैंक पूरी बिल्डिंग का पानी ख़त्म कर देता है। स्वच्छ देवा अपार्टमेंट, स्वस्थ परिवार!"; }
  p.innerText = "सहयोग: " + (waterAlert.pledges || 0) + " / 11 फ्लैट";
}
function toggleWaterEmergency() {
  if (!isAdmin) return;
  if (!waterAlert.emergency) { var m = prompt("इमरजेंसी पानी चेतावनी लिखें:", "🚨 इमरजेंसी: किसी फ्लैट का नल या वॉल्व खुला है, कृपया तुरंत बंद करें!"); if (m === null) return; waterAlert.emergency = true; waterAlert.msg = m.trim(); }
  else { waterAlert.emergency = false; }
  saveAll(); drawWaterBanner();
}
function pledgeWaterCheck() {
  if (localStorage.getItem("dev_pledged_today") === new Date().toDateString()) { alert("✅ आपने आज जांच दर्ज कर दी है!"); return; }
  waterAlert.pledges = Math.min(11, (waterAlert.pledges || 0) + 1);
  localStorage.setItem("dev_pledged_today", new Date().toDateString()); saveAll(); drawWaterBanner(); alert("🙏 धन्यवाद! पानी बचाने में सहयोग के लिए आभार।");
}
function updateTime() {
  var d = new Date(), day = d.getDate(), m = months[d.getMonth()];
  document.getElementById("clockTime").innerText = d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true }).toUpperCase();
  document.getElementById("clockDate").innerText = day + " " + m + " " + d.getFullYear();
  document.getElementById("alertBox").innerHTML = (day >= 1 && day <= 10) ? "🔔 <b>मेंटेनेंस अलर्ट (1–10 तारीख़):</b> आज " + day + " " + m + " है। कृपया 10 तारीख़ तक बिल जमा करें।" : "⚠️ <b>बकाया सूचना:</b> आज " + day + " " + m + " है। बकाया निवासी शीघ्र भुगतान करें।";
  updateTyoharBanner();
}
loadWeather(); setInterval(updateTime, 1000); updateTime();
