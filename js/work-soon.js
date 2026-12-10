/* "Being built by Markase.in" view (#work-soon): a painter builds the Work page on a canvas.
   Arm uses two-bone IK so the brush follows each element as it is drawn. */
(function(){
var root=document.getElementById('wkp');if(!root)return;
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function g(id){return document.getElementById(id)}
function set(id,a){var e=g(id);for(var k in a)e.setAttribute(k,a[k].toFixed?+a[k].toFixed(2):a[k])}
var bits=[].slice.call(root.querySelectorAll('.bit')).map(function(b){return{el:b,x0:+b.dataset.x0,y0:+b.dataset.y0,x1:+b.dataset.x1,y1:+b.dataset.y1,d:+b.dataset.d||1,s:+b.dataset.s}});
var STAGES=[].slice.call(root.querySelectorAll('.wkst li')),LBL=g('wkLbl'),PCT=g('wkPct');
var SY=235,L1=104,L2=104,FLOOR=420,MOVE=.45,HOLD=3.2,ERASE=.9;
var segs=[],t=0,prev=[640,330];
bits.forEach(function(b,i){segs.push({k:'move',t0:t,t1:t+MOVE,a:prev,b:[b.x0,b.y0]});t+=MOVE;segs.push({k:'draw',t0:t,t1:t+b.d,i:i});t+=b.d;prev=[b.x1,b.y1]});
var DRAWN=t,CYCLE=t+HOLD+ERASE,lastTip=prev;
function ease(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
function lerp(a,b,p){return a+(b-a)*p}
var sx=240,phase=0,parts=[],cur=-1;
for(var i=0;i<14;i++){var c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',2);c.setAttribute('fill','#ff6a13');c.setAttribute('opacity',0);g('wkSpark').appendChild(c);parts.push({e:c,l:0,x:0,y:0,vx:0,vy:0})}
function pose(tx,ty,drawing,dsx){
  var shx=sx,hx=tx-29,hy=ty+22,dx=hx-shx,dy=hy-SY,d=Math.hypot(dx,dy),mx=L1+L2-.5;
  var hh=hx,hv=hy;if(d>mx){hh=shx+dx/d*mx;hv=SY+dy/d*mx;d=mx}if(d<30)d=30;
  var a=Math.atan2(hv-SY,hh-shx),ca=(L1*L1+d*d-L2*L2)/(2*L1*d),sa=a+Math.acos(Math.max(-1,Math.min(1,ca))),
      ex=shx+L1*Math.cos(sa),ey=SY+L1*Math.sin(sa);
  var bob=drawing?Math.sin(phase*2)*1.2:0;
  phase+=Math.abs(dsx)*.1;
  var sw=Math.sin(phase)*7,lf=Math.max(0,Math.cos(phase))*4;
  set('wkTorso',{x1:shx-1,y1:SY+2,x2:shx-6,y2:SY+78});
  set('wkApron',{x1:shx+1,y1:SY+14,x2:shx-4,y2:SY+74});
  set('wkHead',{cx:shx+4,cy:SY-38+bob,r:21});
  set('wkEye',{cx:shx+14,cy:SY-41+bob,r:2.2});
  g('wkBeret').setAttribute('d','M'+(shx-17)+' '+(SY-48+bob)+'q'+17+' -26 '+(40)+' -8q-4 8 -12 8z');
  set('wkUpper',{x1:shx,y1:SY,x2:ex,y2:ey});set('wkFore',{x1:ex,y1:ey,x2:hh,y2:hv});
  set('wkHand',{cx:hh,cy:hv,r:6});
  var bx=hh+29,by=hv-22;set('wkBrush',{x1:hh,y1:hv,x2:bx,y2:by});set('wkTip',{cx:bx,cy:by,r:3.4});
  g('wkBack').setAttribute('d','M'+shx+' '+SY+'q-34 22 -30 50');
  g('wkPal').setAttribute('transform','translate('+(shx-44)+' '+(SY+52)+') rotate(-12)');
  set('wkLegA',{x1:shx-8,y1:SY+76,x2:shx-18+sw,y2:FLOOR-lf});
  set('wkLegB',{x1:shx-4,y1:SY+76,x2:shx+12-sw,y2:FLOOR-(4-lf)});
  set('wkFootA',{x1:shx-18+sw,y1:FLOOR-lf,x2:shx-4+sw,y2:FLOOR-lf});
  set('wkFootB',{x1:shx+12-sw,y1:FLOOR-(4-lf),x2:shx+26-sw,y2:FLOOR-(4-lf)});
  return[bx,by]
}
function sparks(x,y,on){parts.forEach(function(p){if(p.l<=0&&on&&Math.random()<.35){p.l=1;p.x=x;p.y=y;p.vx=(Math.random()-.3)*1.6;p.vy=-Math.random()*1.4-.2;on=false}if(p.l>0){p.l-=.035;p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.e.setAttribute('cx',p.x.toFixed(1));p.e.setAttribute('cy',p.y.toFixed(1));p.e.setAttribute('opacity',Math.max(0,p.l).toFixed(2))}else p.e.setAttribute('opacity',0)})}
function ui(i,done){
  if(i===cur&&!done)return;cur=i;
  var n=bits.length,p=done?100:Math.round(i/n*100);PCT.textContent=p+'%';
  var s=done?'Final touches':bits[Math.min(i,n-1)].el.dataset.l;LBL.textContent=s;
  var st=done?99:(bits[Math.min(i,n-1)].s);
  STAGES.forEach(function(li,j){li.className=j<st?'done':j===st?'now':''});
  if(done)STAGES.forEach(function(li){li.className='done'})
}
var raf=0,run=false,t0=0,last=0;
function frame(now){
  if(root.hidden){run=false;return}
  raf=requestAnimationFrame(frame);
  var T=((now-t0)/1000)%CYCLE,tip=lastTip,drawing=false,i;
  var er=T>DRAWN+HOLD?(T-DRAWN-HOLD)/ERASE:0;
  if(T<DRAWN){for(i=0;i<segs.length;i++){var s=segs[i];if(T>=s.t0&&T<s.t1){var p=(T-s.t0)/(s.t1-s.t0);if(s.k==='move')tip=[lerp(s.a[0],s.b[0],ease(p)),lerp(s.a[1],s.b[1],ease(p))-Math.sin(p*Math.PI)*16];else{var b=bits[s.i];drawing=true;tip=[lerp(b.x0,b.x1,p),lerp(b.y0,b.y1,p)+Math.sin(p*16)*3]}break}}}
  else{tip=[lastTip[0]+Math.sin((T-DRAWN)*1.6)*6,lastTip[1]+Math.cos((T-DRAWN)*2)*4]}
  bits.forEach(function(b,k){var seg=segs[k*2+1],p=T>=seg.t1?1:T<seg.t0?0:ease((T-seg.t0)/(seg.t1-seg.t0));b.el.style.transform='scaleX('+p+')';b.el.style.opacity=er?1-er:1;
    if(T>=seg.t0&&T<seg.t1)ui(k)});
  if(T>=DRAWN)ui(bits.length,true);
  var want=Math.max(210,Math.min(500,tip[0]-150)),dsx=(want-sx)*.07;sx+=dsx;
  var bt=pose(tip[0],tip[1],drawing,dsx);
  sparks(bt[0],bt[1],drawing)
}
function check(){if(!root.hidden&&!run){if(rm){bits.forEach(function(b){b.el.style.transform='none'});pose(560,300,false,0);ui(bits.length,true);return}run=true;t0=performance.now();cur=-1;raf=requestAnimationFrame(frame)}}
var PAGES={
'#work-soon':['Work','The Work page, with the initiatives, projects and community work of Dr. Hemant Sonare, is being painted right now.'],
'#awards-soon':['Awards','The Awards page, with the honours and recognitions of Dr. Hemant Sonare and their photos, is being painted right now.'],
'#media-soon':['Media','The Media page, with press coverage, the photo gallery and videos, is being painted right now.'],
'#blog-soon':['Blog and Articles','The Blog page, with articles and thoughts from Dr. Hemant Sonare on education, textiles, agriculture and society, is being painted right now.'],
'#consult-soon':['Consultancy','The Consultancy page, with the services Dr. Hemant Sonare offers to organisations, is being painted right now.'],
'#cotton-soon':['Cotton Vidarbha','The Cotton Vidarbha page, about this initiative of Dr. Hemant Sonare, is being painted right now.'],
'#empower-soon':['Empowerment Foundation','The Empowerment Foundation page, about this initiative of Dr. Hemant Sonare, is being painted right now.'],
'#tid-soon':['Texcellence Institute of Design','The Texcellence Institute of Design page, about this initiative of Dr. Hemant Sonare, is being painted right now.'],
'#tcl-soon':['Texcellence Clothing','The Texcellence Clothing page, about this initiative of Dr. Hemant Sonare, is being painted right now.'],
'#mpcc-soon':['MPCC Industry Cell','The MPCC Industry Cell page, about this role of Dr. Hemant Sonare, is being painted right now.'],
'#gallery-soon':['Gallery','The Gallery page, with the photographs from the journey of Dr. Hemant Sonare, is being painted right now.'],
'#support-soon':['Support','The Support page, where you can ask for help or send a question, is being painted right now.'],
'#contact-soon':['Contact','The Contact page, where you can reach Dr. Hemant Sonare and invite him to speak, mentor or collaborate, is being painted right now.']};
function fill(){var p=PAGES[location.hash];if(!p)return;g('wkEye').textContent=p[0];g('wkLead').textContent=p[1];document.title=p[0]+' | Dr. Hemant Shyam Sonare';
  [].forEach.call(document.querySelectorAll('#nav a'),function(a){a.classList.toggle('act',a.getAttribute('href')===location.hash)})}
addEventListener('hashchange',function(){fill();check()});fill();check()
})();
