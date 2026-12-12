<script>
  import { base } from '$app/paths';

  /*
   * RACING MANIA's own policy (Android, Google Play), modelled on ROAD RUSH's. No accounts and no Play Games. Ads
   * through Google AdMob (one full-screen ad after every 3 finished races and after every finished 1v1 race, with Google's consent
   * message). Live 1v1 (friend rooms + online matchmaking) through Firebase Realtime Database in Belgium with an
   * anonymous Firebase sign-in (section 4).
   * The game (Settings -> Privacy) and the Google Play listing link to THIS URL: keep the route /racing-mania/privacy/.
   * If the ad rule (Ads.EVERY, Ads.DUEL_EVERY) or what a 1v1 sends changes, change sections 3 and 4 here too.
   */
  const updated = '12 December 2026';
</script>

<svelte:head>
  <title>RACING MANIA Privacy Policy | GameDevJug</title>
  <meta
    name="description"
    content="What data RACING MANIA, the Android racing game by GameDevJug, collects, why, who it is shared with, and your rights."
  />
</svelte:head>

<article class="policy">
  <p class="crumb"><a href="{base}/">&larr; GameDevJug</a></p>

  <h1>RACING MANIA Privacy Policy</h1>
  <p class="meta">Last updated: {updated}</p>

  <p class="lead">
    This policy covers <strong>RACING MANIA</strong>, our circuit racing game for Android phones, distributed
    through Google Play. In short: the game has <strong>no accounts and no names</strong>, your progress and
    settings stay <strong>on your phone</strong>, and the only data that leaves it is what Google needs to show ads
    and, while you race someone live (1V1), your car's position on the track.
  </p>

  <h2>1. Who we are</h2>
  <p>
    <strong>JASPERO d.o.o.</strong> ("we", "us") &mdash; a limited liability company registered in Croatia,
    OIB 38473301731, Drniška ulica 9, Osijek, Croatia &mdash; is the <em>data controller</em> for RACING MANIA.
    <strong>GameDevJug</strong> is the studio brand RACING MANIA is made under. RACING MANIA may appear on Google
    Play under the developer account of our publishing partner; we remain responsible for the data described here.
  </p>
  <p>Privacy contact: <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a></p>

  <h2>2. Data that stays on your phone</h2>
  <p>RACING MANIA saves the following on your device, in the game's private storage. It is never sent to us:</p>
  <ul>
    <li>your best place and best time on each map, and which maps are open;</li>
    <li>the car you chose;</li>
    <li>a counter of finished races since the last ad;</li>
    <li>settings (sound, vibration).</li>
  </ul>
  <p>Uninstalling the game deletes this data.</p>

  <h2>3. Advertising (Google AdMob)</h2>
  <p>
    RACING MANIA is free and shows ads: one full-screen ad after every 3 finished races, and one after every
    finished 1V1 race, always between races, never during one. There are no banner ads and no ads you watch for a reward. Ads are provided by
    <strong>Google AdMob</strong> (Google LLC / Google Ireland Ltd). To choose, show and measure ads, and to prevent
    ad fraud, the AdMob software in the game collects:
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

  <h2>4. Live 1V1 races (Google Firebase)</h2>
  <p>
    <strong>1V1 WITH A FRIEND</strong> and <strong>1V1 ONLINE</strong> let two phones race each other live. The two
    phones exchange messages through <strong>Firebase Realtime Database</strong> (Google LLC / Google Ireland Ltd),
    with the database located in Belgium (EU). The game only connects to it when you open a 1V1 screen. To take
    part, the game signs in to Firebase <strong>anonymously</strong>: Firebase gives the app a random user ID that is
    not linked to your name, email or Google account. A 1V1 sends:
  </p>
  <table>
    <thead><tr><th>Data</th><th>Why</th></tr></thead>
    <tbody>
      <tr><td>A random room code (4 digits for a friend's room; a random code for an online match)</td><td>Bringing the two phones together</td></tr>
      <tr><td>The map number and your car type</td><td>Racing the same map and drawing your car on the other phone</td></tr>
      <tr><td>Your car's position, speed and direction (20 times a second during a race) and your finish time</td><td>Showing your car on the other phone and deciding who won</td></tr>
      <tr><td>Clock readings of your phone</td><td>Starting the race at the same moment on both phones</td></tr>
      <tr><td>The anonymous Firebase user ID and, as with any internet connection, your IP address</td><td>Letting only the game use the database (security rules), and delivering the messages</td></tr>
    </tbody>
  </table>
  <p>
    The other player sees only your car, its type and your race time &mdash; never a name or anything about you.
    There is no chat. Race messages are deleted from the database when you leave the 1V1 or lose your connection;
    an online-match waiting entry (a room code and a time) is replaced within seconds. Firebase may keep technical
    logs under Google's terms. Google processes this data under the
    <a href="https://firebase.google.com/support/privacy" rel="noopener">Firebase privacy and security terms</a>
    and the <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>.
  </p>
  <p>
    Downloads, updates and crash reports for RACING MANIA are handled by Google Play under Google's terms. If your
    phone is set to share usage and diagnostics with Google, Google may give us anonymous crash and performance
    reports.
  </p>

  <h2>5. Why we process data, and our legal basis</h2>
  <table>
    <thead><tr><th>Purpose</th><th>Legal basis (GDPR Art. 6)</th></tr></thead>
    <tbody>
      <tr><td>Personalised ads (EEA, UK, Switzerland)</td><td>Your consent (Art. 6(1)(a)), which you can withdraw in Settings &rarr; Ad privacy</td></tr>
      <tr><td>Non-personalised ads, ad measurement and fraud prevention</td><td>Legitimate interests (Art. 6(1)(f)) &mdash; funding a free game</td></tr>
      <tr><td>Live 1V1 races through Firebase</td><td>Performance of the service you ask for (Art. 6(1)(b)) &mdash; only when you open a 1V1</td></tr>
      <tr><td>Responding to your privacy or support requests</td><td>Legal obligation (Art. 6(1)(c)) / legitimate interests</td></tr>
    </tbody>
  </table>
  <p>We do <strong>not sell</strong> your personal data. RACING MANIA has no chat and no in-app purchases.</p>

  <h2>6. International transfers</h2>
  <p>
    The 1V1 database is in the EU (Belgium). Google may process ad data, and support data for Firebase, outside the
    European Economic Area, including in the United States. Such transfers are covered by Google's safeguards under
    GDPR Chapter V (the EU&ndash;US Data Privacy Framework and the European Commission's Standard Contractual
    Clauses).
  </p>

  <h2>7. How long data is kept</h2>
  <ul>
    <li><strong>Game data on your phone</strong> &mdash; until you uninstall the game.</li>
    <li><strong>1V1 race messages</strong> &mdash; deleted when you leave the 1V1 or disconnect.</li>
    <li><strong>The anonymous Firebase user ID</strong> &mdash; kept by Firebase so the game can sign in again; it
      is not linked to you, and we delete it on request.</li>
    <li><strong>Ad data</strong> &mdash; kept by Google according to its retention policies.</li>
    <li><strong>Emails you send us</strong> &mdash; for as long as needed to answer you, and then deleted.</li>
  </ul>

  <h2>8. Children</h2>
  <p>
    RACING MANIA is intended for players aged 13 and over and is not directed at children under 13. We do not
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
    Because RACING MANIA has no accounts and we hold no data that identifies you, most requests are handled
    directly on your phone (uninstall, reset your advertising ID) or with Google. You can always email
    <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a> and we will help; we respond within one month.
  </p>
  <p>
    You may complain to a data protection authority. In Croatia this is the Personal Data Protection Agency
    (AZOP, <a href="https://azop.hr" rel="noopener">azop.hr</a>); you may also complain to the authority where
    you live.
  </p>
  <h3>Residents of California and other US states</h3>
  <p>
    We do not sell personal information. Ads in RACING MANIA may be personalised by Google unless you opt out in
    your phone's ad settings. You may contact us using the address above; we will not discriminate against you for
    exercising your rights.
  </p>

  <h2>10. Security</h2>
  <p>
    Game data stays in the app's private storage on your phone. Data sent by the ads software and to Firebase
    travels over encrypted connections (HTTPS/TLS). The 1V1 database accepts only signed-in copies of the game,
    and only small, checked messages.
  </p>

  <h2>11. Changes to this policy</h2>
  <p>
    We will update this policy when RACING MANIA changes (for example, when we add a feature). The "last updated"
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
