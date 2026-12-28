(function(){
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var h=document.querySelector('.words');
if(h)h.innerHTML=h.textContent.trim().split(/\s+/).map(function(w,i){return '<b style="animation-delay:'+(i*90)+'ms">'+w+'</b>'}).join(' ');
var els=document.querySelectorAll('.view > div > section, .view > div > div > section');
if(!els.length) els=document.querySelectorAll('.view section');
if('IntersectionObserver' in window){
var io=new IntersectionObserver(function(a){a.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.view section').forEach(function(e,i){if(!e.querySelector('.vision')){e.classList.add('rv');io.observe(e)}});
}
var bar=document.querySelector('.top .bar');
function prog(){var m=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?Math.min(1,scrollY/m):0)+')'}
function mark(){prog()}
addEventListener('scroll',prog,{passive:true});mark();
var c=document.getElementById('net');if(!c)return;var x=c.getContext('2d'),pts=[],m={x:-999,y:-999},W=0,H=0,col=['#FFF59A','#E5CCFF','#FFB08F'];
var Z=[],tick=0;
function zones(){var r=c.getBoundingClientRect();Z=[];[['.tools li'],['.words b'],['p'],['a.glow']].forEach(function(q){var l=1e9,t=1e9,R=-1e9,B=-1e9;c.parentNode.querySelectorAll('.vision-in '+q[0]).forEach(function(e){var k=e.getBoundingClientRect();l=Math.min(l,k.left);t=Math.min(t,k.top);R=Math.max(R,k.right);B=Math.max(B,k.bottom)});if(R>l)Z.push([l-r.left-40,t-r.top-24,R-r.left+40,B-r.top+24])})}
function under(a,b){return Z.some(function(z){return a>z[0]&&a<z[2]&&b>z[1]&&b<z[3]})}
function spot(){var a,b,n=0;do{a=Math.random()*W;b=Math.random()*H}while(under(a,b)&&Math.random()<.5&&++n<8);return[a,b]}
function size(){var r=c.getBoundingClientRect();if(!r.width)return false;if(r.width!==W||r.height!==H){W=r.width;H=r.height;var d=devicePixelRatio||1;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);zones();pts=[];for(var i=0;i<(W<560?22:Math.min(70,W/16));i++){var o=spot();pts.push({x:o[0],y:o[1],u:(Math.random()-.5)*.25,v:(Math.random()-.5)*.25,r:2+Math.random()*2.5,c:col[i%3]})}}else if(++tick%30===0)zones();return true}
c.parentNode.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
c.parentNode.addEventListener('pointerleave',function(){m.x=m.y=-999});
function link(a,b,max,al){var d=Math.hypot(a.x-b.x,a.y-b.y);if(d<max){if(under((a.x+b.x)/2,(a.y+b.y)/2))al*=.35;x.globalAlpha=(1-d/max)*al;x.strokeStyle='#FFF59A';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
function move(p){p.x+=p.u;p.y+=p.v;if(p.x<0){p.x=0;p.u=Math.abs(p.u)}if(p.x>W){p.x=W;p.u=-Math.abs(p.u)}if(p.y<0){p.y=0;p.v=Math.abs(p.v)}if(p.y>H){p.y=H;p.v=-Math.abs(p.v)}}
function draw(){if(size()){x.clearRect(0,0,W,H);pts.forEach(function(p,i){if(!still)move(p);var hid=under(p.x,p.y);for(var j=i+1;j<pts.length;j++)link(p,pts[j],120,.3);link(p,m,200,.9);p.o=p.o===undefined?(hid?.35:.85):p.o+((hid?.35:.85)-p.o)*.06;x.globalAlpha=p.o;x.fillStyle=p.c;var q=Math.round(p.r*2.2);x.fillRect(p.x-q/2,p.y-q/2,q,q)})}if(!still)requestAnimationFrame(draw)}
draw();
})();
(function(){var b=document.querySelector('.menu'),n=document.getElementById('hauptnav');
function set(o){if(o)scrollTo(0,0);b.setAttribute('aria-expanded',o);b.firstChild.textContent=o?'Schliessen':'Menü';n.classList.toggle('open',o);document.body.style.overflow=o?'hidden':''}
b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
matchMedia('(min-width:761px)').addEventListener('change',function(){set(false)});
})();
