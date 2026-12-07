(function(){
var d=document,b=d.body,H=d.documentElement,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,red=matchMedia('(prefers-reduced-motion:reduce)').matches;
function $$(q){return Array.prototype.slice.call(d.querySelectorAll(q))}
// preloader / page wipe
var w=d.createElement('div');w.className='wipe';w.innerHTML='<b></b>';b.appendChild(w);var cn=w.firstChild;
function reveal(){w.classList.add('up');b.classList.add('go');cn.textContent=''}
var first=false;try{first=!!d.querySelector('.hero')&&!sessionStorage.getItem('pl')}catch(e){}
if(first&&!red){try{sessionStorage.setItem('pl',1)}catch(e){}var n=0,t=setInterval(function(){n+=Math.ceil(Math.random()*8);if(n>=100){n=100;clearInterval(t);setTimeout(reveal,250)}cn.textContent=n},45)}else setTimeout(reveal,60);
addEventListener('pageshow',function(e){if(e.persisted)reveal()});
$$('a[href$=".html"]').forEach(function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();w.style.transition='none';w.classList.remove('up');w.style.transform='translateY(100%)';w.offsetHeight;w.style.transition='';w.style.transform='translateY(0)';setTimeout(function(){location.href=a.href},650)})});
// hero letters
var h=d.querySelector('h1');if(h){var i=0;h.innerHTML=h.innerHTML.split(/<br\s*\/?>/i).map(function(l){return '<span class="ln">'+l.trim().split('').map(function(c){return '<span class="ch" style="--i:'+(i++)+'">'+c+'</span>'}).join('')+'</span>'}).join('')}
// mission words
var m=d.querySelector('.mission'),wd=[];if(m){m.innerHTML=m.textContent.split(' ').map(function(x){return '<span class="wd">'+x+'</span>'}).join(' ');wd=$$('.mission .wd')}
// scroll reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.rv').forEach(function(el){io.observe(el)});
// progress bar
var pg=d.createElement('div');pg.className='prog';b.appendChild(pg);
// marquee
var mq=d.querySelector('.marq div'),mx=0,last=scrollY,vel=0;
// cursor
var cur,cx=-100,cy=-100,tx=-100,ty=-100,sc=.17,ts=.17;
if(fine){H.classList.add('hc');cur=d.createElement('div');cur.className='cur';b.appendChild(cur);
addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY});
$$('a,button,.way,.card,.box,.art,input,select,.lead,.mission,.side,.stats div,.eyebrow').forEach(function(el){
el.addEventListener('pointerenter',function(){ts=el.matches('input,select')?.12:(el.matches('a,button')?.75:1.5);cur.textContent=el.classList.contains('way')?'Explore':el.classList.contains('art')?'View':''});
el.addEventListener('pointerleave',function(){ts=.17;cur.textContent=''})})}
// magnetic
if(fine&&!red)$$('.btn,nav a,.logo').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.transform='translate('+(e.clientX-r.left-r.width/2)*.28+'px,'+(e.clientY-r.top-r.height/2)*.4+'px)'});el.addEventListener('pointerleave',function(){el.style.transform=''})});
// tilt + glow follow
if(fine&&!red)$$('.way,.card,.box,.art,.side').forEach(function(el){el.classList.add('tilt');el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(800px) rotateY('+x*10+'deg) rotateX('+-y*10+'deg) translateY(-6px)';el.style.setProperty('--mx',x*50+'px');el.style.setProperty('--my',y*50+'px')});el.addEventListener('pointerleave',function(){el.style.transform='';el.style.setProperty('--mx','0px');el.style.setProperty('--my','0px')})});
// loop
function tick(){
var y=scrollY,max=H.scrollHeight-innerHeight||1;pg.style.transform='scaleX('+y/max+')';
vel+=((y-last)-vel)*.15;last=y;
if(mq){mx-=1+Math.abs(vel)*.6;var half=mq.scrollWidth/2;if(-mx>=half)mx=0;mq.style.transform='translateX('+mx+'px)'}
if(cur){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;sc+=(ts-sc)*.18;cur.style.transform='translate('+cx+'px,'+cy+'px) scale('+sc+')'}
if(wd.length){var r=m.getBoundingClientRect(),q=(innerHeight*.9-r.top)/(r.height+innerHeight*.35);wd.forEach(function(x,i){x.classList.toggle('lit',q>i/wd.length)})}
$$('.art svg').forEach(function(s){var r=s.parentNode.getBoundingClientRect();s.style.marginTop=((r.top+r.height/2-innerHeight/2)*-.06)+'px'});
requestAnimationFrame(tick)}
tick();
// form
var f=d.getElementById('f');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var o=new FormData(f);d.getElementById('msg').textContent='Opening your email app to send the inquiry.';location.href='mailto:creative.piyush0@gmail.com?subject='+encodeURIComponent('Project inquiry - '+o.get('b'))+'&body='+encodeURIComponent('Name: '+o.get('n')+'\nEmail: '+o.get('e')+'\nBrand: '+o.get('b')+'\nNeed: '+o.get('s')+'\nAudience: '+o.get('a'))});
// footer wordmark: fill full width, no overlap
var big=d.querySelector('footer .big');
if(big){var sp=d.createElement('span');sp.style.cssText='display:inline-block;white-space:nowrap';sp.textContent=big.textContent;big.textContent='';big.appendChild(sp);
var fit=function(){big.style.fontSize='100px';var cs=getComputedStyle(big),aw=big.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);big.style.fontSize=Math.floor(aw/sp.getBoundingClientRect().width*100*100)/100+'px'};
fit();addEventListener('resize',fit);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);addEventListener('load',fit)}
})();
