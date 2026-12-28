// Birthday sprinkles: lightweight canvas animation, paused in background tabs.
const canvas=document.getElementById('sprinkles');
const ctx=canvas.getContext('2d');
let flakes=[],raf=0,w=0,h=0,dpr=1;
const palette=['#d6b778','#f0eadf','#aab8d0','#d98d83'];
function makeFlake(initial=false){return{x:Math.random()*innerWidth,y:initial?Math.random()*innerHeight:-16,size:2+Math.random()*3,speed:.45+Math.random()*1.15,drift:-.35+Math.random()*.7,rot:Math.random()*6.28,spin:-.025+Math.random()*.05,color:palette[Math.floor(Math.random()*palette.length)],dash:Math.random()>.45}}
function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);flakes=Array.from({length:Math.min(52,Math.floor(w/8))},()=>makeFlake(true))}
function draw(){ctx.clearRect(0,0,w,h);for(const f of flakes){f.y+=f.speed;f.x+=f.drift;f.rot+=f.spin;ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.rot);ctx.fillStyle=f.color;ctx.globalAlpha=.72;if(f.dash)ctx.fillRect(-f.size*1.3,-1,f.size*2.6,2);else{ctx.beginPath();ctx.arc(0,0,f.size*.6,0,Math.PI*2);ctx.fill()}ctx.restore();if(f.y>h+20||f.x<-20||f.x>w+20)Object.assign(f,makeFlake())}raf=requestAnimationFrame(draw)}
resize();draw();addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else draw()});

// Smooth in-page navigation. Native scrolling remains in control for reliable touch behavior.
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',e=>{const target=document.querySelector(link.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}}));

// Scroll-triggered memory cards; each card is observed independently to avoid skipped animations on fast swipes.
const treeCards=[...document.querySelectorAll('.tree-memory')];
if('IntersectionObserver'in window){const observer=new IntersectionObserver((entries,obs)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target)}})},{threshold:.08,rootMargin:'0px 0px -5% 0px'});treeCards.forEach((card,i)=>{card.style.transitionDelay=`${(i%2)*100}ms`;observer.observe(card)})}else treeCards.forEach(card=>card.classList.add('is-visible'));

// Photo lightbox for the regular memory tree only.
const cards=[...document.querySelectorAll('.tree-memory')],lightbox=document.getElementById('lightbox'),lbImg=document.getElementById('lightboxImage'),lbCaption=document.getElementById('lightboxCaption');
let active=0;
function showPhoto(i){active=(i+cards.length)%cards.length;const c=cards[active],img=c.querySelector('img');lbImg.src=c.dataset.full;lbImg.alt=img.alt;lbCaption.textContent=c.dataset.caption;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.classList.add('modal-open')}
function closePhoto(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open')}
cards.forEach((c,i)=>c.addEventListener('click',()=>showPhoto(i)));
document.querySelector('.lightbox-close').addEventListener('click',closePhoto);
document.querySelector('.lightbox-prev').addEventListener('click',()=>showPhoto(active-1));
document.querySelector('.lightbox-next').addEventListener('click',()=>showPhoto(active+1));
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closePhoto()});

// Birthday cat council.
const verdicts=["The cats have decided: main character energy. Unfortunately. 😼","One cat fainted. Another said 'bro really posted this?' 😹","Fit check: approved. Personality check: still under review. 🐈","The council requests snacks before releasing its full report.","Breaking news: local man causes three cats to become haters.","They said you're iconic. Then they knocked a glass off the table.","Verdict: 10/10 birthday legend. 0/10 at keeping cats off the table."];
document.getElementById('catVerdict').addEventListener('click',()=>{document.getElementById('catVerdictText').textContent=verdicts[Math.floor(Math.random()*verdicts.length)]});

// Inline gift reveal: image first, then escalating taps, then the user-initiated audio.
const openGift=document.getElementById('openGift'),giftReveal=document.getElementById('giftReveal'),tapGift=document.getElementById('tapGift'),tapInstruction=document.getElementById('tapInstruction');
const secondSpecial=document.getElementById('secondSpecial'),audio=document.getElementById('prankAudio'),replay=document.getElementById('replayAudio'),audioNote=document.getElementById('audioNote');
let tapStage=0;
openGift.addEventListener('click',()=>{
  giftReveal.classList.add('is-open');giftReveal.setAttribute('aria-hidden','false');
  openGift.disabled=true;openGift.classList.add('opened');
  giftReveal.scrollIntoView({behavior:'smooth',block:'center'});
});
tapGift.addEventListener('click',()=>{
  tapStage++;
  if(tapStage===1){tapInstruction.textContent='I TOLD YOU TO TAP!! 😭';tapGift.textContent='TAP IT! 👆';}
  else if(tapStage===2){tapInstruction.textContent='TAP ITTTT!!! 😭😭';tapGift.textContent='ONE MORE TAP. DO IT.';}
  else if(tapStage>=3){
    tapInstruction.textContent='WHAT ARE YOU DOING? CRACK THE PHOTO 😂';
    tapGift.textContent='CRACK ITTT 💥';
    secondSpecial.classList.add('is-open');secondSpecial.setAttribute('aria-hidden','false');
    if(tapStage===3)startPrankAudio();
    replay.hidden=false;
    tapGift.disabled=true;
    secondSpecial.scrollIntoView({behavior:'smooth',block:'center'});
  }
});
function startPrankAudio(){
  audio.currentTime=0;
  audio.play().then(()=>{audioNote.textContent='🎶 Sound on. You asked for this.'}).catch(()=>{audioNote.textContent='Your browser blocked playback. Tap “Replay the surprise audio” to start it.';replay.hidden=false});
}
replay.addEventListener('click',startPrankAudio);
