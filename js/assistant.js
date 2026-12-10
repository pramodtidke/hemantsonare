/* "Ask about Dr. Sonare" assistant.
   Works fully offline from js/data/assistant-kb.js: single words ("work", "contact"), phrases, typos,
   follow-ups ("tell me more") and small talk. Optional: set window.SONARE_AI={endpoint:"https://..."} (before this
   script) to let a hosted model answer first; the built-in engine is the automatic fallback. See assistant/README.md. */
(function(){
var KB=window.SONARE_KB,cfg=window.SONARE_AI||{},q=function(s){return document.querySelector(s)};
if(!KB||!q('#chat'))return;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var STOP=new Set("a an the is are was were be been am i you me my we our us he his him she her it its they them their of to in on at for with by from as and or but if so this that these those do does did can could would should will shall may might please pls tell about give show explain kindly want need know wanna like get lets let s hi hello hey also just there here any some who what how why when where which whom hemant sonare dr shyam sir".split(" "));
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function norm(s){return s.toLowerCase().replace(/[’‘]/g,"'").replace(/\b(who|what|where|how|when|why|that|there|here)'s\b/g,"$1 is").replace(/'s\b/g,"").replace(/[^\p{L}\p{M}\p{N} ]+/gu," ").replace(/\s+/g," ").trim()}
function stem(w){if(w.length>4)return w.replace(/ies$/,"y").replace(/(ing|ed|es|s)$/,"");return w.length>3&&/[^s]s$/.test(w)?w.slice(0,-1):w}
function lev(a,b,m){if(Math.abs(a.length-b.length)>m)return m+1;var p=[],i,j,c,best;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){c=[i];best=i;for(j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(c[j]<best)best=c[j]}if(best>m)return m+1;p=c}return p[b.length]}

/* ---- compile entries ---- */
function compile(e){e._x=new Set((e.x||[]).map(norm));e._ph=[];e._ks=new Set();(e.k||[]).forEach(function(k){var n=norm(k);if(!n)return;if(n.indexOf(" ")>-1||STOP.has(n)){if(e._ph.indexOf(n)<0)e._ph.push(n)}else e._ks.add(stem(n))});return e}
var E=KB.entries.map(compile);
function gen(id,kws,p,a,l,f,tag){return compile({id:id,k:kws,p:p,a:a,l:l,f:f,gen:tag||1})}
(window.PP||[]).forEach(function(x){var kw=(KB.pkw[x[2]]||[x[0].toLowerCase()]);E.push(gen("p:"+x[2],kw,2,["Dr. Sonare has met "+x[0]+", "+x[1]+". The photo of the two of them is in the “People he has met” section. Tap it to enlarge."],[["See the photo","#people"]],["People he has met","Awards","Contact"]))});
KB.awards.forEach(function(x){E.push(gen("a:"+x[1],x[2].split(","),2,[x[1]+" was awarded to Dr. Sonare in "+x[0]+". It is one of 13 honours he has received between 2012 and 2023."],[["Journey and recognition","#awards"]],["Awards","Timeline","Contact"]))});
KB.orgs.forEach(function(x){E.push(gen("o:"+x[0],x[2],2,[x[1]+" It is one of twelve positions he has held."],[["All his roles","#biography"]],["His roles","What is he doing now?","Contact"]))});
var GEN=new Set("university of the london college school and uni city west east south arts economics royal".split(" "));
KB.unis.forEach(function(u){var n=u[0];if(n=="Oxford Brookes University"||n=="Birmingham City University")return;var kws=(KB.unikw[n]||[]).slice();n.toLowerCase().replace(/[’']s\b/,"").split(/[^a-z]+/).forEach(function(w){if(w.length>3&&!GEN.has(w))kws.push(w)});
 var t=n=="University of Oxford"?"The University of Oxford and Oxford Brookes University, both in Oxford, are on his UK study-visit list.":n=="Aston University"?"Aston University and Birmingham City University, both in Birmingham, are on his UK study-visit list.":n=="University of Cambridge"?"The University of Cambridge is on his UK study-visit list. He is also a Centre Exams Manager for Cambridge University exams.":n+" ("+u[1]+") is one of the UK institutions on his study-visit list.";
 if(n=="University of Oxford")kws.push("brookes");if(n=="Aston University")kws.push("birmingham city","birmingham");
 var e=gen("u:"+n,kws,1.6,[t+" He made these visits to build academic tie-ups, research collaboration and exchange programmes."],[["Open the map","#global-visit"]],["London visits","Why did he visit?","Bangkok and Malaysia"]);E.push(e)});
window.__E=E;
var BY={};E.forEach(function(e){BY[e.id]=e});

/* ---- state ---- */
var log=q('#log'),form=q('#cf'),inp=q('#q'),panel=q('#chat'),fab=q('#ask'),user={name:""},last=null,hist=[],counts={},queue=[],busy=false,lastOpener=0,asked=0;
var OPEN=["Sure. ","Of course. ","Happy to help. ","Good question. "];
var MORE=new Set("more|tell me more|go on|continue|elaborate|details|detail|explain|explain more|yes|yeah|yep|yup|ok|okay|sure|please|and|and then|what else|anything else|else|next|haan|ha|ho|aur|ahead|more info|more information|tell me more about it|tell me more about him".split("|").map(norm));
var BADNAME=new Set("looking interested here from not student doctor trying wondering curious a an the just new sorry fine good ok okay happy sure ready from in at on".split(" "));

function pick(e){var a=e.a;counts[e.id]=((counts[e.id]===undefined?Math.floor(Math.random()*a.length):counts[e.id]+1));return a[counts[e.id]%a.length]}
function yearAnswer(raw){var m=raw.match(/\b(19\d\d|20\d\d)\b/);if(!m)return null;var y=+m[1],h=[];KB.awards.forEach(function(a){if(a[0]==y)h.push(a[1])});KB.degrees.forEach(function(a){if(a[0]==y)h.push(a[1])});
 if(!h.length)return{t:["I don’t have an award or degree on file for "+y+". His honours run from 2012 to 2023, and his first qualification milestone on the site is 1994."],b:[],l:[["Open the timeline","#awards"]],f:["Awards","Timeline","Education"]};
 return{t:["In "+y+", "+(h.length>1?"these milestones are on record:":"this milestone is on record:")],b:h,l:[["Open the timeline","#awards"]],f:["Awards","Timeline","His education"]}}
function score(e,qn,toks,pad){var s=0;if(e._x.has(qn))s+=30;e._ph.forEach(function(ph){if(pad.indexOf(" "+ph+" ")>-1)s+=3+ph.split(" ").length});
 toks.forEach(function(t){if(e._ks.has(t)){s+=3;return}if(t.length>=4){var lim=t.length>=9?3:t.length>=6?2:1,hit=false;e._ks.forEach(function(k){if(!hit&&k.length>=4&&k[0]===t[0]&&lev(t,k,lim)<=lim)hit=true});if(hit)s+=2.7}});return s*(e.p||1)}
function mk(e,extra){var a=extra!==undefined?extra:pick(e),t=a.split("\n\n");return{t:t,b:e.b||[],l:e.l||[],f:e.f||[],id:e.id,e:e}}

/* ---- the brain ---- */
function answer(raw){
 var qn=norm(raw),toks=qn.split(" ").filter(function(w){return w&&!STOP.has(w)}).map(stem),pad=" "+qn.split(" ").map(function(w){return w}).join(" ")+" ";
 var nm=raw.match(/^\s*(?:hi|hello|hey|namaste)?[\s,!.]*(?:my name is|myself|call me|i am|i'm|this is)\s+([a-z]{2,20})(?:\s+[a-z]{2,20})?\s*[.!]?\s*$/i);
 if(nm&&!BADNAME.has(nm[1].toLowerCase())){user.name=nm[1][0].toUpperCase()+nm[1].slice(1).toLowerCase();return{t:["Nice to meet you, "+user.name+". What would you like to know about Dr. Sonare?"],b:[],l:[],f:["Who is Dr. Sonare?","Work","Awards","Contact"]}}
 if(MORE.has(qn)&&!last)return mk(BY.help);
 if(MORE.has(qn)&&last){if(last.e&&last.e.m&&!last.more){last.more=1;return{t:[last.e.m],b:[],l:last.e.l||[],f:last.e.f||[],id:last.id,e:last.e,more:1}}
  var nx=(last.f||[])[0];if(nx&&nx!==last.asked)return answer(nx);return mk(BY.help)}
 var ya=yearAnswer(raw);if(ya)return ya;
 if(!qn)return mk(BY.help);
 var sc=E.map(function(e){return[e,score(e,qn,toks,pad)]}).filter(function(x){return x[1]>0}).sort(function(a,b){return b[1]-a[1]});
 if(!sc.length||sc[0][1]<2.5)return fallback(raw,qn);
 var top=sc[0][0],m=mk(top),s1=sc[0][1];
 if(toks.length>=2&&s1<30&&!top.clar){var sec=sc.find(function(x,i){return i>0&&x[0].id!==top.id&&!/^(hello|thanks|bye|negative|who|how|what|why|when|which|help)$/.test(x[0].id)&&x[1]>=Math.max(3.8,s1*.5)});
  if(sec){var e2=sec[0],t2=(e2.a[0]||"").split("\n\n")[0];m.extra={lead:["You also touched on another topic, so here it is: ","And for the other part of your question: ","Since you asked about this too: "][Math.floor(Math.random()*3)],t:t2,l:e2.l||[]}}}
 return m}
function fallback(raw,qn){var dev=/[\u0900-\u097F]/.test(raw),off=/weather|joke|recipe|movie|song|football|ipl|stock|bitcoin|python|code|math|capital of|president of the|prime minister|translate/.test(qn);
 var t=off?["That one is outside what I know. I’m here only for Dr. Hemant Sonare’s profile, so I can’t help with it. I can tell you about his work, awards, travels or contact details instead."]:["I don’t have that on file, and I’d rather not guess. I can help with his background, roles, initiatives, awards, university visits and contact details."];
 if(dev)t.push("I understand a few Hindi and Marathi words, but I reply in English for now.");
 return{t:t,b:[],l:[["Contact the office","#contact"]],f:["Who is Dr. Sonare?","Work","Awards","Contact"],id:"fallback"}}

/* ---- rendering ---- */
function scroll(){log.scrollTop=log.scrollHeight}
function el(tag,cls,html){var n=document.createElement(tag);if(cls)n.className=cls;if(html!==undefined)n.innerHTML=html;return n}
function act(l){return l.map(function(x){var h=x[1],ext=/^(https?:|tel:|mailto:)/.test(h);return'<a class="cal" href="'+esc(h)+'"'+(/^https?:/.test(h)?' target="_blank" rel="noopener"':'')+'>'+esc(x[0])+'</a>'}).join("")}
function chips(f){return f.map(function(x){return'<button type="button" class="cc" data-q="'+esc(x)+'">'+esc(x)+'</button>'}).join("")}
function userMsg(t){var m=el("div","cm me");m.appendChild(el("div","cb",esc(t)));log.appendChild(m);scroll()}
function wipeChips(){log.querySelectorAll(".cch").forEach(function(c){c.remove()})}
function typing(){var m=el("div","cm bot typ","<div class=\"cb\" aria-label=\"Typing\"><i></i><i></i><i></i></div>");log.appendChild(m);scroll();return m}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
var skip=false;
function stream(p,text){return new Promise(function(done){var w=text.split(" "),i=0,step=Math.max(1,Math.ceil(w.length/55));if(reduce||skip){p.textContent=text;return done()}
 (function tick(){if(skip){p.textContent=text;return done()}i=Math.min(w.length,i+step);p.textContent=w.slice(0,i).join(" ");scroll();if(i<w.length)setTimeout(tick,24);else done()})()})}
async function say(m){
 wipeChips();var wrap=el("div","cm bot"),cb=el("div","cb");wrap.appendChild(cb);log.appendChild(wrap);skip=false;
 for(var i=0;i<m.t.length;i++){var p=el("p");cb.appendChild(p);await stream(p,m.t[i])}
 if(m.b&&m.b.length){var u=el("ul","cbl","");m.b.forEach(function(x){u.appendChild(el("li","",esc(x)))});cb.appendChild(u)}
 if(m.extra){var p2=el("p","cx");cb.appendChild(p2);await stream(p2,m.extra.lead+m.extra.t);if(m.extra.l.length)m.l=(m.l||[]).concat(m.extra.l.filter(function(a){return!(m.l||[]).some(function(b){return b[1]===a[1]})}))}
 if(m.l&&m.l.length)cb.appendChild(el("div","cac",act(m.l.slice(0,5))));
 if(m.f&&m.f.length)wrap.appendChild(el("div","cch",chips(m.f.slice(0,4))));
 scroll();var txt=m.t.join(" ");hist.push({role:"assistant",content:txt+(m.b&&m.b.length?" "+m.b.join("; "):"")})}

async function remote(text){if(!cfg.endpoint)return null;try{var ac=new AbortController(),to=setTimeout(function(){ac.abort()},9000),r=await fetch(cfg.endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:text,history:hist.slice(-8),name:user.name}),signal:ac.signal});clearTimeout(to);if(!r.ok)return null;var j=await r.json();if(!j||!j.answer)return null;return{t:String(j.answer).split(/\n{2,}/).filter(Boolean),b:[],l:Array.isArray(j.links)?j.links:[],f:Array.isArray(j.followups)?j.followups:["Who is Dr. Sonare?","Contact"],id:"remote"}}catch(e){return null}}

async function handle(text){
 busy=true;userMsg(text);hist.push({role:"user",content:text});var t=typing(),t0=Date.now(),m=await remote(text);if(!m)m=answer(text);
 var d=reduce?0:Math.max(0,Math.min(900,380+(m.t.join(" ").length*1.2))-(Date.now()-t0));await wait(d);t.remove();
 if(m.e&&m.t[0]&&!m.more&&!/^(Sure|Of course|Happy|Good)/.test(m.t[0])&&!m.e.clar&&!m.e.gen&&m.e.id!=="negative"&&asked>0&&Math.random()<.3&&Date.now()-lastOpener>20000){m.t[0]=OPEN[Math.floor(Math.random()*OPEN.length)]+m.t[0];lastOpener=Date.now()}
 if(user.name&&m.e&&(m.e.id==="thanks"||m.e.id==="hello")&&m.t[0])m.t[0]=m.t[0].replace(/^(Namaste|Hello)/,"$1, "+user.name).replace(/^(You’re most welcome)/,"$1, "+user.name);
 asked++;if(m.id&&m.id!=="fallback"&&m.id!=="remote"&&m.id!=="help"){last={id:m.id,e:m.e,f:m.f,more:m.more,asked:text}}
 await say(m);busy=false;if(queue.length)handle(queue.shift())}
function ask(text){text=String(text).replace(/\s+/g," ").trim().slice(0,300);if(!text)return;if(busy){skip=true;queue.push(text);return}handle(text)}

/* ---- panel ---- */
var WELCOME={t:["Namaste! I’m the assistant for Dr. Hemant Sonare’s website. I can tell you who he is, what he is working on, his awards and travels, or help you reach him.","Ask in your own words, or just type one word such as work, contact, awards or london."],b:[],l:[],f:["Who is Dr. Sonare?","What is he doing now?","Work","Awards","London visits","Contact"]};
var HINTS=["Try: who is he?","Try: work","Try: awards","Try: contact","Try: london visits","Try: how can I invite him?"],hi=0,hint;
function started(){return log.querySelector(".cm")}
async function open(){panel.hidden=false;fab.setAttribute("aria-expanded","true");document.documentElement.classList.add("chat-open");if(!started()){busy=true;await say(WELCOME);busy=false;if(queue.length)handle(queue.shift())}setTimeout(function(){inp.focus()},50);
 clearInterval(hint);if(!reduce)hint=setInterval(function(){if(document.activeElement!==inp&&!inp.value){hi=(hi+1)%HINTS.length;inp.placeholder=HINTS[hi]}},3500)}
function close(){panel.hidden=true;fab.setAttribute("aria-expanded","false");document.documentElement.classList.remove("chat-open");clearInterval(hint)}
fab.addEventListener("click",function(){panel.hidden?open():close()});
q("#chatx").addEventListener("click",function(){close();fab.focus()});
q("#chatr").addEventListener("click",function(){log.innerHTML="";hist=[];last=null;counts={};queue=[];asked=0;busy=false;skip=true;open()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden&&!(q("#lb")&&q("#lb").open)){close();fab.focus()}});
form.addEventListener("submit",function(e){e.preventDefault();var v=inp.value;inp.value="";ask(v)});
inp.setAttribute("placeholder",HINTS[0]);
log.addEventListener("click",function(e){var c=e.target.closest(".cc");if(c){ask(c.dataset.q);return}
 var a=e.target.closest("a.cal");if(a){var h=a.getAttribute("href");if(h&&h.charAt(0)==="#"){e.preventDefault();if(location.hash===h){location.hash="#home";setTimeout(function(){location.hash=h},40)}else location.hash=h;if(innerWidth<700)close()}return}
 if(e.target.closest(".cb")&&busy)skip=true});
window.__sonareAnswer=answer;
window.sonareAsk=function(t){if(panel.hidden)open();ask(t)};
})();
