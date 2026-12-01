/* Bonsai Days pitch: the pro forma. It follows the team's pro forma sheet ("PM final project pro forma"):
   the same monthly sales pattern, growth rates, refunds, costs and tax. The difference is pricing:
   a $10 game with $2 to $5 add-ons instead of a $30 game and a $10 soundtrack. Because each copy
   earns a third as much, launch-month copies go from 1,000 to 3,000. All inputs are team estimates. */
(function () {
  const P = (window.PITCH = window.PITCH || {});

  const INPUTS = {
    gamePrice: 10,
    addOnPrice: 3.5, // the middle of the $2 to $5 range
    addOnRate: [0.15, 0.18, 0.2, 0.22], // add-ons bought per copy sold (the sheet's soundtrack rates)
    launchMonthCopies: 3000,
    monthlyMultiplier: [1, 0.9, 0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 0.9, 0.8, 0.8, 0.95], // each month vs the month before
    salesGrowth: [0, 0.3, 0.5, 0.6],
    refundRate: 0.05,
    storeShare: 0.3, // publisher or store share of all sales
    storeMonthlyFee: 100,
    royaltyRate: 0.05, // engine royalty on lifetime gross above $1M
    royaltyThreshold: 1e6,
    taxRate: 0.21,
    // yearly costs in year 1 and their growth in years 2, 3 and 4
    costs: {
      support: [1440, [0.1, 0.15, 0.2]],
      hosting: [360, [0.05, 0.05, 0.05]],
      marketing: [12000, [0.15, 0.1, 0.1]],
      events: [2400, [0.1, 0.05, 0.05]],
      developer: [102000, [0.05, 0.05, 0.05]],
      admin: [60000, [0.04, 0.04, 0.04]],
      rent: [36000, [0.03, 0.03, 0.03]],
    },
    depreciation: 2500,
  };

  function grow([start, rates]) {
    const out = [start];
    rates.forEach((r) => out.push(out[out.length - 1] * (1 + r)));
    return out;
  }

  function firstYearCopies() {
    let month = INPUTS.launchMonthCopies, total = 0;
    INPUTS.monthlyMultiplier.forEach((m, i) => {
      if (i) month *= m;
      total += month;
    });
    return total;
  }

  function build() {
    const c = Object.fromEntries(Object.entries(INPUTS.costs).map(([k, v]) => [k, grow(v)]));
    const rows = [];
    let copies = firstYearCopies();
    let lifetimeGross = 0;
    INPUTS.salesGrowth.forEach((g, y) => {
      copies *= 1 + g;
      const gameSales = copies * INPUTS.gamePrice;
      const addOnSales = copies * INPUTS.addOnRate[y] * INPUTS.addOnPrice;
      const gross = gameSales + addOnSales;
      const revenue = gross * (1 - INPUTS.refundRate);
      const before = lifetimeGross;
      lifetimeGross += gross;
      const royalties = INPUTS.royaltyRate * Math.max(0, lifetimeGross - Math.max(before, INPUTS.royaltyThreshold));
      const cogs = gross * INPUTS.storeShare + INPUTS.storeMonthlyFee * 12 + c.support[y] + c.hosting[y] + royalties;
      const opex = c.marketing[y] + c.events[y] + c.developer[y] + c.admin[y] + c.rent[y] + INPUTS.depreciation;
      const ebit = revenue - cogs - opex;
      const net = ebit > 0 ? ebit * (1 - INPUTS.taxRate) : ebit;
      rows.push({ year: y + 1, copies, gameSales, addOnSales, revenue, gross: revenue, cogs, opex, ebit, net });
    });
    return rows;
  }

  const money = (n) => {
    const a = Math.abs(n), s = n < 0 ? '-' : '';
    if (a >= 1e6) return `${s}$${(a / 1e6).toFixed(1)}M`;
    if (a >= 1e3) return `${s}$${Math.round(a / 1e3)}K`;
    return `${s}$${Math.round(a)}`;
  };
  const exact = (n) => (n < 0 ? '-' : '') + '$' + Math.round(Math.abs(n)).toLocaleString('en-US');

  P.MODEL = { INPUTS, rows: build(), money, exact };
})();
