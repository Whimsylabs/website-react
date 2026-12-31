import vrShot from './artwork/vr.webp'
import marks from './artwork/marks.webp'
import builder from './artwork/builder.webp'
import viscometer from './artwork/viscometer.webp'
import spill from './artwork/spill.webp'
import logo from '../../public/images/logo.png'
import cat from '../../public/images/cat_beaker.png'
import vr from '../../public/images/cat_vr.png'
import lab from '../../public/images/Sandbox.jpg'
import bench from '../../public/images/testLab.png'
import funded from './Funded.png'
import supported from './Supported.png'
// Stand artwork exported from the HTML pages in posters/ by posters/export.py
import signScreen from './artwork/posters/sign-screen.webp'
import wallSchool from './artwork/posters/wall-school.webp'
import wallSafelab from './artwork/posters/wall-safelab.webp'
import posterLaptops from './artwork/posters/poster-laptops.webp'
import drapeVr from './artwork/posters/drape-vr.webp'
import drapeLaptops from './artwork/posters/drape-laptops.webp'
import drapeFront from './artwork/posters/drape-front.webp'
import drapeSide from './artwork/posters/drape-side.webp'

const navy = '#201865', purple = '#6143d8', pink = '#ff64b0', aqua = '#74e8fb'
const photos = {}
export async function loadArt() {
  for (const [name,src] of Object.entries({logo,cat,vr,lab,bench,funded,supported,vrShot,marks,builder,viscometer,spill,
    signScreen,wallSchool,wallSafelab,posterLaptops,drapeVr,drapeLaptops,drapeFront,drapeSide})) {
    const img = new Image()
    img.src = src
    await img.decode()
    photos[name] = img
  }
  return photos
}

export function paint(w,h,bg,draw) {
  const canvas = document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  const c = canvas.getContext('2d')
  if (bg) {
    c.fillStyle=bg
    c.fillRect(0,0,w,h)
  }
  c.lineCap=c.lineJoin='round'
  draw(c,w,h)
  return canvas
}

// One exported sheet as a canvas, so it can be swapped like the drawn artwork.
export function sheet(name) {
  const img=photos[name]
  return paint(img.width,img.height,null,c=>c.drawImage(img,0,0))
}

export function type(c,text,x,y,size,color=navy,max=5000,align='left',weight=800) {
  c.font=weight+' '+size+'px "Trebuchet MS", Arial, sans-serif'
  c.fillStyle=color
  c.textAlign=align
  c.fillText(text,x,y,max)
}

function picture(c,key,x,y,w) {
  const img=photos[key]
  c.drawImage(img,x,y,w,w*img.height/img.width)
}

function waves(c,w,h,offset=0) {
  for(const [i,colour] of [pink,aqua,'#8666eb',navy].entries()) {
    const y=h*(.64+i*.077)+offset
    c.beginPath()
    c.moveTo(0,y)
    c.bezierCurveTo(w*.37,y+h*.23,w*.56,y-h*.31,w,y-h*.09)
    c.lineTo(w,h)
    c.lineTo(0,h)
    c.fillStyle=colour
    c.fill()
  }
}
function path(c,d,color,width=7) {
  c.strokeStyle=color
  c.lineWidth=width
  c.stroke(new Path2D(d))
}
function bubble(c,x,y,r,col,weight=6) {
  c.beginPath()
  c.arc(x,y,r,0,Math.PI*2)
  c.lineWidth=weight
  c.strokeStyle=col
  c.stroke()
  if(r>22) {
    c.beginPath()
    c.arc(x,y,r*.68,3.6,4.6)
    c.lineWidth=weight*.8
    c.stroke()
  }
}
function spark(c,x,y,s,col) {
  c.save()
  c.translate(x,y)
  c.scale(s,s)
  path(c,'M0 -32 Q3 -2 25 0 Q2 4 0 32 Q-5 1 -25 0 Q-4 -3 0 -32Z',col,5)
  c.restore()
}

