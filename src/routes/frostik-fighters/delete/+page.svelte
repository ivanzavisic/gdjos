<script>
  import { base } from '$app/paths';
  /*
   * Google Play's account deletion link for Frostik Fighters: keep the route /frostik-fighters/delete/.
   * What is deleted and what stays: Player.wipe() in the game's server/src/player.js. Say the same here as in section 9 of ../privacy.
   */
</script>

<svelte:head>
  <title>Delete your Frostik Fighters: Spell Wars account | GameDevJug</title>
  <meta
    name="description"
    content="How to delete your Frostik Fighters: Spell Wars account, in the game or by email, what is deleted, and what is kept for how long."
  />
</svelte:head>

<article class="policy">
  <p class="crumb"><a href="{base}/">&larr; GameDevJug</a></p>

  <h1>Delete your Frostik Fighters: Spell Wars account</h1>
  <p class="lead">
    For the Android game <strong>Frostik Fighters: Spell Wars</strong> by GameDevJug, a brand of JASPERO d.o.o. Deleting
    is free and cannot be undone.
  </p>

  <h2>In the game</h2>
  <ol>
    <li>Open the game while your phone is online and go to <strong>SETTINGS</strong>.</li>
    <li>Tap the button beside <strong>ACCOUNT</strong>.</li>
    <li>Hold <strong>DELETE ACCOUNT</strong> for 3 seconds, until the game says DELETED.</li>
  </ol>
  <p>Your account is deleted at once. The game then starts again with a new, empty guest account. To avoid that, uninstall the game afterwards. Uninstalling alone does <strong>not</strong> delete your account.</p>
  <p>This also works if we have closed your account.</p>

  <h2>Without the game</h2>
  <p>
    <strong>If you signed in with Google Play Games:</strong> install the game again on any Android phone, sign in with the same Play Games
    profile, choose USE THAT ONE, and delete the account as above.
  </p>
  <p>
    <strong>By email</strong>, if you cannot do that: write to
    <a href="mailto:gamedevjug@gmail.com?subject=Delete%20my%20Frostik%20Fighters%20account">gamedevjug@gmail.com</a>
    with your <strong>player name</strong>, your <strong>friend code</strong> (6 letters or numbers, in the game under RANKS &rarr;
    FRIENDS) and the <strong>sign behind your name</strong> (like #K7QM, in the game under SETTINGS &rarr; ACCOUNT; only you see it). Without the
    sign we ask a question that only you can answer. We answer and delete it within one month.
  </p>
  <p>
    <strong>If you played as a guest</strong> and the game is gone from your phone, nothing links the account to you, so we usually cannot find it. It is deleted
    automatically after 12 months without use.
  </p>

  <h2>What is deleted</h2>
  <ul>
    <li>your account number and key, player name and the sign behind it, friend code, and the link to your Google Play Games profile;</li>
    <li>coins, Frostiks, trophies, match results, your profile and your place in RANKS;</li>
    <li>your friends, friend requests, blocked players and last opponents, and your place in other players' friends lists;</li>
    <li>name reports from you and about you.</li>
  </ul>

  <h2>What is kept, and for how long</h2>
  <ul>
    <li><strong>Matches of the last 7 days</strong>, without your name and account number: until 7 days after the match.</li>
    <li><strong>Error lines</strong> at our hosting provider Cloudflare, without IP address, account number or name: at most 7 days.</li>
    <li><strong>Recovery copies</strong> of the server at Cloudflare: up to 30 days.</li>
    <li>
      <strong>Your old account number in other players' accounts</strong>: in their list of last opponents until newer ones take its
      place, if they joined through your invitation until they have finished 3 matches, and if they blocked you until they next open
      their friends list. Your name is not there. The number leads to nothing any more.
    </li>
    <li><strong>Counters without accounts or names</strong>, such as how many matches were played on a day: no limit.</li>
    <li><strong>Emails you send us</strong>: for as long as needed to answer you.</li>
  </ul>
  <p>
    Data Google collected for ads or Google Play Games is held by Google. You can delete your Play Games profile in the Play Games settings on your phone or at
    <a href="https://myaccount.google.com" rel="noopener">myaccount.google.com</a>. More in our
    <a href="{base}/frostik-fighters/privacy/">privacy policy</a>.
  </p>

  <h2>Contact</h2>
  <p class="addr">
    JASPERO d.o.o.<br />
    Drniška ulica 9<br />
    Osijek, Croatia<br />
    OIB 38473301731<br />
    <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a>
  </p>
</article>

<style>
  .policy {
    max-width: 48rem;
    margin: 0 auto;
    padding: 3rem 1.25rem 4rem;
    width: 100%;
    font-size: 1rem;
  }
  .crumb { margin: 0 0 2rem; font-size: .86rem; }
  .crumb a { color: var(--accent); text-decoration: none; }
  .crumb a:hover { text-decoration: underline; }
  h1 { font-size: clamp(1.7rem, 4vw, 2.2rem); letter-spacing: -.025em; margin: 0 0 .4rem; font-weight: 800; }
  .lead { font-size: 1.05rem; color: #c8d0da; margin: 0 0 2.5rem; }
  h2 {
    font-size: 1.2rem;
    margin: 2.75rem 0 .7rem;
    letter-spacing: -.015em;
    font-weight: 700;
    padding-bottom: .45rem;
    border-bottom: 1px solid var(--line);
  }
  p { color: #bcc5d0; margin: 0 0 1rem; }
  strong { color: var(--text); }
  ul, ol { padding-left: 1.35rem; margin: 0 0 1rem; color: #bcc5d0; }
  li { margin: .4rem 0; }
  a { color: var(--accent); }
  .addr {
    background: var(--bg-card);
    border: 1px solid var(--line);
    border-radius: 6px;
    padding: .9rem 1.1rem;
    font-size: .9rem;
    line-height: 1.7;
  }
</style>
