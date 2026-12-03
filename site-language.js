(function(){
const labels={
en:{home:'Home',courses:'Courses',vocabulary:'Vocabulary',practice:'Practice',psle:'PSLE',story:'Story',idiom:'Idiom',membership:'Membership',login:'Student login',explore:'Explore courses',announcement:'Learn Chinese step by step · 一步一步，学好中文',footer:'Making Chinese learning clear, simple and enjoyable.'},
my:{home:'ပင်မစာမျက်နှာ',courses:'သင်တန်းများ',vocabulary:'ဝေါဟာရ',practice:'လေ့ကျင့်ရန်',psle:'PSLE',story:'ပုံပြင်',idiom:'စကားပုံ',membership:'အသင်းဝင်',login:'ကျောင်းသားဝင်ရန်',explore:'သင်တန်းများကြည့်ရန်',announcement:'တရုတ်စာကို တစ်ဆင့်ချင်း လေ့လာကြပါစို့ · 一步一步，学好中文',footer:'တရုတ်ဘာသာစကားကို ရှင်းလင်းလွယ်ကူပြီး ပျော်ရွှင်စွာ သင်ယူနိုင်စေရန်။'},
zh:{home:'首页',courses:'课程',vocabulary:'词汇',practice:'练习',psle:'PSLE',story:'故事',idiom:'成语',membership:'会员',login:'学生登录',explore:'浏览课程',announcement:'一步一步，学好中文',footer:'让中文学习变得清晰、简单而有趣。'}
};
const flags={en:['https://flagcdn.com/w40/gb.png','United Kingdom flag'],my:['https://flagcdn.com/w40/mm.png','Myanmar flag'],zh:['https://flagcdn.com/w40/cn.png','China flag']};
function apply(lang){
 if(!labels[lang])lang='en';
 localStorage.setItem('xiaolinSiteLanguage',lang);
 document.documentElement.lang=lang==='my'?'my':lang==='zh'?'zh-CN':'en';
 document.querySelectorAll('#mainNav > a, #mainNav .nav-course-trigger').forEach(a=>{
  const href=a.getAttribute('href')||'';
  const key=href.includes('psle.html')?'psle':href.includes('courses.html')?'courses':href.includes('vocabulary.html')?'vocabulary':href.includes('practice.html')?'practice':href.includes('story.html')?'story':href.includes('idiom.html')?'idiom':href.includes('membership')?'membership':'home';
  a.textContent=labels[lang][key];
 });
 const login=document.querySelector('.login-link');if(login)login.textContent=labels[lang].login;
 const explore=document.querySelector('.header-cta');if(explore)explore.innerHTML=labels[lang].explore+' <span>↗</span>';
 const announcement=document.querySelector('.announcement span:last-child');if(announcement)announcement.textContent=labels[lang].announcement;
 const footer=document.querySelector('footer>p');if(footer)footer.textContent=labels[lang].footer;
 const flag=document.getElementById('languageFlag');if(flag){flag.src=flags[lang][0];flag.alt=flags[lang][1];}
 const select=document.getElementById('pageLanguage');if(select&&select.value!==lang)select.value=lang;
}
document.addEventListener('DOMContentLoaded',()=>{
 const courseMenu=document.querySelector('.nav-course-menu');
 const courseTrigger=document.querySelector('.nav-course-trigger');
 if(courseMenu&&courseTrigger){
  courseTrigger.setAttribute('aria-haspopup','true');
  courseTrigger.setAttribute('aria-expanded','false');
  courseTrigger.addEventListener('click',event=>{
   event.preventDefault();
   const opened=courseMenu.classList.toggle('is-open');
   courseTrigger.setAttribute('aria-expanded',String(opened));
  });
  document.addEventListener('click',event=>{
   if(!courseMenu.contains(event.target)){
    courseMenu.classList.remove('is-open');
    courseTrigger.setAttribute('aria-expanded','false');
   }
  });
  document.addEventListener('keydown',event=>{
   if(event.key==='Escape'){
    courseMenu.classList.remove('is-open');
    courseTrigger.setAttribute('aria-expanded','false');
    courseTrigger.focus();
   }
  });
 }
 apply(localStorage.getItem('xiaolinSiteLanguage')||'en');
 const select=document.getElementById('pageLanguage');if(select)select.addEventListener('change',()=>apply(select.value));
});
})();