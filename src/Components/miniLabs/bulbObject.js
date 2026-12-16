import { Color, Group, MeshPhongMaterial } from 'three';
import bulb from './bulb.json';
import { modelPart } from './benchParts';

export function makeBulb() {
  const root = new Group();
  const bulbTop = new Group();
  const socket = new MeshPhongMaterial({
    vertexColors: true, flatShading: true, specular: 0x64687e, shininess: 32,
  });
  const glass = new MeshPhongMaterial({
    color: 0xb0e6ff, specular: 0xffffff, shininess: 38,
    transparent: true, depthWrite: false, opacity: 0.36,
  });
  const wire = new MeshPhongMaterial({ color: 0x453337, shininess: 64 });
  const warm = new Color(0xffb139);
  const cool = new Color(0x9bddff);
  const centre = new Color(0xffefaa);
  root.add(modelPart(bulb.base, socket), bulbTop);
  bulbTop.add(modelPart(bulb.glass, glass), modelPart(bulb.stem, socket), modelPart(bulb.filament, wire));
  function adjust(volts, lift) {
    const brightness = volts / 6;
    glass.color.lerpColors(cool, warm, Math.min(1, 4 * brightness));
    glass.emissive.copy(warm).multiplyScalar(1.6 * brightness);
    glass.opacity = 0.34 + brightness * 0.38;
    wire.emissive.copy(centre).multiplyScalar(7 * brightness);
    socket.emissive.copy(warm).multiplyScalar(0.09 * brightness);
    bulbTop.position.y = lift * 0.068;
    bulbTop.rotation.y = -lift * Math.PI;
  }
  return { root, adjust };
}
