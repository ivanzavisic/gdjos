<script>
  import { base } from '$app/paths';

  /*
   * FROSTIK FIGHTERS: SPELL WARS' own policy (Android, Google Play). Unlike our other Android games it HAS accounts and
   * a server of ours (Cloudflare Workers and Durable Objects). Written from the code: server/src (player.js, room.js,
   * small.js, util.js, wrangler.jsonc), app Ads.kt, Account.kt, Links.kt, Prefs.kt, Keys.kt, Keep.kt.
   * The game (SETTINGS -> PRIVACY) and the Google Play listing link to THIS URL: keep the route /frostik-fighters/privacy/.
   * If one of these changes, change the page too: what the server keeps and how long (section 8), the logs
   * (`observability` in wrangler.jsonc, `fault` in util.js), where the data lives (`HOME` and `home` in util.js: the EU), the ad rule (Ads.FREE, Ads.GAP), what other players see (section 4).
   */
  const updated = '28 December 2026';
</script>

<svelte:head>
  <title>Frostik Fighters: Spell Wars Privacy Policy | GameDevJug</title>
  <meta
    name="description"
    content="What data Frostik Fighters: Spell Wars, the Android online battle game by GameDevJug, collects, why, who sees it, how long it is kept, and how to delete your account."
  />
</svelte:head>

