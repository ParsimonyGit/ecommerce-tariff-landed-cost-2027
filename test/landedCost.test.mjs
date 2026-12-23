import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculateLandedCost } from "../src/landedCost.mjs";

test("calculates China Section 301 stacked landed cost accurately", () => {
  const res = calculateLandedCost({
    units: 2000,
    fobUnitUsd: 4.5,
    mfnDutyPct: 2.5,
    section301Pct: 25,
    freightUsd: 3200,
    brokerageAndPortFeesUsd: 950,
    retailPriceUsd: 29.99,
  });
  assert.equal(res.effectiveDutyPct, 27.5);
  assert.equal(res.fobTotalUsd, 9000);
  assert.equal(res.dutiesUsd, 2475);
  assert.equal(res.totalLandedUsd, 15625);
  assert.equal(res.landedPerUnitUsd, 7.81);
});

test("dataset JSON contains 58 valid categories", () => {
  const json = JSON.parse(readFileSync(new URL("../data/tariffs-2027.json", import.meta.url), "utf8"));
  assert.equal(json.categories.length, 58);
  assert.ok(json.categories.every((c) => c.hts_heading && c.live_guide_url.startsWith("https://sourcinggoat.com/tariffs/")));
});
