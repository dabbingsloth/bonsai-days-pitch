/* Bonsai Days pitch: all slide copy, layouts and speaker notes.
   Every slide uses the game's woodblock-print style. The detail lives in the speaker notes (press N)
   and the sources page (press F), so the slides stay short. Elements with data-beat="n" appear on
   the nth press of the arrow key. */
(function () {
  const P = (window.PITCH = window.PITCH || {});
  const { bonsai, stat, cartouche } = P.UI;
  const M = P.MODEL;
  const spoken = (n) => `${Math.round(n / 1000)} thousand dollars`;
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
      season: 'spring', facts: ['sago', 'steamCozy'],
      html: () => `<h2>Our players: cozy gamers who want a stress-free way to explore an intimidating hobby</h2>
        <div class="player-stats">${stat('186%', 'growth in cozy games on Steam in the last year')}${stat('~50%', 'of gamers play cozy games to relax')}${stat('~53%', 'play to take a break from stress and anxiety')}</div>`,
      notes: 'Our players are cozy gamers who want a stress-free way to explore an intimidating hobby. Cozy games on Steam grew 186 percent in the last year. About half of gamers play cozy games to relax, and about 53 percent play to take a break from stress and anxiety. A real bonsai feels risky and slow, and our game lets them try it without the pressure.',
    },
    // 4b: persona -----------------------------------------------------------------------
    {
      season: 'spring', facts: ['persona'],
      html: () => `<h2>Meet Evelyn: she wants a bonsai but fears it will die</h2>
        <div class="persona">
          <div class="who">${cartouche('エブリン', 'Evelyn')}
            <dl><dt>Age</dt><dd>20</dd><dt>Studies</dt><dd>Marketing, sophomore at NYU</dd><dt>Lives in</dt><dd>New York City</dd><dt>Hobbies</dt><dd>Video games, baking, gardening, reading</dd></dl></div>
          <div class="b"><h3>Goals</h3><p>Land an internship</p><p>Get involved on campus</p><p>Keep her own garden</p><p>Grow a bonsai</p></div>
          <div class="b"><h3>Challenges</h3><p>No time for hobbies</p><p>Stress and anxiety</p><p>Afraid a real tree will die</p></div>
        </div>`,
      notes: 'Meet Evelyn, our customer persona. She’s a twenty-year-old marketing sophomore at NYU who wants an internship and wants to get involved on campus. She loves gaming, gardening, reading and baking, but her schedule leaves little room for them. She would love to grow a bonsai, but she doesn’t have the time to care for one and she’s afraid it will die. When she does have time, she plays cozy games to escape her anxiety. Bonsai Days is built for her.',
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
      season: 'summer', facts: ['game'],
      html: () => `<h2>Players learn bonsai at their own pace, without a costly class</h2>
        <dl class="position">
          <dt>For</dt><dd>cozy gamers</dd>
          <dt>who</dt><dd>seek an accessible, relaxing way to explore bonsai,</dd>
          <dt>Bonsai Days</dt><dd>is a PC and mobile game</dd>
          <dt>that</dt><dd class="key">brings the art of bonsai into a digital experience while preserving its meditative and thoughtful qualities.</dd>
          <dt>Unlike</dt><dd>costly in-person or online classes,</dd>
          <dt>Bonsai Days</dt><dd class="key">lets players relax, learn and grow at their own pace.</dd>
        </dl>`,
      notes: 'Here’s our unique value proposition. For cozy gamers who want an accessible, relaxing way to explore bonsai, Bonsai Days is a PC and mobile game that brings the art of bonsai into a digital experience while keeping its meditative, thoughtful feel. Each day is a short story scene and one hands-on moment: watering, pruning or a design choice. Unlike costly in-person or online classes, Bonsai Days lets players relax, learn and grow at their own pace.',
    },
    // 7 ---------------------------------------------------------------------------------
    {
      season: 'summer', facts: ['cozyGlobal', 'cozyNA', 'som'], beats: 3,
      html: () => `<h2>Market: $850 million, and we aim for $935,000 of it</h2>
        <div class="tam">
          <svg class="rings" viewBox="0 0 640 640" aria-hidden="true">
            <circle data-beat="1" cx="320" cy="320" r="310" fill="var(--tone-light)" stroke="var(--ink)" stroke-width="3"/>
            <circle data-beat="2" cx="320" cy="400" r="200" fill="var(--tone)" stroke="var(--ink)" stroke-width="3"/>
            <circle data-beat="3" cx="320" cy="545" r="55" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/>
          </svg>
          <div class="tam-key">
            <div data-beat="1">${stat('$850M', 'TAM: total market')}</div>
            <div data-beat="2">${stat('$187M', 'SAM: the market we can serve')}</div>
            <div data-beat="3">${stat('$935K', 'SOM: our share, 0.5% of SAM')}</div>
          </div>
        </div>`,
      notes: 'Our total addressable market is 850 million dollars. The part we can serve is 187 million. Our obtainable market is 935 thousand dollars, about half a percent of what we can serve.',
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
      season: 'autumn', facts: ['proforma', 'model'],
      html: () => {
        const r = M.rows;
        const line = (label, fn, cls) => `<tr class="${cls || ''}"><th>${label}</th>${r.map((y) => `<td>${fn(y)}</td>`).join('')}</tr>`;
        return `<h2>Pro forma: profitable from year 3</h2>
          <div class="proforma">
            <table class="pf"><thead><tr><th></th><th>Year 1</th><th>Year 2</th><th>Year 3</th><th>Year 4</th></tr></thead><tbody>
              ${line('Revenue', (y) => M.money(y.revenue))}
              ${line('Cost of sales', (y) => M.money(-y.cogs))}
              ${line('Operating costs', (y) => M.money(-y.opex))}
              ${line('Net income', (y) => M.money(y.net), 'total')}
            </tbody></table>
            <ul class="assume"><li>$10 game</li><li>$2 to $5 add-ons</li><li>3,000 copies in month 1</li><li>30% to the stores</li></ul>
          </div>`;
      },
      notes: `Here’s our four-year pro forma. The game sells for ten dollars, and about one in six buyers also buys an add-on at around three fifty. We start at three thousand copies in the launch month, and sales grow thirty, fifty and sixty percent in the following years. The stores take thirty percent. Revenue goes from about ${spoken(M.rows[0].revenue)} in year one to ${spoken(M.rows[3].revenue)} in year four. We lose about ${spoken(-M.rows[0].net)} in year one and ${spoken(-M.rows[1].net)} in year two, which the hundred thousand dollar raise covers. We turn a profit in year three, about ${spoken(M.rows[2].net)} after tax, and about ${spoken(M.rows[3].net)} in year four.`,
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

  // who presents each slide, in slide order
  const SPEAKERS = ['Alexis', 'Alexis', 'Alexis', 'Mikayla', 'Mikayla', 'Brian', 'Oli', 'Elizabeth', 'Mikayla', 'Brian', 'Elizabeth', 'Grace', 'Alexis'];
  SLIDES.forEach((s, i) => { s.speaker = SPEAKERS[i]; });

  // the motif grows a little on every slide, like the 15 days of the game
  SLIDES.forEach((s, i) => { s.era = 1; s.g = 0.04 + (i / (SLIDES.length - 1)) * 0.96; });

  P.SLIDES = SLIDES;
})();
