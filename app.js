(function () {
  // 1. Portfolio Folder Carousels (visibility-aware auto-advance + manual arrows)
  const folders = window.PORTFOLIO_FOLDERS || [];
  const filtersEl = document.getElementById("portfolioFilters");
  const stackEl = document.getElementById("portfolioStack");

  const lightbox = document.getElementById("lightbox");
  const lbMedia = document.getElementById("lightboxMedia");
  const lbCaption = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");
  const lbPrev = document.getElementById("lightboxPrev");
  const lbNext = document.getElementById("lightboxNext");

  let lbState = null; // { folderIndex, itemIndex }
  const folderControllers = [];

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function openLightbox(folderIdx, itemIdx) {
    lbState = { folderIndex: folderIdx, itemIndex: itemIdx };
    renderLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lbMedia.innerHTML = "";
    lbState = null;
    document.body.style.overflow = "";
  }

  function renderLightbox() {
    if (!lbState) return;
    const folder = folders[lbState.folderIndex];
    const items = folder.items || [];
    if (!items.length) return;
    const item = items[lbState.itemIndex];
    lbMedia.innerHTML = "";

    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.controls = true;
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      lbMedia.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.name;
      lbMedia.appendChild(img);
    }
    const folderText = window.getPortfolioFolderText ? window.getPortfolioFolderText(folder) : folder;
    lbCaption.textContent = `${folderText.title} — ${item.name} (${lbState.itemIndex + 1} / ${items.length})`;
  }

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  if (lbPrev) {
    lbPrev.addEventListener("click", () => {
      if (!lbState) return;
      const len = folders[lbState.folderIndex].items.length;
      lbState.itemIndex = (lbState.itemIndex - 1 + len) % len;
      renderLightbox();
    });
  }
  if (lbNext) {
    lbNext.addEventListener("click", () => {
      if (!lbState) return;
      const len = folders[lbState.folderIndex].items.length;
      lbState.itemIndex = (lbState.itemIndex + 1) % len;
      renderLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lbState) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && lbPrev) lbPrev.click();
    if (e.key === "ArrowRight" && lbNext) lbNext.click();
  });

  if (filtersEl && stackEl) {
    const selectedIds = new Set();
    const folderBlocks = [];
    const filterButtons = [];

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "filter-pill is-active";
    allBtn.textContent = window.tSite ? window.tSite("filter_all") : "Все";
    allBtn.addEventListener("click", () => {
      selectedIds.clear();
      applyFilters();
    });
    filtersEl.appendChild(allBtn);

    const folderTextTargets = [];

    window.addEventListener("siteLangChange", () => {
      allBtn.textContent = window.tSite ? window.tSite("filter_all") : "Все";
      folderTextTargets.forEach((item) => {
        const ft = window.getPortfolioFolderText ? window.getPortfolioFolderText(item.folder) : item.folder;
        item.pill.textContent = `${ft.title} (${item.count})`;
        item.titleEl.textContent = ft.title;
        item.subEl.textContent = ft.subtitle;
        if (item.emptyEl && window.tSite) {
          item.emptyEl.textContent = window.tSite("empty_folder");
        }
      });
      if (lbState) renderLightbox();
    });

    function applyFilters() {
      const showAll = selectedIds.size === 0;
      allBtn.classList.toggle("is-active", showAll);
      filterButtons.forEach(({ id, btn }) => {
        btn.classList.toggle("is-active", selectedIds.has(id));
      });
      folderBlocks.forEach(({ id, block }) => {
        block.style.display = showAll || selectedIds.has(id) ? "" : "none";
      });
    }

    folders.forEach((folder, fIdx) => {
      const items = folder.items || [];
      const ft = window.getPortfolioFolderText ? window.getPortfolioFolderText(folder) : folder;

      // Multi-select filter pill
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "filter-pill";
      pill.textContent = `${ft.title} (${items.length})`;
      pill.addEventListener("click", () => {
        if (selectedIds.has(folder.id)) {
          selectedIds.delete(folder.id);
        } else {
          selectedIds.add(folder.id);
        }
        applyFilters();
      });
      filtersEl.appendChild(pill);
      filterButtons.push({ id: folder.id, btn: pill });

      // Folder block
      const block = document.createElement("article");
      block.className = "folder-block";
      block.id = `folder-${folder.id}`;
      folderBlocks.push({ id: folder.id, block });

      const head = document.createElement("div");
      head.className = "folder-head";

      const titleWrap = document.createElement("div");
      titleWrap.className = "folder-title-wrap";
      const codeEl = document.createElement("span");
      codeEl.className = "folder-code";
      codeEl.textContent = `/${folder.id}`;
      const titleEl = document.createElement("h3");
      titleEl.className = "folder-title";
      titleEl.textContent = ft.title;
      const subEl = document.createElement("p");
      subEl.className = "folder-sub";
      subEl.textContent = ft.subtitle;
      titleWrap.appendChild(codeEl);
      titleWrap.appendChild(titleEl);
      titleWrap.appendChild(subEl);

      const controls = document.createElement("div");
      controls.className = "folder-controls";

      if (items.length === 0) {
        head.appendChild(titleWrap);
        block.appendChild(head);
        const empty = document.createElement("div");
        empty.className = "empty-folder";
        empty.textContent = window.tSite ? window.tSite("empty_folder") : "Раздел в процессе наполнения. Материалы появятся в ближайшее время.";
        block.appendChild(empty);
        stackEl.appendChild(block);
        folderTextTargets.push({ folder, count: items.length, pill, titleEl, subEl, emptyEl: empty });
        return;
      }

      folderTextTargets.push({ folder, count: items.length, pill, titleEl, subEl, emptyEl: null });

      const hasVideo = items.some((it) => it.type === "video");
      const intervalMs = hasVideo ? 6000 : 3000;

      const counter = document.createElement("span");
      counter.className = "counter-badge";
      counter.textContent = `01 / ${pad2(items.length)}`;

      controls.appendChild(counter);
      head.appendChild(titleWrap);
      head.appendChild(controls);
      block.appendChild(head);

      // Carousel Stage
      const stage = document.createElement("div");
      stage.className = "carousel-stage";

      const slides = items.map((item, iIdx) => {
        const slide = document.createElement("div");
        slide.className = "carousel-slide" + (iIdx === 0 ? " is-active" : "");

        if (item.type === "video") {
          const video = document.createElement("video");
          video.muted = true;
          video.defaultMuted = true;
          video.setAttribute("muted", "");
          video.autoplay = true;
          video.loop = true;
          video.playsInline = true;
          video.setAttribute("playsinline", "");
          video.preload = iIdx < 2 ? "auto" : "none";
          video.dataset.src = item.src;
          if (iIdx < 2) {
            video.src = item.src;
          }
          slide.appendChild(video);
        } else {
          const img = document.createElement("img");
          img.alt = `${folder.title} — ${item.name}`;
          img.loading = "eager";
          img.decoding = "async";
          img.src = item.src;
          slide.appendChild(img);
        }

        slide.addEventListener("click", () => openLightbox(fIdx, iIdx));
        stage.appendChild(slide);
        return slide;
      });

      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "nav-arrow prev";
      prevBtn.setAttribute("aria-label", "Предыдущая работа");
      prevBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`;

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "nav-arrow next";
      nextBtn.setAttribute("aria-label", "Следующая работа");
      nextBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;

      stage.appendChild(prevBtn);
      stage.appendChild(nextBtn);
      block.appendChild(stage);

      // Caption & Dots
      const captionBar = document.createElement("div");
      captionBar.className = "slide-caption-bar";

      const slideName = document.createElement("div");
      slideName.className = "slide-name";

      const dotsRow = document.createElement("div");
      dotsRow.className = "dots-row";

      const showDots = true;
      const dots = showDots
        ? items.map((_, iIdx) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "dot-btn" + (iIdx === 0 ? " is-active" : "");
            dot.setAttribute("aria-label", `Слайд ${iIdx + 1}`);
            dot.addEventListener("click", () => {
              goTo(iIdx);
              resetTimer();
            });
            dotsRow.appendChild(dot);
            return dot;
          })
        : [];

      captionBar.appendChild(slideName);
      if (showDots) captionBar.appendChild(dotsRow);
      block.appendChild(captionBar);
      stackEl.appendChild(block);

      let current = 0;
      let isPlaying = true;
      let isVisible = false;
      let timerId = null;

      function syncMedia(idx) {
        slides.forEach((s, sIdx) => {
          const v = s.querySelector("video");
          if (!v) return;
          if (sIdx === idx && isVisible) {
            v.muted = true;
            v.preload = "auto";
            if (!v.src && v.dataset.src) {
              v.src = v.dataset.src;
              v.load();
            }
            const tryPlay = () => {
              if (s.classList.contains("is-active") && isVisible) {
                v.play().catch(() => {});
              }
            };
            if (v.readyState >= 2) {
              tryPlay();
            } else {
              v.addEventListener("canplay", tryPlay, { once: true });
              tryPlay();
            }
          } else {
            v.pause();
            // Gently preload only the immediate next video when block is visible
            const nextIdx = (idx + 1) % items.length;
            if (isVisible && sIdx === nextIdx && !v.src && v.dataset.src) {
              v.preload = "metadata";
              v.src = v.dataset.src;
            }
          }
        });
      }

      function updateUI() {
        const item = items[current];
        const typeLabel = item.type === "video" ? "VIDEO" : "RENDER";
        slideName.innerHTML = `<span class="slide-type">${typeLabel}</span>${item.name}`;
        counter.textContent = `${pad2(current + 1)} / ${pad2(items.length)}`;
        syncMedia(current);
      }

      function goTo(idx) {
        slides[current].classList.remove("is-active");
        if (dots[current]) dots[current].classList.remove("is-active");
        current = (idx + items.length) % items.length;
        slides[current].classList.add("is-active");
        if (dots[current]) dots[current].classList.add("is-active");
        updateUI();
      }

      function startTimer() {
        stopTimer();
        if (!isPlaying || !isVisible || items.length <= 1) return;
        timerId = setInterval(() => {
          if (!lbState && !document.hidden) {
            goTo(current + 1);
          }
        }, intervalMs);
      }

      function stopTimer() {
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
        }
      }

      function resetTimer() {
        if (isPlaying && isVisible) startTimer();
      }

      function setVisible(visible) {
        if (isVisible === visible) return;
        isVisible = visible;
        syncMedia(current);
        if (isVisible) {
          startTimer();
        } else {
          stopTimer();
        }
      }

      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              setVisible(entry.isIntersecting && block.style.display !== "none");
            });
          },
          { rootMargin: "150px 0px" }
        );
        io.observe(block);
      } else {
        setVisible(true);
      }

      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        goTo(current - 1);
        resetTimer();
      });

      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        goTo(current + 1);
        resetTimer();
      });

      updateUI();
      folderControllers.push({ startTimer, stopTimer, setVisible });
    });
  }
})();
