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
