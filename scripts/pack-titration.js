// Optional offline art step. Run after StudioLabAuthoring.Film in the Unity
// project. Pages only receives a few WebPs and the silent, on-demand tour.
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

if (!process.argv[2]) throw new Error('Pass the path to Temp/StudioReview');
const source = path.resolve(process.argv[2]);
const out = path.join(__dirname, '..', 'public', 'labs', 'titration');
const data = path.join(__dirname, '..', 'src', 'Components', 'miniLabs', 'apparatus.json');
const read = name => JSON.parse(fs.readFileSync(path.join(source, name), 'utf8'));
const { tapPositions, cap, handle, profile } = read('props.json');
const { eye, target, receiver, tap, nozzle, field, ratio } = read('pose.json');
const point = ({ x, y, z }) => [x, y, -z].map(n => +n.toFixed(6));
if (tapPositions.length > 160 || profile.length > 16 || Math.abs(ratio - 4 / 3) > 0.001) {
  throw new Error('Check the capture camera and LOD before publishing');
}
// Flip Unity Z and reverse winding once, before delivery. Keep only the LOD1
// handle and a short profile of the tutorial flask. No FBX, materials or rig.
const faces = [...cap, ...handle];
for (let i = 0; i < faces.length; i += 3) {
  [faces[i + 1], faces[i + 2]] = [faces[i + 2], faces[i + 1]];
}
const props = {
  eye: point(eye), target: point(target), receiver: point(receiver),
  tap: point(tap), nozzle: point(nozzle), field,
  vertices: tapPositions.flatMap(v => point(v).map(n => Math.round(n * 100000))),
  faces, capCount: cap.length, profile: profile.map(({ x, y }) => [+x.toFixed(5), +y.toFixed(5)]),
};
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(data, JSON.stringify(props) + '\n');
function encode(name, ...args) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...args, path.join(out, name)], { cwd: source });
}
for (const [file, name, width] of [
  ['pink.png', 'preview', 960],
  ['stage.png', 'bench', 1440],
  ['movie/0064.jpg', 'tour', 720],
]) {
  encode(name + '.webp', '-i', file, '-vf', 'scale=' + width + ':-2', '-quality', '88', '-compression_level', '6');
}
// Keep the wide shot and impact at actual speed. Trim the idle tail.
encode('tour.mp4', '-framerate', '24', '-i', 'movie/%04d.jpg', '-frames:v', '240',
  '-vf', 'scale=960:-2', '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
  '-preset', 'slow', '-crf', '24', '-movflags', '+faststart');
