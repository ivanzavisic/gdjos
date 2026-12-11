<script>
  import { base } from '$app/paths';

  /**
   * One card of the games grid (home page and /android-games/). `g` is an entry of $lib/games.js, or the
   * home page's ANDROID GAMES card. An entry with no `href` is not a link: it shows its status instead.
   * `platform` ('pc' | 'android') drives the badge top-right, so a PC game and a phone game are never confused.
   * `more` replaces the "View game →" line.
   */
  let { g } = $props();

  const platformLabel = { pc: 'PC', android: 'ANDROID' };
</script>

<svelte:element
  this={g.href ? 'a' : 'article'}
  class="game-card"
  class:soon={!g.href}
  href={g.href ? (g.external ? g.href : `${base}${g.href}`) : undefined}
  target={g.href && g.external ? '_blank' : undefined}
  rel={g.href && g.external ? 'noopener' : undefined}
  style="--hue: {g.hue}"
>
  <span class="game-platform" class:android={g.platform === 'android'}>
    {#if g.platform === 'android'}
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></svg>
    {:else}
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="12.5" rx="1.5" /><path d="M9 20.5h6M12 16.5v4" /></svg>
    {/if}
    {platformLabel[g.platform]}
  </span>
  {#if g.art}
    <img
      class="game-art game-img"
      src="{base}{g.art}"
      alt=""
      loading="lazy"
      style="object-position: {g.artFocus ?? 'center'}"
    />
  {:else}
    <span class="game-art" aria-hidden="true"><span class="game-mark">{g.title}</span></span>
  {/if}
  {#if g.status}<span class="game-status">{g.status}</span>{/if}
  <span class="game-body">
    <span class="game-title">{g.title}</span>
    <span class="game-genre">{g.genre}</span>
    <span class="game-store">{g.store}</span>
    <span class="game-blurb">{g.blurb}</span>
    {#if g.href}
      <span class="game-more">{g.more ?? 'View game →'}</span>
    {:else}
      <span class="game-more">Coming to Google Play</span>
    {/if}
  </span>
</svelte:element>

<style>
  /* 400 wide (`max-width: 100%` keeps it inside a phone). Every card's art is the same square and the row
     stretches the cards to one height, so cards line up whatever their blurb's length. */
  .game-card {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 400px;
    max-width: 100%;
    background: var(--bg-card);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    overflow: hidden;
    text-decoration: none;
    color: inherit;
    transition: border-color .18s, transform .18s;
  }
  .game-card:hover,
  .game-card:focus-visible {
    border-color: var(--accent-dim);
    transform: translateY(-3px);
  }
  .game-art {
    flex: none;
    width: 100%;
    aspect-ratio: 1 / 1;
    background:
      radial-gradient(75% 65% at 32% 28%, hsl(var(--hue) 70% 42% / .55), transparent 62%),
      radial-gradient(70% 60% at 72% 72%, hsl(calc(var(--hue) + 40) 70% 38% / .40), transparent 60%),
      var(--bg-raised);
  }
  /* Real key art. Takes the same square as the gradient it replaces; `object-fit: cover` crops the
     landscape image around `artFocus` instead of squashing it. */
  .game-img {
    display: block;
    object-fit: cover;
    background: #000;
  }
  .game-status {
    position: absolute;
    top: 3.15rem;
    left: .9rem;
    display: inline-flex;
    align-items: center;
    gap: .45rem;
    padding: .3rem .65rem;
    border-radius: 999px;
    background: rgba(0, 0, 0, .55);
    border: 1px solid var(--line);
    font-size: .72rem;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .game-body {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    gap: .4rem;
    padding: 1.15rem 1.25rem 1.35rem;
    border-top: 1px solid var(--line);
    background: var(--bg-card);
  }
  /* Platform band (owner 2026-12-11: the PC / ANDROID tags must be easy to see): a solid strip across the top
     of the card, above the art, PC in the studio green and Android in cyan, each with its own device icon. */
  .game-platform {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: .5rem;
    padding: .55rem 1rem;
    background: var(--accent);
    color: #05210f;
    font-size: .85rem;
    font-weight: 900;
    letter-spacing: .14em;
  }
  .game-platform.android { background: #4fdcff; color: #032430; }
  .game-platform svg {
    width: 17px;
    height: 17px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .game-store { font-size: .85rem; font-weight: 600; color: var(--text); opacity: .85; }
  .game-title { font-size: 1.5rem; font-weight: 700; letter-spacing: -.01em; }
  .game-genre { font-size: .82rem; letter-spacing: .06em; text-transform: uppercase; color: var(--accent); }
  .game-blurb { color: var(--muted); font-size: .95rem; line-height: 1.5; }
  .game-more { margin-top: auto; padding-top: .35rem; font-size: .88rem; color: var(--text); opacity: .75; }
  .game-card:hover .game-more { opacity: 1; }

  /* A game with no page to go to yet: not a link, so it does not lift or light up on hover. */
  .game-card.soon:hover { border-color: var(--line); transform: none; }
  .soon .game-more { color: var(--muted); }
  /* The placeholder's wordmark, until there is key art: faint, so it reads as art and not as a title. */
  .game-art { position: relative; display: block; overflow: hidden; }
  .game-mark {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3.4rem;
    font-weight: 900;
    letter-spacing: -.03em;
    color: rgba(255, 255, 255, .07);
    user-select: none;
  }
</style>
