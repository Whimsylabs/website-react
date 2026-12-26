import {
  BufferGeometry, CircleGeometry, Color, CylinderGeometry, DirectionalLight, DoubleSide,
  Float32BufferAttribute, Group, HemisphereLight, LatheGeometry, Mesh, MeshBasicMaterial,
  MeshPhongMaterial, PerspectiveCamera, Scene, SphereGeometry, TorusGeometry, Vector2, Vector3,
} from 'three';
import props from './apparatus.json';
import { advance, moving, pinkFraction } from './titrationModel';
import { mountRenderer } from './labRenderer';

function add(parent, geometry, material, order = 0) {
  const mesh = new Mesh(geometry, material);
  mesh.renderOrder = order;
  parent.add(mesh);
  return mesh;
}

function makeHandle(scene) {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(props.vertices.map(n => n / 100000), 3));
  geometry.setIndex(props.faces);
  geometry.addGroup(0, props.capCount, 0);
  geometry.addGroup(props.capCount, props.faces.length - props.capCount, 1);
  geometry.computeVertexNormals();
  const handle = add(scene, geometry, [
    new MeshPhongMaterial({ color: 0x34568f, specular: 0xa8bce4, shininess: 28 }),
    new MeshPhongMaterial({ color: 0xadc2d2, specular: 0xffffff, shininess: 55 }),
  ]);
  handle.position.fromArray(props.tap);
  return handle;
}

function highlight(parent, radius, thickness, height, opacity) {
  const ring = add(parent, new TorusGeometry(radius, thickness, 5, 36),
    new MeshBasicMaterial({ color: 0xf1fbff, opacity, transparent: true, depthWrite: false }), 5);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = height;
  return ring;
}

function makeFlask(scene, camera) {
  const flask = new Group();
  scene.add(flask);
  flask.position.fromArray(props.receiver);
  const profile = props.profile;
  const geometry = new LatheGeometry(profile.map(p => new Vector2(...p)), 36);

  // The viewing direction is fixed. Bake the edge reflections into vertex
  // alpha, avoiding a second render pass or an environment-map download.
  const alpha = [];
  const view = camera.position.clone().sub(flask.position).normalize();
  const normal = new Vector3();
  const glint = new Vector3(-0.56, 0.22, 0.8).normalize();
  for (let i = 0; i < geometry.attributes.normal.count; i++) {
    normal.fromBufferAttribute(geometry.attributes.normal, i);
    const edge = 1 - Math.abs(view.dot(normal));
    const gleam = Math.pow(Math.max(0, normal.dot(glint)), 60);
    alpha.push(1, 1, 1, 0.085 + 0.47 * edge ** 3 + 0.25 * gleam);
  }
  geometry.setAttribute('color', new Float32BufferAttribute(alpha, 4));
  add(flask, geometry, new MeshPhongMaterial({
    color: 0xdcebf1, transparent: true, vertexColors: true,
    specular: 0xffffff, shininess: 45, depthWrite: false,
  }), 4);
  const [base, bottom] = profile[0];
  const [rim, top] = profile[profile.length - 1];
  highlight(flask, rim, 0.00065, top, 0.73);
  highlight(flask, base, 0.0008, bottom + 0.001, 0.52);
  highlight(flask, 0.0275, 0.00048, -0.030, 0.76);
  const shadow = add(flask, new CircleGeometry(base * 1.05, 32),
    new MeshBasicMaterial({ color: 0x40324f, transparent: true, opacity: 0.19, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = bottom - 0.0001;

  const shade = new MeshPhongMaterial({
    color: 0xcb26c5, specular: 0xdb8cc5, shininess: 32, transparent: true, opacity: 0.87, depthWrite: false,
  });
  const fluid = add(flask, new CylinderGeometry(0.026, 0.036, 0.024, 36, 1, true), shade, 1);
  fluid.position.y = bottom + 0.014;
  const surface = add(flask, new CircleGeometry(0.0262, 36), new MeshPhongMaterial({
    color: 0xe766dc, specular: 0xffdfef, transparent: true, side: DoubleSide, depthWrite: false,
  }), 2);
  surface.rotation.x = -Math.PI / 2;
  surface.position.y = fluid.position.y + 0.012;
  const meniscus = highlight(flask, 0.0263, 0.00055, surface.position.y, 0.57);
  const wave = highlight(flask, 0.024, 0.0005, surface.position.y + 0.0002, 0.8);
  const pink = new Color(0xca24bf);
  const water = new Color(0xcee8ee);
  const blush = new Color(0xe65edc);

  return (state, quiet) => {
    const { phase, orbit, ripple } = state;
    const amplitude = quiet ? 0 : orbit * orbit * (3 - 2 * orbit);
    const x = amplitude * Math.cos(phase);
    const z = amplitude * Math.sin(phase);
    flask.position.x = props.receiver[0] + x * 0.004;
    flask.position.z = props.receiver[2] - z * 0.004;
    surface.rotation.y = meniscus.rotation.y = -x * 0.082;
    surface.rotation.x = -Math.PI / 2 + z * 0.082;
    meniscus.rotation.x = Math.PI / 2 + z * 0.082;
    const fraction = pinkFraction(state);
    shade.color.copy(water).lerp(pink, fraction);
    shade.opacity = 0.2 + 0.68 * fraction;
    surface.material.color.copy(water).lerp(blush, fraction);
    surface.material.opacity = 0.27 + 0.62 * fraction;
    wave.visible = !quiet && ripple > 0;
    wave.scale.setScalar(1 - ripple * 0.9);
    wave.material.opacity = ripple * 0.82;
  };
}

export function titrationScene() {
  const scene = new Scene();
  const camera = new PerspectiveCamera(props.field, 4 / 3, 0.017, 3);
  camera.position.fromArray(props.eye);
  camera.lookAt(...props.target);
  scene.add(new HemisphereLight(0xfcfaff, 0xb4a7aa, 1.81));
  const light = new DirectionalLight(0xfff9ec, 2.05);
  light.position.set(-1, 2, 1);
  scene.add(light);
  const handle = makeHandle(scene);
  const updateFlask = makeFlask(scene, camera);
  const bead = new SphereGeometry(0.00265, 12, 9);
  const liquid = new MeshPhongMaterial({ color: 0x9adbf5, specular: 0xffffff, shininess: 12, transparent: true, opacity: 0.92 });
  const drops = Array.from({ length: 7 }, () => add(scene, bead, liquid, 3));
  const fall = props.nozzle[1] - (props.receiver[1] - 0.030);
  function update(state, quiet) {
    handle.rotation.z = -state.angle * Math.PI / 180;
    updateFlask(state, quiet);
    drops.forEach((drop, index) => {
      const t = index ? state.falling[index - 1] : 0;
      drop.visible = index ? t !== undefined : state.growing > 0;
      if (!drop.visible) return;
      const scale = index ? 1 : Math.cbrt(state.growing);
      drop.position.fromArray(props.nozzle);
      drop.position.y -= 0.0024 * scale + fall * t * t;
      drop.scale.set(scale, scale * (index ? 1.6 : 1.14), scale);
    });
  }
  return { scene, camera, update, advance, moving };
}

export function mount(canvas, state, onChange, onFailure) {
  return mountRenderer(canvas, titrationScene, state, onChange, onFailure);
}
