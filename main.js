/* ==========================================================================
   MAIN INTERACTIVE CONTROLLER — TASYKIA AYU KARINA PORTFOLIO
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) lucide.createIcons();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  applyConfiguredProfilePhoto();
  initAmbientStarsAndBubbles();
  initThemeToggle();
  initNavbarAndScroll();
  initTypingEffect();
  renderExperience();
  renderEducation();
  initAchievements();
  renderSkillsAndServices();
  initProjects();
  renderPublicSpeaking();
  initPhotoGallery();
  initKartuNamaModal();
  initDirectContactForm();
  initScrollReveal();
});

function applyConfiguredProfilePhoto() {
  const heroImg = document.getElementById("heroProfileImg");
  const cardImg = document.getElementById("cardPreviewPhoto");

  if (heroImg && IMAGES.profile) {
    heroImg.src = IMAGES.profile.src;
    heroImg.style.objectPosition = IMAGES.profile.position || "center top";
  }
  if (cardImg && IMAGES.profile) {
    cardImg.src = IMAGES.profile.src;
    cardImg.style.objectPosition = IMAGES.profile.position || "center top";
  }
}

function initAmbientStarsAndBubbles() {
  const canvas = document.getElementById("ambientCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const stars = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.8 + 0.5,
    alpha: Math.random(),
    dAlpha: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? 1 : -1),
    vx: (Math.random() - 0.5) * 0.18,
    vy: -Math.random() * 0.22 - 0.05
  }));

  const bubbles = [];
  let lastSpawn = 0;

  window.addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - lastSpawn > 32) {
      lastSpawn = now;
      bubbles.push({
        x: e.clientX + (Math.random() - 0.5) * 10,
        y: e.clientY + (Math.random() - 0.5) * 10,
        r: Math.random() * 6 + 3,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -Math.random() * 1.4 - 0.5,
        life: 1
      });
    }
  }, { passive: true });

  window.addEventListener("click", (e) => {
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8;
      bubbles.push({
        x: e.clientX,
        y: e.clientY,
        r: Math.random() * 5 + 3,
        vx: Math.cos(angle) * (Math.random() * 1.8 + 0.6),
        vy: Math.sin(angle) * (Math.random() * 1.8 + 0.6) - 0.6,
        life: 1
      });
    }
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    for (const s of stars) {
      s.x += s.vx;
      s.y += s.vy;
      s.alpha += s.dAlpha;
      if (s.alpha <= 0.15 || s.alpha >= 0.95) s.dAlpha *= -1;
      if (s.y < -5) s.y = height + 5;
      if (s.x < -5) s.x = width + 5;
      if (s.x > width + 5) s.x = -5;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = isLight
        ? `rgba(29, 78, 216, ${s.alpha * 0.45})`
        : `rgba(186, 230, 253, ${s.alpha})`;
      ctx.fill();
    }

    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.x += b.vx;
      b.y += b.vy;
      b.r += 0.08;
      b.life -= 0.022;

      if (b.life <= 0) {
        bubbles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.strokeStyle = isLight
        ? `rgba(2, 132, 199, ${b.life * 0.65})`
        : `rgba(56, 189, 248, ${b.life * 0.75})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = isLight
        ? `rgba(56, 189, 248, ${b.life * 0.15})`
        : `rgba(56, 189, 248, ${b.life * 0.18})`;
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }

  animate();
}

function initThemeToggle() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("tak-blue-theme") || "dark";
  html.setAttribute("data-theme", savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("tak-blue-theme", next);
    });
  }
}

function initNavbarAndScroll() {
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        hamburgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress) scrollProgress.style.width = `${docHeight > 0 ? (scrollY / docHeight) * 100 : 0}%`;
    if (navbar) navbar.classList.toggle("scrolled", scrollY > 30);
    if (backToTop) backToTop.classList.toggle("visible", scrollY > 450);

    let currentId = "home";
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop - 130) currentId = sec.getAttribute("id");
    });

    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
}

function initTypingEffect() {
  const el = document.getElementById("typingText");
  if (!el) return;

  const words = PORTFOLIO_CONFIG.typingRoles;
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const word = words[wordIndex];
    charIndex += isDeleting ? -1 : 1;
    el.textContent = word.substring(0, charIndex);

    let delay = isDeleting ? 42 : 78;
    if (!isDeleting && charIndex === word.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 350;
    }
    setTimeout(typeLoop, delay);
  }

  typeLoop();
}

function renderExperience() {
  const container = document.getElementById("experienceTimeline");
  if (!container) return;

  container.innerHTML = EXPERIENCE_DATA.map(item => `
    <article class="timeline-item glass-card reveal">
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="timeline-header">
        <div>
          <h3 class="timeline-role">${item.role}</h3>
          <p class="timeline-org">${item.organization}</p>
        </div>
        <span class="timeline-period"><i data-lucide="calendar"></i> ${item.period}</span>
      </div>
      <p class="timeline-desc">${item.description}</p>
    </article>
  `).join("");
  refreshIcons();
}

function renderEducation() {
  const container = document.getElementById("educationGrid");
  if (!container) return;

  container.innerHTML = EDUCATION_DATA.map(edu => `
    <article class="edu-card glass-card reveal ${edu.current ? "current-edu" : ""}">
      <span class="edu-badge">${edu.period}</span>
      <h3 class="edu-school">${edu.school}</h3>
      <p class="edu-level">${edu.level}</p>
      <p class="edu-note">${edu.note}</p>
    </article>
  `).join("");
}

let selectedAchYear = "all";
let selectedAchCategory = "all";
let showAllAchievements = false;
const INITIAL_ACH_COUNT = 6;

function initAchievements() {
  const yearContainer = document.getElementById("achievementYearFilters");
  const catContainer = document.getElementById("achievementCategoryFilters");
  const toggleBtn = document.getElementById("toggleAchievementsBtn");

  yearContainer?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    yearContainer.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    selectedAchYear = btn.dataset.year;
    renderAchievements();
  });

  catContainer?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    catContainer.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    selectedAchCategory = btn.dataset.category;
    renderAchievements();
  });

  toggleBtn?.addEventListener("click", () => {
    showAllAchievements = !showAllAchievements;
    renderAchievements();
  });

  renderAchievements();
}

function renderAchievements() {
  const grid = document.getElementById("achievementsGrid");
  const toggleBtn = document.getElementById("toggleAchievementsBtn");
  const toggleText = document.getElementById("toggleAchievementsText");
  if (!grid) return;

  const filtered = ACHIEVEMENTS_DATA.filter(item =>
    (selectedAchYear === "all" || item.year === selectedAchYear) &&
    (selectedAchCategory === "all" || item.category === selectedAchCategory)
  );

  const isFiltered = selectedAchYear !== "all" || selectedAchCategory !== "all";
  const visible = (showAllAchievements || isFiltered) ? filtered : filtered.slice(0, INITIAL_ACH_COUNT);

  grid.innerHTML = visible.length === 0
    ? `<p class="section-subtitle">No achievements match the selected filters.</p>`
    : visible.map(ach => {
      const medalClass = ach.medalType === "gold" ? "medal-gold"
        : ach.medalType === "silver" ? "medal-silver"
        : ach.medalType === "bronze" ? "medal-bronze" : "medal-honor";
      const iconName = ["gold", "silver", "bronze"].includes(ach.medalType) ? "medal" : "award";

      return `
        <article class="achievement-card glass-card">
          <div>
            <div class="ach-top">
              <span class="ach-year">${ach.year}</span>
              <span class="ach-category-tag">${ach.category}</span>
            </div>
            <div class="ach-medal-row">
              <span class="medal-badge ${medalClass}"><i data-lucide="${iconName}"></i></span>
              <span class="ach-result">${ach.result}</span>
            </div>
            <h3 class="ach-title">${ach.title}</h3>
          </div>
          <div class="ach-footer">
            <a href="#gallery" class="gallery-shortcut">
              <i data-lucide="images"></i>
              <span>See Certificates in Gallery</span>
            </a>
          </div>
        </article>
      `;
    }).join("");

  if (toggleBtn && toggleText) {
    if (isFiltered || filtered.length <= INITIAL_ACH_COUNT) {
      toggleBtn.style.display = "none";
    } else {
      toggleBtn.style.display = "inline-flex";
      toggleText.textContent = showAllAchievements ? "Tampilkan Lebih Sedikit" : `Lihat Semua Prestasi (${filtered.length})`;
    }
  }
  refreshIcons();
}

function renderSkillsAndServices() {
  const skillsGrid = document.getElementById("skillsGrid");
  const servicesGrid = document.getElementById("servicesGrid");

  if (skillsGrid) {
    skillsGrid.innerHTML = SKILLS_DATA.map(skill => `
      <div class="skill-chip-card glass-card reveal">
        <div class="skill-icon-box"><i data-lucide="${skill.icon}"></i></div>
        <div>
          <div class="skill-name">${skill.name}</div>
          <div class="skill-domain">${skill.domain}</div>
        </div>
      </div>
    `).join("");
  }

  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES_DATA.map(srv => `
      <article class="service-card glass-card reveal">
        <div class="service-icon"><i data-lucide="${srv.icon}"></i></div>
        <h4>${srv.title}</h4>
        <p>${srv.description}</p>
      </article>
    `).join("");
  }
  refreshIcons();
}

function initProjects() {
  const filterContainer = document.getElementById("projectFilters");
  filterContainer?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    filterContainer.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
  renderProjects("all");
}

function renderProjects(filter) {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  const items = filter === "all" ? PROJECTS_DATA : PROJECTS_DATA.filter(p => p.category === filter);

  grid.innerHTML = items.map(proj => `
    <article class="project-card glass-card">
      <div>
        <div class="project-meta-row">
          <span class="project-cat">${proj.category}</span>
          <span class="project-year">${proj.year}</span>
        </div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.description}</p>
      </div>
    </article>
  `).join("");
}

function renderPublicSpeaking() {
  const container = document.getElementById("speakingShowcase");
  if (!container) return;

  container.innerHTML = PUBLIC_SPEAKING_DATA.map(sp => `
    <article class="speaking-card glass-card reveal">
      <div>
        <span class="speaking-honor">${sp.honor}</span>
        <h3>${sp.title}</h3>
        <p>${sp.description}</p>
      </div>
    </article>
  `).join("");
}

let activeGalleryItems = [];
let currentLightboxIndex = 0;

function initPhotoGallery() {
  const filterContainer = document.getElementById("galleryFilters");
  filterContainer?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    filterContainer.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.gallery);
  });
  renderGallery("all");

  document.getElementById("lightboxPrev")?.addEventListener("click", () => {
    currentLightboxIndex = (currentLightboxIndex - 1 + activeGalleryItems.length) % activeGalleryItems.length;
    updateLightboxView();
  });

  document.getElementById("lightboxNext")?.addEventListener("click", () => {
    currentLightboxIndex = (currentLightboxIndex + 1) % activeGalleryItems.length;
    updateLightboxView();
  });

  document.getElementById("closeLightbox")?.addEventListener("click", closeAllModals);
}

function renderGallery(category) {
  const container = document.getElementById("masonryGallery");
  if (!container) return;

  activeGalleryItems = category === "all"
    ? IMAGES.gallery
    : IMAGES.gallery.filter(item => item.category === category);

  container.innerHTML = activeGalleryItems.map((item, idx) => `
    <figure class="gallery-item" onclick="openGalleryLightbox(${idx})">
      <img src="${item.src}" alt="${escapeAttr(item.title)}" style="object-position: ${item.position || 'center center'};" loading="lazy" />
      <figcaption class="gallery-overlay">
        <span class="gallery-cat-pill">${item.category}</span>
        <div class="gallery-caption-title">${item.title}</div>
        <div class="gallery-caption-sub">${item.caption}</div>
      </figcaption>
    </figure>
  `).join("");
}

window.openGalleryLightbox = function(index) {
  currentLightboxIndex = index;
  updateLightboxView();
  openModal(document.getElementById("lightboxModal"));
};

function updateLightboxView() {
  const item = activeGalleryItems[currentLightboxIndex];
  if (!item) return;

  document.getElementById("lightboxImg").src = item.src;
  document.getElementById("lightboxImg").alt = item.title;
  document.getElementById("lightboxTitle").textContent = item.title;
  document.getElementById("lightboxDesc").textContent = item.caption;
  document.getElementById("lightboxCategory").textContent = item.category;
  document.getElementById("lightboxCounter").textContent = `${currentLightboxIndex + 1} / ${activeGalleryItems.length}`;
}

function initKartuNamaModal() {
  const cardModal = document.getElementById("cardModal");
  document.getElementById("openCardModalBtn")?.addEventListener("click", () => openModal(cardModal));
  document.getElementById("contactCardBtn")?.addEventListener("click", () => openModal(cardModal));
  document.getElementById("closeCardModal")?.addEventListener("click", closeAllModals);

  document.getElementById("downloadCardPngBtn")?.addEventListener("click", () => {
    exportKartuNamaPng();
  });
}

function exportKartuNamaPng() {
  const canvas = document.createElement("canvas");
  canvas.width = 1000;
  canvas.height = 560;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 1000, 560);
  grad.addColorStop(0, "#071329");
  grad.addColorStop(1, "#132f63");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1000, 560);

  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, 960, 520);

  ctx.fillStyle = "#7dd3fc";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("SMA TARUNA NUSANTARA", 340, 120);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 48px Georgia, serif";
  ctx.fillText("Tasykia Ayu Karina", 340, 180);

  ctx.fillStyle = "#bae6fd";
  ctx.font = "600 22px sans-serif";
  ctx.fillText("Student • Young Leader • Public Speaker", 340, 225);

  ctx.fillStyle = "#e0f2fe";
  ctx.font = "italic 22px Georgia, serif";
  ctx.fillText("“Chasing knowledge, creating opportunities, and inspiring others.”", 340, 285);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "20px sans-serif";
  ctx.fillText("Email : tasykiaayukarina@gmail.com", 340, 365);
  ctx.fillText("IG      : @tasykiabrechtje", 340, 405);
  ctx.fillText("Origin : Sidoarjo, Jawa Timur, Indonesia", 340, 445);

  const imgEl = document.getElementById("cardPreviewPhoto");
  const finishDownload = () => {
    const link = document.createElement("a");
    link.download = "Kartu_Nama_Tasykia_Ayu_Karina.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
    try {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(65, 95, 230, 370, 18);
      ctx.clip();
      ctx.drawImage(imgEl, 65, 95, 230, 370);
      ctx.restore();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.strokeRect(65, 95, 230, 370);
    } catch (err) {}
  }
  finishDownload();
}

function initDirectContactForm() {
  const form = document.getElementById("contactForm");
  const channelBtns = document.querySelectorAll(".channel-btn");
  const emailGroup = document.getElementById("senderEmailGroup");
  const emailInput = document.getElementById("senderEmail");
  const submitText = document.getElementById("submitBtnText");
  const feedback = document.getElementById("formFeedback");

  let activeChannel = "email";

  channelBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      channelBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeChannel = btn.dataset.channel;
      feedback.hidden = true;

      if (activeChannel === "email") {
        emailGroup.style.display = "block";
        emailInput.required = true;
        submitText.textContent = "Kirim Email";
      } else {
        emailGroup.style.display = "none";
        emailInput.required = false;
        submitText.textContent = "Salin Pesan & Buka DM Instagram";
      }
    });
  });

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const senderEmail = emailInput.value.trim();
    const subject = document.getElementById("senderSubject").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    if (activeChannel === "email") {
      submitText.textContent = "Mengirim Email...";
      try {
        const response = await fetch("https://formsubmit.co/ajax/tasykiaayukarina@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            name: name,
            email: senderEmail,
            _subject: `${subject} — from ${name}`,
            message: message
          })
        });

        if (response.ok) {
          feedback.hidden = false;
          feedback.innerHTML = `<strong>Pesan berhasil dikirim ke tasykiaayukarina@gmail.com!</strong><br>Terima kasih, ${escapeHtml(name)}. Pesanmu sudah masuk ke kotak masuk email.`;
          form.reset();
        } else {
          throw new Error("FormSubmit fallback");
        }
      } catch (err) {
        feedback.hidden = false;
        feedback.innerHTML = `<strong>Membuka aplikasi email...</strong> Jika belum terhubung internet, pesan akan diarahkan melalui aplikasi email perangkatmu.`;
        window.location.href = `mailto:tasykiaayukarina@gmail.com?subject=${encodeURIComponent(subject + " — from " + name)}&body=${encodeURIComponent(message + "\n\nFrom: " + name + " (" + senderEmail + ")")}`;
      } finally {
        submitText.textContent = "Kirim Email";
      }
    } else {
      const formattedDm = `Halo Tasykia! Saya ${name}.
Subjek: ${subject}

${message}`;
      try {
        await navigator.clipboard.writeText(formattedDm);
      } catch (err) {
        const temp = document.createElement("textarea");
        temp.value = formattedDm;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      feedback.hidden = false;
      feedback.innerHTML = `
        <strong>Format pesan sudah otomatis tersalin ke clipboard!</strong><br>
        Silakan <em>Paste</em> (Tempel) pada kolom chat DM Instagram <strong>@tasykiabrechtje</strong> yang baru dibuka:
        <pre>${escapeHtml(formattedDm)}</pre>
      `;
      window.open(PORTFOLIO_CONFIG.instagramDmUrl, "_blank", "noopener,noreferrer");
    }
  });

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });
}

function openModal(modal) {
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeAllModals() {
  document.querySelectorAll(".modal-backdrop").forEach(m => {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  });
  document.body.style.overflow = "";
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(el => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
}

function refreshIcons() {
  if (window.lucide) lucide.createIcons();
}

function escapeAttr(str) {
  return String(str).replace(/'/g, "\'").replace(/"/g, "&quot;");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
