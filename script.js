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
  {
    "word": "爱",
    "pinyin": "ài",
    "english": "love",
    "burmese": "ချစ်သည်;အချစ်",
    "level": 1,
    "example": "我今天学了“爱”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “ài” zhège cí.",
    "exampleEnglish": "I learned the word “爱” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “爱” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "八",
    "pinyin": "bā",
    "english": "eight",
    "burmese": "ရှစ်",
    "level": 1,
    "example": "我今天学了“八”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “bā” zhège cí.",
    "exampleEnglish": "I learned the word “八” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “八” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "爸爸",
    "pinyin": "bàba",
    "english": "Dad",
    "burmese": "အဖေ",
    "level": 1,
    "example": "我今天学了“爸爸”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “bàba” zhège cí.",
    "exampleEnglish": "I learned the word “爸爸” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “爸爸” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "杯子",
    "pinyin": "bēizi",
    "english": "cup; glass",
    "burmese": "ခွက်;ဖန်ခွက်",
    "level": 1,
    "example": "我今天学了“杯子”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “bēizi” zhège cí.",
    "exampleEnglish": "I learned the word “杯子” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “杯子” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "北京",
    "pinyin": "Běijīng",
    "english": "Beijing",
    "burmese": "ပေကျင်း",
    "level": 1,
    "example": "我今天学了“北京”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “Běijīng” zhège cí.",
    "exampleEnglish": "I learned the word “北京” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “北京” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "本",
    "pinyin": "běn",
    "english": "measure word for books",
    "burmese": "စာအုပ်အတွက် ရေတွက်စကားလုံး",
    "level": 1,
    "example": "我今天学了“本”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “běn” zhège cí.",
    "exampleEnglish": "I learned the word “本” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “本” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "不客气",
    "pinyin": "bú kèqi",
    "english": "you're welcome; don't be polite",
    "burmese": "ရပါတယ်;ကျေးဇူးတင်စရာမလိုပါ",
    "level": 1,
    "example": "我今天学了“不客气”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “bú kèqi” zhège cí.",
    "exampleEnglish": "I learned the word “不客气” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “不客气” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "不",
    "pinyin": "bù",
    "english": "no; not",
    "burmese": "မ;မဟုတ်",
    "level": 1,
    "example": "我今天学了“不”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “bù” zhège cí.",
    "exampleEnglish": "I learned the word “不” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “不” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "菜",
    "pinyin": "cài",
    "english": "dish (type of food); vegetables",
    "burmese": "ဟင်းလျာ;ဟင်းသီးဟင်းရွက်",
    "level": 1,
    "example": "我今天学了“菜”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “cài” zhège cí.",
    "exampleEnglish": "I learned the word “菜” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “菜” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "茶",
    "pinyin": "chá",
    "english": "tea",
    "burmese": "လက်ဖက်ရည်",
    "level": 1,
    "example": "我今天学了“茶”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “chá” zhège cí.",
    "exampleEnglish": "I learned the word “茶” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “茶” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "吃",
    "pinyin": "chī",
    "english": "eat",
    "burmese": "စားသည်",
    "level": 1,
    "example": "我今天学了“吃”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “chī” zhège cí.",
    "exampleEnglish": "I learned the word “吃” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “吃” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "出租车",
    "pinyin": "chūzūchē",
    "english": "taxi; cab",
    "burmese": "တက္ကစီ",
    "level": 1,
    "example": "我今天学了“出租车”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “chūzūchē” zhège cí.",
    "exampleEnglish": "I learned the word “出租车” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “出租车” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "打电话",
    "pinyin": "dǎ diànhuà",
    "english": "make a phone call",
    "burmese": "ဖုန်းဆက်သည်",
    "level": 1,
    "example": "我今天学了“打电话”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “dǎ diànhuà” zhège cí.",
    "exampleEnglish": "I learned the word “打电话” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “打电话” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "大",
    "pinyin": "dà",
    "english": "big; large",
    "burmese": "ကြီးသည်",
    "level": 1,
    "example": "我今天学了“大”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “dà” zhège cí.",
    "exampleEnglish": "I learned the word “大” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “大” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "的",
    "pinyin": "de",
    "english": "indicates possession, like adding 's to a noun",
    "burmese": "ပိုင်ဆိုင်မှုကို ဖော်ပြသော အကူစကားလုံး",
    "level": 1,
    "example": "我今天学了“的”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “de” zhège cí.",
    "exampleEnglish": "I learned the word “的” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “的” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "点",
    "pinyin": "diǎn",
    "english": "a dot; a little; o'clock",
    "burmese": "နာရီ;အမှတ်;အနည်းငယ်",
    "level": 1,
    "example": "我今天学了“点”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “diǎn” zhège cí.",
    "exampleEnglish": "I learned the word “点” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “点” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "电脑",
    "pinyin": "diànnǎo",
    "english": "computer",
    "burmese": "ကွန်ပျူတာ",
    "level": 1,
    "example": "我今天学了“电脑”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “diànnǎo” zhège cí.",
    "exampleEnglish": "I learned the word “电脑” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “电脑” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "电视",
    "pinyin": "diànshì",
    "english": "television; TV",
    "burmese": "ရုပ်မြင်သံကြား",
    "level": 1,
    "example": "我今天学了“电视”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “diànshì” zhège cí.",
    "exampleEnglish": "I learned the word “电视” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “电视” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "电影",
    "pinyin": "diànyǐng",
    "english": "movie; film",
    "burmese": "ရုပ်ရှင်",
    "level": 1,
    "example": "我今天学了“电影”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “diànyǐng” zhège cí.",
    "exampleEnglish": "I learned the word “电影” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “电影” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "东西",
    "pinyin": "dōngxi",
    "english": "things; stuff",
    "burmese": "ပစ္စည်းများ",
    "level": 1,
    "example": "我今天学了“东西”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “dōngxi” zhège cí.",
    "exampleEnglish": "I learned the word “东西” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “东西” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "都",
    "pinyin": "dōu",
    "english": "all; both",
    "burmese": "အားလုံး",
    "level": 1,
    "example": "我今天学了“都”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “dōu” zhège cí.",
    "exampleEnglish": "I learned the word “都” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “都” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "读",
    "pinyin": "dú",
    "english": "to read; to study",
    "burmese": "ဖတ်သည်",
    "level": 1,
    "example": "我今天学了“读”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “dú” zhège cí.",
    "exampleEnglish": "I learned the word “读” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “读” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "对不起",
    "pinyin": "duìbuqǐ",
    "english": "sorry",
    "burmese": "တောင်းပန်ပါတယ်",
    "level": 1,
    "example": "我今天学了“对不起”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “duìbuqǐ” zhège cí.",
    "exampleEnglish": "I learned the word “对不起” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “对不起” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "多",
    "pinyin": "duō",
    "english": "many",
    "burmese": "များသည်",
    "level": 1,
    "example": "我今天学了“多”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “duō” zhège cí.",
    "exampleEnglish": "I learned the word “多” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “多” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "多少",
    "pinyin": "duōshao",
    "english": "how much?; how many?",
    "burmese": "ဘယ်လောက်;ဘယ်နှခု",
    "level": 1,
    "example": "我今天学了“多少”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “duōshao” zhège cí.",
    "exampleEnglish": "I learned the word “多少” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “多少” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "儿子",
    "pinyin": "érzi",
    "english": "son",
    "burmese": "သား",
    "level": 1,
    "example": "我今天学了“儿子”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “érzi” zhège cí.",
    "exampleEnglish": "I learned the word “儿子” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “儿子” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "二",
    "pinyin": "èr",
    "english": "two",
    "burmese": "နှစ်",
    "level": 1,
    "example": "我今天学了“二”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “èr” zhège cí.",
    "exampleEnglish": "I learned the word “二” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “二” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "饭店",
    "pinyin": "fàndiàn",
    "english": "restaurant; hotel",
    "burmese": "စားသောက်ဆိုင်;ဟိုတယ်",
    "level": 1,
    "example": "我今天学了“饭店”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “fàndiàn” zhège cí.",
    "exampleEnglish": "I learned the word “饭店” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “饭店” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "飞机",
    "pinyin": "fēijī",
    "english": "airplane",
    "burmese": "လေယာဉ်",
    "level": 1,
    "example": "我今天学了“飞机”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “fēijī” zhège cí.",
    "exampleEnglish": "I learned the word “飞机” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “飞机” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "分钟",
    "pinyin": "fēnzhōng",
    "english": "minute; (measure word for time)",
    "burmese": "မိနစ်",
    "level": 1,
    "example": "我今天学了“分钟”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “fēnzhōng” zhège cí.",
    "exampleEnglish": "I learned the word “分钟” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “分钟” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "高兴",
    "pinyin": "gāoxìng",
    "english": "happy; glad",
    "burmese": "ပျော်ရွှင်သည်",
    "level": 1,
    "example": "我今天学了“高兴”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “gāoxìng” zhège cí.",
    "exampleEnglish": "I learned the word “高兴” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “高兴” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "个",
    "pinyin": "ge",
    "english": "general measure word",
    "burmese": "အထွေထွေ ရေတွက်စကားလုံး",
    "level": 1,
    "example": "我今天学了“个”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “ge” zhège cí.",
    "exampleEnglish": "I learned the word “个” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “个” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "工作",
    "pinyin": "gōngzuò",
    "english": "work; a job",
    "burmese": "အလုပ်;အလုပ်လုပ်သည်",
    "level": 1,
    "example": "我今天学了“工作”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “gōngzuò” zhège cí.",
    "exampleEnglish": "I learned the word “工作” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “工作” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "狗",
    "pinyin": "gǒu",
    "english": "dog",
    "burmese": "ခွေး",
    "level": 1,
    "example": "我今天学了“狗”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “gǒu” zhège cí.",
    "exampleEnglish": "I learned the word “狗” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “狗” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "汉语",
    "pinyin": "Hànyǔ",
    "english": "Chinese language",
    "burmese": "တရုတ်ဘာသာစကား",
    "level": 1,
    "example": "我今天学了“汉语”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “Hànyǔ” zhège cí.",
    "exampleEnglish": "I learned the word “汉语” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “汉语” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "好",
    "pinyin": "hǎo",
    "english": "good",
    "burmese": "ကောင်းသည်",
    "level": 1,
    "example": "我今天学了“好”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “hǎo” zhège cí.",
    "exampleEnglish": "I learned the word “好” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “好” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "号",
    "pinyin": "hào",
    "english": "number; day of a month",
    "burmese": "ရက်စွဲ;နံပါတ်",
    "level": 1,
    "example": "我今天学了“号”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “hào” zhège cí.",
    "exampleEnglish": "I learned the word “号” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “号” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "喝",
    "pinyin": "hē",
    "english": "to drink",
    "burmese": "သောက်သည်",
    "level": 1,
    "example": "我今天学了“喝”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “hē” zhège cí.",
    "exampleEnglish": "I learned the word “喝” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “喝” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "和",
    "pinyin": "hé",
    "english": "and; with",
    "burmese": "နှင့်;အတူ",
    "level": 1,
    "example": "我今天学了“和”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “hé” zhège cí.",
    "exampleEnglish": "I learned the word “和” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “和” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "很",
    "pinyin": "hěn",
    "english": "very; quite",
    "burmese": "အလွန်",
    "level": 1,
    "example": "我今天学了“很”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “hěn” zhège cí.",
    "exampleEnglish": "I learned the word “很” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “很” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "后面",
    "pinyin": "hòumian",
    "english": "back; behind",
    "burmese": "နောက်ဘက်",
    "level": 1,
    "example": "我今天学了“后面”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “hòumian” zhège cí.",
    "exampleEnglish": "I learned the word “后面” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “后面” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "回",
    "pinyin": "huí",
    "english": "to return; to reply; to go back",
    "burmese": "ပြန်လာသည်;ပြန်သည်",
    "level": 1,
    "example": "我今天学了“回”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “huí” zhège cí.",
    "exampleEnglish": "I learned the word “回” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “回” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "会",
    "pinyin": "huì",
    "english": "know how to",
    "burmese": "တတ်သည်;လုပ်နိုင်သည်",
    "level": 1,
    "example": "我今天学了“会”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “huì” zhège cí.",
    "exampleEnglish": "I learned the word “会” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “会” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "几",
    "pinyin": "jǐ",
    "english": "how many; several; a few",
    "burmese": "ဘယ်နှခု;အနည်းငယ်",
    "level": 1,
    "example": "我今天学了“几”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “jǐ” zhège cí.",
    "exampleEnglish": "I learned the word “几” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “几” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "家",
    "pinyin": "jiā",
    "english": "family; home",
    "burmese": "မိသားစု;အိမ်",
    "level": 1,
    "example": "我今天学了“家”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “jiā” zhège cí.",
    "exampleEnglish": "I learned the word “家” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “家” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "叫",
    "pinyin": "jiào",
    "english": "to be called",
    "burmese": "အမည်ခေါ်သည်",
    "level": 1,
    "example": "我今天学了“叫”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “jiào” zhège cí.",
    "exampleEnglish": "I learned the word “叫” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “叫” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "今天",
    "pinyin": "jīntiān",
    "english": "today",
    "burmese": "ယနေ့",
    "level": 1,
    "example": "我今天学了“今天”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “jīntiān” zhège cí.",
    "exampleEnglish": "I learned the word “今天” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “今天” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "九",
    "pinyin": "jiǔ",
    "english": "nine",
    "burmese": "ကိုး",
    "level": 1,
    "example": "我今天学了“九”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “jiǔ” zhège cí.",
    "exampleEnglish": "I learned the word “九” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “九” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "开",
    "pinyin": "kāi",
    "english": "to open; to start; to operate (a vehicle)",
    "burmese": "ဖွင့်သည်;စတင်သည်",
    "level": 1,
    "example": "我今天学了“开”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “kāi” zhège cí.",
    "exampleEnglish": "I learned the word “开” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “开” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "看",
    "pinyin": "kàn",
    "english": "see; look at; to watch",
    "burmese": "ကြည့်သည်",
    "level": 1,
    "example": "我今天学了“看”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “kàn” zhège cí.",
    "exampleEnglish": "I learned the word “看” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “看” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "看见",
    "pinyin": "kànjiàn",
    "english": "see; catch sight of",
    "burmese": "မြင်သည်",
    "level": 1,
    "example": "我今天学了“看见”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “kànjiàn” zhège cí.",
    "exampleEnglish": "I learned the word “看见” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “看见” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "块",
    "pinyin": "kuài",
    "english": "lump; piece; sum of money",
    "burmese": "ယွမ်;အပိုင်း",
    "level": 1,
    "example": "我今天学了“块”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “kuài” zhège cí.",
    "exampleEnglish": "I learned the word “块” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “块” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "来",
    "pinyin": "lái",
    "english": "come; arrive; ever since; next",
    "burmese": "လာသည်",
    "level": 1,
    "example": "我今天学了“来”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “lái” zhège cí.",
    "exampleEnglish": "I learned the word “来” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “来” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "老师",
    "pinyin": "lǎoshī",
    "english": "teacher",
    "burmese": "ဆရာ;ဆရာမ",
    "level": 1,
    "example": "我今天学了“老师”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “lǎoshī” zhège cí.",
    "exampleEnglish": "I learned the word “老师” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “老师” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "了",
    "pinyin": "le",
    "english": "indicates a completed or finished action",
    "burmese": "ပြီးဆုံးမှုကို ပြသော အကူစကားလုံး",
    "level": 1,
    "example": "我今天学了“了”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “le” zhège cí.",
    "exampleEnglish": "I learned the word “了” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “了” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "冷",
    "pinyin": "lěng",
    "english": "cold",
    "burmese": "အေးသည်",
    "level": 1,
    "example": "我今天学了“冷”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “lěng” zhège cí.",
    "exampleEnglish": "I learned the word “冷” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “冷” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "里",
    "pinyin": "lǐ",
    "english": "inside; Chinese mile (~.5 km)",
    "burmese": "အတွင်း",
    "level": 1,
    "example": "我今天学了“里”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “lǐ” zhège cí.",
    "exampleEnglish": "I learned the word “里” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “里” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "六",
    "pinyin": "liù",
    "english": "six",
    "burmese": "ခြောက်",
    "level": 1,
    "example": "我今天学了“六”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “liù” zhège cí.",
    "exampleEnglish": "I learned the word “六” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “六” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "妈妈",
    "pinyin": "māma",
    "english": "mom; mum",
    "burmese": "အမေ",
    "level": 1,
    "example": "我今天学了“妈妈”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “māma” zhège cí.",
    "exampleEnglish": "I learned the word “妈妈” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “妈妈” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "吗",
    "pinyin": "ma",
    "english": "indicates a yes/no question (added to a statement)",
    "burmese": "ဟုတ်/မဟုတ် မေးခွန်းအဆုံးသတ် အကူစကားလုံး",
    "level": 1,
    "example": "我今天学了“吗”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “ma” zhège cí.",
    "exampleEnglish": "I learned the word “吗” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “吗” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "买",
    "pinyin": "mǎi",
    "english": "to buy",
    "burmese": "ဝယ်သည်",
    "level": 1,
    "example": "我今天学了“买”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “mǎi” zhège cí.",
    "exampleEnglish": "I learned the word “买” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “买” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "猫",
    "pinyin": "māo",
    "english": "cat",
    "burmese": "ကြောင်",
    "level": 1,
    "example": "我今天学了“猫”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “māo” zhège cí.",
    "exampleEnglish": "I learned the word “猫” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “猫” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "没关系",
    "pinyin": "méi guānxi",
    "english": "it doesn't matter; never mind",
    "burmese": "ကိစ္စမရှိပါ",
    "level": 1,
    "example": "我今天学了“没关系”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “méi guānxi” zhège cí.",
    "exampleEnglish": "I learned the word “没关系” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “没关系” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "没有",
    "pinyin": "méiyǒu",
    "english": "not have; there is not",
    "burmese": "မရှိ;မပိုင်ဆိုင်",
    "level": 1,
    "example": "我今天学了“没有”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “méiyǒu” zhège cí.",
    "exampleEnglish": "I learned the word “没有” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “没有” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "米饭",
    "pinyin": "mǐfàn",
    "english": "(cooked) rice",
    "burmese": "ထမင်း",
    "level": 1,
    "example": "我今天学了“米饭”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “mǐfàn” zhège cí.",
    "exampleEnglish": "I learned the word “米饭” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “米饭” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "明天",
    "pinyin": "míngtiān",
    "english": "tomorrow",
    "burmese": "မနက်ဖြန်",
    "level": 1,
    "example": "我今天学了“明天”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “míngtiān” zhège cí.",
    "exampleEnglish": "I learned the word “明天” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “明天” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "名字",
    "pinyin": "míngzi",
    "english": "name",
    "burmese": "နာမည်",
    "level": 1,
    "example": "我今天学了“名字”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “míngzi” zhège cí.",
    "exampleEnglish": "I learned the word “名字” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “名字” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "哪",
    "pinyin": "nǎa",
    "english": "which; how",
    "burmese": "ဘယ်ဟာ",
    "level": 1,
    "example": "我今天学了“哪”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “nǎa” zhège cí.",
    "exampleEnglish": "I learned the word “哪” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “哪” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "哪儿",
    "pinyin": "nǎr",
    "english": "where? (Beijing accent)",
    "burmese": "ဘယ်နေရာ",
    "level": 1,
    "example": "我今天学了“哪儿”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “nǎr” zhège cí.",
    "exampleEnglish": "I learned the word “哪儿” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “哪儿” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "那",
    "pinyin": "nà",
    "english": "that; then",
    "burmese": "အဲဒီ;ထို",
    "level": 1,
    "example": "我今天学了“那”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “nà” zhège cí.",
    "exampleEnglish": "I learned the word “那” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “那” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "呢",
    "pinyin": "ne",
    "english": "indicates a question; how about...?",
    "burmese": "မေးခွန်းဆက်စပ် အကူစကားလုံး",
    "level": 1,
    "example": "我今天学了“呢”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “ne” zhège cí.",
    "exampleEnglish": "I learned the word “呢” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “呢” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "能",
    "pinyin": "néng",
    "english": "can; be able",
    "burmese": "နိုင်သည်",
    "level": 1,
    "example": "我今天学了“能”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “néng” zhège cí.",
    "exampleEnglish": "I learned the word “能” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “能” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "你",
    "pinyin": "nǐ",
    "english": "you (singular)",
    "burmese": "သင်",
    "level": 1,
    "example": "我今天学了“你”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “nǐ” zhège cí.",
    "exampleEnglish": "I learned the word “你” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “你” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "年",
    "pinyin": "nián",
    "english": "year",
    "burmese": "နှစ်",
    "level": 1,
    "example": "我今天学了“年”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “nián” zhège cí.",
    "exampleEnglish": "I learned the word “年” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “年” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "女儿",
    "pinyin": "nǚ'ér",
    "english": "daughter",
    "burmese": "သမီး",
    "level": 1,
    "example": "我今天学了“女儿”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “nǚ'ér” zhège cí.",
    "exampleEnglish": "I learned the word “女儿” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “女儿” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "朋友",
    "pinyin": "péngyou",
    "english": "friend",
    "burmese": "သူငယ်ချင်း",
    "level": 1,
    "example": "我今天学了“朋友”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “péngyou” zhège cí.",
    "exampleEnglish": "I learned the word “朋友” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “朋友” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "漂亮",
    "pinyin": "piàoliang",
    "english": "pretty; beautiful",
    "burmese": "လှပသည်",
    "level": 1,
    "example": "我今天学了“漂亮”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “piàoliang” zhège cí.",
    "exampleEnglish": "I learned the word “漂亮” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “漂亮” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "苹果",
    "pinyin": "píngguǒ",
    "english": "apple",
    "burmese": "ပန်းသီး",
    "level": 1,
    "example": "我今天学了“苹果”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “píngguǒ” zhège cí.",
    "exampleEnglish": "I learned the word “苹果” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “苹果” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "七",
    "pinyin": "qī",
    "english": "seven",
    "burmese": "ခုနစ်",
    "level": 1,
    "example": "我今天学了“七”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “qī” zhège cí.",
    "exampleEnglish": "I learned the word “七” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “七” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "钱",
    "pinyin": "qián",
    "english": "money; coin",
    "burmese": "ငွေ;ပိုက်ဆံ",
    "level": 1,
    "example": "我今天学了“钱”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “qián” zhège cí.",
    "exampleEnglish": "I learned the word “钱” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “钱” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "前面",
    "pinyin": "qiánmiàn",
    "english": "in front",
    "burmese": "ရှေ့ဘက်",
    "level": 1,
    "example": "我今天学了“前面”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “qiánmiàn” zhège cí.",
    "exampleEnglish": "I learned the word “前面” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “前面” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "请",
    "pinyin": "qǐng",
    "english": "please; invite; to treat someone to something",
    "burmese": "ကျေးဇူးပြု၍;ဖိတ်ခေါ်သည်",
    "level": 1,
    "example": "我今天学了“请”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “qǐng” zhège cí.",
    "exampleEnglish": "I learned the word “请” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “请” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "去",
    "pinyin": "qù",
    "english": "go; to leave",
    "burmese": "သွားသည်",
    "level": 1,
    "example": "我今天学了“去”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “qù” zhège cí.",
    "exampleEnglish": "I learned the word “去” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “去” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "热",
    "pinyin": "rè",
    "english": "heat; hot",
    "burmese": "ပူသည်",
    "level": 1,
    "example": "我今天学了“热”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “rè” zhège cí.",
    "exampleEnglish": "I learned the word “热” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “热” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "人",
    "pinyin": "rén",
    "english": "person; man; people",
    "burmese": "လူ",
    "level": 1,
    "example": "我今天学了“人”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “rén” zhège cí.",
    "exampleEnglish": "I learned the word “人” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “人” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "认识",
    "pinyin": "rènshi",
    "english": "recognize; know (a person)",
    "burmese": "သိကျွမ်းသည်",
    "level": 1,
    "example": "我今天学了“认识”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “rènshi” zhège cí.",
    "exampleEnglish": "I learned the word “认识” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “认识” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "三",
    "pinyin": "sān",
    "english": "three",
    "burmese": "သုံး",
    "level": 1,
    "example": "我今天学了“三”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “sān” zhège cí.",
    "exampleEnglish": "I learned the word “三” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “三” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "商店",
    "pinyin": "shāngdiàn",
    "english": "shop; store",
    "burmese": "ဆိုင်",
    "level": 1,
    "example": "我今天学了“商店”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shāngdiàn” zhège cí.",
    "exampleEnglish": "I learned the word “商店” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “商店” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "上",
    "pinyin": "shàng",
    "english": "above; up",
    "burmese": "အပေါ်",
    "level": 1,
    "example": "我今天学了“上”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shàng” zhège cí.",
    "exampleEnglish": "I learned the word “上” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “上” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "上午",
    "pinyin": "shàngwǔ",
    "english": "late morning (before noon)",
    "burmese": "မနက်ပိုင်း",
    "level": 1,
    "example": "我今天学了“上午”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shàngwǔ” zhège cí.",
    "exampleEnglish": "I learned the word “上午” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “上午” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "少",
    "pinyin": "shǎo",
    "english": "few; little",
    "burmese": "နည်းသည်",
    "level": 1,
    "example": "我今天学了“少”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shǎo” zhège cí.",
    "exampleEnglish": "I learned the word “少” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “少” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "谁",
    "pinyin": "shéi",
    "english": "who",
    "burmese": "ဘယ်သူ",
    "level": 1,
    "example": "我今天学了“谁”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shéi” zhège cí.",
    "exampleEnglish": "I learned the word “谁” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “谁” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "什么",
    "pinyin": "shénme",
    "english": "what? (replaces the noun to turn a statement into a question)",
    "burmese": "ဘာ",
    "level": 1,
    "example": "我今天学了“什么”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shénme” zhège cí.",
    "exampleEnglish": "I learned the word “什么” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “什么” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "十",
    "pinyin": "shí",
    "english": "ten",
    "burmese": "ဆယ်",
    "level": 1,
    "example": "我今天学了“十”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shí” zhège cí.",
    "exampleEnglish": "I learned the word “十” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “十” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "时候",
    "pinyin": "shíhou",
    "english": "time",
    "burmese": "အချိန်",
    "level": 1,
    "example": "我今天学了“时候”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shíhou” zhège cí.",
    "exampleEnglish": "I learned the word “时候” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “时候” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "是",
    "pinyin": "shì",
    "english": "be; is; are; am",
    "burmese": "ဖြစ်သည်",
    "level": 1,
    "example": "我今天学了“是”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shì” zhège cí.",
    "exampleEnglish": "I learned the word “是” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “是” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "书",
    "pinyin": "shū",
    "english": "book; letter",
    "burmese": "စာအုပ်;စာ",
    "level": 1,
    "example": "我今天学了“书”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shū” zhège cí.",
    "exampleEnglish": "I learned the word “书” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “书” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "水",
    "pinyin": "shuǐ",
    "english": "water",
    "burmese": "ရေ",
    "level": 1,
    "example": "我今天学了“水”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shuǐ” zhège cí.",
    "exampleEnglish": "I learned the word “水” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “水” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "水果",
    "pinyin": "shuǐguǒ",
    "english": "fruit",
    "burmese": "သစ်သီး",
    "level": 1,
    "example": "我今天学了“水果”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shuǐguǒ” zhège cí.",
    "exampleEnglish": "I learned the word “水果” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “水果” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "睡觉",
    "pinyin": "shuì jiào",
    "english": "to sleep; go to bed",
    "burmese": "အိပ်သည်",
    "level": 1,
    "example": "我今天学了“睡觉”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shuì jiào” zhège cí.",
    "exampleEnglish": "I learned the word “睡觉” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “睡觉” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "说",
    "pinyin": "shuō",
    "english": "speak",
    "burmese": "ပြောသည်",
    "level": 1,
    "example": "我今天学了“说”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “shuō” zhège cí.",
    "exampleEnglish": "I learned the word “说” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “说” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "四",
    "pinyin": "sì",
    "english": "four",
    "burmese": "လေး",
    "level": 1,
    "example": "我今天学了“四”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “sì” zhège cí.",
    "exampleEnglish": "I learned the word “四” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “四” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "岁",
    "pinyin": "suì",
    "english": "years old; age",
    "burmese": "အသက်",
    "level": 1,
    "example": "我今天学了“岁”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “suì” zhège cí.",
    "exampleEnglish": "I learned the word “岁” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “岁” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "他",
    "pinyin": "tā",
    "english": "he; him",
    "burmese": "သူ",
    "level": 1,
    "example": "我今天学了“他”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “tā” zhège cí.",
    "exampleEnglish": "I learned the word “他” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “他” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "她",
    "pinyin": "tā",
    "english": "she",
    "burmese": "သူမ",
    "level": 1,
    "example": "我今天学了“她”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “tā” zhège cí.",
    "exampleEnglish": "I learned the word “她” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “她” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "太",
    "pinyin": "tài",
    "english": "too (much)",
    "burmese": "လွန်းသည်",
    "level": 1,
    "example": "我今天学了“太”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “tài” zhège cí.",
    "exampleEnglish": "I learned the word “太” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “太” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "天气",
    "pinyin": "tiānqì",
    "english": "weather",
    "burmese": "ရာသီဥတု",
    "level": 1,
    "example": "我今天学了“天气”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “tiānqì” zhège cí.",
    "exampleEnglish": "I learned the word “天气” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “天气” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "听",
    "pinyin": "tīng",
    "english": "listen; hear",
    "burmese": "နားထောင်သည်",
    "level": 1,
    "example": "我今天学了“听”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “tīng” zhège cí.",
    "exampleEnglish": "I learned the word “听” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “听” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "同学",
    "pinyin": "tóngxué",
    "english": "fellow student; schoolmate",
    "burmese": "အတန်းဖော်",
    "level": 1,
    "example": "我今天学了“同学”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “tóngxué” zhège cí.",
    "exampleEnglish": "I learned the word “同学” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “同学” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "喂",
    "pinyin": "wèi",
    "english": "hello (on the phone)",
    "burmese": "ဟယ်လို (ဖုန်း)",
    "level": 1,
    "example": "我今天学了“喂”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “wèi” zhège cí.",
    "exampleEnglish": "I learned the word “喂” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “喂” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "我",
    "pinyin": "wǒ",
    "english": "I; me",
    "burmese": "ကျွန်ုပ်",
    "level": 1,
    "example": "我今天学了“我”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “wǒ” zhège cí.",
    "exampleEnglish": "I learned the word “我” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “我” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "我们",
    "pinyin": "wǒmen",
    "english": "we; us",
    "burmese": "ကျွန်ုပ်တို့",
    "level": 1,
    "example": "我今天学了“我们”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “wǒmen” zhège cí.",
    "exampleEnglish": "I learned the word “我们” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “我们” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "五",
    "pinyin": "wǔ",
    "english": "five",
    "burmese": "ငါး",
    "level": 1,
    "example": "我今天学了“五”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “wǔ” zhège cí.",
    "exampleEnglish": "I learned the word “五” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “五” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "喜欢",
    "pinyin": "xǐhuan",
    "english": "to like",
    "burmese": "ကြိုက်သည်",
    "level": 1,
    "example": "我今天学了“喜欢”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xǐhuan” zhège cí.",
    "exampleEnglish": "I learned the word “喜欢” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “喜欢” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "下",
    "pinyin": "xià",
    "english": "fall; below",
    "burmese": "အောက်;ဆင်းသည်",
    "level": 1,
    "example": "我今天学了“下”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xià” zhège cí.",
    "exampleEnglish": "I learned the word “下” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “下” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "下午",
    "pinyin": "xiàwǔ",
    "english": "afternoon",
    "burmese": "နေ့လယ်ပိုင်း",
    "level": 1,
    "example": "我今天学了“下午”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xiàwǔ” zhège cí.",
    "exampleEnglish": "I learned the word “下午” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “下午” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "下雨",
    "pinyin": "xiàyǔ",
    "english": "to rain",
    "burmese": "မိုးရွာသည်",
    "level": 1,
    "example": "我今天学了“下雨”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xiàyǔ” zhège cí.",
    "exampleEnglish": "I learned the word “下雨” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “下雨” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "先生",
    "pinyin": "xiānsheng",
    "english": "Mr.; Sir",
    "burmese": "မစ္စတာ;လူကြီးမင်း",
    "level": 1,
    "example": "我今天学了“先生”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xiānsheng” zhège cí.",
    "exampleEnglish": "I learned the word “先生” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “先生” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "现在",
    "pinyin": "xiànzài",
    "english": "now",
    "burmese": "ယခု",
    "level": 1,
    "example": "我今天学了“现在”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xiànzài” zhège cí.",
    "exampleEnglish": "I learned the word “现在” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “现在” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "想",
    "pinyin": "xiǎng",
    "english": "think; believe; suppose; would like to",
    "burmese": "ထင်သည်;လိုချင်သည်",
    "level": 1,
    "example": "我今天学了“想”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xiǎng” zhège cí.",
    "exampleEnglish": "I learned the word “想” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “想” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "小",
    "pinyin": "xiǎo",
    "english": "small; young",
    "burmese": "သေးငယ်သည်",
    "level": 1,
    "example": "我今天学了“小”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xiǎo” zhège cí.",
    "exampleEnglish": "I learned the word “小” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “小” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "小姐",
    "pinyin": "xiǎojie",
    "english": "young lady; miss; Ms.",
    "burmese": "မစ္စ;မိန်းကလေး",
    "level": 1,
    "example": "我今天学了“小姐”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xiǎojie” zhège cí.",
    "exampleEnglish": "I learned the word “小姐” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “小姐” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "些",
    "pinyin": "xiē",
    "english": "some; few; several",
    "burmese": "အချို့",
    "level": 1,
    "example": "我今天学了“些”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xiē” zhège cí.",
    "exampleEnglish": "I learned the word “些” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “些” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "写",
    "pinyin": "xiě",
    "english": "to write; to compose",
    "burmese": "ရေးသည်",
    "level": 1,
    "example": "我今天学了“写”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xiě” zhège cí.",
    "exampleEnglish": "I learned the word “写” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “写” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "谢谢",
    "pinyin": "xièxie",
    "english": "thank you",
    "burmese": "ကျေးဇူးတင်ပါတယ်",
    "level": 1,
    "example": "我今天学了“谢谢”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xièxie” zhège cí.",
    "exampleEnglish": "I learned the word “谢谢” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “谢谢” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "星期",
    "pinyin": "xīngqī",
    "english": "week",
    "burmese": "ရက်သတ္တပတ်",
    "level": 1,
    "example": "我今天学了“星期”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xīngqī” zhège cí.",
    "exampleEnglish": "I learned the word “星期” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “星期” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "学生",
    "pinyin": "xuésheng",
    "english": "student",
    "burmese": "ကျောင်းသား",
    "level": 1,
    "example": "我今天学了“学生”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xuésheng” zhège cí.",
    "exampleEnglish": "I learned the word “学生” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “学生” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "学习",
    "pinyin": "xuéxí",
    "english": "learn; to study",
    "burmese": "လေ့လာသည်",
    "level": 1,
    "example": "我今天学了“学习”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xuéxí” zhège cí.",
    "exampleEnglish": "I learned the word “学习” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “学习” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "学校",
    "pinyin": "xuéxiào",
    "english": "school",
    "burmese": "ကျောင်း",
    "level": 1,
    "example": "我今天学了“学校”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “xuéxiào” zhège cí.",
    "exampleEnglish": "I learned the word “学校” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “学校” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "一",
    "pinyin": "yī",
    "english": "one; once; a",
    "burmese": "တစ်",
    "level": 1,
    "example": "我今天学了“一”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “yī” zhège cí.",
    "exampleEnglish": "I learned the word “一” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “一” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "衣服",
    "pinyin": "yīfu",
    "english": "clothes",
    "burmese": "အဝတ်အစား",
    "level": 1,
    "example": "我今天学了“衣服”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “yīfu” zhège cí.",
    "exampleEnglish": "I learned the word “衣服” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “衣服” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "医生",
    "pinyin": "yīshēng",
    "english": "doctor",
    "burmese": "ဆရာဝန်",
    "level": 1,
    "example": "我今天学了“医生”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “yīshēng” zhège cí.",
    "exampleEnglish": "I learned the word “医生” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “医生” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "医院",
    "pinyin": "yīyuàn",
    "english": "hospital",
    "burmese": "ဆေးရုံ",
    "level": 1,
    "example": "我今天学了“医院”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “yīyuàn” zhège cí.",
    "exampleEnglish": "I learned the word “医院” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “医院” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "椅子",
    "pinyin": "yǐzi",
    "english": "chair",
    "burmese": "ကုလားထိုင်",
    "level": 1,
    "example": "我今天学了“椅子”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “yǐzi” zhège cí.",
    "exampleEnglish": "I learned the word “椅子” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “椅子” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "一点儿",
    "pinyin": "yìdiǎnr",
    "english": "a bit; a few",
    "burmese": "အနည်းငယ်",
    "level": 1,
    "example": "我今天学了“一点儿”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “yìdiǎnr” zhège cí.",
    "exampleEnglish": "I learned the word “一点儿” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “一点儿” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "有",
    "pinyin": "yǒu",
    "english": "have",
    "burmese": "ရှိသည်",
    "level": 1,
    "example": "我今天学了“有”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “yǒu” zhège cí.",
    "exampleEnglish": "I learned the word “有” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “有” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "月",
    "pinyin": "yuè",
    "english": "moon; month",
    "burmese": "လ;လမင်း",
    "level": 1,
    "example": "我今天学了“月”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “yuè” zhège cí.",
    "exampleEnglish": "I learned the word “月” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “月” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "在",
    "pinyin": "zài",
    "english": "at; on; in; indicates an action in progress",
    "burmese": "တွင်;မှာ;နေသည်",
    "level": 1,
    "example": "我今天学了“在”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zài” zhège cí.",
    "exampleEnglish": "I learned the word “在” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “在” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "再见",
    "pinyin": "zàijiàn",
    "english": "goodbye; see you later",
    "burmese": "နှုတ်ဆက်ပါတယ်",
    "level": 1,
    "example": "我今天学了“再见”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zàijiàn” zhège cí.",
    "exampleEnglish": "I learned the word “再见” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “再见” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "怎么",
    "pinyin": "zěnme",
    "english": "how?",
    "burmese": "ဘယ်လို",
    "level": 1,
    "example": "我今天学了“怎么”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zěnme” zhège cí.",
    "exampleEnglish": "I learned the word “怎么” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “怎么” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "怎么样",
    "pinyin": "zěnmeyàng",
    "english": "how about?; how is/was it?",
    "burmese": "ဘယ်လိုလဲ",
    "level": 1,
    "example": "我今天学了“怎么样”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zěnmeyàng” zhège cí.",
    "exampleEnglish": "I learned the word “怎么样” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “怎么样” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "这",
    "pinyin": "zhè",
    "english": "this",
    "burmese": "ဒီ;ဤ",
    "level": 1,
    "example": "我今天学了“这”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zhè” zhège cí.",
    "exampleEnglish": "I learned the word “这” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “这” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "中国",
    "pinyin": "Zhōngguó",
    "english": "China",
    "burmese": "တရုတ်နိုင်ငံ",
    "level": 1,
    "example": "我今天学了“中国”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “Zhōngguó” zhège cí.",
    "exampleEnglish": "I learned the word “中国” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “中国” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "中午",
    "pinyin": "zhōngwǔ",
    "english": "noon; midday",
    "burmese": "မွန်းတည့်",
    "level": 1,
    "example": "我今天学了“中午”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zhōngwǔ” zhège cí.",
    "exampleEnglish": "I learned the word “中午” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “中午” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "住",
    "pinyin": "zhù",
    "english": "to live; reside; to stop",
    "burmese": "နေထိုင်သည်",
    "level": 1,
    "example": "我今天学了“住”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zhù” zhège cí.",
    "exampleEnglish": "I learned the word “住” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “住” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "桌子",
    "pinyin": "zhuōzi",
    "english": "table; desk",
    "burmese": "စားပွဲ",
    "level": 1,
    "example": "我今天学了“桌子”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zhuōzi” zhège cí.",
    "exampleEnglish": "I learned the word “桌子” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “桌子” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "字",
    "pinyin": "zì",
    "english": "letter; character",
    "burmese": "စာလုံး;တရုတ်အက္ခရာ",
    "level": 1,
    "example": "我今天学了“字”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zì” zhège cí.",
    "exampleEnglish": "I learned the word “字” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “字” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "昨天",
    "pinyin": "zuótiān",
    "english": "yesterday",
    "burmese": "မနေ့က",
    "level": 1,
    "example": "我今天学了“昨天”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zuótiān” zhège cí.",
    "exampleEnglish": "I learned the word “昨天” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “昨天” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "做",
    "pinyin": "zuò",
    "english": "do; make",
    "burmese": "လုပ်သည်",
    "level": 1,
    "example": "我今天学了“做”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zuò” zhège cí.",
    "exampleEnglish": "I learned the word “做” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “做” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  },
  {
    "word": "坐",
    "pinyin": "zuò",
    "english": "sit",
    "burmese": "ထိုင်သည်",
    "level": 1,
    "example": "我今天学了“坐”这个词。",
    "examplePinyin": "Wǒ jīntiān xué le “zuò” zhège cí.",
    "exampleEnglish": "I learned the word “坐” today.",
    "exampleBurmese": "ယနေ့ ကျွန်ုပ် “坐” ဟူသော စကားလုံးကို သင်ယူခဲ့သည်။"
  }
];
const rows=document.getElementById('vocabRows');
const search=document.getElementById('vocabSearch');
const filter=document.getElementById('levelFilter');
function speakChinese(text){
 if(!('speechSynthesis' in window)){alert('Your browser does not support speech playback.');return;}
 window.speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance(text);
 utterance.lang='zh-CN'; utterance.rate=0.82;
 const voice=window.speechSynthesis.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith('zh'));
 if(voice) utterance.voice=voice;
 window.speechSynthesis.speak(utterance);
}
function renderVocabulary(){
 const term=search.value.trim().toLowerCase(),level=filter.value;
 const found=vocabulary.filter(v=>(level==='all'||String(v.level)===level)&&[v.word,v.pinyin,v.english,v.burmese,v.example,v.exampleEnglish,v.exampleBurmese].some(x=>String(x).toLowerCase().includes(term)));
 rows.innerHTML=found.length?found.map(v=>{
  const i=vocabulary.indexOf(v);
  return `<tr><td><strong class="vocab-word">${v.word}</strong><button class="speak-button" type="button" data-audio="word" data-index="${i}" aria-label="Listen to ${v.word}">🔊</button></td><td>${v.pinyin}</td><td>${v.english}</td><td>${v.burmese}</td><td><span class="level-pill">HSK ${v.level}</span></td></tr>
  <tr class="vocab-example-row"><td colspan="5"><div class="vocab-example"><strong>例句 · EXAMPLE SENTENCE</strong><p class="example-chinese">${v.example}<button class="speak-button" type="button" data-audio="sentence" data-index="${i}">🔊 Listen</button></p><p class="example-pinyin">${v.examplePinyin}</p><p class="example-english">${v.exampleEnglish}</p><p class="example-burmese">${v.exampleBurmese}</p></div></td></tr>`;
 }).join(''):'<tr><td colspan="5">No matching words. Try another search.</td></tr>';
 rows.querySelectorAll('[data-audio]').forEach(btn=>btn.addEventListener('click',()=>{
  const v=vocabulary[Number(btn.dataset.index)];
  speakChinese(btn.dataset.audio==='sentence'?v.example:v.word);
 }));
}
search.addEventListener('input',renderVocabulary);
filter.addEventListener('change',renderVocabulary);
renderVocabulary();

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
