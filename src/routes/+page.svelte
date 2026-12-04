<script>
  import { base } from '$app/paths';

  /**
   * The studio's catalogue: one entry per game that exists — a showcase that lists games that do not
   * exist is the fastest way to lose a reader's trust. The grid takes more entries without changing
   * anything but this array, shown in its order (released games first, then the newest). An entry with
   * no `href` is not a link (no store page yet): it shows its status instead of "View game".
   *
   * `platform` is 'pc' or 'android' and drives the badge in the card's top-right corner plus the
   * `store` line, so a PC game and a phone game can never be mistaken for each other.
   */
  const games = [
    {
      title: 'AGENTOS',
      genre: 'Robot arena shooter',
      status: 'Out now',
      blurb: 'Ricochet lasers, dashes, rappels and shields — 1V1 to 3V3 duels and three modes: ORB RUSH, RAMBALL, BREACH. Free on the Epic Games Store.',
      platform: 'pc',
      store: 'PC · Epic Games Store',
      // Live on the Epic Games Store since 2026-10-30: the card goes straight to the store page.
      // `external` opens it in a new tab. The key art is the game's splash with no lettering on it
      // (Content/Data/UI/SplashZeroText1920x1080.png in the game's repo), resized to 1200 x 675 WebP.
      href: 'https://store.epicgames.com/p/agentos-73f365',
      external: true,
      art: '/agentos-key-art.webp',
      artFocus: '48% 40%',
      hue: 268
    },
    {
      title: 'INKFALL',
      genre: 'Physics drawing puzzle',
      status: 'Out now',
      blurb: 'Draw · Drop · Deliver. Draw ink lines to guide glowing orbs past saws, lasers, portals and black holes into the cup. 1200 levels across 12 themed seasons. Free on Google Play.',
      platform: 'android',
      store: 'Android · Google Play',
      // Live on Google Play since 2026-12-02: the card goes straight to the store page (new tab). The art
      // is the game's main menu (logo + live physics demo), cropped square from a 1080 x 2400 emulator screenshot.
      href: 'https://play.google.com/store/apps/details?id=com.inkfall.game',
      external: true,
      art: '/inkfall-key-art.webp',
      artFocus: 'center',
      hue: 190
    },
    {
      title: 'SNAKE RUN',
      genre: 'Arcade shooter',
      status: 'Out now',
      blurb: 'Shoot the snake winding down through the apples: every hit splits it in two. Dodge the alien phage, beetles and flies, clear waves and chase the high score. Free on Google Play.',
      platform: 'android',
      store: 'Android · Google Play',
      // Live on Google Play since 2026-12-04: the card goes straight to the store page (new tab). The art
      // is the game's main menu (logo, demo snake, points table), cropped square from the 1080 x 1920 store screenshot.
      href: 'https://play.google.com/store/apps/details?id=com.snakerun.game',
      external: true,
      art: '/snake-run-key-art.webp',
      artFocus: 'center',
      hue: 120
    }
  ];

  const platformLabel = { pc: 'PC', android: 'ANDROID' };
</script>

<svelte:head>
  <title>GameDevJug — independent game studio</title>
  <meta
    name="description"
    content="GameDevJug is an independent game studio: AGENTOS, a free robot arena shooter for PC on the Epic Games Store, INKFALL, a free physics drawing puzzle, and SNAKE RUN, a free arcade shooter, both for Android on Google Play."
  />
</svelte:head>

<!-- ================= HERO ================= -->
<section class="hero">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="hero-grid" aria-hidden="true"></div>
  <div class="hero-fade" aria-hidden="true"></div>

  <div class="hero-inner">
    <span class="tag">INDEPENDENT GAME STUDIO · CROATIA</span>
    <h1>GameDevJug</h1>
    <p class="hero-copy">
      We make games for PC and mobile. Small team, and a stubborn preference for games that respect
      the time you put into them.
    </p>

    <div class="hero-cta">
      <a class="btn btn-primary" href="#games">SEE OUR GAMES</a>
    </div>
  </div>
