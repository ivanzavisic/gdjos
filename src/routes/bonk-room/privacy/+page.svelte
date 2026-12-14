<script>
  import { base } from '$app/paths';

  /*
   * BONK ROOM's own policy (Android, Google Play). All ages, mixed audience (Google Play Families Policy):
   * a neutral age question on first launch splits players into "under 13" and "13+".
   * The Google Play listing and the game link to THIS URL — keep the route /bonk-room/privacy/.
   */
  const updated = '15 December 2026';
</script>

<svelte:head>
  <title>BONK ROOM Privacy Policy | GameDevJug</title>
  <meta
    name="description"
    content="What data BONK ROOM, the all-ages Android game by GameDevJug, collects, why, who it is shared with, and your rights."
  />
</svelte:head>

<article class="policy">
  <p class="crumb"><a href="{base}/">&larr; GameDevJug</a></p>

  <h1>BONK ROOM Privacy Policy</h1>
  <p class="meta">Last updated: {updated}</p>

  <p class="lead">
    This policy covers <strong>BONK ROOM</strong>, our bouncy blob arena game for Android phones, made for <strong>players of all ages</strong>. In short: the game has <strong>no accounts</strong>, progress stays <strong>on your phone</strong>, children get only <strong>non-personalised, G-rated ads</strong>, and online leaderboards and nicknames are only for players 13 and over.
  </p>

  <h2>1. Who we are</h2>
  <p>
    <strong>JASPERO d.o.o.</strong> ("we", "us") &mdash; a limited liability company registered in Croatia,
    OIB 38473301731, Drniška ulica 9, Osijek, Croatia &mdash; is the <em>data controller</em> for BONK ROOM.
    <strong>GameDevJug</strong> is the studio brand BONK ROOM is made under. BONK ROOM may appear on Google Play
    under the developer account of our publishing partner; we remain responsible for the data described here.
  </p>
  <p>Privacy contact (also for parents): <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a></p>

  <h2>2. Players of all ages, and the age question</h2>
  <p>
    BONK ROOM is made for players of all ages, including children under 13. The first time the game starts it asks
    for the player's <strong>year of birth</strong>. The year itself is <strong>not stored and not sent anywhere</strong>:
    the game only keeps, on the phone, whether the player is <strong>under 13</strong> or <strong>13 or over</strong>.
    Nothing described in sections 4 and 5 starts before this question is answered.
  </p>
  <p>For players <strong>under 13</strong>:</p>
  <ul>
    <li>ads are shown only in Google's child-directed mode: <strong>no personalised ads, no advertising ID,
      no remarketing</strong>, and only ads rated suitable for general audiences (G), from Google's
      Families-certified ad network;</li>
    <li>the game does <strong>not</strong> use Google Play Games, has no online leaderboards, no nickname and
      never shows the consent message for ads;</li>
    <li>links that leave the game (such as this policy) first ask a simple question meant for a grown-up.</li>
  </ul>
  <p>The game has no chat, no sharing, no accounts of its own, no in-app purchases and does not use your location.</p>

  <h2>3. Data that stays on your phone</h2>
  <p>
    BONK ROOM saves the following in the game's private storage on your device. It is never sent to us &mdash; we run
    no servers for BONK ROOM and cannot see it:
  </p>
  <ul>
    <li>rooms unlocked, stars and your total bonks;</li>
    <li>settings (sound, music, vibration);</li>
    <li>whether the player is under 13 or 13 and over (never the year of birth);</li>
    <li>players 13 and over: your nickname (see section 5a).</li>
  </ul>
  <p>Uninstalling the game deletes this data.</p>

  <h2>4. Advertising (Google AdMob)</h2>
  <p>
    BONK ROOM is free and shows ads: an ad break after every 4th round you finish, and an optional ad you can choose to watch for one extra heart after losing a room (if no ad is available, you get the heart anyway). Ads are provided by <strong>Google AdMob</strong>
    (Google LLC / Google Ireland Ltd). No ad is shown when the game starts or while you are playing. To show and
    measure ads and to prevent ad fraud, the AdMob software in the game collects:
  </p>
  <table>
    <thead><tr><th>Data</th><th>Why</th></tr></thead>
    <tbody>
      <tr><td>IP address (used to estimate approximate location, e.g. country)</td><td>Showing ads that fit the region, fraud prevention</td></tr>
      <tr><td>Device and app information (model, OS version, language, app version)</td><td>Showing ads that work on the device</td></tr>
      <tr><td>Ad interactions (ads shown, taps, whether a rewarded ad was watched to the end)</td><td>Measurement, giving the reward, fraud prevention</td></tr>
      <tr><td>Crash and diagnostic data from the ads software</td><td>Keeping ads working</td></tr>
      <tr><td>Advertising ID of the device &mdash; <strong>players 13 and over only</strong></td><td>Ad selection, frequency capping, measurement, fraud prevention</td></tr>
    </tbody>
  </table>
  <p>
    <strong>Under 13:</strong> requests are marked as child-directed and under the age of consent, so Google does not use
    the advertising ID, does not personalise ads and does not build a profile.
  </p>
  <p>
    <strong>13 and over (EEA, UK, Switzerland):</strong> before any personalised ads are shown, the game asks for your
    consent using Google's consent message. You can change your choice at any time in <strong>Settings &rarr; Ad
    privacy</strong>. If you do not consent, you may still see non-personalised ads. Everywhere, you can reset or
    delete your advertising ID, or opt out of personalised ads, in your phone's settings.
  </p>
  <p>
    Google processes this data under its own policies:
    <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">How Google uses information
    from apps that use its services</a> and the
    <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>. We never receive
    advertising IDs or IP addresses ourselves &mdash; we only see totals (for example, how many ads were shown).
  </p>

  <h2>5. Online leaderboards (Google Play Games) &mdash; 13 and over only</h2>
  <p>
    Players <strong>13 and over</strong> can see the <strong>RANKS</strong> screen, which uses <strong>Google Play
    Games</strong> (Google LLC / Google Ireland Ltd). If you are signed in to Google Play Games on your phone, the game
    signs you in automatically; you can play without it. When signed in, the game sends to Google Play Games your
    <strong>total bonks</strong>, your <strong>total stars</strong> and your in-game <strong>nickname</strong>. Other
    players see your nickname, rank, bonks and stars &mdash; never your Google account name, email or photo. Manage or
    delete your Play Games profile in the Google Play Games settings or at
    <a href="https://myaccount.google.com" rel="noopener">myaccount.google.com</a>.
  </p>
  <h3>5a. Nicknames (13 and over), and reporting names</h3>
  <p>
    Players 13 and over get a random nickname made of preset words and can type their own. Nicknames are shown to
    everyone in RANKS, so please <strong>do not use your real name</strong> or anything that identifies you. Rude,
    sexual, hateful or bullying names, names about drugs or violence, and names that pretend to be us or Google are
    not allowed; the game blocks many such words before a name is saved.
  </p>
  <p>
    In RANKS you can tap another player's row and choose <strong>Report name</strong>. This opens your email app with
    a message to us containing the reported nickname, its rank and score and its Google Play Games player ID. We check
    every report and, if the name breaks these rules, hide it for all players by adding that player ID or name to a
    public list on this website (<a href="{base}/bonk-room/blocked.txt">gamedevjug.org/bonk-room/blocked.txt</a>),
    which the game downloads. A hidden player shows as "Player". We keep report emails only as long as needed.
  </p>
  <p>For players under 13 the game never starts Google Play Games, has no nickname and downloads nothing.</p>

  <h2>6. Why we process data, and our legal basis</h2>
  <table>
    <thead><tr><th>Purpose</th><th>Legal basis (GDPR Art. 6)</th></tr></thead>
    <tbody>
      <tr><td>Personalised ads (13+, EEA, UK, Switzerland)</td><td>Your consent (Art. 6(1)(a)), which you can withdraw in Settings &rarr; Ad privacy</td></tr>
      <tr><td>Non-personalised and child-directed ads, ad measurement and fraud prevention</td><td>Legitimate interests (Art. 6(1)(f)) &mdash; funding a free game</td></tr>
      <tr><td>Online leaderboards through Google Play Games (13+)</td><td>Performance of the service you use (Art. 6(1)(b)); you can play without signing in</td></tr>
      <tr><td>Responding to privacy or support requests</td><td>Legal obligation (Art. 6(1)(c)) / legitimate interests</td></tr>
    </tbody>
  </table>
  <p>We do <strong>not sell</strong> personal data.</p>

  <h2>7. Children and parents</h2>
  <p>
    We comply with the Google Play Families Policy and the US Children's Online Privacy Protection Act (COPPA).
    We do not knowingly collect personal information from children under 13 beyond what Google's child-directed ad
    serving needs to show a non-personalised ad (section 4). Parents and guardians can contact us at
    <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a> with any question, or to ask us to help delete a
    child's data; uninstalling the game removes everything stored on the phone.
  </p>

  <h2>8. International transfers</h2>
  <p>
    Google may process ad and Play Games data outside the European Economic Area, including in the United States.
    Such transfers are covered by Google's safeguards under GDPR Chapter V (the EU&ndash;US Data Privacy Framework and
    the European Commission's Standard Contractual Clauses).
  </p>

  <h2>9. How long data is kept</h2>
  <ul>
    <li><strong>Game data on the phone</strong> &mdash; until the game is uninstalled (or progress is reset).</li>
    <li><strong>Ad data</strong> &mdash; kept by Google according to its retention policies.</li>
    <li><strong>Leaderboard scores</strong> &mdash; kept by Google Play Games while your Play Games profile exists.</li>
    <li><strong>Emails you send us</strong> &mdash; for as long as needed to answer you, then deleted.</li>
  </ul>

  <h2>10. Your rights</h2>
  <p>
    If you are in the EEA or UK, you have the right to access, correct or delete personal data, to restrict or
    object to processing, to withdraw consent at any time, and to data portability. Because BONK ROOM has no accounts
    and we hold no data that identifies you, most requests are handled on the phone (uninstall, reset the
    advertising ID, delete your Play Games profile) or with Google. You can always email
    <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a>; we respond within one month. You may complain to
    a data protection authority: in Croatia AZOP (<a href="https://azop.hr" rel="noopener">azop.hr</a>), or the
    authority where you live. We do not sell personal information and will not discriminate against you for
    exercising your rights (California and other US states).
  </p>

  <h2>11. Security</h2>
  <p>
    Game data stays in the app's private storage. Data sent by the ads software and to Google Play Games travels over
    encrypted connections (HTTPS/TLS).
  </p>

  <h2>12. Changes to this policy</h2>
  <p>
    We update this policy when BONK ROOM changes. The "last updated" date always shows the current version. If a change
    materially affects you, we will tell you in the game before it takes effect.
  </p>

  <h2>13. Contact</h2>
  <p>Questions about this policy or your data: <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a></p>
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
