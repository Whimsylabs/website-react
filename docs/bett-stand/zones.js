import {paint,type} from './art.js'

const ink='#1d2046', gold='#ffda36', violet='#4c2eb6'

function bar(c,x,y,w,h,fill) {
  c.fillStyle=fill
  c.fillRect(x,y,w,h)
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

export function laptopScreens(photos) {
  const education=paint(960,540,violet,(c,w,h)=>{
    c.drawImage(photos.bench,0,132,w,h-132)
    type(c,'Education',480,100,108,'white',840,'center')
  })
  const safe=paint(960,540,ink,(c,w,h)=>{
    c.drawImage(photos.spill,0,0,w,h)
    bar(c,0,0,w,92,gold)
    type(c,'SafeLab',24,68,64,ink,330)
    type(c,'Spill response',925,65,47,ink,520,'right')
  })
  return {education,safe}
}
