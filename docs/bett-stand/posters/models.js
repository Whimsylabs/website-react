// Runs in the browser that models.py drives. Draws Unity FBX models as cut-out
// pictures for the posters: the model's own colours, soft light, a transparent
// background and an ink outline like the flat glassware and gauges.
import * as T from 'three'
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js'

const bytes = text => Uint8Array.from(atob(text), c => c.charCodeAt(0)).buffer
const radians = degrees => degrees * Math.PI / 180

function picture(source) {
  return new Promise((done, fail) => {
    const img = new Image()
    img.onload = () => done(img)
    img.onerror = () => fail(Error('A model texture did not load'))
    img.src = source
  })
}

async function loadTextures(sources) {
  const textures = {}
  for (const [name, source] of Object.entries(sources)) {
    const texture = new T.Texture(await picture(source))
    texture.colorSpace = T.SRGBColorSpace
    // The shared atlas is a grid of flat colours. Mipmaps would bleed one
    // colour into the next along the edges of each cell.
    texture.generateMipmaps = false
    texture.minFilter = T.LinearFilter
    texture.needsUpdate = true
    textures[name] = texture
  }
  return textures
}

// Glass and liquid are shaders in Unity, which an FBX does not carry. Here
// glass is a pale see-through shell, drawn after everything else so what is
// inside shows, and a liquid is a strong colour with a little light through it.
const glass = () => new T.MeshStandardMaterial({ color: 0xe6f4ff, roughness: .12, transparent: true, opacity: .2,
  side: T.DoubleSide, depthWrite: false })
const liquid = (colour, planes = []) => new T.MeshStandardMaterial({ color: colour, roughness: .35, transparent: true,
  opacity: .96, side: T.DoubleSide, clippingPlanes: planes })

// Unity links textures to materials in the prefab, not in the FBX, so the
// caller says which texture each material name starts with.
function material(source, textures, colours) {
  if (/glass/i.test(source.name)) return glass()
  const colour = Object.entries(colours).find(([start]) => source.name.startsWith(start))
  if (colour) return new T.MeshStandardMaterial({ color: colour[1], roughness: .8, side: T.DoubleSide })
  const match = Object.keys(textures).filter(start => source.name.startsWith(start)).sort((a, b) => b.length - a.length)[0]
  if (match === undefined) throw Error('No texture given for the material ' + source.name)
  return new T.MeshStandardMaterial({ map: textures[match], roughness: .65, side: T.DoubleSide })
}

// One FBX, scaled to a height in metres and standing on the ground at its place.
function part(spec, textures) {
  const model = new FBXLoader().parse(bytes(spec.fbx), '')
  const skip = spec.skip && new RegExp(spec.skip)
  const only = spec.only && new RegExp(spec.only)
  const drop = []
  model.traverse(node => {
    if (!node.isMesh) return
    if ((skip && skip.test(node.name)) || (only && !only.test(node.name))) return drop.push(node)
    // A liquid mesh of the model itself, named by the caller with its colour.
    const wet = Object.entries(spec.liquids || {}).find(([name]) => new RegExp(name).test(node.name))
    const made = [node.material].flat().map(m => wet ? liquid(wet[1]) : material(m, textures, spec.colours || {}))
    node.material = Array.isArray(node.material) ? made : made[0]
    node.renderOrder = made.some(m => m.depthWrite === false) ? 2 : wet ? 1 : 0
  })
  // A mesh left out may be the parent of one that is kept, so empty it
  // where it stands instead of taking it, and its children, out of the model.
  for (const node of drop) node.geometry = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([], 3))
  const turned = new T.Group().add(model)
  turned.rotation.set(...(spec.rotation || [0, 0, 0]).map(radians), 'YXZ')
  turned.updateMatrixWorld(true)
  let box = new T.Box3().setFromObject(turned)
  if (box.isEmpty()) throw Error('Nothing left to draw in ' + spec.file)
  turned.scale.setScalar(spec.height / box.getSize(new T.Vector3()).y)
  turned.updateMatrixWorld(true)
  box = new T.Box3().setFromObject(turned)
  const centre = box.getCenter(new T.Vector3())
  const [x, y, z] = spec.position || [0, 0, 0]
  turned.position.set(x - centre.x, y - box.min.y, z - centre.z)
  // A vessel with no liquid mesh of its own: fill it by drawing its glass
  // again a little smaller, in the liquid's colour, cut off at the level.
  if (spec.fill) {
    const level = new T.Plane(new T.Vector3(0, -1, 0), y + spec.height * spec.fill.level)
    const inside = turned.clone(true)
    inside.traverse(node => {
      if (!node.isMesh) return
      node.material = liquid(spec.fill.colour, [level])
      node.renderOrder = 1
    })
    const shrink = .9
    inside.scale.multiplyScalar(shrink)
    inside.position.set(x - centre.x * shrink, y - box.min.y * shrink + spec.height * .012, z - centre.z * shrink)
    return new T.Group().add(turned, inside)
  }
  return turned
}

