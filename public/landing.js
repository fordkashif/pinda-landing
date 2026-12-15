{
const N={c:'/img/n-cashew1.webp',r:'/img/n-rcashew.webp',p:'/img/n-rpeanut.webp'};
const nuts={
wordNuts:[['r',62,18,200,15],['c',80,46,240,-15],['p',66,72,160,30],['c',92,12,110,20]],
promiseNuts:[]
};
const all=[];
for(const id in nuts){const box=document.getElementById(id);box.innerHTML=nuts[id].map(([t,x,y,w,r],i)=>`<div class="nut${x>22&&x<78?' mid':''}" data-depth="${(w/200).toFixed(2)}" style="left:${x}%;top:${y}%;width:clamp(${Math.round(w*.4)}px,${(w/16).toFixed(1)}vw,${Math.round(w*.8)}px);--r:${r}deg;--d:${4+i%3}s;--o:-${i*0.7}s;margin-left:-${Math.round(w/2)}px"><img src="${N[t]}" alt=""></div>`).join('');all.push(...box.children)}
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{threshold:.15});
document.querySelectorAll('.rise').forEach((el,i)=>{if(!el.style.transitionDelay&&el.closest('.hero'))el.style.transitionDelay=(0.15+i*0.12)+'s';io.observe(el)});
const nio=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){[...e.target.querySelectorAll('.nut')].forEach((n,i)=>{n.style.animationDelay=(i*0.09)+'s';n.classList.add('pop')});nio.unobserve(e.target)}},{threshold:.1});
['wordNuts','promiseNuts'].forEach(id=>nio.observe(document.getElementById(id).parentElement));

const hl=document.getElementById('hl');
hl.querySelectorAll('.w').forEach(w=>{w.innerHTML=[...w.textContent].map(ch=>ch===' '?' ':`<span class="ch">${ch}</span>`).join('')});
hl.querySelectorAll('.ch').forEach((c,i)=>c.style.animationDelay=(0.35+i*0.045)+'s');
requestAnimationFrame(()=>hl.classList.add('go'));
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const imgs=Object.values(N).map(u=>{const i=new Image();i.src=u;return i});
function pile(cv,host,start){
 const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,B=[],run=false,px=-999,py=-999,last=0;
 const size=()=>{dpr=Math.min(devicePixelRatio||1,2);W=host.clientWidth;H=host.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};
 const R=()=>Math.max(18,Math.min(34,W/40))*(0.85+Math.random()*0.4);
 const add=(x,y,vx,vy)=>{B.push({x,y,vx,vy,r:R(),a:Math.random()*6,va:(Math.random()-.5)*.3,im:imgs[(Math.random()*imgs.length)|0]});if(B.length>140)B.shift()};
 const rain=n=>{for(let i=0;i<n;i++)setTimeout(()=>add(Math.random()*W,-60-Math.random()*200,(Math.random()-.5)*2,Math.random()*3),i*55)};
 const step=()=>{
  for(const b of B){b.vy+=0.45;b.x+=b.vx;b.y+=b.vy;b.a+=b.va;
   const dx=b.x-px,dy=b.y-py,d=Math.hypot(dx,dy);if(d<110&&d>0){b.vx+=dx/d*1.6;b.vy+=dy/d*1.6;b.va+=(Math.random()-.5)*.2}
   if(b.y+b.r>H){b.y=H-b.r;b.vy*=-0.28;b.vx*=0.88;b.va*=0.85}
   if(b.x<b.r){b.x=b.r;b.vx*=-0.5}if(b.x>W-b.r){b.x=W-b.r;b.vx*=-0.5}}
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],dx=b.x-a.x,dy=b.y-a.y,m=a.r+b.r-6,d=Math.hypot(dx,dy);
   if(d<m&&d>0){const o=(m-d)/2,nx=dx/d,ny=dy/d;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const k=rv*0.6;a.vx+=k*nx;a.vy+=k*ny;b.vx-=k*nx;b.vy-=k*ny}a.va*=.96;b.va*=.96}}
 };
 const draw=()=>{ctx.clearRect(0,0,W,H);for(const b of B){if(!b.im.complete)continue;ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);const w=b.r*2.3,h=w*b.im.naturalHeight/b.im.naturalWidth;ctx.drawImage(b.im,-w/2,-h/2,w,h);ctx.restore()}};
 const loop=t=>{if(!run)return;step();step();draw();requestAnimationFrame(loop)};
 size();addEventListener('resize',size);
 host.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top},{passive:true});
 host.addEventListener('pointerleave',()=>{px=py=-999});
 host.addEventListener('click',e=>{if(e.target.closest('a,button'))return;const r=cv.getBoundingClientRect();for(let i=0;i<8;i++)add(e.clientX-r.left+(Math.random()-.5)*40,e.clientY-r.top,(Math.random()-.5)*10,-4-Math.random()*8)});
 let seeded=false;
 new IntersectionObserver(es=>{for(const e of es){run=e.isIntersecting;if(run){if(!seeded){seeded=true;if(RM){for(let i=0;i<start;i++)add(Math.random()*W,H-Math.random()*120,0,0);for(let k=0;k<300;k++)step();draw();run=false;return}rain(start)}requestAnimationFrame(loop)}}},{threshold:.05}).observe(host);
}
const small=innerWidth<700;
pile(document.getElementById('heroPile'),document.querySelector('.hero'),small?8:14);
pile(document.getElementById('endPile'),document.querySelector('.ft .fp'),small?16:30);

