/* Podstrony: nawigacja, cookies + Consent Mode v2 + GTM, pomiar kliknięć w kontakt */
var GTM_ID='GTM-NDS549J2';
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
var nav=document.getElementById('nav');
function onS(){nav.classList.toggle('sc',window.scrollY>40)}
onS();window.addEventListener('scroll',onS,{passive:true});
var cb=document.getElementById('cb'),loaded=false;
function loadAds(){if(loaded)return;loaded=true;dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM_ID;document.head.appendChild(s)}
function setC(v){try{localStorage.setItem('cookieConsent',v?'accepted':'rejected')}catch(e){}var s=v?'granted':'denied';gtag('consent','update',{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s});if(v)loadAds();cb.classList.remove('on')}
document.getElementById('yes').onclick=function(){setC(true)};
document.getElementById('no').onclick=function(){setC(false)};
var cs=document.getElementById('cs');if(cs)cs.onclick=function(){cb.classList.add('on')};
var st=null;try{st=localStorage.getItem('cookieConsent')}catch(e){}
if(st==='accepted')setC(true);else if(!st)setTimeout(function(){cb.classList.add('on')},600);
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
(function(){var m=document.querySelector('.mob'),h=document.querySelector('.hero,.sp-hero'),k=document.getElementById('kontakt');if(m){if(!('IntersectionObserver' in window)){m.classList.add('on')}else{var hv=!!h,kv=false;var upd=function(){m.classList.toggle('on',!hv&&!kv)};upd();
if(h)new IntersectionObserver(function(e){hv=e[e.length-1].isIntersecting;upd()}).observe(h);
if(k)new IntersectionObserver(function(e){kv=e[e.length-1].isIntersecting;upd()}).observe(k)}}
document.addEventListener('click',function(e){var a=e.target.closest('a[href$="#kontakt"]');if(a){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'cta_klik',cta:(a.textContent||'').trim()})}})})();

/* porównanie przed/po + galeria w powiększeniu */
(function(){var d=document,rg=d.getElementById('rg'),bf=d.getElementById('bf'),ln=d.getElementById('ln');
if(rg&&bf&&ln){rg.oninput=function(){bf.style.clipPath='polygon(0 0,'+rg.value+'% 0,'+rg.value+'% 100%,0 100%)';ln.style.left=rg.value+'%'}}
var lb=d.getElementById('lb'),items=[].slice.call(d.querySelectorAll('.gal-i'));if(!lb||!items.length||!lb.showModal)return;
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

/* formularz (Formspree) */
(function(){var f=document.getElementById('f'),fa=document.getElementById('fa');if(!f)return;var en=document.documentElement.lang==='en';
f.addEventListener('submit',function(e){e.preventDefault();var sb=f.querySelector('button[type=submit]');if(sb.getAttribute('aria-busy')==='true')return;var lbl=sb.textContent;sb.style.minWidth=sb.offsetWidth+'px';sb.setAttribute('aria-busy','true');sb.textContent=en?'Sending…':'Wysyłanie…';fa.style.display='none';function done(t,ok){sb.removeAttribute('aria-busy');sb.textContent=t;if(ok){sb.classList.add('ok');setTimeout(function(){sb.classList.remove('ok');sb.textContent=lbl},2500)}}
fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
if(r.ok){f.reset();done(en?'Sent ✓':'Wysłano ✓',1);fa.textContent=en?'Thank you! I will get back to you within 24 hours to arrange your trial session.':'Dziękuję! Odezwę się w ciągu 24 godzin, żeby umówić trening próbny.';fa.style.display='block';
dataLayer.push({event:'formularz_wyslany'});
}else throw 0}).catch(function(){done(lbl);fa.innerHTML=en?'Could not send. Your details are still in the form. Call <a href="tel:+48531299123">+48 531 299 123</a> or message me on <a href="https://wa.me/48531299123" target="_blank" rel="noopener noreferrer">WhatsApp</a>.':'Nie udało się wysłać. Twoje dane zostały w formularzu. Zadzwoń: <a href="tel:+48531299123">531 299 123</a> albo napisz na <a href="https://wa.me/48531299123" target="_blank" rel="noopener noreferrer">WhatsApp</a>.';fa.style.display='block';dataLayer.push({event:'formularz_blad'})})});})();
/* przyciski oferty zaznaczają opcję w formularzu */
Array.prototype.forEach.call(document.querySelectorAll('[data-cel]'),function(a){a.addEventListener('click',function(){var s=document.querySelector('select[name="cel_wspolpracy"]');if(s)s.value=a.getAttribute('data-cel')})});
/* linki na stronę główną zachowują parametry adresu (np. gclid) */
if(location.search)Array.prototype.forEach.call(document.querySelectorAll('a[href^="/#"]'),function(a){a.href='/'+location.search+a.getAttribute('href').slice(1)});
