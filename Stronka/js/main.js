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
f.addEventListener('submit',function(e){e.preventDefault();
fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
if(r.ok){f.reset();fa.textContent='Dziękuję! Odezwę się w ciągu 24 godzin, by umówić bezpłatną konsultację.';fa.style.display='block';
dataLayer.push({event:'formularz_wyslany'});
}else throw 0}).catch(function(){fa.textContent='Nie udało się wysłać. Napisz do mnie na Messengerze lub na kwiecinski.k21@gmail.com.';fa.style.display='block'})});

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
var nav=d.createElement('nav');nav.className='dots';nav.setAttribute('aria-label','Ekrany strony');
secs.forEach(function(s){var a=d.createElement('a');a.href='#'+s.id;a.innerHTML='<span>'+s.getAttribute('data-l')+'</span><i></i>';nav.appendChild(a)});
d.body.appendChild(nav);var links=[].slice.call(nav.children);
var cur=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var i=secs.indexOf(e.target);links.forEach(function(a,k){if(k===i)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}})},{rootMargin:'-45% 0px -45% 0px',threshold:0});
secs.forEach(function(s){cur.observe(s)});
})();
/* opinie: przycisk „Czytaj całość” przy skróconych */
(function(){var mq=window.matchMedia('(min-width:1000px) and (min-height:640px)');if(!mq.matches)return;
[].forEach.call(document.querySelectorAll('#efekty blockquote'),function(q){if(q.scrollHeight>q.clientHeight+2){var b=document.createElement('button');b.type='button';b.className='more';b.textContent='Czytaj całość';b.setAttribute('aria-expanded','false');b.onclick=function(){var o=q.classList.toggle('full');b.textContent=o?'Zwiń':'Czytaj całość';b.setAttribute('aria-expanded',o)};q.insertAdjacentElement('afterend',b)}})})();
