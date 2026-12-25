<script>
  export let error = null;
</script>

<section class="wait" role="status">
  {#if error}
    <p>Study data could not load. Check the connection and try again.</p>
    <button type="button" class="btn3d" on:click={() => window.location.reload()}>Try again</button>
  {:else}
    <p>Loading lesson data...</p>
  {/if}
</section>

<style>
  .wait { padding: 40px 20px; color: var(--ink-2); }
  .wait .btn3d { margin-top: 14px; }
</style>
