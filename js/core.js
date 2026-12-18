"use strict";
/* Badger BD core data + pure logic. Shared by browser (window.BadgerCore) and Node tests. */
const FACTS=[
 {icon:"🐽",en:{t:"A nose like a pig's",b:"The greater hog badger roots through leaf litter and soft soil with a flexible, pig-like snout and powerful digging claws. It is nocturnal and stocky, with beige-white fur and an ash-streaked facial mask.",s:"The Business Standard, hog badger feature"},
  bn:{t:"শূকরের মতো নাক",b:"বড় শূকর-ব্যাজার নমনীয় শূকর-সদৃশ নাক আর শক্তিশালী খোঁড়ার নখ দিয়ে পাতার আবর্জনা ও নরম মাটি খুঁড়ে খাবার খোঁজে। এটি নিশাচর, গাট্টাগোট্টা, গায়ে বেজ-সাদা লোম আর মুখে ছাইরঙা দাগ।",s:"দ্য বিজনেস স্ট্যান্ডার্ড"}},
 {icon:"⚠️",en:{t:"Vulnerable — at home and worldwide",b:"The greater hog badger is listed Vulnerable on both the global IUCN Red List and the Red List of Bangladesh (2015). In Bangladesh its extent of occurrence was put at 14,807 km², confirmed from six locations, with continuing decline.",s:"IUCN Bangladesh Red List Vol. 2: Mammals (2015)"},
  bn:{t:"বিপন্নপ্রায় — দেশে ও বিশ্বে",b:"বড় শূকর-ব্যাজার বৈশ্বিক আইইউসিএন লাল তালিকা ও বাংলাদেশের লাল তালিকা (২০১৫) — দুটোতেই বিপন্নপ্রায় (Vulnerable)। বাংলাদেশে এর বিস্তার ধরা হয়েছিল ১৪,৮০৭ বর্গকিমি, মাত্র ছয়টি জায়গা থেকে নিশ্চিত, এবং তা কমছেই।",s:"আইইউসিএন বাংলাদেশ লাল তালিকা, খণ্ড ২ (২০১৫)"}},
 {icon:"📷",en:{t:"28 records in 20 years",b:"A 2022 review traced 28 greater hog badger records in Bangladesh from 2001–2021 — 20 from literature and social media, 8 from camera traps — including four rare reddish (erythristic) animals and seven conflict incidents. All but five were from the mixed evergreen forests of the southeast.",s:"Mammalia 2022, 'How far westward?'"},
  bn:{t:"২০ বছরে ২৮টি রেকর্ড",b:"২০২২ সালের এক পর্যালোচনায় ২০০১–২০২১ সালে বাংলাদেশে বড় শূকর-ব্যাজারের ২৮টি রেকর্ড পাওয়া গেছে — ২০টি সাহিত্য ও সোশ্যাল মিডিয়া থেকে, ৮টি ক্যামেরা ট্র্যাপ থেকে — যার মধ্যে চারটি বিরল লালচে প্রাণী ও সাতটি সংঘাতের ঘটনা। পাঁচটি ছাড়া বাকি সব দক্ষিণ-পূর্বের মিশ্র চিরসবুজ বন থেকে।",s:"Mammalia ২০২২"}},
 {icon:"❓",en:{t:"The badger that may not be here",b:"Older lists put the northern hog badger across the whole of Bangladesh — but the 2022 review found no valid record of it in the country at all. Every traced record was the greater hog badger. This guide keeps the two apart and labels the northern one 'reported, unconfirmed'.",s:"Mammalia 2022"},
  bn:{t:"যে ব্যাজার হয়তো এখানে নেই",b:"পুরনো তালিকায় উত্তরাঞ্চলীয় শূকর-ব্যাজারকে সারা বাংলাদেশে দেখানো হতো — কিন্তু ২০২২ সালের পর্যালোচনায় দেশে এর কোনো বৈধ রেকর্ডই পাওয়া যায়নি। পাওয়া সব রেকর্ডই বড় শূকর-ব্যাজারের। এই গাইডে দুটোকে আলাদা রাখা হয়েছে, উত্তরাঞ্চলীয়টিকে 'reported, unconfirmed' বলে চিহ্নিত করে।",s:"Mammalia ২০২২"}},
 {icon:"🌙",en:{t:"Ferret badgers hid until 2008",b:"Before 2008 nobody knew Bangladesh had ferret badgers. A strange mammal caught near a Moulvibazar tea garden was finally identified as a large-toothed ferret badger — for years the only evidence, so it missed the IUCN Bangladesh mammal list of 2015.",s:"The Business Standard, 'Ferret badgers: our little-known mustelids'"},
  bn:{t:"ফেরেট ব্যাজার লুকিয়ে ছিল ২০০৮ পর্যন্ত",b:"২০০৮ সালের আগে কেউ জানত না বাংলাদেশে ফেরেট ব্যাজার আছে। মৌলভীবাজারের এক চা-বাগানের কাছে ধরা পড়া অদ্ভুত প্রাণীটিকে শেষে বড়-দাঁতের ফেরেট ব্যাজার বলে শনাক্ত করা হয় — বহু বছর সেটাই ছিল একমাত্র প্রমাণ, তাই ২০১৫ সালের আইইউসিএন বাংলাদেশ স্তন্যপায়ী তালিকাতেও এটি জায়গা পায়নি।",s:"দ্য বিজনেস স্ট্যান্ডার্ড"}},
 {icon:"🛡️",en:{t:"Protected, but overlooked",b:"Badgers are protected under the Wildlife (Conservation and Security) Act, 2012. The threats named in the sources are habitat loss, snaring and hunting with dogs — and simple invisibility: a healthy, worm-rich forest floor is what a hog badger needs, and that is getting rarer in the hill forests.",s:"WildlifeScope species dossier; The Business Standard"},
  bn:{t:"সুরক্ষিত, তবু উপেক্ষিত",b:"বন্য প্রাণী (সংরক্ষণ ও নিরাপত্তা) আইন, ২০১২ অনুযায়ী ব্যাজার সুরক্ষিত। সূত্রগুলোতে হুমকি হিসেবে বলা হয়েছে আবাস ধ্বংস, ফাঁদ আর কুকুর দিয়ে শিকার — আর সরল অদৃশ্যতা: শূকর-ব্যাজারের দরকার সুস্থ, কেঁচো-সমৃদ্ধ বনতল, যা পাহাড়ি বনে ক্রমেই দুর্লভ হচ্ছে।",s:"WildlifeScope; দ্য বিজনেস স্ট্যান্ডার্ড"}}
];
const SPECIES=[
 {id:"greater-hog",status:"confirmed",sci:"Arctonyx collaris",kg:[7,14],
  en:{name:"Greater Hog Badger",also:"গোরখুদিনী · বালু-শূকর (Gor-khodok, Balu-shuor)",note:"Bangladesh's verified hog badger. Stocky, pig-snouted, ash-streaked mask; mixed evergreen hill forest of the southeast, with newer camera-trap evidence in the northeast (2021). Vulnerable globally and in Bangladesh (2015)."},
  bn:{name:"বড় শূকর-ব্যাজার",also:"গোরখুদিনী · বালু-শূকর",note:"বাংলাদেশের নিশ্চিত শূকর-ব্যাজার। গাট্টাগোট্টা, শূকর-সদৃশ নাক, মুখে ছাইরঙা দাগ; দক্ষিণ-পূর্বের মিশ্র চিরসবুজ পাহাড়ি বন, উত্তর-পূর্বে নতুন ক্যামেরা-ট্র্যাপ প্রমাণ (২০২১)। বিশ্বে ও বাংলাদেশে (২০১৫) বিপন্নপ্রায়।"}},
 {id:"large-toothed-ferret",status:"confirmed",sci:"Melogale personata",kg:[1,3],
  en:{name:"Large-toothed / Burmese Ferret Badger",also:"গন্ধ-ভোঁদড় · ফেরেট ব্যাজার",note:"A miniature, mask-faced badger with a pale stripe from crown to shoulders and a bushy pale-tipped tail. First recognised in Bangladesh from the 2008 Moulvibazar animal; camera-trapped since in the northeastern hills (e.g. Lathitila, Patharia). Least Concern globally; nationally data-poor."},
  bn:{name:"বড়-দাঁতের / বার্মিজ ফেরেট ব্যাজার",also:"গন্ধ-ভোঁদড় · ফেরেট ব্যাজার",note:"মুখোশ-মুখের ক্ষুদে ব্যাজার, মাথা থেকে কাঁধ পর্যন্ত হালকা ডোরা আর ঝোপালো হালকা-ডগার লেজ। ২০০৮ সালে মৌলভীবাজারের প্রাণীটি থেকে প্রথম শনাক্ত; পরে উত্তর-পূর্বের পাহাড়ে ক্যামেরা ট্র্যাপে ধরা পড়েছে (লাঠিটিলা, পাথারিয়া)। বিশ্বে Least Concern; দেশে তথ্য অপ্রতুল।"}},
 {id:"northern-hog",status:"unconfirmed",sci:"Arctonyx albogularis",kg:null,
  en:{name:"Northern Hog Badger",also:"—",note:"Reported for the whole of Bangladesh in older lists, but a 2022 review found no valid Bangladeshi record. Shown here so you do not 'confirm' it from a list alone — a photo would be a first for the country."},
  bn:{name:"উত্তরাঞ্চলীয় শূকর-ব্যাজার",also:"—",note:"পুরনো তালিকায় সারা বাংলাদেশে বলা হলেও ২০২২ সালের পর্যালোচনায় কোনো বৈধ রেকর্ড পাওয়া যায়নি। শুধু তালিকা দেখে 'নিশ্চিত' না করার জন্যই এখানে রাখা — ছবি পেলে তা হবে দেশের জন্য প্রথম।"}},
 {id:"small-toothed-ferret",status:"unconfirmed",sci:"Melogale moschata",kg:null,
  en:{name:"Small-toothed Ferret Badger",also:"—",note:"Claimed in some observation databases, but Bangladesh has yet to produce confirmed evidence. Eastern hill forest near streams is where searchers look. Treat any sighting as 'ferret badger sp.' until an expert checks teeth/skull or a clear photo."},
  bn:{name:"ছোট-দাঁতের ফেরেট ব্যাজার",also:"—",note:"কিছু পর্যবেক্ষণ ডাটাবেসে দাবি থাকলেও বাংলাদেশে এখনো নিশ্চিত প্রমাণ মেলেনি। পূর্বের পাহাড়ি বনে ঝরনার ধারেই খোঁজা হয়। বিশেষজ্ঞ যাচাই না করা পর্যন্ত যেকোনো দেখাকে 'ফেরেট ব্যাজার প্রজাতি' হিসেবেই রাখুন।"}}
];
const PLACES=[
 {en:"Teknaf Wildlife Sanctuary",bn:"টেকনাফ বন্যপ্রাণী অভয়ারণ্য",area:"Cox's Bazar",note:{en:"One of the six confirmed locations in the 2015 national assessment.",bn:"২০১৫ সালের জাতীয় মূল্যায়নে ছয়টি নিশ্চিত জায়গার একটি।"}},
 {en:"Chunati Wildlife Sanctuary",bn:"চুনতি বন্যপ্রাণী অভয়ারণ্য",area:"Chattogram",note:{en:"Confirmed location, 2015 assessment.",bn:"নিশ্চিত জায়গা, ২০১৫ মূল্যায়ন।"}},
 {en:"Hazarikhil Wildlife Sanctuary",bn:"হাজারীখিল বন্যপ্রাণী অভয়ারণ্য",area:"Chattogram",note:{en:"Confirmed location; ferret badgers also sought along its streams.",bn:"নিশ্চিত জায়গা; এর ঝরনার ধারে ফেরেট ব্যাজারও খোঁজা হয়।"}},
 {en:"Dudpukuria–Dhopachari Wildlife Sanctuary",bn:"দুধপুকুরিয়া–ঢোপাছড়ি অভয়ারণ্য",area:"Chattogram",note:{en:"Confirmed location, 2015 assessment.",bn:"নিশ্চিত জায়গা, ২০১৫ মূল্যায়ন।"}},
 {en:"Inani Protected Area",bn:"ইনানী সুরক্ষিত এলাকা",area:"Cox's Bazar",note:{en:"Confirmed location, 2015 assessment.",bn:"নিশ্চিত জায়গা, ২০১৫ মূল্যায়ন।"}},
 {en:"Sajek Valley",bn:"সাজেক উপত্যকা",area:"Rangamati",note:{en:"Confirmed location, 2015 assessment.",bn:"নিশ্চিত জায়গা, ২০১৫ মূল্যায়ন।"}},
 {en:"Kassalong Reserve Forest",bn:"কাসালং সংরক্ষিত বন",area:"Chattogram Hill Tracts",note:{en:"Camera-trap detections reported in species dossiers.",bn:"প্রজাতি ডসিয়েতে ক্যামেরা-ট্র্যাপ শনাক্তের কথা বলা হয়েছে।"}},
 {en:"Lathitila Reserve Forest",bn:"লাঠিটিলা সংরক্ষিত বন",area:"Moulvibazar",note:{en:"Ferret badger (Melogale sp.) camera-trapped in the 2023 mammal survey of this northeastern rainforest.",bn:"এই উত্তর-পূর্বের বর্ষাবনে ২০২৩ সালের স্তন্যপায়ী জরিপে ফেরেট ব্যাজার ক্যামেরা ট্র্যাপে ধরা পড়ে।"}},
 {en:"Raghunandan Hill Reserve Forest",bn:"রঘুনন্দন পাহাড় সংরক্ষিত বন",area:"Habiganj",note:{en:"Greater hog badger camera-trap detections reported; part of the newer northeastern evidence.",bn:"বড় শূকর-ব্যাজারের ক্যামেরা-ট্র্যাপ শনাক্তের খবর; উত্তর-পূর্বের নতুন প্রমাণের অংশ।"}}
];
const QUIZ=[
 {q:{en:"Which hog badger is actually confirmed in Bangladesh?",bn:"বাংলাদেশে আসলে কোন শূকর-ব্যাজার নিশ্চিত?"},opts:[{en:"Greater hog badger",bn:"বড় শূকর-ব্যাজার"},{en:"Northern hog badger",bn:"উত্তরাঞ্চলীয় শূকর-ব্যাজার"},{en:"European badger",bn:"ইউরোপীয় ব্যাজার"}],ans:0},
 {q:{en:"What is the greater hog badger's IUCN status in Bangladesh (2015)?",bn:"বাংলাদেশে (২০১৫) বড় শূকর-ব্যাজারের আইইউসিএন অবস্থা কী?"},opts:[{en:"Least Concern",bn:"Least Concern"},{en:"Vulnerable",bn:"Vulnerable (বিপন্নপ্রায়)"},{en:"Extinct",bn:"বিলুপ্ত"}],ans:1},
 {q:{en:"How many greater hog badger records did the 2022 review trace (2001–2021)?",bn:"২০২২ সালের পর্যালোচনায় (২০০১–২০২১) কয়টি রেকর্ড পাওয়া গেছে?"},opts:[{en:"8",bn:"৮"},{en:"28",bn:"২৮"},{en:"280",bn:"২৮০"}],ans:1},
 {q:{en:"Ferret badgers were first recognised in Bangladesh in…",bn:"বাংলাদেশে ফেরেট ব্যাজার প্রথম শনাক্ত হয়…"},opts:[{en:"1908",bn:"১৯০৮"},{en:"2008",bn:"২০০৮"},{en:"2023",bn:"২০২৩"}],ans:1},
 {q:{en:"That first ferret badger was caught near a tea garden in…",bn:"সেই প্রথম ফেরেট ব্যাজার ধরা পড়েছিল চা-বাগানের কাছে…"},opts:[{en:"Moulvibazar",bn:"মৌলভীবাজার"},{en:"Dhaka",bn:"ঢাকা"},{en:"Khulna",bn:"খুলনা"}],ans:0},
 {q:{en:"A hog badger's snout is adapted for…",bn:"শূকর-ব্যাজারের নাক উপযোগী…"},opts:[{en:"Swimming",bn:"সাঁতারের জন্য"},{en:"Rooting in soil and leaf litter",bn:"মাটি ও পাতার আবর্জনা খোঁড়ার জন্য"},{en:"Climbing",bn:"গাছে ওঠার জন্য"}],ans:1},
 {q:{en:"Typical weight of a greater hog badger?",bn:"বড় শূকর-ব্যাজারের সাধারণ ওজন?"},opts:[{en:"1–3 kg",bn:"১–৩ কেজি"},{en:"7–14 kg",bn:"৭–১৪ কেজি"},{en:"40–50 kg",bn:"৪০–৫০ কেজি"}],ans:1},
 {q:{en:"If you photograph a 'northern hog badger' in Bangladesh, it would be…",bn:"বাংলাদেশে 'উত্তরাঞ্চলীয় শূকর-ব্যাজারের' ছবি তুললে তা হবে…"},opts:[{en:"Routine",bn:"সাধারণ ঘটনা"},{en:"The first valid national record",bn:"দেশের প্রথম বৈধ রেকর্ড"},{en:"Illegal",bn:"অবৈধ"}],ans:1}
];
const CLUES=[
 {id:"size",en:"About how big?",bn:"আকার কেমন?",opts:[{v:"big",en:"Dog-sized, stocky (7–14 kg feel)",bn:"কুকুরের মতো, গাট্টাগোট্টা (৭–১৪ কেজি)"},{v:"small",en:"Cat-sized or smaller (1–3 kg feel)",bn:"বিড়ালের মতো বা ছোট (১–৩ কেজি)"}]},
 {id:"snout",en:"Snout?",bn:"নাক কেমন?",opts:[{v:"pig",en:"Bare, pig-like, rooting in soil",bn:"খালি, শূকর-সদৃশ, মাটি খুঁড়ছে"},{v:"pointed",en:"Pointed, furred",bn:"সূঁচালো, লোমঢাকা"}]},
 {id:"stripe",en:"Head marking?",bn:"মাথার দাগ?",opts:[{v:"mask",en:"Ash-streaked mask",bn:"ছাইরঙা মুখোশ-দাগ"},{v:"crown",en:"Pale stripe crown → shoulders",bn:"মাথা থেকে কাঁধে হালকা ডোরা"},{v:"none",en:"Not seen clearly",bn:"স্পষ্ট দেখা যায়নি"}]},
 {id:"habitat",en:"Where?",bn:"কোথায়?",opts:[{v:"hill",en:"Hill evergreen forest floor",bn:"পাহাড়ি চিরসবুজ বনতল"},{v:"stream",en:"Near a hill stream / tea-garden edge",bn:"পাহাড়ি ঝরনা / চা-বাগানের ধারে"},{v:"village",en:"Village / homestead at night",bn:"রাতে গ্রাম / বাড়ির আঙিনায়"}]}
];
function identify(ans){
 const score={"greater-hog":0,"large-toothed-ferret":0};
 if(ans.size==="big")score["greater-hog"]+=3; if(ans.size==="small")score["large-toothed-ferret"]+=3;
 if(ans.snout==="pig")score["greater-hog"]+=3; if(ans.snout==="pointed")score["large-toothed-ferret"]+=2;
 if(ans.stripe==="mask")score["greater-hog"]+=2; if(ans.stripe==="crown")score["large-toothed-ferret"]+=3;
 if(ans.habitat==="hill")score["greater-hog"]+=1; if(ans.habitat==="stream")score["large-toothed-ferret"]+=1;
 const ranked=Object.entries(score).map(([id,s])=>({id,score:s})).sort((a,b)=>b.score-a.score);
 const top=ranked[0],second=ranked[1];
 let verdict="weak";
 if(top.score>=6&&top.score-second.score>=3)verdict="strong";
 else if(top.score>=3&&top.score>second.score)verdict="possible";
 return {ranked,verdict,best:verdict==="weak"?null:top.id};
}
function weightFit(kg){
 if(typeof kg!=="number"||!isFinite(kg)||kg<=0||kg>60)return {ok:false,error:"range"};
 const fits=SPECIES.filter(s=>s.kg&&kg>=s.kg[0]&&kg<=s.kg[1]).map(s=>s.id);
 return {ok:true,kg,fits,pctOfMax:Math.round(kg/14*100)};
}
function validateLog(e,today){
 const errors=[];
 if(!e||typeof e!=="object")return ["entry"];
 if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||""))errors.push("date-format");
 else{const d=new Date(e.date+"T00:00:00Z");if(isNaN(d)||d.toISOString().slice(0,10)!==e.date)errors.push("date-real");
  if(today&&e.date>today)errors.push("date-future");}
 if(!e.place||!String(e.place).trim())errors.push("place");
 if(!["seen","sign","heard","photo"].includes(e.kind))errors.push("kind");
 if(!SPECIES.some(s=>s.id===e.species)&&e.species!=="unknown")errors.push("species");
 const n=Number(e.count);if(!Number.isInteger(n)||n<1||n>50)errors.push("count");
 return errors;
}
function logStats(list){
 const byKind={},bySpecies={};let animals=0;
 for(const e of list){byKind[e.kind]=(byKind[e.kind]||0)+1;bySpecies[e.species]=(bySpecies[e.species]||0)+1;animals+=Number(e.count)||0;}
 return {entries:list.length,animals,byKind,bySpecies};
}
function searchPlaces(q){
 const s=String(q||"").trim().toLowerCase();if(!s)return PLACES.slice();
 return PLACES.filter(p=>(p.en+" "+p.bn+" "+p.area).toLowerCase().includes(s));
}
function searchSpecies(q,status){
 const s=String(q||"").trim().toLowerCase();
 return SPECIES.filter(sp=>(!status||status==="all"||sp.status===status)&&(!s||(sp.en.name+" "+sp.bn.name+" "+sp.sci+" "+sp.en.also).toLowerCase().includes(s)));
}
function gradeQuiz(answers){
 let score=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.ans)score++;});
 return {score,total:QUIZ.length};
}
const BN_DIGITS="০১২৩৪৫৬৭৮৯";
function bnNum(v){return String(v).replace(/[0-9]/g,d=>BN_DIGITS[+d]);}
const api={FACTS,SPECIES,PLACES,QUIZ,CLUES,identify,weightFit,validateLog,logStats,searchPlaces,searchSpecies,gradeQuiz,bnNum};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.BadgerCore=api;
