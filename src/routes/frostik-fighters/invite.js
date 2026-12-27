/** The day the game is live on Google Play: true. Until then the invite pages say "Coming soon" and link nowhere. */
export const LIVE = false;

export const STORE = 'https://play.google.com/store/apps/details?id=com.frostikfighters.game';

/** The code in "?c=…": exactly 6 of the signs the server uses (no 0 O 1 I), the same rule as Links.kt in the game; anything else is ''. */
export const codeIn = (search) => /(?:^|[?&])c=([A-HJ-NP-Z2-9]{6})(?:&|$)/.exec(search.slice(0, 500))?.[1] ?? '';
