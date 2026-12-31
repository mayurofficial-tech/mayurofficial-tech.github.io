// Cards and skills are built from js/data.js
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
PROJECTS.forEach((p,i)=>{const a=el('article','glass card'),art=el(p.image?'img':'div','art',p.image?'':p.icon);if(p.image){art.src=p.image;art.alt=p.n+' screenshot'}
const row=el('div','row'),link=(t,u,c)=>{const x=el('a',c,t);x.href=u;x.target='_blank';x.rel='noopener';row.append(x)};
if(p.l)link('Live demo',p.l,'btn');const b=el('button','btn','Code');b.dataset.i=i;row.append(b);link('GitHub',p.g,'btn alt');
a.append(art,el('h3','',p.n),el('p','',p.t),row);document.querySelector('.grid').append(a)});
SKILLS.forEach(([icon,name])=>{const d=el('div','glass'),x=el(icon.includes('/')?'img':'span','lg',icon.includes('/')?'':icon);if(icon.includes('/')){x.src=icon;x.alt=''}d.append(x,name);document.querySelector('.skills').append(d)});
document.querySelectorAll('[data-mail]').forEach(a=>{a.href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(EMAIL);a.querySelector('span:nth-child(2)').lastChild.textContent=EMAIL});

const P=PROJECTS;
const ids=['home','about','work','contact'];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let page=0;
const sections=[...document.querySelectorAll('section')];
function spy(){page=0;sections.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<innerHeight*.5)page=i;s.classList.toggle('on',r.top<innerHeight*.82&&r.bottom>innerHeight*.15)});
document.querySelectorAll('nav a').forEach((a,i)=>a.classList.toggle('on',i===page));const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%'}
addEventListener('scroll',spy,{passive:true});addEventListener('resize',spy);
function go(i){wipe.classList.remove('go');void wipe.offsetWidth;wipe.classList.add('go');setTimeout(()=>{scrollTo(0,sections[i].offsetTop);spy()},still?0:380)}
document.querySelectorAll('h1,h2').forEach(el=>{if(el.closest('#intro'))return;let i=0;[...el.childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}const word=document.createElement('span');word.style.whiteSpace='nowrap';for(const c of w){const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i++);s.textContent=c;word.append(s)}f.append(word)});n.replaceWith(f)})});
function step(d){if(dlg.open||cv1.open)return;go((page+d+ids.length)%ids.length)}
addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea'))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let sx=0,sy=0;addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(!e.target.closest('input,textarea,.grid,pre,dialog')&&Math.abs(x)>70&&Math.abs(x)>Math.abs(y)*2)step(x<0?1:-1)});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();go(ids.indexOf(a.hash.slice(1)))}));
addEventListener('hashchange',()=>go(Math.max(0,ids.indexOf(location.hash.slice(1)))));
const first=ids.indexOf(location.hash.slice(1));if(first>0)setTimeout(()=>{scrollTo({top:sections[first].offsetTop,behavior:'instant'});spy()},300);spy();
const roles=ROLES;let ri=0,ci=0,dir=1;
(function type(){const w=roles[ri];ci+=dir;role.textContent=w.slice(0,ci);let d=dir>0?90:45;if(ci===w.length){dir=-1;d=1400}else if(ci===0){dir=1;ri=(ri+1)%roles.length}setTimeout(type,d)})();
mode.onclick=()=>{const h=document.documentElement,d=h.dataset.theme?h.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;h.dataset.theme=d?'light':'dark'};
addEventListener('pointermove',e=>glow.style.transform=`translate(${e.clientX}px,${e.clientY}px)`);
document.querySelectorAll('a.btn,form .btn').forEach(b=>{b.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.4}px)`};b.onpointerleave=()=>b.style.transform=''});
function show(i){const q=P[i];dt.textContent=q.n;dd.textContent=q.d;dk.textContent=q.t;dc.textContent=q.c||'This is a Power BI dashboard, so there is no code to show. The download link is on GitHub.';dr.textContent='';[['Live demo',q.l],['GitHub',q.g],['Video or files',q.v]].forEach(([t,u])=>{if(!u)return;const a=document.createElement('a');a.className='btn';a.href=u;a.target='_blank';a.rel='noopener';a.textContent=t;dr.append(a)});dlg.showModal()}
document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>show(b.dataset.i));
const TAGS=P.map(p=>p.tags),grid=document.querySelector('.grid'),cardList=[...grid.children],chips=[...document.querySelectorAll('[data-f]')];let tag='';
function filter(){const s=q.value.trim().toLowerCase();let found=0;cardList.forEach((c,i)=>{const d=P[i],text=(d.n+' '+d.t+' '+d.d+(TAGS[i].includes('ml')?' ml machine learning':'')).toLowerCase(),ok=(!tag||TAGS[i].split(' ').includes(tag))&&text.includes(s);c.hidden=!ok;if(ok)found++});none.hidden=found>0;none.textContent=tag==='dl'&&!s?'Deep learning projects are coming soon.':'No project matches. Try another word or press All.';grid.scrollLeft=0}
q.oninput=filter;chips.forEach(b=>b.onclick=()=>{tag=b.dataset.f;chips.forEach(c=>c.classList.toggle('on-f',c===b));filter()});
prev.onclick=()=>grid.scrollBy({left:-340});next.onclick=()=>grid.scrollBy({left:340});
dx.onclick=()=>dlg.close();
cp.onclick=async()=>{try{await navigator.clipboard.writeText(EMAIL);cp.textContent='✅ Copied'}catch(e){cp.textContent=EMAIL}setTimeout(()=>cp.textContent='📋 Copy email',2500)};
document.querySelectorAll('[data-cv]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();cv1.showModal();showResume()}));cvx.onclick=()=>cv1.close();
const CV='assets/resume.pdf?v='+Date.now();
let drawn=false,busy=false;async function showResume(){if(drawn||busy)return;busy=true;cvm.textContent='';cvi.textContent='';try{pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
const pdf=await pdfjsLib.getDocument({url:CV,isEvalSupported:false}).promise;cvi.textContent='';
for(let n=1;n<=pdf.numPages;n++){const page=await pdf.getPage(n),view=page.getViewport({scale:1.6}),c=el('canvas','cvp');c.width=view.width;c.height=view.height;cvi.append(c);await page.render({canvasContext:c.getContext('2d'),viewport:view}).promise}drawn=true}
catch(e){console.error(e);cvm.textContent='Preview is not available here. ';const l=el('a','','Open the PDF');l.href=CV;l.target='_blank';cvm.append(l)}busy=false}
cvd.onclick=()=>{const a=el('a');a.href=CV;a.download='Makwana_Mayur_Resume.pdf';a.click()};
const about=document.getElementById('about'),box=about.querySelector('.box'),tabs=document.createElement('div');tabs.className='row tabs';let panel;
function tab(t){const b=document.createElement('button'),d=document.createElement('div');b.className='btn alt';b.textContent=t;d.className='glass box pane';d.hidden=tabs.children.length>0;if(!d.hidden)b.classList.add('on-t');b.onclick=()=>{about.querySelectorAll('.pane').forEach(x=>x.hidden=x!==d);[...tabs.children].forEach(x=>x.classList.toggle('on-t',x===b))};tabs.append(b);about.append(d);return d}
const items=[...box.children,...[...about.children].filter(x=>x!==box&&x.tagName!=='H2')];box.remove();about.append(tabs);const prof=panel=tab('Profile');
items.forEach(x=>{if(x.tagName!=='H3'){panel.append(x);return}const h=x.textContent;if(h.startsWith('What'))panel=prof;else panel=tab(h.includes('galaxy')?'Galaxy':h.includes('skills')?'Skills':'Data story');x.remove()});
const planets=['Python','SQL','Power BI','scikit-learn','Streamlit','XGBoost','Deep learning'].map((name,i)=>{const b=document.createElement('button');b.className='pl';b.textContent=name;gal.append(b);
b.onclick=()=>{const list=P.map((q,k)=>[q,k]).filter(([q])=>q.t.includes(name));gp.textContent=list.length?name+' projects:':name+': projects coming soon.';const row=document.createElement('div');row.className='row';list.forEach(([q,k])=>{const c=document.createElement('button');c.className='btn alt';c.textContent=q.n;c.onclick=()=>show(k);row.append(c)});gp.append(row)};return b});
let spin=0,hold=false;gal.onpointerenter=()=>hold=true;gal.onpointerleave=()=>hold=false;
(function orbit(){if(!gal.clientWidth){requestAnimationFrame(orbit);return}if(!hold&&!still)spin+=.004;const w=gal.clientWidth;planets.forEach((b,i)=>{const a=spin+i*Math.PI*2/planets.length,r=(i%2?.38:.26)*w,d=Math.sin(a);b.style.transform=`translate(-50%,-50%) translate(${Math.cos(a)*r}px,${d*(i%2?105:68)}px) scale(${.85+d*.2})`;b.style.zIndex=d>0?3:1});requestAnimationFrame(orbit)})();
const stats=[[P.length,'Projects'],[P.filter(q=>q.l).length,'Live apps'],[document.querySelectorAll('.skills>div').length,'Skills']];
stats.forEach(([v,l])=>{const d=document.createElement('div');d.className='glass';const b=document.createElement('b');b.className='big';b.dataset.v=v;b.textContent=v;d.append(b,l);nums.append(d)});
['Python','scikit-learn','SQL','Power BI','Streamlit'].forEach(n=>{const c=P.filter(q=>q.t.includes(n)).length,d=document.createElement('div');d.className='br';d.innerHTML=`<span>${n}</span><i style="--w:${c/P.length*100}%"></i><b>${c}</b>`;chart.append(d)});
new IntersectionObserver(([en])=>{story.classList.toggle('go',en.isIntersecting);if(!en.isIntersecting||still)return;const t0=performance.now();(function count(t){const k=Math.max(0,Math.min(1,(t-t0)/1200));nums.querySelectorAll('b').forEach(b=>b.textContent=Math.round(b.dataset.v*k));if(k<1)requestAnimationFrame(count)})(t0)},{threshold:.4}).observe(story);

const pic=document.querySelector('.pic');pic.onpointermove=e=>{const r=pic.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pic.style.transform=`perspective(700px) rotateY(${x*24}deg) rotateX(${-y*24}deg)`};pic.onpointerleave=()=>pic.style.transform='';
let boom=0;addEventListener('pointerdown',e=>{if(!e.target.closest('a,button,input,textarea,.card,dialog'))boom=1});
let p=0;skip.onclick=()=>{clearInterval(t);intro.classList.add('done')};const t=setInterval(()=>{p+=2;num.textContent=p+'%';lb.style.width=p+'%';st.textContent=p<35?'Loading data…':p<75?'Training model…':p<100?'Testing results…':'Ready!';if(p>=100){clearInterval(t);intro.classList.add('done')}},22);
f.onsubmit=async e=>{e.preventDefault();const btn=f.querySelector('.btn');btn.disabled=true;fst.textContent='Sending…';
try{const r=await fetch('https://formsubmit.co/ajax/'+EMAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:n.value,email:em.value,message:m.value,_subject:'Portfolio message from '+n.value})});
const d=await r.json();if(!r.ok||String(d.success)!=='true')throw 0;f.reset();fst.textContent='✅ Message sent. Thank you!'}
catch(x){fst.textContent='Message not sent. ';const l=el('a','','Send it by email instead');l.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Portfolio message from '+n.value)+'&body='+encodeURIComponent(m.value+'\n\n'+em.value);fst.append(l)}btn.disabled=false};
document.querySelectorAll('.card').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*18}deg) rotateX(${-y*18}deg)`};c.onpointerleave=()=>c.style.transform=''});
const x=cv.getContext('2d'),N=innerWidth<800?300:700,T=Math.PI*2;
const shapes=[
(u,v)=>{const a=Math.acos(1-2*u),b=v*T*21;return[Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)]},
(u,v)=>{const a=u*T,b=v*T*23;return[(.8+.3*Math.cos(b))*Math.cos(a),(.8+.3*Math.cos(b))*Math.sin(a),.3*Math.sin(b)]},
(u,v)=>{const a=u*T*4,s=v<.5?0:Math.PI;return[.6*Math.cos(a+s),u*2.2-1.1,.6*Math.sin(a+s)]},
(u,v,i)=>{const a=(i%26)/25*2-1,b=(i/26|0)/Math.ceil(N/26)*2-1;return[a,.25*Math.sin(a*4+b*4),b]}];
const pts=[...Array(N)].map((_,i)=>({u:(i+.5)/N,v:(i*.618)%1,p:[0,0,0]}));
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){cv.width=innerWidth;cv.height=innerHeight}addEventListener('resize',size);size();
let col='',last=-1,frame=0;
function draw(t){const W=cv.width,H=cv.height,wide=W>800,R=Math.min(W,H)*.4,a=(still?0:t*.0003+scrollY*.003)+mx,b=.35+my;
boom*=.93;if(!(frame++%20)||page!==last){last=page;col=getComputedStyle(document.documentElement).getPropertyValue(page%2?'--b':'--a')}
x.clearRect(0,0,W,H);x.fillStyle=col;
pts.forEach((q,i)=>{const g=shapes[page](q.u,q.v,i);q.p=q.p.map((c,k)=>c+(g[k]-c)*(still?1:.06));
const[X,Y,Z]=q.p,X1=X*Math.cos(a)-Z*Math.sin(a),Z1=X*Math.sin(a)+Z*Math.cos(a),Y1=Y*Math.cos(b)-Z1*Math.sin(b),Z2=Y*Math.sin(b)+Z1*Math.cos(b),s=3/(3+Z2)*(1+boom*(.3+q.v));
x.globalAlpha=(page==0?.7:.4)*Math.min(1,s*s*.6);
x.beginPath();x.arc(W*.5+X1*R*s,H*.5+Y1*R*s,1.8*s,0,T);x.fill()});
requestAnimationFrame(draw)}
requestAnimationFrame(draw);

[dlg,cv1].forEach(d=>d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}));
