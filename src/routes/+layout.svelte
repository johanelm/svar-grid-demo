
<script lang="ts">
  export let data;
</script>

<header style="padding: 0.75rem 1rem; border-bottom: 1px solid #eee;">
  {#if data.user}
    <p>Inloggad som <strong>{data.user.name}</strong> ({data.user.role})</p>
  {:else}
    <p>Inte inloggad</p>
  {/if}
</header>

<main style="padding: 1rem;">
  <slot />
</main>
