var months = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
var isAdmin = false, db = null;
var billMonth = localStorage.getItem("dev_m") || "दिसंबर 2026";
var noticeMsg = localStorage.getItem("dev_notice") || "कृपया सभी निवासी प्रत्येक माह की 10 तारीख़ तक अपना मेंटेनेंस शुल्क जमा करें।";
var customTyohar = JSON.parse(localStorage.getItem("dev_tyohar")) || { date: "", text: "" };
var waterAlert = JSON.parse(localStorage.getItem("dev_water")) || { emergency: false, msg: "", pledges: 0 };
var solarData = JSON.parse(localStorage.getItem("dev_solar")) || { units: 340, rate: 7 };
var expenses = JSON.parse(localStorage.getItem("dev_exp")) || [
  { title: "सफ़ाई व कॉमन मेंटेनेंस", amt: 1500, date: "01 दिसंबर" }
];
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

var tyoharList = {
  "12-08": "🚩 मार्गशीर्ष अमावस्या", "12-10": "🌙 चंद्र दर्शन / शुभ गुरुवार",
  "12-14": "🐘 विनायक चतुर्थी व्रत", "12-15": "🔱 विवाह पंचमी / श्रीराम-सीता विवाहोत्सव",
  "12-16": "☀️ धनु संक्रांति / खरमास प्रारंभ", "12-20": "🙏 मोक्षदा एकादशी / श्रीमद्भगवद्गीता जयंती",
  "12-22": "🔱 सोम प्रदोष व्रत", "12-23": "🌕 मार्गशीर्ष पूर्णिमा / दत्तात्रेय जयंती",
  "12-25": "🎄 क्रिसमस पर्व / सुशासन दिवस", "12-27": "🐘 संकष्टी गणेश चतुर्थी व्रत",
  "01-01": "🎉 नव वर्ष 2027 की हार्दिक शुभकामनाएँ!", "01-04": "🙏 सफला एकादशी व्रत",
  "01-06": "🔱 प्रदोष व्रत / मासिक शिवरात्रि", "01-08": "🌑 पौष अमावस्या",
  "01-13": "🔥 लोहड़ी पर्व की शुभकामनाएँ", "01-14": "🪁 मकर संक्रांति / खिचड़ी पर्व",
  "01-15": "🌾 पोंगल / उत्तरायण पुण्यकाल", "01-18": "🙏 पुत्रदा एकादशी व्रत",
  "01-22": "🌕 पौष पूर्णिमा / माघ स्नान प्रारंभ", "01-26": "🇮🇳 गणतंत्र दिवस (Republic Day)",
  "02-02": "🙏 षट्तिला एकादशी व्रत", "02-06": "🌑 मौनी अमावस्या (माघ अमावस्या)",
  "02-11": "📚 बसंत पंचमी / मां सरस्वती पूजन", "02-17": "🙏 जया एकादशी व्रत",
  "02-21": "🌕 माघ पूर्णिमा / संत रविदास जयंती", "03-04": "🙏 विजया एकादशी व्रत",
  "03-06": "🔱 महाशिवरात्रि महापर्व", "03-19": "🙏 आमलकी एकादशी व्रत",
  "03-22": "🔥 होलिका दहन", "03-23": "🎨 रंगों का महापर्व होली (धुलेंडी)",
  "03-30": "🚩 चैत्र नवरात्रि प्रारंभ / हिंदू नववर्ष", "04-07": "🏹 श्री राम नवमी महापर्व",
  "04-13": "🚩 हनुमान जन्मोत्सव", "04-14": "🌾 बैसाखी / डॉ. अंबेडकर जयंती",
  "05-09": "🪙 अक्षय तृतीया (परशुराम जयंती)", "08-15": "🇮🇳 स्वतंत्रता दिवस (Independence Day)",
  "08-27": "🧶 रक्षाबंधन महापर्व", "09-04": "🦚 श्री कृष्ण जन्माष्टमी",
  "09-14": "🐘 गणेश चतुर्थी", "10-02": "🕊️ गांधी जयंती",
  "10-11": "🚩 शारदीय नवरात्रि प्रारंभ", "10-20": "🏹 विजयादशमी (दशहरा)",
  "10-29": "🌕 करवा चौथ व्रत", "11-06": "🪙 धनतेरस महापर्व",
  "11-08": "🪔 दीपावली महापर्व", "11-10": "🐄 गोवर्धन पूजा / अन्नकूट",
  "11-11": "💛 भाई दूज पर्व", "11-14": "☀️ छठ महापर्व"
};

