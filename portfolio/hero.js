// Draws the line through the three panels, then sends a payment along it every few seconds.
(()=>{const cs=[...document.querySelectorAll('.band canvas')],calm=matchMedia('(prefers-reduced-motion: reduce)'),btn=document.querySelector('#motion'),vids=[...document.querySelectorAll('video.clip')];
let paused=calm.matches,start=null,seen=true,done=false;
const ROUTE=[['M0,60H250Q330,60 330,130Q330,170 400,170H480','M0,280H250Q330,280 330,210Q330,170 400,170H480','M610,170H800'],['M0,170H150M150,170','M210,170L400,276L580,170','M580,170H800'],['M0,170H170','M170,170L330,243L490,130','M490,130L640,168']];
const pt=(d,k)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);return e.getPointAtLength(e.getTotalLength()*k)};
function dot(x,d,k,c){if(k<=0||k>=1)return;const q=pt(d,k);x.fillStyle=c;x.beginPath();x.arc(q.x,q.y,15,0,7);x.fill()}
function frame(now){start??=now;const t=(now-start)/1000;
 cs.forEach((c,i)=>{const x=c.getContext('2d'),s=c.width/800;x.setTransform(s,0,0,s,0,0);x.clearRect(0,0,800,340);const p=paused?1:seg(t,i*.55,i*.55+1.5);bands[i](x,p);
  if(!paused&&t>3.4){const u=((t-3.4)%5.4)-i*1.5;const R=ROUTE[i],col=i==1?'#fff':ACC[i];if(i==0){dot(x,R[0],u/1,col);dot(x,R[1],u/1,col);dot(x,R[2],(u-1.1)/.4,col)}else{dot(x,R[0],u/.35,col);dot(x,R[1],(u-.35)/.75,col);dot(x,R[2],(u-1.1)/.4,col)}}});
 if(!paused&&seen)requestAnimationFrame(frame)}
function size(){cs.forEach(c=>{const w=Math.round(c.clientWidth*Math.min(2,devicePixelRatio||1));c.width=w;c.height=Math.round(w*340/800)});if(paused||!seen)frame(performance.now())}
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.vis=e.isIntersecting;if(e.isIntersecting&&!paused)e.target.play().catch(()=>{});else e.target.pause()}),{threshold:.15});vids.forEach(v=>io.observe(v));
new IntersectionObserver(es=>{const was=seen;seen=es[0].isIntersecting;if(seen&&!was&&!paused)requestAnimationFrame(frame)}).observe(document.querySelector('.hero'));
function label(){btn.textContent=paused?'Play motion':'Pause motion'}
btn.hidden=false;btn.onclick=()=>{paused=!paused;label();vids.forEach(v=>paused?v.pause():v.vis&&v.play().catch(()=>{}));requestAnimationFrame(frame)};label();
const reel=document.querySelector('#reel video');document.querySelector('#watch').onclick=()=>reel.play().catch(()=>{});
addEventListener('resize',size);document.fonts.load('700 40px "Hanken Grotesk"','₹').finally(()=>{size();if(!paused)requestAnimationFrame(frame)})})();
