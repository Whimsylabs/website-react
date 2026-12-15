import {paint,type} from './art.js'

const ink='#1d2046', gold='#ffda36', amber='#ffaf18', violet='#4c2eb6'

function bar(c,x,y,w,h,fill) {
  c.fillStyle=fill
  c.fillRect(x,y,w,h)
}

function stripe(c,x,h,width=52) {
  c.save()
  c.beginPath()
  c.rect(x,0,width,h)
  c.clip()
  bar(c,x,0,width,h,gold)
  c.strokeStyle=ink
  c.lineWidth=54
  c.lineCap='butt'
  for(let y=-100;y<h+100;y+=134) {
    c.beginPath()
    c.moveTo(x-10,y+width+10)
    c.lineTo(x+width+10,y-10)
    c.stroke()
  }
  c.restore()
}

function pipe(c,d) {
  const path=new Path2D(d)
  for(const [color,width] of [[ink,51],['#b8c9e4',29],['#e8f3ff',9]]) {
    c.lineWidth=width
    c.strokeStyle=color
    c.stroke(path)
  }
}

function gauge(c,x,y,r,rotation) {
  c.save()
  c.translate(x,y)
  c.scale(r/200,r/200)
  function disk(radius,fill) {
    c.beginPath()
    c.arc(0,0,radius,0,2*Math.PI)
    c.fillStyle=fill
    c.fill()
  }
  disk(200,ink)
  disk(181,'#e5ebff')
  disk(163,'white')
  c.lineWidth=24
  for(const [a,b,color] of [[.77,1.06,'#59c3ec'],[1.14,1.6,'#31ba9f'],[1.68,2.23,'#ff7068']]) {
    c.strokeStyle=color
    c.beginPath()
    c.arc(0,0,131,a*Math.PI,b*Math.PI)
    c.stroke()
  }
  for(let i=-5;i<=5;i++){
    c.save()
    c.rotate(.45*i)
    bar(c,-4,-104,8,i%2===0?22:13,ink)
    c.restore()
  }
  c.rotate(rotation)
  c.fillStyle=ink
  c.fill(new Path2D('M-15 26 L0 -145 L15 26Z'))
  disk(26,ink)
  disk(10,'white')
  c.restore()
}

// Both yellow headers are 565 mm high so the line continues around the corner.
function header(c,w) {
  bar(c,0,0,w,565,gold)
  bar(c,565,553,w-565,12,amber)
  bar(c,0,565,w,28,ink)
}

export function labHeader() {
  return paint(1300,410,violet,(c,w,h)=>{
    type(c,'WhimsyLabs',w/2,174,198,'white',1185,'center')
    type(c,'Secondary school science',w/2,310,104,'white',1210,'center')
    for (const [y,color] of [[352,'#ff78ba'],[377,'#75e4fa'],[397,'#8861ea']]){
      c.beginPath()
      c.moveTo(0,y)
      c.bezierCurveTo(430,y+36,770,y-29,w,y)
      c.lineTo(w,h)
      c.lineTo(0,h)
      c.fillStyle=color
      c.fill()
    }
  })
}

export function laptopPoster() {
  return paint(1300,1190,'#f8faff',(c,w,h)=>{
    header(c,w)
    type(c,'SafeLab',123,288,229,ink,1090)
    type(c,'Virtual process training',133,438,97,ink,1110)
    pipe(c,'M35 945 H255 Q336 945 336 1024 V1180 M336 945 V842 M906 860 V1070 Q906 1120 972 1120 H1320')
    pipe(c,'M338 987 H643 Q695 987 695 940 V905 Q695 854 745 854 H905')
    gauge(c,336,804,168,-.58)
    gauge(c,906,806,168,.81)
    stripe(c,0,h)
  })
}

export function trainingWall(photos,credit) {
  return paint(1800,1930,'white',(c,w,h)=>{
    header(c,w)
    type(c,'Train tomorrow’s',84,252,185,ink,1590)
    type(c,'lab technicians.',84,451,185,ink,1590)
    type(c,'Practise a procedure in VR.',97,765,95,ink,1580)
    type(c,'Spot mistakes. Try again.',97,881,95,ink,1580)
    // Keep both marks in the middle of the panel, above the front display.
    const ufi=photos[credit]
    const markHeight=254
    c.drawImage(ufi,494,960,markHeight*ufi.width/ufi.height,markHeight)
    c.drawImage(photos.logo,1120,960,markHeight*photos.logo.width/photos.logo.height,markHeight)
    bar(c,0,1350,w,580,'#ebf2ff')
    pipe(c,'M-30 1720 H697 Q775 1720 775 1630 V1490 M775 1740 H1435 Q1490 1740 1490 1810 V1980')
    gauge(c,775,1613,207,.34)
    stripe(c,w-52,h)
  })
}

export function trainingCounter(photos,credit) {
  return paint(1270,1020,'white',(c,w,h)=>{
    bar(c,0,0,w,310,gold)
    type(c,'Colleges &',77,137,126,ink,963)
    type(c,'apprenticeships',77,260,121,ink,837)
    const ufi=photos[credit]
    c.drawImage(ufi,82,392,636,636*ufi.height/ufi.width)
    bar(c,0,822,w,h-822,ink)
    type(c,'SafeLab by WhimsyLabs',76,946,62,'white',900)
    stripe(c,w-72,h,72)
  })
}
