// Shared by the three concepts: inquiry form (same Netlify form as the live site), session prefill, photo viewer.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const LIVE = /(^|\.)nokaphotography\.com$/.test(location.hostname);

  document.addEventListener('click', e => {
    const ask = e.target.closest('[data-session]');
    if (ask) { const s = $('#f-session'); s.value = ask.dataset.session; $('.viewer[open]')?.close(); }
    const open = e.target.closest('[data-gallery]');
    if (open) { const [title, session, what] = NAMES[open.dataset.gallery]; view({ title, session, ask: 'Ask about ' + what, items: G[open.dataset.gallery], opener: open }); }
  });

  const form = $('#inquiryForm');
  if (form) {
    const RULES = { name: 'Add your name.', email: 'Add an email like name@example.com.', phone: 'Add a phone number.', session: 'Pick the closest one, or "Not sure yet".', message: 'Tell me a little about your idea.' };
    const check = n => {
      const el = form.elements[n], ok = el.value.trim() && el.checkValidity();
      el.setAttribute('aria-invalid', !ok); el.closest('.field').querySelector('.field__err').textContent = ok ? '' : RULES[n]; return ok;
    };
    // errors clear while typing, never on blur: a message vanishing on blur moved the button out from under the click
    form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target.name); });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const bad = Object.keys(RULES).filter(n => !check(n)), out = $('#formStatus');
      if (bad.length) return form.elements[bad[0]].focus();
      if (!LIVE) { out.textContent = 'This is a preview, so nothing was sent. On the live site this goes straight to Zach.'; return; }
      const body = new URLSearchParams(new FormData(form));
      try {
        const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
        if (!r.ok) throw 0;
        form.reset(); out.textContent = 'Sent. I’ll be in touch soon.';
      } catch { location.href = 'mailto:nokaphotographyllc@gmail.com?subject=Session%20inquiry&body=' + encodeURIComponent([...body].filter(([k, v]) => v && !/form-name|subject|website/.test(k)).map(p => p.join(': ')).join('\n')); }
    });
  }

  const G = JSON.parse($('#galleries').textContent);
  const NAMES = { portraits: ['Portraits & models', 'Signature Session', 'a portrait session'], boudoir: ['Boudoir & glam', 'Boudoir', 'a boudoir session'], couples: ['Couples', 'Couples', 'a couples session'], families: ['Families & maternity', 'Family', 'a family session'], commercial: ['Commercial', 'Business / Brand', 'a brand shoot'], events: ['Events & elopements', 'Event', 'your event'] };
  const v = document.createElement('dialog'); v.className = 'viewer';
  v.innerHTML = '<header><p></p><button type="button" data-x>Close</button></header><ul tabindex="0"></ul><footer><span><button type="button" data-d="-1">Previous</button> <button type="button" data-d="1">Next</button></span><a href="#inquire"></a></footer>';
  document.body.append(v);
  const list = $('ul', v); let from;
  const step = d => list.scrollBy({ left: d * (list.children[0].offsetWidth + 20), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  const view = window.nokaView = ({ title, session, ask, items, opener, start = 0 }) => {
    from = opener; v.setAttribute('aria-label', title); $('p', v).textContent = title;
    const a = $('a', v); a.textContent = ask; a.dataset.session = session;
    list.replaceChildren(...items.map(p => {
      const li = document.createElement('li'), i = new Image(); li.dataset.slot = p.id; li.style.aspectRatio = p.w + '/' + p.h;
      Object.assign(i, { alt: p.alt, width: p.w, height: p.h, loading: 'lazy', sizes: '(max-width:700px) 100vw, 60vh' });
      i.srcset = p.ws.map(w => `img/${p.k}-${w}.webp ${w}w`).join(', '); i.style.background = p.bg; li.append(i); return li;
    }));
    v.showModal(); const at = list.children[start]; list.scrollTo({ left: at.offsetLeft - (list.clientWidth - at.offsetWidth) / 2 * (start > 0), behavior: 'instant' });
  };
  v.addEventListener('click', e => { if (e.target.closest('[data-x]')) v.close(); const d = e.target.closest('[data-d]'); if (d) step(+d.dataset.d); });
  v.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); } });
  v.addEventListener('close', () => from?.focus({ preventScroll: true }));
})();
// Concepts E to I: photo elements, carrying a choice into the inquiry form, header colours, sticky stages driven by scroll.
const $=(s,r=document)=>r.querySelector(s),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mod=(x,m)=>((x%m)+m)%m,mix=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,MINE=JSON.parse($('#mine').textContent);
const pic=(p,sizes,wait)=>{const i=new Image();Object.assign(i,{sizes,alt:p.alt,width:p.w,height:p.h,decoding:'async'});i.style.objectPosition=p.f;const s=p.ws.map(w=>`img/${p.k}-${w}.webp ${w}w`).join(', ');wait?i.dataset.set=s:i.srcset=s;return i};
const load=i=>{if(i.dataset.set){i.srcset=i.dataset.set;delete i.dataset.set}};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),blend=(a,b,t)=>a.map((v,i)=>Math.round(mix(v,b[i],t)));
const inkOn=c=>{const [r,g,b]=c.map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b>.179?'#000':'#fff'};
const SAY={portraits:['Portraits','Signature Session'],couples:['Couples','Couples'],families:['Families','Family'],boudoir:['Boudoir','Boudoir'],commercial:['Commercial','Business / Brand'],events:['Events','Event']};
let typed='';
function carry({title,session,text,photos}){ // never overwrites words the visitor wrote
  if(title)$('#h-i').textContent=title;$('#f-session').value=session;const m=$('#f-idea');if(!m.value||m.value===typed)m.value=typed=text;
  const d=$('.picked');d.classList.toggle('one',photos.length===1);d.replaceChildren(...photos.slice(0,8).map(p=>{const i=pic(p,'420px');i.loading='lazy';return i}))}
{const bar=$('.bar'),S=[...document.querySelectorAll('.lead,.rates,.words,.send,.foot')];
const f=()=>{const s=S.filter(s=>s.getBoundingClientRect().top<40).pop();bar.classList.toggle('past',!!s);if(s){const c=getComputedStyle(s),b=c.backgroundColor;bar.style.setProperty('--bb',b==='rgba(0, 0, 0, 0)'?getComputedStyle(document.body).backgroundColor:b);bar.style.setProperty('--bc',c.color)}};addEventListener('scroll',f,{passive:true});f()}
// scroll through `wrap` moves 0..max; draw(pos) runs every frame while it settles; stops on whole steps when snap is set
function scrub({wrap,stage,max,draw,snap=true,from=0}){
  let pos=calm?0:from,goal=0,raf=0,last=0,timer,aim=-9,held=false;const span=()=>wrap.offsetHeight-stage.offsetHeight,raw=()=>clamp((scrollY-wrap.offsetTop)/span())*max;
  const run=t=>{const dt=Math.min(50,t-last||16);last=t;const gap=goal-pos;pos=calm||Math.abs(gap)<.0008?goal:pos+gap*(1-Math.exp(-dt/140));draw(pos,gap);raf=pos===goal?0:requestAnimationFrame(run)};
  const wake=()=>raf||(last=0,raf=requestAnimationFrame(run)),settle=()=>{if(snap&&!held){goal=Math.round(raw());wake()}};
  addEventListener('scroll',()=>{if(Math.abs(scrollY-aim)>2)goal=raw();clearTimeout(timer);timer=setTimeout(settle,140);wake()},{passive:true});addEventListener('resize',()=>{goal=raw();settle();draw(pos,0)});
  goal=raw();wake();
  return{raw,hold(v){held=v;if(!v)settle()},to(v,exact){scrollTo(0,wrap.offsetTop+clamp(v,0,max)/max*span());aim=scrollY;goal=exact?raw():Math.round(raw());wake()}}}
