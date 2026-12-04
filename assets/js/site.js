(function(){
  var toggle=document.querySelector('.menu-toggle'),nav=document.getElementById('site-nav');
  var btns=[].slice.call(document.querySelectorAll('.menu-btn'));
  function sub(b){return document.getElementById(b.getAttribute('aria-controls'));}
  function closeSubs(except){btns.forEach(function(b){if(b!==except){b.setAttribute('aria-expanded','false');sub(b).hidden=true;}});}
  btns.forEach(function(b){b.addEventListener('click',function(){var open=b.getAttribute('aria-expanded')!=='true';closeSubs(b);b.setAttribute('aria-expanded',String(open));sub(b).hidden=!open;});});
  document.addEventListener('click',function(e){if(!e.target.closest('.menu-item'))closeSubs();});
  function closeNav(){if(!nav||!toggle)return;nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Menüyü aç');document.body.style.overflow='';}
  if(toggle&&nav){
    toggle.addEventListener('click',function(){var open=!nav.classList.contains('is-open');nav.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Menüyü kapat':'Menüyü aç');document.body.style.overflow=open?'hidden':'';if(!open)closeSubs();});
    nav.addEventListener('click',function(e){if(e.target.closest('a')){closeSubs();closeNav();}});
    window.addEventListener('resize',function(){if(window.innerWidth>960)closeNav();});
  }
  document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var o=document.querySelector('.menu-btn[aria-expanded="true"]');if(o){closeSubs();o.focus();}else if(nav&&nav.classList.contains('is-open')){closeNav();toggle.focus();}});
  var fb=[].slice.call(document.querySelectorAll('[data-filter]'));
  function apply(f){fb.forEach(function(x){x.setAttribute('aria-pressed',String(x.getAttribute('data-filter')===f));});document.querySelectorAll('.card[data-cat]').forEach(function(c){c.hidden=!(f==='all'||c.getAttribute('data-cat')===f);});}
  fb.forEach(function(b){b.addEventListener('click',function(){apply(b.getAttribute('data-filter'));});});
  var m=location.search.match(/[?&]kategori=([a-z]+)/);
  if(m&&fb.some(function(b){return b.getAttribute('data-filter')===m[1];}))apply(m[1]);
})();
(function(){
  var root=document.querySelector('.showcase');if(!root)return;
  var track=root.querySelector('.showcase-track');
  var slides=[].slice.call(root.querySelectorAll('.slide'));
  var tabs=[].slice.call(root.querySelectorAll('.showcase-tab'));
  var count=root.querySelector('.showcase-count');
  var n=slides.length,i=0,timer=null,hold=false;
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function two(x){return (x<10?'0':'')+x;}
  function go(k){
    i=(k+n)%n;
    track.style.transform='translateX('+(-100*i)+'%)';
    slides.forEach(function(s,j){var on=j===i;s.classList.toggle('is-active',on);if(on){s.removeAttribute('aria-hidden');s.removeAttribute('inert');}else{s.setAttribute('aria-hidden','true');s.setAttribute('inert','');}});
    tabs.forEach(function(t,j){t.setAttribute('aria-current',String(j===i));});
    if(count)count.textContent=two(i+1)+' / '+two(n);
  }
  function stop(){if(timer){clearInterval(timer);timer=null;}}
  function start(){stop();if(still||n<2)return;timer=setInterval(function(){if(!hold&&!document.hidden)go(i+1);},6000);}
  tabs.forEach(function(t,j){t.addEventListener('click',function(){go(j);start();});});
  var prev=root.querySelector('[data-dir="prev"]'),next=root.querySelector('[data-dir="next"]');
  if(prev)prev.addEventListener('click',function(){go(i-1);start();});
  if(next)next.addEventListener('click',function(){go(i+1);start();});
  root.addEventListener('mouseenter',function(){hold=true;});
  root.addEventListener('mouseleave',function(){hold=false;});
  root.addEventListener('focusin',function(){hold=true;});
  root.addEventListener('focusout',function(e){if(!root.contains(e.relatedTarget))hold=false;});
  var x0=null,y0=null;
  track.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
  track.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){go(dx<0?i+1:i-1);start();}x0=null;},{passive:true});
  go(0);start();
})();
(function(){
  var links=[].slice.call(document.querySelectorAll('a[data-lb]'));
  if(!links.length||typeof HTMLDialogElement==='undefined')return;
  var L='<svg viewBox="0 0 18 14" aria-hidden="true"><path d="M7 1L1 7L7 13M1 7H17" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>';
  var R='<svg viewBox="0 0 18 14" aria-hidden="true"><path d="M11 1L17 7L11 13M17 7H1" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>';
  var X='<svg viewBox="0 0 14 14" aria-hidden="true" style="width:14px;height:14px"><path d="M1 1L13 13M13 1L1 13" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>';
  var dlg=document.createElement('dialog');dlg.className='lightbox';dlg.setAttribute('aria-label','Fotoğraf');
  dlg.innerHTML='<figure><img alt=""><figcaption></figcaption></figure><p class="lb-count" aria-live="polite"></p>'+
    '<button type="button" class="lb-close" aria-label="Kapat">'+X+'</button>'+
    '<button type="button" class="lb-prev" aria-label="Önceki fotoğraf">'+L+'</button>'+
    '<button type="button" class="lb-next" aria-label="Sonraki fotoğraf">'+R+'</button>';
  document.body.appendChild(dlg);
  var img=dlg.querySelector('img'),cap=dlg.querySelector('figcaption'),cnt=dlg.querySelector('.lb-count'),i=0,one=links.length<2;
  if(one){dlg.querySelector('.lb-prev').hidden=true;dlg.querySelector('.lb-next').hidden=true;}
  function show(k){i=(k+links.length)%links.length;var a=links[i],t=a.querySelector('img');img.src=a.getAttribute('href');img.alt=t?t.alt:'';cap.textContent=t?t.alt:'';cnt.textContent=one?'':(i+1)+' / '+links.length;}
  links.forEach(function(a,k){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();show(k);dlg.showModal();});});
  dlg.querySelector('.lb-close').addEventListener('click',function(){dlg.close();});
  dlg.querySelector('.lb-prev').addEventListener('click',function(){show(i-1);});
  dlg.querySelector('.lb-next').addEventListener('click',function(){show(i+1);});
  dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.tagName==='FIGURE')dlg.close();});
  dlg.addEventListener('keydown',function(e){if(one)return;if(e.key==='ArrowLeft'){e.preventDefault();show(i-1);}else if(e.key==='ArrowRight'){e.preventDefault();show(i+1);}});
  var x0=null,y0=null;
  dlg.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
  dlg.addEventListener('touchend',function(e){if(x0===null||one)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))show(dx<0?i+1:i-1);x0=null;},{passive:true});
  dlg.addEventListener('close',function(){img.removeAttribute('src');var a=links[i];if(a)a.focus();});
})();
