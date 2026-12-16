import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import * as T from 'three';
import { act, circuit, newVisit, reading } from './activities.js';
import { modelKit } from './models.js';
import { compose, createScene, views } from './pavilion.js';
import { display, chemistry } from './exhibits.js';

test('the endpoint requires observing the colour and stopping',()=>{
  const visit=newVisit();
  for(const action of ['pair','pair','pair']) act(visit,action);
  assert.equal(reading(visit.flask).colour,'Colourless');
  act(visit,'drop');
  assert.equal(reading(visit.flask).colour,'Pale pink');
  assert.equal(reading(visit.flask).finished,false);
  act(visit,'stop');
  act(visit,'pair');
  assert.equal(reading(visit.flask).volume,'24.35 mL');
  assert.equal(reading(visit.flask).success,true);
  assert.equal(visit.steps.length,5);
  assert.match(visit.steps[3].title,/0.05 mL/);
});

test('early stops and overshoots give different prompts, restart retains the evidence',()=>{
  const visit=newVisit();
  act(visit,'stop');
  assert.equal(reading(visit.flask).success,false);
  act(visit,'reset');
  for(let i=0;i<4;i++) act(visit,'pair');
  assert.equal(reading(visit.flask).colour,'Deep pink');
  assert.equal(reading(visit.flask).finished,true);
  assert.notEqual(visit.steps[0].question,visit.steps.at(-1).question);
  act(visit,'reset');
  assert.equal(visit.steps.length,5);
  assert.equal(reading(visit.flask).volume,'24.00 mL');
});

test('breaking the branch in parallel leaves B on, breaking a series path does not',()=>{
  const visit=newVisit();
  act(visit,'toggle');
  assert.equal(circuit(visit.board).b,false);
  act(visit,'parallel');
  assert.equal(circuit(visit.board).a,true);
  act(visit,'toggle');
  assert.equal(circuit(visit.board).a,false);
  assert.equal(circuit(visit.board).b,true);
  assert.equal(circuit(visit.board).success,true);
  assert.match(visit.steps[0].detail,/Both lamps went out/);
  for(let i=0;i<91;i++) act(visit,'toggle');
  assert.equal(visit.steps.length,80);
  assert.equal(newVisit().steps.length,0);
});

test('the standalone booth includes the imported rig, activity states and local fallback',async()=>{
  const html=await readFile('preview/index.html','utf8');
  const pack=JSON.parse(html.match(/id="assets">([^<]+)<\/script>/)[1]);
  assert.doesNotMatch(html,/<script[^>]+src=|<input|<textarea|<!--(?:STYLE|APP|POSTER)-->/i);
  assert.equal(Object.keys(pack.stills).length,8);
  assert.equal(new Set(Object.values(pack.stills)).size,8);
  for(const url of Object.values(pack.stills)) assert.match(url,/^data:image\/webp;base64,/);
  const kit=await modelKit(pack,loadImage,createCanvas);
  const parts=createScene(createCanvas,kit);
  const {mascot,flask,panel,scene}=parts;
  const catGeo=mascot.children[0].geometry;
  assert.equal(catGeo.index.count,19842);
  const initial=catGeo.attributes.position.array.slice();
  mascot.pose(-.77,.025,1);
  assert.ok(catGeo.attributes.position.array.some((n,i)=>Math.abs(n-initial[i])>.001));
  mascot.pose(-.77,.025,0);
  assert.deepEqual(catGeo.attributes.position.array,initial);
  display(parts,'#ff307b',true,false);
  assert.equal(flask.solution.material.color.getHexString(),'ff307b');
  assert.equal(panel.parallel.visible,true);
  assert.equal(panel.series.visible,false);
  assert.equal(panel.lamps[0].material.color.getHexString(),'657789');
  assert.equal(panel.lamps[1].material.color.getHexString(),'ffd957');
  assert.ok(panel.lamps[0].parent.position.y>panel.lamps[1].parent.position.y);
  scene.traverse(m=>{
    if(!m.isMesh) return;
    assert.ok(m.geometry.attributes.position.array.every(Number.isFinite));
    if(m.geometry.index) assert.ok(m.geometry.index.array.every(v=>v<m.geometry.attributes.position.count));
  });
});

test('each selected station is visible beside or above the controls',()=>{
  const cam=new T.PerspectiveCamera(29,1,.1,120);
  for(const [w,h] of [[1366,768],[800,600],[390,844],[320,568],[820,1180],[740,360]]) {
    for(const v of views.slice(1)) {
      compose(cam,w,h,v);
      const p=new T.Vector3(v.x,v.y,v.z).project(cam);
      assert.ok(Math.abs(p.x)<.8 && Math.abs(p.y)<.8);
      assert.ok(w/h<1.08 ? p.y>.4 : p.x<-.15);
    }
  }
});

test('the chemistry example describes the task in HTML and defers the renderer',async()=>{
  const file=name=>readFile('preview/try/'+name);
  const text=async name=>(await file(name)).toString();
  const page=await text('index.html'),script=await text('practice.js');
  const data=JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
  assert.equal(data['@type'],'LearningResource');
  assert.ok(page.includes('<h1>'+data.name+'</h1>'));
  assert.match(page,/Inspect in 3D/);
  assert.doesNotMatch(page,/viewer\.js|apparatus\.json|room\.webp|data:image/);
  assert.match(script,/import\("\.\/viewer\.js"\)/);
  const bytes=async name=>{
    const source=await file(name);
    return name.endsWith('.webp')?source.length:gzipSync(source,{level:9}).length;
  };
  assert.ok(await bytes('index.html')+await bytes('practice.js')+await bytes('clear.webp')<50000);
  assert.ok(await bytes('viewer.js')+await bytes('apparatus.json')+await bytes('room.webp')<220000);
  const meshes=JSON.parse(await text('apparatus.json'));
  assert.deepEqual(Object.keys(meshes).sort(),['burette','fill','flask','tap']);
  const scene=new T.Scene();
  const {rig}=chemistry(scene,await modelKit({meshes,images:{}}));
  assert.ok(rig.getObjectByName('flask'));
  assert.ok(rig.getObjectByName('burette'));
});
