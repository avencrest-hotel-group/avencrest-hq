'use strict';
document.addEventListener('DOMContentLoaded',()=>{
  const status=document.getElementById('copy-status');
  document.querySelectorAll('[data-copy]').forEach(button=>{
    if(!navigator.clipboard || !navigator.clipboard.writeText)return;
    button.hidden=false;
    button.addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(document.getElementById(button.dataset.copy).textContent);status.textContent='Prompt copied.';}
      catch(e){status.textContent='Copy unavailable. Select and copy the prompt text manually.';}
    });
  });
  const form=document.getElementById('claim-quiz');
  if(!form)return;
  const fields=Array.from(form.querySelectorAll('fieldset'));
  const result=document.getElementById('quiz-result');
  document.getElementById('quiz-controls').hidden=false;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const selected=fields.map(f=>f.querySelector('input:checked'));
    if(selected.some(x=>!x)){result.textContent='Please answer all five claims before checking.';return;}
    let count=0;
    fields.forEach((f,i)=>{
      const correct=selected[i].value===f.dataset.answer;
      if(correct)count++;
      const feedback=f.querySelector('.feedback');
      feedback.className='feedback '+(correct?'correct':'incorrect');
      feedback.textContent=correct?'Correct.':'Review this claim. Expected: '+f.dataset.answer+'.';
    });
    result.textContent=count+' of '+fields.length+' correct. '+(count===fields.length?'Now explain one improvement from your context-grounded prompt.':'Review the source and try again.');
  });
  form.addEventListener('change',()=>{result.textContent='';fields.forEach(f=>{const p=f.querySelector('.feedback');p.textContent='';p.className='feedback';});});
  form.addEventListener('reset',()=>{result.textContent='';fields.forEach(f=>{const p=f.querySelector('.feedback');p.textContent='';p.className='feedback';});});
});
