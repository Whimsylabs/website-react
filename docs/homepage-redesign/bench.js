// Both readings belong to the same illustrated sample. The full product
// simulates the experiment; this homepage example shows one decision.
const examples = {
  stop: {
    volume: '24.80', indicator: 'Persistent pale pink', action: 'Stopped at the endpoint',
    result: 'You stopped at the first lasting pink. Your recorded titre is 24.80 mL.',
    question: 'What told you it was time to stop?'
  },
  drop: {
    volume: '24.85', indicator: 'Deeper pink', action: 'Added another drop after the endpoint',
    result: 'That drop took you past the endpoint. Your recorded titre is now 24.85 mL.',
    question: 'How would that extra drop affect your calculated concentration?'
  }
};

const canvas = document.getElementById('glassware');
const context = canvas.getContext('2d');

function drawGlassware(pastEndpoint) {
  if (!context) return;
  const scale = Math.max(1, Math.min(3, canvas.clientWidth * (window.devicePixelRatio || 1) / 580));
  canvas.width = Math.round(580 * scale);
  canvas.height = Math.round(278 * scale);
  context.setTransform(canvas.width / 580, 0, 0, canvas.height / 278, 0, 0);
  context.lineCap = 'round';
  context.lineJoin = 'round';

  function shape(path, fill, stroke, width = 1) {
    const outline = new Path2D(path);
    if (fill) {
      context.fillStyle = fill;
      context.fill(outline);
    }
    if (stroke) {
      context.strokeStyle = stroke;
      context.lineWidth = width;
      context.stroke(outline);
    }
  }

  function gradient(x1, y1, x2, y2, stops) {
    const colour = context.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(([offset, value]) => colour.addColorStop(offset, value));
    return colour;
  }

  function oval(x, y, rx, ry, fill, stroke) {
    context.beginPath();
    context.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    context.fillStyle = fill;
    context.fill();
    if (stroke) {
      context.lineWidth = 1;
      context.strokeStyle = stroke;
      context.stroke();
    }
  }

  // Retort stand and clamp behind the glass.
  oval(310, 259, 111, 8, '#55406c20');
  shape('M208 -3 L215 -3 L215 248 L208 248 Z',
    gradient(208, 0, 215, 0, [[0, '#584f70'], [.5, '#b0a6bf'], [1, '#61536f']]));
  shape('M177 242 Q178 238 186 238 L254 238 L272 244 L272 249 Q268 252 254 252 L179 250 Q173 249 177 242Z', '#665670');
  shape('M177 242 L251 243 L269 246', null, '#aea0bc', 2);
  shape('M212 37 L319 35 L319 42 L212 44Z', '#928399', '#67566e');
  shape('M202 31 Q210 28 220 31 L220 48 Q213 52 202 48Z', '#776b80', '#594e65');
  oval(208, 39, 4, 4, '#c9bfce');

  // Burette and stopcock.
  const glass = gradient(318, 0, 339, 0, [[0, '#887bad'], [.2, '#ffffffd9'], [.52, '#ddf5ff8c'], [.84, '#aba5c6'], [1, '#655a7e']]);
  shape('M318 -3 L339 -3 L338 67 Q338 73 332 77 L331 99 L326 101 L325 77 Q319 74 319 66Z', glass, '#655b7c', 1.5);
  shape('M321 3 L336 3 L335 67 L330 75 L329 90 L327 76 L322 70Z', '#acdee588');
  shape('M322 2 L322 62', null, '#fff', 1.8);
  for (let y = 6; y < 65; y += 5) {
    const length = (y - 6) % 15 === 0 ? 8 : 4;
    shape('M338 ' + y + 'h-' + length, null, '#645871', .9);
  }
  shape('M312 64 L347 62 L348 67 L313 69Z', '#8b72ad', '#58456a', 1.4);
  oval(331, 65, 4, 4, '#ddd1ec', '#6d5a85');
  shape('M310 60 Q315 59 316 63 L317 72 Q313 75 309 71Z', '#e6deed', '#6c597e');
  shape('M321 33 Q328 38 339 32 L340 38 Q331 44 320 39Z', '#a49aa8', '#685b74', 1.3);

  // Conical flask. Keep liquid and reflection paths clipped to the glass.
  const flask = 'M305 130 Q309 133 308 139 L307 163 Q306 169 300 179 L265 232 Q259 244 271 251 Q294 262 333 261 Q372 261 391 251 Q402 244 396 233 L360 177 Q354 168 353 162 L352 139 Q351 134 356 130 Q332 125 305 130Z';
  const glassTint = gradient(266, 0, 394, 0, [[0, '#eee7ff8a'], [.16, '#fff9ffb3'], [.36, '#f5e9ff5c'], [.72, '#f9f5ff87'], [1, '#ac98c580']]);
  shape(flask, glassTint, '#6e5b84', 2.1);
  context.save();
  context.clip(new Path2D(flask));
  const upper = pastEndpoint ? '#f08cb6' : '#f5c6d8';
  const lower = pastEndpoint ? '#d94d8d' : '#eaa8c4';
  const liquid = gradient(0, 204, 0, 263, [[0, upper], [1, lower]]);
  shape('M252 213 Q331 198 410 213 L410 270 L252 270Z', liquid);
  oval(331, 211, 56, 5, pastEndpoint ? '#f7aece' : '#f9d9e5', '#ab77905c');
  shape('M309 145 L310 164 Q309 172 298 191 L274 232', null, '#fff9', 4.2);
  shape('M350 173 L387 234', null, '#fff8', 2.4);
  shape('M281 247 Q325 263 382 249', null, '#fff5', 2);
  context.restore();
  shape(flask, null, '#776387', 1.5);
  oval(330, 130, 25.5, 4, '#e1d4ee', '#736183');
  oval(330, 130, 20, 2, '#b6a2c7');
  shape('M359 199 l8 -1 M363 207 l10 -1 M367 215 l8 -1 M371 223 l10 -1', null, '#806981', 1.2);
}

const choices = document.querySelector('.choices');
const button = name => choices.querySelector('[data-action="' + name + '"]');
const recordLink = choices.querySelector('.record-link');
let selection = null;

function updateBench(action) {
  selection = action === 'reset' ? null : action;
  const example = examples[selection || 'stop'];
  document.getElementById('volume').firstChild.nodeValue = example.volume + ' ';
  document.getElementById('indicator').textContent = example.indicator;
  document.getElementById('view-name').textContent = selection ? 'Your result' : 'At the student bench';
  document.getElementById('decision').textContent = selection ? example.result : 'The pink stays after swirling. Your move.';
  document.getElementById('log-action').textContent = example.action;
  document.getElementById('log-volume').textContent = example.volume + ' mL';
  document.getElementById('log-question').textContent = example.question;
  canvas.setAttribute('aria-label', 'A burette above a conical flask. ' + example.indicator + '.');
  document.getElementById('bench').classList.toggle('added-drop', selection === 'drop');
  drawGlassware(selection === 'drop');
  button('stop').hidden = button('drop').hidden = Boolean(selection);
  button('reset').hidden = recordLink.hidden = !selection;
  (selection ? recordLink : button('stop')).focus({ preventScroll: true });
}

choices.addEventListener('click', event => {
  const control = event.target.closest('button[data-action]');
  if (control) updateBench(control.dataset.action);
});
document.querySelector('.scene').hidden = false;
drawGlassware(false);
document.getElementById('static-example').hidden = true;
choices.hidden = false;
new ResizeObserver(() => drawGlassware(selection === 'drop')).observe(canvas);
