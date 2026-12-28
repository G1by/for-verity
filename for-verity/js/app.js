/* ==========================================================================
   APP — renders the site from window.SITE_CONTENT (js/content.js) and wires
   up the interactions: envelope opening, lightbox, open-when letters, nav.
   No personal content lives here; edit js/content.js instead.
   ========================================================================== */

(function () {
  "use strict";

  const C = window.SITE_CONTENT;
  if (!C) {
    console.error("content.js failed to load — the site has no content to render.");
    return;
  }

  /* ---------------------------------------------------------- helpers -- */

  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };

  // Graceful image loading: if a photo fails (or is a placeholder that was
  // removed), fall back to a styled "photo coming soon" tile instead of a
  // broken-image icon.
  function makeImage(src, alt, fallbackNote, fallbackClass) {
    const img = document.createElement("img");
    img.alt = alt || "";
    img.loading = "lazy";
    img.addEventListener("error", () => {
      const box = document.createElement("div");
      box.className = fallbackClass || "song-cover-missing";
      box.textContent = fallbackNote || "photo coming soon";
      img.replaceWith(box);
    });
    if (src) img.src = src;
    else img.src = "";
    return img;
  }

  /* ------------------------------------------------- hero + footer text -- */

  function renderHero() {
    const h = C.hero || {};
    $("#hero-kicker").textContent = h.kicker || "";
    $("#hero-title").textContent = h.title || "For Verity";
    $("#hero-subtitle").textContent = h.subtitle || "";
    $("#hero-hint").textContent = h.hint || "";
    $("#footer-note").textContent = (C.footer && C.footer.note) || "";
  }

  /* ------------------------------------------------------------- letter -- */

  function renderLetter() {
    const L = C.letter || {};
    $("#letter-greeting").textContent = L.greeting || "";
    const body = $("#letter-body");
    body.textContent = "";
    (L.paragraphs || []).forEach((para) => {
      const p = el("p", "", para);
      body.appendChild(p);
    });
    $("#letter-closing").textContent = L.closing || "";
    $("#letter-signature").textContent = L.signature || "";
  }

  // Envelope choreography: click → flap opens → letter peeks out →
  // envelope fades → paper reveal expands.
  function wireMainEnvelope() {
    const envelope = $("#main-envelope");
    const reveal = $("#letter-reveal");
    if (!envelope || !reveal) return;

    let opened = false;

    function open() {
      if (opened) return;
      opened = true;
      envelope.classList.add("is-open");
      envelope.setAttribute("aria-expanded", "true");
      envelope.setAttribute("aria-label", "Letter open");

      // After the flap animation, slide the envelope away and reveal paper.
      setTimeout(() => {
        envelope.classList.add("is-gone");
        reveal.classList.add("is-open");
      }, 900);
    }

    envelope.addEventListener("click", open);
    envelope.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  }

  /* ------------------------------------------------------------- songs -- */

  function renderSongs() {
    const grid = $("#song-grid");
    grid.textContent = "";
    const songs = C.songs || [];

    if (songs.length === 0) {
      grid.appendChild(el("p", "section-note", "No songs yet — add some in js/content.js."));
      return;
    }

    songs.forEach((song, i) => {
      const card = el("article", "song-card");

      // cover artwork (placeholder-friendly)
      const cover = el("div", "song-cover");
      const img = makeImage(song.cover, `Album cover for ${song.title || "song " + (i + 1)}`, "cover soon");
      cover.appendChild(img);
      card.appendChild(cover);

      const info = el("div", "song-info");
      info.appendChild(el("h3", "", song.title || "Untitled"));
      if (song.artist) info.appendChild(el("p", "song-artist", song.artist));
      if (song.note) info.appendChild(el("p", "song-note", song.note));

      // streaming link — hidden entirely when no URL is provided
      if (song.link) {
        const a = el("a", "song-link", "Listen \u2197");
        a.href = song.link;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        info.appendChild(a);
      }

      card.appendChild(info);
      grid.appendChild(card);
    });
  }

  /* ----------------------------------------------------------- gallery -- */

  function renderGallery() {
    const grid = $("#polaroid-grid");
    grid.textContent = "";
    const photos = C.photos || [];

    if (photos.length === 0) {
      grid.appendChild(el("p", "section-note", "No photos yet — add some in js/content.js."));
      return;
    }

    photos.forEach((photo, i) => {
      const card = el("figure", "polaroid");
      // slight, deterministic-ish tilt for scrapbook personality
      const tilt = ((i * 37) % 7) - 3; // -3..+3 degrees
      card.style.transform = `rotate(${tilt}deg)`;

      const img = makeImage(photo.src, photo.caption || `Photo ${i + 1}`, "photo coming soon", "polaroid-img-missing");
      img.classList.add("polaroid-img");
      card.appendChild(img);

      const cap = el("figcaption", "polaroid-caption");
      if (photo.caption) cap.appendChild(el("span", "", photo.caption));
      if (photo.date) {
        const date = el("p", "polaroid-date", photo.date);
        card.appendChild(cap);
        card.appendChild(date);
      } else {
        card.appendChild(cap);
      }

      card.addEventListener("click", () => openLightbox(photo));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(photo); }
      });
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", photo.caption ? `View photo: ${photo.caption}` : `View photo ${i + 1}`);

      grid.appendChild(card);
    });
  }

  /* ----------------------------------------------------------- lightbox -- */

  const lightbox = $("#lightbox");
  let lastFocus = null;

  function openLightbox(photo) {
    lastFocus = document.activeElement;
    $("#lightbox-img").src = photo.src || "";
    $("#lightbox-caption").textContent = photo.caption || "";
    $("#lightbox-date").textContent = photo.date || "";
    lightbox.hidden = false;
    $(".lightbox-close").focus();
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  function wireLightbox() {
    lightbox.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close")) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  /* ---------------------------------------------------------- open when -- */

  function renderOpenWhen() {
    const grid = $("#openwhen-grid");
    grid.textContent = "";
    const letters = C.openWhen || [];

    if (letters.length === 0) {
      grid.appendChild(el("p", "section-note", "No letters yet — add some in js/content.js."));
      return;
    }

    letters.forEach((item, i) => {
      const card = el("article", "openwhen-card");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open: ${item.category}`);

      const mini = el("div", "mini-envelope");
      const flap = el("div", "mini-flap");
      const seal = el("div", "mini-seal");
      seal.innerHTML =
        '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' +
        '<path d="M12 21 C 8 16, 2 13, 2 8 C 2 4.5, 5 2, 8 3 C 10 4, 12 6, 12 6 ' +
        'C 12 6, 14 4, 16 3 C 19 2, 22 4.5, 22 8 C 22 13, 16 16, 12 21 Z" fill="currentColor"/></svg>';
      mini.appendChild(flap);
      mini.appendChild(seal);
      card.appendChild(mini);

      card.appendChild(el("p", "openwhen-label", item.category || "Open when\u2026"));
      card.appendChild(el("p", "openwhen-hint", "click to open"));

      function openIt() {
        mini.classList.add("is-open");
        setTimeout(() => openModalLetter(item), 550);
      }

      card.addEventListener("click", openIt);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openIt(); }
      });

      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------- letter modal -- */

  const modal = $("#letter-modal");

  function openModalLetter(item) {
    lastFocus = document.activeElement;
    $("#modal-category").textContent = item.category
      ? item.category.toUpperCase()
      : "";
    $("#modal-greeting").textContent = item.greeting || "";
    const body = $("#modal-body");
    body.textContent = "";
    const paras = Array.isArray(item.letter) ? item.letter : [item.letter];
    paras.forEach((para) => body.appendChild(el("p", "", para || "")));
    $("#modal-closing").textContent = item.closing || "";
    $("#modal-signature").textContent = item.signature || "";
    modal.hidden = false;
    $(".modal-close").focus();
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  function wireModal() {
    modal.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  /* --------------------------------------------------------------- nav -- */

  // Highlight the nav link for the section currently in view.
  // Uses scroll position + section offsets (no IntersectionObserver), so it
  // behaves identically in every browser and can be tested by dispatching
  // scroll events.
  function wireNavHighlight() {
    const links = Array.from(document.querySelectorAll(".nav-links a"));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    function update() {
      const probe = window.scrollY + window.innerHeight * 0.35;
      let active = null;
      sections.forEach((s) => {
        const top = s.offsetTop;
        if (top <= probe) active = s;
      });
      links.forEach((l) => {
        const match = active && l.getAttribute("href") === "#" + active.id;
        l.classList.toggle("is-active", !!match);
      });
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  // Hero CTA scrolls to the letter and opens the envelope.
  function wireHeroCta() {
    const btn = $("#enter-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const letterSection = $("#letter");
      if (letterSection) letterSection.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        const envelope = $("#main-envelope");
        if (envelope && !envelope.classList.contains("is-open")) {
          envelope.click();
        }
      }, 700);
    });
  }

  /* ------------------------------------------------------------- init -- */

  function init() {
    renderHero();
    renderLetter();
    renderSongs();
    renderGallery();
    renderOpenWhen();
    wireMainEnvelope();
    wireLightbox();
    wireModal();
    wireNavHighlight();
    wireHeroCta();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();