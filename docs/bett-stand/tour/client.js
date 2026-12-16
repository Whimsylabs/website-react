import {setup} from './scene.js'
import {enquiries} from './enquiries.js'

const assets=JSON.parse(document.querySelector('#data').textContent)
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
  if(location.hash!=='#'+id)history.pushState(null,'','#'+id)
  // Set the chapter immediately. Only the 3D camera should travel.
  direct=Boolean(render)&&!paused
  window.scrollTo({top:section.offsetTop,behavior:'instant'})
  dirty=true
}
for(const link of document.querySelectorAll('a[href^="#"]')){
  link.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey)return
    e.preventDefault()
    move(link.hash.slice(1))
  })
}
const map=$('#map')
$('#find').onclick=()=>{
  if(!$('figure img').hasAttribute('src'))$('figure img').src=assets.detail
  map.showModal()
}
$('#zoom').onclick=()=>{
  const whole=$('figure').classList.toggle('whole')
  $('figure img').src=whole?assets.hall:assets.detail
  $('figure img').alt=whole?'Bett UK. SM72 is in the south halls in Teaching and Learning.':'SM72 between Madlen.io and Pass.'
  $('#zoom').textContent=whole?'Show nearby stands':'Show whole venue'
}
for(const d of document.querySelectorAll('dialog')){
  d.querySelector('.close').onclick=()=>d.close()
  d.addEventListener('click',e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left)d.close()})
}
enquiries(assets.key)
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
const film=$('#cinema video')
$('[data-film]').onclick=()=>{
  film.src=assets.titration
  $('#cinema').showModal()
  film.play().catch(()=>{})
}
$('#cinema').onclose=()=>film.pause()

let render,active=-1,dirty=true,value=0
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
  render?.(value,paused||Boolean($('dialog[open]')),now,direct)
  direct=false
  requestAnimationFrame(loop)
}
document.body.classList.add('live')
new ResizeObserver(()=>dirty=true).observe($('main'))
for(const event of ['resize','scroll','popstate','hashchange'])window.addEventListener(event,()=>dirty=true,{passive:true})
document.addEventListener('keydown',e=>{
  if($('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return
  const step={ArrowLeft:-1,ArrowRight:1}[e.key]
  if(step){
    e.preventDefault()
    const focused=items.indexOf(e.target)
    const next=Math.max(0,Math.min((focused<0?active:focused)+step,sections.length-1))
    if(focused>=0)items[next].focus({preventScroll:true})
    move(sections[next].id)
  }
})
if(location.hash)move(location.hash.substring(1))
requestAnimationFrame(loop)
setup($('#scene'),assets,media,move).then(fn=>{
  render=fn
  render(value,paused,performance.now())
  $('#poster').hidden=true
  document.body.classList.add('ready')
  $('#scene canvas').addEventListener('webglcontextlost',()=>{
    render=null
    $('#poster').hidden=false
    document.body.classList.add('still')
    Object.values(media).forEach(video=>video.pause())
  })
}).catch(error=>{
  console.warn('Using the static tour.',error)
  document.body.classList.add('still')
})
