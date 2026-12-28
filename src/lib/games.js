/**
 * The studio's catalogue: one entry per game that exists. A showcase that lists games that do not exist is
 * the fastest way to lose a reader's trust.
 *
 * PC games are shown one by one on the home page. Android games are many (owner, 2026-12-11: "2-3 PC games
 * in our lifetime and 100+ android games"), so the home page has ONE card for all of them, and they are listed
 * on /android-games/, newest first: put a new game at the TOP of `androidGames`.
 *
 * Fields: `href` (store page; `external` opens it in a new tab; no href = not a link yet), `platform` ('pc' |
 * 'android', the badge), `store` (the line under the genre), `art` (a square 1080 x 1080 WebP in static/,
 * cropped from a store screenshot), `artFocus` (object-position), `hue` (placeholder gradient with no art).
 */
export const pcGames = [
  {
    title: 'AGENTOS',
    genre: 'Robot arena shooter',
    status: 'Out now',
    blurb: 'Ricochet lasers, dashes, rappels and shields — 1V1 to 3V3 duels and three modes: ORB RUSH, RAMBALL, BREACH. Free on the Epic Games Store.',
    platform: 'pc',
    store: 'PC · Epic Games Store',
    // Live on the Epic Games Store since 2026-10-30. The key art is the game's splash with no lettering on it
    // (Content/Data/UI/SplashZeroText1920x1080.png in the game's repo), resized to 1200 x 675 WebP.
    href: 'https://store.epicgames.com/p/agentos-73f365',
    external: true,
    art: '/agentos-key-art.webp',
    artFocus: '48% 40%',
    hue: 268
  }
];

const play = (id) => `https://play.google.com/store/apps/details?id=${id}`;

