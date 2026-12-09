var months = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
var isAdmin = false, db = null;
var billMonth = localStorage.getItem("dev_m") || "दिसंबर 2026";
var noticeMsg = localStorage.getItem("dev_notice") || "कृपया सभी निवासी प्रत्येक माह की 10 तारीख़ तक अपना मेंटेनेंस शुल्क जमा करें।";
var customTyohar = JSON.parse(localStorage.getItem("dev_tyohar")) || { date: "", text: "" };
var waterAlert = JSON.parse(localStorage.getItem("dev_water")) || { emergency: false, msg: "", pledges: 0 };
var solarData = JSON.parse(localStorage.getItem("dev_solar")) || { units: 340, rate: 7 };
var expenses = JSON.parse(localStorage.getItem("dev_exp")) || [{ title: "सफ़ाई व कॉमन मेंटेनेंस", amt: 1500, date: "01 दिसंबर" }];
var data = JSON.parse(localStorage.getItem("dev_res")) || [
  { flat: "F-01", name: "विष्णु दत्त तिवारी", phone: "9891357562", amt: 591, paid: false },
  { flat: "F-02", name: "बलराम जी (B.S. Chauhan)", phone: "", amt: 482, paid: false },
  { flat: "F-03", name: "अंकुर श्रीवास्तव", phone: "", amt: 482, paid: true },
  { flat: "F-04", name: "सुमित सिंह", phone: "", amt: 482, paid: false },
  { flat: "F-05", name: "पाल जी", phone: "", amt: 591, paid: false },
  { flat: "F-06", name: "अंकित पांडे", phone: "", amt: 941, paid: false },
  { flat: "F-07", name: "दीक्षित जी", phone: "", amt: 591, paid: false },
  { flat: "F-08", name: "राजेंद्र गोसाई", phone: "", amt: 591, paid: false },
  { flat: "F-09", name: "सचिन ठाकुर", phone: "", amt: 591, paid: false },
  { flat: "F-10", name: "मुकेश रावत", phone: "", amt: 591, paid: false },
  { flat: "F-11", name: "अलीमुद्दीन हुसैन", phone: "", amt: 591, paid: false }
];
var tyoharList = {
  "12-14": "🐘 विनायक चतुर्थी व्रत", "12-15": "🔱 विवाह पंचमी", "12-20": "🙏 मोक्षदा एकादशी",
  "12-23": "🌕 मार्गशीर्ष पूर्णिमा", "12-25": "🎄 क्रिसमस / सुशासन दिवस", "01-01": "🎉 नव वर्ष 2027 की शुभकामनाएँ!",
  "01-14": "🪁 मकर संक्रांति", "01-26": "🇮🇳 गणतंत्र दिवस", "02-11": "📚 बसंत पंचमी",
  "03-06": "🔱 महाशिवरात्रि", "03-23": "🎨 होली (धुलेंडी)", "04-07": "🏹 श्री राम नवमी",
  "08-15": "🇮🇳 स्वतंत्रता दिवस", "08-27": "🧶 रक्षाबंधन", "09-04": "🦚 श्री कृष्ण जन्माष्टमी",
  "10-20": "🏹 विजयादशमी (दशहरा)", "11-08": "🪔 दीपावली महापर्व", "11-14": "☀️ छठ महापर्व"
};
function saveAll() {
  localStorage.setItem("dev_res", JSON.stringify(data)); localStorage.setItem("dev_m", billMonth);
  localStorage.setItem("dev_notice", noticeMsg); localStorage.setItem("dev_tyohar", JSON.stringify(customTyohar));
  localStorage.setItem("dev_water", JSON.stringify(waterAlert)); localStorage.setItem("dev_solar", JSON.stringify(solarData));
  localStorage.setItem("dev_exp", JSON.stringify(expenses));
  if (db) db.collection("apartment_controls").doc("billing_data").set({ month: billMonth, notice: noticeMsg, tyohar: customTyohar, water: waterAlert, solar: solarData, residents: data, expenses: expenses }, { merge: true });
}
