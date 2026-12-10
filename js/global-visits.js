/* Global Visits page: atlas, panel, album, index. Data comes from data/global-visits-data.js. */
(function(){
var GD=GV_DATA.GD,GI=GV_DATA.GI;
var $=function(s,r){return(r||document).querySelector(s)},rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var root=$('#gvp');if(!root)return;
var stg=$('#gstg'),cam=$('#gcam'),pw=$('#gpw'),pu=$('#gpu'),pan=$('#gpanel'),th=$('#gth');
var U=GD.uni,UB={};U.forEach(function(u){UB[u.id]=u});
var PLN={London:'London',Egham:'Egham, Surrey',Oxford:'Oxford',Cambridge:'Cambridge',Birmingham:'Birmingham',Derby:'Derby',Cardiff:'Cardiff'};
var PORD=['London','Oxford','Cambridge','Birmingham','Derby','Cardiff','Egham'];
var VIS={city:['v01','v02','v04'],westminster:['v07','v12'],birkbeck:['v13']};
var ASIA={bangkok:{name:'Bangkok',sub:'Thailand',km:GD.dist.bangkok},malaysia:{name:'Malaysia',sub:'Malaysia',km:GD.dist.malaysia}};
var PH=[ // album: key, caption, group, big?
['v14','At a campus, with two people (details to be confirmed)','people'],
['v01','City, University of London: entrance sign','signs'],
['v07','University of Westminster: entrance canopy','signs'],
['v13','University reception under the “London’s evening university” sign','people'],
['v02','City, University of London: sign on a glass frontage','signs'],
['v03','A London street near a campus','buildings'],
['v09','At a campus visit (details to be confirmed)','people'],
['v12','University of Westminster: entrance','signs'],
['v04','City, University of London: lettering on a wall','signs'],
['v05','Campus building','buildings'],['v06','Campus building, London','buildings'],['v08','Campus building','buildings'],
['v10','Red-brick building with signboards','buildings'],['v11','Campus building','buildings'],['v15','Campus building','buildings']];
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fmt(n){return n.toLocaleString('en-IN')}
function ini(n){return n.replace(/[^A-Za-z ]/g,'').split(' ').filter(function(w){return w.length>2&&!/^(the|of|and|london|university)$/i.test(w)}).slice(0,2).map(function(w){return w[0]}).join('').toUpperCase()||'U'}
var BLD='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 11h.01M15 11h.01"/></svg>';
var byPlace={};U.forEach(function(u){(byPlace[u.place]=byPlace[u.place]||[]).push(u)});

/* ---------- state ---------- */
var st={level:'world',view:'root',ids:null,title:null,back:null,uni:null,dest:null,q:''};
var C={k:1,x:0,y:0},KMAX=34,KMIN=.8,tw=0,pool=[];

/* ---------- world layer ---------- */
(function(){var P=GD.world.pin,arcs=$('#garcs'),h='',tr='';
['uk','bangkok','malaysia'].forEach(function(k,i){var a=P.nagpur,b=P[k],mx=(a[0]+b[0])/2,d=Math.hypot(a[0]-b[0],a[1]-b[1]),cy=Math.min(a[1],b[1])-d*.3-(k==='uk'?10:0),dd='M'+a[0]+' '+a[1]+'Q'+mx+' '+cy+' '+b[0]+' '+b[1];
h+='<path class="arc" pathLength="1" style="--i:'+i+'" d="'+dd+'"/>';
if(!rm)tr+='<circle class="trv" r="2.8"><animateMotion dur="'+(6+i)+'s" begin="'+(3+i*.7)+'s" repeatCount="indefinite" path="'+dd+'"/></circle>'});
arcs.innerHTML=h+tr;
function pin(cls,k,label,i,side,aria){var b=document.createElement('button');b.type='button';b.className='pin w '+cls+(side?' l':'');b.style.cssText='left:'+P[k][0]/10+'%;top:'+(P[k][1]-40)/6.4+'%;--i:'+i;b.dataset.w=k;b.setAttribute('aria-label',aria);b.innerHTML='<span class="lb">'+label+'</span>';pw.appendChild(b);return b}
pin('home','nagpur','Nagpur',-3,0,'Nagpur, the starting point');
pin('uk','uk','United Kingdom · '+U.length,0,0,'United Kingdom, '+U.length+' institutions');
pin('as','bangkok','Bangkok',1,0,'Bangkok, Thailand');
pin('as','malaysia','Malaysia',2,0,'Malaysia')})();

/* ---------- camera + pins (UK level) ---------- */
function clampC(c){var cx=(500-c.x)/c.k,cy=(360-c.y)/c.k;cx=Math.max(-60,Math.min(1060,cx));cy=Math.max(-60,Math.min(780,cy));return{k:c.k,x:500-cx*c.k,y:360-cy*c.k}}
function setCam(c){C=clampC(c);cam.setAttribute('transform','translate('+C.x.toFixed(2)+' '+C.y.toFixed(2)+') scale('+C.k.toFixed(3)+')');th.style.opacity=C.k<7?1:Math.max(.12,1-(C.k-7)/10);layout()}
function fly(to,ms){cancelAnimationFrame(tw);to=clampC(to);if(rm||!ms){setCam(to);return}
var f=C,t0=performance.now(),c0x=(500-f.x)/f.k,c0y=(360-f.y)/f.k,c1x=(500-to.x)/to.k,c1y=(360-to.y)/to.k,l0=Math.log(f.k),l1=Math.log(to.k);
(function step(t){var p=Math.min((t-t0)/ms,1),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,k=Math.exp(l0+(l1-l0)*e),cx=c0x+(c1x-c0x)*e,cy=c0y+(c1y-c0y)*e;setCam({k:k,x:500-cx*k,y:360-cy*k});if(p<1)tw=requestAnimationFrame(step)})(t0)}
function fit(list,pad,kmax){var xs=list.map(function(u){return u.x}),ys=list.map(function(u){return u.y}),a=Math.min.apply(0,xs),b=Math.max.apply(0,xs),c=Math.min.apply(0,ys),d=Math.max.apply(0,ys),w=b-a,h=d-c,k=Math.min((1000-2*pad)/Math.max(w,.001),(640-2*pad)/Math.max(h,.001),kmax||KMAX);k=Math.max(k,1);var cx=(a+b)/2,cy=(c+d)/2;return{k:k,x:500-cx*k,y:360-cy*k}}
var UKC={k:1,x:0,y:0};
function layout(){if(st.level!=='uk')return;var W=stg.clientWidth;if(!W)return;var thr=34/(W/1000),cl=[],items=[];
U.forEach(function(u){var px=u.x*C.k+C.x,py=u.y*C.k+C.y;if(px<-70||px>1070||py<-30||py>750)return;items.push({u:u,px:px,py:py})});
items.sort(function(a,b){return(b.u.id===st.uni)-(a.u.id===st.uni)});
items.forEach(function(it){var c=null;if(it.u.id!==st.uni)for(var i=0;i<cl.length;i++){if(!cl[i].fx&&Math.hypot(cl[i].px-it.px,cl[i].py-it.py)<thr){c=cl[i];break}}
if(c){c.m.push(it.u);var n=c.m.length;c.px=(c.px*(n-1)+it.px)/n;c.py=(c.py*(n-1)+it.py)/n}else cl.push({m:[it.u],px:it.px,py:it.py,fx:it.u.id===st.uni})});
while(pool.length<cl.length){var b=document.createElement('button');b.type='button';pu.appendChild(b);pool.push(b)}
pool.forEach(function(b,i){var c=cl[i];if(!c){b.hidden=true;b._k='';return}b.hidden=false;var one=c.m.length===1,u=c.m[0],key=c.m.map(function(x){return x.id}).join(',')+(one&&u.id===st.uni?'*':'')+(C.k>=19?'L':'');
b.style.left=(c.px/10).toFixed(2)+'%';b.style.top=((c.py-40)/6.4).toFixed(2)+'%';
if(b._k!==key){b._k=key;b.dataset.ids=c.m.map(function(x){return x.id}).join(',');
if(one){b.className='pin'+(u.id===st.uni?' sel':'')+(C.k>=19||u.id===st.uni?' lab':'');b.innerHTML='<span class="lb">'+esc(u.name)+'</span>';b.setAttribute('aria-label',u.name+', '+PLN[u.place]);b.style.removeProperty('--sz')}
else{b.className='pin cl';b.style.setProperty('--sz',(1.8+Math.min(c.m.length,22)*.035).toFixed(2)+'rem');b.textContent=c.m.length;var pl=c.m.every(function(x){return x.place===u.place})?PLN[u.place]:'the United Kingdom';b.setAttribute('aria-label',c.m.length+' institutions, '+pl+'. Zoom in.')}}})}
function setLevel(l,quick){if(st.level===l)return;st.level=l;stg.classList.toggle('uk',l==='uk');$('#gbw').hidden=l!=='uk';
if(l==='uk'){C={k:.72,x:500-500*.72,y:360-360*.72};setCam(C);fly(UKC,quick?0:1100)}else{st.view='root';st.uni=null;st.ids=null}}

/* ---------- panel ---------- */
function stat(){return U.length+' institutions in '+PORD.length+' places'}
function rootWorld(){var d=GD.dist;return'<h2>Three destinations</h2><p class="sub">From Nagpur to the United Kingdom, Bangkok and Malaysia.</p><ul class="pl">'+
'<li><button type="button" data-a="uk"><span class="t">United Kingdom<small>'+U.length+' institutions · '+fmt(d.london)+' km from Nagpur</small></span><span class="n">›</span></button></li>'+
'<li><button type="button" data-a="dest" data-v="bangkok"><span class="t">Bangkok, Thailand<small>University visit · '+fmt(d.bangkok)+' km</small></span><span class="n">›</span></button></li>'+
'<li><button type="button" data-a="dest" data-v="malaysia"><span class="t">Malaysia<small>University visit · '+fmt(d.malaysia)+' km</small></span><span class="n">›</span></button></li></ul>'+
'<p class="gnote">Distances are straight-line from Nagpur.</p>'}
function rootUK(){var mx=Math.max.apply(0,PORD.map(function(p){return byPlace[p].length}));
return'<button type="button" class="pbk" data-a="world">← World</button><h2>United Kingdom</h2><p class="sub">'+stat()+'</p><input class="gsr" id="gsr" type="search" placeholder="Find a university" aria-label="Find a university" value="'+esc(st.q)+'"><div id="gpb"></div>'}
function bodyUK(){var q=st.q.trim().toLowerCase(),h='';
if(q){var r=U.filter(function(u){return(u.name+' '+PLN[u.place]).toLowerCase().indexOf(q)>-1});
if(!r.length)return'<p>No university matches “'+esc(st.q)+'”.</p>';return listHTML(r)}
var mx=Math.max.apply(0,PORD.map(function(p){return byPlace[p].length}));
h='<ul class="pl">';PORD.forEach(function(p){var n=byPlace[p].length;h+='<li><button type="button" data-a="place" data-v="'+p+'"><span class="t">'+PLN[p]+'<span class="bar" style="--w:'+Math.max(6,n/mx*100)+'"></span></span><span class="n">'+n+'</span></button></li>'});return h+'</ul><p class="gnote">Select a place to zoom in, or a pin on the map.</p>'}
function listHTML(arr){var h='<ul class="pl">';arr.forEach(function(u){h+='<li><button type="button" data-a="uni" data-v="'+u.id+'">'+(u.img?'<img src="'+GI['u_'+u.img]+'" alt="">':'<span class="ini">'+ini(u.name)+'</span>')+'<span class="t">'+esc(u.name)+'<small>'+PLN[u.place]+'</small></span><span class="n">›</span></button></li>'});return h+'</ul>'}
function listView(){var a=st.ids.map(function(i){return UB[i]});return'<button type="button" class="pbk" data-a="'+st.back+'">← '+(st.back==='uk'?'United Kingdom':'Back')+'</button><h2>'+esc(st.title)+'</h2><p class="sub">'+a.length+(a.length>1?' institutions':' institution')+'</p>'+listHTML(a)}
function detail(){var u=UB[st.uni],v=VIS[u.id]||[],sib=st.ids&&st.ids.length>1?st.ids:null,i=sib?sib.indexOf(u.id):-1,h='<button type="button" class="pbk" data-a="list">← '+(st.title?esc(st.title):'Back')+'</button>';
h+=u.img?'<div class="dimg"><img src="'+GI['u_'+u.img]+'" alt="'+esc(u.name)+' campus"></div>':'<div class="dimg no"><div>'+BLD+'Campus photo to be added</div></div>';
h+='<h2>'+esc(u.name)+'</h2><div class="chips2"><span>'+PLN[u.place]+(u.place==='Egham'?'':', United Kingdom')+'</span><span>'+fmt(u.km)+' km from Nagpur</span></div>';
h+='<div class="h4">Dr. Sonare’s visit</div>';
h+=v.length?'<div class="vth">'+v.map(function(k){return'<button type="button" data-a="pic" data-v="'+k+'" data-c="'+esc(u.name+' visit')+'"><img src="'+GI[k]+'" alt="Visit photo, '+esc(u.name)+'"></button>'}).join('')+'</div>':'<div class="vno">Visit photo to be added.</div>';
h+='<p>Visited to build international linkages: academic ventures, tie-ups, collaborative research, exchange programmes and summits.</p>';
if(sib)h+='<div class="pn2"><button type="button" data-a="uni" data-v="'+sib[(i+sib.length-1)%sib.length]+'">← Previous</button><button type="button" data-a="uni" data-v="'+sib[(i+1)%sib.length]+'">Next →</button></div>';
return h}
function destView(){var a=ASIA[st.dest];return'<button type="button" class="pbk" data-a="world">← World</button><div class="dimg no"><div>'+BLD+'University photo to be added</div></div><h2>'+a.name+'</h2><div class="chips2"><span>'+a.sub+'</span><span>'+fmt(a.km)+' km from Nagpur</span></div><div class="h4">The visit</div><p>Two international universities, from Bangkok and Malaysia, were visited to start collaborative projects for textile and fashion educational programmes.</p><div class="vno">University name and photos to be confirmed with the client.</div>'}
function render(){var h;if(st.level==='world')h=st.dest?destView():rootWorld();else if(st.view==='uni')h=detail();else if(st.view==='list')h=listView();else{h=rootUK()}
pan.innerHTML=h;pan.scrollTop=0;if(st.level==='uk'&&st.view==='root'){$('#gpb').innerHTML=bodyUK();var s=$('#gsr');s.oninput=function(){st.q=s.value;$('#gpb').innerHTML=bodyUK()};s.onkeydown=function(e){if(e.key==='Enter'){var f=$('#gpb [data-a=uni]');if(f)f.click()}}}
syncPins()}
function syncPins(){[].forEach.call(pw.children,function(b){b.classList.toggle('sel',!!st.dest&&b.dataset.w===st.dest)});pool.forEach(function(b){b._k=''});layout()}

/* ---------- actions ---------- */
function toWorld(){st.dest=null;st.q='';setLevel('world');render()}
function toUK(quick){st.dest=null;st.view='root';st.uni=null;st.ids=null;setLevel('uk',quick);if(st.level==='uk'){fly(UKC,900)}render()}
function showList(ids,title,back,fitIt){st.view='list';st.ids=ids;st.title=title;st.back=back||'uk';st.uni=null;if(fitIt!==false)fly(fit(ids.map(function(i){return UB[i]}),120,ids.length>1?16:13),1000);render()}
function pick(id,noFly){var u=UB[id];if(st.level!=='uk'){st.dest=null;setLevel('uk',true)}
if(!st.ids||st.ids.indexOf(id)<0){var g=byPlace[u.place];st.ids=g.map(function(x){return x.id});st.title=PLN[u.place];st.back='uk'}
st.view='uni';st.uni=id;if(!noFly)fly(fit([u],0,u.place==='London'?15:11),1000);render()}
function openPlace(p){var g=byPlace[p];showList(g.map(function(u){return u.id}),PLN[p],'uk')}
function lightbox(src,cap){if(window.openLb)openLb(src,cap)}
pan.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,v=b.dataset.v;
if(a==='uk')toUK();else if(a==='world')toWorld();else if(a==='dest'){st.dest=v;render()}
else if(a==='place')openPlace(v);else if(a==='uni')pick(v,st.view==='uni'&&false);
else if(a==='list'){if(st.ids&&st.ids.length){showList(st.ids,st.title,st.back)}else toUK()}
else if(a==='pic')lightbox(GI[v],b.dataset.c)});
pw.addEventListener('click',function(e){var b=e.target.closest('.pin');if(!b)return;var k=b.dataset.w;if(k==='uk')toUK();else if(k==='nagpur'){st.dest=null;render()}else{st.dest=k;render()}});
pu.addEventListener('click',function(e){var b=e.target.closest('.pin');if(!b||!b.dataset.ids)return;var ids=b.dataset.ids.split(',');
if(ids.length===1){pick(ids[0])}else{var pl=ids.every(function(i){return UB[i].place===UB[ids[0]].place})?PLN[UB[ids[0]].place]:'Nearby universities';showList(ids,pl,'uk')}});
$('#gbw').onclick=toWorld;
$('#gzi').onclick=function(){zoomBy(1.8)};$('#gzo').onclick=function(){zoomBy(1/1.8)};$('#gzr').onclick=function(){toUK()};
function zoomBy(f,px,py){var k=Math.max(KMIN,Math.min(KMAX,C.k*f)),cx=px==null?(500-C.x)/C.k:px,cy=py==null?(360-C.y)/C.k:py,sx=px==null?500:px*C.k+C.x,sy=py==null?360:py*C.k+C.y;fly({k:k,x:sx-cx*k,y:sy-cy*k},350)}
function mp(e){var r=stg.getBoundingClientRect(),s=r.width/1000;return[(e.clientX-r.left)/s,(e.clientY-r.top)/s+40]}
stg.addEventListener('wheel',function(e){if(st.level!=='uk'||!(e.ctrlKey||e.metaKey))return;e.preventDefault();var m=mp(e),cx=(m[0]-C.x)/C.k,cy=(m[1]-C.y)/C.k,k=Math.max(KMIN,Math.min(KMAX,C.k*Math.exp(-e.deltaY*.0035)));cancelAnimationFrame(tw);setCam({k:k,x:m[0]-cx*k,y:m[1]-cy*k})},{passive:false});
var dr=null;
stg.addEventListener('pointerdown',function(e){if(st.level!=='uk'||e.target.closest('.pin,.atb'))return;cancelAnimationFrame(tw);dr={x:e.clientX,y:e.clientY,cx:C.x,cy:C.y,id:e.pointerId,moved:0};stg.setPointerCapture(e.pointerId)});
stg.addEventListener('pointermove',function(e){if(!dr||e.pointerId!==dr.id)return;var s=stg.clientWidth/1000,dx=e.clientX-dr.x,dy=e.clientY-dr.y;if(Math.abs(dx)+Math.abs(dy)>3){dr.moved=1;stg.classList.add('drag')}if(dr.moved)setCam({k:C.k,x:dr.cx+dx/s,y:dr.cy+dy/s})});
function end(e){if(dr&&e.pointerId===dr.id){dr=null;stg.classList.remove('drag')}}
stg.addEventListener('pointerup',end);stg.addEventListener('pointercancel',end);
stg.addEventListener('dblclick',function(e){if(st.level!=='uk'||e.target.closest('.pin,.atb'))return;var m=mp(e);zoomBy(2,(m[0]-C.x)/C.k,(m[1]-C.y)/C.k)});
addEventListener('resize',layout);
addEventListener('keydown',function(e){if(e.key==='Escape'&&!root.hidden&&!document.querySelector('dialog[open]')){if(st.view==='uni'){showList(st.ids,st.title,st.back)}else if(st.view==='list'){toUK()}else if(st.level==='uk'){toWorld()}else if(st.dest){st.dest=null;render()}}});