// Crop to the drawn pixels and put an ink line round the silhouette.
function finish(source, width, line, ink) {
  const data = source.getContext('2d').getImageData(0, 0, source.width, source.height).data
  let left = source.width, top = source.height, right = 0, bottom = 0
  for (let y = 0; y < source.height; y++) for (let x = 0; x < source.width; x++) {
    if (data[(y * source.width + x) * 4 + 3] < 8) continue
    if (x < left) left = x
    if (x > right) right = x
    if (y < top) top = y
    if (y > bottom) bottom = y
  }
  if (right < left) throw Error('The model drew nothing')
  const scale = (width - line * 2) / (right - left + 1)
  const out = document.createElement('canvas')
  out.width = width
  out.height = Math.ceil((bottom - top + 1) * scale + line * 2)
  const drawn = document.createElement('canvas')
  drawn.width = out.width
  drawn.height = out.height
  const d = drawn.getContext('2d')
  d.imageSmoothingQuality = 'high'
  d.drawImage(source, left, top, right - left + 1, bottom - top + 1, line, line, out.width - line * 2, out.height - line * 2)
  const c = out.getContext('2d')
  if (line > 0) {
    const shape = document.createElement('canvas')
    shape.width = out.width
    shape.height = out.height
    const s = shape.getContext('2d')
    s.drawImage(drawn, 0, 0)
    s.globalCompositeOperation = 'source-in'
    s.fillStyle = ink
    s.fillRect(0, 0, shape.width, shape.height)
    for (let i = 0; i < 48; i++) c.drawImage(shape, Math.cos(i / 48 * Math.PI * 2) * line, Math.sin(i / 48 * Math.PI * 2) * line)
    c.drawImage(shape, 0, 0)
  }
  c.drawImage(drawn, 0, 0)
  return out.toDataURL('image/png')
}

// What an FBX holds, for writing its entry in models.py: every mesh with its
// size in the file's own units and the names of its materials.
window.describeModel = fbx => {
  const found = []
  new FBXLoader().parse(bytes(fbx), '').traverse(node => {
    if (!node.isMesh) return
    const size = new T.Box3().setFromObject(node).getSize(new T.Vector3())
    found.push({ mesh: node.name, size: size.toArray().map(n => +n.toPrecision(3)), materials: [node.material].flat().map(m => m.name) })
  })
  return found
}

window.renderModel = async ({ parts, textures: sources, width, yaw = -35, pitch = 14, line = 0, ink = '#1d2046', even = false }) => {
  const textures = await loadTextures(sources)
  const scene = new T.Scene()
  for (const spec of parts) scene.add(part(spec, textures))
  // Even light is the light of the 3D stand (tour/scene.js): nearly the same
  // from above and below, so a model keeps its own colours with only a soft
  // shade. The default has more contrast, which suits machinery.
  const [sky, ground, ambient, sun, side] = even ? [0xfffbff, 0xeeeaff, 2.52, 1.12, 0] : [0xffffff, 0x8f93c9, 1.5, 2.1, .7]
  scene.add(new T.HemisphereLight(sky, ground, ambient))
  const key = new T.DirectionalLight(even ? 0xfffbf0 : 0xffffff, sun)
  const fill = new T.DirectionalLight(0xdfe6ff, side)
  scene.add(key, fill)

  const sphere = new T.Box3().setFromObject(scene).getBoundingSphere(new T.Sphere())
  const camera = new T.PerspectiveCamera(18, 1, sphere.radius * .1, sphere.radius * 20)
  const distance = sphere.radius / Math.sin(radians(camera.fov / 2))
  const away = new T.Vector3(0, 0, 1).applyEuler(new T.Euler(radians(-pitch), radians(yaw), 0, 'YXZ'))
  camera.position.copy(sphere.center).addScaledVector(away, distance)
  camera.lookAt(sphere.center)
  // The lights follow the camera so every model is lit from the upper left.
  key.position.copy(camera.position).add(new T.Vector3(-1, 1.6, 0).applyQuaternion(camera.quaternion).multiplyScalar(distance * .7))
  fill.position.copy(camera.position).add(new T.Vector3(1.4, .2, 0).applyQuaternion(camera.quaternion).multiplyScalar(distance * .7))

  const size = Math.min(4096, width * 2)
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
  renderer.setSize(size, size, false)
  renderer.localClippingEnabled = true
  renderer.setClearColor(0, 0)
  renderer.render(scene, camera)
  const copy = document.createElement('canvas')
  copy.width = copy.height = size
  copy.getContext('2d', { willReadFrequently: true }).drawImage(renderer.domElement, 0, 0)
  renderer.dispose()
  return finish(copy, width, line, ink)
}
