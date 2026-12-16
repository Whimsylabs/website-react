// Offline only. The capture contains the positioned Unity LOD1 parts in metres.
// Ship quantised positions, face colours and hinge origins, never a Unity build.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createCanvas, loadImage } = require('../docs/virtual-booth/node_modules/@napi-rs/canvas');
const source = process.argv[2];
const unity = process.argv[3];
if (!unity || !source) throw new Error('Pass the Unity capture directory and Unity project root');
const out = path.resolve(__dirname, '../public/labs/microscopy');
const data = JSON.parse(fs.readFileSync(path.join(source, 'scope.json')));
const point = ({ x, y, z }) => [x, y, -z].map(v => Math.round(v * 10000));
const names = ['power', 'body', 'coarse', 'fine', 'rack', 'stage', 'left', 'right', 'lens', 'light'];
const ids = ['Incubator_IO_LOD0', ...['', '_Dial_coarse', '_Dial_fine', '_Stage_Z', '_Stage_XY',
  '_Stage_Clamp_L', '_Stage_Clamp_R', '_Lens_Selector', '_Light_Dial'].map(id => 'Stereo_Microscope' + id + '_LOD1')];

async function mesh() {
  const image = await loadImage(path.join(unity, 'Assets/Textures/Color_schemes.png'));
  const ctx = createCanvas(image.width, image.height).getContext('2d');
  ctx.drawImage(image, 0, 0);
  const atlas = ctx.getImageData(0, 0, image.width, image.height).data;
  const parts = {};
  let count = 0;
  ids.forEach((id, idx) => {
    const part = data.parts.find(p => p.id === id);
    if (!part || part.points.length !== part.uv.length) throw new Error('Check ' + id);
    const points = [], faces = [], map = new Map();
    const origin = point(part.origin);
    function vertex(i) {
      const { x, y } = part.uv[i];
      const at = 4 * (Math.min(image.width - 1, Math.floor(x * image.width)) +
        image.width * Math.min(image.height - 1, Math.floor((1 - y) * image.height)));
      const rgb = atlas[at] * 65536 + atlas[at + 1] * 256 + atlas[at + 2];
      const row = point(part.points[i]).map((v, k) => v - origin[k]).concat(rgb);
      const key = row.join(',');
      if (!map.has(key)) {
        map.set(key, points.length / 4);
        points.push(...row);
      }
      return map.get(key);
    }
    for (let i = 0; i < part.triangles.length; i += 3) {
      const [a, b, c] = part.triangles.slice(i, i + 3);
      faces.push(vertex(a), vertex(c), vertex(b));
    }
    count += faces.length / 3;
    parts[names[idx]] = { origin, points, faces };
  });
  if (count > 3100) throw new Error('Check microscope LOD');
  const props = { eye: point(data.camera), target: point(data.look), fov: data.fov, parts };
  fs.writeFileSync(path.resolve(__dirname, '../src/Components/miniLabs/microscope.json'), JSON.stringify(props) + '\n');
  console.log(count + ' triangles');
}

function convert(name, ...args) {
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...args, path.join(out, name)]);
}
fs.mkdirSync(out, { recursive: true });
mesh().then(() => {
  for (const sample of ['Onion', 'Potato']) {
    for (const [layer, size] of [['bot', 320], ['mid', 768], ['top', 256]]) {
      const png = path.join(unity, 'Assets/Textures/Microscope', sample, sample + ' ' + layer + ' layer.png');
      // WebP alpha is lossless. Quantise alpha to 4 bits for the layered viewer.
      const format = 'scale=' + size + ":-2,format=yuva420p,lutyuv=a='floor((val+8)/17)*17'";
      convert(sample.toLowerCase() + '-' + layer + '.webp', '-i', png, '-vf', format, '-quality', '77', '-compression_level', '4');
    }
  }
  for (const [input, name, width] of [['still', 'preview', 960], ['tour/0080', 'tour', 720], ['bench', 'bench', 1024]]) {
    convert(name + '.webp', '-i', path.join(source, input + '.jpg'), '-vf', 'scale=' + width + ':-2', '-quality', '86', '-compression_level', '6');
  }
  convert('tour.mp4', '-framerate', '24', '-i', path.join(source, 'tour/%04d.jpg'), '-frames:v', '192',
    '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'slow', '-crf', '23', '-movflags', '+faststart');
});
