import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  TRY_MONTH_PRICE_USD,
  YEARLY_MONTHLY_EQUIVALENT_USD,
  YEARLY_PRICE_USD,
  formatUsd,
  pricingCopy,
} from "./pricing";

describe("pricing", () => {
  it("keeps the confirmed yearly and try-month figures", () => {
    assert.equal(YEARLY_PRICE_USD, 58.2);
    assert.equal(YEARLY_MONTHLY_EQUIVALENT_USD, 4.85);
    assert.equal(TRY_MONTH_PRICE_USD, 9.85);
    assert.equal(formatUsd(YEARLY_PRICE_USD), "$58.20");
    assert.match(pricingCopy.yearlyDetail, /Paid at once/);
    assert.match(pricingCopy.tryMonth, /\$9\.85/);
    assert.doesNotMatch(pricingCopy.yearlyDetail, /\$2\.50/);
  });
});
