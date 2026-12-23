/* Google Tag Manager: kontener ładowany dopiero po zgodzie na cookies (Consent Mode v2).
   Konwersje i tag Google Ads konfiguruje się w panelu GTM (zdarzenie: formularz_wyslany). */
var GTM_ID='GTM-NDS549J2';
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});

/* nawigacja: tło po przewinięciu */
var nav=document.getElementById('nav');
function onS(){nav.classList.toggle('sc',window.scrollY>40)}
onS();window.addEventListener('scroll',onS,{passive:true});

/* suwak przed / po */
var rg=document.getElementById('rg'),bf=document.getElementById('bf'),ln=document.getElementById('ln');
if(rg){rg.oninput=function(){bf.style.clipPath='polygon(0 0,'+rg.value+'% 0,'+rg.value+'% 100%,0 100%)';ln.style.left=rg.value+'%'}}

/* karuzela opinii */
var car=document.getElementById('car');
function go(d){car.scrollBy({left:d*Math.min(car.clientWidth*.8,440),behavior:'smooth'})}
document.getElementById('prev').onclick=function(){go(-1);hold()};
document.getElementById('next').onclick=function(){go(1);hold()};
/* automatyczne przewijanie (pauza po interakcji; wyłączone przy reduced-motion) */
var paused=false,holdT=null;
function hold(){paused=true;clearTimeout(holdT);holdT=setTimeout(function(){paused=false},10000)}
['mouseenter','focusin','touchstart','pointerdown','wheel'].forEach(function(ev){car.addEventListener(ev,hold,{passive:true})});
car.addEventListener('mouseleave',function(){clearTimeout(holdT);holdT=setTimeout(function(){paused=false},1500)});
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce){setInterval(function(){
if(paused||document.hidden)return;
var end=car.scrollLeft+car.clientWidth>=car.scrollWidth-8;
if(end)car.scrollTo({left:0,behavior:'smooth'});else go(1)},4500)}

/* certyfikaty */
var md=document.getElementById('md'),ci=document.getElementById('ci');
function om(s){ci.src=s;md.classList.add('on')}
function cm(){md.classList.remove('on');ci.removeAttribute('src')}
md.addEventListener('click',function(e){if(e.target!==ci)cm()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')cm()});
Array.prototype.forEach.call(document.querySelectorAll('[data-cert]'),function(b){b.addEventListener('click',function(){om(b.getAttribute('data-cert'))})});

/* cookies + Consent Mode v2 */
var cb=document.getElementById('cb'),loaded=false;
function loadAds(){if(loaded)return;loaded=true;dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM_ID;document.head.appendChild(s)}
function setC(v){try{localStorage.setItem('cookieConsent',v?'accepted':'rejected')}catch(e){}var s=v?'granted':'denied';gtag('consent','update',{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s});if(v)loadAds();cb.classList.remove('on')}
document.getElementById('yes').onclick=function(){setC(true)};
document.getElementById('no').onclick=function(){setC(false)};
document.getElementById('cs').onclick=function(){cb.classList.add('on')};
var st=null;try{st=localStorage.getItem('cookieConsent')}catch(e){}
if(st==='accepted')setC(true);else if(!st)setTimeout(function(){cb.classList.add('on')},600);

/* formularz (Formspree) */
var f=document.getElementById('f'),fa=document.getElementById('fa');
f.addEventListener('submit',function(e){e.preventDefault();var sb=f.querySelector('button[type=submit]');if(sb.getAttribute('aria-busy')==='true')return;var lbl=sb.textContent;sb.style.minWidth=sb.offsetWidth+'px';sb.setAttribute('aria-busy','true');sb.textContent='Wysyłanie…';fa.style.display='none';function done(t,ok){sb.removeAttribute('aria-busy');sb.textContent=t;if(ok){sb.classList.add('ok');setTimeout(function(){sb.classList.remove('ok');sb.textContent=lbl},2500)}}
fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
if(r.ok){f.reset();done('Wysłano ✓',1);fa.textContent='Dziękuję! Odezwę się w ciągu 24 godzin, żeby umówić trening próbny.';fa.style.display='block';
dataLayer.push({event:'formularz_wyslany'});
}else throw 0}).catch(function(){done(lbl);fa.textContent='Nie udało się wysłać. Twoje dane zostały w formularzu. Napisz do mnie na Messengerze lub na kwiecinski.k21@gmail.com.';fa.style.display='block'})});

