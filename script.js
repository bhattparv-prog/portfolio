(function () {
  const cfg = SITE_CONFIG;

  // Helper: Extract Instagram shortcode & type from full URL
  function parseInstagramUrl(url, fallbackType) {
    if (!url || typeof url !== 'string') return null;
    const trimmed = url.trim();
    if (!trimmed) return null;
    const match = trimmed.match(/instagram\.com\/(?:reel|reels|p|tv)\/([A-Za-z0-9_-]+)/i);
    if (!match) return null;
    const id = match[1];
    const isReel = /instagram\.com\/reels?\//i.test(trimmed) || fallbackType === 'reel';
    const embedType = isReel ? 'reel' : 'p';
    return {
      id,
      type: embedType,
      url: trimmed,
      embedUrl: `https://www.instagram.com/${embedType}/${id}/embed/`,
    };
  }

  // Update dynamic counts across header, hero, stats & section headings
  const reelsCount = REELS.length;
  const clientsCount = CLIENTS.length;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText('navReelsCount', `(${reelsCount})`);
  setText('reelsHeadingCount', `REELS (${reelsCount})`);
  setText('heroCtaReels', `EXPLORE ${reelsCount} FEATURED REELS`);
  setText('statExperience', cfg.experience);
  setText('statReels', `${reelsCount}`);
  setText('statClients', cfg.clientsCount);
  setText('statTools', cfg.toolsCount);
  setText('filterAllBtn', `All (${clientsCount})`);
  setText('year', new Date().getFullYear());

  // Optional email block in footer (only shown when user fills SITE_CONFIG.email)
  const emailWrap = document.getElementById('footerEmailWrap');
  if (emailWrap && cfg.email) {
    emailWrap.hidden = false;
    const link = document.getElementById('footerEmailLink');
    const copyBtn = document.getElementById('footerEmailCopy');
    link.href = `mailto:${cfg.email}`;
    link.textContent = cfg.email;
    copyBtn.dataset.copy = cfg.email;
  }

  // Optional Instagram handle block in footer
  const igWrap = document.getElementById('footerIgWrap');
  if (igWrap && cfg.instagramUrl) {
    igWrap.hidden = false;
    const link = document.getElementById('footerIgLink');
    link.href = cfg.instagramUrl;
    link.textContent = cfg.instagramHandle || cfg.instagramUrl;
  }

  // Render Reels Horizontal Strip — INLINE PREVIEW (no click required)
  const reelsStrip = document.getElementById('reelsStrip');
  REELS.forEach((reel, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const tone = `reel-tone-${(idx % 4) + 1}`;
    const stagger = idx % 2 === 1 ? 'stagger-down' : '';
    const parsed = parseInstagramUrl(reel.url, 'reel');
    const hasLink = Boolean(parsed);

    const fig = document.createElement('figure');
    fig.className = `reel-sheet ${stagger}`;
    fig.innerHTML = hasLink
      ? `
        <div class="reel-card-box has-embed">
          <iframe
            class="inline-embed-frame"
            src="${parsed.embedUrl}"
            title="${reel.title} — Instagram Reel ${num}"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <figcaption class="reel-caption label">
          <span>#${num} · ${reel.tag}</span>
          <span class="reel-caption-actions">
            <button
              type="button"
              class="reel-mini-btn"
              data-expand="true"
              data-kind="reel"
              data-num="${num}"
              data-title="${reel.title}"
              data-url="${parsed.url}"
              data-embed="${parsed.embedUrl}"
              data-id="${parsed.id}"
            >Expand</button>
            <a href="${parsed.url}" target="_blank" rel="noopener noreferrer">Open IG ↗</a>
          </span>
        </figcaption>
      `
      : `
        <div class="reel-card-box is-pending ${tone}">
          <div class="label" style="display:flex;justify-content:space-between;gap:0.5rem;opacity:0.85;">
            <span>REEL #${num}</span>
            <span>9:16</span>
          </div>
          <div class="reel-preview-center">
            <div class="reel-preview-ring" aria-hidden="true">IG</div>
            <span class="inline-slot-status"><span class="slot-dot" aria-hidden="true"></span>Inline Preview Slot</span>
            <p style="font-size:0.86rem;color:var(--ink-soft);max-width:24ch;">
              Paste the Instagram Reel link in <strong>data.js</strong> — it will render live right here automatically.
            </p>
          </div>
          <div>
            <div class="display" style="font-size:1.6rem;line-height:0.92;">${reel.title}</div>
            <div class="label" style="opacity:0.75;margin-top:0.35rem;">${reel.tag} · Direct Embed Ready</div>
          </div>
        </div>
        <figcaption class="reel-caption label">
          <span>${reel.tag}</span>
          <span class="status-pending">Link Pending</span>
        </figcaption>
      `;
    reelsStrip.appendChild(fig);
  });

  const reelsEndCard = document.createElement('a');
  reelsEndCard.href = '#contact';
  reelsEndCard.className = 'strip-end-card';
  reelsEndCard.innerHTML = `
    <span class="label">${String(reelsCount).padStart(2, '0')} REELS DECK</span>
    <span class="display" style="font-size:clamp(2.2rem, 3.6vw, 3.2rem);line-height:0.9;">NEED A REEL? LET'S EDIT →</span>
  `;
  reelsStrip.appendChild(reelsEndCard);

  // Render Spotlights
  const spotlightWrap = document.getElementById('spotlightGrid');
  if (spotlightWrap) {
    SPOTLIGHTS.forEach((sp, i) => {
      const a = document.createElement('a');
      a.href = sp.url;
      a.className = `work-card work-card-${i + 1}`;
      if (sp.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.innerHTML = `
        <div class="work-media">
          <div class="work-poster p${i + 1}">
            <div class="label" style="opacity:0.78;">${sp.kicker}</div>
            <div class="display poster-big">${sp.headline}</div>
            <div class="label" style="display:flex;justify-content:space-between;gap:0.75rem;">
              <span>${sp.handle}</span>
              <span>${sp.external ? 'INSTAGRAM ↗' : 'VIEW WORK ↘'}</span>
            </div>
          </div>
        </div>
        <div class="work-meta-row">
          <h3 class="display work-name">${sp.title}</h3>
          <span class="label">${sp.category}</span>
        </div>
        <p class="work-desc">${sp.desc}</p>
      `;
      spotlightWrap.appendChild(a);
    });
  }

  // Render Client List (7+ accounts)
  const clientList = document.getElementById('clientList');
  CLIENTS.forEach((c, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const li = document.createElement('li');
    li.dataset.cat = c.category;
    const isLink = Boolean(c.url && c.url.trim());
    const tag = isLink ? 'a' : 'div';
    const attrs = isLink ? `href="${c.url}" target="_blank" rel="noopener noreferrer"` : '';
    li.innerHTML = `
      <${tag} ${attrs} class="client-row-link">
        <span class="label row-num">${num}</span>
        <span class="display row-title">${c.name}</span>
        <span class="row-scope">${c.handle} · ${c.scope}</span>
        <span class="row-arrow">${isLink ? '↗' : '—'}</span>
      </${tag}>
    `;
    clientList.appendChild(li);
  });

  // Horizontal Strip Arrow Buttons
  document.querySelectorAll('[data-scroll-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.scrollTarget);
      if (!target) return;
      const dir = Number(btn.dataset.dir) || 1;
      const step = Math.min(target.clientWidth * 0.72, 420);
      target.scrollBy({ left: dir * step, behavior: 'smooth' });
    });
  });

  // Optional Expand Modal (for enlarged view of linked Reels/Posts)
  const modal = document.getElementById('previewModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalEmbed = document.getElementById('modalEmbed');
  const modalFootLabel = document.getElementById('modalFootLabel');
  const modalExternal = document.getElementById('modalExternal');
  const closeModalBtn = document.getElementById('closeModal');
  let lastFocused = null;

  function openExpand(btn) {
    lastFocused = document.activeElement;
    const kind = btn.dataset.kind === 'post' ? 'POST' : 'REEL';
    const num = btn.dataset.num;
    const title = btn.dataset.title;
    const url = btn.dataset.url;
    const embed = btn.dataset.embed;
    const id = btn.dataset.id;

    modalTitle.textContent = `${kind} #${num} — ${id}`;
    modalEmbed.innerHTML = `<iframe src="${embed}" title="${title} Preview" allowfullscreen loading="lazy"></iframe>`;
    modalFootLabel.textContent = 'DIRECT LINK:';
    modalExternal.href = url;
    modalExternal.textContent = 'OPEN IG ↗';
    modal.classList.add('open');
    closeModalBtn.focus();
  }

  function closePreview() {
    modal.classList.remove('open');
    modalEmbed.innerHTML = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-expand="true"]');
    if (btn) openExpand(btn);
  });

  closeModalBtn.addEventListener('click', closePreview);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closePreview();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closePreview();
  });

  // Client Category Filter Tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const clientItems = document.querySelectorAll('#clientList li');
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const filter = tab.dataset.filter;
      clientItems.forEach((item) => {
        item.classList.toggle('hidden', !(filter === 'all' || item.dataset.cat === filter));
      });
    });
  });

  // Copy to Clipboard + Toast
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
      showToast('Copied: ' + val);
    } catch {
      showToast('Copy manually: ' + val);
    }
  });

  // Inquiry Form -> Opens WhatsApp directly or Email app with pre-filled project brief
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const project = document.getElementById('projectType').value.trim();
    const msg = document.getElementById('projectMsg').value.trim();
    const text = `Hi Parv! My name is ${name}.\nProject Type: ${project}\n\nBrief:\n${msg}`;
    const waUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp chat...');
  });

  const sendEmailBtn = document.getElementById('sendEmailBtn');
  if (sendEmailBtn && cfg.email) {
    sendEmailBtn.addEventListener('click', () => {
      if (!form.reportValidity()) return;
      const name = document.getElementById('senderName').value.trim();
      const project = document.getElementById('projectType').value.trim();
      const msg = document.getElementById('projectMsg').value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry: ${project} (${name})`);
      const body = encodeURIComponent(`Hi Parv,\n\nMy name is ${name}.\nProject Type: ${project}\n\nBrief:\n${msg}\n`);
      window.location.href = `mailto:${cfg.email}?subject=${subject}&body=${body}`;
      showToast('Opening email app...');
    });
  }
})();
