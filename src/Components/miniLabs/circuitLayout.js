// Fixed orthographic frame. The accessible buttons, wire curves and 3D
// hardware share these positions even when the lab shrinks to phone size.
export const pins = [
  [409, 307], [515, 307], [90, 530], [342, 530], [618, 530], [870, 530],
  [398, 626], [562, 626],
];
export const at = ([x, y]) => ({ left: x / 9.6 + '%', top: y / 7.2 + '%' });
export const knob = [550, 173];
export const lever = [480, 580];

export function cable(a, b) {
  if (a > b) return cable(b, a);
  const p = pins[a], q = pins[b];
  let u, v;
  if (a < 2 && b >= 2) {
    // Route leads to the outside terminals around the lamp glass.
    const side = b === 2 ? -1 : b === 5 ? 1 : 0;
    const edge = side < 0 ? 15 : 945;
    u = [p[0] + side * 156, p[1] + (side ? -150 : 132)];
    v = [side ? edge : q[0], side ? 36 : p[1] + 95];
  } else if (a < 6 && b >= 6) {
    // Reach the switch terminals from the front without crossing the
    // lever or the voltage labels below the lamps.
    const outside = a === 2 || a === 5;
    u = [p[0], outside ? 733 : 659];
    v = [q[0], outside ? 739 : 701];
  } else {
    const sag = a >= 6 ? 92 : a < 2 ? 103 : a === 2 || b === 5 ? 182 : -91;
    u = [p[0] - (b < 6 ? 12 : 0), p[1] + sag];
    v = [q[0] + (b < 6 ? 12 : 0), q[1] + sag];
  }
  return [p, u, v, q];
}
export const pathData = ([p, u, v, q]) => 'M' + p + ' C' + u + ' ' + v + ' ' + q;
export const insulation = (a, b) => a === 0 || b === 0 ? '#dc2643' :
  a === 1 || b === 1 ? '#232f56' : '#018678';
