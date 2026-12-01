/* Bonsai Days pitch: the pro forma. These are the annual totals from the team's pro forma sheet
   ("PM final project pro forma"), which labels the four years 2025 to 2028. The deck calls them
   years 1 to 4 after launch. All inputs are team estimates (see facts.js "model"). */
(function () {
  const P = (window.PITCH = window.PITCH || {});

  const INPUTS = {
    gamePrice: 30,
    soundtrackPrice: 10,
    launchMonthCopies: 1000,
    soundtrackRate: [0.15, 0.18, 0.2, 0.22], // share of buyers who also buy the soundtrack
    refundRate: 0.05,
    publisherShare: 0.3, // of base game sales, plus $100 a month
    gameSalesGrowth: [null, 0.3, 0.5, 0.6],
    taxRate: 0.21,
  };

  // revenue is after refunds; cogs is the publisher share, support, hosting and engine royalties;
  // opex is marketing, events, developer and admin pay, rent and depreciation
  const SHEET = [
    { revenue: 224405.66, cogs: 70490.43, ebit: -60984.77, net: -60984.77 },
    { revenue: 294505.7, cogs: 90899.55, ebit: -21913.85, net: -21913.85 },
    { revenue: 444536.91, cogs: 135732.62, ebit: 72808.89, net: 57519.02 },
    { revenue: 715704.42, cogs: 252041.43, ebit: 216646.63, net: 171150.84 },
  ];

  const rows = SHEET.map((y, i) => ({
    year: i + 1,
    ...y,
    gross: y.revenue,
    opex: y.revenue - y.cogs - y.ebit,
  }));

  const money = (n) => {
    const a = Math.abs(n), s = n < 0 ? '-' : '';
    if (a >= 1e6) return `${s}$${(a / 1e6).toFixed(1)}M`;
    if (a >= 1e3) return `${s}$${Math.round(a / 1e3)}K`;
    return `${s}$${Math.round(a)}`;
  };
  const exact = (n) => (n < 0 ? '-' : '') + '$' + Math.round(Math.abs(n)).toLocaleString('en-US');

  P.MODEL = { INPUTS, rows, money, exact };
})();
