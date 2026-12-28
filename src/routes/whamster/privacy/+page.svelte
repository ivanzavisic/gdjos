<script>
  import { base } from '$app/paths';

  /*
   * WHAMSTER's own policy (Android, Google Play), modelled on ROAD RUSH's. No accounts and no servers of ours; ads through
   * Google AdMob (a full-screen ad only from the RUN OVER page and at least 4 minutes of play apart, plus one optional rewarded
   * ad per run to CONTINUE, with Google's consent message) and online RANKS through one Google Play Games leaderboard.
   * Nicknames: a random preset name, or one the player types (section 4a: word filter, Report name, blocklist at
   * static/whamster/blocked.txt). Saves travel to a new phone through Android's own backup (section 2a).
   * The game (Settings -> Privacy) and the Google Play listing link to THIS URL: keep the route /whamster/privacy/.
   * If the ad rule in the game changes (AdRule.kt), change section 3 here too.
   */
  const updated = '28 December 2026';
</script>

<svelte:head>
  <title>WHAMSTER Privacy Policy | GameDevJug</title>
  <meta
    name="description"
    content="What data WHAMSTER, the Android endless hamster-ball game by GameDevJug, collects, why, who it is shared with, and your rights."
  />
</svelte:head>

<article class="policy">
  <p class="crumb"><a href="{base}/">&larr; GameDevJug</a></p>

  <h1>WHAMSTER Privacy Policy</h1>
  <p class="meta">Last updated: {updated}</p>

  <p class="lead">
    This policy covers <strong>WHAMSTER</strong>, our endless game for Android phones in which you draw the road for a hamster in a ball, distributed
    through Google Play. In short: the game has <strong>no accounts of its own</strong>, your best distance, coins, missions and settings stay
    <strong>on your phone</strong>, and the only data that leaves it is what Google needs to show ads and, if
    you are signed in to Google Play Games, your nickname and best distance for the online RANKS.
  </p>

  <h2>1. Who we are</h2>
  <p>
    <strong>JASPERO d.o.o.</strong> ("we", "us") &mdash; a limited liability company registered in Croatia,
    OIB 38473301731, Drniška ulica 9, Osijek, Croatia &mdash; is the <em>data controller</em> for WHAMSTER.
    <strong>GameDevJug</strong> is the studio brand WHAMSTER is made under. WHAMSTER may appear on Google Play
    under the developer account of our publishing partner; we remain responsible for the data described here.
  </p>
  <p>Privacy contact: <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a></p>

  <h2>2. Data that stays on your phone</h2>
  <p>
    WHAMSTER saves the following on your device, in the game's private storage. It is never sent to us &mdash;
    we do not run any servers for WHAMSTER and cannot see it (the only exception is the RANKS distance described in
    section&nbsp;4, which goes to Google Play Games, not to us):
  </p>
  <ul>
    <li>your best distance, of all time and of this week;</li>
    <li>your coins, the suits and balls you own and wear, your missions and comic issues;</li>
    <li>counters: how many runs you have finished, how long you have played, and the play time since the last ad;</li>
    <li>settings (sound, music, vibration, left hand);</li>
    <li>
      your in-game <strong>nickname</strong>: a random one made of preset words (for example "CheekyNut42"), or
      one you type yourself in Settings &rarr; Name (see section 4a).
    </li>
  </ul>
  <p>Uninstalling the game deletes this data from your phone.</p>

  <h3>2a. Android backup</h3>
  <p>
    If <strong>backup</strong> is switched on in your phone's settings, Android keeps a copy of the game data listed above in
    <strong>your own Google account</strong>, so that your coins and best distance can come back on a new phone. This is a
    service of Google for you; the copy is not sent to us and we cannot see it. Your ad choices are not part of it. You can
    switch backup off and delete the copies in your phone's settings (Settings &rarr; Google &rarr; Backup) or in Google Drive
    under Backups.
  </p>

  <h2>3. Advertising (Google AdMob)</h2>
  <p>
    WHAMSTER is free and shows ads: sometimes a full-screen ad when you leave the page that follows a run, at least 4 minutes of play
    after the last one &mdash; always between runs, never during one. After a run ends you may also choose to watch an ad to continue that run
    once (CONTINUE): this ad only plays if you tap that button. There are no banner ads. Ads are provided by <strong>Google AdMob</strong>
    (Google LLC / Google Ireland Ltd). To choose, show and measure ads, and to prevent ad fraud, the AdMob software
    in the game collects:
  </p>
  <table>
    <thead><tr><th>Data</th><th>Why</th></tr></thead>
    <tbody>
      <tr><td>Advertising ID of your device</td><td>Ad selection, frequency capping, measurement, fraud prevention</td></tr>
      <tr><td>IP address (used to estimate your approximate location, e.g. country)</td><td>Showing ads relevant to your region, fraud prevention</td></tr>
      <tr><td>Device and app information (model, OS version, language, app version)</td><td>Showing ads that work on your device</td></tr>
      <tr><td>Ad interactions (ads shown, taps)</td><td>Measurement, fraud prevention</td></tr>
      <tr><td>Crash and diagnostic data from the ads software</td><td>Keeping ads working</td></tr>
    </tbody>
  </table>
  <p>
    Google processes this data under its own policies:
    <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">How Google uses information
    from apps that use its services</a> and the
    <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>. We never receive
    your advertising ID or IP address ourselves &mdash; we only see totals (for example, how many ads were shown).
  </p>
  <p>
    <strong>Your choice (EEA, UK, Switzerland).</strong> Before any personalised ads are shown, the game asks
    for your consent using Google's consent message. You can change your choice at any time in
    <strong>Settings &rarr; Ad privacy</strong>. If you do not consent, you may still see non-personalised ads.
  </p>
  <p>
    <strong>Everywhere:</strong> you can reset or delete your advertising ID, or opt out of personalised ads, in
    your phone's settings (Settings &rarr; Google &rarr; Ads, or Settings &rarr; Privacy &rarr; Ads).
  </p>

  <h2>4. Google Play and online RANKS (Google Play Games)</h2>
  <p>
    Downloads, updates and crash reports for WHAMSTER are handled by Google Play under Google's terms. If your
    phone is set to share usage and diagnostics with Google, Google may give us anonymous crash and performance
    reports.
  </p>
  <p>
    The <strong>RANKS</strong> screen (online leaderboard) uses <strong>Google Play Games</strong>
    (Google LLC / Google Ireland Ltd). If you are signed in to Google Play Games on your phone, the game signs
    you in automatically; otherwise RANKS asks you to sign in, and you can simply not do so. When you are
    signed in, the game sends to Google Play Games:
  </p>
  <ul>
    <li>your best distance of all time and of this week;</li>
    <li>your in-game nickname (a random preset name such as "CheekyNut42", or a name you typed).</li>
  </ul>
  <p>
    Google links this to your Google Play Games player profile. Other players can see your
    <strong>nickname, rank and best distance</strong> in RANKS &mdash; never your Google account name, email or
    photo. We use this data only to show the leaderboard. Google Play Games processes it under the
    <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>; you can manage or
    delete your Play Games profile and its data in the Google Play Games settings on your phone or at
    <a href="https://myaccount.google.com" rel="noopener">myaccount.google.com</a>.
  </p>

  <h3>4a. Nicknames you type, and reporting names</h3>
  <p>
    Your nickname is shown to everyone in RANKS, so please <strong>do not use your real full name</strong> or anything
    that identifies you. Nicknames are 3&ndash;16 letters or numbers. These are not allowed: rude, sexual, hateful or
    bullying names, names about drugs or violence, and names that pretend to be us or Google. The game blocks many
    such words before a name is saved.
  </p>
  <p>
    In RANKS you can tap another player's row and choose <strong>Report name</strong>. This opens your email app with
    a message to us containing the reported nickname, its rank, its distance and its Google Play Games player ID. The
    name is hidden on your phone straight away. We check every report and, if the name breaks these rules, hide it
    for all players by adding that player ID or name to a public list on this website
    (<a href="{base}/whamster/blocked.txt">gamedevjug.org/whamster/blocked.txt</a>), which the game downloads each
    time it starts. A hidden player shows as "Player" in RANKS, and their typed name is reset to a random preset
    name. We keep report emails only as long as needed to handle them.
  </p>

  <h2>5. Why we process data, and our legal basis</h2>
  <table>
    <thead><tr><th>Purpose</th><th>Legal basis (GDPR Art. 6)</th></tr></thead>
    <tbody>
      <tr><td>Personalised ads (EEA, UK, Switzerland)</td><td>Your consent (Art. 6(1)(a)), which you can withdraw in Settings &rarr; Ad privacy</td></tr>
      <tr><td>Non-personalised ads, ad measurement and fraud prevention</td><td>Legitimate interests (Art. 6(1)(f)) &mdash; funding a free game</td></tr>
      <tr><td>Online RANKS (leaderboard through Google Play Games)</td><td>Performance of the service you use (Art. 6(1)(b)) &mdash; showing you and others the leaderboard; you can play without signing in</td></tr>
      <tr><td>Handling name reports and hiding names that break the rules (section 4a)</td><td>Legitimate interests (Art. 6(1)(f)) &mdash; keeping RANKS safe for players</td></tr>
      <tr><td>Responding to your privacy or support requests</td><td>Legal obligation (Art. 6(1)(c)) / legitimate interests</td></tr>
    </tbody>
  </table>
  <p>We do <strong>not sell</strong> your personal data. WHAMSTER has no chat and no in-app purchases.</p>

  <h2>6. International transfers</h2>
  <p>
    Google may process ad and Play Games data outside the European Economic Area, including in the United States. Such
    transfers are covered by Google's safeguards under GDPR Chapter V (the EU&ndash;US Data Privacy Framework
    and the European Commission's Standard Contractual Clauses).
  </p>

  <h2>7. How long data is kept</h2>
  <ul>
    <li><strong>Game data on your phone</strong> &mdash; until you uninstall the game; a backup copy in your own Google account until you or Google delete it.</li>
    <li><strong>Ad data</strong> &mdash; kept by Google according to its retention policies.</li>
    <li><strong>RANKS distance and nickname</strong> &mdash; kept by Google Play Games while your Play Games
      profile exists, or until you delete it.</li>
    <li><strong>Emails you send us</strong> (including name reports) &mdash; for as long as needed to answer you, and then deleted.</li>
  </ul>

  <h2>8. Children</h2>
  <p>
    WHAMSTER is intended for players aged 13 and over and is not directed at children under 13. We do not
    knowingly collect personal data from children under 13. Where local law sets a higher age of digital
    consent, a parent or guardian must agree. If you believe a child's data has been collected, contact us and
    we will help remove it.
  </p>

  <h2>9. Your rights</h2>
  <p>If you are in the EEA or UK, you have the right to:</p>
  <ul>
    <li>access, correct or delete personal data held about you;</li>
    <li>restrict or object to processing, including processing based on legitimate interests;</li>
    <li>withdraw consent at any time (Settings &rarr; Ad privacy);</li>
    <li>data portability.</li>
  </ul>
  <p>
    Because WHAMSTER has no accounts of its own and we hold no data that identifies you, most requests are handled
    directly on your phone (uninstall, reset your advertising ID, delete your Play Games profile) or with Google.
    You can always email <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a> and we will help; we
    respond within one month.
  </p>
  <p>
    You may complain to a data protection authority. In Croatia this is the Personal Data Protection Agency
    (AZOP, <a href="https://azop.hr" rel="noopener">azop.hr</a>); you may also complain to the authority where
    you live.
  </p>
  <h3>Residents of California and other US states</h3>
  <p>
    We do not sell personal information. Ads in WHAMSTER may be personalised by Google unless you opt out in your
    phone's ad settings. You may contact us using the address above; we will not discriminate against you for
    exercising your rights.
  </p>

  <h2>10. Security</h2>
  <p>
    Game data stays in the app's private storage on your phone. Data sent by the ads software and to Google Play
    Games travels over encrypted connections (HTTPS/TLS).
  </p>

  <h2>11. Changes to this policy</h2>
  <p>
    We will update this policy when WHAMSTER changes (for example, when we add a feature). The "last updated"
    date always shows the current version. If a change materially affects you, we will tell you in the game
    before it takes effect.
  </p>

  <h2>12. Contact</h2>
  <p>
    Questions about this policy or your data:
    <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a>
  </p>
  <p class="addr">
    JASPERO d.o.o.<br />
    Drniška ulica 9<br />
    Osijek, Croatia<br />
    OIB 38473301731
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
  .meta { color: var(--muted); font-size: .88rem; margin: 0 0 1.75rem; }
  .lead { font-size: 1.05rem; color: #c8d0da; margin: 0 0 2.5rem; }
  h2 {
    font-size: 1.2rem;
    margin: 2.75rem 0 .7rem;
    letter-spacing: -.015em;
    font-weight: 700;
    padding-bottom: .45rem;
    border-bottom: 1px solid var(--line);
  }
  h3 { font-size: 1rem; margin: 1.9rem 0 .5rem; font-weight: 700; }
  p { color: #bcc5d0; margin: 0 0 1rem; }
  strong { color: var(--text); }
  em { color: var(--muted); }
  ul { padding-left: 1.35rem; margin: 0 0 1rem; color: #bcc5d0; }
  li { margin: .4rem 0; }
  a { color: var(--accent); }
  table { border-collapse: collapse; width: 100%; margin: 1rem 0 1.5rem; font-size: .9rem; display: block; overflow-x: auto; }
  th, td { border: 1px solid var(--line); padding: .6rem .75rem; text-align: left; vertical-align: top; color: #bcc5d0; }
  th { background: var(--bg-card); color: var(--text); font-weight: 600; }
  .addr {
    background: var(--bg-card);
    border: 1px solid var(--line);
    border-radius: 6px;
    padding: .9rem 1.1rem;
    font-size: .9rem;
    line-height: 1.7;
  }
</style>
