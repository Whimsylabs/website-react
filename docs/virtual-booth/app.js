import { newVisit, act, reading, circuit } from './activities.js';
import { mount } from './scene.js';

const find=selector=>document.querySelector(selector);
const all=selector=>[...document.querySelectorAll(selector)];
const set=(selector,text)=>{find(selector).textContent=text;};
const visit=newVisit();
const panels=all('#station section');
const pack=JSON.parse(find('#assets').textContent);
all('.face').forEach(img=>{img.src=pack.face;});
const poster=find('#poster'),overviewImage=poster.src;
let active=0,cursor=-1,view;

function updatePoster() {
  if(!document.body.classList.contains('flat')) return;
  const key=active===1?reading(visit.flask).tint:active===2?'cat':visit.board.parallel+'-'+visit.board.connected;
  const src=active?pack.stills[key]:overviewImage;
  if(poster.src!==src) poster.src=src;
}

function updateReview() {
  const {steps}=visit;
  find('#no-steps').hidden=!!steps.length;
  find('#steps').hidden=!steps.length;
  if(!steps.length) return;
  const step=steps[cursor];
  set('#counter',(step.station===1?'Titration':'Circuits')+' · Step '+(cursor+1)+' of '+steps.length);
  set('#event',step.title);
  set('#result',step.detail);
  set('#prompt',step.question);
  find('#prev').disabled=cursor===0;
  find('#next').disabled=cursor===steps.length-1;
  set('#again',step.station===1?'To flask':'To circuit');
}

function updateActivity() {
  const sample=reading(visit.flask);
  set('#ml',sample.volume);
  set('#colour',sample.colour);
  find('#sample').style.background=sample.tint;
  set('#feedback',sample.hint);
  for(const button of all('#titration [data-act]:not([data-act="reset"])')) button.disabled=sample.finished;
  const lamps=circuit(visit.board);
  for(const mode of ['series','parallel']) {
    find('[data-act="'+mode+'"]').setAttribute('aria-pressed',mode===lamps.mode.toLowerCase()?'true':'false');
  }
  for(const [name,on] of [['A',lamps.a],['B',lamps.b]]) {
    const lamp=find('#lamp'+name);
    lamp.classList.toggle('on',on);
    lamp.querySelector('b').textContent=name+(on?' on':' off');
  }
  let reason=lamps.reason;
  if(!visit.board.connected) {
    reason+=lamps.success?' You’ve tested both circuits.':' Try the other circuit next.';
  }
  set('#reason',reason);
  set('[data-act="toggle"]',lamps.a?'Disconnect A':'Reconnect A');
  for(const button of all('.review')) {
    const station=button.closest('#titration')?1:3;
    button.hidden=!visit.steps.some(step=>step.station===station);
  }
}

function openStation(id) {
  const previous=active;
  active=id;
  find('#overview').hidden=!!id;
  find('#station').hidden=!id;
  document.body.classList.toggle('visiting',!!id);
  panels.forEach((p,i)=>{ p.hidden=id!==i+1; });
  if(id===2) {
    cursor=visit.steps.length-1;
    if(previous) {
      while(cursor>0 && visit.steps[cursor].station!==previous) cursor--;
    }
    updateReview();
  }
  view?.focusOn(id);
  updatePoster();
  if(id) {
    find('#station').scrollTop=0;
    find('section:not([hidden]) h2').focus({preventScroll:true});
  } else if(previous) find('nav [data-go="'+previous+'"]').focus({preventScroll:true});
}

all('[data-go]').forEach(b=>b.addEventListener('click',()=>openStation(Number(b.dataset.go))));
all('[data-act]').forEach(b=>b.addEventListener('click',()=>{
  act(visit,b.dataset.act);
  updateActivity();
  view?.sync(b.dataset.act);
  updatePoster();
  if(b.disabled) find('#titration .review').focus({preventScroll:true});
}));
function reviewBy(delta) {
  cursor+=delta;
  updateReview();
  if(document.activeElement?.disabled) find(delta<0?'#next':'#prev').focus();
}
find('#prev').addEventListener('click',()=>reviewBy(-1));
find('#next').addEventListener('click',()=>reviewBy(1));
find('#again').addEventListener('click',()=>openStation(visit.steps[cursor].station));
find('#left').addEventListener('click',()=>view?.turn(-.15));
find('#rightward').addEventListener('click',()=>view?.turn(.15));
window.addEventListener('keydown',e=>{
  if(e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key==='Escape' && active) openStation(0);
  if(active) return;
  if(e.key==='ArrowLeft') view?.turn(-.09);
  if(e.key==='ArrowRight') view?.turn(.09);
});

updateActivity();
if(window.WebGL2RenderingContext) {
  find('#stage').addEventListener('webglcontextlost',()=>{
    document.body.classList.add('flat');
    updatePoster();
  });
  mount(find('#stage'),pack,visit,openStation,()=>active).then(v=>{view=v;}).catch(error=>{
    document.body.classList.add('flat');
    console.warn('3D view unavailable. Using the illustrated lab.',error);
  });
}
