/* Homepage "Seen and heard": Media tab (press pages), Gallery tab (photos) and Videos tab.
   Media and Gallery are auto-scrolling sliders (js/slider.js) that can also be dragged, swiped or stepped with the arrows.
   Clicking a photo opens the lightbox (openLb), which closes by itself after 3 seconds.
   Data: js/data/media-pages.js (MEDIA), js/data/gallery-photos.js (GALLERY), js/data/videos.js (VIDEOS). */
(function(){
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
function nav(host,s,label){
  var n=document.createElement('div');n.className='sl-nav';
  n.innerHTML='<button type="button" class="ghost" data-a="p" aria-label="Previous '+label+'">&larr;</button><button type="button" class="ghost sl-pz" data-a="z" aria-pressed="false">Pause</button><button type="button" class="ghost" data-a="n" aria-label="Next '+label+'">&rarr;</button>';
  n.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;
    if(a==='p')s.step(-1);else if(a==='n')s.step(1);else{var o=s.toggle();b.textContent=o?'Play':'Pause';b.setAttribute('aria-pressed',o)}});
  host.appendChild(n);var pz=n.querySelector('.sl-pz');if(s.paused()){pz.textContent='Play';pz.setAttribute('aria-pressed','true')}
  return n}
function open(e){var b=e.target.closest('.sl-i');if(!b)return;var i=b.querySelector('img');if(window.openLb)openLb(i.src,b.dataset.cap||i.alt)}

/* Media tab: press pages */
var sm=document.getElementById('sm');
if(sm&&window.MEDIA){
  sm.className='sl-wrap';
  sm.innerHTML='<p class="sgc" role="status">'+MEDIA.length+' press pages from the archive. They slide on their own. Drag, swipe or use the arrows to browse, and tap a page to enlarge it.</p><div class="sl-row sl-press" role="group" aria-label="Press pages"></div>';
  var row=sm.querySelector('.sl-row'),s=autoSlider(row,{speed:42,dir:1,min:8});
  s.set(MEDIA.map(function(m,i){return'<button type="button" class="sl-i" style="aspect-ratio:'+m[1]+'/'+m[2]+'" data-cap="'+esc(m[3])+'" aria-label="Enlarge press page '+(i+1)+': '+esc(m[3])+'"><img draggable="false" loading="lazy" src="assets/media/pages/'+m[0]+'" width="'+m[1]+'" height="'+m[2]+'" alt="Press page '+(i+1)+': '+esc(m[3])+'"><span>'+esc(m[3])+'</span></button>'}));
  nav(sm,s,'press page');row.addEventListener('click',open)}