/* ---------- album ---------- */
var gal=$('#gal'),tabs=$('#gtabs');
gal.innerHTML=PH.map(function(p){return'<button type="button" class="gi'+(p[3]?' xl':'')+'" data-g="'+p[2]+'" data-k="'+p[0]+'" aria-label="Enlarge photo: '+esc(p[1])+'"><img src="'+GI[p[0]]+'" alt="'+esc(p[1])+'" loading="lazy"><span>'+esc(p[1])+'</span></button>'}).join('');
var GT=[['all','All photos'],['people','With people'],['signs','Campus signs'],['buildings','Buildings']];
tabs.innerHTML=GT.map(function(t,i){var n=t[0]==='all'?PH.length:PH.filter(function(p){return p[2]===t[0]}).length;return'<button type="button" data-f="'+t[0]+'" aria-pressed="'+(i===0)+'">'+t[1]+' ('+n+')</button>'}).join('');
tabs.addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;[].forEach.call(tabs.children,function(x){x.setAttribute('aria-pressed',x===b)});gal.querySelectorAll('.gi').forEach(function(g){g.hidden=b.dataset.f!=='all'&&g.dataset.g!==b.dataset.f;g.classList.toggle('xl',b.dataset.f==='all'&&g.dataset.k==='v14')})});
gal.addEventListener('click',function(e){var b=e.target.closest('.gi');if(b)lightbox(b.querySelector('img').src,b.querySelector('span').textContent)});

