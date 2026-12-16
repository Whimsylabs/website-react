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

export function laptopPoster(photos,credit) {
  return paint(1300,1190,'white',(c,w,h)=>{
    const mid=w/2
    header(c,w)
    bar(c,0,0,mid,h,violet)
    bar(c,0,565,mid,28,'#74e8fb')
    type(c,'Education',mid/2,230,137,'white',578,'center')
    type(c,'Secondary',mid/2,374,91,'white',564,'center')
    type(c,'school science',mid/2,477,91,'white',564,'center')
    c.drawImage(photos.cat,134,578,382,382*photos.cat.height/photos.cat.width)
    stripe(c,mid,h,38)
    const x=mid*1.5+19
    type(c,'SafeLab',x,230,141,ink,542,'center')
    type(c,'Colleges &',x,374,91,ink,536,'center')
    type(c,'apprenticeships',x,477,91,ink,536,'center')
    // The aisle monitor hides the right half of the counter. Keep the
    // funding mark above the SafeLab laptop, clear of its open display.
    const ufi=photos[credit]
    c.drawImage(ufi,x-230,648,460,460*ufi.height/ufi.width)
  })
}

export function laptopScreens(photos) {
  const education=paint(960,540,violet,(c,w,h)=>{
    c.drawImage(photos.bench,0,132,w,h-132)
    type(c,'Education',480,100,108,'white',840,'center')
  })
  const safe=paint(960,540,ink,(c,w)=>{
    bar(c,0,0,w,24,gold)
    type(c,'SafeLab',480,205,174,gold,850,'center')
    type(c,'Virtual process training',480,311,69,'white',870,'center')
    type(c,'Demo',480,460,76,gold,840,'center')
  })
  return {education,safe}
}

export function laptopCounter() {
  return paint(1270,1020,gold,(c,w,h)=>{
    const mid=w/2
    bar(c,0,0,mid,h,violet)
    type(c,'Try a',mid/2,178,124,'white',535,'center')
    type(c,'practical',mid/2,316,126,'white',535,'center')
    for (const [y,color] of [[609,'#ff78ba'],[684,'#75e4fa'],[759,'#8861ea'],[834,'#211865']]){
      c.beginPath()
      c.moveTo(0,y)
      c.bezierCurveTo(210,y+95,465,y-220,mid,y-107)
      c.lineTo(mid,h)
      c.lineTo(0,h)
      c.fillStyle=color
      c.fill()
    }
    // The front mirror crosses this panel in the aisle view. Keep copy
    // above the worktop and use the counter for the instrument artwork.
    bar(c,mid,0,w-mid,40,ink)
    bar(c,mid,840,w-mid,h-840,ink)
    pipe(c,'M850 344 V614 Q850 675 909 675 H1290 M1040 675 V1040')
    gauge(c,850,260,149,.65)
    stripe(c,mid,h,38)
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
