import {setup} from './scene.js'

export async function createTour(guide,unavailable){
  const assets={...guide,...STAND_ASSETS}
  let live=false
  const $=s=>document.querySelector(s)
  const sections=[...document.querySelectorAll('main section')]
  const items=[...document.querySelectorAll('nav a')]
  const mobile=matchMedia('(max-width:850px)')
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  let paused=reduced.matches
  function motion(){
    $('#motion').textContent=paused?'▶':'Ⅱ'
    $('#motion').title=paused?'Play animations':'Pause animations'
    $('#motion').setAttribute('aria-label',$('#motion').title)
  }
  motion()
  $('#motion').onclick=()=>{paused=!paused;motion()}
  reduced.onchange=()=>{paused=reduced.matches;motion()}

  let direct=false
  function move(id){
    const section=document.getElementById(id)
    if(!sections.includes(section))return
    if(parent===window&&location.hash!=='#'+id)history.pushState(null,'','#'+id)
    // Set the chapter immediately. Only the 3D camera should travel.
    direct=Boolean(render)&&!paused
    window.scrollTo({top:section.offsetTop,behavior:'instant'})
    dirty=true
  }
  for(const link of document.querySelectorAll('a[href^="#"]')){
    link.addEventListener('click',e=>{
      if(!live||e.metaKey||e.ctrlKey||e.shiftKey)return
      e.preventDefault()
      move(link.hash.slice(1))
    })
  }
  const media={}
  for(const id of ['lab','titration']){
    const v=document.createElement('video')
    v.muted=true
    v.loop=true
    v.preload='none'
    v.playsInline=true
    if(assets[id].startsWith('https:'))v.crossOrigin='anonymous'
    for(const url of [assets[id],assets[id+'Fallback']].filter(Boolean)){
      const source=document.createElement('source')
      source.src=url
      if(url.endsWith('.webm'))source.type='video/webm'
      v.append(source)
    }
    media[id]=v
  }
  let active=-1,dirty=true,value=0
  function update(){
    const y=scrollY
    const last=sections.length-1
    const end=document.documentElement.scrollHeight-innerHeight
    const starts=sections.map(s=>Math.min(end,s.offsetTop))
    const i=Math.max(0,starts.findLastIndex(top=>y>=top-1))
    value=i<last?i+Math.max(0,(y-starts[i])/Math.max(1,starts[i+1]-starts[i])):last
    const next=Math.min(last,Math.round(value))
    if(active!==next){
      active=next
      if(direct){
        sections[next].querySelector('article,.start').animate(
          [{opacity:0},{opacity:1}],{duration:260,delay:100,fill:'backwards'}
        )
      }
      items.forEach((a,j)=>{
        if(j===next)a.setAttribute('aria-current','step')
        else a.removeAttribute('aria-current')
      })
      const nav=$('nav')
      nav.scrollLeft=items[next].offsetLeft-nav.offsetLeft-(nav.clientWidth-items[next].offsetWidth)/2
    }
    sections.forEach((section,j)=>{
      const distance=value-j
      const node=section.querySelector('article,.start')
      const enabled=mobile.matches||j===next
      section.inert=!enabled
      node.style.visibility=enabled?'visible':'hidden'
      if(!mobile.matches){
        const fade=paused?1:Math.max(0,Math.min(1,(.5-Math.abs(distance))/.21))
        node.style.opacity=fade
        node.style.setProperty('--lift',paused?'0px':(-distance*62)+'px')
      } else {
        node.style.removeProperty('opacity')
        node.style.removeProperty('--lift')
      }
    })
    $('#meter').style.width=value/last*100+'%'
  }
  function loop(now){
    if(dirty){update();dirty=false}
    render(value,paused||Boolean($('dialog[open]')),now,direct)
    direct=false
    raf=requestAnimationFrame(loop)
  }
  let raf
  new ResizeObserver(()=>dirty=true).observe($('main'))
  for(const event of ['resize','scroll','popstate','hashchange'])window.addEventListener(event,()=>dirty=true,{passive:true})
  document.addEventListener('keydown',e=>{
    if(!live||$('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return
    const step={ArrowLeft:-1,ArrowRight:1}[e.key]
    if(step){
      e.preventDefault()
      const focused=items.indexOf(e.target)
      const next=Math.max(0,Math.min((focused<0?active:focused)+step,sections.length-1))
      if(focused>=0)items[next].focus({preventScroll:true})
      move(sections[next].id)
    }
  })

  const render=await setup($('#scene'),assets,media,move)
  $('#scene canvas').addEventListener('webglcontextlost',unavailable,{once:true})
  function open(){
    live=true
    document.body.classList.add('live')
    history.replaceState(null,'','#start')
    window.scrollTo({top:0,behavior:'instant'})
    active=-1
    direct=false
    dirty=true
    loop(performance.now())
    document.body.classList.add('ready')
    items[0].focus({preventScroll:true})
  }
  function close(){
    if(!live)return
    live=false
    cancelAnimationFrame(raf)
    render(value,true,performance.now())
    document.body.classList.remove('live','ready')
    for(const section of sections){
      section.inert=false
      const node=section.querySelector('article,.start')
      node.getAnimations().forEach(animation=>animation.cancel())
      node.removeAttribute('style')
    }
    const section=sections[active]
    history.replaceState(null,'','#'+section.id)
    section.scrollIntoView({block:'start'})
    const focus=active?section.querySelector('h2'):$('#load')
    focus.tabIndex=active?-1:0
    focus.focus({preventScroll:true})
  }
  return {open,close}
}
