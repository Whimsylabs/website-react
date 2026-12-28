const pounds = amount => '£' + amount.toLocaleString('en-GB', {
  minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2
});

function point(count, net) {
  return { count, net, price: pounds(net), gross: pounds(net * 120 / 100), unit: pounds(net / count) };
}

export const tiers = [point(30, 600), point(100, 1000), point(300, 1500)];

export function validCount(value) {
  return /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value));
}

// Round the estimate once to whole pounds before illustrating VAT on that figure.
export function estimateFor(value) {
  if (!validCount(value)) return undefined;
  const n = Number(value);
  const index = tiers.findIndex(t => t.count >= n);
  if (index < 0) return undefined;
  if (!index) return point(n, tiers[0].net);
  const a = tiers[index - 1];
  const b = tiers[index];
  const share = (n - a.count) / (b.count - a.count);
  return point(n, Math.round(a.net + share * (b.net - a.net)));
}

export const subjects = {
  biology: ['microscopy'],
  chemistry: ['titration'],
  physics: ['circuits', 'water-displacement']
};
export const devices = ['desktop', 'vr', 'mixed', 'unsure'];
export const goals = ['technique', 'predict', 'evidence'];