var dailyQuotes = [
  "🙏 स्वच्छ देवा अपार्टमेंट, स्वस्थ परिवार — गंदगी न फैलाएँ।",
  "💧 जल ही जीवन है — टंकी भरने पर मोटर व नल तुरंत बंद करें।",
  "☀️ सौर ऊर्जा अपनाएँ — बिजली बचाएँ, खर्च घटाएँ।",
  "🤝 आपसी सहयोग और भाईचारे से ही अपार्टमेंट परिवार बनता है।",
  "🚗 वाहन निर्धारित पार्किंग में ही लगाएँ, रास्ता साफ़ रखें।"
];

function updateTyoharBanner() {
  var d = new Date(), mm = String(d.getMonth() + 1).padStart(2, "0"), dd = String(d.getDate()).padStart(2, "0");
  var key = mm + "-" + dd, todayStr = d.getFullYear() + "-" + key;
  var bigEl = document.getElementById("tyoharBigText"), subEl = document.getElementById("tyoharSubText");
  if (customTyohar.date === todayStr && customTyohar.text) {
    bigEl.innerText = customTyohar.text;
    subEl.innerText = "📅 आज: " + d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
    return;
  }
  if (tyoharList[key]) {
    bigEl.innerText = tyoharList[key];
    subEl.innerText = "✨ देवा अपार्टमेंट परिवार की ओर से हार्दिक शुभकामनाएँ!";
  } else {
    var days = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
    bigEl.innerText = "📅 शुभ " + days[d.getDay()] + " • " + d.getDate() + " " + months[d.getMonth()];
    subEl.innerText = dailyQuotes[d.getDate() % dailyQuotes.length];
  }
}

function editTyohar() {
  if (!isAdmin) return;
  var d = new Date();
  var todayStr = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  var t = prompt("आज के त्योहार या विशेष दिवस का बड़ा संदेश लिखें:", document.getElementById("tyoharBigText").innerText);
  if (t !== null && t.trim()) { customTyohar = { date: todayStr, text: t.trim() }; saveAll(); updateTyoharBanner(); }
}

function drawWaterBanner() {
  var card = document.getElementById("waterWarnCard"), txt = document.getElementById("waterWarnText"), cnt = document.getElementById("pledgeCountTxt");
  if (waterAlert.emergency) {
    card.style.background = "#fef2f2"; card.style.borderColor = "#dc2626"; txt.style.color = "#991b1b";
    txt.innerText = waterAlert.msg || "🚨 इमरजेंसी चेतावनी: किसी फ्लैट का नल या वॉल्व खुला है, कृपया तुरंत जांच कर बंद करें!";
  } else {
    card.style.background = "#eff6ff"; card.style.borderColor = "#3b82f6"; txt.style.color = "#1e40af";
    txt.innerText = "कृपया उपयोग के तुरंत बाद नल व मेन वॉल्व अच्छी तरह बंद करें। खुला नल या टपकता फ़्लश टैंक पूरी बिल्डिंग का पानी ख़त्म कर देता है। स्वच्छ देवा अपार्टमेंट, स्वस्थ परिवार!";
  }
  cnt.innerText = "सहयोग: " + (waterAlert.pledges || 0) + " / 11 फ्लैट";
}

function toggleWaterEmergency() {
  if (!isAdmin) return;
  if (!waterAlert.emergency) {
    var m = prompt("इमरजेंसी पानी चेतावनी लिखें:", "🚨 इमरजेंसी चेतावनी: किसी फ्लैट का नल या वॉल्व खुला है, कृपया तुरंत जांच कर बंद करें!");
    if (m === null) return;
    waterAlert.emergency = true; waterAlert.msg = m.trim();
  } else { waterAlert.emergency = false; }
  saveAll(); drawWaterBanner();
}

function pledgeWaterCheck() {
  if (localStorage.getItem("dev_pledged_today") === new Date().toDateString()) { alert("✅ आपने आज के लिए जल संरक्षण जांच दर्ज कर दी है, धन्यवाद!"); return; }
  waterAlert.pledges = Math.min(11, (waterAlert.pledges || 0) + 1);
  localStorage.setItem("dev_pledged_today", new Date().toDateString());
  saveAll(); drawWaterBanner();
  alert("🙏 धन्यवाद! पानी बचाने में आपके सहयोग के लिए आभार।");
      }
  
