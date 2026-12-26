// A continuous path in metres. Each chapter has a moving approach and time
// to inspect the screens. The focus shifts away from the live copy panel.
const tour=[
  [0,1.41,3.28, 0,1.00,-.72, 52,0],
  [.04,1.42,1.87, -1.39,1.40,-.41, 52,-1],
  [-.15,1.27,.37, -.59,1.22,-.57, 32,-1],
  [.37,1.42,.44, .71,1.27,-.66, 40,1],
  [.32,1.27,1.99, 1.36,.99,.65, 36,1],
  [.1,1.51,1.72, 1.65,1.47,-.13, 55,1],
  [-.18,1.16,1.22, 0,1.17,-.95, 53,-1]
]
const smooth=t=>t*t*(3-2*t)
const clamp=n=>Math.min(1,Math.max(0,n))
const blends=(a,b,t)=>a.map((n,i)=>n+(b[i]-n)*t)

export function scrollPose(value,small,paused) {
  const index=Math.min(5,Math.floor(value))
  const a=tour[index], b=tour[index+1]
  const local=value-index
  const overview=1-smooth(clamp((value-.08)/.68))
  if(paused)return [...(local<.5?a:b),overview]
  const t=smooth(clamp((local-.12)/.77))
  const result=blends(a,b,t)
  // Pull back when crossing the aisle between the front and rear monitors.
  const arc=4*t*(1-t)
  result[2]+=arc*[.14,.035,.55,.28,.66,.48][index]
  result[1]+=arc*[.12,.04,.16,.17,.22,.06][index]
  result[6]+=arc*(small?6:4)
  return [...result,overview]
}

// Clicks blend two complete views, including aim, zoom and panel framing.
// Keep sampling the destination so scrolling can take over during a flight.
export function cameraPath(){
  let current,flight
  return {
    get moving(){return Boolean(flight)},
    sample(progress,small,paused,now,direct=false){
      const target=scrollPose(progress,small,paused)
      if(direct&&current)flight={from:current,start:now}
      if(paused||!flight||now-flight.start>=640){
        flight=null
        current=target
      }else{
        current=blends(flight.from,target,smooth(clamp((now-flight.start)/640)))
      }
      return current
    }
  }
}