// Concepts J to N: the shutter from "Hold the shutter". Hold closes the iris and runs the film; letting go opens it on a photograph.
const iris=(el,open,turn)=>{if(open===1)return el.style.clipPath='';const w=el.clientWidth,h=el.clientHeight,r=mix(Math.min(w,h)*.2,Math.hypot(w,h)/2/Math.cos(Math.PI/8)+2,open*open*(3-2*open)),c=[];
  for(let k=0;k<8;k++){const a=k*Math.PI/4+turn*2.2;c.push(`${w/2+r*Math.cos(a)}px ${h/2+r*Math.sin(a)}px`)}el.style.clipPath=`polygon(${c})`};
// the little iris in the header shows the same opening
const toy=(open,turn)=>{let d='M22 0A22 22 0 1 1-22 0A22 22 0 1 1 22 0';const q=mix(5,19,open*open*(3-2*open));for(let k=0;k<8;k++){const a=k*Math.PI/4+turn*2.2,b=a+1.15;d+=`M${q*Math.cos(a)} ${q*Math.sin(a)}L${22*Math.cos(b)} ${22*Math.sin(b)}`}$('.toy path').setAttribute('d',d)};
const paint=(c,r=document.documentElement)=>{r.style.setProperty('--pg',c);r.style.setProperty('--on',inkOn(hex(c)));if(r===document.documentElement)$('meta[name=theme-color]').content=c};
function film(box,photos,sizes,dir=1){const n=photos.length,F=photos.map((p,i)=>{const m=pic(p,p.h>p.w?sizes.replace('230vw','150vw'):sizes,i>0);m.fetchPriority=i?'low':'high';m.dataset.slot=p.id;box.append(m);return m});
  return(pos,open,turn)=>{F.forEach((m,i)=>{const o=mod(i-pos+n/2,n)-n/2,on=Math.abs(o)<1;m.style.visibility=on?'':'hidden';if(o>-1&&o<4)load(m); // the next few wait ready, so a landing is never blank
    if(on)m.style.transform=`translateY(${o*dir*100}%)`});iris(box,open,turn)}}