/* ---------- index ---------- */
var IX=U.map(function(u){return{id:u.id,name:u.name,city:PLN[u.place],f:u.place==='Egham'?'London':u.place,t:'u'}}).concat([{id:'bangkok',name:'University in Bangkok',city:'Bangkok',f:'Asia',t:'a',tbc:1},{id:'malaysia',name:'University in Malaysia',city:'Malaysia',f:'Asia',t:'a',tbc:1}]);
var CF=['All'].concat(PORD.filter(function(p){return p!=='Egham'}),['Asia']),cf='All',gq=$('#gq'),gch=$('#gch'),gix=$('#gix'),gc=$('#gcnt');
gch.innerHTML=CF.map(function(c){return'<button type="button" data-c="'+c+'" aria-pressed="'+(c==='All')+'">'+c+'</button>'}).join('');
function drawIx(){var q=gq.value.trim().toLowerCase(),r=IX.filter(function(x){return(cf==='All'||x.f===cf)&&(!q||(x.name+' '+x.city).toLowerCase().indexOf(q)>-1)});
gix.innerHTML=r.map(function(x){return'<li><button type="button" data-i="'+x.id+'"><span'+(x.tbc?' class="tbc"':'')+'>'+esc(x.name)+(x.tbc?' (name to be confirmed)':'')+'</span><small>'+esc(x.city)+'</small></button></li>'}).join('');
gc.textContent=r.length?'Showing '+r.length+' of '+IX.length+' institutions.':'';if(!r.length)gix.innerHTML='<li class="gempty">No institution matches. Try a shorter name.</li>'}
gq.addEventListener('input',drawIx);
gch.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;cf=b.dataset.c;[].forEach.call(gch.children,function(x){x.setAttribute('aria-pressed',x===b)});drawIx()});
gix.addEventListener('click',function(e){var b=e.target.closest('[data-i]');if(!b)return;var id=b.dataset.i;$('#atl').scrollIntoView({behavior:rm?'auto':'smooth',block:'center'});
if(ASIA[id]){st.dest=id;st.q='';if(st.level==='uk')setLevel('world',true);st.dest=id;render()}else{setTimeout(function(){pick(id)},rm?0:350)}});
drawIx();
/* ---------- why: hairlines ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.3});io.observe($('#gpr2'));

window.gvOpen=function(){stg.classList.remove('uk');st.level='world';st.dest=null;st.view='root';st.uni=null;st.ids=null;st.q='';$('#gbw').hidden=true;render()};
render();
})();