</section>

<!-- ================= GAMES ================= -->
<section class="section" id="games">
  <div class="section-head">
    <h2>Games</h2>
  </div>

  <div class="games">
    {#each games as g}
      <svelte:element
        this={g.href ? 'a' : 'article'}
        class="game-card"
        class:soon={!g.href}
        href={g.href ? (g.external ? g.href : `${base}${g.href}`) : undefined}
        target={g.href && g.external ? '_blank' : undefined}
        rel={g.href && g.external ? 'noopener' : undefined}
        style="--hue: {g.hue}"
      >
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
        <span class="game-status">{g.status}</span>
        <span class="game-platform" class:android={g.platform === 'android'}>
          {#if g.platform === 'android'}
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></svg>
          {:else}
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="12.5" rx="1.5" /><path d="M9 20.5h6M12 16.5v4" /></svg>
          {/if}
          {platformLabel[g.platform]}
        </span>
        <span class="game-body">
          <span class="game-title">{g.title}</span>
          <span class="game-genre">{g.genre}</span>
          <span class="game-store">{g.store}</span>
          <span class="game-blurb">{g.blurb}</span>
          {#if g.href}
            <span class="game-more">View game →</span>
          {:else}
            <span class="game-more">Coming to Google Play</span>
          {/if}
        </span>
      </svelte:element>
    {/each}
  </div>
</section>

<!-- ================= ABOUT =================
     Generic on purpose (owner): the hero and About never name individual games — the catalogue above
     does. With many games, a sentence listing them would never stay true. -->
<section class="section about" id="about">
  <div class="about-grid">
    <div>
      <h2>About the studio</h2>
      <p>
        GameDevJug is a small independent game studio in Croatia. We make games for PC and mobile,
        built with care and made to respect the time you put into them.
      </p>
      <p class="about-legal">
        GameDevJug is a brand of <strong>JASPERO d.o.o.</strong>, a company registered in
        Croatia (OIB 38473301731), Drniška ulica 9, Osijek.
      </p>
    </div>
    <dl class="facts">
      <div><dt>Studio</dt><dd>GameDevJug</dd></div>
      <div><dt>Based in</dt><dd>Croatia</dd></div>
      <div><dt>Platforms</dt><dd>PC · Android</dd></div>
    </dl>
  </div>
</section>

<!-- ================= CONTACT ================= -->
<section class="section contact">
  <h2>Get in touch</h2>
  <p>
    Press, business or player support:
    <a class="mail" href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a>
  </p>
  <p class="privacy-link">
    See our <a href="{base}/privacy-policy/">Privacy Policy</a> for what data our games collect and why,
    and our <a href="{base}/terms/">Terms of Service</a> for the rules of the online services.
  </p>
</section>

<style>
  /* ---------- hero ---------- */
  .hero {
    position: relative;
    min-height: min(78vh, 640px);
    display: flex;
    align-items: center;
    overflow: hidden;
    border-bottom: 1px solid var(--line);
  }
  .hero-bg {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(120% 90% at 72% 38%, rgba(34, 224, 106, .16), transparent 58%),
      radial-gradient(90% 80% at 18% 80%, rgba(56, 130, 246, .14), transparent 60%),
      linear-gradient(135deg, #10161c 0%, #0b0f13 48%, #0a0c0f 100%);
  }
  .hero-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255, 255, 255, .035) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, .035) 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: radial-gradient(70% 70% at 60% 45%, #000 20%, transparent 78%);
  }
  .hero-fade {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, var(--bg) 6%, rgba(11, 13, 16, .72) 42%, transparent 78%);
  }
  .hero-inner {
    position: relative;
    max-width: var(--max);
    margin: 0 auto;
    padding: 3.5rem 1.25rem;
    width: 100%;
  }

  .tag {
    display: inline-block;
    background: var(--accent);
    color: #05210f;
    font-size: .66rem;
    font-weight: 800;
    letter-spacing: .1em;
    padding: .34rem .6rem;
    border-radius: 3px;
    margin-bottom: 1.1rem;
  }
  h1 {
    margin: 0 0 1rem;
    font-size: clamp(3rem, 9vw, 5.6rem);
    line-height: .95;
    letter-spacing: -.035em;
    font-weight: 900;
  }
  .hero-copy {
    max-width: 34rem;
    color: #c2cad4;
    font-size: 1.02rem;
    margin: 0 0 2rem;
  }
  .hero-cta { display: flex; align-items: center; gap: 1.25rem; flex-wrap: wrap; }
  .btn {
    display: inline-block;
    padding: .95rem 1.9rem;
    border-radius: 5px;
    font-weight: 800;
    font-size: .82rem;
    letter-spacing: .05em;
    text-decoration: none;
  }
  .btn-primary {
    background: var(--accent);
    color: #05210f;
    cursor: default;
  }

  /* ---------- sections ---------- */
  .section {
    max-width: var(--max);
    margin: 0 auto;
    padding: 4rem 1.25rem 0;
  }
  .section-head { margin-bottom: 1.75rem; }
  h2 {
    font-size: 1.5rem;
    letter-spacing: -.02em;
    margin: 0 0 .5rem;
    font-weight: 800;
  }
  .section-head p { margin: 0; color: var(--muted); font-size: .95rem; }

  /* ---------- games grid ---------- */
  /*
   * 400 wide, as specified; `max-width: 100%` keeps it from overflowing a phone, where a fixed 400px
   * would force the whole page to scroll sideways. No fixed height: every card's art is the SAME
   * square (below), the row stretches the cards to one height, and "View game" sits on the bottom
   * edge - so two cards line up whatever their art's own shape or their blurb's length.
   */
  .games {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
  }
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
    top: .9rem;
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
  /* Platform badge (top-right): PC in the studio green, Android in cyan, each with its own device icon. */
  .game-platform {
    position: absolute;
    top: .9rem;
    right: .9rem;
    display: inline-flex;
    align-items: center;
    gap: .4rem;
    padding: .3rem .65rem;
    border-radius: 999px;
    background: rgba(0, 0, 0, .6);
    border: 1px solid var(--accent-dim);
    color: var(--accent);
    font-size: .72rem;
    font-weight: 800;
    letter-spacing: .08em;
  }
  .game-platform.android { border-color: #1fb5d6; color: #4fdcff; }
  .game-platform svg {
    width: 14px;
    height: 14px;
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

  /* ---------- about ---------- */
  .about-grid {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 2.5rem;
    align-items: start;
  }
  .about p { color: #c2cad4; margin: 0 0 1rem; max-width: 38rem; }
  .about-legal { color: var(--muted) !important; font-size: .88rem; }
  .facts {
    margin: 0;
    background: var(--bg-raised);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    padding: 1.1rem 1.25rem;
  }
  .facts > div {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: .55rem 0;
    border-bottom: 1px solid var(--line);
    font-size: .88rem;
  }
  .facts > div:last-child { border-bottom: 0; }
  .facts dt { color: var(--muted); }
  .facts dd { margin: 0; font-weight: 600; text-align: right; }

  /* ---------- contact ---------- */
  .contact p { color: #c2cad4; margin: 0 0 .5rem; }
  .mail { color: var(--accent); text-decoration: none; border-bottom: 1px solid transparent; }
  .mail:hover { border-bottom-color: var(--accent); }
  .privacy-link { color: var(--muted) !important; font-size: .9rem; }
  .privacy-link a { color: var(--accent); text-decoration: none; }
  .privacy-link a:hover { text-decoration: underline; }

  @media (max-width: 860px) {
    .about-grid { grid-template-columns: 1fr; }
  }
</style>