// press and release by mouse, finger, space, enter or a screen reader's click
function holdable(btn,press,release){const tag=$('span',btn);let down=false;
  const on=()=>{if(down)return;down=true;btn.classList.add('down');tag.textContent='Let go';press()},off=()=>{if(!down)return;down=false;btn.classList.remove('down');tag.textContent='Hold';release()};
  btn.addEventListener('pointerdown',e=>{if(e.button)return;btn.setPointerCapture(e.pointerId);on()});for(const e of ['pointerup','pointercancel','blur'])btn.addEventListener(e,off);
  btn.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();on()}});btn.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')off()});
  btn.addEventListener('contextmenu',e=>e.preventDefault());btn.addEventListener('click',e=>{if(e.detail===0&&!down){on();off()}});return{off,down:()=>down}}
// frame 0 is the opening photograph and only shows on arrival. range(ms) limits which frames a hold can land on.
function shutter({n,draw,show,roll,range,limit,rate=3.2}){
  let pos=0,at=0,goal=0,open=calm?1:0,state='open',t0=0,last=0,raf=0;const next={},seen=new Set([0]);
  const paintAll=()=>{draw(pos,open,1-open);toy(open,1-open)};
  function run(t){const dt=Math.min(50,t-last||16),ms=t-t0;last=t;
    if(state==='roll'){open=Math.max(0,open-dt/260);pos+=dt/1000*rate*(1-open);roll?.(ms);if(range){const[a,b]=range(ms);pos=a+mod(pos-a,b-a)}if(limit&&ms>limit)H.off()}
    else if(state==='stop'){pos+=Math.max(.0006*dt,(goal-pos)*(1-Math.exp(-dt/90)));if(goal-pos<.004){pos=at=mod(goal,n);state='open';show(at)}}
    else if(open<1)open=Math.min(1,open+dt/720);
    paintAll();raf=state==='open'&&open===1?0:requestAnimationFrame(run)}
  const wake=()=>raf||(last=0,raf=requestAnimationFrame(run));
  function land(ms){if(range){const[a,b]=range(ms);next[a]??=a;if(next[a]===at)next[a]=a+(next[a]+1-a)%(b-a);goal=next[a];next[a]=a+(goal+1-a)%(b-a);pos=goal-1}else{if(seen.size>=n){seen.clear();seen.add(0).add(at)}goal=Math.ceil(pos+.15);while(seen.has(mod(goal,n)))goal++;seen.add(mod(goal,n))} // no repeats until every photograph has been shown
    state='stop';wake()}
  // a quick tap still runs long enough to feel like a shutter
  const H=holdable($('#shut'),()=>{if(calm){at=pos=at%(n-1)+1;show(at);return paintAll()}if(state!=='roll'){state='roll';t0=performance.now()}roll?.(0);wake()},()=>{if(calm)return;const ms=performance.now()-t0;setTimeout(()=>{if(!H.down()&&state==='roll')land(ms)},Math.max(0,620-ms))});
  addEventListener('resize',paintAll);show(0);paintAll();wake()}
