(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function p2(n){return (n<10?'0':'')+n;}
var start=0,run=false,iv=null,off=0,bz=0;function render(sec){var m=Math.floor(sec/60),s=Math.floor(sec%60);$('tm-el').textContent=p2(Math.min(m,99))+':'+p2(s);var mh=(bz+sec/60)*6;$('tm-mh').style.transform='rotate('+mh+'deg)';$('tm-sh').style.transform='rotate('+(sec%60)*6+'deg)';
 var a=Math.min(sec/60,59.9)*6,r=150,x=160+r*Math.sin(a*Math.PI/180),y=160-r*Math.cos(a*Math.PI/180);$('tm-arc').setAttribute('d',sec>0?'M160 160L160 10A150 150 0 '+(a>180?1:0)+' 1 '+x.toFixed(1)+' '+y.toFixed(1)+'Z':'');$('tm-arc').setAttribute('transform','rotate(0)');}
function tick(){var sec=off+(run?(Date.now()-start)/1000:0);render(sec);$('tm-sim').value=Math.min(60,Math.floor(sec/60));$('tm-simv').textContent=Math.floor(sec/60);}
if($('tm-el')){bz=new Date().getMinutes();$('tm-bz').style.transform='rotate('+(bz*6)+'deg)';$('tm-mh').style.transform='rotate('+(bz*6)+'deg)';
 $('tm-go').addEventListener('click',function(){bz=new Date().getMinutes()+new Date().getSeconds()/60;$('tm-bz').style.transform='rotate('+(bz*6)+'deg)';off=0;start=Date.now();run=true;clearInterval(iv);iv=setInterval(tick,250);$('tm-x').textContent='Bezel aligned to the minute hand. Elapsed time now builds on the bezel scale.';});
 $('tm-st').addEventListener('click',function(){if(run){off+=(Date.now()-start)/1000;run=false;clearInterval(iv);tick();}});
 $('tm-rs').addEventListener('click',function(){run=false;clearInterval(iv);off=0;tick();});
 $('tm-sim').addEventListener('input',function(){run=false;clearInterval(iv);off=+this.value*60;tick();$('tm-x').textContent='After '+this.value+' minutes, the minute hand points at '+this.value+' on the bezel: that is your elapsed time.';});tick();}
var U='km';function ty(){var s=+$('ty-s').value;$('ty-sv').textContent=s+' s';var v=3600/s;$('ty-h').style.transform='rotate('+(s*6)+'deg)';$('ty-v').textContent=Math.round(v)+(U==='km'?' km/h':U==='mi'?' mph':' per hour');
 $('ty-x').textContent=U==='item'?'If one item takes '+s+' seconds, you make about '+Math.round(v)+' an hour.':'Covering one '+(U==='km'?'kilometre':'mile')+' in '+s+' seconds means an average of '+Math.round(v)+(U==='km'?' km/h':' mph')+'. Readings below 60 need more than one minute and fall off the scale.';}
if($('ty-s')){$('ty-s').addEventListener('input',ty);[].slice.call(document.querySelectorAll('#ty-u button')).forEach(function(b){b.addEventListener('click',function(){U=b.dataset.u;[].slice.call(document.querySelectorAll('#ty-u button')).forEach(function(x){x.classList.toggle('on',x===b);});ty();});});ty();}
})();
