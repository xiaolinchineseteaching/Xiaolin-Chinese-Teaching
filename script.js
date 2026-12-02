const channel = 'https://www.youtube.com/@XiaolinChineseTeaching';
const courses = [
 {id:'hsk1',title:'HSK 1 · Beginner',level:'BEGINNER',desc:'Build your foundation with essential words and simple sentences.',playlist:'PL-xEf99u1CLAh9yMdNkYlGiL7cSn8XvcJ',videoCount:44,units:['HSK 1 course playlist'],type:'playlist'},
 {id:'hsk2',title:'HSK 2 · Elementary',level:'ELEMENTARY',desc:'Expand everyday vocabulary and communicate in familiar situations.',playlist:'PL-xEf99u1CLCCLw5msAli-QpVSiSg26pJ',videoCount:38,units:['HSK 2 course playlist'],type:'playlist'},
 {id:'hsk3',title:'HSK 3 · Pre-intermediate',level:'PRE-INTERMEDIATE',desc:'Build longer sentences and strengthen reading and listening skills.',playlist:'PL-xEf99u1CLDb07zt6ec5oWYTJzTJaBc5',videoCount:61,units:['HSK 3 course playlist'],type:'playlist'},
 {id:'hsk4a',title:'HSK 4 上 · Intermediate',level:'INTERMEDIATE · PART 1',desc:'Study the first part of HSK 4 vocabulary, grammar and practical communication.',playlist:'PL-xEf99u1CLBhAwsUphT2_NPqlllbfwQf',videoCount:35,units:['HSK 4 上 playlist'],type:'playlist'},
 {id:'hsk4b',title:'HSK 4 下 · Intermediate',level:'INTERMEDIATE · PART 2',desc:'Continue HSK 4 with the second part of the course.',playlist:'PL-xEf99u1CLDe4v2LaMTXIly3IkSGf7hJ',videoCount:31,units:['HSK 4 下 playlist'],type:'playlist'},
 {id:'hsk5a',title:'HSK 5 上 · Upper intermediate',level:'UPPER INTERMEDIATE · PART 1',desc:'Develop advanced reading, vocabulary and expression in the first part of HSK 5.',playlist:'PL-xEf99u1CLAtQ0c2E3aznv74MUAHynHY',videoCount:73,units:['HSK 5 上 playlist'],type:'playlist'},
 {id:'hsk5b',title:'HSK 5 下 · Upper intermediate',level:'UPPER INTERMEDIATE · PART 2',desc:'Continue your HSK 5 studies with the second part of the course.',playlist:'PL-xEf99u1CLDn66TTalCF-uiWHKl78igD',videoCount:51,units:['HSK 5 下 playlist'],type:'playlist'},
 {id:'hsk6',title:'HSK 6 · Advanced',level:'ADVANCED',desc:'Challenge yourself with advanced Chinese and exam preparation.',playlist:'PL-xEf99u1CLBhzKejzQkvF5UfiT87SW7c',videoCount:13,units:['HSK 6 course playlist'],type:'playlist'},
 {id:'hskk',title:'HSKK · Speaking tests',level:'SPEAKING',desc:'Practise spoken Chinese with elementary, intermediate and advanced mock tests.',query:'HSKK mock test',units:['HSKK mock test search'],type:'search'},
 {id:'listening',title:'HSK Listening & Mock Tests',level:'EXAM PRACTICE',desc:'Find listening practice and mock tests across HSK levels 1–6.',query:'HSK listening mock test',units:['Listening practice search'],type:'search'},
 {id:'grammar',title:'Grammar, vocabulary & podcasts',level:'EXTRA PRACTICE',desc:'Explore grammar explanations, vocabulary lessons, podcasts and other channel topics.',query:'Chinese grammar vocabulary podcast',units:['Grammar and podcast search'],type:'search'}
];
const progressKey='xiaolinCourseProgressV2';
let completed = JSON.parse(localStorage.getItem(progressKey)||'[]');
const courseGrid=document.getElementById('courseGrid');
function renderCourses(){
 courseGrid.innerHTML=courses.map((c,i)=>`<article class="course-card ${i<3?'beginner':i<6?'intermediate':'advanced'}"><div class="course-top"><span class="course-icon">${['初','二','三','四','五','六','口','听','文','听','文'][i]}</span><span class="level-tag">${c.level}</span></div><h3>${c.title}</h3><p>${c.desc}</p><div class="course-card-foot"><span>${completed.includes(c.id)?'✓ Completed':(c.videoCount?c.videoCount+' videos':'Explore videos')}</span><button type="button" data-course="${c.id}">Open classroom →</button></div></article>`).join('');
 courseGrid.querySelectorAll('[data-course]').forEach(b=>b.addEventListener('click',()=>{const selected=courses.find(c=>c.id===b.dataset.course);if(selected&&selected.type==='playlist'){window.location.href='course.html?course='+encodeURIComponent(b.dataset.course)}else{openCourse(b.dataset.course);document.getElementById('lessonWorkspace').scrollIntoView({behavior:'smooth',block:'start'})}}));
 updateProgress();
}
function updateProgress(){const n=completed.length;const pct=Math.round(n/courses.length*100);document.getElementById('progressText').textContent=`${n} of ${courses.length} course sections completed`;document.getElementById('progressPercent').textContent=pct+'%';document.getElementById('overallProgress').style.width=pct+'%';}
let currentCourse=courses[0];
function openCourse(id){currentCourse=courses.find(c=>c.id===id)||courses[0];let url,title;
 if(currentCourse.type==='playlist'){url=`https://www.youtube-nocookie.com/embed/videoseries?list=${currentCourse.playlist}`;title=currentCourse.title+' playlist';document.getElementById('openPlaylist').href=`https://www.youtube.com/playlist?list=${currentCourse.playlist}`;}
 else {url=`https://www.youtube-nocookie.com/embed?listType=search&list=${encodeURIComponent('Xiaolin Chinese Teaching '+currentCourse.query)}`;title=currentCourse.title+' videos';document.getElementById('openPlaylist').href=`https://www.youtube.com/results?search_query=${encodeURIComponent('Xiaolin Chinese Teaching '+currentCourse.query)}`;}
 document.getElementById('coursePlayer').src=url;document.getElementById('lessonTitle').textContent=title;document.getElementById('lessonDescription').textContent=currentCourse.desc+(currentCourse.type==='search'?' Select a relevant result in YouTube to start learning.':' Play the playlist below; use the playlist menu to choose a lesson.');document.getElementById('lessonStatus').textContent=completed.includes(id)?'Course completed':'Ready to learn';document.getElementById('completeLesson').textContent=completed.includes(id)?'✓ Completed — mark incomplete':'✓ Mark this course complete';}
