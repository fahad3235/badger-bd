"use strict";
const C=window.BadgerCore;
let lang=localStorage.getItem("badger-lang")||"en";
const $=id=>document.getElementById(id);
const t=(en,bn)=>lang==="bn"?bn:en;
const num=v=>lang==="bn"?C.bnNum(v):String(v);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TABS=[["guide","Guide","গাইড"],["species","Species","প্রজাতি"],["identify","Identify","শনাক্ত"],["places","Places","জায়গা"],["weight","Weight","ওজন"],["log","My Log","আমার লগ"],["quiz","Quiz","কুইজ"]];
let tab="guide";
function renderTabs(){$("tabs").innerHTML=TABS.map(([id,en,bn])=>`<button type="button" data-tab="${id}" class="${tab===id?"on":""}">${t(en,bn)}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});}
function render(){
 document.documentElement.lang=lang==="bn"?"bn":"en";
 $("lang").textContent=lang==="bn"?"English":"বাংলা";
 $("sub").textContent=t("Bangladesh's hidden badgers — the pig-snouted hog badger of the hill forests and the miniature ferret badgers nobody knew about until 2008. Confirmed and unconfirmed species kept honestly apart, fully offline.",
  "বাংলাদেশের লুকানো ব্যাজার — পাহাড়ি বনের শূকর-নাকের ব্যাজার আর ক্ষুদে ফেরেট ব্যাজার, যাদের কথা ২০০৮ সালের আগে কেউ জানত না। নিশ্চিত ও অনিশ্চিত প্রজাতি সৎভাবে আলাদা, সম্পূর্ণ অফলাইন।");
 renderTabs();
 ({guide:vGuide,species:vSpecies,identify:vIdentify,places:vPlaces,weight:vWeight,log:vLog,quiz:vQuiz})[tab]();
}
function vGuide(){$("main").innerHTML=`<div class="grid">${C.FACTS.map(f=>{const x=f[lang];return `<article class="card"><div class="icon">${f.icon}</div><h2>${esc(x.t)}</h2><p>${esc(x.b)}</p><p class="src">${t("Source","সূত্র")}: ${esc(x.s)}</p></article>`;}).join("")}</div>`;}
function speciesCards(list){return list.length?list.map(sp=>{const x=sp[lang];return `<article class="card"><span class="badge ${sp.status}">${sp.status==="confirmed"?t("Confirmed in BD","বাংলাদেশে নিশ্চিত"):t("Reported · unconfirmed","reported · অনিশ্চিত")}</span><h2>${esc(x.name)}</h2><p class="sci">${esc(sp.sci)}</p><p class="also">${esc(x.also)}</p><p>${esc(x.note)}</p>${sp.kg?`<p class="src">${t("Typical weight","সাধারণ ওজন")}: ${num(sp.kg[0])}–${num(sp.kg[1])} ${t("kg","কেজি")}</p>`:`<p class="src">${t("No verified Bangladeshi weight — no record to weigh.","বাংলাদেশে যাচাই করা ওজন নেই — ওজন করার মতো রেকর্ডই নেই।")}</p>`}</article>`;}).join(""):`<p class="empty">${t("No species match. Try clearing the search.","কোনো প্রজাতি মেলেনি। খোঁজ মুছে দেখুন।")}</p>`;}
function vSpecies(){
 $("main").innerHTML=`<div class="tools"><input id="q" type="search" placeholder="${t("Search name / scientific name…","নাম / বৈজ্ঞানিক নাম খুঁজুন…")}" aria-label="search">
 <select id="st"><option value="all">${t("All","সব")}</option><option value="confirmed">${t("Confirmed","নিশ্চিত")}</option><option value="unconfirmed">${t("Unconfirmed","অনিশ্চিত")}</option></select>
 <span id="cnt"></span></div><div class="grid" id="list"></div>`;
 const draw=()=>{const list=C.searchSpecies($("q").value,$("st").value);$("list").innerHTML=speciesCards(list);$("cnt").textContent=num(list.length)+" / "+num(C.SPECIES.length);};
 $("q").oninput=draw;$("st").onchange=draw;draw();
}
function vIdentify(){
 $("main").innerHTML=`<div class="card wide"><h2>${t("What did you see?","কী দেখলেন?")}</h2>
 ${C.CLUES.map(c=>`<fieldset><legend>${esc(c[lang])}</legend>${c.opts.map(o=>`<label><input type="radio" name="${c.id}" value="${o.v}"> ${esc(o[lang])}</label>`).join("")}</fieldset>`).join("")}
 <button id="go" class="primary" type="button">${t("Check","যাচাই করুন")}</button><div id="out" aria-live="polite"></div>
 <p class="src">${t("A ranking helper, not a definitive ID. A clear photo beats any checklist — and a northern hog badger photo would be a national first, so get it expert-checked.","এটি ক্রম সাজানোর সাহায্য, চূড়ান্ত শনাক্ত নয়। স্পষ্ট ছবি যেকোনো চেকলিস্টের চেয়ে ভালো — আর উত্তরাঞ্চলীয় শূকর-ব্যাজারের ছবি হলে তা জাতীয় প্রথম, বিশেষজ্ঞ দিয়ে যাচাই করান।")}</p></div>`;
 $("go").onclick=()=>{const ans={};C.CLUES.forEach(c=>{const r=document.querySelector(`input[name="${c.id}"]:checked`);if(r)ans[c.id]=r.value;});
  const r=C.identify(ans);
  const name=id=>C.SPECIES.find(s=>s.id===id)[lang].name;
  $("out").innerHTML=r.best?`<p class="verdict">${r.verdict==="strong"?t("Strong match","জোরালো মিল"):t("Possible match","সম্ভাব্য মিল")}: <strong>${esc(name(r.best))}</strong> (${r.ranked.map(x=>esc(name(x.id))+" "+num(x.score)).join(" · ")})</p>`
   :`<p class="verdict">${t("Too weak to call — note the clues, try for a photo, and log it as unknown.","সিদ্ধান্তের জন্য তথ্য কম — লক্ষণ লিখে রাখুন, ছবির চেষ্টা করুন, অজানা হিসেবে লগ করুন।")}</p>`;};
}
function vPlaces(){
 $("main").innerHTML=`<div class="tools"><input id="q" type="search" placeholder="${t("Search place / district…","জায়গা / জেলা খুঁজুন…")}" aria-label="search"><span id="cnt"></span></div><div class="grid" id="list"></div>`;
 const draw=()=>{const list=C.searchPlaces($("q").value);
  $("list").innerHTML=list.length?list.map(p=>`<article class="card"><h2>${esc(lang==="bn"?p.bn:p.en)}</h2><p class="also">${esc(p.area)}</p><p>${esc(p.note[lang])}</p></article>`).join(""):`<p class="empty">${t("No places match.","কোনো জায়গা মেলেনি।")}</p>`;
  $("cnt").textContent=num(list.length)+" / "+num(C.PLACES.length);};
 $("q").oninput=draw;draw();
}
function vWeight(){
 $("main").innerHTML=`<div class="card wide"><h2>${t("How heavy was it?","ওজন কত ছিল?")}</h2>
 <label>${t("Estimated weight (kg)","আনুমানিক ওজন (কেজি)")} <input id="kg" type="number" step="0.1" min="0" value="10"></label>
 <button id="go" class="primary" type="button">${t("Compare","তুলনা করুন")}</button><div id="out" aria-live="polite"></div>
 <p class="src">${t("Typical ranges: greater hog badger 7–14 kg, ferret badger 1–3 kg. Weight alone never proves a species.","সাধারণ পরিসর: বড় শূকর-ব্যাজার ৭–১৪ কেজি, ফেরেট ব্যাজার ১–৩ কেজি। শুধু ওজন দিয়ে প্রজাতি প্রমাণ হয় না।")}</p></div>`;
 $("go").onclick=()=>{const r=C.weightFit(parseFloat($("kg").value));
  $("out").innerHTML=!r.ok?`<p class="err">${t("Enter a weight above 0 and up to 60 kg.","০-এর বেশি ও সর্বোচ্চ ৬০ কেজি পর্যন্ত ওজন দিন।")}</p>`
   :r.fits.length?`<p class="verdict">${num(r.kg)} ${t("kg fits","কেজি মেলে")}: <strong>${r.fits.map(id=>esc(C.SPECIES.find(s=>s.id===id)[lang].name)).join(", ")}</strong> · ${num(r.pctOfMax)}% ${t("of a big hog badger's maximum","বড় শূকর-ব্যাজারের সর্বোচ্চ ওজনের")}</p>`
   :`<p class="verdict">${num(r.kg)} ${t("kg fits neither typical range — re-check the estimate or the animal.","কেজি কোনো সাধারণ পরিসরেই মেলে না — অনুমান বা প্রাণীটি আবার যাচাই করুন।")}</p>`;};
}
const LOG_KEY="badger-log-v1";
function loadLog(){try{const v=JSON.parse(localStorage.getItem(LOG_KEY)||"[]");return Array.isArray(v)?v:[];}catch{return[];}}
function vLog(){
 const today=new Date().toISOString().slice(0,10);
 $("main").innerHTML=`<div class="card wide"><h2>${t("My sighting log","আমার দেখার লগ")}</h2>
 <div class="form">
 <label>${t("Date","তারিখ")} <input id="d" type="date" max="${today}"></label>
 <label>${t("Place","জায়গা")} <input id="p" type="text" placeholder="${t("e.g. Hazarikhil trail","যেমন হাজারীখিল ট্রেইল")}"></label>
 <label>${t("Species","প্রজাতি")} <select id="sp">${C.SPECIES.map(s=>`<option value="${s.id}">${esc(s[lang].name)}</option>`).join("")}<option value="unknown">${t("Unknown badger","অজানা ব্যাজার")}</option></select></label>
 <label>${t("Evidence","প্রমাণ")} <select id="k"><option value="seen">${t("Seen","দেখেছি")}</option><option value="photo">${t("Photo","ছবি")}</option><option value="sign">${t("Sign / digging","চিহ্ন / খোঁড়া")}</option><option value="heard">${t("Heard","শুনেছি")}</option></select></label>
 <label>${t("Count","সংখ্যা")} <input id="n" type="number" min="1" max="50" value="1"></label>
 </div>
 <button id="add" class="primary" type="button">${t("Add entry","যোগ করুন")}</button>
 <button id="export" type="button">${t("Export JSON","JSON রপ্তানি")}</button>
 <button id="erase" type="button">${t("Erase all","সব মুছুন")}</button>
 <p id="e" class="err" aria-live="polite"></p><div id="stats"></div><div id="list"></div>
 <p class="src">${t("Stored only in this browser (localStorage). Nothing is uploaded.","শুধু এই ব্রাউজারেই থাকে (localStorage)। কিছুই আপলোড হয় না।")}</p></div>`;
 const draw=()=>{const list=loadLog(),st=C.logStats(list);
  $("stats").innerHTML=`<p>${num(st.entries)} ${t("entries","টি এন্ট্রি")} · ${num(st.animals)} ${t("animals counted","টি প্রাণী গোনা")}</p>`;
  $("list").innerHTML=list.length?list.map((e,i)=>`<div class="log-item"><span>${esc(e.date)} · ${esc(e.place)} · ${esc(e.species)} · ${esc(e.kind)} × ${num(e.count)}</span><button type="button" data-del="${i}" aria-label="delete">✕</button></div>`).join("")
   :`<p class="empty">${t("No entries yet. Your first badger — or its digging sign — goes here.","এখনো কোনো এন্ট্রি নেই। প্রথম ব্যাজার — বা তার খোঁড়ার চিহ্ন — এখানে আসবে।")}</p>`;
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const l=loadLog();l.splice(+b.dataset.del,1);localStorage.setItem(LOG_KEY,JSON.stringify(l));draw();});};
 $("add").onclick=()=>{const e={date:$("d").value,place:$("p").value.trim(),species:$("sp").value,kind:$("k").value,count:Number($("n").value)};
  const errs=C.validateLog(e,today);
  if(errs.length){$("e").textContent=t("Please fix: ","ঠিক করুন: ")+errs.join(", ");return;}
  $("e").textContent="";const l=loadLog();l.unshift(e);localStorage.setItem(LOG_KEY,JSON.stringify(l));$("p").value="";draw();};
 $("export").onclick=()=>{const blob=new Blob([JSON.stringify(loadLog(),null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="badger-bd-log.json";a.click();URL.revokeObjectURL(a.href);};
 $("erase").onclick=()=>{if(prompt(t("Type DELETE to erase the whole log","পুরো লগ মুছতে DELETE লিখুন"))==="DELETE"){localStorage.removeItem(LOG_KEY);draw();}};
 draw();
}
function vQuiz(){
 const best=Number(localStorage.getItem("badger-quiz-best")||0);
 $("main").innerHTML=`<div class="card wide"><h2>${t("Badger quiz","ব্যাজার কুইজ")}</h2>
 <p class="src">${t("Best score","সেরা স্কোর")}: ${num(best)} / ${num(C.QUIZ.length)}</p>
 ${C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q.q[lang])}</legend>${q.opts.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${esc(o[lang])}</label>`).join("")}</fieldset>`).join("")}
 <button id="go" class="primary" type="button">${t("Mark my answers","উত্তর যাচাই করুন")}</button><div id="out" aria-live="polite"></div></div>`;
 $("go").onclick=()=>{const ans=C.QUIZ.map((_,i)=>{const r=document.querySelector(`input[name="q${i}"]:checked`);return r?Number(r.value):-1;});
  const r=C.gradeQuiz(ans);
  if(r.score>best)localStorage.setItem("badger-quiz-best",String(r.score));
  $("out").innerHTML=`<p class="verdict">${t("Score","স্কোর")}: <strong>${num(r.score)} / ${num(r.total)}</strong></p>`;};
}
$("lang").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("badger-lang",lang);render();};
render();
