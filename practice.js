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

document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mainNav').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
