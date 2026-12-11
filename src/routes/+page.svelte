<script>
  import { base } from '$app/paths';
  import GameCard from '$lib/GameCard.svelte';
  import { pcGames, androidGames } from '$lib/games.js';

  /**
   * The home page shows the PC games one by one (there will only ever be a few) and ONE card for all the
   * Android games, which lead to /android-games/ (owner, 2026-12-11: "we will have 2-3 PC games in our
   * lifetime and 100+ android games"). The catalogue itself lives in $lib/games.js.
   */
  const androidCard = {
    title: 'ANDROID GAMES',
    genre: `${androidGames.length} games for your phone`,
    // no status pill: it is lost on the collage, and the genre line already gives the count
    blurb: `Check out our Android games: ${androidGames.map((a) => a.title).join(', ').replace(/, ([^,]*)$/, ' and $1')}. All free on Google Play.`,
    platform: 'android',
    store: 'Android · Google Play',
    href: '/android-games/',
    // A 3 x 2 grid of the games' own card art plus a "+" tile (more to come). Remake it when a game is added.
    art: '/android-games-art.webp',
    more: 'See all Android games →',
    hue: 190
  };

  const games = [...pcGames, androidCard];
</script>

<svelte:head>
  <title>GameDevJug — independent game studio</title>
  <meta
    name="description"
    content="GameDevJug is an independent game studio: AGENTOS, a free robot arena shooter for PC on the Epic Games Store, and free Android games on Google Play."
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
      <GameCard {g} />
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
  /* The cards themselves are $lib/GameCard.svelte (shared with /android-games/). */
  .games {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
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
