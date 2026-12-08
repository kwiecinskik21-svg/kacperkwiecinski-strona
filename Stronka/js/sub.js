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
