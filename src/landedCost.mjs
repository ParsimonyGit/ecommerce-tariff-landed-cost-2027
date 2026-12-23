/**
 * Zero-dependency US Import Landed-Cost & Tariff Calculator (2027)
 * Interactive web tool: https://sourcinggoat.com/landed-cost-calculator/
 * Full 58-category benchmark: https://sourcinggoat.com/2027-tariff-index/
 */

export function calculateLandedCost({
  units = 2000,
  fobUnitUsd,
  mfnDutyPct = 0,
  section301Pct = 0,
  freightUsd = 0,
  brokerageAndPortFeesUsd = 950,
  retailPriceUsd = 0,
}) {
  const qty = Math.max(1, Number(units));
  const fobTotalUsd = qty * Number(fobUnitUsd);
  const effectiveDutyPct = Number(mfnDutyPct) + Number(section301Pct);
  const dutiesUsd = fobTotalUsd * (effectiveDutyPct / 100);
  const logisticsUsd = Number(freightUsd) + Number(brokerageAndPortFeesUsd);
  const totalLandedUsd = fobTotalUsd + dutiesUsd + logisticsUsd;
  const landedPerUnitUsd = totalLandedUsd / qty;
  const landedPctOfRetail = retailPriceUsd > 0 ? (landedPerUnitUsd / retailPriceUsd) * 100 : null;
  const grossMarginPct = landedPctOfRetail !== null ? Math.max(0, 100 - landedPctOfRetail) : null;

  return {
    units: qty,
    effectiveDutyPct: +effectiveDutyPct.toFixed(2),
    fobTotalUsd: +fobTotalUsd.toFixed(2),
    dutiesUsd: +dutiesUsd.toFixed(2),
    logisticsUsd: +logisticsUsd.toFixed(2),
    totalLandedUsd: +totalLandedUsd.toFixed(2),
    landedPerUnitUsd: +landedPerUnitUsd.toFixed(2),
    landedPctOfRetail: landedPctOfRetail !== null ? +landedPctOfRetail.toFixed(1) : null,
    grossMarginPct: grossMarginPct !== null ? +grossMarginPct.toFixed(1) : null,
  };
}
