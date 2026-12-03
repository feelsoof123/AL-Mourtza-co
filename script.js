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

  // 8. Clients Grid (All 37 Clients from Company Profile)
  const clients = [
    "Shell & Caltex", "Meezan Bank", "Honda Showroom", "Telenor Office",
    "KICT (Karachi Int'l Container Terminal)", "PNSC (Pakistan National Shipping Corp)",
    "Aisha Steel Mills Limited", "Getz Pharma", "International Industries Ltd.",
    "Fatima Textile Mills", "Defence Housing Society (DHA)", "Defence Authority Marina Club",
    "CMH Hospital", "INFAQ Foundation", "Federal Textile", "RAM Pack Packages (Unit 1,2,3)",
    "Business & Engineering Traders", "Shabbir Tiles & Ceramics (Unit 1,2)",
    "Paramount Packages (Unit 1 & 2)", "Reliance Paint", "Shakoori Enterprises Ltd.",
    "Roomi Enterprises", "Afeef Packages (Pvt) Ltd", "Marina Sea Craft",
    "Farman Builders", "Final Touch", "N.R Enterprises", "Zeenat Textile Mills Pvt. Ltd",
    "A.I.C.T", "Mega In Shipping Company", "Five Star Builders", "Rajbe Industry",
    "Mustang Plastic Company", "Surti Company", "BMI Builders", "Antaq Foundation"
  ];
  document.getElementById("clientsGrid").innerHTML = clients
    .map((c) => `<div class="client-chip">${c}</div>`)
    .join("");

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