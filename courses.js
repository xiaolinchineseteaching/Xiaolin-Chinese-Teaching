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