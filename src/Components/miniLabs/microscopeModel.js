export const objectives = [2, 4, 10];
export const samples = ['onion', 'potato'];
export const layers = ['bot', 'mid', 'top'];
export const clamp = (number, min, max) => Math.max(min, Math.min(max, number));
export const artwork = (sample, layer) => '/labs/microscopy/' + samples[sample] + '-' + layer + '.webp';

// Dial travel is relative. These are focus positions for the prepared artwork,
// not measurements of cell thickness or a calibrated microscope scale.
export const controls = {
  coarse: { min: 0, max: 100, step: 2 },
  fine: { min: -50, max: 50, step: 1 },
  light: { min: 0, max: 100, step: 1 },
};

export function prepare() {
  return { coarse: 42, fine: 0, light: 65, sample: 0, lens: 0, x: 0, y: 0, saved: [false, false] };
}

export function dial(name, value) {
  const { min, max, step } = controls[name];
  return clamp(Math.round(value / step) * step, min, max);
}

export const magnification = lens => 1.25 * objectives[lens] / objectives[0];

export function moveStage({ lens }, x, y) {
  const limit = 0.5 - 0.5 / magnification(lens);
  return { x: clamp(x, -limit, limit), y: clamp(y, -limit, limit) };
}

export const focusPlane = sample => [59.2, 37.1][sample];

export function optics(state) {
  const { coarse, fine, light, sample, lens } = state;
  const level = coarse + fine / 10;
  const error = focusPlane(sample) - level;
  const distance = Math.abs(error);
  const depth = [1.85, 1, 0.62][lens];
  // Blur in the specimen plane. Magnifying also magnifies the blur. Keep
  // enough outline at low power to tell which way the focus is changing.
  const blur = offset => {
    const miss = Math.max(0, Math.abs(error + offset) - depth * 0.24);
    return 1.65 * (1 - Math.exp(-0.117 * miss / depth));
  };
  const beyondFine = Math.abs(error + fine / 10) > controls.fine.max / 10;
  let hint;
  if (light < 28) hint = 'dark';
  else if (light > 92) hint = 'bright';
  else if (distance > 3.5 || beyondFine) hint = error > 0 ? 'coarseUp' : 'coarseDown';
  else if (distance > depth * 0.55) hint = error > 0 ? 'fineUp' : 'fineDown';
  else hint = lens === 0 ? 'zoomIn' : 'sharp';
  return { hint, ready: hint === 'sharp', blur: [blur(-5), blur(0), blur(7)], level };
}

export function record(state) {
  if (!optics(state).ready || state.saved[state.sample]) return state;
  const { sample, coarse, fine, light, lens, x, y } = state;
  const view = { sample, coarse, fine, light, lens, x, y };
  return { ...state, saved: state.saved.map((previous, i) => sample === i ? view : previous) };
}
