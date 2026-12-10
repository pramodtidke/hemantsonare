/* Auto-scrolling slider used by "Seen and heard" (press pages and gallery rows).
   autoSlider(el,{speed:px per second,dir:1|-1,min:minimum items per copy}) returns {set(htmlArray),step(n),toggle(),paused()}.
   The track holds three identical copies, so it loops without a jump. It pauses on hover, focus, drag, touch and
   when off screen, and never moves when the visitor prefers reduced motion. */
(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.autoSlider=function(el,opt){
  opt=opt||{};var speed=opt.speed||36,dir=opt.dir||1,min=opt.min||10;
  var pos=0,last=0,hover=false,focus=false,vis=false,drag=null,moved=false,resume=0,off=!!reduce,inited=false,idle=0;
  function h(){return(el.scrollWidth+gap())/3}
  function gap(){var i=el.firstElementChild;return i?parseFloat(getComputedStyle(i).marginRight)||0:0}
  function norm(){var w=h();if(!w)return;var s=el.scrollLeft;if(s<w)el.scrollLeft=s+w;else if(s>=2*w)el.scrollLeft=s-w}
  function init(){var w=h();if(!w||w<el.clientWidth)return;el.scrollLeft=w;pos=el.scrollLeft;inited=true}
  function set(items){
    var base=items.slice(),k=Math.max(1,Math.ceil(min/Math.max(1,items.length))),one=[];
    for(var i=0;i<k;i++)one=one.concat(base);
    var html=one.join(''),dup=html.replace(/<button /g,'<button tabindex="-1" aria-hidden="true" ');
    el.innerHTML=html+dup+dup;inited=false;if(vis)setTimeout(init,50)}
  function tick(t){requestAnimationFrame(tick);var dt=Math.min((t-last)/1000,.1);last=t;
    if(!inited){if(vis)init();return}
    if(off||!vis||document.hidden||hover||focus||drag||performance.now()<resume)return;
    pos+=dir*speed*dt;var w=h();if(pos>=2*w)pos-=w;else if(pos<w)pos+=w;el.scrollLeft=pos}
  el.addEventListener('scroll',function(){
    if(Math.abs(el.scrollLeft-pos)>2){resume=performance.now()+2200;pos=el.scrollLeft;clearTimeout(idle);idle=setTimeout(function(){norm();pos=el.scrollLeft},140)}
  },{passive:true});
  el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hover=true});
  el.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')hover=false});
  el.addEventListener('focusin',function(){focus=true});el.addEventListener('focusout',function(){focus=false});
  el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;drag={x:e.clientX,s:el.scrollLeft};moved=false});
  addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;if(Math.abs(dx)>5&&!moved){moved=true;el.classList.add('drag')}if(moved){el.scrollLeft=drag.s-dx;pos=el.scrollLeft}});
  addEventListener('pointerup',function(){if(!drag)return;drag=null;el.classList.remove('drag');resume=performance.now()+1500;norm();pos=el.scrollLeft});
  el.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
  new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!inited)setTimeout(init,50)},{threshold:.05}).observe(el);
  addEventListener('resize',function(){inited=false});
  requestAnimationFrame(tick);
  return{set:set,
    step:function(n){resume=performance.now()+3000;el.scrollBy({left:n*Math.max(240,el.clientWidth*.8),behavior:reduce?'auto':'smooth'})},
    toggle:function(){off=!off;return off},paused:function(){return off}}
};
})();