document.getElementById('completeLesson').addEventListener('click',()=>{if(completed.includes(currentCourse.id)){completed=completed.filter(x=>x!==currentCourse.id)}else{completed.push(currentCourse.id)}localStorage.setItem(progressKey,JSON.stringify(completed));renderCourses();document.getElementById('lessonStatus').textContent=completed.includes(currentCourse.id)?'Unit completed':'Ready to learn';document.getElementById('completeLesson').textContent=completed.includes(currentCourse.id)?'✓ Completed — mark incomplete':'✓ Mark this course complete';});
renderCourses();openCourse('hsk1');

const vocabulary=[
 {word:'你好',pinyin:'nǐ hǎo',english:'hello',burmese:'မင်္ဂလာပါ',level:1},{word:'谢谢',pinyin:'xiè xie',english:'thank you',burmese:'ကျေးဇူးတင်ပါတယ်',level:1},{word:'再见',pinyin:'zài jiàn',english:'goodbye',burmese:'နှုတ်ဆက်ပါတယ်',level:1},{word:'学习',pinyin:'xué xí',english:'to study; to learn',burmese:'လေ့လာသည်',level:1},{word:'朋友',pinyin:'péng you',english:'friend',burmese:'သူငယ်ချင်း',level:2},{word:'帮助',pinyin:'bāng zhù',english:'to help',burmese:'ကူညီသည်',level:2},{word:'重要',pinyin:'zhòng yào',english:'important',burmese:'အရေးကြီးသော',level:3},{word:'提高',pinyin:'tí gāo',english:'to improve; to raise',burmese:'တိုးတက်စေသည်',level:3},{word:'环境',pinyin:'huán jìng',english:'environment',burmese:'ပတ်ဝန်းကျင်',level:4}
];
const rows=document.getElementById('vocabRows'),search=document.getElementById('vocabSearch'),filter=document.getElementById('levelFilter');
function renderVocabulary(){const term=search.value.trim().toLowerCase(),level=filter.value;const found=vocabulary.filter(v=>(level==='all'||String(v.level)===level)&&[v.word,v.pinyin,v.english,v.burmese].some(x=>x.toLowerCase().includes(term)));rows.innerHTML=found.length?found.map(v=>`<tr><td>${v.word}</td><td>${v.pinyin}</td><td>${v.english}</td><td>${v.burmese}</td><td><span class="level-pill">HSK ${v.level}</span></td></tr>`).join(''):'<tr><td colspan="5">No matching words. Try another search.</td></tr>';}
search.addEventListener('input',renderVocabulary);filter.addEventListener('change',renderVocabulary);renderVocabulary();

