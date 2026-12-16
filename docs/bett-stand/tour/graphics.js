import {paint,type} from '../art.js'
import {laptopCounter} from '../zones.js'

const navy='#231858', purple='#6139bb'
export async function load(src) {
  const img=new Image()
  img.src=src
  await img.decode()
  return img
}

// Match opposite edges at their original offset. Give all four corners
// the same ink so that the colour and the printed lines both wrap.
function wallPrint(drawing,width,offset) {
  return paint(width,2500,null,c=>{
    const tile=paint(drawing.width,drawing.height,null,(ctx,w,h)=>{
      ctx.drawImage(drawing,0,0)
      // This is a watermark with a maximum alpha of 14/255. Restore
      // its line contrast for printing on white, retaining antialiasing.
      const mask=ctx.getImageData(0,0,w,h)
      for(let i=3;i<mask.data.length;i+=4)mask.data[i]*=13
      ctx.putImageData(mask,0,0)
      ctx.globalCompositeOperation='source-in'
      const factor=2*w*h/(w*w+h*h)
      const ink=ctx.createLinearGradient(0,0,h*factor,w*factor)
      const colours=['#3e91e0','#8551d3','#ef63aa','#3e91e0','#8551d3','#ef63aa','#3e91e0']
      // Three repeats along each diagonal. Match colours exactly across seams.
      colours.forEach((colour,i)=>ink.addColorStop(i/6,colour))
      ctx.fillStyle=ink
      ctx.fillRect(0,0,w,h)
    })
    const scale=1250/tile.height, step=tile.width*scale
    c.save()
    c.translate(-offset,0)
    c.scale(scale,scale)
    c.fillStyle=c.createPattern(tile,'repeat')
    c.fillRect(0,0,(width+offset+step)/scale,2500/scale)
    c.restore()
    c.globalCompositeOperation='destination-over'
    c.fillStyle='white'
    c.fillRect(0,0,width,2500)
    c.globalCompositeOperation='source-over'
  })
}

export function tourArt(photos,drawing,qr) {
  const sign=paint(600,800,purple,(c,w)=>{
    type(c,'Sign up for',300,88,75,'white',540,'center')
    type(c,'early access',300,171,75,'white',540,'center')
    c.imageSmoothingEnabled=false
    c.drawImage(qr,67,210,466,466)
    type(c,'Scan to join',300,730,40,'#99edff',500,'center')
    c.fillStyle=navy
    c.fillRect(0,748,w,52)
    type(c,'whimsylabs.ai',300,786,34,'white',500,'center')
  })
  const back=wallPrint(drawing,3500,2000)
  const sides=[wallPrint(drawing,2000,0),wallPrint(drawing,2000,5500)]
  const centre=paint(700,1700,null,c=>{
    c.fillStyle='white'
    c.fillRect(0,0,700,860)
    c.drawImage(sign,50,900,600,800)
    c.drawImage(photos.logo,52,71,596,453)
    type(c,'Virtual science labs',350,641,62,navy,634,'center')
    c.fillStyle='#fa78bc'
    c.fillRect(102,681,496,8)
    type(c,'whimsylabs.ai',350,784,52,purple,604,'center')
  })
  const wrap=laptopCounter()
  const c=wrap.getContext('2d')
  c.fillStyle='#fff'
  c.fillRect(672,286,598,734)
  c.fillStyle='#ffc840'
  c.fillRect(672,0,598,286)
  type(c,'SafeLab',965,190,149,navy,541,'center')
  type(c,'Virtual process',975,396,72,navy,550,'center')
  type(c,'training',975,475,72,navy,550,'center')
  type(c,'WhimsyLabs',318,971,51,'white',525,'center')
  c.strokeStyle='#65759a'
  c.lineWidth=24
  c.stroke(new Path2D('M676 957 H824 V723 H1090 V1020'))
  c.fillStyle='#ffcd4d'
  c.beginPath()
  c.ellipse(916,665,78,26,0,0,Math.PI*2)
  c.fill()
  c.lineWidth=8
  c.stroke()
  c.stroke(new Path2D('M916 691 V723'))
  const dashboard=paint(960,540,'#eef2fa',(c,w)=>{
    c.fillStyle='#ffcf44'
    c.fillRect(0,0,w,91)
    type(c,'SafeLab',39,70,62)
    type(c,'Pilot preview',715,56,30)
    type(c,'Choose a task',45,177,52)
    ;['Check equipment','Calibrate a probe','Record a reading'].forEach((label,i)=>{
      c.fillStyle='white'
      c.fillRect(43,213+i*100,523,83)
      type(c,label,67,266+i*100,36)
    })
    type(c,'0%',738,358,68,navy,165,'center')
    type(c,'Practice',737,418,31,navy,175,'center')
  })
  return {sign,centre,back,sides,wrap,dashboard}
}
