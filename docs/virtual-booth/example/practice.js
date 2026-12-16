import {act, newVisit, reading} from '../activities.js';

const find=selector=>document.querySelector(selector);
const still=find('#still'),canvas=find('#rig'),toggle=find('#view');
const angle=find('#turn input'),mode=find('#mode');
const visit=newVisit();
const shots={'Colourless':'clear','Pale pink':'pink','Deep pink':'over'};
const actions=[...document.querySelectorAll('[data-act]')];
let viewer,drag;

function refresh() {
  const result=reading(visit.flask);
  find('#volume').textContent=result.volume;
  find('#colour').textContent=result.colour;
  find('#hint').textContent=result.hint;
  actions.forEach(button=>{button.disabled=button.dataset.act!=='reset' && result.finished;});
  if(viewer) {
    viewer.draw(result.tint,Number(angle.value));
  } else {
    const image='./'+shots[result.colour]+'.webp';
    if(still.getAttribute('src')!==image) still.src=image;
    still.alt='A burette above a conical flask. '+result.colour+' after mixing.';
  }
}

function illustrate(error=false) {
  viewer?.dispose();
  viewer=null;
  canvas.hidden=find('#turn').hidden=true;
  mode.textContent=error?'3D unavailable. You can still finish the exercise.':'Illustrated view';
  toggle.hidden=error;
  toggle.setAttribute('aria-pressed','false');
  find('#view span').textContent='Inspect in 3D';
  refresh();
}

async function inspect() {
  if(viewer) { illustrate(); return; }
  toggle.disabled=true;
  mode.textContent='Loading the apparatus…';
  try {
    const room=new Image();
    room.src='./room.webp';
    const [module,meshes]=await Promise.all([
      import('./viewer.js'),
      fetch('./apparatus.json').then(res=>{if(!res.ok) throw Error(res.status);return res.json();}),
      room.decode()
    ]);
    viewer=await module.inspect(canvas,meshes);
    angle.value=0;
    still.src=room.src;
    still.alt='';
    canvas.hidden=find('#turn').hidden=false;
    mode.textContent='';
    toggle.setAttribute('aria-pressed','true');
    find('#view span').textContent='Use picture';
    refresh();
  } catch {
    illustrate(true);
  } finally {
    toggle.disabled=false;
  }
}

actions.forEach(button=>button.addEventListener('click',()=>{
  act(visit,button.dataset.act);
  refresh();
  if(button.disabled) find('[data-act="reset"]').focus({preventScroll:true});
}));
canvas.addEventListener('webglcontextlost',()=>illustrate(true));
canvas.addEventListener('pointerdown',e=>{
  if(!e.isPrimary) return;
  canvas.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,angle:Number(angle.value)};
});
canvas.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId) return;
  angle.value=drag.angle+(e.clientX-drag.x)*125/canvas.clientWidth;
  refresh();
});
canvas.addEventListener('lostpointercapture',()=>{drag=null;});
angle.addEventListener('input',refresh);
toggle.addEventListener('click',inspect);
toggle.hidden=!window.WebGL2RenderingContext;
refresh();
