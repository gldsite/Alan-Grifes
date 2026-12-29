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
