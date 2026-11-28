<script lang="ts">
  import './styles.css';
  import SearchDemo from './components/SearchDemo.svelte';
  import InstallBlock from './components/InstallBlock.svelte';

  const repo = 'https://github.com/khromov/strata-gpuix-svelte';
  const releases = `${repo}/releases`;
  const tag = 'v1.1.1';
  const asset = (platform: string) => `${releases}/download/${tag}/strata-1.1.1-${platform}.zip`;

  const features = [
    {
      title: 'Capture anything',
      text: 'Type a note, paste a link, drop an image, record a voice memo. One box — Enter saves, Shift+Enter adds a line.',
      icon: 'capture',
    },
    {
      title: 'Search three ways at once',
      text: 'Meaning, keyword and what’s in a picture — one box, with a “visual match” badge when the image itself hit. Type kind:note to narrow.',
      icon: 'search',
    },
    {
      title: 'Follow feeds',
      text: 'RSS and Atom land like any other link. One “Include feeds” switch controls the timeline, search, Ask and Related.',
      icon: 'feed',
    },
    {
      title: 'Ask, with citations',
      text: 'Answers stream in as markdown with numbered citations back to the items used. Gemma 4 E4B on your GPU, or any OpenAI-compatible endpoint.',
      icon: 'ask',
    },
    {
      title: 'Light and dark',
      text: 'Follows your system setting, or pin it in Settings. Every kind colour and badge clears WCAG AA in both modes.',
      icon: 'sun',
    },
    {
      title: 'Your data stays yours',
      text: 'Everything lives in one strata.sqlite file — a copy of that file is a copy of your whole brain.',
      icon: 'shield',
    },
  ] as const;
</script>

<a class="skip-link" href="#main">Skip to content</a>

<header class="nav">
  <div class="wrap nav-inner">
    <a class="brand" href="/" aria-label="Strata — home">
      <img src="/icon.svg" alt="" width="32" height="32" />
      <span class="brand-word">Strata</span>
    </a>
    <nav class="nav-links" aria-label="Page sections">
      <a href="#features">Features</a>
      <a href="#demo">Try it</a>
      <a href="#ask">Ask</a>
      <a href="#downloads">Platforms</a>
      <a href="#install">Get started</a>
    </nav>
    <a class="btn nav-cta" href={repo} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="currentColor">
        <path d="M12.017 0C5.396 0 0 5.373 0 11.978c0 5.354 3.438 9.92 8.205 11.43.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.73.083-.73 1.205.084 1.838 1.237 1.838 1.237 1.07 1.834 2.809 1.305 3.495.998.107-.776.417-1.305.76-1.605-2.665-.305-5.467-1.332-5.467-5.931 0-1.311.469-2.382 1.236-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.241 2.874.118 3.176.77.838 1.235 1.91 1.235 3.22 0 4.61-2.807 5.624-5.479 5.921.43.371.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576 4.765-1.51 8.20-6.075 8.20-11.43C24 5.373 18.627 0 12.017 0z" />
      </svg>
      GitHub
      <span class="star-pill">31</span>
    </a>
  </div>
</header>

