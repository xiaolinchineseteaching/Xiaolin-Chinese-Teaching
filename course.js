const courseCatalog = {
 hsk1:{name:'HSK 1 · Beginner',description:'Build your foundation with essential words and simple sentences.',playlist:'PL-xEf99u1CLAh9yMdNkYlGiL7cSn8XvcJ',count:44},
 hsk2:{name:'HSK 2 · Elementary',description:'Expand everyday vocabulary and communicate in familiar situations.',playlist:'PL-xEf99u1CLCCLw5msAli-QpVSiSg26pJ',count:38},
 hsk3:{name:'HSK 3 · Pre-intermediate',description:'Build longer sentences and strengthen reading and listening skills.',playlist:'PL-xEf99u1CLDb07zt6ec5oWYTJzTJaBc5',count:61},
 hsk4a:{name:'HSK 4 上 · Intermediate · Part 1',description:'Study the first part of HSK 4 vocabulary, grammar and practical communication.',playlist:'PL-xEf99u1CLBhAwsUphT2_NPqlllbfwQf',count:35},
 hsk4b:{name:'HSK 4 下 · Intermediate · Part 2',description:'Continue HSK 4 with the second part of the course.',playlist:'PL-xEf99u1CLDe4v2LaMTXIly3IkSGf7hJ',count:31},
 hsk5a:{name:'HSK 5 上 · Upper intermediate · Part 1',description:'Develop advanced reading, vocabulary and expression in the first part of HSK 5.',playlist:'PL-xEf99u1CLAtQ0c2E3aznv74MUAHynHY',count:73},
 hsk5b:{name:'HSK 5 下 · Upper intermediate · Part 2',description:'Continue your HSK 5 studies with the second part of the course.',playlist:'PL-xEf99u1CLDn66TTalCF-uiWHKl78igD',count:51},
 hsk6:{name:'HSK 6 · Advanced',description:'Challenge yourself with advanced Chinese and exam preparation.',playlist:'PL-xEf99u1CLBhzKejzQkvF5UfiT87SW7c',count:13}
};
const hsk1Lessons = [
  "Basic Chinese HSK 1 Day 1 - Initial (1) #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 2 - Final (1) & Tones #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 3- Chinese Syllables #XiaolinChineseTeaching",
  "Basic Chinese HSK 1 Day 4 - Initial 2 & Final 2 #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 5 - The Neutral Tone - #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 6 - Strokes of Chinese Character #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 7 - Lesson 1 - Hello #xiaolinchineseteaching #hsk #hsk1 #xiaolin #chinese",
  "Basic Chinese HSK 1 Day 8 - Lesson 2 - Thank you (谢谢）- #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 9 - Lesson3 - What's your name? #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 10 - Lesson 3 - 你叫什么名字？ #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 11 - Lesson 3 - #Workbook #exercises #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 12 - Lesson4 she is my Chinese teacher #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 13 - Lesson 4 - #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 14 - Lesson4 - Workbook #exercise #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 15 - Lesson5 - 她女儿今年二十岁 #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 16 - Lesson5 #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 17 - Lesson5 - 她女儿今年二十岁了 #workbook #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 17 - Lesson6 我会说汉语 #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day18 - Lesson6 - 我会说汉语 #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day19 — Lesson6 #workbook #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day19 - Lesson7 #Vocabulary #XiaolinChineseTeaching",
  "Basic Chinese HSK 1 Day20 - Lesson7 #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day21 - Lesson7 #workbook #xiaolinchineseteaching",
  "#HSK 1 #Lesson 8 #我想喝茶",
  "Basic Chinese HSK 1 Day-22 Lesson8 #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 23 - Lesson9 - #vocabulary #text #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 24 - Lesson9 #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 25 - Lesson9 - #workbook #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 25- Lesson10 - 我能坐这儿吗 #vocabulary #text #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 26 - Lesson10 #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 27 - Lesson10 #workbook #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Da y27 - Lesson11 #vocabulary #text #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day28 - Lesson11 #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 29 - Lesson12 #vocabulary #text #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 30 - Lesson12 #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 31 - Lesson13 #vocabulary #text #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 32 - Lesson13 #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 33 - Lesson14 #vocabulary #text #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 34 - Lesson14 #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 35 - Lesson15 #vocabulary #text #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 36 - Lesson15 #grammar #notes #xiaolinchineseteaching",
  "Basic Chinese HSK 1 Day 37 - Lesson15 #workbook #xiaolinchineseteaching",
  "HSK 1 Mock Test - Listening test with answer #xiaolinchineseteaching",
  "HSK 1 Mock Test—Listening test with answer #H11008 #xiaolinchineseteaching"
];
const hsk1VideoIds = [
  "D0Uq-X3ayQY",
  "fJtIXsISjNg",
  "3qWTee40aUY",
  "5-eMVhsD1ng",
  "WBrFEtcWX7Q",
  "tzc5ImgYG2E",
  "BgVJ9AdicY8",
  "bJhPGNmEhZw",
  "10E7Lki2YK0",
  "fDN9jrEp92I",
  "NGvdGC0nUDk",
  "9C-VFaycWbU",
  "mRQPifv_V20",
  "b9slENO7Pgs",
  "MikYIvGVQ2Q",
  "yqxP_ZWoWsY",
  "bNkAzOuqSbg",
  "dgtdwuKOxj8",
  "4bitpz00dew",
  "SpuM1Pr0QxM",
  "4uhlUmSxE6s",
  "dFpTAuyBOvQ",
  "_qYNfR9V-bM",
  "NqEAKsVjXHc",
  "EEErxVWzsc4",
  "wM4Sz7Z3SyY",
  "m_K50KkI6gc",
  "Wy-uquyqO5Y",
  "4SgwiLcxbmg",
  "pF0hXtbjYOo",
  "HANMRGck698",
  "epcADKFlXCs",
  "ro_OOOKkLOw",
  "RykaPzUfCXU",
  "dIy9PtKkQ-0",
  "Di4yuEvS3CU",
  "gJOf1Ff6MLM",
  "ROA7v689SO4",
  "sjZiOtf51Q4",
  "pf6jYN9HIvM",
  "c9LCq5hmFTM",
  "oZEu--A_gqU",
  "4oXb1qyGvDA",
  "Lum1uyo_DbU"
];
const hsk2VideoIds = [
  "FosW5biIOL8",
  "gLAHXyTlV7E",
  "COvuCVNRnfg",
  "8AHLR7pVCLA",
  "ASOgKKYhCDQ",
  "ynmnAXLxfII",
  "pAgDUC0WovE",
  "uMs85Rfyp28",
  "hFhiMbrpw1I",
  "zqu52ifkNbY",
  "rUNL9gfDfSs",
  "zfeQ-Q3wGLA",
  "pCQBS2M0rew",
  "qJ-garSjbHs",
  "sgPHa29E09M",
  "C1v9STovUCQ",
  "63YzIvnttl4",
  "2HBzvB_gnFg",
  "rxFOHjUuBIw",
  "pOlONG9CgH4",
  "_KGNGNJaFmI",
  "80bG2xRUkmQ",
  "Q9b0nPZjRYM",
  "qaDriCvRaiY",
  "h3TGsPIRQmg",
  "cREtddeMtNM",
  "1SsQl5dYJr4",
  "RLqsvPJ4QgA",
  "zSA-r1MLT7U",
  "wX14xrL8ln8",
  "-stL8h1MkDw",
  "Hmt-vd07wNY",
  "w-88AUTyQ3I",
  "GVGx4lqCNlg",
  "-DTctprSfVU",
  "87C1XBXXDiU",
  "tU-t2PorWlM",
  "FXLBij0WJJs"
];
const hsk3VideoIds = [
  "CvG6EvAiaTo",
  "5ouxk4HDj20",
  "orHgvdHncAE",
  "itSDR7EVjdE",
  "BtP13SEe6hg",
  "YqmxtckvHs8",
  "dVMRq2pul2s",
  "sQwBARfomWk",
  "wbwACSnzclY",
  "Y2_LDJviXI0",
  "QQ4FQx7qvF0",
  "OtVEoyBQnnk",
  "n8T8W8daOkg",
  "AQZJspl_-Yo",
  "QHibUQEHT58",
  "DgAiah2J4sk",
  "U7Bwz2JrP28",
  "AUbjr0Sa3Cw",
  "mDodbyzNITM",
  "GUjLsCmvaeU",
  "16oPD1Usu7c",
  "laiE-jS1dKQ",
  "EsvSbaNJapY",
  "RcQRFUizoxY",
  "EAGXr7IXWFk",
  "q2VwQQZnJgs",
  "d6ls0oBwwQ8",
  "XZd3HQBCtrk",
  "xDj1zGI006s",
  "sjunFHNyIpg",
  "nxJNBg0xJL4",
  "I8vRqm1NoxU",
  "_c9d9sk65mc",
  "JlgOmGAOrtU",
  "Frqj9sPkvPo",
  "cBA1SQljZfQ",
  "pVozG2deC6Y",
  "pvkSOL1slpw",
  "EuCShYCJWXU",
  "5qSF3aiFmkE",
  "JsHYBHtiulw",
  "z2kHpaJa0ZU",
  "_BBRryWCCqQ",
  "a4zzj6wTHdU",
  "30KwBhHKBTU",
  "g6qqSU9sj8s",
  "As9Evz0vpE4",
  "TQ7bI3a_W5U",
  "XN5GxPqBmsI",
  "WDP9AhpdefM",
  "JfnWijyiQf0",
  "CkkqTthF6fs",
  "ewtRBvD3LwM",
  "71n97A__qDU",
  "wFrTdjW3Yo0",
  "Pn6bk1G2Qbw",
  "oNkrWgmHkzY",
  "XWvbFzooe-Q",
  "XwE1BTPAnl4",
  "-surJiJcmfw",
  "3HeE09-N0Vo"
];
const params=new URLSearchParams(window.location.search);
const courseId=params.get('course')||'hsk1';
const course=courseCatalog[courseId];
const list=document.getElementById('lessonList');
const player=document.getElementById('lessonPlayer');
const progressKey='xiaolinLessonProgressV1';
const commentKey='xiaolinLessonCommentsV1';
let ytPlayer=null;
let ytReady=false;
window.onYouTubeIframeAPIReady=function(){
 if(!course)return;
 ytPlayer=new YT.Player('lessonPlayer',{width:'100%',height:'100%',videoId:'',playerVars:{playsinline:1,rel:0},events:{onReady:function(){ytReady=true;cueCurrentLesson();}}});
};
function cueCurrentLesson(){if(ytReady&&ytPlayer&&course){if(courseId==='hsk1'&&hsk1VideoIds[current]){ytPlayer.cueVideoById(hsk1VideoIds[current]);}else if(courseId==='hsk2'&&hsk2VideoIds[current]){ytPlayer.cueVideoById(hsk2VideoIds[current]);}else if(courseId==='hsk3'&&hsk3VideoIds[current]){ytPlayer.cueVideoById(hsk3VideoIds[current]);}else{ytPlayer.cuePlaylist({list:course.playlist,listType:'playlist',index:current});}}}

