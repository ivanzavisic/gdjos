<script>
  import { base } from '$app/paths';

  /*
   * ONE policy for every GameDevJug game (2026-10-15), its facts worded so they hold for each game we
   * publish. Epic's Account Services brand
   * settings link to THIS URL, so the route stays /privacy-policy/ - do not move it.
   */
  const updated = '15 October 2026';
  const previous = '19 September 2026';
</script>

<svelte:head>
  <title>Privacy Policy | GameDevJug</title>
  <meta
    name="description"
    content="What personal data GameDevJug's games collect, why, who it is shared with, and the rights you have over it."
  />
</svelte:head>

<article class="policy">
  <p class="crumb"><a href="{base}/">&larr; GameDevJug</a></p>

  <h1>Privacy Policy</h1>
  <p class="meta">Last updated: {updated} &middot; Previous version: {previous}</p>

  <p class="lead">
    This policy explains what personal data our games collect, why we collect it, who we share it
    with, and what rights you have over it. It applies to every game GameDevJug publishes, now and in
    the future, and to the online services that come with them. Our games are online multiplayer games
    distributed through the Epic Games Store; playing them online requires an Epic Games account and an
    internet connection.
  </p>
  <p>
    <strong>Mobile games have their own policy</strong>, because they work differently (ads by Google
    AdMob, and most of them have no accounts): <a href="{base}/inkfall/privacy/">INKFALL Privacy Policy</a>,
    <a href="{base}/snake-run/privacy/">SNAKE RUN Privacy Policy</a>,
    <a href="{base}/frostik-fighters/privacy/">Frostik Fighters Privacy Policy</a>,
    <a href="{base}/foldblade/privacy/">Foldblade Privacy Policy</a>,
    <a href="{base}/nookaroo/privacy/">Nookaroo Privacy Policy</a>,
    <a href="{base}/whamster/privacy/">Whamster Privacy Policy</a>,
    <a href="{base}/hex-fiesta/privacy/">Hex Fiesta Privacy Policy</a>,
    <a href="{base}/hoptide/privacy/">Hoptide Privacy Policy</a>,
    <a href="{base}/messy-room/privacy/">Messy Room Privacy Policy</a>,
    <a href="{base}/sloshloop/privacy/">Sloshloop Privacy Policy</a> (a game for children). The policy of every other mobile game is linked on its store page.
  </p>

  <h2>1. Who we are</h2>
  <p>
    <strong>JASPERO d.o.o.</strong> ("we", "us") &mdash; a limited liability company registered in
    Croatia, OIB 38473301731, registered office Drniška ulica 9, Osijek, Croatia &mdash; is the
    <em>data controller</em> for the personal data described in this policy.
  </p>
  <p>
    <strong>GameDevJug</strong> is the studio brand we publish our games under. If you see
    "GameDevJug" on a store page and "JASPERO d.o.o." in a legal notice, they refer to the same
    operation: the brand is the name, the company is the legal entity responsible for your data.
  </p>
  <p>Privacy contact: <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a></p>

  <h2>2. This website</h2>
  <p>
    This site is a static showcase. It sets <strong>no cookies</strong>, contains no analytics, no
    advertising trackers, no embedded social widgets and no third-party fonts or scripts. Visiting it
    does not create a profile of you. Our host records standard server access logs, which may include
    your IP address, for security and reliability.
  </p>
  <p>The rest of this policy is about our <em>games</em>, where we do process personal data.</p>

  <h2>3. What we collect</h2>
  <p>
    Each game collects only what it needs from the list below. Where something applies only to the
    games or features that have it, this policy says so.
  </p>

  <h3>3.1 Data we receive from Epic Games</h3>
  <p>
    When you sign in to one of our games, we use Epic Account Services. We never see or receive your
    Epic password. Epic provides us with:
  </p>
  <ul>
    <li>
      <strong>EOS Product User ID</strong> &mdash; a game-scoped identifier that links your play
      session to your profile in that game. This is the identifier your player record is keyed on.
    </li>
    <li><strong>Display name</strong> &mdash; shown to other players in matches, scoreboards and menus.</li>
  </ul>
  <p>
    We request the minimum scope required to sign you in (<code>basic_profile</code>). We do not
    request your email address, friends list or presence data unless a future feature needs it, in
    which case Epic will ask for your consent separately.
  </p>

  <h3>3.2 Game account and progression data</h3>
  <p>For each game you play, we keep a player record, keyed to your EOS Product User ID, containing:</p>
  <table>
    <thead><tr><th>Data</th><th>Why</th></tr></thead>
    <tbody>
      <tr><td>Display name</td><td>Identify you to other players</td></tr>
      <tr><td>Skill rating (MMR) per queue</td><td>Match you with players of similar skill</td></tr>
      <tr><td>Matches played, wins, losses, in-game statistics</td><td>Show your record and drive progression</td></tr>
      <tr><td>Experience points (your level is calculated from this)</td><td>Progression and unlocks</td></tr>
      <tr><td>In-game currency balance, items and cosmetics owned</td><td>Run the in-game shop and inventory</td></tr>
      <tr><td>Character selection and game settings</td><td>Remember your choices between sessions</td></tr>
      <tr><td>Account creation date and last sign-in time</td><td>Account security and housekeeping</td></tr>
    </tbody>
  </table>

  <h3>3.3 Technical and connection data</h3>
  <ul>
    <li>
      <strong>IP address</strong> &mdash; necessarily processed to connect you to a match, to measure
      latency to each region, and to place you on a nearby server. Where a game runs its matches on our
      dedicated servers, other players never receive it. Where a game connects players to one another
      directly (peer to peer, with one player's game hosting the match), the other games in that match
      receive the connection information needed to reach yours, which can include your IP address;
      Epic Online Services may relay that connection.
    </li>
    <li>
      <strong>Device and system information</strong> &mdash; operating system, hardware and graphics
      configuration, and game version, used for compatibility and troubleshooting.
    </li>
    <li>
      <strong>Diagnostic logs and crash reports</strong> &mdash; automatically generated if a game
      malfunctions, so we can fix it. This is handled by <strong>Sentry</strong> and covers the crash
      itself, the state of the game at that moment, and the log leading up to it — the technical
      information needed to find the fault.
      <br />
      We deliberately do <em>not</em> send your IP address or device name to Sentry, and we do not attach a
      screenshot of your screen, even though the tooling offers all three.
    </li>
    <li>
      <strong>Match records</strong> &mdash; when a match starts and ends, how long it lasted, the
      score, and whether it ended early (for example because a player never arrived or left), used
      to balance our games and size our servers. These records describe the <em>match</em>, not you:
      they contain no account identifier, display name or IP address, only counts and outcomes. They
      are stored with our game backend, Microsoft PlayFab. No separate analytics provider is used.
    </li>
  </ul>

  <h3>3.4 What we do <em>not</em> collect</h3>
  <ul>
    <li>
      We never receive your payment details. All purchases &mdash; in-game or otherwise &mdash; are
      handled entirely by the Epic Games Store under Epic's own terms. We receive only a confirmation
      that you are entitled to an item, never a card number.
    </li>
    <li>We do not collect your real name, postal address or phone number.</li>
    <li>We do not use advertising trackers, and <strong>we do not sell your data</strong>.</li>
    <li>Our games have no voice or text chat, so we do not record either.</li>
  </ul>

  <h2>4. Why we process it, and our legal basis</h2>
  <table>
    <thead><tr><th>Purpose</th><th>Legal basis (GDPR Art. 6)</th></tr></thead>
    <tbody>
      <tr><td>Providing our games: authentication, matchmaking, running matches, saving progress</td><td>Performance of a contract (Art. 6(1)(b))</td></tr>
      <tr><td>Verifying that you own a purchasable item before granting it</td><td>Performance of a contract (Art. 6(1)(b))</td></tr>
      <tr><td>Preventing cheating, abuse and fraud; enforcing our rules</td><td>Legitimate interests (Art. 6(1)(f)) &mdash; keeping matches fair for all players</td></tr>
      <tr><td>Diagnosing crashes and improving stability and balance</td><td>Legitimate interests (Art. 6(1)(f))</td></tr>
      <tr><td>Responding to your support or privacy requests</td><td>Legal obligation (Art. 6(1)(c)) / legitimate interests</td></tr>
    </tbody>
  </table>

  <h2>5. Fair play, enforcement and automated decisions</h2>
  <p>
    <strong>There is no anti-cheat software in our games.</strong> Nothing in them inspects your
    system, your processes, or any software outside the game itself, and nothing installs a driver or
    a background service. If that ever changes for any of our games we will say so here, and date it,
    before the build that contains it is released.
  </p>
  <p>
    What we do instead is enforce the rules <strong>on our own servers</strong>. Where a match runs on a
    server we control, that server &mdash; not your game &mdash; decides what actually happened.
    Actions that are impossible for a legitimate client, such as moving further in one moment than the
    game allows or firing faster than the weapon permits, are rejected and recorded. This looks only
    at what your game sends us over the network. It cannot and does not see anything else on your
    computer.
  </p>
  <p>
    <strong>Player reports.</strong> In games that offer it, after a match you can report another
    player for cheating, abuse or deliberately ruining the game. When you do, our game server records
    the report in its match log: <strong>who reported whom</strong> (both players' account identifiers
    and display names) and <strong>when</strong>. It does not record a reason, a message, or anything
    you type &mdash; there is no free-text field. We use these records to investigate conduct and to
    decide enforcement, and we keep them because a single report rarely means much while a pattern of
    them does. The player you report is not told who reported them.
  </p>
  <p>
    <strong>Automated decisions.</strong> <strong>We do not currently suspend or ban anyone
    automatically.</strong> Enforcement is decided by a person looking at the records described above.
    If we later introduce automated enforcement &mdash; a detection that results in a suspension
    without human involvement &mdash; then where such a decision meaningfully affects you, you have
    the right under Article&nbsp;22 GDPR to ask for human review: email us, a person will look at it,
    and we will tell you the outcome and our reasoning. That right stands whether or not the
    automation exists yet.
  </p>

  <h2>6. Who we share data with</h2>
  <p>
    We use the following service providers, who process data on our instructions. Not every game uses
    every provider; each one processes data only for the games and features that use it.
  </p>
  <table>
    <thead><tr><th>Provider</th><th>Role</th></tr></thead>
    <tbody>
      <tr><td>Epic Games, Inc.</td><td>Account sign-in (Epic Account Services), Epic Online Services (including peer-to-peer connections), store distribution, purchases</td></tr>
      <tr><td>Microsoft (PlayFab)</td><td>Player account database and progression storage</td></tr>
      <tr><td>Edgegap</td><td>Game server hosting and matchmaking</td></tr>
      <tr><td>Cloudflare, Inc. (R2)</td><td>Storage for game server match logs after a match ends</td></tr>
      <tr>
        <td>Sentry (Functional Software, Inc.)</td>
        <td>
          Crash and error reporting. We use Sentry's <strong>European region</strong>, so this data is
          processed on servers inside the EU.
        </td>
      </tr>
    </tbody>
  </table>
  <p>
    Other players see your display name, your in-match performance, and cosmetics you have equipped
    &mdash; and, in a peer-to-peer match, the connection information described in section&nbsp;3.3.
  </p>
  <p>
    We may also disclose data where legally required, or to establish, exercise or defend legal
    claims. We do not sell personal data and we do not share it for anyone else's advertising.
  </p>

  <h3>International transfers</h3>
  <p>
    Some of these providers are based outside the European Economic Area, including in the United
    States. Where data is transferred outside the EEA, it is protected by an appropriate safeguard
    under GDPR Chapter V &mdash; in practice, the European Commission's Standard Contractual Clauses
    or an adequacy decision.
  </p>
  <p>
    Crash reports are an exception in your favour: we use <strong>Sentry's European region</strong>, so
    that data stays inside the EU and no transfer safeguard is needed for it.
  </p>

  <h2>7. How long we keep it</h2>
  <ul>
    <li>
      <strong>Player account and progression data</strong> &mdash; for as long as your account in a
      game is active, and for up to <strong>24 months</strong> after your last sign-in to that game,
      after which it is deleted or anonymised.
    </li>
    <li><strong>Diagnostic logs and crash reports</strong> &mdash; up to <strong>90 days</strong>.</li>
    <li>
      <strong>Game server match logs</strong> &mdash; up to <strong>90 days</strong>. Where each match
      runs on its own server, that server's log is copied to our log storage when the match ends.
      These logs contain account identifiers, display names, connection information and any
      <strong>player reports</strong> made during the match (see section&nbsp;5).
    </li>
    <li>
      <strong>Enforcement and ban records</strong> &mdash; retained for as long as necessary to keep an
      enforcement action effective.
    </li>
    <li>
      <strong>Records we must keep by law</strong> &mdash; where a transaction creates a legal or
      accounting obligation, we keep the minimum required for as long as that law requires, even if
      you delete your account.
    </li>
    <li>We delete your data sooner if you ask us to (see below).</li>
  </ul>

  <h2>8. Your rights</h2>
  <p>If you are in the EEA or UK, you have the right to:</p>
  <ul>
    <li>access the personal data we hold about you, and receive a copy of it;</li>
    <li>have inaccurate data corrected;</li>
    <li>have your data deleted ("right to be forgotten");</li>
    <li>restrict or object to our processing, including processing based on legitimate interests;</li>
    <li>receive your data in a portable, machine-readable format;</li>
    <li>withdraw any consent you have given, at any time;</li>
    <li>ask for human review of an automated decision that affects you (section 5);</li>
    <li>
      be informed without undue delay if a personal data breach is likely to result in a high risk to
      your rights and freedoms.
    </li>
  </ul>
  <p>
    To exercise any of these, email
    <a href="mailto:gamedevjug@gmail.com">gamedevjug@gmail.com</a> and include the game and your
    in-game display name so we can locate your record. We respond within one month. Deleting your game
    account does not delete your Epic account &mdash; for data Epic holds, use Epic's own privacy tools.
  </p>
  <p>
    You also have the right to complain to a data protection authority. In Croatia this is the
    Personal Data Protection Agency (AZOP, <a href="https://azop.hr" rel="noopener">azop.hr</a>); you
    may also complain to the authority where you live.
  </p>

  <h3>Residents of California and other US states</h3>
  <p>
    We do not sell or share personal information as those terms are defined under the CCPA/CPRA, and
    we do not use it for cross-context behavioural advertising. You may request access to or deletion
    of your personal information using the same contact address above, and we will not discriminate
    against you for exercising those rights.
  </p>

  <h2>9. Children</h2>
  <p>
    Our games are not directed at children under 13, and we do not knowingly collect personal data from
    them. Where local law sets a higher age for children's online services, that age applies and a
    parent or guardian must consent. If you believe a child has provided us with personal data,
    contact us and we will delete it.
  </p>
  <p>
    Epic's platform-level protections &mdash; including cabined accounts and parental controls
    &mdash; govern what a minor's Epic account is permitted to do, including whether it can make
    purchases. Those settings are managed through Epic, not through us.
  </p>

  <h2>10. Security</h2>
  <p>
    Data is transmitted over encrypted connections (HTTPS/TLS) and stored with reputable providers
    under access controls. Match results, currency, item entitlements and skill ratings are written
    only by our servers, never by the game client &mdash; so a modified game cannot award itself
    progress, currency or items. No system is perfectly secure, but we take reasonable technical and
    organisational measures to protect your data.
  </p>

  <h2>11. Marketing</h2>
  <p>
    We do not send marketing email, because we do not collect your email address. If that ever
    changes we will ask for your consent first, and every message will carry a one-click unsubscribe.
    Wishlist and release notifications on the Epic Games Store are sent by Epic under Epic's own
    settings, which you control in your Epic account.
  </p>

  <h2>12. Changes to this policy</h2>
  <p>
    We may update this policy as our games change or as we release new ones. The "last updated" date
    at the top always reflects the current version. If a change materially affects your rights, we will
    give notice in the affected game or through its store page before it takes effect.
  </p>

  <h2>13. Contact</h2>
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
  /*
   * The reading column lives HERE, not in the layout.
   *
   * 🪤 The layout used to add it from the URL (`class:article={$page.url.pathname.includes(...)}`), so
   * the class was MISSING from the prerendered HTML and only appeared after hydration — this page first
   * painted edge-to-edge with no padding at all, then jumped into a 48rem column. A static legal page
   * should not need JavaScript to be readable.
   */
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

  h1 {
    font-size: clamp(1.7rem, 4vw, 2.2rem);
    letter-spacing: -.025em;
    margin: 0 0 .4rem;
    font-weight: 800;
  }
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

  code {
    background: var(--bg-card);
    border: 1px solid var(--line);
    padding: .1rem .35rem;
    border-radius: 3px;
    font-size: .88em;
  }

  table {
    border-collapse: collapse;
    width: 100%;
    margin: 1rem 0 1.5rem;
    font-size: .9rem;
    display: block;
    overflow-x: auto;
  }
  th, td {
    border: 1px solid var(--line);
    padding: .6rem .75rem;
    text-align: left;
    vertical-align: top;
    color: #bcc5d0;
  }
  th { background: var(--bg-card); color: var(--text); font-weight: 600; white-space: nowrap; }

  .addr {
    background: var(--bg-card);
    border: 1px solid var(--line);
    border-radius: 6px;
    padding: .9rem 1.1rem;
    font-size: .9rem;
    line-height: 1.7;
  }
</style>
