import {equipment} from './zones.js'
import {paint,type} from './art.js'

const navy='#201963', cyan='#74e8fb', pink='#ff6eb1', ice='#c4edff'
const ink='#1d2046', yellow='#ffcd39'

function box(c,x,y,w,h,colour,r=0) {
  c.fillStyle=colour
  c.beginPath()
  c.roundRect(x,y,w,h,r)
  c.fill()
}
function shot(c,img,x,y,w,colour) {
  const h=w*img.height/img.width
  box(c,x-10,y-10,w+20,h+20,colour,18)
  c.drawImage(img,x,y,w,h)
}
function wave(c,w,y){
  for(const [offset,colour] of [[0,pink],[28,cyan],[56,navy]]) {
    c.beginPath()
    c.moveTo(0,y+offset)
    c.bezierCurveTo(w*.38,y+offset+145,w*.56,y+offset-135,w,y+offset-15)
    c.lineTo(w,2000)
    c.lineTo(0,2000)
    c.fillStyle=colour
    c.fill()
  }
}

// Keep the headline and photograph above the top of the monitor in the aisle.
export function schoolWall(p){
  return paint(1440,1830,ice,(c,w)=>{
    box(c,0,0,w,927,navy)
    type(c,'WhimsyLabs',72,125,101,'white')
    type(c,'SECONDARY SCIENCE',1365,115,48,cyan,572,'right')
    type(c,'One drop too many?',68,313,155,'white',1300)
    shot(c,p.vrShot,76,390,1288,cyan)
    box(c,110,355,335,81,pink,12)
    type(c,'VR  +  DESKTOP',277,411,41,navy,302,'center')
    type(c,'Mark the method',68,1153,127,navy,1300)
    type(c,'Replay each step.',75,1284,77,navy,615)
    type(c,'See how pupils',75,1380,77,navy,615)
    type(c,'used their kit.',75,1475,77,navy,615)
    shot(c,p.marks,735,1202,574,'white')
    wave(c,w,1588)
    type(c,'Try a titration',70,1750,94,'white',965)
    c.drawImage(p.cat,938,1650,165,165*p.cat.height/p.cat.width)
  })
}

export function pilotWall(p,credit){
  return paint(1800,1930,'white',(c,w,h)=>{
    box(c,0,0,w,565,yellow)
    type(c,'SafeLab',76,204,196,ink,920)
    type(c,'FREE COLLEGE PILOT',1675,170,81,ink,809,'right')
    type(c,'Train tomorrow\u2019s',78,361,140,ink,1590)
    type(c,'lab technicians.',78,514,150,ink,1590)
    box(c,0,565,w,34,ink)
    box(c,0,599,w,730,'#eef3ff')
    type(c,'Choose a spindle.',75,730,85,ink,745)
    type(c,'Measure viscosity.',75,834,85,ink,745)
    const mark=p[credit]
    c.drawImage(mark,82,884,222*mark.width/mark.height,222)
    shot(c,p.viscometer,857,744,835,ink)
    type(c,'Try the viscometer',1272,698,65,ink,826,'center')
    equipment(c,w,h)
    for(let y=-60;y<h;y+=134){
      box(c,w-52,y,52,134,yellow)
      c.fillStyle=ink
      c.beginPath()
      c.moveTo(w-52,y+52)
      c.lineTo(w,y)
      c.lineTo(w,y+65)
      c.lineTo(w-52,y+117)
      c.fill()
    }
  })
}
