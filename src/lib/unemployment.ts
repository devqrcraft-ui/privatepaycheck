export const TX_WBA = {
  min: 76,
  max: 619,
  effective: 'October 4, 2026',
  source: 'https://www.twc.texas.gov/programs/unemployment-benefits/eligibility-benefit-amounts',
  verifiedOn: 'November 30, 2026',
} as const;

export function estimateIllustrativeWeeklyAmount(
  highestQuarterWages: number,
  divisor: number,
  bounds?: { min: number; max: number },
): number {
  if (!Number.isFinite(highestQuarterWages) || highestQuarterWages <= 0) {
    throw new RangeError('Highest-quarter wages must be a positive finite number.');
  }
  if (!Number.isFinite(divisor) || divisor <= 0) {
    throw new RangeError('The illustrative divisor must be a positive finite number.');
  }

  if (bounds) {
    const rounded = Math.round(highestQuarterWages / divisor);
    return Math.min(bounds.max, Math.max(bounds.min, rounded));
  }
  return Math.floor(highestQuarterWages / divisor);
}