// A hand-traceable pen drawing in the same units as the physical backdrop (mm).
export function mural() {
  return paint(3500,2500,'white',c=>{
    const v='#7544c5', b='#148aca', p='#ee4e9f'
    function stamp(x,y,deg,scale,fn) {
      c.save()
      c.translate(x,y)
      c.rotate(deg*Math.PI/180)
      c.scale(scale,scale)
      fn()
      c.restore()
    }
    function flask() {
      path(c,'M-42 -110 Q-50 -105 -42 -98 L-30 -98 L-30 -28 L-102 95 Q-113 121 -84 123 L88 121 Q113 119 100 94 L30 -30 L29 -99 L42 -99 Q51 -108 40 -112 Z',v,9)
      path(c,'M-63 34 C-17 9 15 61 61 32 M-73 53 L-91 88 M-54 54 L-85 106 M-32 59 L-63 109 M-11 61 L-40 108 M14 56 L-16 107 M40 55 L7 106 M60 54 L32 107 M71 75 L53 107 M84 94 L77 106',p,7)
      path(c,'M31 -16 h-18 M42 2 h-15 M53 18 h-19',v,5)
      bubble(c,-7,3,9,b,5)
      bubble(c,6,-46,11,b,5)
      bubble(c,2,-146,12,b)
      bubble(c,-34,-176,19,p)
    }
    function ring() {
      path(c,'M-90 -51 L0 -103 L90 -53 L91 51 L0 102 L-91 50Z M-70 -42 L-3 -81 M71 -41 L70 40 M-70 39 L-3 78',b,9)
      path(c,'M89 -52 L168 -101 L242 -57 M-90 51 L-150 84 M161 -95 L161 -164 M176 -95 L176 -164',v,8)
      bubble(c,167,-193,18,p,8)
      bubble(c,259,-48,18,p,8)
    }
    function tubes(){
      for(let i=-1;i<=1;i++) stamp(i*95,0,0,1,()=>{
        const col=[v,p,b][i+1]
        path(c,'M-30 -118 L-29 87 C-29 136 30 135 30 85 L30 -118 M-39 -119 L40 -119',v,8)
        for(let j=0;j<6+3*i;j++)path(c,'M-16 '+(87-14*j)+' l32 -14',col,7)
        bubble(c,1,-67,8,col,5)
        bubble(c,-8,-161+16*i,13,col)
      })
    }
    function atom(){
      for(let i=0;i<3;i++)stamp(0,0,i*60,1,()=>{
        c.beginPath()
        c.ellipse(0,0,136,43,.12,0,Math.PI*2)
        c.lineWidth=7
        c.strokeStyle=[b,v,p][i]
        c.stroke()
      })
      bubble(c,0,0,10,v,12)
    }
    stamp(270,480,-18,1.06,flask)
    stamp(695,365,11,.95,ring)
    stamp(1150,447,18,1.13,atom)
    stamp(1820,207,-4,.82,ring)
    stamp(2310,598,-16,1.48,flask)
    stamp(2800,386,18,1.18,ring)
    stamp(3190,687,14,1.25,tubes)
    stamp(2740,873,-13,1.04,atom)
    stamp(1790,1690,15,1.25,ring)
    stamp(1470,2080,-15,1.15,tubes)
    stamp(1920,2210,17,1.38,flask)
    stamp(900,1700,16,1,atom)
    stamp(2750,1730,12,1,flask)
    // Loose trails of bubbles around the centre poster.
    for(const [x,y,r] of [[106,219,32],[401,281,15],[512,510,35],[894,588,18],[978,506,41],
      [1320,287,29],[1511,370,17],[1980,410,40],[2103,714,19],[2532,343,27],[2520,403,12],
      [2586,672,42],[3106,236,34],[3362,391,20],[2914,684,22],[3046,962,32],[2174,893,26],
      [2468,1039,15],[2484,950,36],[1320,1130,41],[1351,1340,20],[1490,1518,33],[1590,1603,14],
      [1803,2006,29],[1997,1874,46],[2075,1819,18],[1650,2247,31],[1720,2180,16]]) {
      bubble(c,x,y,r,[b,p,v][(x+y)%3],7)
    }
    ;[[101,570],[495,371],[806,519],[1013,252],[1366,495],[1593,295],[2139,359],[2475,559],
      [2654,211],[2968,559],[3333,224],[3370,982],[2829,1031],[2197,1092],[1553,1751],[1747,1911],
      [2023,1462],[1660,2106]].forEach(([x,y],i)=>spark(c,x,y,1+i%3*.3,[p,v,b][i%3]))
    path(c,'M1082 645 Q1265 563 1372 700 M1326 691 L1374 706 L1368 651 M2060 1579 Q2135 1503 2148 1372 M2120 1399 L2147 1360 L2174 1407',p,10)
  })
}

