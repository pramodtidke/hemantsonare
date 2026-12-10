/* Homepage: reveal-on-scroll, counters, theme toggle, menu, tabs, contact form, progress bar. */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');if(e.target.querySelector('[data-n]'))count(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});A('.r,.row').forEach(function(e){io.observe(e)});
function count(el){el.querySelectorAll('[data-n]').forEach(function(b){var n=+b.dataset.n,t0=performance.now();(function s(t){var p=Math.min((t-t0)/1400,1);b.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(t0)})}
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;setTimeout(function(){R.classList.add('go')},reduce?0:2500);$('#intro').onclick=function(){this.remove();R.classList.add('go')};
function theme(t){R.dataset.theme=t}theme(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');$('#th').onclick=function(){theme(R.dataset.theme=='dark'?'light':'dark')};
function menuSet(o){$('#nav').classList.toggle('open',o);$('#menu').setAttribute('aria-expanded',o)}$('#menu').onclick=function(){menuSet(!$('#nav').classList.contains('open'))};addEventListener('keydown',function(e){if(e.key==='Escape'&&$('#nav').classList.contains('open'))menuSet(false)});
function tab(n){A('[data-p]').forEach(function(e){e.hidden=e.dataset.p!=n});A('[data-t]').forEach(function(e){e.classList.toggle('on',e.dataset.t==n)})}
d.addEventListener('click',function(e){if(e.target.closest('#nav a'))menuSet(false);var t=e.target.closest('[data-t]');if(t)tab(t.dataset.t);var b=e.target.closest('.shots button,.pc button'),i=b&&b.querySelector('img');if(i)openLb(i.src,i.alt);else if(e.target.closest('#lb'))closeLb()});
function wa(t){open('https://wa.me/919860930380?text='+encodeURIComponent(t),'_blank','noopener')}
$('#up').onclick=function(){scrollTo({top:0})};
addEventListener('scroll',function(){$('#bar').style.width=scrollY/(R.scrollHeight-innerHeight)*100+'%';$('#up').classList.toggle('s',scrollY>900)},{passive:true});
