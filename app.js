(() => {
  'use strict';

  const REPO_OWNER = 'lnreddy-labs';
  const REPO_NAME = 'doota-releases';
  const RELEASES_API_URL = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`;
  const NIGHTLY_API_URL = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/tags/nightly`;
  const RELEASES_LATEST_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/latest`;
  const RELEASES_ALL_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases`;

  const SCREENSHOTS = [
    {
      id: 'workbench',
      label: 'Workbench',
      title: '3-Pane API Workbench',
      file: 'doota-workbench.png',
      src: 'assets/screenshots/doota-workbench.png',
      caption: 'Collections tree with HTTP method badges, tabbed request builder with live {{variable}} preview, and resolved variables inspector showing the active secret backend.'
    },
    {
      id: 'oauth2',
      label: 'OAuth 2.0',
      title: 'OAuth 2.0 Auth Editor (Zero WebView)',
      file: 'doota-v2-oauth2.png',
      src: 'assets/screenshots/doota-v2-oauth2.png',
      caption: 'Authorization Code + PKCE (S256) via OS default browser and RFC 8252 loopback listener, Client Credentials (basic/body), Password grant, and single-flight Refresh Token renewal.'
    },
    {
      id: 'graphql',
      label: 'GraphQL',
      title: 'GraphQL Dual-Pane Editor',
      file: 'doota-v2-graphql.png',
      src: 'assets/screenshots/doota-v2-graphql.png',
      caption: 'Dual-pane GraphQL Query editor (line numbers and application/json pill) paired with a Variables (JSON) editor synced to RequestBody.'
    },
    {
      id: 'cookies',
      label: 'SQLite Cookies',
      title: 'Persistent SQLite Cookie Jar',
      file: 'doota-v2-cookies.png',
      src: 'assets/screenshots/doota-v2-cookies.png',
      caption: 'Schema v2 SQLite persistence across restarts with RFC 6265 domain/IP/path/Secure matching, automatic expiry pruning, Prune Expired, and redacted export.'
    },
    {
      id: 'extract',
      label: 'Extractors',
      title: 'Response Variable Extraction & Chaining',
      file: 'doota-dx-extract.png',
      src: 'assets/screenshots/doota-dx-extract.png',
      caption: 'Define JSONPath, Header, Cookie, Regex (1 s ReDoS timeout), or StatusCode extractors. Rules marked Secret are masked as •••••••• and stored locally only.'
    },
    {
      id: 'runner',
      label: 'Collection Runner',
      title: 'Collection Runner Dialog (Ctrl+R)',
      file: 'doota-dx-runner.png',
      src: 'assets/screenshots/doota-dx-runner.png',
      caption: 'Run collections or folders sequentially with variable chaining, delay/timeout overrides, Stop on failure, and Allow production requests defaulting OFF.'
    },
    {
      id: 'quickopen',
      label: 'Quick-Open',
      title: 'Quick-Open Requests Palette (Ctrl+P)',
      file: 'doota-dx-quickopen.png',
      src: 'assets/screenshots/doota-dx-quickopen.png',
      caption: 'Jump straight to any request across collections by name, HTTP method, or URL template without leaving the keyboard.'
    },
    {
      id: 'git-diff',
      label: 'Git Diff',
      title: 'Source Control (DX Wave)',
      file: 'doota-dx-git.png',
      src: 'assets/screenshots/doota-dx-git.png',
      caption: 'Native system git CLI sidebar (branch, Fetch/Pull/Push, Stage All, Commit, Recent Commits). Supports structured semantic JSON diff and Ours vs Theirs conflict resolution when changes exist.'
    },
    {
      id: 'git',
      label: 'Source Control',
      title: 'Git Source Control Sidebar',
      file: 'doota-git.png',
      src: 'assets/screenshots/doota-git.png',
      caption: 'Uses your installed git CLI via ProcessStartInfo with ArgumentList so SSH keys, ssh-agent, GPG/SSH signing, and OS credential helpers work out of the box.'
    },
    {
      id: 'env',
      label: 'Environments',
      title: 'Environments & Secret Isolation',
      file: 'doota-env.png',
      src: 'assets/screenshots/doota-env.png',
      caption: 'Local, Development, Staging, and Production safety tiers. Secret variables store only secretRef in .doota/environments/*.json while values stay strictly local.'
    },
    {
      id: 'welcome',
      label: 'Welcome',
      title: 'Welcome Screen & Project Hub',
      file: 'doota-welcome.png',
      src: 'assets/screenshots/doota-welcome.png',
      caption: 'Create a starter sample project, open a local .doota/ folder, launch Scratch Mode, clone or initialize a Git repository, and inspect the active secret storage backend.'
    },
    {
      id: 'aot',
      label: 'NativeAOT',
      title: 'Published NativeAOT Binary (Linux x64)',
      file: 'doota-v2-aot.png',
      src: 'assets/screenshots/doota-v2-aot.png',
      caption: 'Captured directly from the published Linux x64 NativeAOT executable running headlessly via CushtyUI/opengles with zero problems reported by check.'
    }
  ];

  const PLATFORM_INFO = {
    linux: {
      id: 'linux-x64',
      label: 'Linux x64',
      shortLabel: 'Download for Linux x64',
      primaryLabel: 'Download .tar.gz',
      ext: '.tar.gz',
      pattern: (tag) => `doota-${tag}-linux-x64.tar.gz`,
      symbolsPattern: (tag) => `doota-${tag}-linux-x64-symbols.tar.gz`,
      symbolsExt: '.tar.gz'
    },
    windows: {
      id: 'win-x64',
      label: 'Windows x64',
      shortLabel: 'Download for Windows x64',
      primaryLabel: 'Download .zip',
      ext: '.zip',
      pattern: (tag) => `doota-${tag}-win-x64.zip`,
      symbolsPattern: (tag) => `doota-${tag}-win-x64-symbols.zip`,
      symbolsExt: '.zip'
    },
    'macos-arm64': {
      id: 'osx-arm64',
      label: 'macOS Apple Silicon',
      shortLabel: 'Download DOOTA.app (Apple Silicon)',
      primaryLabel: 'Download DOOTA.app',
      fallbackLabel: 'Download .tar.gz',
      ext: '.zip',
      pattern: (tag) => `doota-${tag}-osx-arm64.zip`,
      altPattern: (tag) => `doota-${tag}-osx-arm64.tar.gz`,
      symbolsPattern: (tag) => `doota-${tag}-osx-arm64-symbols.tar.gz`,
      symbolsExt: '.tar.gz'
    },
    'macos-x64': {
      id: 'osx-x64',
      label: 'macOS Intel',
      shortLabel: 'Download DOOTA.app (Intel Mac)',
      primaryLabel: 'Download DOOTA.app',
      fallbackLabel: 'Download .tar.gz',
      ext: '.zip',
      pattern: (tag) => `doota-${tag}-osx-x64.zip`,
      altPattern: (tag) => `doota-${tag}-osx-x64.tar.gz`,
      symbolsPattern: (tag) => `doota-${tag}-osx-x64-symbols.tar.gz`,
      symbolsExt: '.tar.gz'
    }
  };

  function detectOS() {
    const uaDataPlatform = navigator.userAgentData && typeof navigator.userAgentData.platform === 'string'
      ? navigator.userAgentData.platform.toLowerCase()
      : '';
    const ua = (navigator.userAgent || '').toLowerCase();
    const platform = (navigator.platform || '').toLowerCase();
    const combined = `${uaDataPlatform} ${platform} ${ua}`;

    if (combined.includes('win')) return 'windows';
    if (combined.includes('mac') || combined.includes('darwin')) return 'macos-arm64';
    if (combined.includes('linux') || combined.includes('x11') || combined.includes('cros')) return 'linux';
    return 'linux';
  }

  function formatBytes(bytes) {
    if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) return '—';
    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`;
    }
    return `${(bytes / 1024).toFixed(1)} KiB`;
  }

  function formatDate(isoString) {
    if (!isoString) return '';
    const parsed = new Date(isoString);
    if (Number.isNaN(parsed.getTime())) return '';
    return parsed.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  function setupHeader() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('site-nav');

    if (header) {
      const updateScrolled = () => {
        header.classList.toggle('scrolled', window.scrollY > 12);
      };
      updateScrolled();
      window.addEventListener('scroll', updateScrolled, { passive: true });
    }

    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('open')) {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.focus();
        }
      });
    }

    // Highlight active nav link as user scrolls.
    const sectionLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    const sections = sectionLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        return el ? { id, el, link } : null;
      })
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            sectionLinks.forEach((l) => l.classList.remove('active'));
            const match = sections.find((s) => s.el === entry.target);
            if (match) match.link.classList.add('active');
          });
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
      );
      sections.forEach((s) => observer.observe(s.el));
    }
  }

  function setupGallery() {
    const tabsContainer = document.getElementById('gallery-tabs');
    const thumbsContainer = document.getElementById('gallery-thumbs');
    const stage = document.getElementById('gallery-stage');
    const mainImg = document.getElementById('gallery-main-img');
    const titleEl = document.getElementById('gallery-title');
    const counterEl = document.getElementById('gallery-counter');
    const captionEl = document.getElementById('gallery-caption');
    const filePill = document.getElementById('gallery-file-pill');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    const zoomTrigger = document.getElementById('gallery-zoom-trigger');
    const expandBtn = document.getElementById('gallery-expand-btn');

    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbTitle = document.getElementById('lightbox-title');
    const lbCaption = document.getElementById('lightbox-caption');
    const lbCounter = document.getElementById('lightbox-counter');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');
    const lbClose = document.getElementById('lightbox-close');

    if (!tabsContainer || !thumbsContainer || !mainImg) return;

    let currentIndex = 0;
    let lastFocusedBeforeLightbox = null;
    const tabButtons = [];
    const thumbButtons = [];

    SCREENSHOTS.forEach((shot, index) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'gallery-tab';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', String(index === 0));
      tab.textContent = shot.label;
      tab.addEventListener('click', () => selectShot(index));
      tabsContainer.appendChild(tab);
      tabButtons.push(tab);

      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = 'thumb-btn';
      thumb.setAttribute('aria-label', `Show screenshot: ${shot.title}`);

      const img = document.createElement('img');
      img.className = 'thumb-img';
      img.src = shot.src;
      img.alt = shot.title;
      img.loading = 'lazy';
      img.decoding = 'async';

      const lbl = document.createElement('span');
      lbl.className = 'thumb-label';
      lbl.textContent = shot.label;

      thumb.appendChild(img);
      thumb.appendChild(lbl);
      thumb.addEventListener('click', () => selectShot(index));
      thumbsContainer.appendChild(thumb);
      thumbButtons.push(thumb);
    });

    function syncLightbox() {
      if (!lightbox || lightbox.hidden) return;
      const shot = SCREENSHOTS[currentIndex];
      lbImg.src = shot.src;
      lbImg.alt = shot.title;
      lbTitle.textContent = shot.title;
      lbCaption.textContent = shot.caption;
      lbCounter.textContent = `${currentIndex + 1} / ${SCREENSHOTS.length}`;
    }

    function selectShot(index, instant = false) {
      const total = SCREENSHOTS.length;
      currentIndex = ((index % total) + total) % total;
      const shot = SCREENSHOTS[currentIndex];

      tabButtons.forEach((btn, i) => {
        const active = i === currentIndex;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      thumbButtons.forEach((btn, i) => {
        btn.classList.toggle('active', i === currentIndex);
      });

      const applyShot = () => {
        mainImg.src = shot.src;
        mainImg.alt = `${shot.title} — DOOTA desktop application screenshot`;
        mainImg.classList.remove('swapping');
      };

      if (instant) {
        applyShot();
      } else {
        mainImg.classList.add('swapping');
        window.setTimeout(applyShot, 90);
      }

      if (titleEl) titleEl.textContent = shot.title;
      if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${total}`;
      if (captionEl) captionEl.textContent = shot.caption;
      if (filePill) filePill.textContent = shot.file;

      syncLightbox();
    }

    function openLightbox(customShot) {
      if (!lightbox) return;
      lastFocusedBeforeLightbox = document.activeElement;
      if (customShot) {
        const found = SCREENSHOTS.findIndex((s) => s.src === customShot.src);
        if (found >= 0) selectShot(found, true);
      }
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      syncLightbox();
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === 'function') {
        lastFocusedBeforeLightbox.focus();
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', () => selectShot(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => selectShot(currentIndex + 1));
    if (zoomTrigger) zoomTrigger.addEventListener('click', () => openLightbox());
    if (expandBtn) expandBtn.addEventListener('click', () => openLightbox());

    const heroZoomBtn = document.getElementById('hero-zoom-btn');
    if (heroZoomBtn) {
      heroZoomBtn.addEventListener('click', () => openLightbox(SCREENSHOTS[0]));
    }

    if (stage) {
      stage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          selectShot(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          selectShot(currentIndex + 1);
        }
      });
    }

    if (lightbox) {
      if (lbPrev) lbPrev.addEventListener('click', () => selectShot(currentIndex - 1, true));
      if (lbNext) lbNext.addEventListener('click', () => selectShot(currentIndex + 1, true));
      if (lbClose) lbClose.addEventListener('click', closeLightbox);

      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });

      document.addEventListener('keydown', (e) => {
        if (lightbox.hidden) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          closeLightbox();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          selectShot(currentIndex - 1, true);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          selectShot(currentIndex + 1, true);
        }
      });
    }

    selectShot(0, true);
  }

  function setupCopyButtons() {
    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const targetId = btn.getAttribute('data-copy-target');
        const target = targetId ? document.getElementById(targetId) : null;
        if (!target) return;

        const text = target.textContent ? target.textContent.trim() : '';
        if (!text) return;

        let ok = false;
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          try {
            await navigator.clipboard.writeText(text);
            ok = true;
          } catch {
            ok = false;
          }
        }

        if (!ok) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try {
            ok = document.execCommand('copy');
          } catch {
            ok = false;
          }
          document.body.removeChild(ta);
        }

        const original = btn.dataset.originalLabel || btn.textContent;
        btn.dataset.originalLabel = original;
        btn.textContent = ok ? 'Copied' : 'Copy failed';
        btn.classList.toggle('copied', ok);
        window.setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove('copied');
        }, 1600);
      });
    });
  }

  function setupOSAndReleases() {
    const detected = detectOS();
    const info = PLATFORM_INFO[detected] || PLATFORM_INFO.linux;

    const heroBtn = document.getElementById('hero-download-btn');
    const heroBtnLabel = document.getElementById('hero-download-label');
    const heroOsNote = document.getElementById('hero-os-note');

    if (heroBtnLabel) {
      heroBtnLabel.textContent = info.shortLabel;
    }
    if (heroOsNote) {
      heroOsNote.textContent = detected === 'macos-arm64'
        ? 'Detected macOS · Native DOOTA.app bundle (Apple Silicon; Intel Mac x64 also available below)'
        : `Detected ${info.label} · NativeAOT bundle (${info.ext})`;
    }

    document.querySelectorAll('.download-card[data-os]').forEach((card) => {
      card.classList.toggle('recommended', card.getAttribute('data-os') === detected);
    });

    const releasePill = document.getElementById('release-tag-pill');
    const releaseText = document.getElementById('release-status-text');
    const checksumLink = document.getElementById('checksum-link');
    const channelToggle = document.getElementById('channel-toggle');
    const btnStable = document.getElementById('channel-btn-stable');
    const btnNightly = document.getElementById('channel-btn-nightly');

    const applyFallback = (message) => {
      if (releasePill) {
        releasePill.textContent = 'Releases';
        releasePill.classList.remove('release-tag-pill--nightly');
        releasePill.classList.add('release-tag-pill--fallback');
      }
      if (releaseText) {
        releaseText.textContent = message;
      }
      if (checksumLink) {
        checksumLink.href = RELEASES_ALL_URL;
      }
      if (channelToggle) {
        channelToggle.hidden = true;
      }
    };

    const extractShortSha = (release) => {
      if (!release || typeof release.body !== 'string') return '';
      const match = release.body.match(/commit\s+`?([0-9a-f]{7,12})`?/i);
      return match ? match[1] : '';
    };

    const renderRelease = (release, channel) => {
      const tag = release.tag_name;
      const isNightly = channel === 'nightly';
      const assets = Array.isArray(release.assets) ? release.assets : [];
      const publishedDate = formatDate(release.published_at || release.created_at);
      const shortSha = isNightly ? extractShortSha(release) : '';

      if (releasePill) {
        releasePill.textContent = isNightly && shortSha ? `nightly · ${shortSha}` : tag;
        releasePill.classList.remove('release-tag-pill--fallback');
        releasePill.classList.toggle('release-tag-pill--nightly', isNightly);
      }
      if (releaseText) {
        if (isNightly) {
          releaseText.textContent = publishedDate
            ? `Rolling main build updated ${publishedDate} via GitHub Actions NativeAOT matrix.`
            : 'Rolling main build published via GitHub Actions NativeAOT matrix.';
        } else {
          releaseText.textContent = publishedDate
            ? `Latest stable release published ${publishedDate} via GitHub Actions NativeAOT matrix.`
            : 'Latest stable release built via GitHub Actions NativeAOT matrix.';
        }
      }

      if (btnStable) {
        btnStable.classList.toggle('active', !isNightly);
        btnStable.setAttribute('aria-pressed', String(!isNightly));
      }
      if (btnNightly) {
        btnNightly.classList.toggle('active', isNightly);
        btnNightly.setAttribute('aria-pressed', String(isNightly));
      }

      const checksumAsset = assets.find((a) => a && a.name === 'SHA256SUMS.txt');
      if (checksumLink && checksumAsset && checksumAsset.browser_download_url) {
        checksumLink.href = checksumAsset.browser_download_url;
        checksumLink.textContent = `SHA256SUMS.txt (${formatBytes(checksumAsset.size)})`;
      } else if (checksumLink) {
        checksumLink.href = release.html_url || RELEASES_ALL_URL;
        checksumLink.textContent = 'SHA256SUMS.txt';
      }

      Object.entries(PLATFORM_INFO).forEach(([osKey, osInfo]) => {
        const expectedName = osInfo.pattern(tag);
        const expectedAlt = typeof osInfo.altPattern === 'function' ? osInfo.altPattern(tag) : null;
        const expectedSymbols = osInfo.symbolsPattern(tag);

        const primaryAsset = assets.find((a) => a && a.name === expectedName);
        const altAsset = expectedAlt ? assets.find((a) => a && a.name === expectedAlt) : null;
        const symAsset = assets.find((a) => a && a.name === expectedSymbols);

        // Fall back gracefully to portable tarball on older releases that predated DOOTA.app .zip bundles.
        const effectivePrimary = primaryAsset || altAsset;
        const usedFallbackAlt = !primaryAsset && Boolean(altAsset);

        const nameEl = document.getElementById(`dl-file-${osKey}`);
        const sizeEl = document.getElementById(`dl-size-${osKey}`);
        const btnEl = document.getElementById(`dl-btn-${osKey}`);
        const altEl = document.getElementById(`dl-alt-${osKey}`);
        const symEl = document.getElementById(`dl-sym-${osKey}`);

        if (nameEl) nameEl.textContent = effectivePrimary ? effectivePrimary.name : expectedName;
        if (sizeEl) sizeEl.textContent = effectivePrimary ? formatBytes(effectivePrimary.size) : 'See release page';
        if (btnEl) {
          btnEl.href = effectivePrimary && effectivePrimary.browser_download_url
            ? effectivePrimary.browser_download_url
            : (release.html_url || RELEASES_LATEST_URL);
          if (effectivePrimary) {
            btnEl.textContent = usedFallbackAlt && osInfo.fallbackLabel
              ? osInfo.fallbackLabel
              : osInfo.primaryLabel;
          } else {
            btnEl.textContent = 'Open Release';
          }
        }
        if (altEl) {
          if (primaryAsset && altAsset && altAsset.browser_download_url) {
            altEl.hidden = false;
            altEl.href = altAsset.browser_download_url;
            altEl.textContent = `Portable tarball (${formatBytes(altAsset.size)})`;
          } else if (usedFallbackAlt) {
            altEl.hidden = true;
          } else {
            altEl.hidden = false;
            altEl.href = release.html_url || RELEASES_ALL_URL;
            altEl.textContent = 'Portable tarball (.tar.gz)';
          }
        }
        if (symEl) {
          if (symAsset && symAsset.browser_download_url) {
            symEl.href = symAsset.browser_download_url;
            symEl.textContent = `Debug symbols (${formatBytes(symAsset.size)})`;
          } else {
            symEl.href = release.html_url || RELEASES_ALL_URL;
            symEl.textContent = `Debug symbols (-symbols${osInfo.symbolsExt})`;
          }
        }

        if (osKey === detected && heroBtn && effectivePrimary && effectivePrimary.browser_download_url) {
          heroBtn.href = effectivePrimary.browser_download_url;
          if (heroOsNote) {
            const labelTag = isNightly && shortSha ? `nightly · ${shortSha}` : tag;
            heroOsNote.textContent = `Detected ${osInfo.label} · ${labelTag} (${formatBytes(effectivePrimary.size)})`;
          }
        }
      });
    };

    const fetchRelease = (url) => {
      const controller = typeof AbortController === 'function' ? new AbortController() : null;
      const timeoutId = controller ? window.setTimeout(() => controller.abort(), 5000) : null;
      return fetch(url, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller ? controller.signal : undefined
      })
        .then((res) => {
          if (timeoutId) window.clearTimeout(timeoutId);
          if (!res.ok) {
            const err = new Error(`HTTP ${res.status}`);
            err.status = res.status;
            throw err;
          }
          return res.json();
        })
        .then((data) => {
          if (!data || typeof data.tag_name !== 'string') {
            throw new Error('Invalid release metadata');
          }
          return data;
        })
        .catch((err) => {
          if (timeoutId) window.clearTimeout(timeoutId);
          throw err;
        });
    };

    Promise.allSettled([fetchRelease(RELEASES_API_URL), fetchRelease(NIGHTLY_API_URL)])
      .then(([stableResult, nightlyResult]) => {
        const stable = stableResult.status === 'fulfilled' ? stableResult.value : null;
        const nightly = nightlyResult.status === 'fulfilled' ? nightlyResult.value : null;

        if (!stable && !nightly) {
          const statuses = [stableResult, nightlyResult]
            .map((r) => (r.status === 'rejected' && r.reason ? r.reason.status : undefined))
            .filter(Boolean);
          if (statuses.includes(403) || statuses.includes(429)) {
            applyFallback('GitHub API rate limit reached — open GitHub Releases directly for latest binaries.');
          } else if (statuses.length > 0 && statuses.every((s) => s === 404)) {
            applyFallback('No published release yet — configure RELEASES_REPO_TOKEN to auto-publish nightly & stable builds.');
          } else {
            applyFallback('Could not query release metadata — open GitHub Releases directly for available builds.');
          }
          return;
        }

        if (channelToggle) {
          channelToggle.hidden = !(stable && nightly);
        }
        if (btnStable) {
          btnStable.disabled = !stable;
          btnStable.onclick = () => {
            if (stable) renderRelease(stable, 'stable');
          };
        }
        if (btnNightly) {
          btnNightly.disabled = !nightly;
          btnNightly.onclick = () => {
            if (nightly) renderRelease(nightly, 'nightly');
          };
        }

        if (stable) {
          renderRelease(stable, 'stable');
        } else {
          renderRelease(nightly, 'nightly');
        }
      });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupHeader();
    setupGallery();
    setupCopyButtons();
    setupOSAndReleases();
  });
})();
