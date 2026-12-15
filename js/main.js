(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cube='<svg viewBox="0 0 26 28" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb070"/><stop offset="1" stop-color="#ff6900"/></linearGradient></defs><path d="M13 1 25 7.5v13L13 27 1 20.5v-13z" fill="url(#lg)"/><path d="M6 9.5 14 6v14l-8 3.5z" fill="#3a1a05"/></svg>';
const logo='<a class="logo" href="index.html" aria-label="BoxedOut home">'+cube+'<span>BoxedOut*</span></a>';
const hex='<svg class="hex" viewBox="0 0 380 440" aria-hidden="true"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6900"/><stop offset=".55" stop-color="#ffa467"/><stop offset="1" stop-color="#fff1e8"/></linearGradient></defs><path fill-rule="evenodd" fill="url(#hg)" d="M190 0 380 110v220L190 440 0 330V110zM70 150v140l190-75V80z"/></svg>';
const plat='<div class="plat"><span class="gp">&#8942; Google Podcasts</span><span class="sp"><i>&#9835;</i>Spotify</span><span class="yt"><b>&#9654;</b>YouTube</span><span class="am"><i>&#8767;</i>audiomack</span><span class="yt ym"><i>&#9654;</i>YouTube Music</span></div>';
const page=document.body.dataset.page;
const link=(h,t,k)=>'<li><a href="'+h+'"'+(page===k?' aria-current="page"':'')+'>'+t+'</a></li>';
document.body.insertAdjacentHTML('afterbegin','<header class="nav">'+logo+'<nav aria-label="Primary"><ul>'+link('about.html','About','about')+link('index.html#topics','Episodes','')+link('submit-topic.html','Share Ideas','submit')+link('contact.html','Contact Us','contact')+'</ul></nav><a class="pill" href="index.html#join">Join Waitlist</a><button class="burger" type="button" aria-label="Open menu" aria-expanded="false"><span></span></button></header>');
const navEl=$('.nav'),bur=$('.burger',navEl);
bur.addEventListener('click',()=>{const o=navEl.classList.toggle('open');bur.setAttribute('aria-expanded',o);bur.setAttribute('aria-label',o?'Close menu':'Open menu')});
$$('.nav nav a').forEach(a=>a.addEventListener('click',()=>{navEl.classList.remove('open');bur.setAttribute('aria-expanded',false)}));
$$('[data-platforms]').forEach(e=>e.innerHTML=plat);
$$('[data-hex]').forEach(e=>e.insertAdjacentHTML('beforeend',hex));
$$('[data-footer]').forEach(e=>e.outerHTML='<footer><div class="fgrid"><div class="fcol">'+logo+'<hr style="position:absolute;left:0;right:0;top:'+'calc(146*var(--u))'+'"><div class="contact-list">&#9679; Lagos, Nigeria<br>&#9990; (+1) 123 456 7893<br>&#9993; hello@boxedout.fm</div></div><div class="fcol"><ul><li><a href="about.html">About</a></li><li><a href="index.html#topics">Services</a></li><li><a href="index.html#topics">Projects</a></li><li><a href="contact.html">Contact</a></li></ul><div class="cp">&copy; 2023 Brand, Inc. &bull; Privacy &bull; Terms</div></div><div class="ctaf"><p>Would like to talk about your future project?</p><a class="pill" href="contact.html">Get in Touch</a><div class="soc" aria-label="Social"><span>f</span><span>in</span><span>&#9654;</span><span>&#9711;</span></div></div></div>'+hex+'</footer>');
// ---- hero scene: upside-down box drops in, topics fall out, pointer pushes them around ----
(function(){
 const unpack=$('.unpack'),stage=$('#stage');if(!unpack||!stage)return;
 const back=$('#back'),front=$('#front'),host=$('#pills'),copy=$('#copy'),
  lf=$('#lf'),rf=$('#rf'),ff=$('#ff'),bb=$('#boxBack'),bf=$('#boxFront');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const tile='<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M15 3l11 6v12l-11 6-11-6V9z" fill="#fff"/><path d="M15 3v12M4 9l11 6 11-6" stroke="#7d3a0e" stroke-width="1.6" fill="none"/></svg>';
 // [text, colour, w, h, final x, final y, final rotation]
 const LAY={
  d:{w:716,h:420,cx:383,k:.64,y0:12,top:34,copyTop:150,copyW:716,fs:18,items:[
   ['Politics','o',124,44,108,337,0],['Religion','b',130,38,135,378,0],['Dating','w',126,42,260,376,16],['Society','b',130,42,328,342,57],
   ['Comedy','w',130,42,377,288,17],['Sports','o',114,42,508,282,-1],['True Crime','b',146,44,485,331,-8],['Music','w',118,40,440,382,0],
   ['','b c',42,42,611,293,0],['','o c',42,42,656,293,0],['Adulthood','o',124,42,629,336,0],['','w c',42,42,698,295,0],['Tech','w',106,40,592,377,-5],['','t',56,56,198,310,0]]},
  m:{w:380,h:440,cx:190,k:.62,y0:11,top:22,copyTop:84,copyW:330,fs:16,items:[
   ['Politics','o',124,44,72,255,0],['Comedy','w',130,42,205,252,10],['Tech','w',106,40,322,256,-4],
   ['Religion','b',130,38,70,305,0],['Society','b',130,42,196,303,-8],['Sports','o',114,42,310,306,3],
   ['True Crime','b',146,44,88,356,-6],['Dating','w',126,42,228,354,10],['','b c',42,42,312,352,0],['','o c',42,42,356,352,0],
   ['Music','w',118,40,70,406,0],['Adulthood','o',124,42,200,404,0],['','t',56,56,300,402,0],['','w c',42,42,351,405,0]]}
 };
 const g=0.0018,cl=v=>v<0?0:v>1?1:v;
 const ob=t=>{const c1=1.9,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
 const Lc=[[192,24],[214,30],[214,106],[190,98]],Lo=[[192,24],[214,30],[128,98],[40,66]];
 const Fc=[[200,32],[600,32],[596,120],[204,120]],Fo=[[190,34],[610,34],[672,92],[128,92]];
 const mix=(a,b,u)=>a.map((p,i)=>[p[0]+(b[i][0]-p[0])*u,p[1]+(b[i][1]-p[1])*u]);
 const str=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
 let L,s=1,P=[],t0=0,played=false,visible=false,raf=0,last=0;
 const ptr={on:false,cx:0,cy:0,x:0,y:0,vx:0,vy:0,tap:false,init:false};
 function build(){
  const W=document.documentElement.clientWidth,mob=W<640;L=mob?LAY.m:LAY.d;
  const u=mob?W/620:Math.min(W,1440)/1440;
  s=mob?Math.min(W/L.w,1.4):Math.min(W,1440)/780;
  const ov=160*u,top=ov+L.top*s;
  unpack.style.marginTop=-ov+'px';unpack.style.height=(top+L.h*s)+'px';
  Object.assign(stage.style,{width:L.w+'px',height:L.h+'px',top:top+'px',transform:'scale('+s+') translateX('+(-L.cx)+'px)'});
  [back,front].forEach(v=>v.setAttribute('viewBox','0 0 '+L.w+' '+L.h));
  copy.style.top=L.copyTop+'px';copy.style.width=L.copyW+'px';copy.style.fontSize=L.fs+'px';
  host.textContent='';
  P=L.items.map((d,i)=>{
   const e=document.createElement('div');e.className='tp '+d[1];e.style.width=d[2]+'px';e.style.height=d[3]+'px';
   if(d[0]){e.textContent=d[0];e.setAttribute('role','listitem')}else{e.setAttribute('aria-hidden','true');if(d[1]==='t')e.innerHTML=tile}
   host.appendChild(e);
   const sd=Math.abs((Math.sin(i*91.7)*10000)%1);
   const p={e,w:d[2],h:d[3],fx:d[4],fy:d[5],fr:d[6],x0:L.cx+(d[4]-L.cx)*.25+(sd-.5)*24,y0:L.y0,r0:(i%2?1:-1)*(120+sd*160),s:1100+i*190,
    ox:0,oy:0,vx:0,vy:0,or:0,vr:0,sc:1,idle:i*1.9};
   p.T=Math.sqrt(2*(p.fy-p.y0)/g);const v=g*p.T,vb=v*.32,vb2=vb*.4;p.tb=2*vb/g;p.tb2=2*vb2/g;p.vb=vb;p.vb2=vb2;p.land=p.T+p.tb+p.tb2;
   return p});
 }
 function fall(p,t){
  let x,y,r;
  if(t<p.T){y=p.y0+.5*g*t*t;const u=t/p.T;x=p.x0+(p.fx-p.x0)*u;r=p.r0+(p.fr-p.r0)*(u*u*.6+u*.4)}
  else{x=p.fx;const tt=t-p.T;
   if(tt<p.tb){const a=tt-p.tb/2;y=p.fy-(p.vb*p.vb/(2*g)-.5*g*a*a)}
   else if(tt<p.tb+p.tb2){const a=tt-p.tb-p.tb2/2;y=p.fy-(p.vb2*p.vb2/(2*g)-.5*g*a*a)}
   else y=p.fy;
   r=p.fr+Math.sin(tt*.02)*Math.exp(-tt*.006)*4}
  return [x,y,r];
 }
 function hide(){back.style.opacity=front.style.opacity=0;copy.style.opacity=0;P.forEach(p=>{p.e.style.opacity=0;p.ox=p.oy=p.vx=p.vy=p.or=p.vr=0})}
 function render(t,now,dt){
  const k=L.k;
  const u=cl(t/950),by=-330+330*ob(u);let rot=t>950?Math.sin((t-950)*.004)*1.6*Math.exp(-(t-950)*.0004):0;
  const shake=(t>1100&&t<3600)?Math.sin(t*.09)*.9:0;
  const tr='translate('+(L.cx-400*k).toFixed(1)+',0) scale('+k+') translate(0,'+by.toFixed(1)+') rotate('+(rot+shake).toFixed(2)+' 400 -150)';
  bb.setAttribute('transform',tr);bf.setAttribute('transform',tr);back.style.opacity=front.style.opacity=cl(t/120);
  const o=ob(cl((t-800)/500));
  lf.setAttribute('points',str(mix(Lc,Lo,o)));rf.setAttribute('points',str(mix(Lc,Lo,o).map(p=>[800-p[0],p[1]])));ff.setAttribute('points',str(mix(Fc,Fo,o)));
  copy.style.opacity=cl((t-3500)/700);
  // pointer in stage units
  let px=0,py=0;
  if(ptr.on){const R=stage.getBoundingClientRect();px=(ptr.cx-R.left)/s;py=(ptr.cy-R.top)/s;
   if(ptr.init){ptr.vx=ptr.vx*.65+(px-ptr.x)*.35;ptr.vy=ptr.vy*.65+(py-ptr.y)*.35}else{ptr.vx=ptr.vy=0;ptr.init=true}
   ptr.x=px;ptr.y=py}
  P.forEach(p=>{
   const tt=t-p.s,e=p.e;if(tt<0){e.style.opacity=0;return}
   const q=fall(p,tt);let x=q[0],y=q[1],r=q[2];
   if(tt>=p.land&&!reduce){
    let hot=0;
    if(ptr.on){
     const cx=p.fx+p.ox,cy=p.fy+p.oy,a=-(p.fr+p.or)*Math.PI/180,c=Math.cos(a),sn=Math.sin(a);
     const dx=px-cx,dy=py-cy,lx=dx*c-dy*sn,ly=dx*sn+dy*c,half=Math.max(0,p.w/2-p.h/2);
     const d=Math.hypot(lx-Math.max(-half,Math.min(half,lx)),ly)-p.h/2,RR=30;
     if(d<RR){
      hot=1-Math.max(d,0)/RR;
      let ax=cx-px,ay=cy-py;const m=Math.hypot(ax,ay)||1;ax/=m;ay/=m;
      const f=(.9*hot*hot+(ptr.tap?3.2:0))*dt;
      p.vx+=ax*f*1.5+ptr.vx*.16*hot*dt;p.vy+=ay*f*1.5+ptr.vy*.16*hot*dt;
      p.vr+=(-((px-cx)*ptr.vy-(py-cy)*ptr.vx)*.0035*hot+(ptr.tap?(ax>0?1:-1)*5:0))*dt;
     }
    }
    p.vx+=(-p.ox*.016-p.vx*.07)*dt;p.vy+=(-p.oy*.016-p.vy*.07)*dt;p.vr+=(-p.or*.02-p.vr*.08)*dt;
    p.ox=Math.max(-160,Math.min(160,p.ox+p.vx*dt));p.oy=Math.max(-160,Math.min(160,p.oy+p.vy*dt));p.or+=p.vr*dt;
    p.sc+=((1+.1*hot)-p.sc)*Math.min(1,.2*dt);
    x+=p.ox;y+=p.oy+Math.sin(now*.0016+p.idle)*1.7;r+=p.or;
   }
   e.style.opacity=Math.min(1,tt/60);
   e.style.transform='translate('+(x-p.w/2).toFixed(1)+'px,'+(y-p.h/2).toFixed(1)+'px) rotate('+r.toFixed(1)+'deg) scale('+p.sc.toFixed(3)+')';
  });
  ptr.tap=false;
 }
 function frame(now){
  raf=0;if(!visible)return;
  const dt=Math.min(2.5,last?(now-last)/16.67:1);last=now;
  render(played?now-t0:-1,now,dt);
  raf=requestAnimationFrame(frame);
 }
 function check(){
  const r=unpack.getBoundingClientRect(),vh=innerHeight;
  visible=r.bottom>-vh*.3&&r.top<vh*1.2;
  if(!played&&r.top<vh*.55&&r.bottom>0){played=true;t0=performance.now()}
  if(played&&(r.top>vh*1.15||r.bottom<-vh*.3)){played=false;hide()}
  if(visible&&!raf&&!reduce){last=0;raf=requestAnimationFrame(frame)}
 }
 build();hide();
 if(reduce){played=true;t0=-1e6;render(1e6,0,1);back.style.opacity=front.style.opacity=1;
  addEventListener('resize',()=>{build();render(1e6,0,1)})}
 else{
  let tk=0;const sched=()=>{if(!tk)tk=requestAnimationFrame(()=>{tk=0;check()})};
  addEventListener('scroll',sched,{passive:true});
  addEventListener('resize',()=>{build();if(!played)hide();sched()});
  addEventListener('pointermove',e=>{ptr.on=true;ptr.cx=e.clientX;ptr.cy=e.clientY},{passive:true});
  addEventListener('pointerdown',e=>{ptr.on=true;ptr.cx=e.clientX;ptr.cy=e.clientY;ptr.tap=true;ptr.init=false},{passive:true});
  addEventListener('pointerup',e=>{if(e.pointerType!=='mouse'){ptr.on=false;ptr.init=false}},{passive:true});
  addEventListener('pointercancel',()=>{ptr.on=false;ptr.init=false});
  document.addEventListener('pointerleave',()=>{ptr.on=false;ptr.init=false});
  check();
 }
})();
// marquee: duplicate content for seamless loop
$$('.row').forEach(r=>r.innerHTML=r.innerHTML+r.innerHTML);
// voices arrow scrolls the cards
const ar=$('.arrow'),cards=$('.cards');
if(ar&&cards)ar.onclick=()=>cards.scrollBy({left:cards.clientWidth*.6,behavior:'smooth'});
// forms
$$('form').forEach(f=>f.addEventListener('submit',e=>{
 e.preventDefault();let bad=false;
 $$('[required]',f).forEach(i=>{const m=i.closest('div').querySelector('.err');const v=i.value.trim();let t='';
  if(!v)t='This field is required.';else if(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(v))t='Enter a valid email, like name@example.com.';
  i.setAttribute('aria-invalid',!!t);if(m)m.textContent=t;if(t)bad=true});
 if(bad)return;
 const ok=f.parentElement.querySelector('.ok');if(ok)ok.style.display='block';f.reset();
 setTimeout(()=>{if(ok)ok.style.display='none'},4500);
}));
})();
