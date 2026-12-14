import {scene} from './desk.js?v=desk3'
// Branch deployments serve public/ in place. Vite serves its contents at the root.
const assets = import.meta.env ? './' : './public/'
const $=selector=>document.querySelector(selector)
const github='https://github.com/techmahibot'
const email='mahisinghparashar@gmail.com'
const links='<a href="'+github+'">GitHub ↗</a> <a href="https://www.linkedin.com/in/mahi-manjari-singh/">LinkedIn ↗</a> <a href="mailto:'+email+'">'+email+'</a>'
const projects=[
 ['LocalMind AI','localmind-ai','localmind','FastAPI · Ollama · React','I built the APIs that stream replies from a local language model. A group can share one computer running the model and ask questions about documents without uploading them to a cloud service.'],
 ['MediBridge','MediBridge','medibridge','Next.js · FastAPI · PostgreSQL','I built a review screen for lab reports. Readers can compare results from different visits, check the units and jump back to the exact PDF page for a reading.'],
 ['CampusPilot AI','AI_Campus_Codex','campuspilot','React · Express · Prisma','I worked on turning exams, assignments and available study time into a plan. The calendar puts upcoming deadlines next to classes so students can see which tasks fit between lectures.'],
 ['PharmaFlow','pharma_flow','pharma','JavaScript · Firestore · Chart.js','I brought stock counts and expiry dates into one dashboard so pharmacy staff can spot products that need attention before placing the next order.']
]
const tools='<h3>Languages</h3>Python · JavaScript · TypeScript · SQL · HTML · CSS<h3>Frameworks & libraries</h3>React · Next.js · Express · FastAPI · Flask<h3>Tools & databases</h3>Git · Ollama · Prisma · PostgreSQL · SQLite · Firestore'
const portrait='<img class="portrait" src="'+assets+'mahi.jpg" alt="Mahi Manjari Singh in lavender ASCII art">'
const summary=projects.map(([name,repo,id,stack,copy])=>'<h3><a href="'+github+'/'+repo+'">'+name+' ↗</a> · '+stack+'</h3><p>'+copy+'</p>').join('')
const facts=['✦|B.Tech CSE at <b>Newton School of Technology</b>','⌖|Based in <b>Bengaluru, India</b>','⌘|Offline document assistant · <b>LocalMind AI</b>','✚|Lab report comparison · <b>MediBridge</b>','◷|Study planning · <b>CampusPilot AI</b>'].map(line=>{
 const [icon,copy]=line.split('|')
 return '<div class="fact"><span>'+icon+'</span><span>'+copy+'</span></div>'
}).join('')
const pages={
 Home:`<div class="hero"><div><h1>Hi, I'm <em>Mahi</em></h1><span class="tag">Frontend Developer</span><span class="tag">CSE Student</span>${facts}
 <div class="actions"><button class="pill" data-page="Resume">View resume</button><button class="pill light" data-page="Projects">See my work</button></div></div>
 <div class="photos">${portrait}<img src="${assets}project-localmind.svg" alt="LocalMind AI"><img src="${assets}project-medibridge.svg" alt="MediBridge"><img src="${assets}dino-run.svg" alt="My pixel dinosaur under a violet sky"></div></div>
 <section><h2>What I’ve <em>worked on</em></h2>${summary}</section><section><h2>What I <em>work with</em></h2>${tools}</section>`,
 About:`<h2>About <em>me</em></h2><p>I’m Mahi Manjari Singh, a computer science student at Newton School of Technology in Bengaluru. I like building tools around small questions I keep running into. Where did this number in a report come from? What can I finish in the hour before my next class?</p>
 <p>Those questions led me to MediBridge and CampusPilot. My favorite part of MediBridge is a small detail. When you click a reading, you can go straight to the page it came from.</p>
 <img class="wide" src="${assets}dino-run.svg" alt="A silver pixel dinosaur with a pink bow">
 <p>With LocalMind AI, I worked on the other side of the screen, connecting a browser to a model running on a local machine. Seeing the first words appear while the rest of the answer was still being generated made streaming click for me.</p><button class="pill" data-page="Projects">See my work</button>`,
 Projects:'<h2>What I’ve <em>built</em></h2><div class="cards">'+projects.map(([name,repo,id,stack,copy],i)=>`<div class="card">${i?'':'<span class="tag">FEATURED</span>'}<h3>${name}</h3><small class="accent">${stack}</small><img src="${assets}project-${id}.svg" alt="${name} preview"><p>${copy}</p><a href="${github}/${repo}">View on GitHub ↗</a> ${i===1?'<a href="https://medibridge-fawn-three.vercel.app">Live demo ↗</a>':''}</div>`).join('')+'</div>',
 Contact:`<div class="contact"><div><h2>Let's <em>talk</em></h2><p>Have a project in mind or a question about something I built? I’d love to hear from you.</p><form id="contact">
 <label>Name<input required name="sender" autocomplete="name" placeholder="Alice"></label><label>Email<input type="email" name="email" required autocomplete="email" placeholder="alice@company.com"></label>
 <label>Message<textarea name="message" required rows="5" placeholder="Tell me about your idea…"></textarea></label><button class="pill">Open email draft ↗</button></form><button id="copy" class="accent" style="margin-top:14px">Copy email</button></div><div>${portrait}${links}</div></div>`,
 Resume:`<button class="pill print" style="float:right" onclick="window.print()">Print / Save PDF</button><h2>Mahi Manjari <em>Singh</em></h2>Bengaluru, India · ${links}<h3>Education</h3>B.Tech in Computer Science and Engineering · Newton School of Technology<h3>Selected projects</h3>${summary}${tools}`
}
const apps=['My Portfolio','VS Code','Safari','Terminal','Credits','Recycle Bin']
// Shared artwork for launcher, dock and title bars. The compass has 60 graduations.
const ticks=Array.from({length:60},(_,i)=>
  '<path transform="rotate('+i*6+' 32 32)" d="M32 2.5V'+(i%5===0?9:6.8)+'"/>'
).join('')
const symbols=[
  // Graduation cap, profile and curled ponytail
  `<g fill="#e72888">
    <path d="M2 6L27 2L47 5L24 10Z"/>
    <path d="M3 6H4V15L5.5 22H1L2.5 15ZM11 8L24 10.8L42 7Q47 11 47 22C47 34 43 41 36 42C29 42 28 48 30 58L32 61H16L18 57Q20 46 15 47C8 48 7 46 8 43L7 41L8 39L6.5 38L7.5 35L5 34Q3 33 5 31L10 25L7 23L10 23Q8 18 12 13Z"/>
    <path d="M37 6C47 1 62 3 63 15C65 29 50 44 52 52C54 61 64 57 61 52C60 50 56 51 58 54L56 54C52 48 63 46 64 53C65 62 47 63 49 49C51 36 57 17 46 14Z"/>
  </g>`,
  `<g stroke-linejoin="round">
    <path fill="#bb397a" d="M46 3L61 10V54L46 61L3 23Q1 21 3 19L8 15Q9 14 11 15L46 40Z"/>
    <path fill="#d93886" d="M46 3L61 10L11 49Q9 50 8 49L3 45Q1 43 3 41Z"/>
    <path fill="#ec519e" d="M45 3Q46 2 48 3L61 9Q63 10 63 12V52Q63 54 61 55L48 61Q46 62 44 60L40 57Q45 60 45 55V9Q45 4 40 7Z"/>
  </g>`,
  `<circle cx="32" cy="32" r="31.8" fill="#f3c4d1"/>
   <circle cx="32" cy="32" r="30.7" fill="none" stroke="#fff6f7"/>
   <g stroke="#fff" stroke-width="1.1">${ticks}</g>
   <path fill="#fff" d="M15 50L27.5 27.5L36.5 36.5Z"/>
   <path fill="#e49aaf" d="M49 14L36.5 36.5L27.5 27.5Z"/>
   <path fill="#ac566c" opacity=".22" d="M49 14L36.5 36.5L15 50Z"/>`,
  `<rect x="2" y="6" width="60" height="52" rx="8" fill="#392333"/>
   <path d="M2 21V14Q2 6 10 6H54Q62 6 62 14V21Z" fill="#efbfd4"/>
   <g fill="white"><circle cx="12" cy="13.5" r="2.25"/><circle cx="21" cy="13.5" r="2.25"/><circle cx="30" cy="13.5" r="2.25"/></g>
   <path d="M14 31L22 38L14 45M29 46H46" fill="none" stroke="#f8d9e9" stroke-width="4.7" stroke-linecap="round" stroke-linejoin="round"/>`,
  `<g stroke="#ea398e" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" fill="none">
    <path d="M6 52V3H41M14 60V11H43L56 24V60ZM43 11V24H56M22 31H31M22 38H37M22 45H42"/>
  </g>`,
 '<path d="M4 5H28L25 30H7Z" fill="#c3bfce"/><path d="M9 9L11 26M16 9V26M23 9L21 26" stroke="white"/>'
]
const icon=i=>'<svg viewBox="0 0 '+(i===5?'32 32':'64 64')+'" aria-hidden="true">'+symbols[i]+'</svg>'
const windows=[]
let layer=1,current=0
function focusApp(i){
  current=i
  $('#active').textContent=apps[i]
  windows[i].style.zIndex=++layer
}
function go(name){
  openApp(0)
  const win=windows[0],main=win.querySelector('main')
  win.querySelectorAll('nav button').forEach(b=>b.classList.toggle('selected',b.textContent===name&&name!=='Resume'))
  main.innerHTML='<article>'+pages[name]+'</article>'
  main.scrollTop=0
  if(name==='Contact')$('#copy').onclick=async e=>{
    const b=e.currentTarget
    try{await navigator.clipboard.writeText(email);b.textContent='Copied!'}catch{b.textContent=email}
  }
  if(name==='Contact')$('#contact').onsubmit=e=>{
    e.preventDefault()
    const data=new FormData(e.target)
    location.href='mailto:'+email+'?subject='+encodeURIComponent('Portfolio enquiry from '+data.get('sender'))+'&body='+encodeURIComponent(data.get('message')+'\n\n'+data.get('sender')+' · '+data.get('email'))
  }
}
function openApp(i){
  if(windows[i]){
    windows.forEach((win,j)=>{if(i!==j)win?.classList.remove('max')})
    windows[i].hidden=false
    focusApp(i)
    return
  }
  windows.forEach(win=>win?.classList.remove('max'))
  const w=document.createElement('div')
  windows[i]=w
  w.className='window'+(i?' tool':'')+([1,3].includes(i)?' dark':'')
  w.innerHTML='<div class="bar">'+icon(i)+apps[i]+'<button aria-label="Minimize">_</button><button aria-label="Maximize">□</button><button aria-label="Close">×</button></div>'+(i?'':'<nav><button class="brand" data-page="Home">Mahi’s Portfolio</button>'+Object.keys(pages).map(p=>'<button data-page="'+p+'" class="'+(p==='Resume'?'pill':'')+'">'+p+'</button>').join('')+'</nav>')+'<main></main>'
  $('#desktop').append(w)
  const bar=w.firstChild,main=w.lastChild,dock=$('footer').children[i]
  dock.classList.add('running')
  w.onpointerdown=()=>focusApp(i)
  bar.onpointerdown=e=>{
    if(e.target.closest('button')||w.classList.contains('max')||innerWidth<=800)return
    const x=e.clientX-w.offsetLeft,y=e.clientY-w.offsetTop
    bar.setPointerCapture(e.pointerId)
    bar.onpointermove=ev=>{
      w.style.left=Math.min(innerWidth-w.offsetWidth,Math.max(0,ev.clientX-x))+'px'
      w.style.top=Math.min(innerHeight-50,Math.max(26,ev.clientY-y))+'px'
    }
    bar.onlostpointercapture=()=>bar.onpointermove=null
  }
  const [min,max,close]=bar.querySelectorAll('button')
  min.onclick=()=>{w.hidden=true;sync()}
  max.onclick=()=>w.classList.toggle('max')
  bar.ondblclick=e=>{if(!e.target.closest('button'))max.click()}
  close.onclick=()=>{w.remove();windows[i]=null;dock.classList.remove('running');sync()}
  focusApp(i)
  if(!i)return go('Home')
  if(i===1){
    main.innerHTML='<b>EXPLORER　 /　 mahi.js</b><textarea aria-label="Code editor" spellcheck="false"></textarea><small>JavaScript　 ·　 Local scratchpad</small>'
    main.querySelector('textarea').value='const mahi = '+JSON.stringify({name:'Mahi Manjari Singh',location:'Bengaluru',projects:projects.map(p=>p[0]),github},null,2)
  }
  if(i===2){
    main.className='search'
    main.innerHTML='<h2>Safari</h2><form><input type="search" required aria-label="Search" placeholder="Search the web…" name="q"></form>'+links+'<button data-page="Resume">Resume</button>'
    main.querySelector('form').onsubmit=e=>{e.preventDefault();window.open('https://www.google.com/search?q='+encodeURIComponent(e.target.elements.q.value),'_blank','noopener')}
  }
  if(i===3){
    main.innerHTML='<pre>Welcome to Mahi’s Terminal\nType help to see commands.</pre><form>mahi@desk ~ % <input aria-label="Terminal input" autocomplete="off"></form>'
    const log=main.firstChild,input=main.querySelector('input')
    input.focus()
    main.lastChild.onsubmit=e=>{
      e.preventDefault()
      const cmd=input.value.trim().toLowerCase()
      input.value=''
      log.textContent+='\nmahi@desk ~ % '+cmd+'\n'
      const page=Object.keys(pages).find(p=>p.toLowerCase()===cmd)
      if(page)go(page)
      else if(cmd==='clear')log.textContent=''
      else if(cmd==='exit')close.click()
      else log.textContent+=({help:'home about projects contact resume whoami ls clear exit',whoami:'Mahi Manjari Singh · CSE · Bengaluru',ls:projects.map(p=>p[0]).join('\n')})[cmd]||'Unknown command. Try help.'
      main.scrollTop=main.scrollHeight
    }
  }
  if(i===4)main.innerHTML='<h2>Desk <em>credits</em></h2><p>Mahi Manjari Singh · <a href="'+github+'">techmahibot</a></p><p>Design inspired by <a href="https://jevanb.netlify.app/">Jevan Bhatti’s portfolio</a>. Built with CSS 3D transforms and JavaScript. Typography set in Instrument Serif, DM Sans and Space Mono.</p><p>Choose an app in the dock to open it. Drag a title bar to move a window or double-click to resize it. Exit returns to the desk.</p>'
  if(i===5)main.innerHTML='<h2>Recycle <em>Bin</em></h2>The bin is empty.'
}
function sync(){
  const top=windows.filter(w=>w&&!w.hidden).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0]
  if(top)focusApp(windows.indexOf(top))
  else $('#active').textContent='Desktop'
}
for(const selector of ['aside','footer'])apps.forEach((name,i)=>{
 if(selector==='aside'&&i===5)return
 const b=document.createElement('button')
 b.title=name
 b.setAttribute('aria-label',name)
 b.innerHTML=icon(i)+(selector==='aside'?name:'')
 b.onclick=()=>openApp(i)
 $(selector).append(b)
})
$('#desktop').onclick=e=>{if(e.target.dataset.page)go(e.target.dataset.page)}
$('#help').onclick=()=>openApp(4)
$('#view').onclick=()=>{if(!windows[current]||windows[current].hidden)openApp(0);windows[current].classList.toggle('max')}
function clock(){
 const now=new Date()
 $('time').textContent=now.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+'　'+now.toTimeString().slice(0,5)
}
clock()
setInterval(clock,10000)
function size(){
 scene.style.setProperty('--size',Math.min(innerWidth/550,innerHeight/880))
 if(innerWidth<=800)windows.forEach(w=>{if(w)w.style.left=w.style.top=''})
}
size()
addEventListener('resize',size)
const intro=$('#intro'), desktop=$('#desktop'), welcome=$('#welcome')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let stop=0, busy=false, camera
function project(points,t){
  if(!desktop.classList.contains('preview'))return
  desktop.style.opacity=String(Math.max(0,Math.min(1,(t-.5)*4)))
  if(!points)return
  const [[x,y,z],[r,s,rz],[u,v,uz]]=points
  // Perspective divide mirrors the Three.js camera, including the far corner.
  const a=rz/z,b=uz/z
  const f=Math.max(0,t-1)
  const w=1280+(innerWidth-1280)*f,h=960+(innerHeight-960)*f
  desktop.style.width=w+'px'
  desktop.style.height=h+'px'
  desktop.style.transform='matrix3d('+[
    (r*a-x)/w,(s*a-y)/w,0,(a-1)/w,
    (u*b-x)/h,(v*b-y)/h,0,(b-1)/h,
    0,0,1,0,x,y,0,1
  ].join(',')+')'
}
function fallbackSize(){
  scene.style.setProperty('--close',Math.min(innerWidth/136,innerHeight/191))
}
fallbackSize()
addEventListener('resize',fallbackSize)
async function travel(next){
  if(busy||next===stop)return
  busy=true
  scene.style.translate=""
  intro.disabled=true
  welcome.hidden=true
  intro.hidden=false
  intro.toggleAttribute('data-close',next!==0)
  if(!windows[0])openApp(0)
  desktop.inert=true
  desktop.classList.add('preview')
  desktop.hidden=!camera
  if(stop===0)desktop.style.opacity=0
  if(camera){
    await camera.move(next)
  }else if(!reduce.matches&&next===2){
    await scene.animate([{opacity:1},{opacity:0,scale:3}],{duration:400}).finished
  }
  stop=next
  intro.hidden=stop===2
  intro.disabled=false
  desktop.hidden=stop===0||(!camera&&stop===1)
  if(stop!==1){
    desktop.classList.remove('preview')
    desktop.removeAttribute('style')
    desktop.inert=false
  }
  welcome.hidden=stop!==1
  intro.setAttribute('aria-label',stop===1?'Zoom into monitor':'Enter Mahi’s portfolio')
  busy=false
  if(stop===2){
    if(!windows.some(win=>win&&!win.hidden))openApp(0)
    $('#exit').focus({preventScroll:true})
  }else intro.focus({preventScroll:true})
}
intro.onclick=e=>{
  if(e.target===$('#room')&&e.detail)return
  travel(stop+1)
}
$('#zoom').onclick=()=>travel(2)
$('#overview').onclick=()=>travel(0)
$('#exit').onclick=()=>travel(1)
intro.focus()
function look(x,y){
  if(stop!==1||busy||reduce.matches)return
  if(camera)camera.look(x,y)
  else scene.style.translate=(-x*4)+'vw '+(-y*4)+'vh'
}
addEventListener('pointermove',e=>look(e.clientX*2/innerWidth-1,e.clientY*2/innerHeight-1))
document.documentElement.addEventListener('pointerleave',()=>look(0,0))
addEventListener('wheel',e=>{
  if(stop===1&&!busy&&camera){
    const view=windows[current]?.querySelector('main')
    if(view)view.scrollTop+=e.deltaY
  }
},{passive:true})
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||busy)return
  if(stop===1)travel(0)
  else if(stop===2){
    const win=windows[current]
    if(current&&win&&!win.hidden)win.querySelector('[aria-label="Minimize"]').click()
    else travel(1)
  }
})
import('./room.js?v=breeze1').then(({createRoom})=>{
 if(stop||busy)return
 const canvas=$('#room')
 camera=createRoom(canvas,()=>intro.click(),project)
 canvas.hidden=false
 canvas.dataset.engine='Three.js'
 scene.hidden=true
 canvas.addEventListener('webglcontextlost',()=>{
   camera=null
   canvas.hidden=true
   scene.hidden=false
   if(stop===1)desktop.hidden=true
 })
}).catch(error=>console.warn('Using the CSS desk',error))
