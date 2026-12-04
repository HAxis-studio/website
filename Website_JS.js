const optimizedImages = {"assets/portfolio/MH/MH_1.png":"assets/portfolio-optimized/MH/MH_1.jpg","assets/portfolio/G/G_2.png":"assets/portfolio-optimized/G/G_2.jpg","assets/portfolio/MH/MH_2.png":"assets/portfolio-optimized/MH/MH_2.jpg","assets/portfolio/G/G_1.png":"assets/portfolio-optimized/G/G_1.jpg","assets/portfolio/MH/MH_0.png":"assets/portfolio-optimized/MH/MH_0.jpg","assets/portfolio/G/G_3.png":"assets/portfolio-optimized/G/G_3.jpg"};
const imageFiles = ["assets/portfolio/EN/EN_0.jpg","assets/portfolio/EN/EN_1.jpg","assets/portfolio/EN/EN_10.jpg","assets/portfolio/EN/EN_11.jpg","assets/portfolio/EN/EN_12.jpg","assets/portfolio/EN/EN_13.jpg","assets/portfolio/EN/EN_14.jpg","assets/portfolio/EN/EN_15.jpg","assets/portfolio/EN/EN_16.png","assets/portfolio/EN/EN_17.png","assets/portfolio/EN/EN_18.png","assets/portfolio/EN/EN_19.png","assets/portfolio/EN/EN_2.jpg","assets/portfolio/EN/EN_20.jpg","assets/portfolio/EN/EN_21.png","assets/portfolio/EN/EN_22.png","assets/portfolio/EN/EN_3.jpg","assets/portfolio/EN/EN_4.jpg","assets/portfolio/EN/EN_5.jpg","assets/portfolio/EN/EN_6.jpg","assets/portfolio/EN/EN_7.jpg","assets/portfolio/EN/EN_8.jpg","assets/portfolio/EN/EN_9.jpg","assets/portfolio/G/G_1.png","assets/portfolio/G/G_2.png","assets/portfolio/G/G_3.png","assets/portfolio/MH/MH_0.png","assets/portfolio/MH/MH_1.png","assets/portfolio/MH/MH_10.jpg","assets/portfolio/MH/MH_11.png","assets/portfolio/MH/MH_12.png","assets/portfolio/MH/MH_2.png","assets/portfolio/MH/MH_3.jpg","assets/portfolio/MH/MH_4.jpg","assets/portfolio/MH/MH_5.jpg","assets/portfolio/MH/MH_6.png","assets/portfolio/MH/MH_7.png","assets/portfolio/MH/MH_8.png","assets/portfolio/MH/MH_9.png","assets/portfolio/RC/RC_1.jpg","assets/portfolio/RC/RC_10.jpg","assets/portfolio/RC/RC_11.jpg","assets/portfolio/RC/RC_12.jpg","assets/portfolio/RC/RC_13.jpg","assets/portfolio/RC/RC_14.jpg","assets/portfolio/RC/RC_15.jpg","assets/portfolio/RC/RC_2.jpg","assets/portfolio/RC/RC_3.jpg","assets/portfolio/RC/RC_4.jpg","assets/portfolio/RC/RC_5.jpg","assets/portfolio/RC/RC_6.jpg","assets/portfolio/RC/RC_7.jpg","assets/portfolio/RC/RC_8.jpg","assets/portfolio/RC/RC_9.jpg"];
const track=document.querySelector('.carousel__track'), dots=document.querySelector('.carousel__dots'), countLabel=document.getElementById('carousel-count'), caption=document.querySelector('.carousel__caption');
let activeIndex=0;
const slides=imageFiles.map((src,index)=>{
 const slide=document.createElement('div'); slide.className='carousel__slide'; slide.setAttribute('role','group'); slide.setAttribute('aria-roledescription','slide'); slide.setAttribute('aria-label',(index+1)+' of '+imageFiles.length);
 const image=document.createElement('img'); image.src=optimizedImages[src]||src; image.alt='H-Axis portfolio image '+(index+1)+': '+src.split('/').pop(); image.loading='lazy'; image.decoding='async'; image.draggable=false;
 image.addEventListener('pointerup',event=>{if(event.pointerType==='touch')image.classList.toggle('color-on');});
 slide.appendChild(image); track.appendChild(slide);
 const dot=document.createElement('button'); dot.type='button'; dot.className='carousel__dot'; dot.setAttribute('aria-label','Show image '+(index+1)); dot.addEventListener('click',()=>showSlide(index)); dots.appendChild(dot);
 return slide;
});
countLabel.textContent=imageFiles.length+' Images';
function showSlide(index){
 activeIndex=(index+slides.length)%slides.length; track.style.transform='translateX(-'+(activeIndex*100)+'%)';
 slides.forEach((slide,i)=>{slide.setAttribute('aria-hidden',String(i!==activeIndex));if(i!==activeIndex)slide.querySelector('img').classList.remove('color-on');});
 dots.querySelectorAll('.carousel__dot').forEach((dot,i)=>{dot.classList.toggle('active',i===activeIndex);dot.setAttribute('aria-current',i===activeIndex?'true':'false');});
 caption.textContent=(activeIndex+1)+' / '+slides.length+' — '+imageFiles[activeIndex].split('/').pop();
}
function moveSlide(amount){showSlide(activeIndex+amount);}
document.querySelector('.carousel__prev').addEventListener('click',()=>moveSlide(-1));
document.querySelector('.carousel__next').addEventListener('click',()=>moveSlide(1));
const viewport=document.querySelector('.carousel__viewport');
viewport.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();moveSlide(event.key==='ArrowRight'?1:-1);}});
let touchStartX=null;
viewport.addEventListener('touchstart',event=>{touchStartX=event.changedTouches[0].clientX;},{passive:true});
viewport.addEventListener('touchend',event=>{if(touchStartX===null)return;const delta=event.changedTouches[0].clientX-touchStartX;if(Math.abs(delta)>45)moveSlide(delta<0?1:-1);touchStartX=null;},{passive:true});
showSlide(0);
document.querySelectorAll('.footer-link.placeholder').forEach(link=>link.addEventListener('click',event=>event.preventDefault()));
const serviceData=[
{name:'Game Environment',desc:'Detailed worlds built for play',deliverable:'A fantastic, production-ready game space',detail:'We create a best-looking environment with purposeful layout, custom materials, lighting, and optimized Unreal Engine assets ready to drop into your project.',steps:['Pre-production — define references, scope, and performance targets (estimate: 1–2 weeks).','Production — build the environment, materials, lighting, and set dressing (estimate: 3–6 weeks).','Testing — review scale, navigation, visuals, and frame-rate on target devices (estimate: 1 week).','Delivery — organize assets and hand over the Unreal project with setup notes (estimate: 2–3 days).']},
{name:'Game Optimization',desc:'Smoother play on more devices',deliverable:'A faster, optimized Unreal project',detail:'An Unreal specialist profiles your game, finds the real bottlenecks, then tunes assets and settings for smoother play while protecting visual quality.',steps:['Pre-production — agree target devices, frame-rate, and profiling build (estimate: 1 week).','Production — optimize the highest-impact assets, rendering, and Blueprints (estimate: 1–3 weeks).','Testing — compare captures and performance across target hardware (estimate: 1–2 weeks).','Delivery — provide the optimized build, change notes, and profiling summary (estimate: 2–3 days).']},
{name:'Custom MetaHumans',desc:'Distinct characters, ready for action',deliverable:'A fantastic, game-ready digital human',detail:'We shape a best-looking MetaHuman to your brief, then prepare its materials, rig, and Unreal setup with practical performance in mind.',steps:['Pre-production — align on character references, likeness, and technical needs (estimate: 1 week).','Production — create the character, fit details, and prepare the Unreal setup (estimate: 2–4 weeks).','Testing — check expressions, deformation, materials, and target performance (estimate: 1 week).','Delivery — hand over the character files and integration notes (estimate: 2–3 days).']},
{name:'Custom Clothing',desc:'Fitted outfits with natural movement',deliverable:'Optimized clothing with a polished fit',detail:'We create fantastic custom garments, fitted to your character, with clean materials and a practical cloth setup for Unreal Engine.',steps:['Pre-production — choose outfit references, body type, and usage needs (estimate: 1 week).','Production — model, fit, texture, and prepare the garment and cloth (estimate: 2–3 weeks).','Testing — check fit, clipping, cloth response, and performance (estimate: 1 week).','Delivery — hand over organized clothing assets and setup notes (estimate: 2–3 days).']},
{name:'Custom Shaders and Materials',desc:'Signature surfaces, tuned for real time',deliverable:'Best-looking, optimized material systems',detail:'An Unreal specialist builds custom shaders and material instances that bring your art direction to life and stay optimized for real-time use.',steps:['Pre-production — define visual references, material needs, and target platforms (estimate: 1 week).','Production — build shader graphs, textures, and reusable instances (estimate: 2–4 weeks).','Testing — validate appearance, shader cost, and platform behavior (estimate: 1 week).','Delivery — provide organized materials, source graphs, and usage notes (estimate: 2–3 days).']},
{name:'Game Design',desc:'Clear mechanics and memorable play',deliverable:'A fantastic, testable gameplay foundation',detail:'We turn your idea into clear mechanics and playable flows, then tune the experience around what feels fun and what your project can deliver.',steps:['Pre-production — define players, core loop, scope, and prototype goals (estimate: 1–2 weeks).','Production — develop mechanics, levels, and Blueprint prototypes (estimate: 3–6 weeks).','Testing — playtest, gather feedback, and refine balance and clarity (estimate: 1–2 weeks).','Delivery — package the design notes, prototype, and next-step recommendations (estimate: 2–3 days).']}
];
const serviceList=document.getElementById('service-list');
serviceData.forEach((service,index)=>{
 const row=document.createElement('button'); row.type='button'; row.className='service-row'; row.dataset.svc=String(index+1); row.setAttribute('aria-expanded','false'); row.setAttribute('aria-controls','svc-'+(index+1));
 row.innerHTML='<span class="service-row__num">'+String(index+1).padStart(2,'0')+'</span><span class="service-row__name">'+service.name+'</span><span class="service-row__desc">'+service.desc+'</span><span class="service-row__arrow" aria-hidden="true">→</span>';
 const panel=document.createElement('div'); panel.className='service-panel'; panel.id='svc-'+(index+1);
 panel.innerHTML='<div class="service-panel__inner"><div class="sp-block"><span class="sp-block__label">Deliverable</span><div class="sp-block__body"><span class="sp-block__title">'+service.deliverable+'</span><p class="sp-block__text">'+service.detail+'</p></div></div><div class="sp-block"><span class="sp-block__label">Process</span><div class="sp-block__body"><span class="sp-block__title">Pre-production → Production → Testing → Delivery</span><ol class="service-steps">'+service.steps.map(step=>'<li>'+step+'</li>').join('')+'</ol></div></div><div class="sp-block"><span class="sp-block__label">Next Step</span><div class="sp-block__body"><a class="service-contact" href="#contact">Before anything else, let\'s get in touch and make something amazing.</a></div></div></div>';
 row.addEventListener('click',()=>{
  const wasOpen=row.classList.contains('open');
  document.querySelectorAll('.service-row').forEach(item=>{item.classList.remove('open');item.setAttribute('aria-expanded','false');});
  document.querySelectorAll('.service-panel').forEach(item=>item.classList.remove('open'));
  if(!wasOpen){row.classList.add('open');row.setAttribute('aria-expanded','true');panel.classList.add('open');}
 });
 serviceList.append(row,panel);
});
const dot=document.getElementById('cursor-dot'), ring=document.getElementById('cursor-ring'), hero=document.getElementById('hero');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let mouseX=0,mouseY=0,ringX=0,ringY=0;
document.addEventListener('mousemove',event=>{
 mouseX=event.clientX;mouseY=event.clientY;dot.style.left=mouseX+'px';dot.style.top=mouseY+'px';
 const bounds=hero.getBoundingClientRect();
 if(!reducedMotion&&event.clientY>=bounds.top&&event.clientY<=bounds.bottom){
  const dx=(event.clientX-(bounds.left+bounds.width/2))/bounds.width,dy=(event.clientY-(bounds.top+bounds.height/2))/bounds.height;
  hero.style.setProperty('--grid-x',(dx*8)+'px');hero.style.setProperty('--grid-y',(dy*8)+'px');
 }
});
function pointerLoop(){ringX+=(mouseX-ringX)*0.12;ringY+=(mouseY-ringY)*0.12;ring.style.left=ringX+'px';ring.style.top=ringY+'px';requestAnimationFrame(pointerLoop);}
if(!window.matchMedia('(pointer: coarse)').matches)pointerLoop();
document.querySelectorAll('a,button,.carousel__slide').forEach(element=>{
 element.addEventListener('mouseenter',()=>{ring.style.transform='translate(-50%,-50%) scale(2.2)';ring.style.borderColor='rgba(255,255,255,0.8)';dot.style.opacity='0.3';});
 element.addEventListener('mouseleave',()=>{ring.style.transform='translate(-50%,-50%) scale(1)';ring.style.borderColor='rgba(255,255,255,0.45)';dot.style.opacity='1';});
});
const revealObserver=new IntersectionObserver(entries=>{entries.forEach((entry,i)=>{if(entry.isIntersecting){setTimeout(()=>entry.target.classList.add('visible'),i*70);revealObserver.unobserve(entry.target);}});},{threshold:0.1});
document.querySelectorAll('[data-reveal]').forEach(element=>revealObserver.observe(element));
const navLinks=document.querySelectorAll('.sidebar__nav a');
const navObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));});},{threshold:0.35});
document.querySelectorAll('section[id]').forEach(section=>navObserver.observe(section));


