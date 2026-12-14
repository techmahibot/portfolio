// Model space uses pixels. The camera faces the positive Z side.
const scene = document.querySelector('#scene')
function plane(x,y,z,w,h,rotation,paint,radius=0){
  const el=document.createElement('span')
  Object.assign(el.style,{width:w+'px',height:h+'px',transform:
    'translate3d('+x+'px,'+y+'px,'+z+'px) '+rotation+' translate(-50%,-50%)',
    background:paint,borderRadius:radius+'px'})
  scene.append(el)
  return el
}
function box(x,y,z,w,h,d,color){
  for(const side of [-1,1]){
    const face=plane(x,y,z+side*d/2,w,h,'',color)
    face.style.boxShadow='inset 0 0 5px #0003'
    plane(x+side*w/2,y,z,d,h,'rotateY(90deg)',color).style.filter='brightness(.74)'
    plane(x,y+side*h/2,z,w,d,'rotateX(90deg)',color).style.filter='brightness('+(side<0?1.18:.6)+')'
  }
}
const metal='#646069',pink='#e2a3bc',paper='#e6deda',ink='#433a40'
function shadow(x,y,z,w,h){
  plane(x,y,z,w,h,'rotateX(90deg)','radial-gradient(ellipse,#281f2b70,transparent 70%)')
}
shadow(0,137,15,540,320)
shadow(-30,136,40,420,230)
box(0,15,0,310,8,145,ink)
for(const x of [-145,145])for(const z of [-61,61]){
  box(x,78,z,12,116,12,metal)
  shadow(x,136,z,58,50)
}
box(-96,44,0,84,50,126,metal)
for(const y of [32,56]){
  box(-96,y,65,82,23,5,'#89858a')
  box(-96,y-4,69,22,3,4,ink)
}
// CRT, floppy drive and keyboard
shadow(0,10,0,175,154)
box(0,-5,-9,100,30,88,pink)
box(22,-7,36,32,3,2,ink)
box(-38,-5,36,6,4,2,'#9ad6ab')
box(0,-24,-10,71,10,55,'#ad788c')
box(0,-66,-22,79,72,66,'#ce90a9')
box(0,-66,15,98,84,28,pink)
plane(0,-66,30,82,67,'','linear-gradient(130deg,#9a647b,#fcdbe3)',5)
plane(0,-66,31,75,59,'','linear-gradient(#f1b7d0 8%,#fff 8%)',4)
plane(18,-69,32,27,30,'',(import.meta.env?'url(mahi.jpg)':'url(./public/mahi.jpg)')+' center/cover',2)
plane(-17,-73,32,32,12,'','transparent').innerHTML='<i style="font:italic 9px Georgia;color:#ce186c">Hi, I’m Mahi</i>'
plane(-18,-58,32,26,12,'','repeating-linear-gradient(#999 0 1px,transparent 1px 4px)')
box(0,6,53,91,8,29,pink)
plane(0,1,53,87,26,'rotateX(90deg)','repeating-linear-gradient(90deg,transparent 0 6px,#b87d90 6px 7px),repeating-linear-gradient(#f7cad9 0 5px,#ab7389 5px 6px)')
box(62,5,51,15,10,22,pink)
// Paper stacks and binders
for(let i=0;i<4;i++)box(-116+i*2,6-9*i,-18,46,9,64,i===1?'#987e72':paper)
box(-73,4,-35,31,13,43,paper)
plane(-96,10,42,48,30,'rotateX(90deg) rotateZ(12deg)','#eee')
for(let i=0;i<3;i++){
  box(99+i*15,-21,-30,14,64,42,i===1?'#734c51':ink)
  box(99+i*15,-35,-8,10,18,1,paper)
}
function cylinder(x,y,z,r,h,c){
  for(let i=0;i<14;i++){
    const a=i*Math.PI/7
    plane(x+r*Math.sin(a),y,z+r*Math.cos(a),r*.47,h,'rotateY('+a+'rad)',c).style.filter='brightness('+(1+.16*Math.sin(a))+')'
  }
  plane(x,y-h/2,z,2*r,2*r,'rotateX(90deg)',ink,r)
}
cylinder(99,-2,24,10,25,paper)
plane(109,-3,24,13,16,'','transparent',8).style.border='3px solid '+paper
const chairStart=scene.children.length
// Chair
shadow(44,136,122,176,152)
for(let n=0;n<5;n++){
  const a=n*Math.PI*.4
  plane(44+20*Math.sin(a),122,122+20*Math.cos(a),7,44,'rotateX(90deg) rotateZ('+a+'rad)',ink)
  box(44+39*Math.sin(a),129,122+39*Math.cos(a),8,12,8,ink)
}
box(44,102,122,10,43,10,metal)
box(44,74,120,76,18,63,paper)
for(const x of [26,62])box(x,51,154,5,55,5,metal)
box(44,20,156,78,45,13,paper)
box(44,22,164,60,32,4,'#887974')
Array.from(scene.children).slice(chairStart).forEach(el=>el.classList.add('seat'))
// Plant
shadow(205,136,-38,110,100)
cylinder(205,111,-38,26,50,paper)
for(let i=0;i<9;i++){
  const a=i*2.4,h=60+i*11,x=205+19*Math.cos(a),z=-38+19*Math.sin(a)
  plane((205+x)/2,86-h/2,(z-38)/2,3,h,'rotateZ('+Math.atan2(x-205,h)+'rad) rotateX('+Math.atan2(-38-z,h)+'rad)','#396548')
  const leaf=plane(x+12*Math.cos(a),78-h,z+12*Math.sin(a),31,54,'rotateY('+(-a)+'rad) rotateZ(53deg)','linear-gradient(90deg,#43855d 49%,#76b479 50%)')
  leaf.style.borderRadius='100% 0'
}

export {scene}
