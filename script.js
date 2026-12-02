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
 {word:"爱",pinyin:"ài",english:"love",burmese:"—",level:1},
 {word:"八",pinyin:"bā",english:"eight",burmese:"—",level:1},
 {word:"爸爸",pinyin:"bàba",english:"Dad",burmese:"—",level:1},
 {word:"杯子",pinyin:"bēizi",english:"cup; glass",burmese:"—",level:1},
 {word:"北京",pinyin:"Běijīng",english:"Beijing",burmese:"—",level:1},
 {word:"本",pinyin:"běn",english:"measure word for books",burmese:"—",level:1},
 {word:"不客气",pinyin:"bú kèqi",english:"you're welcome; don't be polite",burmese:"—",level:1},
 {word:"不",pinyin:"bù",english:"no; not",burmese:"—",level:1},
 {word:"菜",pinyin:"cài",english:"dish (type of food); vegetables",burmese:"—",level:1},
 {word:"茶",pinyin:"chá",english:"tea",burmese:"—",level:1},
 {word:"吃",pinyin:"chī",english:"eat",burmese:"—",level:1},
 {word:"出租车",pinyin:"chūzūchē",english:"taxi; cab",burmese:"—",level:1},
 {word:"打电话",pinyin:"dǎ diànhuà",english:"make a phone call",burmese:"—",level:1},
 {word:"大",pinyin:"dà",english:"big; large",burmese:"—",level:1},
 {word:"的",pinyin:"de",english:"indicates possession, like adding 's to a noun",burmese:"—",level:1},
 {word:"点",pinyin:"diǎn",english:"a dot; a little; o'clock",burmese:"—",level:1},
 {word:"电脑",pinyin:"diànnǎo",english:"computer",burmese:"—",level:1},
 {word:"电视",pinyin:"diànshì",english:"television; TV",burmese:"—",level:1},
 {word:"电影",pinyin:"diànyǐng",english:"movie; film",burmese:"—",level:1},
 {word:"东西",pinyin:"dōngxi",english:"things; stuff",burmese:"—",level:1},
 {word:"都",pinyin:"dōu",english:"all; both",burmese:"—",level:1},
 {word:"读",pinyin:"dú",english:"to read; to study",burmese:"—",level:1},
 {word:"对不起",pinyin:"duìbuqǐ",english:"sorry",burmese:"—",level:1},
 {word:"多",pinyin:"duō",english:"many",burmese:"—",level:1},
 {word:"多少",pinyin:"duōshao",english:"how much?; how many?",burmese:"—",level:1},
 {word:"儿子",pinyin:"érzi",english:"son",burmese:"—",level:1},
 {word:"二",pinyin:"èr",english:"two",burmese:"—",level:1},
 {word:"饭店",pinyin:"fàndiàn",english:"restaurant; hotel",burmese:"—",level:1},
 {word:"飞机",pinyin:"fēijī",english:"airplane",burmese:"—",level:1},
 {word:"分钟",pinyin:"fēnzhōng",english:"minute; (measure word for time)",burmese:"—",level:1},
 {word:"高兴",pinyin:"gāoxìng",english:"happy; glad",burmese:"—",level:1},
 {word:"个",pinyin:"ge",english:"general measure word",burmese:"—",level:1},
 {word:"工作",pinyin:"gōngzuò",english:"work; a job",burmese:"—",level:1},
 {word:"狗",pinyin:"gǒu",english:"dog",burmese:"—",level:1},
 {word:"汉语",pinyin:"Hànyǔ",english:"Chinese language",burmese:"—",level:1},
 {word:"好",pinyin:"hǎo",english:"good",burmese:"—",level:1},
 {word:"号",pinyin:"hào",english:"number; day of a month",burmese:"—",level:1},
 {word:"喝",pinyin:"hē",english:"to drink",burmese:"—",level:1},
 {word:"和",pinyin:"hé",english:"and; with",burmese:"—",level:1},
 {word:"很",pinyin:"hěn",english:"very; quite",burmese:"—",level:1},
 {word:"后面",pinyin:"hòumian",english:"back; behind",burmese:"—",level:1},
 {word:"回",pinyin:"huí",english:"to return; to reply; to go back",burmese:"—",level:1},
 {word:"会",pinyin:"huì",english:"know how to",burmese:"—",level:1},
 {word:"几",pinyin:"jǐ",english:"how many; several; a few",burmese:"—",level:1},
 {word:"家",pinyin:"jiā",english:"family; home",burmese:"—",level:1},
 {word:"叫",pinyin:"jiào",english:"to be called",burmese:"—",level:1},
 {word:"今天",pinyin:"jīntiān",english:"today",burmese:"—",level:1},
 {word:"九",pinyin:"jiǔ",english:"nine",burmese:"—",level:1},
 {word:"开",pinyin:"kāi",english:"to open; to start; to operate (a vehicle)",burmese:"—",level:1},
 {word:"看",pinyin:"kàn",english:"see; look at; to watch",burmese:"—",level:1},
 {word:"看见",pinyin:"kànjiàn",english:"see; catch sight of",burmese:"—",level:1},
 {word:"块",pinyin:"kuài",english:"lump; piece; sum of money",burmese:"—",level:1},
 {word:"来",pinyin:"lái",english:"come; arrive; ever since; next",burmese:"—",level:1},
 {word:"老师",pinyin:"lǎoshī",english:"teacher",burmese:"—",level:1},
 {word:"了",pinyin:"le",english:"indicates a completed or finished action",burmese:"—",level:1},
 {word:"冷",pinyin:"lěng",english:"cold",burmese:"—",level:1},
 {word:"里",pinyin:"lǐ",english:"inside; Chinese mile (~.5 km)",burmese:"—",level:1},
 {word:"六",pinyin:"liù",english:"six",burmese:"—",level:1},
 {word:"妈妈",pinyin:"māma",english:"mom; mum",burmese:"—",level:1},
 {word:"吗",pinyin:"ma",english:"indicates a yes/no question (added to a statement)",burmese:"—",level:1},
 {word:"买",pinyin:"mǎi",english:"to buy",burmese:"—",level:1},
 {word:"猫",pinyin:"māo",english:"cat",burmese:"—",level:1},
 {word:"没关系",pinyin:"méi guānxi",english:"it doesn't matter; never mind",burmese:"—",level:1},
 {word:"没有",pinyin:"méiyǒu",english:"not have; there is not",burmese:"—",level:1},
 {word:"米饭",pinyin:"mǐfàn",english:"(cooked) rice",burmese:"—",level:1},
 {word:"明天",pinyin:"míngtiān",english:"tomorrow",burmese:"—",level:1},
 {word:"名字",pinyin:"míngzi",english:"name",burmese:"—",level:1},
 {word:"哪",pinyin:"nǎa",english:"which; how",burmese:"—",level:1},
 {word:"哪儿",pinyin:"nǎr",english:"where? (Beijing accent)",burmese:"—",level:1},
 {word:"那",pinyin:"nà",english:"that; then",burmese:"—",level:1},
 {word:"呢",pinyin:"ne",english:"indicates a question; how about...?",burmese:"—",level:1},
 {word:"能",pinyin:"néng",english:"can; be able",burmese:"—",level:1},
 {word:"你",pinyin:"nǐ",english:"you (singular)",burmese:"—",level:1},
 {word:"年",pinyin:"nián",english:"year",burmese:"—",level:1},
 {word:"女儿",pinyin:"nǚ'ér",english:"daughter",burmese:"—",level:1},
 {word:"朋友",pinyin:"péngyou",english:"friend",burmese:"—",level:1},
 {word:"漂亮",pinyin:"piàoliang",english:"pretty; beautiful",burmese:"—",level:1},
 {word:"苹果",pinyin:"píngguǒ",english:"apple",burmese:"—",level:1},
 {word:"七",pinyin:"qī",english:"seven",burmese:"—",level:1},
 {word:"钱",pinyin:"qián",english:"money; coin",burmese:"—",level:1},
 {word:"前面",pinyin:"qiánmiàn",english:"in front",burmese:"—",level:1},
 {word:"请",pinyin:"qǐng",english:"please; invite; to treat someone to something",burmese:"—",level:1},
 {word:"去",pinyin:"qù",english:"go; to leave",burmese:"—",level:1},
 {word:"热",pinyin:"rè",english:"heat; hot",burmese:"—",level:1},
 {word:"人",pinyin:"rén",english:"person; man; people",burmese:"—",level:1},
 {word:"认识",pinyin:"rènshi",english:"recognize; know (a person)",burmese:"—",level:1},
 {word:"三",pinyin:"sān",english:"three",burmese:"—",level:1},
 {word:"商店",pinyin:"shāngdiàn",english:"shop; store",burmese:"—",level:1},
 {word:"上",pinyin:"shàng",english:"above; up",burmese:"—",level:1},
 {word:"上午",pinyin:"shàngwǔ",english:"late morning (before noon)",burmese:"—",level:1},
 {word:"少",pinyin:"shǎo",english:"few; little",burmese:"—",level:1},
 {word:"谁",pinyin:"shéi",english:"who",burmese:"—",level:1},
 {word:"什么",pinyin:"shénme",english:"what? (replaces the noun to turn a statement into a question)",burmese:"—",level:1},
 {word:"十",pinyin:"shí",english:"ten",burmese:"—",level:1},
 {word:"时候",pinyin:"shíhou",english:"time",burmese:"—",level:1},
 {word:"是",pinyin:"shì",english:"be; is; are; am",burmese:"—",level:1},
 {word:"书",pinyin:"shū",english:"book; letter",burmese:"—",level:1},
 {word:"水",pinyin:"shuǐ",english:"water",burmese:"—",level:1},
 {word:"水果",pinyin:"shuǐguǒ",english:"fruit",burmese:"—",level:1},
 {word:"睡觉",pinyin:"shuì jiào",english:"to sleep; go to bed",burmese:"—",level:1},
 {word:"说",pinyin:"shuō",english:"speak",burmese:"—",level:1},
 {word:"四",pinyin:"sì",english:"four",burmese:"—",level:1},
 {word:"岁",pinyin:"suì",english:"years old; age",burmese:"—",level:1},
 {word:"他",pinyin:"tā",english:"he; him",burmese:"—",level:1},
 {word:"她",pinyin:"tā",english:"she",burmese:"—",level:1},
 {word:"太",pinyin:"tài",english:"too (much)",burmese:"—",level:1},
 {word:"天气",pinyin:"tiānqì",english:"weather",burmese:"—",level:1},
 {word:"听",pinyin:"tīng",english:"listen; hear",burmese:"—",level:1},
 {word:"同学",pinyin:"tóngxué",english:"fellow student; schoolmate",burmese:"—",level:1},
 {word:"喂",pinyin:"wèi",english:"hello (on the phone)",burmese:"—",level:1},
 {word:"我",pinyin:"wǒ",english:"I; me",burmese:"—",level:1},
 {word:"我们",pinyin:"wǒmen",english:"we; us",burmese:"—",level:1},
 {word:"五",pinyin:"wǔ",english:"five",burmese:"—",level:1},
 {word:"喜欢",pinyin:"xǐhuan",english:"to like",burmese:"—",level:1},
 {word:"下",pinyin:"xià",english:"fall; below",burmese:"—",level:1},
 {word:"下午",pinyin:"xiàwǔ",english:"afternoon",burmese:"—",level:1},
 {word:"下雨",pinyin:"xiàyǔ",english:"to rain",burmese:"—",level:1},
 {word:"先生",pinyin:"xiānsheng",english:"Mr.; Sir",burmese:"—",level:1},
 {word:"现在",pinyin:"xiànzài",english:"now",burmese:"—",level:1},
 {word:"想",pinyin:"xiǎng",english:"think; believe; suppose; would like to",burmese:"—",level:1},
 {word:"小",pinyin:"xiǎo",english:"small; young",burmese:"—",level:1},
 {word:"小姐",pinyin:"xiǎojie",english:"young lady; miss; Ms.",burmese:"—",level:1},
 {word:"些",pinyin:"xiē",english:"some; few; several",burmese:"—",level:1},
 {word:"写",pinyin:"xiě",english:"to write; to compose",burmese:"—",level:1},
 {word:"谢谢",pinyin:"xièxie",english:"thank you",burmese:"—",level:1},
 {word:"星期",pinyin:"xīngqī",english:"week",burmese:"—",level:1},
 {word:"学生",pinyin:"xuésheng",english:"student",burmese:"—",level:1},
 {word:"学习",pinyin:"xuéxí",english:"learn; to study",burmese:"—",level:1},
 {word:"学校",pinyin:"xuéxiào",english:"school",burmese:"—",level:1},
 {word:"一",pinyin:"yī",english:"one; once; a",burmese:"—",level:1},
 {word:"衣服",pinyin:"yīfu",english:"clothes",burmese:"—",level:1},
 {word:"医生",pinyin:"yīshēng",english:"doctor",burmese:"—",level:1},
 {word:"医院",pinyin:"yīyuàn",english:"hospital",burmese:"—",level:1},
 {word:"椅子",pinyin:"yǐzi",english:"chair",burmese:"—",level:1},
 {word:"一点儿",pinyin:"yìdiǎnr",english:"a bit; a few",burmese:"—",level:1},
 {word:"有",pinyin:"yǒu",english:"have",burmese:"—",level:1},
 {word:"月",pinyin:"yuè",english:"moon; month",burmese:"—",level:1},
 {word:"在",pinyin:"zài",english:"at; on; in; indicates an action in progress",burmese:"—",level:1},
 {word:"再见",pinyin:"zàijiàn",english:"goodbye; see you later",burmese:"—",level:1},
 {word:"怎么",pinyin:"zěnme",english:"how?",burmese:"—",level:1},
 {word:"怎么样",pinyin:"zěnmeyàng",english:"how about?; how is/was it?",burmese:"—",level:1},
 {word:"这",pinyin:"zhè",english:"this",burmese:"—",level:1},
 {word:"中国",pinyin:"Zhōngguó",english:"China",burmese:"—",level:1},
 {word:"中午",pinyin:"zhōngwǔ",english:"noon; midday",burmese:"—",level:1},
 {word:"住",pinyin:"zhù",english:"to live; reside; to stop",burmese:"—",level:1},
 {word:"桌子",pinyin:"zhuōzi",english:"table; desk",burmese:"—",level:1},
 {word:"字",pinyin:"zì",english:"letter; character",burmese:"—",level:1},
 {word:"昨天",pinyin:"zuótiān",english:"yesterday",burmese:"—",level:1},
 {word:"做",pinyin:"zuò",english:"do; make",burmese:"—",level:1},
 {word:"坐",pinyin:"zuò",english:"sit",burmese:"—",level:1}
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
