const motionQuery=matchMedia("(prefers-reduced-motion: reduce)");
let paused=motionQuery.matches;
const canvas=document.getElementById("sky"),ctx=canvas.getContext("2d");
let frame=0,tick=0;
const stars=Array.from({length:64},()=>[Math.random(),Math.random(),Math.random()]);
function paint(){
 const w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);
 const points=stars.map(([x,y,z])=>[(x*w+tick*(.12+z*.25))%w,((y*h-scrollY*z*.09+Math.sin(tick*.008+x*8)*14)%h+h)%h]);
 points.forEach(([x,y],i)=>{
  ctx.fillStyle="#5486bd";ctx.fillRect(x,y,2,2);
  for(let j=0;j<i;j++){const [u,v]=points[j];if(Math.hypot(x-u,y-v)<95){ctx.strokeStyle="#639bd366";ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()}}
 });
 if(!paused){tick++;frame=requestAnimationFrame(paint)}
}
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;cancelAnimationFrame(frame);paint()}


function setMotion(){
 document.body.classList.toggle("paused",paused);motion.textContent=paused?"开启动效":"暂停动效";
 
 resize();
}
motion.onclick=()=>{paused=!paused;setMotion()};
motionQuery.onchange=e=>{paused=e.matches;setMotion()};
setMotion();addEventListener("resize",resize);
document.addEventListener("pointermove",e=>{
 if(paused||e.pointerType!=="mouse")return;
 canvas.style.setProperty("--px",100*e.clientX/innerWidth+"%");canvas.style.setProperty("--py",100*e.clientY/innerHeight+"%");
 const card=e.target.closest("article,.guide button");
 if(card){const box=card.getBoundingClientRect(),angle=8*((e.clientX-box.left)/box.width-.5);card.style.transform="perspective(600px) rotateY("+angle+"deg)";card.style.setProperty("--turn",angle*4+"deg");card.onpointerleave=()=>{card.style.transform="";card.style.removeProperty("--turn")}}
});
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add("appear");observer.unobserve(target)}}));
document.querySelectorAll("section h3,section li,section>p").forEach(el=>observer.observe(el));
function route(){
 const target=document.getElementById(location.hash.slice(1));
 if(target)target.scrollIntoView({behavior:paused?"instant":"smooth"});
}
addEventListener("hashchange",route);
if(location.hash)requestAnimationFrame(route);
function progress(){readProgress.style.transform="scaleX("+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+")"}
addEventListener("scroll",progress,{passive:true});addEventListener("resize",progress);progress();
