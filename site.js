// textes de la section Contact
{const C={
 fr:{n_ct:"Contact",cth:"Une question ? Écrivez-nous ou appelez-nous.",ctm:"E-mail",ctt:"Téléphone",pvl:"Politique de confidentialité"},
 en:{n_ct:"Contact",cth:"Any questions? Write to us or call us.",ctm:"Email",ctt:"Phone",pvl:"Privacy policy"},
 es:{n_ct:"Contacto",cth:"¿Tienes una pregunta? Escríbenos o llámanos.",ctm:"Correo",ctt:"Teléfono",pvl:"Política de privacidad"},
 pt:{n_ct:"Contato",cth:"Alguma dúvida? Escreva ou ligue para nós.",ctm:"E-mail",ctt:"Telefone",pvl:"Política de privacidade"},
 ar:{n_ct:"اتصل بنا",cth:"عندك سؤال؟ راسلنا أو اتصل بنا.",ctm:"البريد الإلكتروني",ctt:"الهاتف",pvl:"سياسة الخصوصية"}
};for(const l in C)Object.assign(GT[l],C[l])}
{
const $=i=>document.getElementById(i);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const LOC={fr:'fr-FR',en:'en-US',es:'es-ES',pt:'pt-BR',ar:'fr-FR'};
let L='fr';
try{const s=localStorage.getItem('ghalla.site.lang');if(s&&GT[s])L=s;else{const n=(navigator.language||'fr').slice(0,2);if(GT[n])L=n}}catch(e){}

// background strokes
let s='';for(let i=0;i<14;i++){const y=60+i*62,w=(1.2+(i%4)*.8).toFixed(1),o=(.18+(i%3)*.08).toFixed(2);s+=`<path d="M-40 ${y+120} C 360 ${y-40}, 760 ${y+200}, 1480 ${y-90}" stroke="#a9f2bf" stroke-opacity="${o}" stroke-width="${w}" fill="none"/>`}
$('lines').innerHTML=s;
$('wave').innerHTML=Array.from({length:18},(_,i)=>`<i style="animation-delay:${(i*0.07).toFixed(2)}s"></i>`).join('');

const ck='<svg viewBox="0 0 24 24" fill="none" stroke="#a9f2bf" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';
const icons=['<path d="M4 20h16M6 16l9-9 3 3-9 9H6z"/>','<path d="M3 20V10l9-6 9 6v10"/><path d="M9 20v-6h6v6"/>','<path d="M4 19V5M4 19h16M8 15l3-4 3 2 5-6"/>','<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5M8.5 11h5M11 8.5v5"/>','<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>','<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>','<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>','<rect x="2" y="5" width="13" height="10" rx="1.5"/><rect x="16" y="8" width="6" height="12" rx="1.5"/><path d="M6 19h6"/>'];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const fmt=(v,d)=>v.toLocaleString(LOC[L],{minimumFractionDigits:d,maximumFractionDigits:d});
function show(el,v){const d=+(el.dataset.d||0),s=el.dataset.s||'';el.innerHTML=fmt(v,d)+(s?`<i>${s}</i>`:'')}
function count(el,delay){const n=+el.dataset.n,T=reduce?0:1700;el.dataset.done='1';setTimeout(()=>{const t0=performance.now();const st=now=>{const p=T?Math.min(1,(now-t0)/T):1,e=1-Math.pow(1-p,3);show(el,n*e);if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)},delay||0)}

// manifesto words
const m=$('mani');let words=[];
function buildMani(){m.innerHTML=GT[L].mani;m.innerHTML=[...m.childNodes].map(n=>{const cls=n.nodeType===1?(n.tagName==='R'?'r':'g'):'';return n.textContent.split(/(\s+)/).map(t=>t.trim()?`<span class="w ${cls}">${esc(t)}</span>`:t).join('')}).join('');words=[...m.querySelectorAll('.w')];fill()}
function fill(){const r=m.getBoundingClientRect(),vh=innerHeight;const p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));const k=Math.round(p*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<k))}

function apply(l){
 L=l;const T=GT[l];document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';$('lang').value=l;
 document.querySelectorAll('[data-i]').forEach(el=>{const v=T[el.dataset.i];if(v!=null)el.textContent=v});
 $('sndt').textContent=$('pv').muted?T.son:T.soff;
 $('chips').innerHTML=T.lands.map(c=>`<span>${esc(c)}</span>`).join('');
 $('fg').innerHTML=T.groups.map((g,i)=>`<div class="fgc reveal in"><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#f6f1ea" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[i]}</svg></div><h3>${esc(g[0])}</h3><ul>${g[1].map(x=>`<li>${ck}<span>${esc(x)}</span></li>`).join('')}</ul></div>`).join('');
 document.querySelectorAll('[data-ti]').forEach(a=>{const t=T[a.dataset.ti];a.setAttribute('aria-label',T.hai+' · '+t);a.dataset.tip=t});
 document.querySelectorAll('[data-n][data-done]').forEach(el=>show(el,+el.dataset.n));
 buildMani();
 try{localStorage.setItem('ghalla.site.lang',l)}catch(e){}
}
$('lang').addEventListener('change',e=>apply(e.target.value));
apply(L);
const tip=document.createElement('div');tip.className='tooltip';tip.setAttribute('aria-hidden','true');document.body.appendChild(tip);
document.querySelectorAll('[data-ti]').forEach(a=>{const sh=()=>{const r=a.getBoundingClientRect();tip.textContent=a.dataset.tip;tip.style.opacity=1;const w=tip.offsetWidth;tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';tip.style.top=(r.top-tip.offsetHeight-10)+'px'};a.addEventListener('pointerenter',sh);a.addEventListener('focus',sh);a.addEventListener('pointerleave',()=>tip.style.opacity=0);a.addEventListener('blur',()=>tip.style.opacity=0)});

// nav + scroll
const nav=$('nav');
addEventListener('scroll',()=>{nav.classList.toggle('solid',scrollY>40);fill()},{passive:true});

// reveal on view
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// globe + counters (hero counters start with the reveal)
ghallaGlobe($('globe'));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){count(e.target);co.unobserve(e.target)}}),{threshold:.5});
document.querySelectorAll('[data-n]:not(.hs)').forEach(el=>co.observe(el));

