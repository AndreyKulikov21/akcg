(function () {
  const folders = window.PORTFOLIO_FOLDERS || [];
  const filtersEl = document.getElementById("portfolioFilters");
  const gridEl = document.getElementById("portfolioGrid");

  const lightbox = document.getElementById("lightbox");
  const lbMedia = document.getElementById("lightboxMedia");
  const lbCaption = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");
  const lbPrev = document.getElementById("lightboxPrev");
  const lbNext = document.getElementById("lightboxNext");

  let visibleWorks = [];
  let lbIndex = -1;

  function openLightbox(work) {
    lbIndex = visibleWorks.indexOf(work);
    if (lbIndex < 0) return;
    renderLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lbMedia.innerHTML = "";
    lbIndex = -1;
    document.body.style.overflow = "";
  }

  function renderLightbox() {
    if (lbIndex < 0 || !visibleWorks[lbIndex]) return;
    const work = visibleWorks[lbIndex];
    const folderText = window.getPortfolioFolderText ? window.getPortfolioFolderText(work.folder) : work.folder;
    lbMedia.innerHTML = "";

    if (work.item.type === "video") {
      const video = document.createElement("video");
      video.src = work.item.src;
      video.controls = true;
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      lbMedia.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = work.item.src;
      img.alt = work.item.name;
      lbMedia.appendChild(img);
    }
    lbCaption.textContent = `${folderText.title} — ${work.item.name} (${lbIndex + 1} / ${visibleWorks.length})`;
  }

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  if (lbPrev) {
    lbPrev.addEventListener("click", () => {
      if (lbIndex < 0 || !visibleWorks.length) return;
      lbIndex = (lbIndex - 1 + visibleWorks.length) % visibleWorks.length;
      renderLightbox();
    });
  }
  if (lbNext) {
    lbNext.addEventListener("click", () => {
      if (lbIndex < 0 || !visibleWorks.length) return;
      lbIndex = (lbIndex + 1) % visibleWorks.length;
      renderLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (lbIndex < 0) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && lbPrev) lbPrev.click();
    if (e.key === "ArrowRight" && lbNext) lbNext.click();
  });

  if (!filtersEl || !gridEl) return;

  // Build flat list of works in folder order
  const allWorks = [];
  let layoutRaf = null;
  function scheduleLayout() {
    if (layoutRaf) return;
    layoutRaf = requestAnimationFrame(() => {
      layoutRaf = null;
      layoutGrid();
    });
  }

  // Visibility-aware lazy video loader & player
  const videoObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const tile = entry.target;
            const v = tile.querySelector("video");
            if (!v) return;
            if (entry.isIntersecting) {
              if (!v.src && v.dataset.src) {
                v.src = v.dataset.src;
                v.load();
              }
              v.play().catch(() => {});
            } else {
              v.pause();
            }
          });
        },
        { rootMargin: "350px 0px" }
      )
    : null;

  folders.forEach((folder) => {
    const items = folder.items || [];
    items.forEach((item) => {
      const tile = document.createElement("div");
      tile.className = "tile";

      const work = {
        folder,
        folderId: folder.id,
        item,
        r: 16 / 9,
        tile,
        catEl: null
      };

      if (item.type === "video") {
        const video = document.createElement("video");
        video.muted = true;
        video.defaultMuted = true;
        video.setAttribute("muted", "");
        video.loop = true;
        video.playsInline = true;
        video.setAttribute("playsinline", "");
        video.preload = "metadata";
        video.dataset.src = item.src;
        video.addEventListener("loadedmetadata", () => {
          if (video.videoWidth && video.videoHeight) {
            work.r = video.videoWidth / video.videoHeight;
            scheduleLayout();
          }
        });
        tile.appendChild(video);
      } else {
        const img = document.createElement("img");
        img.alt = `${folder.title} — ${item.name}`;
        img.loading = "lazy";
        img.decoding = "async";
        img.src = item.src;
        img.addEventListener("load", () => {
          if (img.naturalWidth && img.naturalHeight) {
            work.r = img.naturalWidth / img.naturalHeight;
            scheduleLayout();
          }
        });
        tile.appendChild(img);
      }

      const cap = document.createElement("div");
      cap.className = "cap";
      const catEl = document.createElement("span");
      catEl.className = "cap-cat";
      const ft = window.getPortfolioFolderText ? window.getPortfolioFolderText(folder) : folder;
      catEl.textContent = ft.title;
      const nameEl = document.createElement("span");
      nameEl.className = "cap-name";
      nameEl.textContent = item.name;
      cap.appendChild(catEl);
      cap.appendChild(nameEl);
      tile.appendChild(cap);

      work.catEl = catEl;
      tile.addEventListener("click", () => openLightbox(work));

      if (videoObserver && item.type === "video") {
        videoObserver.observe(tile);
      }

      allWorks.push(work);
    });
  });

  // Multi-select filter pills
  const selectedIds = new Set();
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

  folders.forEach((folder) => {
    const count = (folder.items || []).length;
    if (!count) return;
    const ft = window.getPortfolioFolderText ? window.getPortfolioFolderText(folder) : folder;
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "filter-pill";
    pill.textContent = `${ft.title} (${count})`;
    pill.addEventListener("click", () => {
      if (selectedIds.has(folder.id)) {
        selectedIds.delete(folder.id);
      } else {
        selectedIds.add(folder.id);
      }
      applyFilters();
    });
    filtersEl.appendChild(pill);
    filterButtons.push({ folder, count, btn: pill });
  });

  function applyFilters() {
    const showAll = selectedIds.size === 0;
    allBtn.classList.toggle("is-active", showAll);
    filterButtons.forEach(({ folder, btn }) => {
      btn.classList.toggle("is-active", selectedIds.has(folder.id));
    });

    const filtered = showAll ? allWorks : allWorks.filter((w) => selectedIds.has(w.folderId));
    const seen = new Set();
    visibleWorks = [];
    filtered.forEach((w) => {
      const key = `${w.item.type}::${w.item.name.toLowerCase()}`;
      if (!seen.has(key)) {
        seen.add(key);
        visibleWorks.push(w);
      }
    });

    const visibleSet = new Set(visibleWorks);
    // Pause videos that are filtered out or deduplicated
    allWorks.forEach((w) => {
      if (!visibleSet.has(w)) {
        const v = w.tile.querySelector("video");
        if (v) v.pause();
      }
    });

    layoutGrid();
  }

  function layoutGrid() {
    const W = gridEl.clientWidth;
    if (!W) return;
    const gap = 8;
    const targetH = W >= 1100 ? 310 : W >= 700 ? 250 : 210;

    gridEl.innerHTML = "";
    let row = [];
    let sumR = 0;

    function flushRow(isLast) {
      if (!row.length) return;
      const rowEl = document.createElement("div");
      rowEl.className = "wall-row";
      const availW = W - (row.length - 1) * gap;
      let rowH = Math.round(availW / sumR);
      if (isLast && rowH > targetH) {
        rowH = targetH;
      }

      let usedW = 0;
      row.forEach((w, idx) => {
        let tileW = Math.round(rowH * w.r);
        if (!isLast && idx === row.length - 1) {
          tileW = Math.max(40, availW - usedW);
        }
        usedW += tileW;
        w.tile.style.width = tileW + "px";
        w.tile.style.height = rowH + "px";
        rowEl.appendChild(w.tile);
      });

      gridEl.appendChild(rowEl);
      row = [];
      sumR = 0;
    }

    visibleWorks.forEach((w) => {
      row.push(w);
      sumR += w.r;
      const availW = W - (row.length - 1) * gap;
      if (availW / sumR <= targetH) {
        flushRow(false);
      }
    });
    flushRow(true);
  }

  window.addEventListener("resize", scheduleLayout);
  window.addEventListener("siteLangChange", () => {
    allBtn.textContent = window.tSite ? window.tSite("filter_all") : "Все";
    filterButtons.forEach(({ folder, count, btn }) => {
      const ft = window.getPortfolioFolderText ? window.getPortfolioFolderText(folder) : folder;
      btn.textContent = `${ft.title} (${count})`;
    });
    allWorks.forEach((w) => {
      const ft = window.getPortfolioFolderText ? window.getPortfolioFolderText(w.folder) : w.folder;
      if (w.catEl) w.catEl.textContent = ft.title;
    });
    if (lbIndex >= 0) renderLightbox();
  });

  applyFilters();
})();
