/* Bonsai Days pitch: the pro forma model. Every slide number about sales or costs comes from here.
   All inputs are team estimates (see facts.js "model"). */
(function () {
  const P = (window.PITCH = window.PITCH || {});

  const INPUTS = {
    listPrice: 10, // one-time purchase
    avgPrice: 8, // what a copy brings in on average after launch and seasonal discounts
    units: [15000, 25000, 30000], // copies sold in years 1, 2 and 3
    addOnPrice: 3.5, // the middle of the $2 to $5 range
    attachNew: 0.25, // share of new buyers who buy one add-on in the year they buy the game
    attachReturning: 0.1, // share of earlier buyers who buy a new add-on each year
    storeFee: 0.3, // Steam's standard cut; Apple and Google take 15% from small developers
    costs: [
      { year: 1, total: 100000, note: 'The $100K raise (see use of funds)' },
      { year: 2, total: 120000, note: 'Founder pay $60K, contractors $30K, marketing $25K, tools $5K' },
      { year: 3, total: 140000, note: 'Founder pay $70K, contractors $35K, marketing $30K, tools $5K' },
    ],
  };

  function yearRow(i, earlierBuyers) {
    const units = INPUTS.units[i];
    const gameSales = units * INPUTS.avgPrice;
    const addOnBuyers = units * INPUTS.attachNew + earlierBuyers * INPUTS.attachReturning;
    const addOnSales = addOnBuyers * INPUTS.addOnPrice;
    const gross = gameSales + addOnSales;
    const fees = gross * INPUTS.storeFee;
    const net = gross - fees;
    const costs = INPUTS.costs[i].total;
    return { year: i + 1, units, gameSales, addOnSales, gross, fees, net, costs, profit: net - costs };
  }

  function build() {
    const rows = [];
    let earlier = 0;
    INPUTS.units.forEach((u, i) => {
      rows.push(yearRow(i, earlier));
      earlier += u;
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