<main id="main">
  <section class="hero section" aria-labelledby="hero-title">
    <div class="wrap">
      <div class="hero-inner">
        <p class="eyebrow" id="hero-eyebrow">A second brain in a native desktop window</p>
        <h1 id="hero-title">A second brain that lives<br class="break" /> on your computer.</h1>
        <p class="lede">
          Drop in notes, links, images and voice memos. Everything becomes searchable by meaning, by
          keyword and by what’s in a picture — and it answers questions about what you saved, with
          citations back to the items it used.
        </p>
        <div class="cta-row">
          <a class="btn btn-primary" href="#install">Get started</a>
          <a class="btn" href={repo} target="_blank" rel="noopener noreferrer">
            Star on GitHub
            <span class="star-count" aria-label="31 stars on GitHub">31 ★</span>
          </a>
        </div>
        <p class="hero-meta">v1.1.1 · MIT · macOS, Windows and Linux · everything runs locally</p>
      </div>

      <figure class="window">
        <div class="window-bar" aria-hidden="true">
          <span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span>
          <span class="window-title">Strata</span>
        </div>
        <img
          src="/images/screenshot.png"
          alt="Screenshot of Strata — a native desktop window with a sidebar of notes, links, images and audio, a search bar, and a timeline of saved items"
          width="1180"
          height="780"
          loading="eager"
          fetchpriority="high"
        />
      </figure>
    </div>
  </section>

  <section class="section" id="features" aria-labelledby="features-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">What you can do</p>
        <h2 id="features-title">Six things, one window.</h2>
        <p>No SaaS layer, no accounts, no phone-home. These are the building blocks of the app.</p>
      </div>
      <div class="features-grid">
        {#each features as f, i (f.title)}
          <article class="feature">
            <div class="feature-icon" aria-hidden="true">
              {#if f.icon === 'capture'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 3v11" /><path d="m7.5 10 4.5 4.5L16.5 10" /><path d="M4 20h16" />
                </svg>
              {:else if f.icon === 'search'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="7" /><path d="m20.5 20.5-4.8-4.8" />
                </svg>
              {:else if f.icon === 'feed'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 11a9 9 0 0 1 9 9" /><path d="M4 4a16 16 0 0 1 16 16" /><circle cx="5" cy="19" r="1.4" fill="currentColor" stroke="none" />
                </svg>
              {:else if f.icon === 'ask'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              {:else if f.icon === 'sun'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.4M12 19.1v2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7" />
                </svg>
              {:else}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 3l8 3v5.5c0 4.9-3.4 8-8 9.5-4.6-1.5-8-4.6-8-9.5V6z" /><path d="m8.8 12 2.2 2.2 4.2-4.4" />
                </svg>
              {/if}
            </div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <section class="section demo-section" id="demo" aria-labelledby="demo-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">Try it live</p>
        <h2 id="demo-title">Search three ways at once.</h2>
        <p>
          The same box from the app — searched by meaning, by keyword and by what’s in a picture.
          Try <code>loam</code>, <code>voice</code>, or <code>kind:audio</code>.
        </p>
      </div>
      <SearchDemo mochi:hydrate />
      <p class="demo-caption">
        This is the real search flow — a small slice of a demo brain, matched live in your browser.
      </p>
    </div>
  </section>

  <section class="section" id="ask" aria-labelledby="ask-title">
    <div class="wrap ask-grid">
      <div class="ask-copy">
        <p class="eyebrow">Ask</p>
        <h2 id="ask-title">Ask anything.<br />Get citations.</h2>
        <p>
          Strata’s chat answers from what you’ve saved — not from the open web. The reply streams in
          as markdown with numbered citations; click one to open the item it used.
        </p>
        <p>
          The model is Gemma 4 E4B on your GPU by default, or any OpenAI-compatible endpoint you point
          it at — Ollama, LM Studio, OpenAI and the like.
        </p>
      </div>
      <div class="ask-card" aria-hidden="true">
        <div class="ask-top">
          <span class="ask-label">Ask</span>
          <span class="ask-model">Gemma 4 E4B · on this computer</span>
        </div>
        <p class="ask-q">What does loam mean in geology?</p>
        <div class="ask-a">
          <p>
            Loam is soil composed mostly of sand, silt and a smaller amount of clay — the balance
            geology aims at, rather than pure sand or pure silt.
            <sup class="cite-num">1</sup>
          </p>
          <div class="cites" aria-hidden="true">
            <span class="cite-chip"><span class="cite-dot">1</span>Loam — Wikipedia</span>
          </div>
        </div>
        <div class="ask-cursor" aria-hidden="true"></div>
        <div class="ask-foot">
          <span>streaming markdown</span>
          <span class="dot-sep">·</span>
          <span>numbered citations</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="downloads" aria-labelledby="downloads-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">Download</p>
        <h2 id="downloads-title">One app, three platforms.</h2>
        <p>
          Released {tag} — macOS (Apple Silicon), Windows (x64 and arm64) and Linux (x64). Every copy
          updates itself.
        </p>
      </div>
      <div class="platform-grid">
        <article class="platform">
          <h3>macOS</h3>
          <p class="platform-sub">Apple Silicon</p>
          <a class="platform-link" href={asset('darwin-arm64')}>strata-1.1.1-darwin-arm64.zip</a>
          <p class="platform-note">Self-updating. First launch unpacks the on-device model dependencies (~380 MB).</p>
        </article>
        <article class="platform">
          <h3>Windows</h3>
          <p class="platform-sub">x64 · arm64</p>
          <a class="platform-link" href={asset('win32-x64')}>strata-1.1.1-win32-x64.zip</a>
          <a class="platform-link" href={asset('win32-arm64')}>strata-1.1.1-win32-arm64.zip</a>
          <p class="platform-note">Not code-signed yet — SmartScreen warns on first run. No file picker; type a path instead.</p>
        </article>
        <article class="platform">
          <h3>Linux</h3>
          <p class="platform-sub">x64</p>
          <a class="platform-link" href={asset('linux-x64')}>strata-1.1.1-linux-x64.zip</a>
          <p class="platform-note">Needs libxcb, libxkbcommon and libxkbcommon-x11. Voice memos unavailable; file import needs zenity or kdialog.</p>
        </article>
      </div>
      <p class="downloads-foot">
        All platforms — releases: <a href={releases} target="_blank" rel="noopener noreferrer">{releases}</a>
      </p>
    </div>
  </section>

  <section class="section getstarted-section" id="install" aria-labelledby="install-title">
    <div class="wrap install-grid">
      <div class="install-copy">
        <p class="eyebrow">Get started</p>
        <h2 id="install-title">Up and running in a few minutes.</h2>
        <p>
          Clone it, install it, run it. Strata opens immediately — keyword search works the moment the
          window appears, and the on-device models download in the background (~380 MB, once).
        </p>
        <p>
          Requires <a href="https://bun.sh" target="_blank" rel="noopener noreferrer">Bun 1.4.3</a>
          or newer. On a checkout, use <code>git pull</code> to update.
        </p>
      </div>
      <InstallBlock mochi:hydrate />
    </div>
  </section>
</main>

<footer class="footer">
  <div class="wrap footer-inner">
    <div class="footer-brand">
      <img src="/icon.svg" alt="" width="24" height="24" />
      <span>Strata</span>
    </div>
    <nav class="footer-links" aria-label="Footer">
      <a href={repo} target="_blank" rel="noopener noreferrer">Repository</a>
      <a href={releases} target="_blank" rel="noopener noreferrer">Releases</a>
      <a href="https://github.com/khromov/gpuix-svelte" target="_blank" rel="noopener noreferrer">gpuix-svelte</a>
      <a href="https://github.com/khromov/strata-gpuix-svelte/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MIT</a>
    </nav>
    <p class="footer-note">Built with Svelte 5 and GPUI, drawn with gpuix-svelte.</p>
  </div>
</footer>

<style>
  /* ---------- nav ---------- */
  .nav {
    position: sticky;
    top: 0;
    z-index: 10;
    background: color-mix(in srgb, var(--bg) 82%, transparent);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--divider);
  }
  .nav-inner {
    display: flex;
    align-items: center;
    gap: 22px;
    min-height: 64px;
  }
  .brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    font-weight: 700;
    font-size: 20px;
    letter-spacing: -0.01em;
  }
  .brand img {
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(42, 37, 31, 0.2);
  }
  .nav-links {
    display: flex;
    gap: 4px;
    margin-left: auto;
  }
  .nav-links a {
    padding: 7px 12px;
    border-radius: 7px;
    color: var(--ink-muted);
    font-size: 14px;
    font-weight: 500;
    text-decoration: none;
    transition: color 0.14s, background-color 0.14s;
  }
  .nav-links a:hover {
    color: var(--ink);
    background: var(--hover, rgba(42, 37, 31, 0.06));
  }
  .nav-cta {
    margin-left: 6px;
  }
  .star-pill {
    display: inline-flex;
    align-items: center;
    background: var(--accent-soft);
    color: var(--accent-deep);
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 999px;
  }

  /* ---------- hero ---------- */
  .hero {
    padding-top: 44px;
  }
  .hero-inner {
    text-align: center;
    max-width: 780px;
    margin: 0 auto;
  }
  .hero .eyebrow {
    display: inline-block;
    background: var(--accent-soft);
    border: 1px solid #bdccb1;
    color: var(--accent-deep);
    padding: 6px 14px;
    border-radius: 999px;
  }
  .hero h1 {
    margin: 22px 0 0;
    font-size: clamp(38px, 5.6vw, 62px);
    line-height: 1.08;
    font-weight: 600;
    letter-spacing: -0.03em;
  }
  .hero .lede {
    margin: 22px auto 0;
    max-width: 620px;
    font-size: 19px;
    line-height: 1.6;
    color: var(--ink-muted);
  }
  .cta-row {
    margin-top: 28px;
    display: flex;
    gap: 12px;
    justify-content: center;
    flex-wrap: wrap;
  }
  .star-count {
    font-family: 'Lilex', monospace;
    font-size: 12px;
    padding: 3px 9px;
    border-radius: 999px;
    background: var(--accent-soft);
    color: var(--accent-deep);
    font-weight: 500;
  }
  .hero-meta {
    margin: 20px 0 0;
    font-size: 13px;
    color: var(--ink-faint);
  }
  .window {
    margin: 44px auto 0;
    max-width: 980px;
    background: var(--raised);
    border: 1px solid var(--border-strong);
    border-radius: 16px;
    overflow: hidden;
    box-shadow:
      0 1px 0 rgba(42, 37, 31, 0.05),
      0 34px 70px -30px rgba(42, 37, 31, 0.35),
      0 12px 28px -16px rgba(42, 37, 31, 0.18);
  }
  .window-bar {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 38px;
    padding: 0 14px;
    background: linear-gradient(#f3ecdd, #ece3d2);
    border-bottom: 1px solid var(--border);
  }
  .dot {
    width: 11px;
    height: 11px;
    border-radius: 50%;
    border: 1px solid rgba(42, 37, 31, 0.18);
  }
  .dot-r { background: #e0785f; }
  .dot-y { background: #e5b85c; }
  .dot-g { background: #7fae6b; }
  .window-title {
    margin-left: 12px;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--ink-faint);
    letter-spacing: 0.02em;
  }
  .window img {
    display: block;
    width: 100%;
    height: auto;
  }

  /* ---------- features ---------- */
  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }
  .feature {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 20px 22px;
    transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s;
  }
  .feature:hover {
    transform: translateY(-2px);
    border-color: var(--border-strong);
    box-shadow: 0 12px 26px -14px rgba(42, 37, 31, 0.28);
  }
  .feature-icon {
    display: inline-flex;
    width: 42px;
    height: 42px;
    align-items: center;
    justify-content: center;
    border-radius: 11px;
    background: var(--accent-soft);
    color: var(--accent-deep);
    margin-bottom: 13px;
  }
  .feature-icon :global(svg) {
    width: 22px;
    height: 22px;
  }
  .feature h3 {
    margin: 0 0 7px;
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }
  .feature p {
    margin: 0;
    font-size: 14px;
    line-height: 1.6;
    color: var(--ink-muted);
  }

  /* ---------- demo ---------- */
  .demo-section {
    background: var(--sidebar);
    border-top: 1px solid var(--divider);
    border-bottom: 1px solid var(--divider);
  }
  .demo-caption {
    margin: 14px 0 0;
    text-align: center;
    font-size: 13px;
    color: var(--ink-faint);
  }
  .demo-section .section-head {
    text-align: center;
    margin-inline: auto;
  }
  .demo-section .section-head h2,
  .demo-section .eyebrow {
    display: inline-block;
  }
  .demo-section .section-head p {
    max-width: 600px;
    margin-inline: auto;
  }
  code {
    font-family: 'Lilex', monospace;
    font-size: 0.86em;
    background: var(--sunken);
    color: var(--ochre-ink);
    padding: 1px 6px;
    border-radius: 5px;
  }

  /* ---------- ask ---------- */
  .ask-grid {
    display: grid;
    grid-template-columns: 5fr 6fr;
    gap: 40px;
    align-items: center;
  }
  .ask-grid h2 {
    margin: 12px 0 18px;
    font-size: clamp(26px, 3.4vw, 36px);
    line-height: 1.18;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .ask-grid p {
    color: var(--ink-muted);
    font-size: 16.5px;
    line-height: 1.65;
    margin: 0 0 14px;
  }
  .ask-card {
    position: relative;
    background: var(--raised);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 22px 22px 16px;
    box-shadow: 0 1px 0 rgba(42, 37, 31, 0.05), 0 24px 44px -22px rgba(42, 37, 31, 0.3);
  }
  .ask-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 13px;
    border-bottom: 1px solid var(--divider);
  }
  .ask-label {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--ink);
  }
  .ask-model {
    font-size: 11.5px;
    color: var(--teal);
    background: var(--teal-soft);
    border: 1px solid #b9d5d1;
    padding: 4px 9px;
    border-radius: 999px;
    white-space: nowrap;
  }
  .ask-q {
    margin: 16px 0 12px;
    font-size: 17px;
    font-weight: 600;
    line-height: 1.45;
  }
  .ask-a {
    font-size: 15px;
    line-height: 1.6;
    color: var(--ink-muted);
  }
  .ask-a p {
    margin: 0;
    color: var(--ink-muted);
  }
  .cite-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    border-radius: 999px;
    background: var(--accent-soft);
    color: var(--accent-deep);
    font-size: 11px;
    font-weight: 700;
    vertical-align: super;
  }
  .cites {
    margin-top: 14px;
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  .cite-chip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 4px 11px 4px 5px;
    border: 1px solid var(--info);
    border-radius: 8px;
    background: var(--info-soft);
    color: var(--info);
    font-size: 12.5px;
    font-weight: 600;
  }
  .cite-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 19px;
    height: 19px;
    border-radius: 50%;
    background: var(--info);
    color: #fbf7ef;
    font-size: 10.5px;
    font-weight: 700;
  }
  .ask-cursor {
    display: block;
    width: 2px;
    height: 15px;
    margin-top: 12px;
    background: var(--accent);
    animation: blink 1.1s steps(2, jump-none) infinite;
  }
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }
  .ask-foot {
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--divider);
    display: flex;
    gap: 10px;
    align-items: center;
    font-size: 12px;
    color: var(--ink-faint);
  }
  .dot-sep {
    color: var(--border-strong);
  }

  /* ---------- platforms ---------- */
  .platform-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }
  .platform {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 22px;
    display: flex;
    flex-direction: column;
    gap: 9px;
  }
  .platform h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }
  .platform-sub {
    margin: 0;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ink-faint);
  }
  .platform-link {
    font-family: 'Lilex', monospace;
    font-size: 12.5px;
    color: var(--info);
    text-decoration: none;
    word-break: break-all;
    line-height: 1.5;
    border-bottom: 1px dotted var(--info);
    padding-bottom: 1px;
  }
  .platform-link:hover {
    color: var(--ink);
    border-color: var(--ink);
  }
  .platform-note {
    margin: auto 0 0;
    padding-top: 10px;
    font-size: 13px;
    line-height: 1.55;
    color: var(--ink-muted);
    border-top: 1px dashed var(--border);
    margin-top: 4px;
  }
  .downloads-foot {
    margin: 18px 0 0;
    font-size: 13px;
    color: var(--ink-faint);
  }
  .downloads-foot a {
    color: var(--info);
  }

  /* ---------- get started ---------- */
  .getstarted-section {
    background: var(--sidebar);
    border-top: 1px solid var(--divider);
  }
  .install-grid {
    display: grid;
    grid-template-columns: 5fr 7fr;
    gap: 36px;
    align-items: start;
  }
  .install-copy h2 {
    margin: 12px 0 16px;
    font-size: clamp(26px, 3.4vw, 36px);
    line-height: 1.18;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .install-copy p {
    color: var(--ink-muted);
    font-size: 16.5px;
    line-height: 1.65;
    margin: 0 0 14px;
  }
  .install-copy a {
    color: var(--info);
  }

  /* ---------- footer ---------- */
  .footer {
    border-top: 1px solid var(--divider);
    padding: 26px 0 34px;
    background: var(--bg);
  }
  .footer-inner {
    display: flex;
    align-items: center;
    gap: 26px;
    flex-wrap: wrap;
  }
  .footer-brand {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    font-weight: 700;
    font-size: 16px;
  }
  .footer-links {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    margin-left: auto;
  }
  .footer-links a {
    font-size: 13.5px;
    color: var(--ink-muted);
    text-decoration: none;
  }
  .footer-links a:hover {
    color: var(--ink);
  }
  .footer-note {
    width: 100%;
    margin: 4px 0 0;
    font-size: 12.5px;
    color: var(--ink-faint);
  }

  /* ---------- responsive ---------- */
  @media (max-width: 940px) {
    .features-grid,
    .platform-grid {
      grid-template-columns: 1fr 1fr;
    }
    .ask-grid,
    .install-grid {
      grid-template-columns: 1fr;
      gap: 26px;
    }
  }
  @media (max-width: 640px) {
    .nav-links {
      display: none;
    }
    .features-grid,
    .platform-grid {
      grid-template-columns: 1fr;
    }
    .hero {
      padding-top: 30px;
    }
    .hero h1 {
      font-size: 34px;
    }
    .hero .lede {
      font-size: 16.5px;
    }
    .section {
      padding: 40px 0;
    }
  }
</style>