const boxes=[...document.querySelectorAll('#ing input')],done=document.getElementById('done'),liq=document.getElementById('liq'),gc=document.getElementById('gcnt'),rec=document.querySelector('.recipe');
boxes.forEach(b=>b.addEventListener('change',()=>{const n=boxes.filter(x=>x.checked).length,all=n===boxes.length;
 liq.style.transform=`translateY(${172-n*30}px)`;gc.textContent=all?'cheers!':`${n} of ${boxes.length}`;rec.classList.toggle('ready',all);
 done.textContent=all?'now blend it. you earned this.':n?`${n} of ${boxes.length}, keep going`:''}));

const of=document.getElementById('of'),ok=document.getElementById('ok');
of.addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(of);
 const nf=of.name.closest('.fld');nf.classList.remove('err');
 if(!d.get('name')){ok.textContent='add your name first';nf.classList.add('err');of.name.focus();return}
 if(!d.get('phone')&&!d.get('email')){ok.textContent='add a phone or email so we can reach you';of.phone.focus();return}
 const data={name:d.get('name'),biz:d.get('biz')||'',phone:d.get('phone')||'',email:d.get('email')||'',type:d.get('type')||'',products:d.getAll('p'),qty:d.get('qty')||'',note:d.get('note')||'',website:d.get('website')||''};
 const btn=of.querySelector('button.go');btn.disabled=true;ok.textContent='sending...';
 try{const r=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  if(r.ok){ok.textContent="got it! we'll be in touch soon.";of.reset();btn.disabled=false;return}
  if(r.status===400){const j=await r.json().catch(()=>({}));ok.textContent=j.error||'check the slip and try again';btn.disabled=false;return}
 }catch(err){}
 btn.disabled=false;
 const body=`Name: ${data.name}\nBusiness: ${data.biz||'-'}\nPhone: ${data.phone||'-'}\nEmail: ${data.email||'-'}\nFor: ${data.type}\nInterested in: ${data.products.join(', ')||'-'}\nQuantity: ${data.qty}\nNotes: ${data.note||'-'}`;
 const href='mailto:info@pindafoods.com?subject='+encodeURIComponent('Pinda order slip from '+data.name)+'&body='+encodeURIComponent(body);
 const a=document.createElement('a');a.href=href;a.target='_blank';document.body.appendChild(a);a.click();a.remove();
 ok.textContent="your email is ready. hit send and we'll be in touch.";});
let mx=0,my=0,sy=0,raf=0;
const move=()=>{raf=0;for(const n of all){const d=+n.dataset.depth;n.style.translate=`${mx*d*28}px ${my*d*22-sy*d*0.12}px`}};
const req=()=>{if(!raf)raf=requestAnimationFrame(move)};
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;req()},{passive:true});
addEventListener('scroll',()=>{sy=scrollY;req()},{passive:true});
}
}

(()=>{const RMq=matchMedia('(prefers-reduced-motion: reduce)').matches;
const eh=document.getElementById('eh');
const split=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{if(ch===' '){f.append(' ')}else{const sp=document.createElement('span');sp.className='ch';sp.textContent=ch;f.append(sp)}});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')split(c)})};
split(eh);eh.querySelectorAll('.ch').forEach((c,i)=>c.style.animationDelay=(i*0.04)+'s');
const col=document.querySelector('.col');
new IntersectionObserver((es,o)=>{for(const e of es)if(e.isIntersecting){eh.classList.add('go');col.classList.add('in-col');col.querySelectorAll('.sn.dropin').forEach((n,i)=>{n.style.transitionDelay=(0.6+i*0.15)+'s';setTimeout(()=>{n.style.transitionDelay='0s';n.style.transition='translate .5s ease-out'},2200+i*150)});o.disconnect()}},{threshold:.2}).observe(col);
if(RMq||innerWidth<760)return;
const par=[...document.querySelectorAll('.col .p1,.col .p2,.col .p3,.col .sn,.col .cap')];
const sp={p1:-0.04,p2:0.06,p3:0.1,sn:-0.2,cap:0.03};
let tick=false;
const upd=()=>{tick=false;const r=col.getBoundingClientRect();const c=(r.top+r.height/2-innerHeight/2);if(Math.abs(c)>innerHeight*1.5)return;
 par.forEach(el=>{const k=Object.keys(sp).find(k=>el.classList.contains(k));if(!k)return;const v=-c*sp[k];
  if(el.classList.contains('sn')&&!col.classList.contains('in-col'))return;
  el.style.translate=`0 ${v.toFixed(1)}px`})};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
})();

document.querySelectorAll('.pc .stamp').forEach(st=>st.addEventListener('animationend',e=>{if(e.animationName==='stampdown')st.parentElement.classList.add('done')}));

(()=>{const fh=document.getElementById('fh');const sp=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{if(ch===' ')f.append(' ');else{const x=document.createElement('span');x.className='ch';x.textContent=ch;f.append(x)}});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')sp(c)})};
sp(fh);fh.querySelectorAll('.ch').forEach((c,i)=>c.style.animationDelay=(i*0.04)+'s');
const fan=document.getElementById('fan');
new IntersectionObserver((es,o)=>{for(const e of es)if(e.isIntersecting){fh.classList.add('go');setTimeout(()=>fan.classList.add('in'),350);o.disconnect()}},{threshold:.2}).observe(document.querySelector('.end'));})();
