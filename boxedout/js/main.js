(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cube='<svg viewBox="0 0 26 28" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb070"/><stop offset="1" stop-color="#ff6900"/></linearGradient></defs><path d="M13 1 25 7.5v13L13 27 1 20.5v-13z" fill="url(#lg)"/><path d="M6 9.5 14 6v14l-8 3.5z" fill="#3a1a05"/></svg>';
const logo='<a class="logo" href="index.html" aria-label="BoxedOut home">'+cube+'<span>BoxedOut*</span></a>';
const hex='<svg class="hex" viewBox="0 0 380 440" aria-hidden="true"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6900"/><stop offset=".55" stop-color="#ffa467"/><stop offset="1" stop-color="#fff1e8"/></linearGradient></defs><path fill-rule="evenodd" fill="url(#hg)" d="M190 0 380 110v220L190 440 0 330V110zM70 150v140l190-75V80z"/></svg>';
const plat='<div class="plat"><span class="gp">&#8942; Google Podcasts</span><span class="sp"><i>&#9835;</i>Spotify</span><span class="yt"><b>&#9654;</b>YouTube</span><span class="am"><i>&#8767;</i>audiomack</span><span class="yt ym"><i>&#9654;</i>YouTube Music</span></div>';
const page=document.body.dataset.page;
const link=(h,t,k)=>'<li><a href="'+h+'"'+(page===k?' aria-current="page"':'')+'>'+t+'</a></li>';
document.body.insertAdjacentHTML('afterbegin','<header class="nav">'+logo+'<nav aria-label="Primary"><ul>'+link('about.html','About','about')+link('index.html#topics','Episodes','')+link('submit-topic.html','Share Ideas','submit')+link('contact.html','Contact Us','contact')+'</ul></nav><a class="pill" href="index.html#join">Join Waitlist</a></header>');
$$('[data-platforms]').forEach(e=>e.innerHTML=plat);
$$('[data-hex]').forEach(e=>e.insertAdjacentHTML('beforeend',hex));
$$('[data-footer]').forEach(e=>e.outerHTML='<footer><div class="fgrid"><div class="fcol">'+logo+'<hr style="position:absolute;left:0;right:0;top:'+'calc(146*var(--u))'+'"><div class="contact-list">&#9679; Lagos, Nigeria<br>&#9990; (+1) 123 456 7893<br>&#9993; hello@boxedout.fm</div></div><div class="fcol"><ul><li><a href="about.html">About</a></li><li><a href="index.html#topics">Services</a></li><li><a href="index.html#topics">Projects</a></li><li><a href="contact.html">Contact</a></li></ul><div class="cp">&copy; 2023 Brand, Inc. &bull; Privacy &bull; Terms</div></div><div class="ctaf"><p>Would like to talk about your future project?</p><a class="pill" href="contact.html">Get in Touch</a><div class="soc" aria-label="Social"><span>f</span><span>in</span><span>&#9654;</span><span>&#9711;</span></div></div></div>'+hex+'</footer>');
// 3D box: tilt on pointer, lid opens with scroll, topics fall out and float while the section is in view
const box=$('.box'),unpack=$('.unpack');
if(box&&unpack){
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const pills=$$('.pills>*',unpack);
 pills.forEach((p,i)=>{p.style.setProperty('--d',(i*0.09+Math.random()*0.15).toFixed(2)+'s');
  p.style.setProperty('--fd',(3.2+Math.random()*2.4).toFixed(2)+'s');
  p.style.setProperty('--fa',(7+Math.random()*7).toFixed(1));
  p.style.setProperty('--fx',(Math.random()*8-4).toFixed(1))});
 let rx=-18,ry=-28,settleT;
 const set=()=>box.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)';set();
 if(!reduce)addEventListener('pointermove',e=>{ry=-28+(e.clientX/innerWidth-.5)*40;rx=-18+(e.clientY/innerHeight-.5)*-20;set()});
 const update=()=>{
  const r=unpack.getBoundingClientRect(),u=innerWidth<=760?innerWidth/620:Math.min(innerWidth,1440)/1440;
  const boxY=r.top+160*u;                       // box mouth position on screen
  const p=reduce?1:Math.min(1,Math.max(0,(innerHeight*.9-boxY)/(innerHeight*.45)));
  box.style.setProperty('--open',p.toFixed(3));
  const passed=r.bottom<0;
  if(!unpack.classList.contains('go')&&p>=.8&&!passed){
   unpack.classList.add('go');clearTimeout(settleT);settleT=setTimeout(()=>unpack.classList.add('settled'),reduce?0:3200);
  }else if(unpack.classList.contains('go')&&(p<.4||passed)){
   unpack.classList.remove('go','settled');clearTimeout(settleT);
  }
 };
 let tick=false;
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;update()})}},{passive:true});
 addEventListener('resize',update);update();
}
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
