<script>
  import { onMount } from 'svelte';
  import { base } from '$app/paths';
  import { LIVE, STORE, codeIn } from './invite.js';

  /*
   * What a friend's link shows when the game is not installed (with it, the phone opens the game instead: Links.kt, and
   * static/.well-known/assetlinks.json, which needs the certificate of the release). `match` = a link to one match (/r/), else a friend code (/i/).
   * Google Play gets only a FRIEND code as the install referrer: Links.kt takes whatever it finds there for a friend code.
   */
  let { match = false } = $props();
  let code = $state('');
  let read = $state(false);
  const store = $derived(!match && code ? `${STORE}&referrer=${encodeURIComponent('c=' + code)}` : STORE);
  onMount(() => { code = codeIn(location.search); read = true; });
</script>

<article class="invite">
  <img src="{base}/frostik-fighters/icon.webp" alt="" width="128" height="128" />
  <p class="game">Frostik Fighters: Spell Wars</p>
  <h1>{match ? 'Your friend wants to fight you!' : 'Your friend wants you in the ring!'}</h1>
  <p class="lead">Pick 5 cube-headed Frostiks, place them and fire their spells. 1 against 1, first to 3 rounds. For Android phones.</p>

  {#if code}
    <div class="code">
      <span>{match ? 'Match code' : "Your friend's code"}</span>
      <strong>{code}</strong>
    </div>
  {:else if read}
    <p class="note bad">This link has no valid code. Ask your friend to send it again.</p>
  {/if}

  {#if LIVE}
    <p><a class="go" href={store}>GET IT ON GOOGLE PLAY</a></p>
  {:else}
    <p class="soon">Coming soon to Google Play</p>
  {/if}

  {#if match}
    <p class="note">A match link works for 10 minutes. If the game is on your phone already, open the link on that phone. If it is too late, ask your friend for a new one.</p>
  {:else if code}
    <p class="note">Game already on your phone? Open it, go to <b>SETTINGS</b>, tap <b>FRIEND'S CODE</b> and type the code. You need to be signed in with Google Play Games.</p>
  {/if}

  <p class="small"><a href="{base}/frostik-fighters/privacy/">Privacy policy</a></p>
</article>

<style>
  .invite { max-width: 34rem; margin: 0 auto; padding: 3rem 1.25rem 4rem; text-align: center; }
  img { border-radius: 26px; display: block; margin: 0 auto 1rem; }
  .game { color: var(--muted); font-weight: 600; margin: 0 0 .5rem; }
  h1 { font-size: clamp(1.7rem, 6vw, 2.3rem); line-height: 1.2; letter-spacing: -.025em; font-weight: 800; margin: 0 0 .9rem; text-wrap: balance; }
  .lead { color: #c8d0da; margin: 0 0 1.75rem; }
  .code { background: var(--bg-card); border: 1px solid var(--line); border-radius: var(--radius); padding: 1rem; margin: 0 0 1.75rem; }
  .code span { display: block; color: var(--muted); font-size: .9rem; }
  .code strong { display: block; font: 800 clamp(2.4rem, 13vw, 3.6rem)/1.2 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .1em; margin-right: -.1em; user-select: all; }
  .go { display: inline-block; background: var(--accent); color: #06210f; font-weight: 800; padding: .95rem 1.6rem; border-radius: var(--radius); text-decoration: none; }
  .soon { display: inline-block; border: 1px solid var(--line); border-radius: var(--radius); padding: .8rem 1.4rem; margin: 0; font-weight: 700; }
  .note { color: #bcc5d0; font-size: .95rem; margin: 1.5rem 0 0; }
  .bad { margin: 0 0 1.75rem; }
  .small { font-size: .86rem; margin: 2rem 0 0; }
  .small a { color: var(--accent); }
</style>
