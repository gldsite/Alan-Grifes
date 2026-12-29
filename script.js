const $=s=>document.querySelector(s),nav=$('#navlinks'),menu=$('#menu-toggle'),dlg=$('#product-dialog');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)};
document.querySelectorAll('.product-card,.store-photo').forEach(b=>b.onclick=()=>{
  const i=b.querySelector('img');
  $('#dialog-image').src=i.src;$('#dialog-image').alt=i.alt;$('#dialog-title').textContent=i.alt;
  $('#dialog-whatsapp').href='https://wa.me/553190610453?text='+encodeURIComponent('Olá! Vim pelo site e quero saber sobre: '+i.alt);
  dlg.showModal();
});
$('#dialog-close').onclick=$('#dialog-back').onclick=()=>dlg.close();

// animação ao rolar
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
    setTimeout(()=>e.target.classList.remove('anim','in'),900)}}),{threshold:.1});
  document.querySelectorAll('.section-heading,.collection-card,.product-card,.store-photo,.video-card,.shoes-intro-copy,.shoes-intro-visual,.mizuno-copy,.about,.contact-layout').forEach(el=>{el.classList.add('anim');io.observe(el)});
}
