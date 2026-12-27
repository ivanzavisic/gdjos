<script>
  import Invite from '../Invite.svelte';
  // The game makes links to this route (Links.kt): keep /frostik-fighters/r/.
</script>

<svelte:head>
  <title>A match in Frostik Fighters | GameDevJug</title>
  <meta name="description" content="A friend invites you to a match in Frostik Fighters: Spell Wars, an online battle game for Android." />
  <meta name="robots" content="noindex" />
</svelte:head>

<Invite match />
