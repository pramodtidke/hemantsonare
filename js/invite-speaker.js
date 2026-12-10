/* Invite as speaker page (#invite-speaker): shows the view, validates the form, sends by email or WhatsApp. */
(function(){
var S=document.getElementById('spk');if(!S)return;
var F=document.getElementById('spkf'),AK=document.getElementById('spka'),ER=document.getElementById('spke'),last=null;
function g(i){return document.getElementById(i)}
function show(){if(location.hash!=='#invite-speaker'){S.hidden=true;return}
  [].forEach.call(document.querySelectorAll('main'),function(m){m.hidden=m!==S});S.hidden=false;
  document.title='Invite as speaker | Dr. Hemant Shyam Sonare';scrollTo(0,0);
  [].forEach.call(document.querySelectorAll('#nav a'),function(a){a.classList.toggle('act',a.getAttribute('href')==='#invite-speaker')})}
addEventListener('hashchange',show);show();
S.addEventListener('click',function(e){var a=e.target.closest('[data-sc]');if(!a)return;e.preventDefault();var t=g(a.getAttribute('href').slice(1));t&&t.scrollIntoView({behavior:'smooth'})});
var dt=F.elements.date,d2=F.elements.date2,td=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);dt.min=td;d2.min=td;
function v(n){return(F.elements[n].value||'').trim()}
function fmt(s){if(!s)return'';var p=s.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function check(){var bad=[],ph=v('phone').replace(/[^\d]/g,'');
  [].forEach.call(F.querySelectorAll('[required]'),function(i){var ok=i.type==='checkbox'?i.checked:!!i.value.trim();i.classList.toggle('bad',!ok);if(!ok)bad.push(i)});
  var em=F.elements.email;if(em.value.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())){em.classList.add('bad');bad.push(em)}
  var pe=F.elements.phone;if(pe.value.trim()&&ph.length<8){pe.classList.add('bad');bad.push(pe)}
  if(bad.length){ER.textContent='Please complete the highlighted fields'+(bad.some(function(b){return b.type==='email'||b.type==='tel'})?' and check your phone and email.':'.');ER.hidden=false;bad[0].focus();return false}
  ER.hidden=true;return true}
F.addEventListener('input',function(e){e.target.classList.remove('bad')});
function build(ref){var tp=[].filter.call(g('spkt').querySelectorAll('input'),function(i){return i.checked}).map(function(i){return i.value}).join(', ');
  var L=['Speaker invitation request ('+ref+')','',
  'Hello Dr. Sonare’s office, I would like to invite Dr. Hemant Sonare to speak.','',
  'ABOUT ME','Name: '+v('name')];
  if(v('role'))L.push('Designation: '+v('role'));
  L.push('Organisation: '+v('org'),'Phone: '+v('phone'),'Email: '+v('email'),'','EVENT','Event: '+v('event'),'Type: '+v('type'),'Preferred date: '+fmt(v('date')));
  if(v('date2'))L.push('Alternate date: '+fmt(v('date2')));
  L.push('Mode: '+v('mode'),'City and venue: '+v('place'));
  if(v('aud'))L.push('Expected audience: '+v('aud'));
  L.push('','TALK');if(tp)L.push('Topics: '+tp);
  L.push('Role: '+v('role2'),'Length: '+v('len'));
  if(v('msg'))L.push('','Note: '+v('msg'));
  L.push('','Please share availability and next steps. Thank you.');return L.join('\n')}
function mail(t,ref){var a=document.createElement('a');a.href='mailto:taichairman@gmail.com?subject='+encodeURIComponent('Speaker invitation: '+v('event')+' ('+ref+')')+'&body='+encodeURIComponent(t);document.body.appendChild(a);a.click();a.remove()}
function wa(t){open('https://wa.me/919860930380?text='+encodeURIComponent(t),'_blank','noopener')}
function send(ch,fresh){if(!check())return;var n=new Date(),ref=(last&&!fresh)?last.ref:'SPK-'+String(n.getFullYear()).slice(2)+('0'+(n.getMonth()+1)).slice(-2)+('0'+n.getDate()).slice(-2)+'-'+Math.floor(1000+Math.random()*9000);
  var t=build(ref);last={ref:ref,t:t};
  if(ch==='mail')mail(t,ref);else wa(t);
  g('spkn').textContent=v('name').split(' ')[0];g('spkr').textContent=ref;g('spkp').textContent=t;
  g('spkc').textContent=ch==='mail'?'We opened your email app with the message filled in.':'We opened WhatsApp with the message filled in.';
  var o=g('spkot');o.dataset.ch=ch==='mail'?'wa':'mail';o.textContent=ch==='mail'?'Also send on WhatsApp':'Also send by email';
  F.hidden=true;AK.hidden=false;AK.focus({preventScroll:true});AK.scrollIntoView({behavior:'smooth',block:'start'})}
g('spkm').onclick=function(){send('mail')};g('spkw').onclick=function(){send('wa')};
g('spkot').onclick=function(){var ch=this.dataset.ch;if(ch==='mail')mail(last.t,last.ref);else wa(last.t)};
g('spkre').onclick=function(){AK.hidden=true;F.hidden=false;F.scrollIntoView({behavior:'smooth'})};
g('spkcp').onclick=function(){var b=this,t=last.t;function ok(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy message'},1800)}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();
  function fb(){var r=document.createRange();r.selectNodeContents(g('spkp'));var s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand('copy');ok()}catch(e){b.textContent='Select and copy'}}};
})();
