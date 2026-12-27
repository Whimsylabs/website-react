// 25 mL of 0.100 M NaOH, 20 drops per mL of HCl.
export const equivalence = concentration => Math.round(25 * 0.1 * 20 / concentration);

export function reading(drops, concentration) {
  const volume = drops / 20;
  const excess = (volume * concentration - 2.5) / (25 + volume);
  // Electroneutrality and Kw at 25 °C. Solve for the more abundant ion
  // to avoid subtracting nearly identical floating-point values.
  const major = (Math.abs(excess) + Math.sqrt(excess * excess + 4e-14)) / 2;
  return excess >= 0 ? -Math.log10(major) : 14 + Math.log10(major);
}
