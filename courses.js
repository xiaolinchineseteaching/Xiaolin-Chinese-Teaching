const courses = [
 {id:'hsk1',title:'HSK 1 · Beginner',level:'BEGINNER',desc:'Build your foundation with essential words and simple sentences.',playlist:'PL-xEf99u1CLAh9yMdNkYlGiL7cSn8XvcJ',videoCount:44,type:'playlist'},
 {id:'hsk2',title:'HSK 2 · Elementary',level:'ELEMENTARY',desc:'Expand everyday vocabulary and communicate in familiar situations.',playlist:'PL-xEf99u1CLCCLw5msAli-QpVSiSg26pJ',videoCount:38,type:'playlist'},
 {id:'hsk3',title:'HSK 3 · Pre-intermediate',level:'PRE-INTERMEDIATE',desc:'Build longer sentences and strengthen reading and listening skills.',playlist:'PL-xEf99u1CLDb07zt6ec5oWYTJzTJaBc5',videoCount:61,type:'playlist'},
 {id:'hsk4a',title:'HSK 4 上 · Intermediate',level:'INTERMEDIATE · PART 1',desc:'Study the first part of HSK 4 vocabulary, grammar and practical communication.',playlist:'PL-xEf99u1CLBhAwsUphT2_NPqlllbfwQf',videoCount:35,type:'playlist'},
 {id:'hsk4b',title:'HSK 4 下 · Intermediate',level:'INTERMEDIATE · PART 2',desc:'Continue HSK 4 with the second part of the course.',playlist:'PL-xEf99u1CLDe4v2LaMTXIly3IkSGf7hJ',videoCount:31,type:'playlist'},
 {id:'hsk5a',title:'HSK 5 上 · Upper intermediate',level:'UPPER INTERMEDIATE · PART 1',desc:'Develop advanced reading, vocabulary and expression in the first part of HSK 5.',playlist:'PL-xEf99u1CLAtQ0c2E3aznv74MUAHynHY',videoCount:73,type:'playlist'},
 {id:'hsk5b',title:'HSK 5 下 · Upper intermediate',level:'UPPER INTERMEDIATE · PART 2',desc:'Continue your HSK 5 studies with the second part of the course.',playlist:'PL-xEf99u1CLDn66TTalCF-uiWHKl78igD',videoCount:51,type:'playlist'},
 {id:'hsk6',title:'HSK 6 · Advanced',level:'ADVANCED',desc:'Challenge yourself with advanced Chinese and exam preparation.',playlist:'PL-xEf99u1CLBhzKejzQkvF5UfiT87SW7c',videoCount:13,type:'playlist'},
 {id:'hskk',title:'HSKK · Speaking tests',level:'SPEAKING',desc:'Practise spoken Chinese with elementary, intermediate and advanced mock tests.',query:'HSKK mock test',type:'search'},
 {id:'listening',title:'HSK Listening & Mock Tests',level:'EXAM PRACTICE',desc:'Find listening practice and mock tests across HSK levels 1–6.',query:'HSK listening mock test',type:'search'},
 {id:'grammar',title:'Grammar, vocabulary & podcasts',level:'EXTRA PRACTICE',desc:'Explore grammar explanations, vocabulary lessons, podcasts and other channel topics.',query:'Chinese grammar vocabulary podcast',type:'search'}
];
const progressKey='xiaolinCourseProgressV2';
let completed=JSON.parse(localStorage.getItem(progressKey)||'[]');
const courseGrid=document.getElementById('courseGrid');
let currentCourse=null;
function isComplete(id){return completed.includes(id);}

