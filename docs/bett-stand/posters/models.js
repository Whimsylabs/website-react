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

// Unity links textures to materials in the prefab, not in the FBX, so the
// caller says which texture each material name starts with.
function material(source, textures, colours) {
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
    const made = [node.material].flat().map(m => material(m, textures, spec.colours || {}))
    node.material = Array.isArray(node.material) ? made : made[0]
  })
  for (const node of drop) node.removeFromParent()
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
  renderer.setClearColor(0, 0)
  renderer.render(scene, camera)
  const copy = document.createElement('canvas')
  copy.width = copy.height = size
  copy.getContext('2d', { willReadFrequently: true }).drawImage(renderer.domElement, 0, 0)
  renderer.dispose()
  return finish(copy, width, line, ink)
}