export const androidGames = [
  {
    title: 'WHAMSTER',
    genre: 'Endless runner',
    status: 'Out now',
    blurb: 'A hamster superhero rolls through a comic-book city in his ball and never stops: you draw the road in front of him. Bridge the gaps, draw a roof when a piano falls and escape the robot cat. 26 dangers, 8 places and a new road in every run. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-28. Art: the store icon (A GOLDEN), painted at 1080 by the game's tools/shots/Card.kt.
    href: play('com.whamster.game'),
    external: true,
    art: '/whamster-key-art.webp',
    hue: 262
  },
  {
    title: 'NOOKAROO',
    genre: 'Sorting puzzle',
    status: 'Out now',
    blurb: 'Help Roo the kangaroo run a night-market stall: put three of a kind together and they are sold. Keep one good in the pouch, serve the customers in order and decorate your own market. 5000 levels, a daily level, no timer. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-28. Art: the store icon (Roo with toffee apples), drawn at 1080 from its layers.
    href: play('com.nookaroo.game'),
    external: true,
    art: '/nookaroo-key-art.webp',
    hue: 330
  },
  {
    title: 'FOLDBLADE',
    genre: 'Sword adventure',
    status: 'Out now',
    blurb: 'Run, jump and slash through 300 levels on 30 planets. Chain three hits into a slam, find the secret rooms, beat 30 big bosses and reach the king who folds the world like paper. 3 heroes and a shop full of gear. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-28. Art: the store icon (HACKLE against THE FOLD KING), drawn at 1080 from its SVG.
    href: play('com.foldblade.game'),
    external: true,
    art: '/foldblade-key-art.webp',
    hue: 265
  },
  {
    title: 'FROSTIK FIGHTERS: SPELL WARS',
    genre: '1v1 auto battler',
    status: 'Out now',
    blurb: 'Pick 5 of 300 cube-headed Frostiks, place them in the arena and fire their spells at the right moment. Out of spells? REFILL one. First to 3 rounds wins, online against real players or against a bot. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-28. Art: the parts of the store's feature graphic (Hogrumm and the logo), laid out as a square.
    href: play('com.frostikfighters.game'),
    external: true,
    art: '/frostik-fighters-key-art.webp',
    hue: 215
  },
  {
    title: 'HOPTIDE',
    genre: 'Jet-ski runner',
    status: 'Out now',
    blurb: 'Race a jet-ski down a wild tropical river with GULPER, a giant river monster, right behind you: bounce along boat roofs, dive under logs and nets, and breach out of the water. A new river every run, three worlds and online RANKS. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-28. Art: the store icon (option A), 800 x 800.
    href: play('com.hoptide.game'),
    external: true,
    art: '/hoptide-key-art.webp',
    hue: 30
  },
  {
    title: 'MESSY ROOM',
    genre: 'Cleaning and decorating',
    status: 'Out now',
    blurb: 'Scrub a filthy room, pick the colours, unpack the boxes and put everything where you like it. Then a cute animal moves in and really uses what you placed. 40 rooms, 10 animals, no timer and no way to lose. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-28. Art: the store icon (the picked option), 800 x 800.
    href: play('com.messyroom.game'),
    external: true,
    art: '/messy-room-key-art.webp',
    hue: 175
  },
  {
    title: 'HEX FIESTA',
    genre: 'Hex block puzzle',
    status: 'Out now',
    blurb: 'Drop hex blocks onto a six-sided board, clear lines in three directions and fill the piñata to start FIESTA TIME with double points. Tap to rotate, hold and undo. 3,000 levels, a daily puzzle and an endless mode. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-28. Art: the store icon (option F), 800 x 800.
    href: play('com.hexfiesta.game'),
    external: true,
    art: '/hex-fiesta-key-art.webp',
    hue: 325
  },
  {
    title: 'BLOOM GRID',
    genre: 'Block puzzle',
    status: 'Out now',
    blurb: 'Drag flower blocks onto the 8x8 garden and clear full rows while rain clouds roll in. 10,000 levels, a daily puzzle, helpers and endless mode, with Bizz the bee and a garden that grows. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-20. Art: a level, cropped square from the 1080 x 1920 store screenshot 1.
    href: play('com.bloomgrid.game'),
    external: true,
    art: '/bloom-grid-key-art.webp',
    hue: 100
  },
  {
    title: 'AVALANCHE HOP',
    genre: 'Endless climber',
    status: 'Out now',
    blurb: 'Hop up icy ledges ahead of a rising avalanche: double jump, grab coins, rockets, shields and magnets, and dodge icicles and snowballs. Unlock outfits and chase the best height. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-18. Art: a climb, cropped square from the 1080 x 1920 store screenshot 1.
    href: play('com.avalanchehop.game'),
    external: true,
    art: '/avalanche-hop-key-art.webp',
    hue: 200
  },
  {
    title: 'BOINGWAY',
    genre: 'Sky kart runner',
    status: 'Out now',
    blurb: 'Race a hover kart along a highway above the clouds: bounce across cargo pod roofs for up to x5 points, dodge for near misses and BOOST through everything. Unlock 4 rides and chase the RANKS. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-21. Art: a run, cropped square from the 1080 x 1920 store screenshot 2.
    href: play('com.boingway.game'),
    external: true,
    art: '/boingway-key-art.webp',
    hue: 210
  },
  {
    title: 'MIDNIGHT SNACK',
    genre: 'Sneaky snacking',
    status: 'Out now',
    blurb: 'Hold to munch, let go to freeze! Sneak snacks past sleepy guards across 100 nights in 10 places. For all ages. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-18. Art: a night, cropped square from the 1080 x 1920 store screenshot 1.
    href: play('com.midnightsnack.game'),
    external: true,
    art: '/midnight-snack-key-art.webp',
    hue: 30
  },
  {
    title: 'BONK ROOM',
    genre: 'Bank-shot arcade',
    status: 'Out now',
    blurb: 'Fling your blob, bounce off a wall and BONK the bots. Quick 40-second rounds across 10 rooms. For all ages. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-18. Art: the main menu, cropped square from the 1080 x 1920 store screenshot 1.
    href: play('com.bonkroom.game'),
    external: true,
    art: '/bonk-room-key-art.webp',
    hue: 205
  },
  {
    title: 'JELLY SLIDE',
    genre: 'Sliding puzzle',
    status: 'Out now',
    blurb: 'Swipe the jelly, eat every candy and slide to the exit. 500 sweet puzzles. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-17. The Play package is com.jellyslidecandy.game (not com.jellyslide.game). Art: the main
    // menu, cropped square from the 1080 x 1920 store screenshot 1.
    href: play('com.jellyslidecandy.game'),
    external: true,
    art: '/jelly-slide-key-art.webp',
    hue: 250
  },
  {
    title: 'SCORCHY',
    genre: 'Endless runner',
    status: 'Out now',
    blurb: 'Roll a little coal creature down an endless bridge and keep its fire alive: grab fuel, dodge the water, pick the right gates and grow big enough to burn through barriers. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-10. Art: the main menu, cropped square from the 1080 x 1920 store screenshot 1.
    href: play('com.scorchy.game'),
    external: true,
    art: '/scorchy-key-art.webp',
    hue: 25
  },
  {
    title: 'RACING MANIA',
    genre: 'Arcade racer',
    status: 'Out now',
    blurb: '50 circuits across five worlds, three cars and long arcade drifts that pay a boost. Race the rivals for medals, or go 1V1 live against a friend or anyone online. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-10. Art: a race, cropped square from the 1920 x 1080 store screenshot 1.
    href: play('com.racingmania.game'),
    external: true,
    art: '/racing-mania-key-art.webp',
    hue: 0
  },
  {
    title: 'ROAD RUSH',
    genre: 'Drawing runner',
    status: 'Out now',
    blurb: 'The car never stops, so draw the road in front of it: ramps over gaps, roofs under falling rocks, bridges past fire and ice. Every run is a new road. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-07. Art: a jump, cropped square from the 1920 x 1080 store screenshot 1.
    href: play('com.roadrush.game'),
    external: true,
    art: '/road-rush-key-art.webp',
    artFocus: '45% center',
    hue: 210
  },
  {
    title: 'SNAKE RUN',
    genre: 'Arcade shooter',
    status: 'Out now',
    blurb: 'Shoot the snake winding down through the apples: every hit splits it in two. Dodge the alien phage, beetles and flies, clear waves and chase the high score. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-04. Art: the main menu (logo, demo snake, points table), cropped square from the store screenshot.
    href: play('com.snakerun.game'),
    external: true,
    art: '/snake-run-key-art.webp',
    hue: 120
  },
  {
    title: 'INKFALL',
    genre: 'Physics drawing puzzle',
    status: 'Out now',
    blurb: 'Draw · Drop · Deliver. Draw ink lines to guide glowing orbs past saws, lasers, portals and black holes into the cup. 1200 levels across 12 themed seasons. Free on Google Play.',
    platform: 'android',
    store: 'Android · Google Play',
    // Live 2026-12-02. Art: the main menu (logo + live physics demo), cropped square from an emulator screenshot.
    href: play('com.inkfall.game'),
    external: true,
    art: '/inkfall-key-art.webp',
    hue: 190
  }
];