const categoryParam=new URLSearchParams(location.search).get('category')||'all';
const comingSoonCategories={
 hanyu:{title:'Hanyu',subtitle:'A thoughtful Chinese learning journey is on its way.'},
 'developing-chinese':{title:'Developing Chinese',subtitle:'We are preparing a structured programme to support your next step in Chinese.'},
 psle:{title:'PSLE Chinese',subtitle:'Focused learning resources for Singapore PSLE Chinese students are coming soon.'}
};
const comingSoon=comingSoonCategories[categoryParam];
if(comingSoon){
 document.title=comingSoon.title+' | Coming Soon | Xiaolin Chinese Teaching';
 const heading=document.querySelector('#courses h2');
 if(heading)heading.textContent=comingSoon.title;
 const intro=document.querySelector('#courses .section-heading p');
 if(intro)intro.textContent='A new learning experience is being prepared for you.';
 document.querySelector('.course-intro-banner')?.remove();
 courseGrid.hidden=true;
 document.getElementById('lessonWorkspace').hidden=true;
 document.querySelector('#courses .table-note')?.setAttribute('hidden','');
 const panel=document.createElement('section');
 panel.className='course-coming-soon';
 panel.setAttribute('aria-labelledby','comingSoonTitle');
 panel.innerHTML='<div class="coming-soon-orbit" aria-hidden="true"><span>林</span><i></i><i></i><i></i></div><div class="coming-soon-copy"><span class="eyebrow">A NEW LEARNING EXPERIENCE</span><h3 id="comingSoonTitle"><span class="coming-word">Coming</span> <span class="soon-word">Soon</span><span class="coming-dots" aria-hidden="true">...</span></h3><p class="coming-soon-subtitle"></p><p class="coming-soon-thanks">Thank you for your interest, patience, and understanding.</p><span class="coming-soon-note">We look forward to learning Chinese together with you.</span></div>';
 panel.querySelector('.coming-soon-subtitle').textContent=comingSoon.subtitle;
 document.querySelector('#courses .section-heading').after(panel);
 const motionStyle=document.createElement('style');
 motionStyle.textContent=`
 #courses .course-coming-soon{position:relative;isolation:isolate;overflow:hidden;min-height:390px;margin-top:12px;padding:58px 30px;display:flex;align-items:center;justify-content:center;gap:clamp(30px,7vw,90px);background:linear-gradient(125deg,#fbf6f0 0%,#fff 52%,#f5eee6 100%);border:1px solid #eee3d7;border-radius:18px;text-align:center}
 #courses .course-coming-soon:before,#courses .course-coming-soon:after{content:"";position:absolute;width:260px;height:260px;border:1px solid rgba(169,50,44,.09);border-radius:50%;z-index:-1}
 #courses .course-coming-soon:before{left:-100px;top:-120px}
 #courses .course-coming-soon:after{right:-100px;bottom:-150px;width:340px;height:340px}
 .coming-soon-orbit{position:relative;display:grid;place-items:center;width:150px;height:150px;flex:0 0 150px;border:1px solid #d9c5ad;border-radius:50%;background:#fffaf4;box-shadow:0 15px 40px rgba(91,58,35,.08);animation:comingFloat 4s ease-in-out infinite}
 .coming-soon-orbit span{font:64px "Noto Sans SC",serif;color:#a9322c}
 .coming-soon-orbit i{position:absolute;width:10px;height:10px;border-radius:50%;background:#c69b58;top:8px;left:50%;transform:translateX(-50%);box-shadow:0 0 0 6px rgba(198,155,88,.12)}
 .coming-soon-orbit i:nth-child(2){top:auto;left:12px;bottom:34px;background:#a9322c}
 .coming-soon-orbit i:nth-child(3){top:auto;left:auto;right:10px;bottom:38px;background:#d9b58b}
 .coming-soon-copy{max-width:570px}
 .coming-soon-copy>.eyebrow{justify-content:center}
 .coming-soon-copy h3{margin:18px 0 16px;font-size:clamp(42px,6vw,68px);line-height:1.05;letter-spacing:-.065em;color:#292522}
 .coming-word{color:#a9322c;display:inline-block;animation:comingReveal 1.1s both}
 .soon-word{display:inline-block;animation:comingReveal 1.1s .2s both}
 .coming-dots{display:inline-block;color:#c69b58;animation:dotPulse 1.5s ease-in-out infinite}
 .coming-soon-subtitle{margin:0 auto 14px;max-width:460px;color:#71685f;font-size:15px;line-height:1.8}
 .coming-soon-thanks{margin:0 0 10px;color:#a9322c;font-size:14px;font-weight:700}
 .coming-soon-note{font-size:11px;letter-spacing:.04em;color:#93877b}
 @keyframes comingFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
 @keyframes comingReveal{from{opacity:0;transform:translateY(15px);filter:blur(5px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}
 @keyframes dotPulse{0%,100%{opacity:.35;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}
 @media(max-width:680px){#courses .course-coming-soon{min-height:350px;padding:42px 20px;flex-direction:column;gap:25px}.coming-soon-orbit{width:112px;height:112px;flex-basis:112px}.coming-soon-orbit span{font-size:48px}.coming-soon-copy h3{font-size:clamp(40px,12vw,56px)}.coming-soon-subtitle{font-size:13px}}
 @media(prefers-reduced-motion:reduce){.coming-soon-orbit,.coming-word,.soon-word,.coming-dots{animation:none!important}}
 `;
 document.head.appendChild(motionStyle);
}

