<script lang="ts">
  const COMMANDS = [
    { cmd: 'git clone https://github.com/khromov/strata-gpuix-svelte', note: '' },
    { cmd: 'cd strata-gpuix-svelte', note: '' },
    { cmd: 'bun install', note: 'install everything' },
    { cmd: 'bun run ml:install', note: 'once — on-device models, ~380 MB' },
    { cmd: 'bun run start', note: 'opens the window' },
  ];

  const FULL = COMMANDS.map((c) => c.cmd).join('\n');

  let copied = $state(false);
  let failed = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let preEl: HTMLPreElement | undefined = $state(undefined);

  async function copy() {
    try {
      await navigator.clipboard.writeText(FULL);
      copied = true;
      failed = false;
      clearTimeout(timer);
      timer = setTimeout(() => (copied = false), 1800);
    } catch {
      // Clipboard can be blocked (older browsers, insecure context).
      // Select the commands so they can be copied manually.
      if (preEl) {
        const range = document.createRange();
        range.selectNodeContents(preEl);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      failed = true;
      clearTimeout(timer);
      timer = setTimeout(() => (failed = false), 2400);
    }
  }
</script>

<div class="terminal" role="group" aria-label="Get started with Strata">
  <div class="terminal-bar">
    <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="terminal-title">Terminal — get started</span>
    <button type="button" class="copy" onclick={copy} aria-live="polite">
      {#if copied}
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5 10-11" /></svg>
        Copied
      {:else if failed}
        Select &amp; copy
      {:else}
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5" /><path d="M15.5 8.5v-3a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>
        Copy
      {/if}
    </button>
  </div>
  <pre bind:this={preEl} aria-label="Setup commands">{#each COMMANDS as line (line.cmd)}<code><span class="prompt">$</span> <span class="cmd">{line.cmd}</span>{#if line.note}<span class="note">   # {line.note}</span>{/if}</code>{#if line !== COMMANDS.at(-1)}<br />{/if}
{/each}</pre>
</div>

<style>
  .terminal {
    background: #1f1c17;
    border: 1px solid #37302a;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 1px 0 rgba(42, 37, 31, 0.06), 0 28px 50px -26px rgba(42, 37, 31, 0.4);
  }
  .terminal-bar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: #2b2620;
    border-bottom: 1px solid #37302a;
  }
  .dots {
    display: inline-flex;
    gap: 6px;
  }
  .dots i {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 1px solid rgba(248, 245, 236, 0.12);
  }
  .dots i:nth-child(1) { background: #e0785f; }
  .dots i:nth-child(2) { background: #e5b85c; }
  .dots i:nth-child(3) { background: #7fae6b; }
  .terminal-title {
    font-family: 'Lilex', monospace;
    font-size: 12px;
    color: #b2a791;
  }
  .copy {
    margin-left: auto;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 1px solid #4a413a;
    background: #352f29;
    color: #ece3d3;
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    padding: 5px 11px;
    border-radius: 7px;
    cursor: pointer;
    transition: background-color 0.14s, border-color 0.14s, color 0.14s;
  }
  .copy:hover {
    background: #3f3831;
    border-color: #5a5047;
  }
  .copy:focus-visible {
    outline: 2px solid #8fae74;
    outline-offset: 2px;
  }
  pre {
    margin: 0;
    padding: 18px 20px 20px;
    font-family: 'Lilex', monospace;
    font-size: 14.5px;
    line-height: 2.05;
    color: #ece3d3;
    overflow-x: auto;
    white-space: pre-wrap;
    word-break: break-word;
  }
  .prompt {
    color: #8fae74;
    font-weight: 500;
    user-select: none;
  }
  .cmd {
    color: #f5efe4;
  }
  .note {
    color: #988d7f;
    font-size: 12.5px;
  }
  @media (max-width: 640px) {
    pre { font-size: 13px; padding: 16px 14px 18px; }
  }
</style>
