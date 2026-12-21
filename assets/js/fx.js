(function(){
const toggle=document.querySelector('.orbit-toggle');
if(!toggle)return;
const orbit=toggle.closest('.hero').querySelector('.hero-orbit');
toggle.addEventListener('click',()=>{
  const paused=orbit.classList.toggle('is-paused');
  toggle.setAttribute('aria-pressed',String(paused));
});
toggle.hidden=false;
})();
