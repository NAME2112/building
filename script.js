(()=>{
const $=s=>document.querySelector(s),arts=[...document.querySelectorAll('article')],nav=$('nav'),menu=$('#menu');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)};
// optional interior photos: a section appears only if its image exists
document.querySelectorAll('.extra img').forEach(i=>{i.onload=()=>i.parentElement.hidden=false;i.src=i.dataset.src});
const K=arts.map(a=>a.dataset.f.split(' ').map(Number)),night=arts.findIndex(a=>a.id==='night');
const intro={z:1},mouse={x:0,y:0};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function draw(){
  const y=clamp(-$('#film').getBoundingClientRect().top/arts[0].offsetHeight,0,K.length-1);
  const i=Math.min(K.length-2,y|0);let t=y-i;t=reduce?Math.round(t):t*t*(3-2*t);
  const [x,v,s]=K[i].map((n,j)=>n+(K[i+1][j]-n)*t);
  const W=$('#view').clientWidth,H=$('#view').clientHeight,tall=W/H<=.75,R=tall?752/1370:2436/1370;
  const w=Math.max(W,H*R),h=w/R,c=$('#cam'),z=s*intro.z;
  const X=tall?x:(842+x*752)/2436;
  c.style.width=w+'px';c.style.height=h+'px';
  const tx=clamp(W/2-X*w*z+mouse.x,W-w*z,0),ty=clamp(H/2-v*h*z+mouse.y,H-h*z,0);
  c.style.transform=`translate(${tx}px,${ty}px) scale(${z})`;
  $('#night').style.opacity=clamp(y-night+1);
  $('#bar').style.transform=`scaleX(${clamp(scrollY/(document.documentElement.scrollHeight-innerHeight))})`;
}
if(window.gsap&&window.ScrollTrigger&&!reduce){
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.create({start:0,end:'max',onUpdate:draw});
  gsap.from('#cam',{filter:'brightness(0)',duration:2.4,ease:'power2.inOut'});
  gsap.to(intro,{z:1.05,duration:7,ease:'sine.out',onUpdate:draw});
  gsap.from('#home>*',{opacity:0,y:30,filter:'blur(8px)',duration:1.2,delay:1.4,stagger:.25});
  if(matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>{gsap.to(mouse,{x:(.5-e.clientX/innerWidth)*18,y:(.5-e.clientY/innerHeight)*12,duration:1,overwrite:true,onUpdate:draw})});
}else addEventListener('scroll',draw,{passive:true});
addEventListener('resize',draw);draw();
})();
