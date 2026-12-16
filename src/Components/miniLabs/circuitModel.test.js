import { clampVoltage, connect, guides, initial, measure } from './circuitModel';

const read = (wires, changes) => measure({ ...initial(), wires, ...changes });

test('a lamp needs a return path and a nonzero supply to light', () => {
  expect(read([])).toMatchObject({ kind: 'open', a: 0, b: 0, amps: 0 });
  expect(read([[0, 2], [3, 4]])).toMatchObject({ kind: 'open', solved: false });
  expect(read([[0, 2], [1, 3]])).toMatchObject({ kind: 'onlyA', a: 3, b: 0, amps: 0.3 });
  expect(read(guides.parallel, { volts: 0 })).toMatchObject({ hint: 'zero', solved: false, amps: 0 });
  expect(clampVoltage(6.6)).toBe(6);
  expect(clampVoltage(-1)).toBe(0);
  expect(clampVoltage(3.3)).toBe(3.5);
});

test('either lamp can go first and either way round', () => {
  for (const [a, b, c, d] of [[2, 3, 4, 5], [5, 4, 2, 3]]) {
    for (const [x, y] of [[a, b], [b, a]]) {
      for (const [i, j] of [[c, d], [d, c]]) {
        expect(read([[1, j], [i, y], [x, 0]])).toMatchObject(
          { kind: 'series', solved: true, a: 1.5, b: 1.5, amps: 0.15 });
        expect(read([[0, x], [y, 1], [x, i], [j, y]])).toMatchObject(
          { kind: 'parallel', solved: true, a: 3, b: 3, amps: 0.6 });
      }
    }
  }
});

test('a shared switch and a branch switch control different loads', () => {
  const main = [[0, 6], [7, 2], [2, 4], [3, 1], [5, 1]];
  const branch = [[0, 6], [7, 2], [0, 4], [3, 1], [5, 1]];
  expect(read(main)).toMatchObject({ hint: 'closeSwitch', a: 0, b: 0 });
  expect(read(branch)).toMatchObject({ kind: 'onlyB', b: 3 });
  for (const wires of [main, branch]) {
    expect(read(wires, { closed: true, volts: 6 })).toMatchObject({ a: 6, b: 6, amps: 1.2 });
  }
});

test('lifting A opens only its own branch', () => {
  expect(read(guides.series, { removed: true })).toMatchObject({ kind: 'open', b: 0, hint: 'dark' });
  expect(read(guides.parallel, { removed: true })).toMatchObject({ kind: 'onlyB', b: 3, hint: 'lit' });
});

test('bypassing a lamp leaves the other one powered, shorting the supply trips protection', () => {
  expect(read([...guides.series, [2, 3]])).toMatchObject({ kind: 'onlyB', b: 3 });
  for (const wires of [[[0, 1]], [...guides.series, [2, 5]], [[2, 6], [7, 5], [1, 2], [5, 0]]]) {
    expect(read(wires, { closed: true })).toMatchObject({ kind: 'short', a: 0, b: 0, amps: 0, solved: false });
  }
});

test('connecting the same pair twice removes just that wire', () => {
  const links = [[0, 2], [0, 4]];
  expect(connect(links, 2, 0)).toEqual([[0, 4]]);
  expect(connect(links, 1, 1)).toBe(links);
  expect(connect(links, 4, 3)).toEqual([...links, [4, 3]]);
});