// promo video
const pv=$('pv');
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){pv.play().catch(()=>{})}else pv.pause()}),{threshold:.4}).observe(pv);
$('snd').addEventListener('click',e=>{pv.muted=!pv.muted;if(!pv.muted)pv.play().catch(()=>{});e.currentTarget.setAttribute('aria-pressed',String(!pv.muted));$('sndt').textContent=pv.muted?GT[L].son:GT[L].soff});

// toast for placeholder links
const toast=$('toast');let tt;
document.querySelectorAll('[data-link]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();toast.textContent=b.dataset.link==='store'?GT[L].t2:GT[L].t1;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),2600)}));

// hero reveal
const pill=$('pill'),hv=$('hv');
const phone=()=>innerWidth<=720;
const fsz=()=>parseFloat(getComputedStyle($('a')).fontSize);
const finalW=()=>phone()?innerWidth-40:fsz()*3.62;
const finalH=()=>(innerWidth-40)/1.9;
const ez='cubic-bezier(.4,0,.2,1)';
function run(){
 const fs=fsz(),D=2300;
 hv.play().catch(()=>{});
 document.querySelectorAll('.hs').forEach((el,i)=>count(el,reduce?0:1500+i*120));
 if(reduce){finish();return}
 if(phone()){const H=finalH();
  pill.animate([{height:'1.5px',clipPath:'inset(0 50%)'},{height:'1.5px',clipPath:'inset(0 0%)',offset:.14},{height:H*.1+'px',offset:.3},{height:H*.55+'px',offset:.58},{height:H+'px',clipPath:'inset(0 0%)'}],{duration:D,easing:ez,fill:'forwards'});
 }else{
  pill.animate([{width:fs*.012+'px',clipPath:'inset(50% 0)'},{width:fs*.012+'px',clipPath:'inset(0% 0)',offset:.14},{width:fs*.16+'px',offset:.3},{width:fs*1.81+'px',offset:.58},{width:finalW()+'px',clipPath:'inset(0% 0)'}],{duration:D,easing:ez,fill:'forwards'});
 }
 $('hair').animate([{opacity:1},{opacity:1,offset:.14},{opacity:0,offset:.32},{opacity:0}],{duration:D,fill:'forwards'});
 $('lines').animate([{opacity:0},{opacity:0,offset:.45},{opacity:1,offset:.8},{opacity:1}],{duration:D,fill:'forwards'});
 $('tag').animate([{opacity:0,transform:'translateY(12px)'},{opacity:0,transform:'translateY(12px)',offset:.6},{opacity:1,transform:'none'}],{duration:D+300,fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'});
 $('haip').animate([{opacity:0,transform:'translateY(12px)'},{opacity:0,transform:'translateY(12px)',offset:.7},{opacity:1,transform:'none'}],{duration:D+500,fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'});
 nav.animate([{transform:'translateY(-140%)'},{transform:'translateY(-140%)',offset:.5},{transform:'none',offset:.86},{transform:'none'}],{duration:D,fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'});
 $('hfoot').animate([{transform:'translateY(160%)'},{transform:'translateY(160%)',offset:.5},{transform:'none',offset:.88},{transform:'none'}],{duration:D,fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'});
}
function finish(){
 document.getAnimations().forEach(a=>{if(a.effect&&a.effect.target&&a.effect.target.closest&&(a.effect.target.closest('.hero')||a.effect.target===nav))a.cancel()});
 if(phone()){pill.style.height=finalH()+'px';pill.style.width=''}else{pill.style.width=finalW()+'px';pill.style.height=''}
 pill.style.clipPath='inset(0)';$('hair').style.opacity=0;$('lines').style.opacity=1;$('tag').style.opacity=1;$('haip').style.opacity=1;
 nav.style.transform='none';$('hfoot').style.transform='none';
 document.querySelectorAll('.hs').forEach(el=>{if(!el.dataset.done)count(el)});
 if(reduce)hv.pause();
}
let started=false;
const go=()=>{if(started)return;started=true;run()};
(document.fonts?document.fonts.ready:Promise.resolve()).then(go);setTimeout(go,1500);
let rz,lw=innerWidth;addEventListener('resize',()=>{if(innerWidth===lw)return;lw=innerWidth;clearTimeout(rz);rz=setTimeout(finish,120)});
}
