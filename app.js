(function () {
  // 1. Twinkling stars in Hero Stage
  const starsBox = document.getElementById("heroStars");
  if (starsBox) {
    for (let i = 0; i < 20; i++) {
      const b = document.createElement("b");
      b.style.left = (Math.random() * 94 + 3).toFixed(1) + "%";
      b.style.top = (Math.random() * 90 + 5).toFixed(1) + "%";
      b.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
      starsBox.appendChild(b);
    }
  }

  // 2. Portfolio Folder Carousels (auto-advance every 1000ms + manual arrows)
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
    lbCaption.textContent = `${folder.title} — ${item.name} (${lbState.itemIndex + 1} / ${items.length})`;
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
    folders.forEach((folder, fIdx) => {
      const items = folder.items || [];

      // Filter pill
      const pill = document.createElement("a");
      pill.className = "filter-pill";
      pill.href = `#folder-${folder.id}`;
      pill.textContent = `${folder.title} (${items.length})`;
      filtersEl.appendChild(pill);

      // Folder block
      const block = document.createElement("article");
      block.className = "folder-block";
      block.id = `folder-${folder.id}`;

      const head = document.createElement("div");
      head.className = "folder-head";

      const titleWrap = document.createElement("div");
      titleWrap.className = "folder-title-wrap";
      titleWrap.innerHTML = `
        <span class="folder-code">/${folder.id}</span>
        <h3 class="folder-title">${folder.title}</h3>
        <p class="folder-sub">${folder.subtitle}</p>
      `;

      const controls = document.createElement("div");
      controls.className = "folder-controls";

      if (items.length === 0) {
        head.appendChild(titleWrap);
        block.appendChild(head);
        const empty = document.createElement("div");
        empty.className = "empty-folder";
        empty.textContent = "Раздел в процессе наполнения. Материалы появятся в ближайшее время.";
        block.appendChild(empty);
        stackEl.appendChild(block);
        return;
      }

      const hasVideo = items.some((it) => it.type === "video");
      const intervalMs = hasVideo ? 6000 : 3000;
      const intervalLabel = hasVideo ? "Авто · 6с" : "Авто · 3с";

      const counter = document.createElement("span");
      counter.className = "counter-badge";
      counter.textContent = `01 / ${pad2(items.length)}`;

      const autoBtn = document.createElement("button");
      autoBtn.type = "button";
      autoBtn.className = "auto-btn is-playing";
      autoBtn.textContent = intervalLabel;
      autoBtn.title = `Включить или поставить на паузу автоперелистывание (${hasVideo ? "раз в 6 секунд" : "раз в 3 секунды"})`;

      controls.appendChild(counter);
      controls.appendChild(autoBtn);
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
      let timerId = null;

      function syncMedia(idx) {
        slides.forEach((s, sIdx) => {
          const v = s.querySelector("video");
          if (!v) return;
          if (sIdx === idx) {
            v.muted = true;
            v.preload = "auto";
            if (!v.src && v.dataset.src) {
              v.src = v.dataset.src;
              v.load();
            }
            const tryPlay = () => {
              if (s.classList.contains("is-active")) {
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
            // Preload next slide video gently
            const nextIdx = (idx + 1) % items.length;
            if (sIdx === nextIdx && !v.src && v.dataset.src) {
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
        if (!isPlaying || items.length <= 1) return;
        timerId = setInterval(() => {
          if (!lbState) {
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
        if (isPlaying) startTimer();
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

      autoBtn.addEventListener("click", () => {
        isPlaying = !isPlaying;
        autoBtn.classList.toggle("is-playing", isPlaying);
        autoBtn.textContent = isPlaying ? intervalLabel : "Пауза";
        if (isPlaying) startTimer();
        else stopTimer();
      });

      updateUI();
      startTimer();
      folderControllers.push({ startTimer, stopTimer });
    });
  }
})();