const visibleCourses=categoryParam==='hsk'?courses.filter(c=>/^hsk[1-6]/.test(c.id)):categoryParam==='all'?courses:[];
function renderCourses(){
 const heading=document.querySelector('#courses h2');if(heading)heading.textContent=categoryParam==='hsk'?'HSK Courses':categoryParam==='all'?'Explore our courses':categoryParam.toUpperCase()+' Courses';
 const intro=document.querySelector('#courses .section-heading p');if(intro&&categoryParam==='hsk')intro.textContent='Choose your HSK level to view its lessons and enter the online classroom.';
 courseGrid.innerHTML=visibleCourses.map((c,i)=>{const done=isComplete(c.id),pct=done?100:0;return '<article class="course-card '+(i<3?'beginner':i<6?'intermediate':'advanced')+' '+(currentCourse&&currentCourse.id===c.id?'selected-course':'')+'"><div class="course-top"><span class="course-icon">'+['初','二','三','四','五','六','口','听','文','听','文'][i]+'</span><span class="level-tag">'+c.level+'</span></div><h3>'+c.title+'</h3><p>'+c.desc+'</p><div class="course-card-progress"><div><span>Course progress</span><strong>'+pct+'%</strong></div><div class="course-mini-track"><span style="width:'+pct+'%"></span></div></div><div class="course-card-foot"><span>'+(done?'✓ Completed':(c.videoCount?c.videoCount+' videos':'Explore videos'))+'</span><button type="button" data-course="'+c.id+'">'+(currentCourse&&currentCourse.id===c.id?'Selected · Open':'Open classroom →')+'</button></div></article>';}).join('');

}
function openCourse(id){
 currentCourse=courses.find(c=>c.id===id)||visibleCourses[0]||courses[0];
 location.href='classroom.html?course='+encodeURIComponent(currentCourse.id);
 return;let url,title;
 if(currentCourse.type==='playlist'){url='https://www.youtube-nocookie.com/embed/videoseries?list='+currentCourse.playlist;title=currentCourse.title+' playlist';document.getElementById('openPlaylist').href='https://www.youtube.com/playlist?list='+currentCourse.playlist;}
 else{url='https://www.youtube-nocookie.com/embed?listType=search&list='+encodeURIComponent('Xiaolin Chinese Teaching '+currentCourse.query);title=currentCourse.title+' videos';document.getElementById('openPlaylist').href='https://www.youtube.com/results?search_query='+encodeURIComponent('Xiaolin Chinese Teaching '+currentCourse.query);}
 document.getElementById('coursePlayer').src=url;document.getElementById('lessonTitle').textContent=title;document.getElementById('lessonDescription').textContent=currentCourse.desc+(currentCourse.type==='search'?' Select a relevant result in YouTube to start learning.':' Play the playlist below; use the playlist menu to choose a lesson.');
 const done=isComplete(id),pct=done?100:0;document.getElementById('lessonStatus').textContent=done?'Course completed':'In progress · 0%';
 document.getElementById('selectedCourseProgress').innerHTML='<div class="selected-progress-label"><strong>'+currentCourse.title+'</strong><span>'+pct+'% complete</span></div><div class="selected-progress-track"><span style="width:'+pct+'%"></span></div><small>'+(done?'You have marked this course as complete.':'Mark this course complete when you finish studying its playlist.')+'</small>';
 document.getElementById('completeLesson').textContent=done?'✓ Completed — mark incomplete':'✓ Mark this course complete';
 renderCourses();

}
courseGrid.addEventListener('click',event=>{const button=event.target.closest('[data-course]');if(button){openCourse(button.dataset.course);}});
document.getElementById('completeLesson').addEventListener('click',()=>{if(isComplete(currentCourse.id))completed=completed.filter(x=>x!==currentCourse.id);else completed.push(currentCourse.id);localStorage.setItem(progressKey,JSON.stringify(completed));openCourse(currentCourse.id);});
const params=new URLSearchParams(location.search);const requestedCourse=params.get('course');if(requestedCourse&&courses.some(c=>c.id===requestedCourse))openCourse(requestedCourse);else renderCourses();
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mainNav').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();