let saved={};
try{saved=JSON.parse(localStorage.getItem(progressKey)||'{}')}catch(e){saved={}}
if(!saved[courseId])saved[courseId]=[];
let current=0;
const completed=()=>saved[courseId]||[];
const lessonLabel=i=>courseId==='hsk1'?(hsk1Lessons[i]||('Video lesson '+String(i+1).padStart(2,'0'))):(courseId==='hsk2'?'HSK 2 · Video lesson '+String(i+1).padStart(2,'0'):(courseId==='hsk3'?'HSK 3 · Video lesson '+String(i+1).padStart(2,'0'):'Video lesson '+String(i+1).padStart(2,'0')));
function save(){localStorage.setItem(progressKey,JSON.stringify(saved))}
function renderList(){
 list.innerHTML='';
 for(let i=0;i<course.count;i++){
  const b=document.createElement('button');b.type='button';b.className='lesson-row'+(i===current?' active':'')+(completed().includes(i)?' completed':'');
  b.innerHTML='<span class="lesson-row-number">'+String(i+1).padStart(2,'0')+'</span><span class="lesson-row-title">'+lessonLabel(i)+'</span><span class="lesson-row-check">'+(completed().includes(i)?'✓':'')+'</span>';
  b.addEventListener('click',()=>selectLesson(i));list.appendChild(b);
 }
 const done=completed().length,pct=Math.round(done/course.count*100);
 document.getElementById('completionCount').textContent=done+' / '+course.count;
 document.getElementById('curriculumProgress').style.width=pct+'%';
}
function renderComments(){
 const key=courseId+'-'+current;
 let all={};try{all=JSON.parse(localStorage.getItem(commentKey)||'{}')}catch(e){all={}}
 const items=Array.isArray(all[key])?all[key]:[];
 const list=document.getElementById('commentList');list.innerHTML='';
 document.getElementById('commentCount').textContent=items.length+' '+(items.length===1?'comment':'comments');
 if(!items.length){const empty=document.createElement('p');empty.className='no-comments';empty.textContent='No comments yet. Be the first to start the discussion.';list.appendChild(empty);return;}
 items.slice().reverse().forEach((item,reverseIndex)=>{const actualIndex=items.length-1-reverseIndex;const article=document.createElement('article');article.className='student-comment';const top=document.createElement('div');top.className='student-comment-top';const name=document.createElement('strong');name.textContent=item.name;const date=document.createElement('time');date.textContent=item.date;top.append(name,date);const body=document.createElement('p');body.textContent=item.text;article.append(top,body);
 const replies=document.createElement('div');replies.className='comment-replies';(item.replies||[]).forEach(reply=>{const r=document.createElement('div');r.className='comment-reply';const rn=document.createElement('strong');rn.textContent=reply.name;const rd=document.createElement('time');rd.textContent=reply.date;const rp=document.createElement('p');rp.textContent=reply.text;r.append(rn,rd,rp);replies.appendChild(r);});
 const form=document.createElement('form');form.className='reply-form';const nm=document.createElement('input');nm.maxLength=40;nm.placeholder='Your name';nm.required=true;nm.setAttribute('aria-label','Your name for reply');const tx=document.createElement('input');tx.maxLength=500;tx.placeholder='Write a reply…';tx.required=true;tx.setAttribute('aria-label','Reply text');const submit=document.createElement('button');submit.type='submit';submit.textContent='Reply';form.append(nm,tx,submit);form.addEventListener('submit',e=>{e.preventDefault();const n=nm.value.trim(),t=tx.value.trim();if(!n||!t)return;let store={};try{store=JSON.parse(localStorage.getItem(commentKey)||'{}')}catch(err){store={}}const bucket=store[key]||[];if(!bucket[actualIndex].replies)bucket[actualIndex].replies=[];bucket[actualIndex].replies.push({name:n,text:t,date:new Date().toLocaleString()});store[key]=bucket;localStorage.setItem(commentKey,JSON.stringify(store));renderComments();});
 article.append(replies,form);list.appendChild(article);});
}
function selectLesson(i){
 current=Math.max(0,Math.min(course.count-1,i));
 cueCurrentLesson();
 document.getElementById('lessonPosition').textContent='LESSON '+String(current+1).padStart(2,'0')+' OF '+String(course.count).padStart(2,'0');
 document.getElementById('lessonName').textContent=lessonLabel(current);
 document.getElementById('lessonDoneStatus').textContent=completed().includes(current)?'COMPLETED':'NOT COMPLETED';
 document.getElementById('markLesson').textContent=completed().includes(current)?'✓ Completed — undo':'✓ Mark as complete';
 document.getElementById('previousLesson').disabled=current===0;
 document.getElementById('nextLesson').textContent=current===course.count-1?'Finish course':'Next lesson →';
 renderList();renderComments();
 const active=list.querySelector('.lesson-row.active');if(active)active.scrollIntoView({block:'nearest'});
}
function toggleComplete(){
 const done=completed(),at=done.indexOf(current);
 if(at>=0)done.splice(at,1);else done.push(current);
 saved[courseId]=done;save();selectLesson(current);
}
if(!course){
 document.getElementById('courseName').textContent='Course coming soon';
 document.getElementById('courseDescription').textContent='This course is being organized. Please return to the course library.';
 document.getElementById('courseCount').textContent='—';
 list.innerHTML='<p class="course-unavailable">The individual lesson list is not ready yet.</p>';
 document.getElementById('lessonName').textContent='Course lessons are being prepared';
 document.getElementById('lessonNote').textContent='We will add the confirmed playlist and lesson order when the course content is ready.';
 document.getElementById('lessonPlayer').style.display='none';
 document.querySelector('.lesson-navigation').style.display='none';
}else{
 document.title=course.name+' | Xiaolin Chinese Teaching';
 document.getElementById('courseName').textContent=course.name;
 document.getElementById('courseDescription').textContent=course.description;
 document.getElementById('courseCount').textContent=course.count;
 document.getElementById('openYoutube').href='https://www.youtube.com/playlist?list='+course.playlist;
 document.getElementById('lessonNote').textContent='Watch this video in order, then use Next lesson to continue. Your completed lesson markers are saved in this browser for now.';
 document.getElementById('lessonQuizMessage').textContent='Quiz questions for this lesson will be added after its actual video title and teaching content are confirmed. The quiz area is ready for multiple choice, true/false, matching and sentence-order exercises.';
 renderList();selectLesson(0);
}
document.getElementById('previousLesson').addEventListener('click',()=>selectLesson(current-1));
document.getElementById('nextLesson').addEventListener('click',()=>selectLesson(current===course.count-1?0:current+1));
document.getElementById('markLesson').addEventListener('click',toggleComplete);
document.getElementById('commentForm').addEventListener('submit',e=>{
 e.preventDefault();const name=document.getElementById('studentName').value.trim();const value=document.getElementById('studentComment').value.trim();if(!name||!value)return;
 const key=courseId+'-'+current;let all={};try{all=JSON.parse(localStorage.getItem(commentKey)||'{}')}catch(err){all={}}
 if(!Array.isArray(all[key]))all[key]=[];all[key].push({name,text:value,date:new Date().toLocaleString()});localStorage.setItem(commentKey,JSON.stringify(all));document.getElementById('studentComment').value='';renderComments();
});
document.getElementById('year').textContent=new Date().getFullYear();