/* mobile: zwijany cennik i certyfikaty */
(function(){var mq=window.matchMedia('(max-width:900px)');
Array.prototype.forEach.call(document.querySelectorAll('a[href="#cennik"]'),function(l){l.addEventListener('click',function(){var c=document.getElementById('cen');if(c)c.open=true})});
Array.prototype.forEach.call(document.querySelectorAll('.pr'),function(el){el.addEventListener('click',function(){if(mq.matches)el.classList.toggle('open')})});
})();

/* przyciski oferty zaznaczają opcję w formularzu */
Array.prototype.forEach.call(document.querySelectorAll('[data-cel]'),function(a){a.addEventListener('click',function(){var s=document.querySelector('select[name="cel_wspolpracy"]');if(s)s.value=a.getAttribute('data-cel')})});
/* pomiar kliknięć w kontakt bezpośredni (GTM: zdarzenie kontakt_klik, parametr kanal) */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href'),k=null;
if(h.indexOf('m.me/')>-1)k='messenger';else if(h.indexOf('wa.me/')>-1)k='whatsapp';else if(h.indexOf('tel:')===0)k='telefon';
if(k)dataLayer.push({event:'kontakt_klik',kanal:k})});
/* mobile menu */
(function(){var b=document.getElementById('mb'),n=document.getElementById('nav'),p=document.getElementById('mp');if(!b||!n||!p)return;
function set(o){n.classList.toggle('open',o);document.body.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',o?'true':'false');p.setAttribute('aria-hidden',o?'false':'true');b.setAttribute('aria-label',o?(document.documentElement.lang=='en'?'Close menu':'Zamknij menu'):(document.documentElement.lang=='en'?'Open menu':'Otwórz menu'))}
b.addEventListener('click',function(){set(!n.classList.contains('open'))});
p.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
window.addEventListener('resize',function(){if(window.innerWidth>900)set(false)});})();
/* dolny pasek po przewinięciu hero + zdarzenie kliknięcia CTA */
(function(){var m=document.querySelector('.mob'),h=document.querySelector('.hero,.sp-hero');if(m){if(!h||!('IntersectionObserver' in window)){m.classList.add('on')}else{new IntersectionObserver(function(e){m.classList.toggle('on',!e[0].isIntersecting)}).observe(h)}}
document.addEventListener('click',function(e){var a=e.target.closest('a[href$="#kontakt"]');if(a){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'cta_klik',cta:(a.textContent||'').trim()})}})})();

/* prezentacja: odsłanianie sekcji + nawigacja ekranów */
(function(){window.kkAnim=1;var d=document,h=d.documentElement,secs=[].slice.call(d.querySelectorAll('main>section[data-l]'));
function lit(){h.classList.add('lit')}
if(d.fonts&&d.fonts.ready){d.fonts.ready.then(function(){requestAnimationFrame(lit)});setTimeout(lit,900)}else lit();
if(!('IntersectionObserver' in window)){secs.forEach(function(s){s.classList.add('in')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px',threshold:.12});
secs.forEach(function(s){if(!s.classList.contains('hero'))io.observe(s)});

})();


/* galeria „Na sali” w powiększeniu */
(function(){var d=document;var lb=d.getElementById('lb'),items=[].slice.call(d.querySelectorAll('.gal-i'));if(!lb||!items.length||!lb.showModal)return;
var im=lb.querySelector('img'),i=0;
function show(k){i=(k+items.length)%items.length;var a=items[i];im.src=a.href;im.alt=a.querySelector('img').alt}
items.forEach(function(a,k){a.addEventListener('click',function(e){e.preventDefault();show(k);lb.showModal()})});
lb.querySelector('.lb-x').onclick=function(){lb.close()};
lb.querySelector('.lb-p').onclick=function(){show(i-1)};
lb.querySelector('.lb-n').onclick=function(){show(i+1)};
lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
lb.addEventListener('close',function(){items[i].focus()});
})();
