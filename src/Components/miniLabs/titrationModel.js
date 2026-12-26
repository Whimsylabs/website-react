// This is one fixed, pre-filled endpoint exercise. The burette started at
// 0.00 mL, so its reading also happens to be the volume delivered here.
// 25.00 mL of 0.0974 M NaOH against 0.100 M HCl, in 0.05 mL increments.
export const START = 2400; // hundredths of a millilitre
export const DROP = 5;
export const LIMIT = 2500;
export const ENDPOINT = 2435;
const FALL_SECONDS = 0.15;
const BLEND_SECONDS = 0.38;

// Reserve the first third of both controls for the first 10° of travel.
export const TAP_TRAVEL = 225;
export const positionFor = angle => TAP_TRAVEL * Math.sqrt(angle / 90);
export const angleFor = position => 90 * Math.min(1, Math.max(0, position / TAP_TRAVEL)) ** 2;

export function prepare() {
  return {
    reading: START, landed: START, mixed: START, angle: 0, swirling: false,
    growing: 0, falling: [], blend: 0, ripple: 0, phase: 0, orbit: 0,
    result: '', feedback: '',
  };
}

export function turn(state, degrees) {
  if (state.result || state.reading >= LIMIT) return;
  state.angle = Math.min(90, Math.max(0, Math.round(degrees)));
  state.feedback = '';
}

export function toggleSwirl(state) {
  if (state.result) return;
  state.swirling = !state.swirling;
  state.feedback = '';
}

export function stopMotion(state) {
  state.angle = 0;
  state.swirling = false;
  if (state.feedback === 'closeFirst') state.feedback = '';
}

export function record(state) {
  if (state.result) return;
  if (state.angle) state.feedback = 'closeFirst';
  else if (state.falling.length || state.landed !== state.mixed) state.feedback = 'mixFirst';
  else if (state.mixed < ENDPOINT) state.feedback = 'early';
  else {
    stopMotion(state);
    state.feedback = '';
    state.result = state.mixed === ENDPOINT ? 'success' : 'late';
  }
}

export function moving(s) {
  return s.angle || s.swirling || s.falling.length || s.ripple || s.orbit;
}

// Unity's stopcock seals at 0° and opens as sin(angle). Here we quantise
// the flow into visible drops and leave time to close after a fine turn.
export function rate(angle) {
  const aperture = Math.sin(angle * Math.PI / 180);
  return Math.min(32, 15 * aperture * (1 + 1.5 * aperture));
}

export function advance(s, dt) {
  if (s.angle) {
    s.growing += dt * rate(s.angle);
    while (s.growing >= 1 && s.reading < LIMIT) {
      s.growing -= 1;
      s.falling.push(0);
      s.reading += DROP;
    }
    if (s.reading >= LIMIT) {
      s.angle = 0;
      s.growing = 0;
    }
  }
  s.ripple = Math.max(0, s.ripple - dt * 2);
  for (let i = 0; i < s.falling.length; i++) s.falling[i] += dt / FALL_SECONDS;
  while (s.falling[0] >= 1) {
    s.falling.shift();
    s.landed += DROP;
    // Once the endpoint drop has landed, later drops must not turn a
    // clearing solution pink again, even when the tap is wide open.
    if (s.landed <= ENDPOINT || s.mixed >= ENDPOINT) s.blend = 0;
    s.ripple = 1;
  }
  // DesktopReceiverSwirl uses a 4 mm orbit, ramping up over 0.25 s.
  s.orbit = Math.min(1, Math.max(0, s.orbit + (s.swirling ? 4 : -6) * dt));
  if (s.orbit) s.phase = (s.phase + dt * 3 * Math.PI) % (Math.PI * 2);
  if (s.landed > s.mixed && s.swirling) {
    s.blend = Math.min(1, s.blend + dt / BLEND_SECONDS);
    if (s.blend >= 1) {
      s.mixed = s.landed;
      s.feedback = '';
    }
  }
}

export function pinkFraction(s) {
  if (s.mixed >= ENDPOINT) return 0;
  if (s.landed >= ENDPOINT) return 1 - s.blend;
  return s.mixed === ENDPOINT - DROP ? 0.64 : 1;
}

export function status(s) {
  if (s.result || s.feedback) return s.result || s.feedback;
  if (s.mixed >= ENDPOINT) return s.angle ? 'closeFirst' : 'ready';
  if (s.landed !== s.mixed && !s.swirling) return 'mixFirst';
  if (s.angle > 4) return 'fast';
  return s.angle ? 'flowing' : s.swirling ? 'stirring' : 'hint';
}
