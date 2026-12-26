import {enquiries} from './enquiries.js'

const $=s=>document.querySelector(s)
const assets=JSON.parse($('#data').textContent)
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
enquiries(assets.sheetUrl)
const film=$('#cinema video')
$('[data-film]').onclick=()=>{
  film.src=assets.titration
  $('#cinema').showModal()
  film.play().catch(()=>{})
}
$('#cinema').onclose=()=>film.pause()

const load=$('#load')
const status=$('#status')
let tour
function unavailable(error){
  tour?.close()
  console.warn('3D booth unavailable',error)
  status.textContent='The 3D booth couldn’t open. You can still read the guide, watch the titration and contact us below.'
  load.hidden=true
}

load.onclick=async()=>{
  load.disabled=true
  status.textContent='Opening the 3D booth…'
  try{
    if(!tour){
      const {createTour}=await import('./client.js')
      tour=await createTour(assets,unavailable)
    }
    tour.open()
    status.textContent=''
  }catch(error){
    unavailable(error)
  }finally{
    load.disabled=false
  }
}
$('#guide').onclick=()=>tour.close()
document.body.classList.add('enhanced')

// Only the main site's explicit tour button should start a 3D download.
// Standalone and offline visitors still get the lightweight guide first.
if(window.frameElement){
  const back=()=>parent.postMessage('bett-guide',location.origin)
  const mode=location.search.slice(1)
  for(const a of document.querySelectorAll('a[href^="https:"]'))a.target='_top'
  if(mode==='tour'){
    $('#guide').onclick=back
    load.click()
  }else if(['map','safe','schools'].includes(mode)){
    const dialog=mode==='map'?map:$('#apply')
    dialog.addEventListener('close',back)
    $(mode==='map'?'#find':'[data-apply="'+mode+'"]').click()
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!$('dialog[open]'))back()
  })
}
