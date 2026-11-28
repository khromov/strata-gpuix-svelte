<script lang="ts">
  /**
   * The demo brain behind the landing page's search demo.
   * A small slice of what a real Strata holds — a note, links, an image and a voice memo —
   * matched live in the browser. Mirrors the app's search: keyword, meaning,
   * what's in a picture, address, and kind:filters, with matched terms highlighted.
   */
  type Kind = 'text' | 'link' | 'image' | 'audio';

  interface DemoItem {
    id: string;
    kind: Kind;
    title: string;
    text: string;
    age: string;
    url?: string;
    error?: string;
    /** Query terms that match by meaning, not by substring. */
    semantic: string[];
    /** Query terms that match what is in the picture. */
    visual?: string[];
  }

  const ITEMS: DemoItem[] = [
    {
      id: 'note-1',
      kind: 'text',
      title: 'Idea: a second brain that settles everything',
      text: 'Drop in notes, links, images and voice memos. Everything becomes searchable by meaning, by keyword, and by what is in a picture.',
      age: 'just now',
      semantic: ['brain', 'capture', 'keep', 'save', 'second'],
    },
    {
      id: 'link-1',
      kind: 'link',
      title: 'Loam — Wikipedia',
      text: 'In geology and soil science: soil composed mostly of sand, silt, and a smaller amount of clay.',
      age: 'just now',
      url: 'https://en.wikipedia.org/wiki/Loam',
      semantic: ['soil', 'geology', 'loam', 'dirt', 'clay', 'sand'],
    },
    {
      id: 'image-1',
      kind: 'image',
      title: 'Strata icon',
      text: 'A rounded green square with a cream leaf — the mark of the app.',
      age: 'just now',
      semantic: ['logo', 'mark', 'app'],
      visual: ['leaf', 'picture', 'image', 'icon', 'green', 'logo'],
    },
    {
      id: 'audio-1',
      kind: 'audio',
      title: 'Voice memo — 3.wav',
      text: 'Roadmap talk: feeds first, then search. The capture box should feel like pouring something in.',
      age: 'just now',
      semantic: ['voice', 'memo', 'sound', 'meeting', 'roadmap', 'recording'],
    },
    {
      id: 'link-2',
      kind: 'link',
      title: 'https://example.invalid/unreachable',
      text: 'https://example.invalid/unreachable',
      age: 'just now',
      url: 'https://example.invalid/unreachable',
      error: 'host not found: example.invalid',
      semantic: [],
    },
  ];

  const KIND_LABEL: Record<Kind, string> = { text: 'note', link: 'link', image: 'image', audio: 'audio' };
  const VALID_KINDS: Kind[] = ['text', 'link', 'image', 'audio'];

  let query = $state('');

  const parsed = $derived.by(() => {
    const tokens: string[] = [];
    let kind: Kind | null = null;
    for (const raw of query.toLowerCase().split(/\s+/).filter(Boolean)) {
      const m = /^kind:(\w+)$/.exec(raw);
      if (m && VALID_KINDS.includes(m[1] as Kind)) {
        kind = m[1] as Kind;
      } else {
        tokens.push(raw);
      }
    }
    return { tokens, kind };
  });

  interface Hit {
    item: DemoItem;
    signals: string[];
    score: number;
  }

  const results = $derived.by((): Hit[] => {
    const { tokens, kind } = parsed;
    if (!tokens.length && !kind) {
      return ITEMS.map((item) => ({ item, signals: [], score: 0 }));
    }
    return ITEMS.map((item) => {
      if (kind && item.kind !== kind) return null;
      if (!tokens.length) return { item, signals: ['by kind'], score: 0 };

      const signals = new Set<string>();
      if (kind) signals.add('by kind');
      let score = 0;
      const title = item.title.toLowerCase();
      const text = item.text.toLowerCase();
      const link = item.url?.toLowerCase() ?? '';

      for (const term of tokens) {
        if (title.includes(term)) {
          signals.add('keyword');
          score += 2;
        }
        if (text.includes(term)) {
          signals.add('keyword');
          score += 1;
        }
        if (item.semantic.includes(term)) {
          signals.add('semantic');
          score += 3;
        }
        if (item.visual?.includes(term)) {
          signals.add('visual match');
          score += 2;
        }
        if (link && link.includes(term)) {
          signals.add('address');
          score += 2;
        }
      }
      if (!signals.size) return null;
      // A failed link sinks to the bottom, the way the app treats it.
      if (item.error) score -= 100;
      return { item, signals: [...signals], score };
    })
      .filter((h): h is Hit => h !== null)
      .sort((a, b) => b.score - a.score);
  });

  const resultCount = $derived(results.length);

  const segments = (text: string) => {
    const { tokens } = parsed;
    if (!tokens.length) return [{ text, hit: false }];
    const lower = text.toLowerCase();
    const marks: { start: number; end: number }[] = [];
    for (const term of tokens) {
      if (!term) continue;
      let from = 0;
      for (;;) {
        const at = lower.indexOf(term, from);
        if (at === -1) break;
        marks.push({ start: at, end: at + term.length });
        from = at + term.length;
      }
    }
    if (!marks.length) return [{ text, hit: false }];
    marks.sort((a, b) => a.start - b.start || a.end - b.end);
    const merged: { start: number; end: number }[] = [];
    for (const mark of marks) {
      const last = merged[merged.length - 1];
      if (last && mark.start <= last.end) last.end = Math.max(last.end, mark.end);
      else merged.push({ ...mark });
    }
    const out: { text: string; hit: boolean }[] = [];
    let cursor = 0;
    for (const mark of merged) {
      if (mark.start > cursor) out.push({ text: text.slice(cursor, mark.start), hit: false });
      out.push({ text: text.slice(mark.start, mark.end), hit: true });
      cursor = mark.end;
    }
    if (cursor < text.length) out.push({ text: text.slice(cursor), hit: false });
    return out;
  };

  const signalLabel = (s: string) => (s === 'visual match' ? 'visual match' : s);
  const signalClass = (s: string) => (s === 'visual match' ? 'clip' : s === 'by kind' ? 'kind' : s);
