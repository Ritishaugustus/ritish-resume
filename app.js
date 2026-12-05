addEventListener('load',()=>document.body.classList.add('ready'));
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target||/^(#|mailto|tel|http)/.test(a.getAttribute('href')))return;
e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,350)});
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leaving')});
(()=>{const c=document.getElementById('bg'),x=c.getContext('2d');let w,h,P=[],m={x:-999,y:-999};
const rs=()=>{w=c.width=innerWidth;h=c.height=innerHeight;P=Array.from({length:Math.min(110,w*h/14000|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,r:Math.random()*1.8+.6}))};
rs();addEventListener('resize',rs);addEventListener('mousemove',e=>{m.x=e.clientX;m.y=e.clientY});
(function t(){x.clearRect(0,0,w,h);for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<140&&d>0){p.x+=dx/d*1.6;p.y+=dy/d*1.6}
x.fillStyle='rgba(180,200,255,.8)';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);
if(d<120){x.strokeStyle=`rgba(124,92,255,${.35*(1-d/120)})`;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(P[j].x,P[j].y);x.stroke()}}
for(const p of P){const d=Math.hypot(p.x-m.x,p.y-m.y);if(d<160){x.strokeStyle=`rgba(34,211,238,${.6*(1-d/160)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke()}}
requestAnimationFrame(t)})()})();
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('.card').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;
c.style.setProperty('--mx',px+'px');c.style.setProperty('--my',py+'px');
if(c.dataset.tilt!==undefined)c.style.transform=`perspective(800px) rotateX(${(py/r.height-.5)*-8}deg) rotateY(${(px/r.width-.5)*8}deg) translateY(-6px)`});
c.addEventListener('mouseleave',()=>c.style.transform='')});
const T=document.querySelector('.typed');if(T){const R=JSON.parse(T.dataset.roles);let i=0,j=0,del=false;
(function k(){const s=R[i];T.textContent=s.slice(0,j);if(!del&&j++===s.length){del=true;return setTimeout(k,1400)}
if(del&&j--===0){del=false;i=(i+1)%R.length}setTimeout(k,del?35:70)})()}
