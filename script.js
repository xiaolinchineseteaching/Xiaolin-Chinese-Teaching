const vocabulary = [
  {word:"你好",pinyin:"nǐ hǎo",english:"hello",burmese:"မင်္ဂလာပါ",level:1},
  {word:"谢谢",pinyin:"xiè xie",english:"thank you",burmese:"ကျေးဇူးတင်ပါတယ်",level:1},
  {word:"再见",pinyin:"zài jiàn",english:"goodbye",burmese:"နှုတ်ဆက်ပါတယ်",level:1},
  {word:"学习",pinyin:"xué xí",english:"to study; to learn",burmese:"လေ့လာသည်",level:1},
  {word:"朋友",pinyin:"péng you",english:"friend",burmese:"သူငယ်ချင်း",level:2},
  {word:"帮助",pinyin:"bāng zhù",english:"to help",burmese:"ကူညီသည်",level:2},
  {word:"重要",pinyin:"zhòng yào",english:"important",burmese:"အရေးကြီးသော",level:3},
  {word:"提高",pinyin:"tí gāo",english:"to improve; to raise",burmese:"တိုးတက်စေသည်",level:3}
];
const rows = document.getElementById("vocabRows");
const search = document.getElementById("vocabSearch");
const filter = document.getElementById("levelFilter");
function renderVocabulary(){
  const term = search.value.trim().toLowerCase();
  const level = filter.value;
  const found = vocabulary.filter(v => (level === "all" || String(v.level) === level) && [v.word,v.pinyin,v.english,v.burmese].some(x=>x.toLowerCase().includes(term)));
  rows.innerHTML = found.length ? found.map(v=>`<tr><td>${v.word}</td><td>${v.pinyin}</td><td>${v.english}</td><td>${v.burmese}</td><td><span class="level-pill">HSK ${v.level}</span></td></tr>`).join("") : '<tr><td colspan="5">No matching words. Try another search.</td></tr>';
}
search.addEventListener("input",renderVocabulary);
filter.addEventListener("change",renderVocabulary);
renderVocabulary();

let selectedAnswer = "";
const answerButtons = [...document.querySelectorAll("#answers button")];
const feedback = document.getElementById("quizFeedback");
answerButtons.forEach(button=>button.addEventListener("click",()=>{
  answerButtons.forEach(b=>b.classList.remove("selected"));
  button.classList.add("selected");
  selectedAnswer = button.dataset.answer;
  feedback.textContent = "";
}));
document.getElementById("checkAnswer").addEventListener("click",()=>{
  if(!selectedAnswer){feedback.style.color="#a9322c";feedback.textContent="Please choose an answer first.";return;}
  if(selectedAnswer==="B"){feedback.style.color="#39734e";feedback.textContent="Correct! 谢谢 (xiè xie) means “Thank you”.";
    answerButtons.find(b=>b.dataset.answer==="B").classList.add("correct");
  }else{feedback.style.color="#a9322c";feedback.textContent="Not quite. The correct answer is B: Thank you.";}
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();