/* Gallery tab: two rows moving in opposite directions, with the same filters as before */
var host=document.getElementById('sg');
if(host&&window.GALLERY){
  var CATS=[['all','All photos'],['visits','University visits'],['awards','Awards'],['people','People']],cat='all';
  host.className='sgw sl-wrap';
  host.innerHTML='<div class="sgf" role="group" aria-label="Filter photos"></div><p class="sgc" role="status"></p><div class="sl-row sl-g" role="group" aria-label="Photos, first row"></div><div class="sl-row sl-g" role="group" aria-label="Photos, second row"></div>';
  var bar=host.querySelector('.sgf'),cnt=host.querySelector('.sgc'),rows=host.querySelectorAll('.sl-row');
  var s1=autoSlider(rows[0],{speed:34,dir:1,min:9}),s2=autoSlider(rows[1],{speed:30,dir:-1,min:9});
  function label(p){return p[3]==='people'?p[4].split(', ')[0]:p[4]}
  function tag(c){return{visits:'University visit',awards:'Award',people:'People'}[c]}
  function item(p){var l=esc(label(p));return'<button type="button" class="sl-i" style="aspect-ratio:'+p[1]+'/'+p[2]+'" data-cap="'+l+'" aria-label="Enlarge photo: '+l+'"><img draggable="false" loading="lazy" src="'+p[0]+'" width="'+p[1]+'" height="'+p[2]+'" alt="'+l+'"><span><em>'+tag(p[3])+'</em>'+l+'</span></button>'}
  function draw(){var l=GALLERY.filter(function(p){return cat==='all'||p[3]===cat});
    s1.set(l.filter(function(p,i){return i%2===0}).map(item));s2.set(l.filter(function(p,i){return i%2===1}).map(item));
    cnt.textContent=l.length+' photos. They slide on their own. Drag, swipe or use the arrows to browse, and tap a photo to enlarge it.';
    [].forEach.call(bar.children,function(b){b.setAttribute('aria-pressed',b.dataset.c===cat)})}
  bar.innerHTML=CATS.map(function(c){var n=c[0]==='all'?GALLERY.length:GALLERY.filter(function(p){return p[3]===c[0]}).length;return'<button type="button" data-c="'+c[0]+'" aria-pressed="'+(c[0]===cat)+'">'+c[1]+'<i>'+n+'</i></button>'}).join('');
  bar.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;draw()});
  rows[0].addEventListener('click',open);rows[1].addEventListener('click',open);
  var gn=nav(host,s1,'photos');gn.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;if(b.dataset.a==='p')s2.step(-1);else if(b.dataset.a==='n')s2.step(1);else if(s2.paused()!==s1.paused())s2.toggle()});
  draw()}

/* Videos tab: cards with thumbnail, title, where it was shown and duration */
var sv=document.getElementById('sv');
if(sv&&window.VIDEOS){
  var pin='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  sv.innerHTML=VIDEOS.map(function(v){return'<a class="mv" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+v.id+'" aria-label="Watch '+esc(v.title)+' on YouTube (opens in a new tab)"><div class="mv-th"><img loading="lazy" src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg" alt="" onerror="this.remove()"><i class="mv-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></i><em class="mv-dur" data-id="'+v.id+'"'+(v.duration?'':' hidden')+'>'+esc(v.duration||'')+'</em></div><div class="mv-b"><span class="mv-tag">'+esc(v.tag)+'</span><h3>'+esc(v.title)+'</h3><p class="mv-where">'+pin+'<span>'+esc(v.where)+'</span></p><span class="mv-go">Watch on YouTube <b aria-hidden="true">&rarr;</b></span></div></a>'}).join('');
  /* Read each video length from YouTube once the Videos tab is first on screen (only for videos with no duration typed in). */
  var need=VIDEOS.filter(function(v){return!v.duration}),started=false;
  function fmt(t){t=Math.round(t);var hh=Math.floor(t/3600),m=Math.floor(t%3600/60),x=t%60;return(hh?hh+':'+('0'+m).slice(-2):m)+':'+('0'+x).slice(-2)}
  function read(){
    var box=document.createElement('div');box.setAttribute('aria-hidden','true');box.style.cssText='position:fixed;left:-9999px;top:0;width:220px;height:220px;overflow:hidden';document.body.appendChild(box);
    need.forEach(function(v){var d=document.createElement('div');box.appendChild(d);
      new YT.Player(d,{videoId:v.id,width:220,height:220,playerVars:{controls:0,rel:0,playsinline:1},events:{onReady:function(e){var n=0;(function poll(){var t=e.target.getDuration&&e.target.getDuration();
        if(t>0){var b=sv.querySelector('.mv-dur[data-id="'+v.id+'"]');if(b){b.textContent=fmt(t);b.hidden=false}try{e.target.destroy()}catch(x){}}
        else if(n++<12)setTimeout(poll,400);else{try{e.target.destroy()}catch(x){}}})()}}})})}
  function load(){if(started||!need.length)return;started=true;var prev=window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady=function(){if(prev)prev();read()};
    if(window.YT&&YT.Player)read();else{var s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.async=true;document.head.appendChild(s)}}
  new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();load()}},{threshold:.1}).observe(sv)}
})();
