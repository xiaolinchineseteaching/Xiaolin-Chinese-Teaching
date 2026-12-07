(function(){
const labels={
en:{home:'Home',courses:'Courses',vocabulary:'Vocabulary',practice:'Practice',psle:'PSLE',story:'Story',idiom:'Idiom',membership:'Membership',login:'Student login',explore:'Explore courses',announcement:'Learn Chinese step by step · 一步一步，学好中文',footer:'Making Chinese learning clear, simple and enjoyable.'},
my:{home:'ပင်မစာမျက်နှာ',courses:'သင်တန်းများ',vocabulary:'ဝေါဟာရ',practice:'လေ့ကျင့်ရန်',psle:'PSLE',story:'ပုံပြင်',idiom:'စကားပုံ',membership:'အသင်းဝင်',login:'ကျောင်းသားဝင်ရန်',explore:'သင်တန်းများကြည့်ရန်',announcement:'တရုတ်စာကို တစ်ဆင့်ချင်း လေ့လာကြပါစို့ · 一步一步，学好中文',footer:'တရုတ်ဘာသာစကားကို ရှင်းလင်းလွယ်ကူပြီး ပျော်ရွှင်စွာ သင်ယူနိုင်စေရန်။'},
zh:{home:'首页',courses:'课程',vocabulary:'词汇',practice:'练习',psle:'PSLE',story:'故事',idiom:'成语',membership:'会员',login:'学生登录',explore:'浏览课程',announcement:'一步一步，学好中文',footer:'让中文学习变得清晰、简单而有趣。'}
};
const translations={
'Build your Chinese':'逐步建立你的中文能力','step by step.':'一步一步学好中文。',
'YOUR COMPLETE CHINESE LEARNING SPACE':'你的中文综合学习空间',
'Choose a learning path that matches your goals: build Chinese from the beginning with HSK, develop exam-ready skills with HSK listening and speaking practice, or explore Singapore primary-level Chinese and PSLE preparation. Use vocabulary tools, quizzes, stories and idioms to review what you learn and understand how Chinese is used.':{
my:'သင့်ရည်မှန်းချက်နှင့် ကိုက်ညီသော သင်ယူမှုလမ်းကြောင်းကို ရွေးချယ်ပါ။ HSK ဖြင့် အခြေခံမှစ၍ တရုတ်စာကို လေ့လာနိုင်ပြီး၊ နားထောင်ခြင်းနှင့် စကားပြောလေ့ကျင့်မှုများဖြင့် စာမေးပွဲအတွက် ပြင်ဆင်နိုင်ပါသည်။ စကားလုံးကိရိယာများ၊ မေးခွန်းလေ့ကျင့်ခန်းများ၊ ပုံပြင်များနှင့် စကားပုံများကို အသုံးပြု၍ သင်ယူထားသည်များကို ပြန်လည်လေ့ကျင့်ပါ။',
zh:'根据你的学习目标选择课程：通过 HSK 从基础开始学习中文，利用听力和口语练习提升应试能力，或学习新加坡小学华文及 PSLE 备考内容。你还可以使用词汇工具、测验、故事和成语复习知识，了解中文在实际语境中的运用。',
en:'Choose a learning path that matches your goals: build Chinese from the beginning with HSK, develop exam-ready skills with HSK listening and speaking practice, or explore Singapore primary-level Chinese and PSLE preparation. Use vocabulary tools, quizzes, stories and idioms to review what you learn and understand how Chinese is used.'
},
'Explore courses':'浏览课程','Try a free quiz ↗':'免费参加测验 ↗',
'Learn with pinyin, English and Burmese support, then put your knowledge into practice.':{
my:'Pinyin၊ အင်္ဂလိပ်နှင့် မြန်မာဘာသာ အထောက်အကူများဖြင့် လေ့လာပြီး သင်ယူထားသည်များကို လက်တွေ့အသုံးချပါ။',
zh:'结合拼音、英语和缅甸语辅助学习，并通过练习运用所学知识。',
en:'Learn with pinyin, English and Burmese support, then put your knowledge into practice.'
},
'Watch · Practise · Improve':'观看 · 练习 · 进步','Small steps make progress.':'每天进步一点点。',
'TODAY\'S WORD':'今日词语','Trending Chinese word':'热门中文词语',
'ABOUT XIAOLIN CHINESE TEACHING':'关于 Xiaolin 中文教学',
'A practical learning space for every stage of your Chinese journey':'陪伴你中文学习每个阶段的实用学习空间',
'Whether you are a new learner, an HSK student, a school pupil or someone returning to Chinese, this website brings together course videos and practical study tools. HSK 1–6 offers a progressive route from beginner to advanced learning; HSKK and listening resources help learners practise spoken Chinese and listening questions. The Hanyu and Developing Chinese programmes are listed for future learning and are currently marked Coming Soon. For Singapore pupils, the PSLE area is organised by Primary 1–6: the Primary 6 practice space includes vocabulary and language use, listening, oral, composition, reading comprehension and mock examination activities, while activities for Primary 1–5 are still being developed. Vocabulary lets you search words by HSK level and review Chinese, pinyin, English, Burmese and audio. Practice provides multiple-choice, true-or-false, matching and sentence-ordering quizzes. Story and Idiom support reading, comprehension and learning expressions in context.':{
my:'သင်သည် စတင်လေ့လာသူ၊ HSK ဖြေဆိုသူ၊ ကျောင်းသား သို့မဟုတ် တရုတ်စာကို ပြန်လည်လေ့လာသူဖြစ်စေ ဤဝဘ်ဆိုက်တွင် သင်ခန်းစာဗီဒီယိုများနှင့် လက်တွေ့လေ့ကျင့်ရေးကိရိယာများကို တစ်နေရာတည်းတွင် ရရှိနိုင်ပါသည်။ HSK 1–6 သည် အခြေခံမှ အဆင့်မြင့်အထိ တိုးတက်လေ့လာနိုင်သော လမ်းကြောင်းဖြစ်သည်။ HSKK နှင့် နားထောင်မှုအရင်းအမြစ်များသည် စကားပြောနှင့် နားထောင်မှုကို လေ့ကျင့်ရန် ကူညီပေးသည်။ Hanyu နှင့် Developing Chinese အစီအစဉ်များကို မကြာမီဖွင့်လှစ်မည်ဖြစ်သည်။ စင်ကာပူကျောင်းသားများအတွက် PSLE ကဏ္ဍကို Primary 1–6 အလိုက် စီစဉ်ထားသည်။ လက်ရှိ Primary 6 တွင် ဝေါဟာရ၊ ဘာသာစကားအသုံးချမှု၊ နားထောင်မှု၊ နှုတ်ဖြေ၊ စာစီစာကုံး၊ ဖတ်ရှုနားလည်မှုနှင့် စမ်းသပ်စာမေးပွဲ လေ့ကျင့်ခန်းများ ပါဝင်ပြီး P1–P5 အတွက် လေ့ကျင့်ခန်းများကို ဆက်လက်ပြင်ဆင်နေပါသည်။ Vocabulary တွင် HSK အဆင့်အလိုက် စကားလုံးများကို ရှာဖွေပြီး တရုတ်စာလုံး၊ Pinyin၊ အင်္ဂလိပ်၊ မြန်မာအဓိပ္ပာယ်နှင့် အသံဖိုင်ကို လေ့လာနိုင်သည်။ Practice တွင် ရွေးချယ်ဖြေဆိုခြင်း၊ မှန်/မှား၊ တွဲဖက်ခြင်းနှင့် ဝါကျစီခြင်း မေးခွန်းများ ပါဝင်သည်။ Story နှင့် Idiom ကဏ္ဍများမှတစ်ဆင့် ဖတ်ရှုနားလည်မှုနှင့် အသုံးအနှုန်းများကို လေ့လာနိုင်သည်။',
zh:'无论你是中文初学者、HSK 考生、小学生，还是希望重新学习中文的人，都可以在这里找到课程视频和实用学习工具。HSK 1–6 提供从入门到高级的渐进式学习路径；HSKK 和听力资源帮助学习者练习口语表达与听力题型。Hanyu 和 Developing Chinese 项目目前显示为即将推出。新加坡学生可按小学一年级至六年级进入 PSLE 专区：目前六年级练习包括词语与语文应用、听力、口试、作文、阅读理解和模拟考试；P1–P5 的活动仍在开发中。Vocabulary 可按 HSK 级别查找词语，并学习汉字、拼音、英语、缅甸语释义和发音。Practice 提供选择题、判断题、配对题和句子排序。Story 和 Idiom 则帮助提升阅读理解，并在语境中学习表达。',
en:'Whether you are a new learner, an HSK student, a school pupil or someone returning to Chinese, this website brings together course videos and practical study tools. HSK 1–6 offers a progressive route from beginner to advanced learning; HSKK and listening resources help learners practise spoken Chinese and listening questions. The Hanyu and Developing Chinese programmes are listed for future learning and are currently marked Coming Soon. For Singapore pupils, the PSLE area is organised by Primary 1–6: the Primary 6 practice space includes vocabulary and language use, listening, oral, composition, reading comprehension and mock examination activities, while activities for Primary 1–5 are still being developed. Vocabulary lets you search words by HSK level and review Chinese, pinyin, English, Burmese and audio. Practice provides multiple-choice, true-or-false, matching and sentence-ordering quizzes. Story and Idiom support reading, comprehension and learning expressions in context.'
},
'Subscribe to our channel ↗':'订阅我们的频道 ↗','Progressive Chinese courses':'循序渐进的中文课程','Primary Chinese preparation':'小学华文备考','Pinyin · English · Burmese · audio':'拼音 · 英语 · 缅甸语 · 音频','Quizzes, stories and idioms':'测验、故事与成语',
'FIND YOUR LEARNING PATH':'选择适合你的学习路径','What can you learn here?':'在这里可以学到什么？','Choose a course or resource based on your current level, learning purpose and the skills you want to strengthen.':{
my:'သင့်လက်ရှိအဆင့်၊ သင်ယူလိုသည့်ရည်ရွယ်ချက်နှင့် တိုးတက်လိုသော ကျွမ်းကျင်မှုများအပေါ် မူတည်၍ သင်တန်း သို့မဟုတ် အရင်းအမြစ်ကို ရွေးချယ်ပါ။',
zh:'根据你目前的水平、学习目的以及希望加强的技能，选择合适的课程或学习资源。',
en:'Choose a course or resource based on your current level, learning purpose and the skills you want to strengthen.'
},
'STRUCTURED COURSE · HSK 1–6':'系统课程 · HSK 1–6','HSK Chinese Courses':'HSK 中文课程','Build Chinese step by step, from basic words and simple sentences to more advanced vocabulary, grammar, reading and expression.':{
my:'အခြေခံစကားလုံးများနှင့် ရိုးရှင်းသောဝါကျများမှ စတင်၍ အဆင့်မြင့်ဝေါဟာရ၊ သဒ္ဒါ၊ ဖတ်ရှုမှုနှင့် ပြောဆိုရေးသားဖော်ပြမှုအထိ တစ်ဆင့်ချင်း လေ့လာပါ။',
zh:'从基础词汇和简单句子开始，逐步学习更高级的词汇、语法、阅读与表达。',
en:'Build Chinese step by step, from basic words and simple sentences to more advanced vocabulary, grammar, reading and expression.'
},
'Complete beginners learning essential words and simple sentences.':'适合学习基础词汇和简单句子的零基础学习者。','Learners who know the basics and want more everyday vocabulary and familiar-situation communication.':'适合已有基础、希望扩充日常词汇并提升常见情境沟通能力的学习者。','Learners ready to form longer sentences and strengthen reading and listening.':'适合开始学习较长句子并加强阅读和听力的学习者。','Intermediate learners developing vocabulary, grammar and practical communication.':'适合提升词汇、语法和实际沟通能力的中级学习者。','Upper-intermediate learners expanding advanced vocabulary, reading and expression.':'适合扩展高级词汇、阅读和表达能力的中高级学习者。','Advanced learners seeking a higher-level challenge and exam preparation.':'适合希望挑战更高水平并准备考试的高级学习者。',
'SPEAKING & LISTENING':'口语与听力','HSKK, Listening & Extra Lessons':'HSKK、听力与拓展课程','Practise understanding spoken Mandarin and expressing your ideas aloud. Find HSKK speaking-test practice, listening and mock-test resources, plus grammar, vocabulary lessons and podcasts.':'练习听懂普通话并清楚表达自己的想法。这里提供 HSKK 口语模拟练习、听力与模拟试题资源，以及语法、词汇课程和播客。','Suitable for:':'适合人群：','HSK learners who want extra listening practice, speaking-test preparation or revision beyond the main course.':'希望加强听力、准备口语考试或进行额外复习的 HSK 学习者。','Browse learning resources →':'浏览学习资源 →',
'PROGRAMMES IN DEVELOPMENT':'开发中的课程','Hanyu & Developing Chinese':'Hanyu 与 Developing Chinese','These programme areas are included in the course directory for learners looking for additional structured Chinese study paths.':'课程目录中也列出了这两个中文学习项目，为希望选择其他系统课程的学习者提供参考。','Availability:':'开放状态：','Both programmes are currently marked Coming Soon. Their lessons are not yet available.':'这两个课程目前标记为即将推出，尚未开放课程内容。','Hanyu · Coming Soon →':'Hanyu · 即将推出 →','Developing Chinese · Coming Soon →':'Developing Chinese · 即将推出 →',
'SINGAPORE PRIMARY CHINESE':'新加坡小学华文','PSLE Chinese · Primary 1–6':'PSLE 华文 · 小学一年级至六年级','Find a level-based area for Singapore primary pupils. Primary 6 currently has focused practice in vocabulary and language use, listening comprehension, oral examination, composition writing, reading comprehension and mock examinations.':'为新加坡小学生提供按年级划分的学习专区。目前小六练习包括词语与语文应用、听力理解、口试、作文、阅读理解和模拟考试。','Primary pupils and families looking for school-level Chinese learning and PSLE preparation. P1–P5 activities are still being developed.':'适合希望学习校本华文并准备 PSLE 的小学生及家长。P1–P5 的练习内容仍在开发中。','Explore PSLE Primary levels →':'浏览 PSLE 小学年级 →',
'EXPLORE THE WEBSITE':'网站导航','Where should you go?':'应该前往哪个栏目？','Use the main navigation to move between lessons, revision tools and reading resources.':'通过主导航在课程、复习工具和阅读资源之间切换。',
'Start here, understand the learning options and find links to the main sections.':'从这里了解学习选择，并找到网站主要栏目的入口。','Open HSK course playlists, HSKK speaking practice, listening and other course resources. Hanyu and Developing Chinese are Coming Soon.':'浏览 HSK 课程播放列表、HSKK 口语练习、听力及其他课程资源。Hanyu 和 Developing Chinese 即将推出。','Search HSK words and review Chinese characters, pinyin, English, Burmese and Mandarin audio.':'搜索 HSK 词汇，学习汉字、拼音、英语、缅甸语释义和普通话发音。','Choose an HSK level and answer multiple-choice, true-or-false, matching or sentence-ordering questions.':'选择 HSK 级别，完成选择题、判断题、配对题或句子排序题。','Choose Primary 1–6. Primary 6 has the current interactive practice modules; lower-primary activities are being prepared.':'选择小学一年级至六年级。当前小六设有互动练习模块，低年级内容正在准备中。','Read Chinese stories to build reading fluency, understand meaning from context and learn through narratives.':'阅读中文故事，提高阅读流畅度、理解上下文含义，并通过故事学习。','Explore 成语 with pinyin, English and Burmese meanings, example sentences, pronunciation, sources and stories behind expressions.':'学习成语的拼音、英语和缅甸语释义、例句、发音、出处及典故。','Review the free and planned premium access options. Subscription checkout and premium accounts are not active yet.':'查看免费及计划中的高级会员方案。目前尚未开放订阅付款和高级账户功能。',
'Student login is shown in the header as a preview; account registration, saved progress across devices and the membership payment system are still in development. Use the language selector to switch the website display language where translations are available.':{
my:'ခေါင်းစီးရှိ ကျောင်းသားဝင်ရောက်ရန်နေရာသည် နမူနာပြသမှုသာဖြစ်သည်။ အကောင့်ဖွင့်ခြင်း၊ စက်ပစ္စည်းအမျိုးမျိုးတွင် တိုးတက်မှုသိမ်းဆည်းခြင်းနှင့် အသင်းဝင်ငွေပေးချေမှုစနစ်တို့ကို ဆက်လက်တည်ဆောက်နေပါသည်။ ဘာသာစကားရွေးချယ်မှုမှတစ်ဆင့် ဝဘ်ဆိုက်ဘာသာစကားကို ပြောင်းလဲနိုင်ပါသည်။',
zh:'页眉中的学生登录目前仅为预览。账户注册、跨设备学习进度保存及会员付款系统仍在开发中。你可以使用语言选择器切换网站显示语言。',
en:'Student login is shown in the header as a preview; account registration, saved progress across devices and the membership payment system are still in development. Use the language selector to switch the website display language where translations are available.'
},
'YOUR LEARNING SPACE':'你的学习空间','Your Chinese learning journey, all in one place.':'在一个地方开启你的中文学习之旅。','Student registration and login with email or Google are planned for the next development phase.':'电子邮件或 Google 学生注册与登录功能计划在下一阶段推出。','Student portal':'学生中心','Create an account to save courses, quiz results and learning progress.':'创建账户以保存课程、测验结果和学习进度。','ACCOUNT SYSTEM IN DEVELOPMENT':'账户系统开发中',
'RECOMMENDED CHINESE LEARNING CHANNEL':'推荐的中文学习频道','Take your Chinese listening further with Mandarin Corner':'通过 Mandarin Corner 进一步提升中文听力','Ready to hear more real-world Chinese? Explore Mandarin Corner for engaging Chinese conversations, listening practice, street interviews, in-depth interviews, podcasts and HSK vocabulary. It’s a great way to hear how Mandarin is used beyond the textbook, discover contemporary Chinese culture and build confidence as you learn.':'想听更多真实生活中的中文吗？欢迎探索 Mandarin Corner，收听中文对话、听力练习、街头采访、深度访谈、播客和 HSK 词汇内容。通过这些资源，你可以了解课本以外的普通话表达、当代中国文化，并增强学习信心。','Make it part of your learning routine: listen, notice new expressions, and practise using them in your own conversations.':'把它融入日常学习：认真聆听、留意新表达，并尝试在自己的对话中使用。','Explore Mandarin Corner on YouTube ↗':'在 YouTube 上探索 Mandarin Corner ↗',
'STAY CONNECTED':'保持联系','Follow Xiaolin Chinese Teaching':'关注 Xiaolin 中文教学','Connect with us on your favourite platforms for more Chinese learning content and updates.':'通过你喜欢的平台关注我们，获取更多中文学习内容和最新消息。',
'YOUR NEXT CHAPTER STARTS NOW':'开启你的下一段学习旅程','One step at a time. Let\'s learn Chinese together.':'一步一步，让我们一起学习中文。','Start learning →':'开始学习 →',
'Build confidence through practice.':'通过练习建立信心。','Choose a question format, answer at your own pace, and check your understanding.':'选择题型，按照自己的节奏作答，并检查理解程度。','Multiple choice':'选择题','True / False':'判断题','Matching':'配对题','Sentence ordering':'句子排序','Check answer':'检查答案','Next':'下一题','START':'开始','Select HSK level':'选择 HSK 级别','Select question type':'选择题型',
'Vocabulary corner':'词汇天地','Study Chinese vocabulary with pinyin, English and Burmese meanings, example sentences and Mandarin listening practice.':'通过拼音、英语和缅甸语释义、例句及普通话听力练习学习中文词汇。','Search Chinese, Pinyin, English or Burmese...':'搜索汉字、拼音、英语或缅甸语……','All levels':'所有级别','CHINESE':'汉字','PINYIN':'拼音','ENGLISH':'英语','BURMESE':'缅甸语','LEVEL':'级别',
'Chinese Idiom Corner':'中文成语天地','Browse idioms in three columns. Tap the speaker to hear the pronunciation, or select an idiom to open its study page.':'浏览成语卡片。点击扬声器收听发音，或选择成语打开学习页面。','Search an idiom or meaning…':'搜索成语或释义……','All themes':'所有主题','Idioms in context':'语境中的成语',
'Premium access is coming soon':'高级会员即将推出','Online subscription checkout and member account access are not active yet. Please contact us for updates.':'线上订阅付款和会员账户功能尚未开放。如需最新消息，请联系我们。','Contact us about membership':'联系会员服务','Free':'免费','Monthly':'月度','Yearly':'年度',
'Course classroom':'课程教室','Course curriculum':'课程目录','Select a lesson from this course curriculum to watch it on the right.':'从课程目录中选择一课，在右侧观看。','NOW LEARNING':'正在学习','Open full playlist on YouTube ↗':'在 YouTube 打开完整播放列表 ↗','Mark course complete':'标记课程完成','Discussion & learning notes':'讨论与学习笔记','Write down a question, reflection or note about this lesson. Notes are saved in this browser only and are not visible to other students.':'写下关于本课的问题、心得或笔记。笔记仅保存在此浏览器中，其他学生无法查看。','Write your question or learning note…':'写下问题或学习笔记……','Save note':'保存笔记',
'Back to all courses':'返回所有课程','YOUR COURSE CLASSROOM':'你的课程教室','Choose a lesson from the curriculum to begin.':'从课程目录中选择一课开始学习。','video lessons':'节视频课程','COURSE CONTENTS':'课程内容','Curriculum':'课程目录','LESSON 01':'第 01 课','NOT COMPLETED':'尚未完成','Video lesson':'视频课程','CHECK YOUR UNDERSTANDING':'检查你的理解','Lesson quiz':'课程测验','PRACTICE':'练习','Student discussion':'学生讨论','Ask a question or share what you learned in this lesson.':'提出问题或分享你在本课学到的内容。','Your name':'你的姓名','Enter your name':'输入姓名','Your comment':'你的评论','Write a question or comment…':'写下问题或评论……','Be kind and respectful to other learners.':'请友善并尊重其他学习者。','Post comment':'发布评论','No comments yet. Be the first to start the discussion.':'还没有评论。成为第一个发起讨论的人吧。','About this lesson':'关于本课','Previous lesson':'上一课','Mark as complete':'标记为已完成','Next lesson':'下一课'
};
const flags={en:['https://flagcdn.com/w40/gb.png','United Kingdom flag'],my:['https://flagcdn.com/w40/mm.png','Myanmar flag'],zh:['https://flagcdn.com/w40/cn.png','China flag']};
let current='en',observer=null;
function translateText(text,lang){const value=translations[text];if(!value)return text;if(typeof value==='string')return lang==='zh'?value:text;return value[lang]||value.en||text;}
function applyText(root,lang){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(node=>{const original=node.__xiaolinOriginal||node.nodeValue.trim();if(!original)return;if(!node.__xiaolinOriginal)node.__xiaolinOriginal=original;const translated=translateText(original,lang);if(translated!==original){const leading=node.nodeValue.match(/^\s*/)?.[0]||'',trailing=node.nodeValue.match(/\s*$/)?.[0]||'';node.nodeValue=leading+translated+trailing;}else if(node.__xiaolinOriginal)node.nodeValue=node.nodeValue.replace(node.nodeValue.trim(),original);});
}
function applyAttributes(lang){
 document.querySelectorAll('input[placeholder],textarea[placeholder],button[aria-label],input[aria-label],select[aria-label],img[alt],[title]').forEach(el=>{
  ['placeholder','aria-label','title','alt'].forEach(attr=>{if(!el.hasAttribute(attr))return;const original=el.dataset['original'+attr]||el.getAttribute(attr);el.dataset['original'+attr]=original;const translated=translateText(original,lang);el.setAttribute(attr,translated);});
 });
 document.querySelectorAll('option').forEach(el=>{const original=el.dataset.originalText||el.textContent.trim();el.dataset.originalText=original;el.textContent=translateText(original,lang);});
}
function apply(lang){
 if(!labels[lang])lang='en';current=lang;
 try{localStorage.setItem('xiaolinSiteLanguage',lang);}catch(e){}
 document.documentElement.lang=lang==='my'?'my':lang==='zh'?'zh-CN':'en';
 document.querySelectorAll('#mainNav > a, #mainNav .nav-course-trigger').forEach(a=>{
  const href=a.getAttribute('href')||'';
  const key=href.includes('psle.html')?'psle':href.includes('courses.html')?'courses':href.includes('vocabulary.html')?'vocabulary':href.includes('practice.html')?'practice':href.includes('story.html')?'story':href.includes('idiom.html')?'idiom':href.includes('membership')?'membership':'home';
  a.dataset.originalText=a.dataset.originalText||a.textContent.trim();a.textContent=labels[lang][key];
 });
 const login=document.querySelector('.login-link');if(login)login.textContent=labels[lang].login;
 const explore=document.querySelector('.header-cta');if(explore)explore.innerHTML=labels[lang].explore+' <span>↗</span>';
 const announcement=document.querySelector('.announcement span:last-child');if(announcement)announcement.textContent=labels[lang].announcement;
 const footer=document.querySelector('footer>p');if(footer)footer.textContent=labels[lang].footer;
 const flag=document.getElementById('languageFlag');if(flag){flag.src=flags[lang][0];flag.alt=flags[lang][1];}
 const select=document.getElementById('pageLanguage');if(select&&select.value!==lang)select.value=lang;
 applyText(document.body,lang);applyAttributes(lang);
}
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('.nav-course-menu').forEach(menu=>{
  const trigger=menu.querySelector('.nav-course-trigger');if(!trigger)return;
  trigger.setAttribute('aria-haspopup','true');trigger.setAttribute('aria-expanded','false');
  trigger.addEventListener('click',event=>{if(menu.querySelector('.nav-course-dropdown')){event.preventDefault();const opened=menu.classList.toggle('is-open');trigger.setAttribute('aria-expanded',String(opened));}});
  document.addEventListener('click',event=>{if(!menu.contains(event.target)){menu.classList.remove('is-open');trigger.setAttribute('aria-expanded','false');}});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){menu.classList.remove('is-open');trigger.setAttribute('aria-expanded','false');trigger.focus();}});
 });
 apply((()=>{try{return localStorage.getItem('xiaolinSiteLanguage')||'en';}catch(e){return 'en';}})());
 const select=document.getElementById('pageLanguage');if(select)select.addEventListener('change',()=>apply(select.value));
 observer=new MutationObserver(records=>{records.forEach(record=>{record.addedNodes.forEach(node=>{if(node.nodeType===Node.TEXT_NODE){const original=node.nodeValue.trim();const translated=translateText(original,current);if(translated!==original)node.nodeValue=node.nodeValue.replace(original,translated);}else if(node.nodeType===Node.ELEMENT_NODE){applyText(node,current);applyAttributes(current);}});});});
 observer.observe(document.body,{childList:true,subtree:true});
});
})();