export function mirror(photo) {
  return paint(1440,800,navy,(c,w,h)=>{
    c.filter='brightness(1.32) saturate(1.22)'
    c.drawImage(photo,-w*.25,-h*.20,w*1.5,h*1.5)
    c.filter='none'
    c.fillStyle=navy
    c.beginPath()
    c.roundRect(42,42,337,100,50)
    c.fill()
    bubble(c,96,92,10,pink,17)
    type(c,'VR VIEW',134,112,55,'white')
  })
}

export function centre(secondary=false) {
  return paint(700,860,'white',c=>{
    picture(c,'logo',59,secondary?45:66,582)
    if(secondary) {
      type(c,'Virtual labs for',350,563,64,navy,640,'center')
      type(c,'secondary schools',350,635,68,navy,643,'center')
    } else {
      type(c,'Virtual science labs',350,634,64,navy,635,'center')
    }
    path(c,'M111 675 Q357 651 592 680',pink,10)
    type(c,'whimsylabs.ai',350,773,50,purple,600,'center')
  })
}

function field(c,w,h,work) {
  const g=c.createLinearGradient(0,0,w,h)
  g.addColorStop(0,work?'#19479e':'#4525ab')
  g.addColorStop(1,work?'#008ebb':'#8553ec')
  c.fillStyle=g
  c.fillRect(0,0,w,h)
  spark(c,w*.915,h*.085,1.04,aqua)
  bubble(c,w*.82,h*.065,13,'#ffffff92')
}

export function counter(work,credit) {
  return paint(1270,1020,null,(c,w,h)=>{
    field(c,w,h,work)
    waves(c,w,h)
    if(work) {
      type(c,'SafeLab',80,235,185,'white')
      type(c,'Vocational lab training',86,347,77,'white',1100)
      c.fillStyle='white'
      c.beginPath()
      c.roundRect(80,446,568,351,36)
      c.fill()
      picture(c,credit,132,502,458)
    } else {
      type(c,'Try a virtual lab',76,235,144,'white',1110)
      type(c,'Desktop + VR',83,352,78,aqua)
      picture(c,'cat',730,396,442)
      bubble(c,144,515,36,aqua)
      bubble(c,210,458,16,pink)
      spark(c,603,535,1.6,'white')
    }
    type(c,work?'SafeLab by WhimsyLabs':'whimsylabs.ai',83,942,55,'white')
  })
}

export function invitation() {
  return paint(510,700,navy,(c,w,h)=>{
    waves(c,w,h,137)
    type(c,'Teach',36,113,109,'white')
    type(c,'secondary',38,209,94,'white',438)
    type(c,'science?',36,318,102,'white',438)
    path(c,'M44 356 Q240 339 441 352',pink,12)
    type(c,'Try VR',39,467,103,aqua)
  })
}

export function front() {
  return paint(560,720,null,(c,w,h)=>{
    field(c,w,h,false)
    waves(c,w,h,109)
    picture(c,'vr',127,-5,306)
    type(c,'See what',280,305,85,'white',499,'center')
    type(c,'I see!',280,399,102,'white',462,'center')
    type(c,'VR DEMO',280,464,44,aqua,500,'center')
  })
}

export function side(work,credit,secondary=false) {
  return paint(1440,1830,null,(c,w,h)=>{
    field(c,w,h,work)
    waves(c,w,h,work?360:93)
    if(work) {
      c.fillStyle='white'
      c.fillRect(0,0,w,362)
      picture(c,credit,137,57,482)
      picture(c,'logo',913,59,324)
      c.translate(0,345)
      c.scale(1,.845)
    }
    type(c,work?'SafeLab':'WhimsyLabs',90,194,125,'white')
    type(c,work?'COLLEGES  /  APPRENTICESHIPS':secondary?'SECONDARY SCHOOL SCIENCE':'SCHOOL SCIENCE',97,292,secondary?78:50,aqua,1240)
    const lines=work?['Train tomorrow’s','lab technicians.']:['What if I add','one more drop?']
    lines.forEach((t,i)=>type(c,t,85,540+173*i,161,'white',1260))
    path(c,'M92 772 Q410 749 735 769',pink,19)
    const detail=work?['Practise a procedure in VR.','Spot mistakes. Try again.']:['Let pupils try their own method.','Replay the steps they took.']
    detail.forEach((t,i)=>type(c,t,work?343:92,915+98*i,work?73:74,'white',work?985:1250,'left',600))
    if(!work) {
      c.fillStyle=navy
      c.fillRect(0,1474,w,h-1474)
      picture(c,'cat',830,1415,409)
      type(c,'Try it here',91,1630,114,'white',692)
      type(c,'whimsylabs.ai',95,1751,77,aqua)
    }
  })
}
