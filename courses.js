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
let activeCategory='all';
const courseGrid=document.getElementById('courseGrid');
function renderCourses(){
 const visible=courses.filter(c=>activeCategory==='all'||(activeCategory==='hsk'&&c.id.startsWith('hsk')));
 document.getElementById('courseFilterMessage').textContent=visible.length?'Showing '+visible.length+' course units.':({hanyu:'Hanyu courses will be added here soon.', 'developing-chinese':'Developing Chinese courses will be added here soon.',psle:'PSLE Chinese courses will be added here soon.'}[activeCategory]||'No courses are available in this category yet.');
 courseGrid.innerHTML=visible.map((c)=>`<article class="course-card ${i<3?'beginner':i<6?'intermediate':'advanced'}"><div class="course-top"><span class="course-icon">${['初','二','三','四','五','六','口','听','文','听','文'][i]}</span><span class="level-tag">${c.level}</span></div><h3>${c.title}</h3><p>${c.desc}</p><div class="course-card-foot"><span>${completed.includes(c.id)?'✓ Completed':(c.videoCount?c.videoCount+' videos':'Explore videos')}</span><button type="button" data-course="${c.id}">Open classroom →</button></div></article>`).join('');
 courseGrid.querySelectorAll('[data-course]').forEach(b=>b.addEventListener('click',()=>openCourse(b.dataset.course)));
 updateProgress();
}
function updateProgress(){const n=completed.length,pct=Math.round(n/courses.length*100);document.getElementById('progressText').textContent=`${n} of ${courses.length} course sections completed`;document.getElementById('progressPercent').textContent=pct+'%';document.getElementById('overallProgress').style.width=pct+'%';}
let currentCourse=courses[0];
function openCourse(id){
 currentCourse=courses.find(c=>c.id===id)||courses[0];let url,title;
 if(currentCourse.type==='playlist'){url=`https://www.youtube-nocookie.com/embed/videoseries?list=${currentCourse.playlist}`;title=currentCourse.title+' playlist';document.getElementById('openPlaylist').href=`https://www.youtube.com/playlist?list=${currentCourse.playlist}`;}
 else{url=`https://www.youtube-nocookie.com/embed?listType=search&list=${encodeURIComponent('Xiaolin Chinese Teaching '+currentCourse.query)}`;title=currentCourse.title+' videos';document.getElementById('openPlaylist').href=`https://www.youtube.com/results?search_query=${encodeURIComponent('Xiaolin Chinese Teaching '+currentCourse.query)}`;}
 document.getElementById('coursePlayer').src=url;document.getElementById('lessonTitle').textContent=title;document.getElementById('lessonDescription').textContent=currentCourse.desc+(currentCourse.type==='search'?' Select a relevant result in YouTube to start learning.':' Play the playlist below; use the playlist menu to choose a lesson.');document.getElementById('lessonStatus').textContent=completed.includes(id)?'Course completed':'Ready to learn';document.getElementById('completeLesson').textContent=completed.includes(id)?'✓ Completed — mark incomplete':'✓ Mark this course complete';
}
document.getElementById('completeLesson').addEventListener('click',()=>{if(completed.includes(currentCourse.id))completed=completed.filter(x=>x!==currentCourse.id);else completed.push(currentCourse.id);localStorage.setItem(progressKey,JSON.stringify(completed));renderCourses();openCourse(currentCourse.id);});
const params=new URLSearchParams(location.search);activeCategory=params.get('category')||'all';if(!['all','hsk','hanyu','developing-chinese','psle'].includes(activeCategory))activeCategory='all';
const categorySelect=document.getElementById('courseCategory');categorySelect.value=activeCategory;categorySelect.addEventListener('change',()=>{activeCategory=categorySelect.value;renderCourses();});
renderCourses();
const requestedCourse=params.get('course')||'hsk1';openCourse(courses.some(c=>c.id===requestedCourse)?requestedCourse:'hsk1');
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mainNav').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();