document.addEventListener("DOMContentLoaded", () => {
  // 1. Current Year in Footer
  document.getElementById("yearNow").textContent = new Date().getFullYear();

  // 2. Scroll Progress Bar
  const scrollProgress = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : "0%";
  });

  // 3. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  // 4. Scroll Reveal + Animated Counters
  const countersStarted = new Set();
  const animateCounter = (el) => {
    if (countersStarted.has(el)) return;
    countersStarted.add(el);
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const val = Math.floor(progress * target);
      el.textContent = val.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString() + suffix;
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.querySelectorAll(".stat-num").forEach(animateCounter);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -30px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // 5. Service Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      tabPanels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  // 6. Portfolio Projects Data (Exact 82 Files from Project Folders)
  const projects = [];
  for (let i = 1; i <= 4; i++) {
    projects.push({
      cat: "sculpture",
      label: "Show Piece (Sculpture)",
      title: `Custom Sculpture #${i}`,
      src: encodeURI(`Show Piece (Sculpture)/${i}.jpeg`),
    });
  }
  for (let i = 1; i <= 16; i++) {
    projects.push({
      cat: "wall",
      label: "Wall Art",
      title: `Architectural Wall Art #${i}`,
      src: encodeURI(`wall art/${i}.jpeg`),
    });
  }
  for (let i = 1; i <= 62; i++) {
    projects.push({
      cat: "stair",
      label: "Stair, Grill & Door",
      title: `Stair, Grill & Door Project #${i}`,
      src: encodeURI(`Stair, Grill & Door/${i}.jpeg`),
    });
  }

  const galleryGrid = document.getElementById("galleryGrid");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const galleryCount = document.getElementById("galleryCount");
  const filterBtns = document.querySelectorAll(".filter-btn");

  let activeFilter = "all";
  let visibleCount = 12;

  const getFilteredProjects = () =>
    activeFilter === "all" ? projects : projects.filter((p) => p.cat === activeFilter);

  const renderGallery = () => {
    const list = getFilteredProjects();
    const slice = list.slice(0, visibleCount);
    galleryGrid.innerHTML = slice
      .map(
        (item, idx) => `
      <div class="gallery-item" data-index="${idx}">
        <img src="${item.src}" alt="${item.title}" loading="lazy" />
        <div class="gallery-overlay">
          <span>${item.label}</span>
          <strong>${item.title}</strong>
        </div>
      </div>`
      )
      .join("");

    galleryCount.textContent = `Showing ${slice.length} of ${list.length} projects`;
    loadMoreBtn.style.display = slice.length >= list.length ? "none" : "inline-flex";

    galleryGrid.querySelectorAll(".gallery-item").forEach((card) => {
      card.addEventListener("click", () => openLightbox(Number(card.dataset.index)));
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      visibleCount = 12;
      renderGallery();
    });
  });

  loadMoreBtn.addEventListener("click", () => {
    visibleCount += 16;
    renderGallery();
  });

  renderGallery();

  // 7. Lightbox Viewer
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  let currentLbIndex = 0;

  const openLightbox = (index) => {
    const list = getFilteredProjects();
    currentLbIndex = index;
    lbImg.src = list[currentLbIndex].src;
    lbImg.alt = list[currentLbIndex].title;
    lbCaption.textContent = `${list[currentLbIndex].label} — ${list[currentLbIndex].title}`;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  const stepLightbox = (dir) => {
    const list = getFilteredProjects();
    currentLbIndex = (currentLbIndex + dir + list.length) % list.length;
    openLightbox(currentLbIndex);
  };

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Hero showcase photos click -> scroll & open portfolio preview
  document.querySelectorAll(".hs-main-photo, .hs-mini-photo").forEach((el) => {
    el.style.cursor = "pointer";
    el.addEventListener("click", () => {
      const img = el.querySelector("img");
      if (!img) return;
      const idx = projects.findIndex((p) => img.getAttribute("src") === p.src);
      if (idx >= 0) {
        activeFilter = "all";
        filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
        renderGallery();
        openLightbox(idx);
      }
    });
  });

  // 8. Unified Clients Grid (Real Company Logo + Custom Brand SVG Mark + Name + Sector)
  const brandSvgs = {
    shell: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 4C9.5 4 5 9 5 15c0 4.5 3 8.5 7 10l1 3h6l1-3c4-1.5 7-5.5 7-10 0-6-4.5-11-11-11z" fill="#facc15" stroke="#dc2626" stroke-width="2"/><path d="M16 6v19M11 8l3 17M21 8l-3 17" stroke="#dc2626" stroke-width="1.4"/></svg>`,
    meezan: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="13" stroke="#fff" stroke-width="2"/><path d="M16 7l7 13H9l7-13z" fill="#fff"/></svg>`,
    honda: `<svg viewBox="0 0 32 32" fill="none"><path d="M6 21c5-7 13-11 20-12-3 4-6 6-10 7 4 0 7-1 9-2-4 5-10 8-19 7z" fill="#fff"/></svg>`,
    telenor: `<svg viewBox="0 0 32 32" fill="none"><path d="M16 15c-2-5 1-10 5-10 3 0 4 4 1 7-2 2-4 3-6 3zm0 0c5-2 10 1 10 5 0 3-4 4-7 1-2-2-3-4-3-6zm0 0c2 5-1 10-5 10-3 0-4-4-1-7 2-2 4-3 6-3zm0 0c-5 2-10-1-10-5 0-3 4-4 7-1 2 2 3 4 3 6z" fill="#fff"/></svg>`,
    maritime: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="9" stroke="#fff" stroke-width="2"/><circle cx="16" cy="16" r="3" fill="#fff"/><path d="M16 3v6M16 23v6M3 16h6M23 16h6M7 7l4 4M21 21l4 4M25 7l-4 4M11 21l-4 4" stroke="#fff" stroke-width="1.8"/></svg>`,
    medical: `<svg viewBox="0 0 32 32" fill="none"><rect x="13" y="6" width="6" height="20" rx="1.5" fill="#fff"/><rect x="6" y="13" width="20" height="6" rx="1.5" fill="#fff"/></svg>`,
    steel: `<svg viewBox="0 0 32 32" fill="none"><path d="M7 7h18v4h-6v10h6v4H7v-4h6V11H7V7z" fill="#fff"/></svg>`,
    building: `<svg viewBox="0 0 32 32" fill="none"><path d="M6 26V10l10-5 10 5v16H6z" stroke="#fff" stroke-width="2"/><path d="M12 15h3v3h-3zm5 0h3v3h-3zm-5 5h3v3h-3zm5 0h3v3h-3z" fill="#fff"/></svg>`
  };

  const clientsData = [
    { name: "Shell & Caltex", code: "SC", domain: "shell.com", svg: "shell", role: "Energy & Fuel Retail", sector: "energy", bg: "#dc2626", fg: "#fef08a" },
    { name: "Meezan Bank", code: "MB", domain: "meezanbank.com", svg: "meezan", role: "Islamic Banking", sector: "energy", bg: "#14532d", fg: "#ffffff" },
    { name: "Honda Showroom", code: "HD", domain: "honda.com", svg: "honda", role: "Automotive & Retail", sector: "energy", bg: "#b91c1c", fg: "#ffffff" },
    { name: "Telenor Office", code: "TN", domain: "telenor.com", svg: "telenor", role: "Telecommunications", sector: "energy", bg: "#0284c7", fg: "#ffffff" },
    { name: "KICT (Karachi Int'l Container Terminal)", code: "KICT", domain: "kictl.com", svg: "maritime", role: "Port & Container Terminal", sector: "maritime", bg: "#0f172a", fg: "#38bdf8" },
    { name: "PNSC (Pakistan National Shipping Corp)", code: "PNSC", domain: "pnsc.com.pk", svg: "maritime", role: "National Maritime Fleet", sector: "maritime", bg: "#1e3a8a", fg: "#ffffff" },
    { name: "Aisha Steel Mills Limited", code: "ASM", domain: "aishasteel.com", svg: "steel", role: "Cold Rolled Steel", sector: "industrial", bg: "#334155", fg: "#f8fafc" },
    { name: "Getz Pharma", code: "GP", domain: "getzpharma.com", svg: "medical", role: "Pharmaceuticals", sector: "industrial", bg: "#0369a1", fg: "#ffffff" },
    { name: "International Industries Ltd.", code: "IIL", domain: "iil.com.pk", svg: "steel", role: "Steel Pipes & Tubes", sector: "industrial", bg: "#475569", fg: "#ffffff" },
    { name: "Fatima Textile Mills", code: "FTM", domain: "fatima-group.com", svg: "", role: "Textile Manufacturing", sector: "industrial", bg: "#059669", fg: "#ffffff" },
    { name: "Defence Housing Authority (DHA)", code: "DHA", domain: "", svg: "building", role: "Urban Development", sector: "realestate", bg: "#166534", fg: "#ffffff" },
    { name: "Defence Authority Marina Club", code: "DAMC", domain: "", svg: "maritime", role: "Marine Hospitality", sector: "maritime", bg: "#1d4ed8", fg: "#fde047" },
    { name: "CMH Hospital", code: "CMH", domain: "cmhlahore.edu.pk", svg: "medical", role: "Healthcare & Medical", sector: "realestate", bg: "#0f766e", fg: "#ffffff" },
    { name: "INFAQ Foundation", code: "IF", domain: "", svg: "medical", role: "Welfare & Healthcare", sector: "realestate", bg: "#1e40af", fg: "#ffffff" },
    { name: "Federal Textile", code: "FT", domain: "", svg: "", role: "Textile Processing", sector: "industrial", bg: "#4338ca", fg: "#ffffff" },
    { name: "RAM Pack Packages (Unit 1,2,3)", code: "RP", domain: "", svg: "", role: "Industrial Packaging", sector: "industrial", bg: "#0e7490", fg: "#ffffff" },
    { name: "Business & Engineering Traders", code: "BET", domain: "", svg: "steel", role: "Engineering Supply", sector: "industrial", bg: "#1e293b", fg: "#38bdf8" },
    { name: "Shabbir Tiles & Ceramics (Unit 1,2)", code: "STC", domain: "stile.com.pk", svg: "building", role: "Ceramics & Tiles", sector: "industrial", bg: "#9a3412", fg: "#ffffff" },
    { name: "Paramount Packages (Unit 1 & 2)", code: "PP", domain: "", svg: "", role: "Packaging Industry", sector: "industrial", bg: "#6d28d9", fg: "#ffffff" },
    { name: "Reliance Paint", code: "RP", domain: "reliancepaints.com", svg: "", role: "Industrial Coatings", sector: "industrial", bg: "#0284c7", fg: "#fef08a" },
    { name: "Shakoori Enterprises Ltd.", code: "SE", domain: "", svg: "", role: "Commercial Enterprise", sector: "industrial", bg: "#374151", fg: "#ffffff" },
    { name: "Roomi Enterprises", code: "RE", domain: "roomienterprises.com", svg: "", role: "Industrial Group", sector: "industrial", bg: "#1e3a8a", fg: "#ffffff" },
    { name: "Afeef Packages (Pvt) Ltd", code: "AP", domain: "afeefpackages.com", svg: "", role: "Flexible Packaging", sector: "industrial", bg: "#ea580c", fg: "#ffffff" },
    { name: "Marina Sea Craft", code: "MSC", domain: "", svg: "maritime", role: "Marine Vessels & FRP", sector: "maritime", bg: "#0369a1", fg: "#ffffff" },
    { name: "Farman Builders", code: "FB", domain: "", svg: "building", role: "Construction & Civil", sector: "realestate", bg: "#334155", fg: "#ffffff" },
    { name: "Final Touch", code: "FT", domain: "", svg: "building", role: "Interior & Fit-Out", sector: "realestate", bg: "#7c3aed", fg: "#ffffff" },
    { name: "N.R Enterprises", code: "NR", domain: "", svg: "steel", role: "Industrial Contracting", sector: "industrial", bg: "#0f766e", fg: "#ffffff" },
    { name: "Zeenat Textile Mills Pvt. Ltd", code: "ZTM", domain: "", svg: "", role: "Textile Mills", sector: "industrial", bg: "#be123c", fg: "#ffffff" },
    { name: "A.I.C.T", code: "AICT", domain: "", svg: "maritime", role: "Container Terminal", sector: "maritime", bg: "#1d4ed8", fg: "#ffffff" },
    { name: "Mega In Shipping Company", code: "MISC", domain: "", svg: "maritime", role: "Shipping & Logistics", sector: "maritime", bg: "#0f172a", fg: "#38bdf8" },
    { name: "Five Star Builders", code: "FSB", domain: "", svg: "building", role: "Real Estate & Builders", sector: "realestate", bg: "#b45309", fg: "#ffffff" },
    { name: "Rajbe Industry", code: "RI", domain: "", svg: "steel", role: "Manufacturing", sector: "industrial", bg: "#475569", fg: "#ffffff" },
    { name: "Mustang Plastic Company", code: "MPC", domain: "", svg: "", role: "Polymers & Panels", sector: "industrial", bg: "#047857", fg: "#ffffff" },
    { name: "Surti Company", code: "SC", domain: "", svg: "", role: "Commercial Trading", sector: "industrial", bg: "#1e40af", fg: "#ffffff" },
    { name: "BMI Builders", code: "BMI", domain: "", svg: "building", role: "Construction & Steel", sector: "realestate", bg: "#334155", fg: "#ffffff" },
    { name: "Antaq Foundation", code: "AF", domain: "", svg: "medical", role: "Community Trust", sector: "realestate", bg: "#0284c7", fg: "#ffffff" }
  ];

  const clientsGrid = document.getElementById("clientsGrid");
  const clientFilterBtns = document.querySelectorAll(".c-filter-btn");

  const renderClients = (sector = "all") => {
    const filtered = sector === "all" ? clientsData : clientsData.filter((c) => c.sector === sector);
    clientsGrid.innerHTML = filtered
      .map((c) => {
        const logoUrl = c.domain ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(c.domain)}&sz=128` : "";
        const fallbackMark = c.svg && brandSvgs[c.svg] ? brandSvgs[c.svg] : `<span class="client-emblem-text">${c.code}</span>`;
        return `
      <div class="client-card">
        <div class="client-logo-box" style="background:${c.bg};color:${c.fg};">
          ${fallbackMark}
          ${logoUrl ? `<img src="${logoUrl}" alt="${c.name} Logo" loading="lazy" onload="if(this.naturalWidth>16){this.parentElement.classList.add('has-logo')}else{this.remove()}" onerror="this.remove()" />` : ""}
        </div>
        <div class="client-meta">
          <strong class="client-name">${c.name}</strong>
          <span class="client-sector">${c.role}</span>
        </div>
      </div>`;
      })
      .join("");
  };

  clientFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      clientFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderClients(btn.dataset.sector || "all");
    });
  });

  renderClients("all");

  // 9. WhatsApp Quote Form
  document.getElementById("quoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const phone = document.getElementById("cPhone").value.trim();
    const service = document.getElementById("cService").value;
    const msg = document.getElementById("cMsg").value.trim();
    const text = `Assalam-o-Alaikum Al Murtaza Engineering & Co,%0A*Name/Company:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Service:* ${encodeURIComponent(service)}%0A*Details:* ${encodeURIComponent(msg)}`;
    window.open(`https://wa.me/923002070451?text=${text}`, "_blank");
  });

  // 10. Hidden Developer Card Modal
  const devModal = document.getElementById("devModal");
  document.getElementById("openDevCard").addEventListener("click", () => {
    devModal.classList.add("open");
    devModal.setAttribute("aria-hidden", "false");
  });
  const closeDev = () => {
    devModal.classList.remove("open");
    devModal.setAttribute("aria-hidden", "true");
  };
  document.getElementById("closeDevCard").addEventListener("click", closeDev);
  devModal.addEventListener("click", (e) => {
    if (e.target === devModal) closeDev();
  });

  const copyJcBtn = document.getElementById("copyJazzCash");
  if (copyJcBtn) {
    copyJcBtn.addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText("03000210419");
      }
      copyJcBtn.textContent = "Copied!";
      setTimeout(() => {
        copyJcBtn.textContent = "Copy";
      }, 2000);
    });
  }

  // Keyboard Escape / Lightbox Arrows
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeDev();
    } else if (lightbox.classList.contains("open")) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    }
  });
});
