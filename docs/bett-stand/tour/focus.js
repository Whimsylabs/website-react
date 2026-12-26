import * as T from 'three'

const previews={
  vr:['Main screen · VR','Try a titration','See what happens when a pupil adds one drop too many.'],
  safe:['SafeLab · Free pilot','Train lab technicians','Explore the Ufi-funded pilot for colleges and apprenticeship providers.']
}

// Pick visible surfaces, including the two halves of each shared graphic.
// Empty carpet, shell rails and the space between displays are not links.
export function interactions(host,scene,camera,booth,cats,move) {
  const {counters,displays,centre,entries,labSign,laptopSign,vrMat,invite,goggles}=booth
  const targets=new Map()
  const bind=(obj,id,face=obj)=>targets.set(obj,{id,face})
  for(const [id,screen] of Object.entries(displays)){
    bind(id==='desktop'||id==='safe'?screen.parent.parent:screen.parent,id,screen)
  }
  bind(cats[0],'cat')
  bind(cats[1],'safe')
  bind(centre,'schools')
  bind(goggles,'vr')
  bind(vrMat,'vr')
  bind(labSign,'vr')
  bind(entries[0].poster,'vr')
  bind(entries[1].poster,'safe')
  bind(counters.left.wrap,'vr')
  bind(counters.small.wrap,'replay')
  bind(invite,'replay')
  const split=[laptopSign,counters.right.wrap]
  const cast=new T.Raycaster()
  function pick(e){
    const r=host.getBoundingClientRect()
    cast.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},camera)
    for(const hit of cast.intersectObjects(scene.children,true)){
      const face=hit.object
      if(face.material.transparent&&face!==vrMat)continue
      let node=face,target
      while(node&&node.visible){
        if(!target)target=targets.get(node)
        node=node.parent
      }
      if(node)continue
      if(split.includes(face)){
        const right=hit.uv.x>=.5
        return {face,id:right?'safe':'desktop',left:right?.5:0,right:right?1:.5}
      }
      return target
    }
  }
  const outline=host.querySelector('polygon')
  const peek=host.querySelector('.peek')
  const links=[...document.querySelectorAll('nav a')]
  function clear(){
    host.classList.remove('pointer')
    delete host.dataset.over
    outline.removeAttribute('points')
    peek.hidden=true
    links.forEach(link=>link.classList.remove('lit'))
  }
  const v=new T.Vector3()
  const box=new T.Box3()
  function highlight(target){
    clear()
    if(!target)return
    const {id,face,left=0,right=1}=target
    host.classList.add('pointer')
    host.dataset.over=id
    links.find(a=>a.hash==='#'+id)?.classList.add('lit')
    // Follow the real surface in perspective. For the two irregular silhouettes
    // use their projected bounds, without adding meshes to the scene.
    const plane=face.geometry?.parameters
    if(!plane)box.setFromObject(face)
    const points=[]
    for(const [u,w] of [[left,1],[right,1],[right,0],[left,0]]){
      if(plane){
        v.set((u-.5)*plane.width,(w-.5)*plane.height,0).applyMatrix4(face.matrixWorld)
      }else{
        v.set(u?box.max.x:box.min.x,w?box.max.y:box.min.y,(box.min.z+box.max.z)/2)
      }
      v.project(camera)
      if(v.z>1||v.z< -1)return
      points.push([(v.x+1)*host.clientWidth/2,(1-v.y)*host.clientHeight/2])
    }
    outline.setAttribute('points',points.join(' '))
    if(previews[id]&&window.scrollY<12){
      const [label,title,copy]=previews[id]
      peek.querySelector('small').textContent=label
      peek.querySelector('strong').textContent=title
      peek.querySelector('p').textContent=copy
      peek.hidden=false
    }
  }
  let progress=0,mouse,pending=false
  host.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||e.target.tagName!=='CANVAS'){
      mouse=null
      return clear()
    }
    mouse=e
    if(pending)return
    pending=true
    requestAnimationFrame(()=>{
      pending=false
      if(mouse)highlight(pick(mouse))
    })
  })
  host.addEventListener('pointerleave',()=>{mouse=null;clear()})
  host.addEventListener('click',e=>{
    const id=pick(e)?.id
    if(!id)return
    clear()
    if((id==='schools'&&progress>5.8)||(id==='safe'&&Math.abs(progress-5)<.2)){
      document.querySelector('[data-apply='+id+']').click()
    }else if(id==='vr'&&Math.abs(progress-1)<.2){
      document.querySelector('[data-film]').click()
    }else if((id==='desktop'||id==='replay')&&Math.abs(progress-(id==='desktop'?3:4))<.2){
      document.querySelector('#'+id+' summary').click()
    }else move(id)
  })
  for(const link of links){
    const id=link.hash.slice(1)
    const face=displays[id]||({schools:centre,cat:cats[0]})[id]
    if(!face)continue
    const show=()=>{if(progress<.1)highlight({id,face})}
    link.addEventListener('focus',show)
    link.addEventListener('mouseenter',show)
    link.addEventListener('mouseleave',clear)
    link.addEventListener('blur',clear)
  }
  // Clear the preview while moving so it never hangs over another chapter.
  let timer
  return value=>{
    progress=value
    clear()
    clearTimeout(timer)
    if(mouse)timer=setTimeout(()=>{
      if(mouse&&host.matches(':hover'))highlight(pick(mouse))
    },170)
  }
}
