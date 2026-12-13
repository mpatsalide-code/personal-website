(function(){
'use strict';
var d=document, root=d.documentElement;
root.classList.add('js');
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,c){return (c||d).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))}

/* image fallback: remove broken photo so the gradient behind shows */
$$('img[data-fallback]').forEach(function(img){
  function fail(){img.style.display='none'}
  img.addEventListener('error',fail);
  if(img.complete&&img.naturalWidth===0&&img.getAttribute('src'))fail();
});

/* CV buttons: shown only once assets/Michael-Patsalides-CV.pdf exists */
var cvs=$$('[data-cv]');
if(cvs.length&&window.fetch&&location.protocol.indexOf('http')===0){
  fetch(cvs[0].getAttribute('href'),{method:'HEAD'}).then(function(r){
    if(r.ok)cvs.forEach(function(a){a.hidden=false});
  }).catch(function(){});
}

/* theme */
var tbtn=$('#theme');
function setTheme(t,save){
  root.setAttribute('data-theme',t);
  tbtn.setAttribute('aria-pressed',t==='dark');
  tbtn.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');
  if(save){try{localStorage.setItem('theme',t)}catch(e){}}
}
setTheme(root.getAttribute('data-theme')||'light',false);
tbtn.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark',true)});

/* mobile menu */
var burger=$('#burger'),menu=$('#menu');
function closeMenu(){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu')}
burger.addEventListener('click',function(){
  var o=menu.classList.toggle('open');
  burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');
});
$$('a',menu).forEach(function(a){a.addEventListener('click',closeMenu)});
d.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});

/* typing */
var phrases=['Accounting & Finance Student','Founder of MyFilo','Building Nexora','Future Real Estate Entrepreneur'];
var typed=$('#typed');
if(reduce){ typed.textContent=phrases[0]; $('.caret').style.display='none'; }
else{
  var p=0,c=0,del=false;
  (function tick(){
    var w=phrases[p],delay=del?35:75;
    c+=del?-1:1; typed.textContent=w.slice(0,c);
    if(!del&&c===w.length){del=true;delay=1600}
    else if(del&&c===0){del=false;p=(p+1)%phrases.length;delay=350}
    setTimeout(tick,delay);
  })();
}

/* reveal + counters + chips */
function count(el){
  var to=+el.dataset.to;
  if(reduce){el.textContent=to;return}
  var t0=null;
  (function step(t){t0=t0||t;var k=Math.min((t-t0)/1400,1);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)})(performance.now());
}
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;
    e.target.classList.add('in');
    $$('.count',e.target).forEach(count);
    io.unobserve(e.target);
  })},{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  $$('.reveal').forEach(function(el){io.observe(el)});
}else{$$('.reveal').forEach(function(el){el.classList.add('in')});$$('.count').forEach(function(e){e.textContent=e.dataset.to})}

/* flip cards */
$$('.flip').forEach(function(f){f.addEventListener('click',function(){
  var on=f.getAttribute('aria-pressed')==='true';f.setAttribute('aria-pressed',!on);
})});

/* timeline */
$$('.tl__btn').forEach(function(b){b.addEventListener('click',function(){
  var body=d.getElementById(b.getAttribute('aria-controls'));
  var open=b.getAttribute('aria-expanded')==='true';
  b.setAttribute('aria-expanded',!open);
  body.classList.toggle('open',!open);
})});

/* modals */
var lastTrigger=null;
$$('[data-modal]').forEach(function(card){card.addEventListener('click',function(){
  var m=d.getElementById(card.dataset.modal);lastTrigger=card;
  if(m.showModal)m.showModal();else m.setAttribute('open','');
})});
$$('dialog').forEach(function(m){
  m.addEventListener('click',function(e){if(e.target===m||e.target.closest('[data-close]'))m.close()});
  m.addEventListener('close',function(){if(lastTrigger)lastTrigger.focus()});
});

/* scroll: progress, back-to-top, active nav */
var top=$('#top'),prog=$('#progress'),links=$$('.menu a'),secs=links.map(function(a){return d.querySelector(a.getAttribute('href'))});
function onScroll(){
  var y=window.scrollY,h=root.scrollHeight-innerHeight;
  prog.style.width=(h>0?y/h*100:0)+'%';
  top.classList.toggle('show',y>600);
  var cur=0;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=140)cur=i});
  if(innerHeight+y>=root.scrollHeight-4)cur=secs.length-1;
  links.forEach(function(a,i){
    if(i===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
    a.classList.toggle('active',i===cur);
  });
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
top.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
})();
