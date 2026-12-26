import {box,oval,group,bar,drum,tubing,lit,bake,decal} from './shapes.js';

const metal='#8895a2', black='#222730', paper='#f9f0dc', brass='#cfa458';

function guide(root,kit) {
  const g=group(root,0,1.41,.7);
  for(const [i,c] of ['#202847','#973d34','#275754'].entries()) {
    const book=group(g,0,.056+.117*i,0);
    book.rotation.y=[.06,-.105,.014][i];
    box(book,paper,0,0,0,1.77,.087,1.12);
    for(const s of [-1,1]) box(book,c,0,s*.048,0,1.81,.018,1.16);
    box(book,c,0,0,.552,1.81,.114,.078,.023);
    for(const s of [-1,1]) box(book,brass,s*.692,0,.595,.034,.092,.007);
  }
  oval(g,'#0e3339',0,.35,.02,.533,.009,.513);
  bake(g);
  const cat=kit.add(g,'cat',-.075,.352,0,1.44,{},-Math.PI+.91);
  cat.pose(-.77,.025,0);
  return cat;
}

export function chemistry(root,kit) {
  const g=group(root,-2.9,1.41,.88);
  box(g,black,-.27,.031,0,1.24,.062,.912,.022);
  box(g,'#ebedef',0,.076,0,.752,.04,.789,.012);
  oval(g,'#9daabb',0,.1,0,.261,.008,.26);
  drum(g,metal,-.685,.997,-.019,.028,1.94);
  drum(g,black,-.685,1.96,-.019,.036,.039);
  box(g,'#464453',-.68,1.52,-.011,.136,.11,.16,.018);
  bar(g,metal,[-.68,1.532,-.02],[0,1.532,-.02],.025);
  bar(g,metal,[-.68,1.53,0],[-.68,1.53,.153],.026);
  box(g,black,-.68,1.53,.156,.152,.054,.046,.014);
  drum(g,'#596272',0,1.533,0,.071,.07);
  kit.add(g,'burette',0,.876,0,1.49,'glass');
  const fill=kit.add(g,'fill',0,.88,0,1.46,{base:'#7bc5e4'});
  fill.scale.x*=1.14;
  const tap=kit.add(g,'tap',0,1.13,0,.139,{BluePlastic:'#0267bc',WhitePlastic:'#f3f5ed'});
  for(let i=0;i<25;i++){
    const w=i%5?.023:.045;
    box(g,'#1e475b',.023-w/2,1.251+i*.042,.028,w,.004,.004);
  }
  kit.add(g,'flask',0,.102,0,.739,'glass');
  const contents=group(g);
  drum(contents,'#f5f8ff',0,.222,0,.202,.204,.142);
  drum(contents,'#ffffff',0,.323,0,.144,.007);
  const solution=bake(contents);
  solution.material=solution.material.clone();
  solution.material.color.set('#ffb2cc');
  const drop=group(g,0,.851,0);
  lit(oval(drop,'#78caee',0,0,0,.014,.02,.014));
  bake(drop);
  drop.visible=false;
  bake(g);
  return {solution,drop,tap,rig:g};
}

function electricity(root,kit,makeCanvas) {
  const g=group(root,2.9,1.41,.87);
  box(g,black,0,.066,0,2.228,.126,.792,.049);
  box(g,'#384953',0,.88,-.103,2.21,1.61,.178,.055);
  box(g,'#182432',0,.87,-.004,2.113,1.501,.027,.018);
  for(const s of [-1,1]) for(const r of [-1,1]){
    drum(g,metal,s*1.017,.89+r*.72,.019,.022,.017).rotation.x=Math.PI/2;
  }
  box(g,'#4277a0',-.857,.87,.071,.206,.565,.169,.023);
  box(g,brass,-.857,1.041,.078,.214,.207,.174,.018);
  box(g,metal,-.857,1.176,.048,.11,.061,.081);
  for(const z of [0,1]) box(g,black,-.857,1.048,.172,z?.017:.115,z?.11:.017,.012);
  box(g,paper,-.857,.685,.164,.116,.018,.013);

  const lamps=[];
  for(const x of [-.29,.62]) {
    box(g,'#485762',x,.696,.165,.42,.137,.348,.013);
    drum(g,black,x,.789,.191,.133,.103);
    const bulb=kit.add(g,'bulb',x,.781,.195,.531,{},Math.PI/2);
    const shell=bulb.getObjectByName('Color_schemes');
    const pos=shell.geometry.attributes.position;
    const colors=shell.geometry.attributes.color;
    for(let i=0;i<pos.count;i++) {
      if(pos.getY(i)<.39) colors.setXYZ(i,.17,.16,.15);
      else colors.setXYZ(i,1.14,1.12,1.05);
    }
    const glint=lit(oval(bulb,'#ffffff',-.247,.802,-.137,.028,.086,.058));
    glint.rotation.x=-.37;
    bake(bulb);
    lamps.push(shell);
    const canvas=makeCanvas(128,128), ctx=canvas.getContext('2d');
    ctx.fillStyle='white';
    ctx.font='bold 96px Arial';
    ctx.textAlign='center';
    ctx.fillText(x<0?'A':'B',64,100);
    decal(g,canvas,x,.695,.343,.158,.158);
  }
  function wire(parallel) {
    const loop=group(g);
    const lead=(points,color)=>tubing(loop,color,points.map(([x,y])=>[x,y,.043]),.021);
    const red='#f04236',blue='#67b3ef';
    lead([[-.857,1.18],[-.857,1.391],[-.781,1.46],[-.3,1.46],[-.224,1.39],[-.224,.754]],red);
    lead([[.704,.731],[.704,.362],[.638,.287],[-.37,.287],[-.765,.287],[-.857,.363],[-.857,.596]],blue);
    if(parallel) {
      lead([[-.3,1.46],[.454,1.46],[.54,1.393],[.54,.75]],red);
      lead([[-.37,.737],[-.37,.287]],blue);
    } else {
      lead([[-.37,.732],[-.37,.58],[-.31,.527],[.45,.527],[.54,.583],[.54,.749]],'#f0bb56');
    }
    return bake(loop);
  }
  const series=wire(false), parallel=wire(true);
  parallel.visible=false;
  bake(g);
  return {lamps,series,parallel};
}

export function exhibits(scene,kit,makeCanvas) {
  const mascot=guide(scene,kit), flask=chemistry(scene,kit), panel=electricity(scene,kit,makeCanvas);
  panel.lamps.forEach(lamp=>lamp.material.color.set('#ffd957'));
  return {mascot,flask,panel};
}

export function display(parts,tint,parallel,connected) {
  const {flask,panel}=parts;
  flask.solution.material.color.set(tint);
  panel.series.visible=!parallel;
  panel.parallel.visible=parallel;
  panel.lamps[0].parent.position.y=connected ? .781 : .975;
  panel.lamps.forEach((lamp,i)=>{
    lamp.material.color.set(connected || (i===1 && parallel)?'#ffd957':'#657789');
  });
}
