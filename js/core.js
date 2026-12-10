/* Helpers ($, A, esc), the "js" class and the scrolling word strip. */
var d=document,R=d.documentElement,$=function(s){return d.querySelector(s)},A=function(s){return d.querySelectorAll(s)};R.classList.add('js');
function esc(s){return s.replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
$('#mq').innerHTML=(function(){var t=['Education','Textiles','Clothing','Fashion','Agriculture','Media','Events','Entrepreneurship'].map(function(x){return'<span>'+x+'</span>'}).join('');return t+t})();
