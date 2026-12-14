import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export function createRoom(canvas, enter, project) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 1, 0.1, 150)
  const { PI, sin, cos } = Math
  const group = (x, y, z, parent = scene) => {
    const g = new T.Group()
    g.position.set(x, y, z)
    parent.add(g)
    return g
  }
  const materials = new Map()
  function mesh(geo, color, x, y, z, p = scene) {
    if (!materials.has(color))
      materials.set(
        color,
        color.isMaterial
          ? color
          : new T.MeshStandardMaterial({ color, roughness: 0.76 }),
      )
    const m = new T.Mesh(geo, materials.get(color))
    m.position.set(x, y, z)
    m.castShadow = m.receiveShadow = true
    p.add(m)
    return m
  }
  const box = (w, h, d, c, x, y, z, r = 0, p) =>
    mesh(
      r ? new RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d),
      c,
      x,
      y,
      z,
      p,
    )
  const cyl = (r, h, c, x, y, z, p, b = r) =>
    mesh(new T.CylinderGeometry(r, b, h, 32), c, x, y, z, p)
  function wire(points, r, c, p) {
    return mesh(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((a) => new T.Vector3(...a))),
        36,
        r,
        8,
      ),
      c,
      0,
      0,
      0,
      p,
    )
  }
  const pink = 0xeeb7cc,
    rose = 0xb27c92,
    ink = 0x393238,
    metal = 0x79767b,
    white = 0xfff6eb
  const light = new T.DirectionalLight(0xfff4e9, 2.12)
  light.position.set(-4, 11, 5)
  light.castShadow = true
  Object.assign(light.shadow.camera, {
    left: -8,
    right: 8,
    top: 8,
    bottom: -8,
    near: 0.1,
    far: 30,
  })
  light.shadow.mapSize.set(2048, 2048)
  light.shadow.normalBias = 0.012
  light.shadow.radius = 5
  const rim = new T.DirectionalLight(0xfff1ff, 1.5)
  rim.position.set(3, 6, -4)
  scene.add(light, rim, new T.HemisphereLight(0xfff9ff, 0xc7aaba, 1.65))
  const floor = mesh(
    new T.PlaneGeometry(100, 100),
    new T.ShadowMaterial({ opacity: 0.036 }),
    0,
    0,
    0,
  )
  floor.rotation.x = -PI / 2
  floor.castShadow = false
  const shade = document.createElement('canvas')
  shade.width = shade.height = 128
  const ctx = shade.getContext('2d'),
    grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, '#271e29')
  grad.addColorStop(0.52, '#271e2980')
  grad.addColorStop(1, '#271e2900')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 128, 128)
  const texture = new T.CanvasTexture(shade)
  function shadow(x, y, z, w, d, opacity = 0.6, p) {
    const m = mesh(
      new T.PlaneGeometry(w, d),
      new T.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity,
        depthWrite: false,
      }),
      x,
      y + 0.005,
      z,
      p,
    )
    m.rotation.x = -PI / 2
    m.receiveShadow = m.castShadow = false
  }
  shadow(0.45, 0, -0.2, 11, 6, 0.68)
  shadow(0, 0, 0, 9, 4, 0.35)
  for (const x of [-3.72, 3.72]) {
    for (const z of [-1.55, 1.55]) {
      box(0.29, 3.18, 0.29, metal, x, 1.59, z, 0.018)
      shadow(x, 0, z, 1.35, 1.35)
      box(0.295, 0.08, 0.295, ink, x, 0.05, z)
    }
    box(0.16, 1.6, 3, 0xa6a3a4, x, 2.36, 0)
  }
  box(8, 0.18, 3.65, 0x373232, 0, 3.21, 0, 0.025)
  box(7.4, 1.4, 0.14, metal, 0, 2.4, -1.56)
  box(2.46, 1.64, 3, 0x656166, -2.38, 2.32, 0)
  for (const y of [1.91, 2.71]) {
    box(2.4, 0.75, 0.13, 0xa8a4a4, -2.38, y, 1.53, 0.02)
    box(0.58, 0.07, 0.13, ink, -2.38, y + 0.13, 1.69, 0.03)
    for (const x of [-2.64, -2.12])
      box(0.06, 0.065, 0.15, ink, x, y + 0.13, 1.64)
  }
  const desk = group(0, 3.3, 0)
  // Computer and CRT
  shadow(0, 0, -0.45, 4.5, 3.2, 0.96, desk)
  // Low desktop chassis with a flush drive and recessed power switch.
  box(2.58,.1,1.83,ink,0,.05,-.48,.02,desk)
  box(2.8,.76,2,pink,0,.46,-.48,.045,desk)
  box(.78,.265,.016,rose,.87,.405,.527,.008,desk)
  box(.75,.228,.02,0xdfa6bc,.87,.405,.54,.009,desk)
  box(.59,.034,.016,0x794c5d,.87,.445,.553,.006,desk)
  box(.125,.038,.023,pink,1.094,.338,.561,.007,desk)
  for(let i=0;i<3;i++)box(.038,.012,.01,rose,.59+i*.053,.337,.554,0,desk)
  mesh(new T.TorusGeometry(.055,.008,8,30,PI*1.65),rose,-1.14,.572,.525,desk).rotation.z=PI*.675
  box(.014,.052,.009,rose,-1.14,.61,.526,0,desk)
  shadow(0,.842,-.4,2.9,2,.65,desk)
  box(1.7,.078,1.37,0xd599af,0,.88,-.43,.024,desk)
  cyl(.53,.2,pink,0,1,-.43,desk)
  box(2.39,.22,1.78,pink,0,1.125,-.36,.028,desk)
  box(2.36,1.96,1.42,0xe1a6bc,0,2.24,-.67,.08,desk)
  for(const side of [-1,1])for(let i=0;i<12;i++)
    box(.014,.46,.035,rose,side*1.18,2.47,-1.19+i*.076,.004,desk)
  box(2.82,2.33,.68,pink,0,2.26,.197,.035,desk)
  // A continuous sloping bezel surrounds the inset glass.
  const rimPoints=[],rimFaces=[]
  for(const [w,h,z] of [[1.409,1.164,.523],[1.391,1.146,.691],[1.37,1.125,.711],[1.26,1.02,.711],[1.121,.849,.606]]){
    const n=rimPoints.length/3
    rimPoints.push(-w,h,z,-w,-h,z,w,-h,z,w,h,z)
    if(n)for(let i=0;i<4;i++){
      const a=n+i,b=n+(i+1)%4
      rimFaces.push(a-4,b-4,b,a-4,b,a)
    }
  }
  const bezel=new T.BufferGeometry()
  bezel.setAttribute('position',new T.Float32BufferAttribute(rimPoints,3))
  bezel.setIndex(rimFaces)
  const facets=bezel.toNonIndexed()
  facets.computeVertexNormals()
  mesh(facets,pink,0,2.26,0,desk)
  box(2.25,1.704,.07,0x49393f,0,2.26,.573,.014,desk)
  cyl(.018,.016,0x754452,1.27,1.226,.713,desk).rotation.x=PI/2
  const screen = document.createElement('canvas')
  screen.width = 880
  screen.height = 660
  const display = new T.CanvasTexture(screen),
    c = screen.getContext('2d')
  display.colorSpace = T.SRGBColorSpace
  const photo=new Image()
  photo.onload=()=>{paint();render()}
  photo.src=(import.meta.env?'./':'./public/')+'mahi.jpg'
  function paint() {
    c.fillStyle = '#ffdfeb'
    c.fillRect(0, 0, 880, 660)
    // Miniature home view on the glass before the interactive overlay takes over.
    c.fillStyle='#fff'
    c.fillRect(0,0,880,22)
    c.fillRect(84,40,714,511)
    c.strokeStyle='#342b35'
    c.lineWidth=3
    c.strokeRect(84,40,714,511)
    c.fillStyle='#efb1cc'
    c.fillRect(86,42,710,18)
    c.fillStyle='#242027'
    c.font='22px Georgia'
    c.fillText('Mahi’s Portfolio',100,94)
    c.font='16px Arial'
    c.fillText('Home       About       Projects       Contact',448,94)
    c.font='54px Georgia'
    c.fillText("Hi, I'm",120,182)
    c.fillStyle='#d51972'
    c.font='italic 54px Georgia'
    c.fillText('Mahi',280,182)
    for(let i=0;i<5;i++){
      c.fillStyle='#db3779'
      c.fillRect(23,51+i*65,22,22)
      c.fillRect(123,255+i*34,13,13)
      c.fillStyle='#54454c'
      c.fillRect(149,259+i*34,217+i%3*29,5)
    }
    c.fillStyle='#d51972'
    c.fillRect(121,200,180,20)
    c.fillRect(121,446,88,28)
    c.fillStyle='#382844'
    c.fillRect(485,140,273,316)
    if(photo.naturalWidth)c.drawImage(photo,485,140,273,273)
    c.fillStyle='white'
    c.fillRect(302,606,276,43)
    for(let i=0;i<6;i++){
      c.fillStyle=i%2?'#ac4a80':'#efafca'
      c.fillRect(319+i*44,617,21,21)
    }
    for (let i = 0; i < 660; i += 5) {
      c.fillStyle = '#60244012'
      c.fillRect(0, i, 880, 2)
    }
    display.needsUpdate = true
  }
  paint()
  const panel = mesh(
    new T.PlaneGeometry(2.2, 1.65),
    new T.MeshBasicMaterial({ map: display }),
    0,
    2.26,
    0.614,
    desk,
  )
  panel.castShadow = false
  // Full-width keyboard with alphanumeric block, spacebar and number pad.
  box(3.06,.085,.92,0xd294af,-.14,.06,1.26,.036,desk)
  box(3.04,.05,.9,pink,-.14,.108,1.26,.024,desk)
  for(let row=0;row<5;row++)for(let i=0;i<20;i++){
    if(row===4&&i>3&&i<11)continue
    const space=row===4&&i===3
    box(space?1.137:.131,.075,.139,0xf2bdd2,
      -1.53+(space?6.5:i)*.144+(i>=16?.054:0),.167,.936+row*.159,.012,desk)
  }
  box(.46,.2,.69,pink,1.72,.106,1.27,.085,desk)
  box(.009,.008,.22,rose,1.72,.207,1.146,.003,desk)
  box(.39,.009,.008,rose,1.72,.207,1.258,.003,desk)
  wire(
    [
      [1.72, 0.11, 1],
      [1.85, 0.035, 0.48],
      [1.69, 0.026, -0.63],
      [1, 0.04, -1.57],
      [0.5, 0.15, -1.45],
    ],
    0.021,
    rose,
    desk,
  )
  wire(
    [
      [-0.8, 0.05, 1],
      [-1.52, 0.04, 0.72],
      [-1.5, 0.03, -1.11],
      [-1, 0.05, -1.54],
    ],
    0.02,
    ink,
    desk,
  )
  // Paper trays
  function papers(x, y, z, count, angle) {
    const pile = group(x, y, z, desk)
    pile.rotation.y = angle
    for (let i = 0; i < count; i++)
      box(
        1,
        0.034,
        1.25,
        i % 3 ? 0xe7e0dc : white,
        0,
        i * 0.035 + 0.02,
        0,
        0,
        pile,
      ).rotation.y = sin(i) * 0.029
    shadow(0, 0, 0, 1.7, 2, 0.75, pile)
    return pile
  }
  for (let i = 0; i < 2; i++) {
    const tray = group(-3.23, 0.04 + 0.46 * i, -0.42, desk)
    box(1.32, 0.06, 1.62, 0x927d71, 0, 0, 0, 0.02, tray)
    for (const x of [-0.63, 0.63])
      box(0.055, 0.45, 1.47, 0xaf9b8e, x, 0.22, -0.07, 0.02, tray)
    papers(-3.23, 0.08 + 0.46 * i, -0.43, i ? 13 : 6, 0)
  }
  papers(-2.02, 0, -0.67, 13, -0.25)
  const page = papers(-2.58, 0, 1.02, 1, -0.69)
  for (let i = 0; i < 10; i++)
    box(
      i % 3 ? 0.75 : 0.5,
      0.002,
      0.018,
      0xb7afb4,
      0,
      0.039,
      -0.46 + i * 0.09,
      0,
      page,
    )
  for (let i = 0; i < 2; i++) {
    const b = group(2.32 + i * 0.65, 0, -1, desk)
    box(0.45, 1.59, 1.08, 0xe4d4c5, 0, 0.8, 0, 0, b)
    for (const x of [-0.24, 0.24]) box(0.035, 1.68, 1.17, ink, x, 0.84, 0, 0, b)
    box(0.5, 1.68, 0.05, 0x41312d, 0, 0.84, 0.58, 0, b)
    cyl(0.116, 0.03, metal, 0, 0.26, 0.615, b).rotation.x = PI / 2
    cyl(0.084, 0.03, 0x20181c, 0, 0.26, 0.622, b).rotation.x = PI / 2
  }
  const cup=group(2.65,0,.61,desk)
  shadow(0,0,0,1.38,1,.8,cup)
  const profile=[[0,.016],[.195,.016],[.232,.028],[.244,.065],[.27,.651],[.263,.677],[.246,.68],[.231,.666],[.225,.54],[0,.54]]
  mesh(new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),48),white,0,0,0,cup)
  cyl(.227,.015,new T.MeshStandardMaterial({color:0x452516,roughness:.23}),0,.612,0,cup)
  mesh(new T.TorusGeometry(.145,.04,14,36),white,.31,.363,0,cup).scale.y=1.28
  // Soft particles rise along three curling paths, expanding and fading in the air.
  const puff=document.createElement('canvas')
  puff.width=puff.height=96
  const brush=puff.getContext('2d')
  const mist=brush.createRadialGradient(48,48,0,48,48,48)
  mist.addColorStop(0,'#fffefa')
  mist.addColorStop(.48,'#fffefa68')
  mist.addColorStop(1,'#fffefa00')
  brush.fillStyle=mist
  brush.fillRect(0,0,96,96)
  const vapor=new T.CanvasTexture(puff)
  const steam=Array.from({length:54},(_,i)=>{
    const sprite=new T.Sprite(new T.SpriteMaterial({map:vapor,transparent:true,depthWrite:false}))
    cup.add(sprite)
    return sprite
  })
  // Swivel chair
  const chair = group(1.18, 0, 3.08)
  chair.rotation.y = 0.78
  shadow(0, 0, 0, 4.2, 3.7, 0.55, chair)
  for (let i = 0; i < 5; i++) {
    const arm = group(0, 0, 0, chair)
    arm.rotation.y = (i * PI * 2) / 5
    box(0.15, 0.14, 1.17, ink, 0, 0.35, 0.56, 0.028, arm).rotation.x = 0.1
    cyl(0.12, 0.13, ink, 0, 0.13, 1.07, arm).rotation.z = PI / 2
    shadow(0, 0, 1.07, 0.5, 0.5, 0.8, arm)
  }
  cyl(0.135, 1.35, ink, 0, 0.91, 0, chair)
  cyl(0.195, 0.53, 0x4b484b, 0, 0.59, 0, chair)
  box(1.46, 0.23, 1.53, ink, 0, 1.54, 0, 0.1, chair)
  box(2.44, 0.59, 2.2, 0xddd2cc, 0, 1.87, 0, 0.225, chair)
  wire(
    [
      [0, 1.54, 0.68],
      [0, 1.54, 1.25],
      [0, 1.72, 1.46],
      [0, 3.65, 1.55],
    ],
    0.127,
    metal,
    chair,
  )
  box(2.12, 1.48, 0.48, 0xe4d9d4, 0, 3.55, 1.12, 0.225, chair).rotation.x =
    0.075
  box(0.51, 0.56, 0.23, metal, 0, 3.55, 1.44, 0.06, chair)
  // Curved leaves
  const pot = group(5.16, 0, -0.77)
  shadow(0, 0, 0, 2.7, 2.5, 0.64, pot)
  cyl(0.75, 1.16, 0xf1eae5, 0, 0.59, 0, pot, 0.51)
  cyl(0.69, 0.04, ink, 0, 1.16, 0, pot)
  const foliage=[]
  for (let i = 0; i < 13; i++) {
    const pivot=group(0,1.15,0,pot)
    const branch = group(0, -1.15, 0, pivot)
    branch.rotation.y = 2.4 * i
    const h = 1.7 + i * 0.235,
      len = 1.18 + 0.38 * sin(i * 4)
    wire(
      [
        [0, 1, 0],
        [0.09, h * 0.5 + 0.54, 0],
        [0.32, h, 0],
      ],
      0.026,
      0x346043,
      branch,
    )
    const points = [],
      indices = []
    for (let j = 0; j <= 18; j++) {
      const t = j / 18,
        w = .36 * sin(PI*t)**.68 * (j>8 && j%3===0?.75:1)
      for (let k = -1; k <= 1; k++)
        points.push(
          0.32 + t * len,
          h +
            sin(t * 2.95) * 0.49 +
            t * ((i % 3) - 0.65) * 0.5 -
            Math.abs(k) * w * 0.48,
          k * w,
        )
      const a = j * 3
      if (j)
        for (let n = a; n < a + 2; n++)
          indices.push(n - 3, n - 2, n, n, n - 2, n + 1)
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
    foliage.push({pivot,geo,rest:geo.attributes.position.array.slice()})
    geo.setIndex(indices)
    geo.computeVertexNormals()
    mesh(
      geo,
      new T.MeshStandardMaterial({
        color: [0x61a778, 0x80bc86, 0x43825d][i % 3],
        side: T.DoubleSide,
      }),
      0,
      0,
      0,
      branch,
    )
  }
  // Stops: rotating room (0), desk (1), full desktop (2).
  let angle=-0.57, tilt=0.37, t=0, drag, moving=false
  let px=0, py=0, aimX=0, aimY=0, last=0
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const mix=T.MathUtils.lerp
  const target=new T.Vector3()
  const corners=[[-1.1,.825],[1.1,.825],[-1.1,-.825],[1.1,-.825]].map(([x,y])=>new T.Vector3(x,5.56+y,.614))
  function render(){
    const aspect=innerWidth/innerHeight
    const near=Math.min(1,t), zoom=Math.max(0,t-1), deskView=near-zoom
    const height=Math.max(19.5,(aspect<.85?13:16)/aspect)*(1-near)
      +Math.max(5.65,3.95/aspect)*deskView+Math.min(1.65,2.2/aspect)*zoom
    const radius=mix(54,8.6,near)
    camera.aspect=aspect
    camera.fov=2*Math.atan(height/(2*radius))*180/PI
    camera.updateProjectionMatrix()
    const a=angle*(1-near)-px*.065*deskView
    const b=tilt*(1-near)+(.205+py*.052)*deskView
    target.set(.38*(1-near)+px*Math.min(.62,aspect*.38)*deskView,
      2.79*(1-near)+(4.80-py*.33)*deskView+5.56*zoom,.49+.124*near)
    camera.position.set(radius*sin(a)*cos(b),radius*sin(b),radius*cos(a)*cos(b)).add(target)
    camera.lookAt(target)
    chair.visible=t<.44
    renderer.render(scene,camera)
    if(t>.48){
      // Keep the actual portfolio registered to the CRT as the camera moves.
      project(corners.map(point=>{
        const v=point.clone().applyMatrix4(camera.matrixWorldInverse)
        const depth=-v.z
        v.applyMatrix4(camera.projectionMatrix)
        return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2,depth]
      }),t)
    }else project(null,t)
  }
  function resize(){
    renderer.setPixelRatio(Math.min(devicePixelRatio,2))
    renderer.setSize(innerWidth,innerHeight)
    render()
  }
  resize()
  addEventListener('resize',resize)
  document.fonts.load('136px VT323').then(()=>{paint();render()})
  canvas.onpointerdown=e=>{
    if(moving||e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    drag={x:e.clientX,y:e.clientY,angle,tilt}
  }
  canvas.onpointermove=e=>{
    if(!drag||t!==0)return
    angle=drag.angle+(drag.x-e.clientX)*.006
    tilt=T.MathUtils.clamp(drag.tilt+(e.clientY-drag.y)*.004,.08,.97)
    render()
  }
  canvas.onpointercancel=()=>drag=null
  canvas.onpointerup=e=>{
    const click=drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7
    drag=null
    if(click)enter()
  }
  let wind=0,previousAngle=angle,previousX=0,elapsed=0
  function air(dt){
    const seconds=dt*.001
    elapsed+=seconds
    const time=elapsed
    // More movement for a fast drag, with a gentle return to the idle breeze.
    const rate=(angle-previousAngle+.48*(px-previousX))/Math.max(seconds,.008)
    previousAngle=angle
    previousX=px
    wind=mix(wind,T.MathUtils.clamp(rate,-2,2),1-Math.exp(-seconds*4))
    const gust=.64*sin(1.76*time)+.32*sin(3.18*time+.8)+.55*wind
    foliage.forEach(({pivot,geo,rest},i)=>{
      const phase=i*.74
      pivot.rotation.z=(.041+.002*i)*(gust+.42*sin(time*2.06+phase))
      pivot.rotation.x=.033*cos(time*1.6+phase)+.018*wind
      const attr=geo.attributes.position
      for(let k=0;k<attr.count;k++){
        const f=Math.floor(k/3)/18
        const ripple=.105*sin(time*3.25+phase-f*2.4)+.052*gust
        attr.setY(k,rest[3*k+1]+f*f*ripple+rest[3*k+2]*.2*f*cos(time*2.5+phase))
      }
      attr.needsUpdate=true
      geo.computeVertexNormals()
    })
    steam.forEach((p,i)=>{
      const strand=i%3
      const u=(i/54+time*(.47+.043*strand))%1
      const phase=4.6*u-2.7*time+strand*2
      const width=.092+u*.25
      p.position.set((strand-1)*.078+(.022+.061*u)*sin(phase)+u*u*(.13+.06*gust),
        .636+u*(1.02+.12*strand),.041*cos(phase+strand))
      p.scale.set(width,width*1.95,1)
      p.material.opacity=.15*Math.min(1,7*u)*Math.pow(1-u,1.26)
      p.material.rotation=.38*cos(phase)
    })
  }
  air(0)
  render()
  function orbit(now){
    const dt=Math.min(64,now-last)
    last=now
    if(!document.hidden&&!reduced.matches&&t<2)air(dt)
    if(!moving&&!document.hidden&&!reduced.matches){
      if(!t){
        if(!drag)angle+=dt*.00019
        render()
      }else if(t===1){
        const gain=1-Math.exp(-dt/145)
        px=mix(px,aimX,gain)
        py=mix(py,aimY,gain)
        render()
      }
    }
    requestAnimationFrame(orbit)
  }
  requestAnimationFrame(orbit)
  return {
    look(x,y){aimX=x;aimY=y},
    move(stop){
      moving=true
      const start=performance.now(),initial=t
      const duration=reduced.matches?0:Math.min(stop,t)===0?1300:850
      angle=Math.atan2(sin(angle),cos(angle))
      return new Promise(resolve=>{
        function step(now){
          const f=duration?T.MathUtils.clamp((now-start)/duration,0,1):1
          t=mix(initial,stop,f*f*(3-2*f))
          render()
          if(f<1)requestAnimationFrame(step)
          else{
            moving=false
            if(stop!==1)px=py=aimX=aimY=0
            resolve()
          }
        }
        requestAnimationFrame(step)
      })
    }
  }
}
