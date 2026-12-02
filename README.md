# Bonsai Days Pitch

A five-minute pitch deck for [Bonsai Days](https://dabbingsloth.github.io/bonsai-days/), a short web game about caring for a bonsai and learning its history.

By Alexis, Brian, Elizabeth, Grace, Mikayla and Oli.

**▶ Open the deck: https://dabbingsloth.github.io/bonsai-days-pitch/**

**Read the script: https://dabbingsloth.github.io/bonsai-days-pitch/script.html**

The deck is drawn like the game's woodblock chapter, and every illustration comes from the game's own code: the title print, and a maple in a pot from the game's pot studio that grows a little on every slide.

## Presenting

| Key | What it does |
|---|---|
| Right arrow, Space or click | Next step or slide |
| Left arrow | Back |
| N | Show the speaker notes and a 5-minute timer (it starts on your first click) |
| F | Show the sources for the current slide |
| B | Show or hide the small "Slide x, beat y" label for rehearsal |
| T | Restart the timer |

The speaker notes run about five minutes at a normal speaking pace (150 words a minute). To get a PDF, print the page from Chrome (one slide per page).

## The slides

1. Bonsai Days (Alexis)
2. The problem: a real bonsai takes years of care (Alexis)
3. Vision and strategy (Alexis)
4. Our players (Mikayla)
5. Customer persona: Evelyn (Mikayla)
6. Competitive analysis (Mikayla)
7. Solution and unique value proposition (Oli)
8. Value proposition (Brian)
9. Business model canvas (Brian)
10. TAM, SAM and SOM (Elizabeth)
11. Use of funds (Elizabeth)
12. Pro forma financial model (Grace)
13. The ask (Oli)

## Where the numbers come from

Every figure has an entry in `facts.js` with what it counts, its source, a quote and a status: matches the source, team estimate, our assessment or rule of thumb. Press F on a slide to see them. The pro forma comes from the team's pro forma sheet and lives in `model.js`. The market sizes, the 186% figure and the use of funds are team figures.

## Files

```
index.html     the page
pitch.css      the woodblock style
content.js     every slide's text, layout and speaker notes   <- edit the words here
facts.js       sources for every number
model.js       the pro forma model
ui.js          drawing helpers (the growing tree, stats)
deck.js        navigation, notes, sources and the timer
script.html    the speaker script, built from the notes in content.js
game/          a copy of the game's drawing code
scripts/sync-game.mjs   refreshes game/ from the Bonsai Days repo
```

To pull in changes from the game, run `node scripts/sync-game.mjs` (it expects the game at `~/bonsai-days`, or set `BONSAI_DIR`).