// Concepts O, P, Q: the opening, plus the few moving parts their lower pages share.
const mouse=matchMedia('(hover:hover) and (pointer:fine)').matches,wide=matchMedia('(min-width:1001px),(min-width:701px) and (orientation:landscape)');
// line, session, page colour, ink over the photograph's empty area (a second ink where the wide crop needs the other one); same order as the film placements
function opening(...own){
  const first=['Hold still.','','#e9b79a','#000'],T=own.length>1?[first,...own]:[first,['You, last light.','Signature Session','#ffc873','#000'],['You two,\nand that veil.','Couples','#cfd8e4','#000'],['Snow day.','Editorial Session','#2b4fc4','#fff'],['You, lost in thought.','Signature Session','#e4e4e8','#000'],...own];
  const stage=$('.stage'),count=$('.count'),root=document.documentElement.style,ink=c=>{root.setProperty('--shot',c);root.setProperty('--ring',c);root.setProperty('--inv',c==='#000'?'#fff':'#000')};let at=0;
  shutter({n:T.length,limit:1650,rate:own.length>1?4.4:3.2,draw:film($('.stage .win'),MINE.film,'(max-width:700px) 230vw, 100vw'),roll(ms){if(!stage.classList.contains('rolling')){stage.classList.add('rolling');const c=T[at%(T.length-1)+1][2];paint(c);ink(inkOn(hex(c)))}count.textContent=Math.max(1,3-Math.floor(ms/550))},
    show(i){at=i;const[a,,c,k,w]=T[i];stage.classList.remove('rolling');paint(c);ink(wide.matches&&w||k);$('.say').textContent=a;$('#ask').textContent=i?'Ask for this':'Ask for a shoot'}});
  $('#ask').onclick=()=>{if(at)carry({title:T[at][0],session:T[at][1],text:T[at][0]+' ',photos:[MINE.film[at]]})};
}
const rooms=[...document.querySelectorAll('.rates li')],openRoom=li=>$('[data-gallery]',li).click();
rooms.forEach(li=>$('picture',li).addEventListener('click',()=>openRoom(li)));
// an eight-blade opening for any element, r in pixels from (x,y)
const blades=(x,y,r,turn=0)=>`polygon(${[...Array(8)].map((_,k)=>{const a=k*Math.PI/4+turn;return`${x+r*Math.cos(a)}px ${y+r*Math.sin(a)}px`})})`;
const openUp=el=>{const w=el.clientWidth,h=el.clientHeight,R=Math.hypot(w,h)/2/Math.cos(Math.PI/8)+2;return el.animate([{clipPath:blades(w/2,h/2,Math.min(w,h)*.12,1.2)},{clipPath:blades(w/2,h/2,R)}],{duration:calm?0:850,easing:'cubic-bezier(.3,.1,.2,1)'})};
// runs fn once per frame while the page scrolls
const onScroll=fn=>{let r=0;const go=()=>r||=requestAnimationFrame(()=>{r=0;fn()});addEventListener('scroll',go,{passive:true});addEventListener('resize',go);go()};
// eases a value list toward its target, one frame loop that sleeps when it arrives
function chase(draw,ms=70){let now=null,goal,raf=0,last=0;const run=t=>{const dt=Math.min(50,t-last||16);last=t;let far=0;now=now.map((v,i)=>{const d=goal[i]-v;far=Math.max(far,Math.abs(d));return Math.abs(d)<.1?goal[i]:v+d*(1-Math.exp(-dt/ms))});draw(now);raf=far<.1?0:requestAnimationFrame(run)};
  return(to,jump)=>{goal=to;if(!now||jump)now=[...to];if(!raf){last=0;raf=requestAnimationFrame(run)}}}
{
  opening(['You, last light.','Signature Session','#ffc873','#000'],['Your move.','Couples','#d98a4a','#000'],['The deep end.','Editorial Session','#0f5a6b','#fff'],['All five\nof you.','Editorial Session','#6b3f1c','#fff'],['You two,\nand that veil.','Couples','#cfd8e4','#000'],['Your serve.','Signature Session','#a9c28f','#000','#fff'],['All gold.','Signature Session','#f0c25a','#000'],['Look up.','Editorial Session','#0b5a86','#fff'],['Fall.','Editorial Session','#8fbce2','#000'],
    ['Gloves up.','Editorial Session','#3a352c','#fff'],['Just you two.','Couples','#d9762b','#fff'],['Good jeans.','Signature Session','#e6cdb8','#000'],['Snow day.','Editorial Session','#2b4fc4','#fff'],['Somebody\ncan fly.','Family','#f6d987','#000'],['Take your\ntime.','Editorial Session','#b5523c','#000'],['That look.','Signature Session','#5c4a2e','#fff'],['Blue sky\nday.','Signature Session','#2f6fc4','#fff'],['Get in,\nit\'s cold.','Couples','#8fb6c6','#000'],
    ['Make a wish.','Signature Session','#d8c08a','#000'],['You, lost in thought.','Signature Session','#e4e4e8','#000'],['Game day.','Event','#6f9be0','#000'],['Slow\nnight.','Editorial Session','#b8650f','#fff'],['Dance.','Event','#6b2737','#fff'],['Sun\'s out.','Signature Session','#f3e27a','#000','#fff'],['Let the tide\ncome in.','Signature Session','#b7cfe2','#000'],['Solid as\na rock.','Signature Session','#3fbf8f','#000','#fff'],['Own it.','Signature Session','#c4c4c4','#fff'],
    ['Everybody\nup.','Family','#d9c7a8','#000'],['Stay up late.','Editorial Session','#c94a16','#fff'],['Go on, laugh.','Signature Session','#2f5a36','#fff'],['Shoes off.','Event','#f3c6d2','#000']);
  // the frame holds one photograph; the session nearest the middle of the screen opens over it like an iris
  const shoot=$('.shoot'),view=$('.view'),shots=rooms.map(li=>{const p=$('picture',li).cloneNode(true);p.removeAttribute('data-slot');$('img',p).alt='';view.append(p);return p});let now=-1;
  shots[0].classList.add('on');shoot.classList.add('live');view.onclick=()=>openRoom(rooms[now]);
  const pick=i=>{if(i===now)return;rooms.forEach((li,k)=>li.classList.toggle('now',k===i));const old=now;now=i;if(!wide.matches)return;shots.forEach((p,k)=>{p.classList.toggle('on',k===i);p.classList.toggle('was',k===old)});if(old>=0)openUp(shots[i])};
  onScroll(()=>{const m=innerHeight*.5;let b=0,d=1e9;rooms.forEach((li,i)=>{const r=li.getBoundingClientRect(),x=Math.abs((r.top+r.bottom)/2-m);if(x<d)d=x,b=i});pick(b)});
  // on a phone each photograph opens once, as it arrives
  if(!calm&&!wide.matches){const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);openUp(e.target)}}),{threshold:.25});rooms.forEach(li=>io.observe($('picture',li)))}
  // reviews: swipe, or press a name
  const said=$('.said'),who=$('.who');[...said.children].forEach((li,i)=>{const b=document.createElement('button');b.type='button';b.textContent=$('footer',li).textContent;b.onclick=()=>said.scrollTo({left:i*said.clientWidth,behavior:calm?'auto':'smooth'});who.append(b)});
  const mark=()=>[...who.children].forEach((b,i)=>b.setAttribute('aria-current',i===Math.round(said.scrollLeft/said.clientWidth)));said.addEventListener('scroll',mark,{passive:true});mark();
  // the autofocus frame: hunts with the pointer, locks red onto whatever can be pressed
  if(mouse&&!calm){const c=document.createElement('div');c.className='cur';c.innerHTML='<i></i><i></i><i></i><i></i>';document.body.append(c);const I=[...c.children];let mx=0,my=0,el=null;
    const go=chase(([l,t,r,b])=>{[[l,t],[r-13,t],[r-13,b-13],[l,b-13]].forEach(([x,y],i)=>{I[i].style.left=x+'px';I[i].style.top=y+'px'})},55);
    const aim=()=>{const lock=el&&el.isConnected&&el.getBoundingClientRect();c.classList.toggle('lock',!!lock);if(lock){const p=el.matches('.view,picture')?-22:7;go([lock.left-p,Math.max(lock.top,p<0?0:-99)-p,lock.right+p,Math.min(lock.bottom,p<0?innerHeight:1e5)+p])}else go([mx-24,my-24,mx+24,my+24])};
    addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;el=e.target.closest?.('a,button:not(#shut),.view,.shoot picture');c.classList.toggle('on',!e.target.closest?.('.form,.stage,.viewer,#shut'));aim()});addEventListener('scroll',()=>{el=document.elementFromPoint(mx,my)?.closest('a,button:not(#shut),.view');aim()},{passive:true});document.documentElement.addEventListener('pointerleave',()=>c.classList.remove('on'))}
}
