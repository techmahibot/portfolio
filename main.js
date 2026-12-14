import '@fontsource/vt323/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './style.css'

const $ = (s) => document.querySelector(s)
const git = 'https://github.com/techmahibot'
const email = 'mahisinghparashar@gmail.com'
const projects = [
  [
    'MediBridge',
    'MediBridge',
    'I built a lab report viewer that lines up readings across visits. Each result links back to the page it came from, so you can check the units and reference ranges in the original PDF.',
    'Next.js · FastAPI · PostgreSQL',
  ],
  [
    'LocalMind AI',
    'localmind-ai',
    'A chatbot that runs on one computer and serves everyone on the local network. I built the APIs for streaming replies and answering questions about files offline.',
    'React · FastAPI · Ollama',
  ],
  [
    'CampusPilot AI',
    'AI_Campus_Codex',
    'I built the academic planning tools for a shared student workspace. Students can turn exam dates and assignment deadlines into a study plan alongside their timetable.',
    'React · Express · Prisma',
  ],
  [
    'PharmaFlow',
    'pharma_flow',
    'A pharmacy dashboard that puts stock levels and expiry dates together. Staff can find a product and see which items need attention before the next restock.',
    'JavaScript · Firestore · Chart.js',
  ],
]
const link = (url, label) =>
  `<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`
const work = projects
  .map(
    ([name, repo, desc, stack], i) =>
      `<section><h3>${name}</h3><small>${stack}</small><p>${desc}</p>${link(git + '/' + repo, 'Source code')} ${i ? '' : link('https://medibridge-fawn-three.vercel.app', 'Live demo')}</section>`,
  )
  .join('')
const bio =
  '<h1>Mahi Singh</h1>Frontend developer · Bengaluru, India<p>I’m a B.Tech computer science student. I like building interfaces that help people make sense of scattered information, from lab results in separate PDFs to deadlines across a semester.</p>'
const tools =
  '<h3>Frontend</h3>React, Next.js, TypeScript, JavaScript, Vite, Tailwind CSS<h3>APIs and data</h3>Python, FastAPI, Node.js, Express, Prisma, PostgreSQL, SQLite, MongoDB<h3>AI and tools</h3>Ollama, Gemini, LangGraph, Git, GitHub'
const contact = `<p><a href="mailto:${email}">${email}</a></p>${link('https://www.linkedin.com/in/mahi-manjari-singh/', 'LinkedIn')} ${link(git, 'GitHub')}`
const apps = [
  [
    'About me',
    '<path fill="#ffd4b5" d="M5 4h10v10H5z"/><path fill="#553547" d="M3 15V6h2V3h2V2h6v1h2v2h2v10h-3V8l-3-3-5 3v7z"/><path fill="#f382ab" d="M4 19v-3h3v-2h6v2h3v3z"/><path d="M8 9v2m4-2v2"/>',
    bio +
      '<blockquote>Full-time learner, part-time coder.</blockquote>' +
      link(git, '@techmahibot'),
  ],
  [
    'Projects',
    '<path fill="#feae64" d="M1 16V3h7l2 2h8v11z"/><path fill="#fff" d="M4 6h12v8H4z"/><path fill="#ffdf81" d="M1 17l2-9h16l-2 9z"/>',
    work,
  ],
  [
    'Skills',
    '<path fill="#c8b2ff" d="M1 3h18v12H1zM7 15h6v2h2v1H5v-1h2z"/><path fill="#fff" d="M3 5h14v8H3z"/><path fill="none" d="M7 7 5 9l2 2m6-4 2 2-2 2m-2-5-2 6"/>',
    tools,
  ],
  [
    'Résumé',
    '<path fill="white" d="M4 1h9l4 4v14H4z"/><path fill="#ffaace" d="M13 1v5h4M6 5h4v3H6zM6 11h9m-9 2h9m-9 2h6"/>',
    '<button id="print">Print / Save PDF</button>' +
      bio +
      contact +
      tools +
      '<h2>Selected projects</h2>' +
      work,
  ],
  [
    'Contact',
    '<path fill="#fff" d="M1 5h18v12H1z"/><path fill="#ffaaca" d="M1 5l9 7 9-7zm6 6-6 6m12-6 6 6"/>',
    '<h2>Get in touch</h2>' +
      contact +
      '<p><button id="copy">Copy email</button></p>',
  ],
]
let zoom,
  open = false,
  audio,
  sound = false,
  selected
function tone(hz = 580) {
  if (!sound) return
  audio ??= new AudioContext()
  const osc = audio.createOscillator(),
    gain = audio.createGain()
  osc.type = 'square'
  osc.frequency.value = hz
  gain.gain.setValueAtTime(0.032, audio.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.16)
  osc.connect(gain).connect(audio.destination)
  osc.start()
  osc.stop(audio.currentTime + 0.17)
}
const win = $('article'),
  desk = $('#desktop'),
  help = $('dialog')
function closeWindow() {
  win.hidden = true
  selected?.focus()
}
$('.bar button').onclick = closeWindow
for (const [name, icon, html] of apps) {
  const b = document.createElement('button')
  b.innerHTML = `<svg aria-hidden="true" viewBox="0 0 20 20" shape-rendering="crispEdges">${icon}</svg>${name}`
  $('#icons').append(b)
  b.onclick = () => {
    selected = b
    win.hidden = false
    $('.bar strong').textContent = name
    $('#content').innerHTML = html
    $('#content').scrollTop = 0
    $('.bar button').focus()
    tone()
    if ($('#print')) $('#print').onclick = () => window.print()
    if ($('#copy'))
      $('#copy').onclick = async (e) => {
        const button = e.currentTarget
        try {
          await navigator.clipboard.writeText(email)
          button.textContent = 'Copied!'
        } catch {
          button.textContent = 'Select the email above to copy'
        }
      }
  }
}
function toggle() {
  open = !open
  tone(open ? 740 : 330)
  win.hidden = desk.hidden = true
  $('#enter span').textContent = open ? 'Back to desk' : 'Enter desktop'
  document.body.classList.toggle('inside', open)
  const done = () => {
    desk.hidden = !open
    if (open) $('#icons button').focus({ preventScroll: true })
  }
  if (zoom) zoom(open, done)
  else done()
}
$('#enter').onclick = toggle
$('#help').onclick = () => help.showModal()
$('dialog button').onclick = () => help.close()
$('#sound').onclick = (e) => {
  sound = !sound
  tone()
  e.currentTarget.title = sound ? 'Mute sound' : 'Enable sound'
  e.currentTarget.setAttribute('aria-label', e.currentTarget.title)
  $('#waves').setAttribute(
    'd',
    sound ? 'M15 8q4 4 0 8m3-11q7 7 0 14' : 'm16 9 6 6m0-6-6 6',
  )
}
if (!document.fullscreenEnabled) $('#full').hidden = true
$('#full').onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen()
document.addEventListener('keydown', (e) => {
  if (help.open) return
  if (e.key === 'Escape' && open && (!win.hidden || zoom))
    win.hidden ? toggle() : closeWindow()
  if (e.key === 'Enter' && !open && e.target === document.body) toggle()
})
const clock = () =>
  ($('time').textContent = new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }))
clock()
setInterval(clock, 10000)
try {
  const { createRoom } = await import('./room.js')
  zoom = createRoom($('#room'), toggle)
  if (open) zoom(true, () => {})
} catch (error) {
  console.warn(error)
  document.body.classList.add('simple')
  if (!open) toggle()
  $('footer').hidden = true
}
