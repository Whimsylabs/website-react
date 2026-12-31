const pounds = amount => '£' + amount.toLocaleString('en-GB', {
  minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2
});

function amount(net) {
  return { net, price: pounds(net), gross: pounds(net * 120 / 100) };
}

function point(count, net, annual, complete) {
  const item = { count, annual: amount(annual), complete: amount(complete) };
  if (net == null) return item;
  const credit = net / 2;
  return { ...item, ...amount(net), unit: pounds(net / count), credit: pounds(credit),
    due: amount(annual - credit), completeDue: amount(complete - credit) };
}

export const annualTiers = [
  point(30, 600, 750, 950),
  point(100, 1000, 1250, 1750),
  point(300, 1500, 2250, 3000),
  point(500, null, 3250, 4500),
  point(1000, null, 5500, 8000)
];
export const tiers = annualTiers.filter(t => t.net != null);
export const quotePlans = ['Core', 'Complete', 'Conversion', 'Early bird'];

export function validCount(value) {
  return /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value));
}

export function estimateFor(value, annual = false) {
  if (!validCount(value)) return undefined;
  const n = Number(value);
  const points = annual ? annualTiers : tiers;
  const index = points.findIndex(t => t.count >= n);
  if (index < 0) return undefined;
  const b = points[index];
  const a = points[Math.max(0, index - 1)];
  const share = index ? (n - a.count) / (b.count - a.count) : 0;
  const interpolate = (low, high) => Math.round(low + share * (high - low));
  return point(n, b.net == null ? null : interpolate(a.net, b.net),
    interpolate(a.annual.net, b.annual.net), interpolate(a.complete.net, b.complete.net));
}

export const subjects = {
  biology: ['microscopy'],
  chemistry: ['titration'],
  physics: ['circuits', 'water-displacement']
};
export const devices = ['desktop', 'vr', 'mixed', 'unsure'];
export const goals = ['technique', 'predict', 'evidence'];