</script>

<div class="demo" role="region" aria-label="Interactive demo of Strata's search">
  <div class="searchbar" class:focused={query.length > 0}>
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.8-4.8" />
    </svg>
    <input
      type="text"
      bind:value={query}
      placeholder="Search your brain — try “loam”, “voice” or “kind:audio”…"
      aria-label="Search the demo brain"
      autocomplete="off"
      spellcheck="false"
    />
    {#if query}
      <button type="button" class="clear" onclick={() => (query = '')} aria-label="Clear search">Clear</button>
    {:else}
      <kbd class="kbd" aria-hidden="true">⌘K</kbd>
    {/if}
  </div>

  <p class="result-count" aria-live="polite">
    {#if parsed.tokens.length || parsed.kind}
      {resultCount} {resultCount === 1 ? 'result' : 'results'}
    {:else}
      Everything in the demo brain
    {/if}
  </p>

  <ol class="results">
    {#each results as hit (hit.item.id)}
      <li class="result" class:failed={hit.item.error}>
        <span class="thumb {hit.item.kind}" aria-hidden="true">
          {#if hit.item.kind === 'text'}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" /><path d="M14 3v5h5" /><path d="M8.5 12h7" /><path d="M8.5 16h5" /></svg>
          {:else if hit.item.kind === 'link'}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2" /><path d="M14 10a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2" /></svg>
          {:else if hit.item.kind === 'image'}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m5 19 5.5-5.5 3 3L18 12l2.5 2.5" /></svg>
          {:else}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5v9" /><path d="M7 5.25a5 5 0 0 0 10 0" /><path d="M5.5 11.5v.2a6.5 6.5 0 0 0 13 0v-.2" /><path d="M12 18v3.5" /><path d="M9 21.5h6" /></svg>
          {/if}
        </span>
        <div class="body">
          <p class="title">
            {#each segments(hit.item.title) as seg, i (i)}
              {#if seg.hit}<mark>{seg.text}</mark>{:else}{seg.text}{/if}
            {/each}
          </p>
          {#if hit.item.url && !hit.item.error}
            <p class="url">
              {#each segments(hit.item.url) as seg, i (i)}
                {#if seg.hit}<mark>{seg.text}</mark>{:else}{seg.text}{/if}
              {/each}
            </p>
          {/if}
          {#if hit.item.error}
            <p class="err">{hit.item.error}</p>
          {:else}
            <p class="text">
              {#each segments(hit.item.text) as seg, i (i)}
                {#if seg.hit}<mark>{seg.text}</mark>{:else}{seg.text}{/if}
              {/each}
            </p>
          {/if}
          <div class="meta">
            <span class="badge {hit.item.kind}">{KIND_LABEL[hit.item.kind]}</span>
            {#each hit.signals as signal (signal)}
              <span class="signal {signalClass(signal)}">{signalLabel(signal)}</span>
            {/each}
            <span class="age">{hit.item.age}</span>
          </div>
        </div>
      </li>
    {/each}
    {#if !results.length}
      <li class="empty">Nothing matched. Try “loam”, “voice” or “kind:audio”.</li>
    {/if}
  </ol>
</div>

<style>
  .demo {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 1px 0 rgba(42, 37, 31, 0.04), 0 26px 46px -28px rgba(42, 37, 31, 0.32);
  }
  .searchbar {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 13px 15px;
    border-bottom: 1px solid var(--divider);
    background: var(--raised);
    color: var(--ink-faint);
    transition: border-color 0.15s;
  }
  .searchbar.focused {
    border-bottom-color: var(--accent);
  }
  .searchbar input {
    flex: 1;
    min-width: 0;
    border: 0;
    background: transparent;
    font: inherit;
    font-size: 15.5px;
    color: var(--ink);
    padding: 4px 2px;
    outline: none;
  }
  .searchbar input::placeholder {
    color: var(--ink-faint);
  }
  .kbd {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 2px 8px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--surface);
    color: var(--ink-faint);
    font-family: 'Lilex', monospace;
    font-size: 12px;
    user-select: none;
  }
  .clear {
    border: 0;
    background: var(--sunken);
    color: var(--ink-muted);
    border-radius: 6px;
    padding: 4px 10px;
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }
  .clear:hover {
    background: var(--border);
    color: var(--ink);
  }
  .result-count {
    margin: 0;
    padding: 12px 18px 2px;
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ink-faint);
  }
  .results {
    list-style: none;
    margin: 0;
    padding: 8px 12px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-height: 460px;
    overflow-y: auto;
  }
  .result {
    display: flex;
    gap: 13px;
    align-items: flex-start;
    padding: 13px;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--raised);
    transition: border-color 0.14s, box-shadow 0.14s;
  }
  .result:hover {
    border-color: var(--border-strong);
    box-shadow: 0 8px 18px -12px rgba(42, 37, 31, 0.35);
  }
  .result.failed {
    border-color: var(--danger-border);
  }
  .thumb {
    flex: 0 0 44px;
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .thumb :global(svg) {
    width: 21px;
    height: 21px;
  }
  .thumb.text { background: var(--ochre-soft); color: var(--ochre-ink); }
  .thumb.link { background: var(--info-soft); color: var(--info); }
  .thumb.image { background: var(--plum-soft); color: var(--plum); }
  .thumb.audio { background: var(--teal-soft); color: var(--teal); }
  .body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .title {
    margin: 0;
    font-size: 15px;
    line-height: 1.45;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .url {
    margin: 0;
    font-family: 'Lilex', monospace;
    font-size: 12px;
    color: var(--ink-muted);
    word-break: break-all;
    line-height: 1.5;
  }
  .text {
    margin: 0;
    font-size: 13.5px;
    line-height: 1.5;
    color: var(--ink-muted);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    line-clamp: 2;
    overflow: hidden;
  }
  .err {
    margin: 0;
    font-size: 13px;
    color: var(--danger);
  }
  .meta {
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
    font-size: 11.5px;
    color: var(--ink-faint);
  }
  .badge {
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
  }
  .badge.text { background: var(--ochre-soft); color: var(--ochre-ink); }
  .badge.link { background: var(--info-soft); color: var(--info); }
  .badge.image { background: var(--plum-soft); color: var(--plum); }
  .badge.audio { background: var(--teal-soft); color: var(--teal); }
  .signal {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border: 1px solid var(--border);
    border-radius: 5px;
    color: var(--ink-muted);
    font-size: 11px;
    font-weight: 500;
    white-space: nowrap;
  }
  .signal.semantic {
    border-color: var(--accent-soft);
    background: var(--accent-soft);
    color: var(--accent-deep);
  }
  .signal.clip {
    border-color: var(--plum-border);
    background: var(--plum-soft);
    color: var(--plum);
    font-weight: 600;
  }
  .signal.address {
    border-color: var(--info-soft);
    background: var(--info-soft);
    color: var(--info);
  }
  .signal.kind {
    background: var(--sunken);
    color: var(--ink-muted);
  }
  .age {
    margin-left: auto;
    white-space: nowrap;
  }
  .empty {
    padding: 22px 14px;
    text-align: center;
    color: var(--ink-faint);
    font-size: 14px;
  }
  @media (max-width: 640px) {
    .result { padding: 11px; }
    .thumb { flex-basis: 38px; width: 38px; height: 38px; }
    .kbd { display: none; }
  }
</style>
