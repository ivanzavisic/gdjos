<script>
  import { base } from '$app/paths';
  import GameCard from '$lib/GameCard.svelte';
  import { androidGames } from '$lib/games.js';
</script>

<svelte:head>
  <title>Android games — GameDevJug</title>
  <meta
    name="description"
    content="All of GameDevJug's Android games, free on Google Play: {androidGames.map((g) => g.title).join(', ')}."
  />
</svelte:head>

<section class="section">
  <a class="back" href="{base}/#games">← All games</a>
  <div class="section-head">
    <h1>Android games</h1>
    <p>{androidGames.length} games, all free on Google Play. Newest first.</p>
  </div>

  <div class="games">
    {#each androidGames as g}
      <GameCard {g} />
    {/each}
  </div>
</section>

<style>
  .section {
    max-width: var(--max);
    margin: 0 auto;
    padding: 3rem 1.25rem 0;
  }
  .back { display: inline-block; margin-bottom: 1.25rem; color: var(--muted); text-decoration: none; font-size: .9rem; }
  .back:hover { color: var(--accent); }
  .section-head { margin-bottom: 1.75rem; }
  h1 { font-size: clamp(2rem, 5vw, 2.8rem); letter-spacing: -.03em; margin: 0 0 .5rem; font-weight: 900; }
  .section-head p { margin: 0; color: var(--muted); font-size: .95rem; }
  .games { display: flex; flex-wrap: wrap; gap: 1.5rem; }
</style>
