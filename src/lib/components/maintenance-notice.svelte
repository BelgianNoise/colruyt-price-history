<script>
  import { onMount } from 'svelte';

  const closedKey = 'maintenance-notice-closed';

  let open = false;
  onMount(() => {
    open = !sessionStorage.getItem(closedKey);
  });

  const close = () => {
    open = false;
    sessionStorage.setItem(closedKey, 'true');
  };
</script>

<dialog {open} aria-labelledby="maintenance-title">
  <h2 id="maintenance-title">We zijn aan het verbouwen</h2>
  <p>
    De prijzen op deze site worden tijdelijk niet bijgewerkt. Binnenkort zijn we
    terug met een nieuwe versie.
  </p>
  <button on:click={close}>Sluiten</button>
</dialog>

<style>
  dialog[open] {
    position: fixed;
    top: auto;
    bottom: var(--m-normal);
    left: var(--m-small);
    right: var(--m-small);
    z-index: 20;
    max-width: 400px;
    margin: 0 auto;
    box-sizing: border-box;
    padding: var(--m-normal);

    display: flex;
    flex-direction: column;
    gap: var(--m-small);

    border: 2px solid var(--color-colruyt);
    border-radius: 10px;
    background-color: var(--color-background);
    color: var(--color-foreground);
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
  }
  h2 {
    font-size: var(--font-size-normal);
  }
  p {
    font-size: var(--font-size-small);
  }
  button {
    align-self: flex-end;
    padding: var(--m-tiny) var(--m-normal);
    border: 1px solid var(--color-colruyt);
    border-radius: 20px;
    font-size: var(--font-size-small);
    color: var(--color-foreground);
  }
  @media (min-width: 650px) {
    dialog[open] {
      left: auto;
      right: var(--m-normal);
      margin: 0;
    }
  }
</style>
