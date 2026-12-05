/* Chinese story listening button: uses the browser's built-in Mandarin voice. */
document.addEventListener('DOMContentLoaded',()=>{
 const story=document.querySelector('.story-text');
 if(!story || document.getElementById('listenStory')) return;
 const button=document.createElement('button');
 button.type='button';button.className='story-audio listen-button';button.id='listenStory';
 button.textContent='🔊 听故事 · Listen to Story';
 button.setAttribute('aria-label','Listen to the Chinese story');
 story.insertAdjacentElement('afterend',button);
 button.addEventListener('click',()=>{
  if(!('speechSynthesis' in window)){alert('Audio playback is not supported in this browser.');return;}
  window.speechSynthesis.cancel();
  const text=[...story.querySelectorAll('p')].map(p=>p.textContent.trim()).filter(Boolean).join('。');
  if(!text)return;
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang='zh-CN';utterance.rate=.85;utterance.pitch=1;
  button.textContent='🔊 正在播放 · Playing…';
  utterance.onend=()=>button.textContent='🔊 听故事 · Listen to Story';
  utterance.onerror=()=>button.textContent='🔊 听故事 · Listen to Story';
  window.speechSynthesis.speak(utterance);
 });
});
