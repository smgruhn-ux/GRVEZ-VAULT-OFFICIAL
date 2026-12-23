import { findAnswer } from './murmur-knowledge.js';

const launch=document.getElementById('murmur-launcher');
const panel=document.getElementById('murmur-window');
const close=document.getElementById('murmur-close');
const feed=document.getElementById('murmur-feed');
const form=document.getElementById('murmur-form');
const input=document.getElementById('murmur-input');
const clear=document.getElementById('murmur-clear');
let context=null;
function setOpen(open) {
  panel.hidden=!open;
  launch.setAttribute('aria-expanded',String(open));
  launch.setAttribute('aria-label',open?'Close MURMUR guide':'Open MURMUR guide');
  if(open) close.focus(); else launch.focus();
}
function addMessage(role, text, links=[]) {
  const section=document.createElement('div');
  section.className='murmur-message murmur-'+role;
  const label=document.createElement('span');
  label.className='murmur-speaker'; label.textContent=role==='user'?'YOU':'MURMUR';
  const body=document.createElement('p');body.textContent=text;
  section.append(label,body);
  if(links.length){
    const list=document.createElement('div');list.className='murmur-links';
    for(const [title,url] of links){
      const a=document.createElement('a');a.href=url;a.textContent=title+' →';
      if(url.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer';}
      list.append(a);
    }
    section.append(list);
  }
  feed.append(section);
  feed.scrollTop=feed.scrollHeight;
}
function reset(){
  context=null;feed.replaceChildren();
  addMessage('guide','I’m MURMUR, your GRVEZ VAULT archive guide. What are you searching for?');
}
function ask(value){
  const question=value.trim().slice(0,250); if(!question)return;
  const answer=findAnswer(question,context);if(!answer)return;
  addMessage('user',question);addMessage('guide',answer[2],answer[3]);
  if(!['unknown','greeting','thanks'].includes(answer[0]))context=answer[0];
  else if(answer[0]==='unknown') context=null;
}
launch.addEventListener('click',()=>setOpen(panel.hidden));
close.addEventListener('click',()=>setOpen(false));
clear.addEventListener('click',()=>{reset(); input.focus();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)setOpen(false);});
form.addEventListener('submit',e=>{e.preventDefault();const value=input.value;input.value='';ask(value);input.focus();});
panel.querySelectorAll('[data-murmur-question]').forEach(button=>button.addEventListener('click',()=>ask(button.dataset.murmurQuestion)));
reset();
