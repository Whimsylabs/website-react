import {paint,type} from './art.js'

const ink='#1d2046', gold='#ffda36', violet='#4c2eb6'

function bar(c,x,y,w,h,fill) {
  c.fillStyle=fill
  c.fillRect(x,y,w,h)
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