const quizBank={
 mcq:{type:'MULTIPLE CHOICE',q:'What does “谢谢” mean?',options:['Hello','Thank you','Goodbye','Good morning'],answer:1,why:'谢谢 (xiè xie) means “Thank you”.'},
 tf:{type:'TRUE OR FALSE',q:'“再见” means “Goodbye” in English.',options:['True','False'],answer:0,why:'再见 (zài jiàn) is a common way to say “Goodbye”.'},
 matching:{type:'MATCHING',q:'Match each Chinese word with its English meaning.',pairs:[['你好','Hello'],['谢谢','Thank you'],['再见','Goodbye']],answer:true,why:'你好 = Hello; 谢谢 = Thank you; 再见 = Goodbye.'},
 reorder:{type:'REARRANGE THE SENTENCE',q:'Arrange these words to make “I learn Chinese”.',words:['中文','我','学习'],answer:'我学习中文',why:'我学习中文 (wǒ xué xí zhōng wén) means “I learn Chinese”.'}
};
let quizMode='mcq',quizState={};
function renderQuiz(){quizMode=document.getElementById('quizType').value;quizState={};const q=quizBank[quizMode],el=document.getElementById('quizContent');document.getElementById('quizFeedback').textContent='';let html=`<p class="question-label">${q.type}</p><h3>${q.q}</h3>`;
 if(quizMode==='matching'){html+='<div class="matching-list">'+q.pairs.map((p,i)=>`<label>${p[0]} <span>→</span><select data-match="${i}"><option value="">Choose meaning</option>${['Hello','Thank you','Goodbye'].map(x=>`<option>${x}</option>`).join('')}</select></label>`).join('')+'</div>';}
 else if(quizMode==='reorder'){html+=`<div class="word-bank">${q.words.map(w=>`<button type="button" class="word-chip" data-word="${w}">${w}</button>`).join('')}</div><div class="sentence-answer" id="sentenceAnswer">Tap the words in the correct order</div><button type="button" class="small-reset" id="resetWords">Reset sentence</button>`;}
 else {html+=`<div class="answers">${q.options.map((o,i)=>`<button type="button" data-option="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join('')}</div>`;}
 el.innerHTML=html;
 el.querySelectorAll('[data-option]').forEach(b=>b.addEventListener('click',()=>{el.querySelectorAll('[data-option]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');quizState.answer=Number(b.dataset.option)}));
 el.querySelectorAll('[data-match]').forEach(s=>s.addEventListener('change',()=>quizState.matches=[...el.querySelectorAll('[data-match]')].map(x=>x.value)));
 el.querySelectorAll('[data-word]').forEach(b=>b.addEventListener('click',()=>{if(b.disabled)return;b.disabled=true;quizState.words=(quizState.words||[]).concat(b.dataset.word);document.getElementById('sentenceAnswer').textContent=quizState.words.join(' ')}));
 document.getElementById('resetWords')?.addEventListener('click',()=>{quizState.words=[];el.querySelectorAll('[data-word]').forEach(b=>b.disabled=false);document.getElementById('sentenceAnswer').textContent='Tap the words in the correct order';});
}
document.getElementById('quizType').addEventListener('change',renderQuiz);
document.getElementById('checkQuiz').addEventListener('click',()=>{const q=quizBank[quizMode];let ok=false;if(quizMode==='mcq'||quizMode==='tf')ok=quizState.answer===q.answer;else if(quizMode==='matching')ok=JSON.stringify(quizState.matches||[])===JSON.stringify(['Hello','Thank you','Goodbye']);else ok=(quizState.words||[]).join('')===q.answer;const f=document.getElementById('quizFeedback');f.textContent=ok?'Correct! '+q.why:'Not quite. '+q.why;f.className='quiz-feedback '+(ok?'good':'try-again');});
document.getElementById('nextQuiz').addEventListener('click',()=>{const sel=document.getElementById('quizType');sel.selectedIndex=(sel.selectedIndex+1)%sel.options.length;renderQuiz();});
renderQuiz();
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mainNav').classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();
