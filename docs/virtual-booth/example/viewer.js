// This module and the mesh data are requested only after the visitor opts in.
import * as T from 'three';
import { chemistry } from '../exhibits.js';
import { stationCamera } from '../pavilion.js';
import { modelKit } from '../models.js';

export async function inspect(canvas,meshes) {
  const kit=await modelKit({meshes,images:{}});
  const scene=new T.Scene();
  const camera=stationCamera(1);
  const {rig,solution}=chemistry(scene,kit);
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setSize(860,700,false);
  // Draw once per change. The textured room is a separate image underneath.
  return {
    draw(tint,angle) {
      rig.rotation.y=T.MathUtils.degToRad(angle);
      solution.material.color.set(tint);
      renderer.render(scene,camera);
    },
    dispose() {
      scene.traverse(obj=>{
        if(!obj.isMesh) return;
        obj.geometry.dispose();
        obj.material.dispose();
      });
      renderer.dispose();
    }
  };
}
