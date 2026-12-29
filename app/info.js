(function(){
var EN={h1:'11 puzzles. <b>1 app.</b>',lead:'Pop blocks, link fruits, rescue the Jellies.',shots:'See the game',
f1:'Over 1,000 levels',f1s:'Plus a new daily challenge every day.',f2:'Works without Wi-Fi',f2s:'On the bus, on a plane, anywhere.',
f3:'Free',f3s:'For iPhone and iPad. Contains ads.',imp:'Legal notice',priv:'Privacy',web:'This page sets no cookies, measures nothing and stores nothing on your device. It is hosted on GitHub Pages (GitHub Inc., USA). GitHub technically processes your IP address when the page is opened, so that it can be delivered safely (Art. 6(1)(f) GDPR). Controller: see legal notice.',get:'Get it free',note:'Opens the App Store',play:'Play a round now'};
var ALT={de:['Spielauswahl','Jelly-Blöcke','Planeten-Jagd','Monster-Tausch','Frucht-Kette','Jelly-Rettung','Dino wachsen','Jelly-Sortieren','Fabel-Wege'],
en:['Game selection','Block puzzle','Bubble shooter','Monster swap','Fruit chain','Jelly rescue','Dino merge','Color sort','Path puzzle']};
var $=function(i){return document.getElementById(i)},de=JF_STORE.de,L=de?'de':'en';
if(!de){document.documentElement.lang='en';document.title='Jelly Fiesta – 11 puzzles. 1 app.';
 document.querySelectorAll('[data-t]').forEach(function(e){var t=EN[e.dataset.t];if(t)e.innerHTML=t;});}
$('shots').innerHTML=ALT[L].map(function(a,i){return '<li><img src="img/'+L+'_'+(i+1)+'.webp" width="600" height="1304" alt="'+a+'"'+(i>2?' loading="lazy"':'')+'></li>'}).join('');
if(JF_STORE.android)$('note').textContent=de?'Zurzeit nur für iPhone und iPad':'Currently for iPhone and iPad only';
if(/[?&]lang=/.test(location.search))$('play').search=location.search;
})();
