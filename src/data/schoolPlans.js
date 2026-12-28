const pounds = amount => '£' + amount.toLocaleString('en-GB', {
  minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2
});

function amount(net) {
  return { net, price: pounds(net), gross: pounds(net * 120 / 100) };
}

function point(count, net, annual) {
  const credit = net / 2;
  return { count, ...amount(net), unit: pounds(net / count), annual: amount(annual),
    credit: pounds(credit), due: amount(annual - credit) };
}

export const tiers = [point(30, 600, 750), point(100, 1000, 1250), point(300, 1500, 1875)];

export function validCount(value) {
  return /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value));
}

// Round the estimate once to whole pounds before illustrating VAT on that figure.
export function estimateFor(value) {
  if (!validCount(value)) return undefined;
  const n = Number(value);
  const index = tiers.findIndex(t => t.count >= n);
  if (index < 0) return undefined;
  if (!index) return point(n, tiers[0].net, tiers[0].annual.net);
  const a = tiers[index - 1];
  const b = tiers[index];
  const share = (n - a.count) / (b.count - a.count);
  const interpolate = (low, high) => Math.round(low + share * (high - low));
  return point(n, interpolate(a.net, b.net), interpolate(a.annual.net, b.annual.net));
}

export const subjects = {
  biology: ['microscopy'],
  chemistry: ['titration'],
  physics: ['circuits', 'water-displacement']
};
export const devices = ['desktop', 'vr', 'mixed', 'unsure'];
export const goals = ['technique', 'predict', 'evidence'];