<article class="policy">
  <p class="crumb"><a href="{base}/">&larr; GameDevJug</a></p>

  <h1>Frostik Fighters: Spell Wars Privacy Policy</h1>
  <p class="meta">Last updated: {updated}</p>

  <p class="lead">
    This policy covers <strong>Frostik Fighters: Spell Wars</strong> ("Frostik Fighters", "the game"), our online battle
    game for Android phones, distributed through Google Play. In short: the game makes an <strong>account with an invented
    number</strong> for you. We never ask for your real name, email address or phone number. Your game progress is kept on
    <strong>our server</strong>, other players see your player name and results, and Google shows ads. You can
    <strong>delete your account in the game</strong> at any time.
  </p>

  <h2>1. Who we are</h2>
  <p>
    <strong>JASPERO d.o.o.</strong> ("we", "us") &mdash; a limited liability company registered in Croatia,
    OIB 38473301731, Drniška ulica 9, Osijek, Croatia &mdash; is the <em>data controller</em> for Frostik Fighters.
    <strong>GameDevJug</strong> is the studio brand Frostik Fighters is made under. Frostik Fighters may appear on Google
    Play under the developer account of our publishing partner; we remain responsible for the data described here.
  </p>
  <p>Privacy contact: <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a></p>

  <h2>2. Your account and what our server keeps</h2>
  <p>
    The first time the game is online, our server makes a <strong>guest account</strong>: a random account number and a
    random secret key. The key stays on your phone; the server keeps only a fingerprint (hash) of it, to recognise your phone.
    Neither is made from anything on your device. For your account the server keeps:
  </p>
  <table>
    <thead><tr><th>Data</th><th>Why</th></tr></thead>
    <tbody>
      <tr><td>Account number, fingerprints of the keys of your last 5 phones, when the account was made, when it was last used</td><td>Signing you in; deleting guest accounts nobody uses</td></tr>
      <tr><td>Google Play Games player ID, only if you sign in (section 3)</td><td>Getting your account back on another phone</td></tr>
      <tr><td>Player name (invented for you, or typed by you), the Frostik on your profile, your friend code, whether others may see your stats</td><td>Showing you to other players and friends</td></tr>
      <tr><td>A short sign behind your name (like #K7QM)</td><td>Only you see it, in SETTINGS &rarr; ACCOUNT. It helps to prove that an account is yours if you write to us</td></tr>
      <tr><td>Trophies, coins, the Frostiks you own, rewards used, daily limits</td><td>Your game progress</td></tr>
      <tr><td>Match results: wins, losses, matches left early, winning streaks, duos played, how often you played and won with each Frostik, the team you fielded last, and what the last match paid</td><td>Your profile, fair opponents, paying each match once</td></tr>
      <tr><td>Your last 10 opponents: account number, trophies, match and time; and how often you met somebody on the last day you played</td><td>REMATCH, ADD FRIEND, REPORT NAME, BLOCK; so that two accounts cannot help each other to coins</td></tr>
      <tr><td>Friends, friend requests, who invited you (until your third match), and players you blocked</td><td>The friends list and blocking</td></tr>
      <tr><td>Each match against a person: both account numbers, names, trophies and Frostiks, every move, and the result</td><td>Running the match, coming back after a lost connection, paying it</td></tr>
      <tr><td>A list of the numbers of your matches against people</td><td>Taking your name out of all of them when you delete your account</td></tr>
      <tr><td>Your match against the computer, as your phone reports it</td><td>The server plays it again to check the result; the report itself is not kept</td></tr>
      <tr><td>Confirmation numbers of the last 50 videos you watched for a reward (section 5)</td><td>Counting each video once</td></tr>
      <tr><td>Whether an account was closed for breaking the rules</td><td>Keeping the game fair and safe</td></tr>
    </tbody>
  </table>
  <p>
    The server also counts matches and how often each Frostik is used and wins, for all players together. These
    counters hold no account and no name.
  </p>
  <p>
    <strong>IP address.</strong> Every connection to our server carries your phone's IP address. Our server uses it only to
    limit how many new accounts one address can make. It holds it in working memory for two hours at most and never saves it.
    We keep no log of requests. When something goes wrong, the server writes an error line without IP address, account number or
    name; it is kept for at most 7 days. Cloudflare, which runs the server for us, processes the IP address to carry the
    connection and to ward off attacks.
  </p>

  <h2>3. Signing in with Google Play Games</h2>
  <p>
    You can play as a guest. You can also connect your account with <strong>Google Play Games</strong> (Google LLC / Google
    Ireland Ltd), when the game offers it. If you are already signed in to Play Games on your phone, the game connects
    by itself; otherwise only when you tap SIGN IN. Your phone then gives our server a one-time code, and with it the server asks Google for your
    <strong>Play Games player ID</strong>. That ID is all we take and keep: not your Google name, email address, photo or
    Google friends.
  </p>
  <p>
    Signing in is needed for RANKS, the friends list and the reward for inviting a friend. Google processes your use of Play Games under the
    <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>.
  </p>

  <h2>4. What other players see</h2>
  <ul>
    <li><strong>Your opponent</strong> sees your name, trophies, the Frostiks you own and the team you fielded last, your moves in the match, and your profile.</li>
    <li>
      <strong>Your profile</strong> shows your name, chosen Frostik, trophies, wins, losses, matches left early, streaks, favourite and
      best Frostiks, how many you own, and the month you started. Your last opponents, your friends and requests can open it,
      and everybody can if you are among the first 100 in RANKS. Turn off <strong>OTHERS SEE MY STATS</strong> on your profile and only your name, Frostik and
      trophies are left.
    </li>
    <li><strong>RANKS</strong> shows the name and trophies of the first 100 signed-in players to everybody.</li>
    <li><strong>Friends</strong>, and players with an open friend request between you, also see how many days ago you last played. Friends see whether you are online or in a match.</li>
  </ul>
  <p>
    To open a profile or a friend's row, the game also receives that player's invented account number. It opens nothing without the secret key.
  </p>
  <h3>Names, reporting and blocking</h3>
  <p>
    Everybody can see your name, so please <strong>do not use your real name</strong>. Names have 3&ndash;16 letters or
    numbers, and the game refuses many rude words. With <strong>REPORT NAME</strong> our server saves the reported account and name,
    your account number, whether you are signed in, and the day. If 5 signed-in players report the same name within 7 days, it is
    replaced with an invented one automatically; you can then choose another name. We may also change a name or close an account that breaks
    the rules. If you think that was a mistake, write to us and a person will look at it. We do not tell the other player who reported.
  </p>
  <p>With <strong>BLOCK</strong> you no longer meet that player or get faces, friend requests or invitations from them.</p>
  <h3>Faces, no chat</h3>
  <p>
    There is <strong>no chat</strong> and no way to send text, pictures or voice. Players can only send six ready-made faces.
    We do not save which faces you send. You can mute one player, or turn EMOTES off in the settings.
  </p>
  <h3>Friend codes and invite links</h3>
  <p>
    If you share your friend link, it contains your 6-character friend code. Anyone who has the code can send you a
    request, which you can refuse. A link to a match works for 10 minutes. You choose in your phone's own share menu who gets a link; the
    game does not read your contacts.
  </p>
  <p>
    Our invite pages are on this website, hosted by GitHub Pages (GitHub, Inc., USA), which receives the address of the page you open and your IP address, as
    any website host does. If you then install the game from Google Play, Google Play passes the code on
    (<strong>install referrer</strong>). The game asks Google Play for it once after the installation, looks only for a friend
    code in it, and sends nothing but that code to our server once you are signed in.
  </p>

  <h2>5. Advertising (Google AdMob)</h2>
  <p>
    Frostik Fighters is free and shows ads. A full-screen ad may show when you leave the results of an online match,
    never in your first 3 matches, never during a match, and at least 4 minutes after the last ad. You may also choose to
    watch a video to double the coins of a match or to try a Frostik. There are no banner ads. Ads are provided by
    <strong>Google AdMob</strong> (Google LLC / Google Ireland Ltd). To choose, show and measure ads, and to prevent ad fraud,
    the AdMob software in the game collects:
  </p>
  <table>
    <thead><tr><th>Data</th><th>Why</th></tr></thead>
    <tbody>
      <tr><td>Advertising ID of your device</td><td>Ad selection, frequency capping, measurement, fraud prevention</td></tr>
      <tr><td>IP address (used to estimate your approximate location, e.g. country)</td><td>Showing ads relevant to your region, fraud prevention</td></tr>
      <tr><td>Device and app information (model, OS version, language, app version)</td><td>Showing ads that work on your device</td></tr>
      <tr><td>Ad interactions (ads shown, taps, whether a video was watched to the end)</td><td>Measurement, rewarding you, fraud prevention</td></tr>
      <tr><td>Crash and diagnostic data from the ads software</td><td>Keeping ads working</td></tr>
    </tbody>
  </table>
  <p>
    When you start a reward video, the game gives Google your invented account number and the number of the match, or the word &ldquo;try&rdquo; if the video lets you try a Frostik. After the video Google sends
    both back to our server with a confirmation, so that nobody can fake a reward. We never receive your
    advertising ID. Google processes this data under its own policies:
    <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">How Google uses information
    from apps that use its services</a> and the
    <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>.
  </p>
  <p>
    <strong>Your choice (EEA, UK, Switzerland).</strong> Before any ads are loaded, the game asks for your consent using
    Google's consent message. You can change your choice at any time in <strong>SETTINGS &rarr; AD PRIVACY</strong>. If you do
    not consent, you may still see non-personalised ads, and you can play everything.
  </p>
  <p>
    <strong>Everywhere:</strong> you can reset or delete your advertising ID, or opt out of personalised ads, in
    your phone's settings (Settings &rarr; Google &rarr; Ads, or Settings &rarr; Privacy &rarr; Ads).
  </p>

  <h2>6. Data on your phone</h2>
  <p>The game saves the following in its private storage on your phone:</p>
  <ul>
    <li>settings (sound, music, vibration, language, text size, graphics, look) and which hints you have seen;</li>
    <li>your account number and secret key, and the number and key of the account used before, if you changed to another one;</li>
    <li>a copy of what the server last told the game (name, trophies, coins, Frostiks, your profile), so that you can look at it offline;</li>
    <li>a match against the computer that is not finished or not reported yet, the arenas and Frostiks of your last matches, and a friend's code until it is used.</li>
  </ul>
  <p>
    Uninstalling the game deletes this from your phone, but <strong>not your account on our server</strong> (section 9). If backup is switched
    on in your phone's settings, Android may keep a copy of the settings and progress in your own Google account, which we cannot
    see. The account number and key are never part of that backup.
  </p>
  <p>
    Downloads, updates and crash reports are handled by Google Play under Google's terms. If your phone is set to share usage and
    diagnostics with Google, Google may give us anonymous crash and performance reports.
  </p>

  <h2>7. Who processes the data, and where</h2>
  <ul>
    <li>
      <strong>Cloudflare, Inc.</strong> (USA) runs our game server as our processor. Accounts, matches, RANKS and name reports are
      stored in Cloudflare data centres in the <strong>European Union</strong>. Your phone connects through the data centre nearest to it,
      which can be outside the EU, and Cloudflare may record technical numbers of our storage outside the EU for billing and repair.
    </li>
    <li><strong>Google</strong> (Google LLC / Google Ireland Ltd): ads, Play Games and Google Play, as described above.</li>
    <li><strong>GitHub, Inc.</strong> (USA): hosts this website, including the invite pages.</li>
  </ul>
  <p>
    Where data is processed outside the European Economic Area, including in the United States, the transfer is covered by safeguards under
    GDPR Chapter V (the EU&ndash;US Data Privacy Framework or the European Commission's Standard Contractual Clauses). We do
    <strong>not sell</strong> your personal data. The game has no payments: coins are only earned by playing.
  </p>

  <h2>8. How long data is kept</h2>
  <table>
    <thead><tr><th>Data</th><th>How long</th></tr></thead>
    <tbody>
      <tr><td>Guest account with everything in it</td><td>Until you delete it; deleted automatically after 12 months without use</td></tr>
      <tr><td>Account connected with Google Play Games</td><td>Until you delete it. There is no automatic end, so that you find your Frostiks again after a long break</td></tr>
      <tr><td>A match against a person</td><td>7 days after its end</td></tr>
      <tr><td>The list of your match numbers</td><td>8 days each; older ones are removed when your next match begins, all of them when you delete your account</td></tr>
      <tr><td>Last 10 opponents</td><td>Until newer ones take their place, or you delete your account</td></tr>
      <tr><td>Blocked players</td><td>Until you unblock them, they delete their account, or you delete yours</td></tr>
      <tr><td>Name reports</td><td>They count for 7 days and are deleted after 90 days; all from or about you are removed when you delete your account</td></tr>
      <tr><td>Error lines at Cloudflare, without IP address, account number or name</td><td>At most 7 days</td></tr>
      <tr><td>IP address, in working memory only</td><td>Two hours at most</td></tr>
      <tr><td>Recovery copies at Cloudflare</td><td>Up to 30 days; they only serve to repair the server after a fault</td></tr>
      <tr><td>Counters without accounts or names</td><td>No limit</td></tr>
      <tr><td>Ad and Play Games data at Google</td><td>According to Google's own rules</td></tr>
      <tr><td>Emails you send us</td><td>For as long as needed to answer you, and then deleted</td></tr>
    </tbody>
  </table>

  <h2>9. Deleting your account</h2>
  <p>
    In the game, open <strong>SETTINGS &rarr; ACCOUNT</strong> and hold <strong>DELETE ACCOUNT</strong> for 3 seconds while you are online. This also works
    if we have closed your account. The server
    deletes your account at once: name, trophies, coins, Frostiks, profile, friends, blocks and the link to Play Games. It also takes you out
    of RANKS, out of your friends' lists, removes reports from and about you, and removes your account number and name from stored matches. If a
    part of the server cannot be reached at that moment, it tries again every minute until it is done. This cannot be undone. The game then starts again with a new, empty guest account.
  </p>
  <p>The steps are also on our <a href="{base}/frostik-fighters/delete/">account deletion page</a>. What can remain after that:</p>
  <ul>
    <li>matches from the last 7 days, without your name and account number;</li>
    <li>your old account number and trophies in the lists of last opponents of people you played, without your name;</li>
    <li>your old account number, if a player joined through your invitation, until that player has finished 3 matches;</li>
    <li>your old account number, without your name, in the list of a player who blocked you, until that player next opens the list;</li>
    <li>recovery copies at Cloudflare, for the time in section 8.</li>
  </ul>
  <p>
    Your old account number leads to nothing any more. Your Google Play Games profile belongs to Google; you can delete it in the Play Games settings
    on your phone or at <a href="https://myaccount.google.com" rel="noopener">myaccount.google.com</a>.
  </p>
  <p>
    <strong>Without the game:</strong> if your account was connected with Play Games, you can install the game again, sign in, choose USE THAT ONE and delete it, also if we have closed your account. If you cannot do that,
    email <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a> with your player name, your friend code and the sign behind your
    name (SETTINGS &rarr; ACCOUNT); without the sign we ask a question that only you can answer. We answer within one month. A guest account is not linked to anything we could recognise you by, so without the
    game on your phone we usually cannot find it; it deletes itself after 12 months without use.
  </p>

  <h2>10. Why we process data, and our legal basis</h2>
  <table>
    <thead><tr><th>Purpose</th><th>Legal basis (GDPR Art. 6)</th></tr></thead>
    <tbody>
      <tr><td>Account, matches, progress, profile, RANKS, friends, invitations, Play Games sign-in</td><td>Performance of the service you use (Art. 6(1)(b))</td></tr>
      <tr><td>Limits against abuse and cheating, technical logs, confirming reward videos, name reports, blocking and closing accounts</td><td>Legitimate interests (Art. 6(1)(f)) &mdash; a safe, fair and working game</td></tr>
      <tr><td>Counters for balancing the game</td><td>Legitimate interests (Art. 6(1)(f)) &mdash; improving the game</td></tr>
      <tr><td>Personalised ads (EEA, UK, Switzerland)</td><td>Your consent (Art. 6(1)(a)), which you can withdraw in SETTINGS &rarr; AD PRIVACY</td></tr>
      <tr><td>Non-personalised ads, ad measurement and fraud prevention</td><td>Legitimate interests (Art. 6(1)(f)) &mdash; funding a free game</td></tr>
      <tr><td>Responding to your privacy or support requests</td><td>Legal obligation (Art. 6(1)(c)) / legitimate interests</td></tr>
    </tbody>
  </table>

  <h2>11. Children</h2>
  <p>
    Frostik Fighters is intended for players aged 13 and over and is not directed at children under 13. We do not
    knowingly collect personal data from children under 13. Where local law sets a higher age of digital
    consent, a parent or guardian must agree. If you believe a child's data has been collected, contact us and
    we will help remove it.
  </p>

  <h2>12. Your rights</h2>
  <p>If you are in the EEA or UK, you have the right to:</p>
  <ul>
    <li>access, correct or delete personal data held about you;</li>
    <li>restrict or object to processing, including processing based on legitimate interests;</li>
    <li>withdraw consent at any time (SETTINGS &rarr; AD PRIVACY);</li>
    <li>data portability.</li>
  </ul>
  <p>
    You can see your data on your profile, change your name and delete your account in the game. For everything else, email
    <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a> with your player name, friend code and the sign behind your name; we respond within one month.
  </p>
  <p>
    You may complain to a data protection authority. In Croatia this is the Personal Data Protection Agency
    (AZOP, <a href="https://azop.hr" rel="noopener">azop.hr</a>); you may also complain to the authority where
    you live.
  </p>
  <h3>Residents of California and other US states</h3>
  <p>
    We do not sell personal information. Ads in Frostik Fighters may be personalised by Google unless you opt out in your
    phone's ad settings. You may contact us using the address above; we will not discriminate against you for
    exercising your rights.
  </p>

  <h2>13. Security</h2>
  <p>
    Data between the game, our server and Google travels over encrypted connections (HTTPS/TLS). The server keeps
    your secret key only as a hash, and every request is checked against it.
  </p>

  <h2>14. Changes to this policy</h2>
  <p>
    We will update this policy when Frostik Fighters changes (for example, when we add a feature). The "last updated"
    date always shows the current version. If a change materially affects you, we will say at the top of
    this page what is new, before it takes effect.
  </p>

  <h2>15. Contact</h2>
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
