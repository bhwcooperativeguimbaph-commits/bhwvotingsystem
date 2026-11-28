'use strict';
(function(){
 function setVisible(button,field,visible){
  field.type=visible?'text':'password';
  const label=visible?'Hide password':'Show password';
  button.setAttribute('aria-pressed',String(visible));
  button.setAttribute('aria-label',label);
  button.title=label;
 }
 function hideAll(){
  for(const button of document.querySelectorAll('.password-eye[aria-controls]')){
   const field=document.getElementById(button.getAttribute('aria-controls'));
   if(field)setVisible(button,field,false);
  }
 }
 document.addEventListener('click',event=>{
  const button=event.target.closest?.('.password-eye[aria-controls]');
  if(!button){if(event.target.closest?.('#createAdmin'))hideAll();return}
  const field=document.getElementById(button.getAttribute('aria-controls'));
  if(!field||!button.closest('.password-field')?.contains(field))return;
  setVisible(button,field,field.type==='password');
 });
 document.addEventListener('submit',hideAll,true);
 document.addEventListener('reset',hideAll,true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hideAll()});
 window.addEventListener('pagehide',hideAll);
 window.addEventListener('pageshow',hideAll);
})();
