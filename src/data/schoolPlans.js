export const tiers = [
  { count: 30, price: '£600', unit: '£20', gross: '£720' },
  { count: 100, price: '£1,000', unit: '£10', gross: '£1,200' },
  { count: 300, price: '£1,500', unit: '£5', gross: '£1,800' }
];

export function validCount(value) {
  return /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value));
}

export function packageFor(value) {
  return validCount(value) ? tiers.find(t => t.count >= Number(value)) : undefined;
}

export const subjects = {
  biology: ['microscopy'],
  chemistry: ['titration'],
  physics: ['circuits', 'water-displacement']
};
export const devices = ['desktop', 'vr', 'mixed', 'unsure'];
export const goals = ['technique', 'predict', 'evidence'];
