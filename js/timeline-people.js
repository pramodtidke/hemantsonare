/* Homepage: awards timeline progress, people strip and the photo lightbox (openLb/closeLb). */
A('.ty').forEach(function(e){io.observe(e)});
var tl=$('#aw'),pg=tl.firstChild;function tlp(){var r=tl.getBoundingClientRect();pg.style.height=Math.min(Math.max(innerHeight*.6-r.top,0),r.height)+'px'}addEventListener('scroll',tlp,{passive:true});tlp();
var sp=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)A('#nav a').forEach(function(a){a.classList.toggle('act',a.hash=='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});A('main section').forEach(function(x){sp.observe(x)});
var PP=[["Bishan Singh Bedi", "Best spinner", "bedi"], ["Sindhutai Sapkal", "Indian social worker", "sapkal"], ["Shri Bhagat Singh Koshyari", "Governor of Maharashtra", "koshyari"], ["Akshay Kumar", "Indian actor and film producer", "akshay-kumar"], ["Sir Richard Branson", "CEO, Virgin Group", "richard-branson"], ["Viswanathan Anand", "Indian chess grandmaster", "viswanathan-anand"], ["A. P. J. Abdul Kalam", "Former President of India", "apj-abdul-kalam"], ["Rahul Gandhi", "Chairperson", "rahul-gandhi"], ["Ritu Beri", "Indian fashion designer", "ritu-beri"], ["Nanabhau Patole", "President, Maharashtra Pradesh Congress", "nanabhau-patole"], ["Chetan Bhagat", "Indian author and columnist", "chetan-bhagat"], ["Prof. Dr. M. S. Swaminathan", "Father of the Green Revolution", "ms-swaminathan"]];
function pc(x,d){return'<article class="pc"'+(d?' aria-hidden="true"':'')+'><button'+(d?' tabindex="-1"':'')+' aria-label="Enlarge photo with '+x[0]+'"><img loading="lazy" src="'+PIMG[x[2]]+'" alt="Dr. Sonare with '+x[0]+'" onerror="this.remove()"></button><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>'}
$('#pp').innerHTML=[PP.slice(0,6),PP.slice(6)].map(function(r,i){var h=r.map(function(x){return pc(x,0)}).join('')+r.map(function(x){return pc(x,1)}).join('');return'<div class="mqrow r'+(i?' rv':'')+'"><div class="trk">'+h+'</div></div>'}).join('');A('#pp .r').forEach(function(e){io.observe(e)});
/* Photo popup: closes by itself after LB_MS. A Pause button (and hovering with a mouse) holds it open so press pages can be read. */
var LB_MS=3000,tm,lb=$('#lb'),pz=lb.querySelector('.lbp'),cdb=lb.querySelector('.cd'),lbLeft=LB_MS,lbT0=0,lbUser=false,lbHover=false;
function lbHold(){return lbUser||lbHover}
function lbSync(){clearTimeout(tm);var h=lbHold();cdb.style.animationPlayState=h?'paused':'running';pz.textContent=lbUser?'Resume':'Pause';pz.setAttribute('aria-pressed',lbUser);
  if(h){return}lbT0=Date.now();tm=setTimeout(closeLb,lbLeft)}
function lbFreeze(){if(lb.open&&!lbHold()){lbLeft=Math.max(600,lbLeft-(Date.now()-lbT0))}}
function openLb(src,cap){clearTimeout(tm);lb.classList.remove('out');lb.querySelector('img').src=src;$('#cap').textContent=cap;lbUser=false;lbHover=false;lbLeft=LB_MS;cdb.style.animation='none';cdb.offsetWidth;cdb.style.animation='';cdb.style.animationDuration=LB_MS+'ms';if(!lb.open)lb.showModal();lbSync()}
pz.addEventListener('click',function(e){e.stopPropagation();lbFreeze();lbUser=!lbUser;lbSync()});
/* The dark backdrop reports the dialog itself as its target, so only the image, caption and button count as hovering. */
lb.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var on=e.target!==lb;if(on!==lbHover){if(on)lbFreeze();lbHover=on;lbSync()}});
lb.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&lbHover){lbHover=false;lbSync()}});
function closeLb(){clearTimeout(tm);if(!lb.open)return;lb.classList.add('out');setTimeout(function(){lb.close();lb.classList.remove('out')},reduce?0:250)}lb.addEventListener('close',function(){clearTimeout(tm);lbUser=false;lbHover=false});
