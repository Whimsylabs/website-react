// Terminals +, −, A1, A2, B1, B2, S1, S2. Only the two bulbs have
// resistance. Merge ideal conductors before tracing paths through the lamps.
export const terminals = ['+', '−', 'A1', 'A2', 'B1', 'B2', 'S1', 'S2'];
export const guides = {
  series: [[0, 2], [3, 4], [5, 1]],
  parallel: [[0, 2], [3, 1], [0, 4], [5, 1]],
};
export const initial = () => ({
  wires: [], volts: 3, closed: false, removed: false,
});
export const clampVoltage = v => Math.max(0, Math.min(6, Math.round(v * 2) / 2));
export const linkId = (a, b) => Math.min(a, b) * terminals.length + Math.max(a, b);

export function connect(wires, a, b) {
  if (a === b) return wires;
  const id = linkId(a, b);
  const index = wires.findIndex(pair => linkId(...pair) === id);
  return index < 0 ? [...wires, [a, b]] : wires.filter((_, i) => i !== index);
}

function trace({ wires, closed, removed }) {
  const nodes = terminals.map((_, i) => i);
  function join(a, b) {
    const from = nodes[b];
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i] === from) nodes[i] = nodes[a];
    }
  }
  wires.forEach(([a, b]) => join(a, b));
  if (closed) join(6, 7);
  const [plus, minus, a, b, c, d] = nodes;
  if (plus === minus) return 'short';
  const spans = (x, y) => (x === plus && y === minus) || (x === minus && y === plus);
  const directA = !removed && spans(a, b);
  const directB = spans(c, d);
  if (directA && directB) return 'parallel';
  if (directA || directB) return directA ? 'onlyA' : 'onlyB';
  // With two equal loads, the only remaining complete path has one
  // internal junction. The two lamps may be wired in either direction.
  if (!removed && ((a === c && spans(b, d)) || (a === d && spans(b, c)) ||
    (b === c && spans(a, d)) || (b === d && spans(a, c)))) return 'series';
  return 'open';
}

export function measure(state) {
  const kind = trace(state);
  const { volts, removed, closed } = state;
  const pair = kind === 'parallel' || kind === 'series';
  const v = kind === 'series' ? volts / 2 : volts;
  const a = pair || kind === 'onlyA' ? v : 0;
  const b = pair || kind === 'onlyB' ? v : 0;
  const original = removed && trace({ ...state, removed: false });
  const switched = !closed && trace({ ...state, closed: true });
  let hint = kind;
  if (kind === 'short') hint = 'short';
  else if (!volts) hint = 'zero';
  else if (original === 'series') hint = 'dark';
  else if (original === 'parallel') hint = 'lit';
  else if (removed) hint = 'replace';
  else if (kind === 'open' && switched && !['open', 'short'].includes(switched)) hint = 'closeSwitch';
  else if (!state.wires.length) hint = 'start';
  // Identical fixed 10 ohm loads, ideal source with short protection.
  const amps = kind === 'series' ? a / 10 : (a + b) / 10;
  return { kind, a, b, amps, hint, solved: pair && volts > 0 };
}
