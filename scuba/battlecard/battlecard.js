'use strict';
const copy = {
  product: [
    '“What’s the last product decision an engineer would get wrong if they only read the spec?”',
    'I’d put the old spec and the decision that changed it in a Scuba Collection. Let the engineer ask what to build and check the answer against the original note.',
    'A recent reversal, a stale spec and an engineer about to turn it into code.',
    '“Could that engineer join us for ten minutes with the question they’d usually send you?”'
  ],
  founder: [
    '“Which decision do you still have to explain to every new hire?”',
    'I’d start with the customer evidence and tradeoffs behind that decision. A new hire can ask Scuba why you made the call and see the sources you’d have sent them.',
    'A founder retelling the same history, especially a promising idea the team already ruled out.',
    '“Who’s joining next? Let’s see if they can explain that tradeoff back to you without a meeting.”'
  ],
  ops: [
    '“When two teams disagree in the Monday brief, who spends Sunday tracking down the truth?”',
    'I’d bring the competing updates into a shared Collection. Have the person preparing the brief look for the conflict, verify what changed and flag what still needs an owner.',
    'Two reports, a manual reconciliation step and a standing meeting that depends on the answer.',
    '“Can we compare this week’s prep time and corrections with last week’s?”'
  ]
};
function choose(person){
  document.querySelectorAll('[data-person]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.person===person)));
  ['opener','answer','signal','ask'].forEach((id,i)=>{document.getElementById(id).textContent=copy[person][i]});
}
document.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>choose(b.dataset.person));
choose('product');
const reveal=document.getElementById('reveal'), result=document.getElementById('demo-result');
reveal.onclick=()=>{
  result.hidden=!result.hidden;
  reveal.setAttribute('aria-expanded',String(!result.hidden));
  reveal.textContent=result.hidden?'Reveal the sample answer':'Hide the sample answer';
  if(!result.hidden&&reveal.getBoundingClientRect().bottom>window.innerHeight)reveal.scrollIntoView({block:'end'});
};
const sections=Array.from(document.querySelectorAll('.chapters>section'));
const links=Array.from(document.querySelectorAll('.directory a[href^="#"]'));
function update(){
  const y=window.innerHeight*.32;
  let index=0;
  sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=y)index=i});
  if(window.innerHeight+window.scrollY >= document.documentElement.scrollHeight-3)index=sections.length-1;
  links.forEach((a,i)=>{if(i===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',update);update();
const dataModes = document.querySelectorAll('[data-mode]');
dataModes.forEach(button => {
  button.onclick = () => {
    dataModes.forEach(option => {
      const selected = option === button;
      option.setAttribute('aria-pressed', String(selected));
      document.getElementById(option.dataset.mode).hidden = !selected;
    });
    update();
  };
});
