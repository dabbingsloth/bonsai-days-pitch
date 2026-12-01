/* Bonsai Days pitch: all slide copy, layouts and speaker notes.
   Every slide uses the game's woodblock-print style. The detail lives in the speaker notes (press N)
   and the sources page (press F), so the slides stay short. Elements with data-beat="n" appear on
   the nth press of the arrow key. */
(function () {
  const P = (window.PITCH = window.PITCH || {});
  const { bonsai, stat, cartouche } = P.UI;
  const M = P.MODEL;
  const y3 = M.rows[2];
  const somShare = ((y3.gross / 520e6) * 100).toFixed(2);
  const TEAM = 'Alexis, Brian, Elizabeth, Grace, Mikayla and Oli';

  const SLIDES = [
    // 1 ---------------------------------------------------------------------------------
    {
      season: 'spring', facts: ['game'],
      html: () => `<div class="full-art"><svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${window.BD.art.title()}</svg></div>
        <div class="title-block">${cartouche('盆栽の日々', 'Bonsai Days')}
          <div class="title-text"><h1>Bonsai Days</h1><p class="byline">${TEAM}</p></div></div>`,
      notes: 'Hi, we\'re Alexis, Brian, Elizabeth, Grace, Mikayla and Oli. Bonsai Days is a short web game about patience. You visit Haruki-sensei, an old bonsai keeper in Ōmiya, and over fifteen days you water, prune and shape a tree on his windowsill while he and his granddaughter tell you the history of bonsai. It already works, and today we\'re asking for the money to launch it.',
    },
    // 2 ---------------------------------------------------------------------------------
    {
      season: 'spring', facts: ['game'],
      html: () => `<h2>A real bonsai takes years of care</h2>
        <div class="compare">
          <div class="side real"><h3>A real bonsai</h3>
            <dl><dt>Time</dt><dd>Years</dd><dt>Space</dt><dd>Outdoors</dd><dt>Cost</dt><dd>Tree, tools, soil</dd><dt>Risk</dt><dd>It can die</dd></dl></div>
          <div class="arrow" aria-hidden="true"><svg viewBox="0 0 120 40"><path d="M4 20H108M92 6L112 20L92 34" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
          <div class="side game"><h3>Bonsai Days</h3>
            <dl><dt>Time</dt><dd>20 minutes</dd><dt>Space</dt><dd>A phone</dd><dt>Cost</dt><dd>$10</dd><dt>Risk</dt><dd>Safe to fail</dd></dl></div>
        </div>`,
      notes: 'Here\'s the problem. A real bonsai takes years of daily care, outdoor space, and money for tools and soil, and the tree can still die. So most people who love bonsai only ever look at one. Our question was whether a game could carry the same feeling of care and dedication, in about twenty minutes, on a phone, where failing is safe.',
    },
    // 3 ---------------------------------------------------------------------------------
    {
      season: 'spring', facts: ['game'], beats: 3,
      html: () => `<h2>Vision: anyone can grow a bonsai in one evening</h2>
        <div class="branch">
          <svg class="branch-line" viewBox="0 0 1300 240" preserveAspectRatio="none" aria-hidden="true"><path d="M10 200 C 260 190 330 120 470 120 S 760 150 860 90 S 1150 40 1290 30" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/></svg>
          <div class="node n1" data-beat="1"><span class="when">Now</span><h3>Free prototype</h3></div>
          <div class="node n2" data-beat="2"><span class="when">Year 1</span><h3>$10 on Steam and phones</h3></div>
          <div class="node n3" data-beat="3"><span class="when">Years 2 and 3</span><h3>$2 to $5 add-ons</h3></div>
        </div>`,
      notes: 'Our vision is that anyone can grow a bonsai and learn where it comes from, in one evening. The strategy has three steps. Today there\'s a working prototype on the web, with fifteen days, three trees, three art styles and a pot studio. In year one it launches as a ten-dollar game on Steam, iPhone and Android, with chapter one free as a demo. Then add-ons from two to five dollars bring new trees, glazes and seasons.',
    },
    // 4 ---------------------------------------------------------------------------------
    {
      season: 'spring', facts: ['sago'],
      html: () => `<h2>Our customer: cozy gamers who love plants</h2>
        <div class="profile">
          <div class="profile-stats">${stat('44%', 'of US gamers play cozy games to relax')}${stat('41%', 'play to escape stress')}</div>
          <div class="circle-wrap">
            <svg class="profile-circle" viewBox="0 0 540 540" aria-hidden="true"><circle cx="270" cy="270" r="262" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/>
              <path d="M270 270V8M270 270L497 401M270 270L43 401" stroke="var(--ink)" stroke-width="3"/></svg>
            <div class="seg jobs"><h3>Jobs</h3><p>Unwind</p><p>Learn something real</p></div>
            <div class="seg gains"><h3>Gains</h3><p>Calm progress</p><p>A finished tree</p></div>
            <div class="seg pains"><h3>Pains</h3><p>No space or time</p><p>Afraid to kill a tree</p></div>
          </div>
        </div>`,
      notes: 'Our customer is a cozy-game player who loves plants and Japanese culture but doesn\'t have the time, space or confidence for a real tree. They play to unwind: in a 2025 Sago survey, 44 percent of US gamers said they play cozy games to relax, and 41 percent to escape daily stress. Their job is to unwind and learn something real. Their pains are space, time and the fear of killing a plant, and they want calm progress and a finished tree.',
    },
    // 5 ---------------------------------------------------------------------------------
    {
      season: 'summer', facts: ['game'],
      html: () => `<h2>Value: real bonsai care, without the years or the risk</h2>
        <div class="vmap">
          <div class="vsquare">
            <div class="vcell prod"><h3>Products</h3><p>Story game</p><p>Pot studio</p></div>
            <div class="vcell relief"><h3>Pain relievers</h3><p>20 minutes</p><p>Safe to fail</p></div>
            <div class="vcell gain"><h3>Gain creators</h3><p>Art that changes</p><p>Real history</p></div>
          </div>
          <svg class="fit" viewBox="0 0 160 300" aria-hidden="true"><path d="M10 70H150M10 150H150M10 230H150" stroke="var(--ink)" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/><path d="M134 58L152 70L134 82M134 138L152 150L134 162M134 218L152 230L134 242" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/></svg>
          <div class="vcircle"><svg viewBox="0 0 300 300" aria-hidden="true"><circle cx="150" cy="150" r="140" fill="var(--tone)" stroke="var(--ink)" stroke-width="3"/><path d="M150 150V10M150 150L271 220M150 150L29 220" stroke="var(--ink)" stroke-width="3"/></svg>
            <span class="c1">Jobs</span><span class="c2">Pains</span><span class="c3">Gains</span></div>
        </div>`,
      notes: 'Here\'s how the game fits that customer. Our products are a fifteen-day story game and a pot studio where you design your own pot. They relieve the pains: you finish in about twenty minutes, and with no real tree at risk you can always try again, with no timers or stat meters. And they create gains: the art changes from woodblock to manga to light as your tree grows, and the characters teach the real history.',
    },
    // 6 ---------------------------------------------------------------------------------
    {
      season: 'summer', facts: ['game'], noMotif: true,
      html: () => `<h2>One tree, fifteen days, three art styles</h2>
        <div class="panels">
          <figure class="panel p1">${bonsai(0.25, 1, 'spring')}<figcaption>Woodblock</figcaption></figure>
          <figure class="panel p2">${bonsai(0.6, 2, 'summer')}<figcaption>Manga</figcaption></figure>
          <figure class="panel p3">${bonsai(1, 3, 'autumn')}<figcaption>Light</figcaption></figure>
        </div>
        <p class="uvp">Bonsai care and its history, in one evening</p>`,
      notes: 'The solution is the game itself. Each day is a short story scene, then one hands-on moment: watering, pruning, or a design choice. The art style changes with the history being told: woodblock prints for the Edo period, manga for the twentieth century, and light for bonsai today. Our unique value: unlike other bonsai games, it teaches the history along with the care, and you can finish it in one evening.',
    },
    // 7 ---------------------------------------------------------------------------------
    {
      season: 'summer', facts: ['cozyGlobal', 'cozyNA', 'som'], beats: 3,
      html: () => `<h2>Market: cozy games are worth $1 billion a year</h2>
        <div class="tam">
          <svg class="rings" viewBox="0 0 640 640" aria-hidden="true">
            <circle data-beat="1" cx="320" cy="320" r="310" fill="var(--tone-light)" stroke="var(--ink)" stroke-width="3"/>
            <circle data-beat="2" cx="320" cy="400" r="200" fill="var(--tone)" stroke="var(--ink)" stroke-width="3"/>
            <circle data-beat="3" cx="320" cy="545" r="55" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/>
          </svg>
          <div class="tam-key">
            <div data-beat="1">${stat('$1.04B', 'TAM: cozy games worldwide')}</div>
            <div data-beat="2">${stat('$520M', 'SAM: North America')}</div>
            <div data-beat="3">${stat(M.money(y3.gross), `SOM: our year 3, ${somShare}% of SAM`)}</div>
          </div>
        </div>`,
      notes: 'Our total market is cozy games: about one billion dollars of spending worldwide in 2025, according to Intel Market Research. Our serviceable market is North America, where we launch first, at about 520 million. Our obtainable market is what our model reaches by year three: 280 thousand dollars, about five hundredths of a percent of North America. Research firms disagree on this market\'s size, so we kept our share small.',
    },
    // 8 ---------------------------------------------------------------------------------
    {
      season: 'summer', facts: ['treeBonsai', 'viridi', 'botany', 'stardew', 'unpacking'],
      html: () => {
        const pts = [
          ['A real bonsai', 0.93, 0.3, 'left'],
          ['Tree.Bonsai', 0.7, 0.1, ''],
          ['Viridi', 0.42, 0.18, ''],
          ['Stardew Valley', 0.34, 0.56, ''],
          ['Botany Manor', 0.22, 0.73, ''],
          ['Unpacking', 0.06, 0.88, ''],
        ];
        const dot = ([name, x, y, side]) => `<div class="pt ${side}" style="left:${x * 100}%;bottom:${y * 100}%"><i></i><div class="lbl"><b>${name}</b></div></div>`;
        return `<h2>No other game teaches bonsai care and its history</h2>
          <div class="map">
            <div class="plot">${pts.map(dot).join('')}
              <div class="pt us left" style="left:86%;bottom:84%"><i></i><div class="lbl"><b>Bonsai Days</b></div></div>
              <span class="ax x">Real plant care</span><span class="ax y">Story and culture</span></div>
          </div>`;
      },
      notes: 'Here\'s the competition, placed by our own judgment. Bonsai simulators like Tree.Bonsai teach pruning but have no story. Viridi is a free plant game that sells seedlings. Story games like Botany Manor and Unpacking have no real plant care. Stardew Valley and Unpacking prove people pay for calm games: over 41 million and over 1 million copies. Bonsai Days is the only one in the top-right corner.',
    },
    // 9 ---------------------------------------------------------------------------------
    {
      season: 'autumn', facts: ['steamCut', 'game'],
      html: () => `<h2>Business model: buy once, add on later</h2>
        <div class="bmc">
          <div class="b kp"><h3>Key partners</h3><p>App stores</p><p>Streamers</p><p>Bonsai clubs</p></div>
          <div class="b ka"><h3>Key activities</h3><p>Development</p><p>Art and story</p></div>
          <div class="b kr"><h3>Key resources</h3><p>Art engine</p><p>History research</p></div>
          <div class="b vp"><h3>Value proposition</h3><p>Real bonsai care and history in 20 minutes</p></div>
          <div class="b cr"><h3>Customer relationships</h3><p>Buy once, no ads</p></div>
          <div class="b ch"><h3>Channels</h3><p>Steam, App Store, Google Play</p><p>Free web demo</p></div>
          <div class="b cs"><h3>Customer segments</h3><p>Cozy gamers</p><p>Plant fans</p><p>Japan fans</p></div>
          <div class="b co"><h3>Costs</h3><p>Development, art, marketing, 30% store fees</p></div>
          <div class="b rs"><h3>Revenue</h3><p>$10 game, $2 to $5 add-ons</p></div>
        </div>`,
      notes: 'This is our business model canvas. Players buy the game once for ten dollars, with no ads, and can buy add-ons from two to five dollars: new trees, pot glazes and seasonal chapters. We sell through Steam, the App Store and Google Play, with chapter one free on the web as a demo, and we reach players through cozy-game streamers and bonsai clubs. Our biggest costs are development, art, marketing and the stores\' thirty percent cut.',
    },
    // 10 --------------------------------------------------------------------------------
    {
      season: 'autumn', facts: ['storeFees'],
      html: () => {
        const uses = [['Development and ports', 40000], ['Marketing', 20000], ['Art, music and sound', 15000], ['Add-on packs', 10000], ['Playtesting and translation', 10000], ['Legal and store fees', 5000]];
        const bar = ([label, amt], i) => `<div class="use" style="--w:${amt / 400}%"><b>${M.money(amt)}</b><div class="use-bar"><i style="animation-delay:${i * 0.12}s"></i></div><span>${label}</span></div>`;
        return `<h2>Use of funds: $100,000 to launch in 12 months</h2>
          <div class="uses">${uses.map(bar).join('')}</div>`;
      },
      notes: 'We\'re asking for one hundred thousand dollars. Forty thousand goes to development and porting the game to Steam and phones. Twenty thousand is marketing: a trailer, festivals and creators. Fifteen thousand is art, music and sound, ten is two add-on packs ready at launch, ten is playtesting and translation, and five is legal and store fees. Our milestones: a Steam page and free demo by month six, a Steam Next Fest by month nine, and launch by month twelve.',
    },
    // 11 --------------------------------------------------------------------------------
    {
      season: 'autumn', facts: ['model', 'steamCut', 'appleCut', 'boxleiter', 'treeBonsai', 'botany'],
      html: () => {
        const r = M.rows;
        const line = (label, fn, cls) => `<tr class="${cls || ''}"><th>${label}</th>${r.map((y) => `<td>${fn(y)}</td>`).join('')}</tr>`;
        return `<h2>Pro forma: profitable from year 2</h2>
          <div class="proforma">
            <table class="pf"><thead><tr><th></th><th>Year 1</th><th>Year 2</th><th>Year 3</th></tr></thead><tbody>
              ${line('Copies sold', (y) => y.units.toLocaleString('en-US'))}
              ${line('Sales', (y) => M.money(y.gross))}
              ${line('Store fees', (y) => M.money(-y.fees))}
              ${line('Costs', (y) => M.money(-y.costs))}
              ${line('Profit', (y) => M.money(y.profit), 'total')}
            </tbody></table>
            <ul class="assume"><li>$8 average price</li><li>1 in 4 buy an add-on</li><li>30% store fee</li></ul>
          </div>`;
      },
      notes: 'Here\'s our three-year pro forma. We assume fifteen thousand copies in year one, rising to thirty thousand, at an average of eight dollars after discounts, and that one in four new buyers buys an add-on. After the stores\' thirty percent, year one roughly breaks even on the raise, year two makes about 39 thousand dollars and year three about 56 thousand. Fifteen thousand copies sits between Tree.Bonsai and Botany Manor, estimated from their Steam reviews.',
    },
    // 12 --------------------------------------------------------------------------------
    {
      season: 'autumn', facts: ['game'], finale: true,
      html: () => `<div class="finale">
          <div class="finale-text"><h2>We're asking for $100,000</h2>
            <p class="play">Play it at <b>dabbingsloth.github.io/bonsai-days</b></p>
            <p class="byline">${TEAM}</p></div>
          <div class="finale-tree">${bonsai(1, 1, 'autumn', 'big')}</div>
        </div>`,
      notes: 'So that\'s Bonsai Days: real bonsai care and its history, in a game you finish in an evening. With one hundred thousand dollars it launches on Steam and phones in twelve months. The tree you\'ve watched grow through this deck is drawn by the game itself, and you can play the prototype today. Thank you.',
    },
  ];

  // the motif grows a little on every slide, like the 15 days of the game
  SLIDES.forEach((s, i) => { s.era = 1; s.g = 0.04 + (i / (SLIDES.length - 1)) * 0.96; });

  P.SLIDES = SLIDES;
})();
