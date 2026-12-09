(() => {
  "use strict";

  const DATA = window.RESUME_DATA;
  if (!DATA) return;

  // ---------- DOM Helper (textContent only, XSS-safe) ----------
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function safeLink(url, text, className) {
    const a = el("a", className, text);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2000);
  }

  // ---------- Copy Email ----------
  function copyText(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("已复制邮箱：" + text),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("已复制邮箱：" + text);
    } catch (_) {
      showToast("请手动复制：" + text);
    }
    document.body.removeChild(ta);
  }

  // ---------- 1. Render Hero ----------
  function renderHero(profile) {
    const root = document.getElementById("hero-content");
    if (!root || !profile) return;

    if (DATA.meta && DATA.meta.title) {
      document.title = DATA.meta.title;
    }

    // Eyebrow: status dot + location + status
    const eyebrowParts = [profile.location, profile.status].filter(Boolean);
    if (eyebrowParts.length > 0) {
      const eyebrow = el("div", "hero-eyebrow");
      eyebrow.appendChild(el("span", "status-dot"));
      eyebrow.appendChild(el("span", "", eyebrowParts.join(" · ")));
      root.appendChild(eyebrow);
    }

    // Name row
    const nameRow = el("div", "hero-name-row");
    nameRow.appendChild(el("h1", "hero-name", profile.name || ""));
    if (profile.nameEn) {
      nameRow.appendChild(el("span", "hero-name-en", profile.nameEn));
    }
    root.appendChild(nameRow);

    // Headline
    if (profile.headline) {
      root.appendChild(el("p", "hero-headline", profile.headline));
    }

    // Contact row (email + optional GitHub)
    const metaRow = el("div", "hero-meta-row");
    if (profile.email) {
      const emailWrap = el("span", "hero-contact-item");
      emailWrap.appendChild(el("span", "hero-email-text", profile.email));
      const copyBtn = el("button", "btn-copy", "复制");
      copyBtn.type = "button";
      copyBtn.setAttribute("aria-label", "复制邮箱地址");
      copyBtn.addEventListener("click", () => copyText(profile.email));
      emailWrap.appendChild(copyBtn);
      metaRow.appendChild(emailWrap);
    }
    if (profile.github && profile.github.trim()) {
      const ghWrap = el("span", "hero-contact-item");
      ghWrap.appendChild(safeLink(profile.github.trim(), "GitHub ↗", "hero-link"));
      metaRow.appendChild(ghWrap);
    }
    if (metaRow.childElementCount > 0) {
      root.appendChild(metaRow);
    }

    // Primary actions
    const actions = el("div", "hero-actions");
    const printBtn = el("button", "btn-hero-primary", "导出 A4 PDF →");
    printBtn.type = "button";
    printBtn.addEventListener("click", triggerPrint);
    actions.appendChild(printBtn);

    const jumpLink = el("a", "btn-hero-secondary", "浏览核心项目 ↓");
    jumpLink.href = "#sec-projects";
    actions.appendChild(jumpLink);
    root.appendChild(actions);
  }

  // ---------- 2. Render Education ----------
  function renderEducation(list) {
    const root = document.getElementById("mount-education");
    if (!root || !Array.isArray(list)) return;

    list.forEach((edu) => {
      const item = el("article", "edu-item");
      const head = el("div", "item-head");
      const titleGroup = el("div", "item-title-group");
      titleGroup.appendChild(el("h3", "item-title", edu.school));
      if (edu.major) {
        titleGroup.appendChild(el("span", "item-role", edu.major));
      }
      if (edu.gpa && edu.gpa.trim()) {
        titleGroup.appendChild(el("span", "role-pill", "GPA " + edu.gpa.trim()));
      }
      head.appendChild(titleGroup);
      if (edu.period) {
        head.appendChild(el("span", "item-period", edu.period));
      }
      item.appendChild(head);

      if (Array.isArray(edu.notes) && edu.notes.length > 0) {
        const ul = el("ul", "bullet-list");
        edu.notes.filter(Boolean).forEach((n) => ul.appendChild(el("li", "", n)));
        item.appendChild(ul);
      }
      root.appendChild(item);
    });
  }

  // ---------- 3. Render Experiences ----------
  function renderExperiences(list) {
    const root = document.getElementById("mount-experience");
    if (!root || !Array.isArray(list)) return;

    list.forEach((exp) => {
      const item = el("article", "exp-item");
      const head = el("div", "item-head");
      const titleGroup = el("div", "item-title-group");
      titleGroup.appendChild(el("h3", "item-title", exp.org));
      if (exp.role) {
        titleGroup.appendChild(el("span", "role-pill", exp.role));
      }
      head.appendChild(titleGroup);
      if (exp.period) {
        head.appendChild(el("span", "item-period", exp.period));
      }
      item.appendChild(head);

      if (Array.isArray(exp.bullets) && exp.bullets.length > 0) {
        const ul = el("ul", "bullet-list");
        exp.bullets.filter(Boolean).forEach((b) => ul.appendChild(el("li", "", b)));
        item.appendChild(ul);
      }
      root.appendChild(item);
    });
  }

  // ---------- 4. Render Projects ----------
  function createProjectNode(proj) {
    const article = el("article", proj.isFlagship ? "project-item is-flagship" : "project-item");

    // Top row: name + actions
    const head = el("div", "project-head");
    const nameWrap = el("div", "project-name-wrap");
    nameWrap.appendChild(el("h3", "project-name", proj.name));
    if (proj.isFlagship) {
      nameWrap.appendChild(el("span", "flagship-tag", "LIVE DEMO"));
    }
    head.appendChild(nameWrap);

    const actions = el("div", "project-actions");
    if (proj.liveUrl && proj.liveUrl.trim()) {
      actions.appendChild(safeLink(proj.liveUrl.trim(), "在线体验 ↗", "link-live print-url"));
    }
    const drawerBtn = el("button", "btn-drawer", "实证抽屉");
    drawerBtn.type = "button";
    drawerBtn.addEventListener("click", () => openDrawer(proj));
    actions.appendChild(drawerBtn);
    head.appendChild(actions);
    article.appendChild(head);

    // Sub row: role + period
    const sub = el("div", "project-sub");
    sub.appendChild(el("span", "", proj.role || ""));
    if (proj.period) {
      sub.appendChild(el("span", "item-period", proj.period));
    }
    article.appendChild(sub);

    // STAR 3 bullets
    if (proj.star) {
      const ul = el("ul", "star-list");
      const rows = [
        ["痛点：", proj.star.problem],
        ["方案：", proj.star.action],
        ["成果：", proj.star.result]
      ];
      rows.forEach(([label, text]) => {
        if (!text) return;
        const li = el("li");
        li.appendChild(el("span", "star-key", label));
        li.appendChild(document.createTextNode(text));
        ul.appendChild(li);
      });
      article.appendChild(ul);
    }

    return article;
  }

  function renderProjects(list) {
    const mainRoot = document.getElementById("mount-projects");
    const moreWrap = document.getElementById("more-projects-wrap");
    const moreRoot = document.getElementById("mount-more-projects");
    const toggleBtn = document.getElementById("btn-more-toggle");
    if (!mainRoot || !Array.isArray(list)) return;

    const featured = list.filter((p) => p.featured !== false);
    const others = list.filter((p) => p.featured === false);

    featured.forEach((p) => mainRoot.appendChild(createProjectNode(p)));

    if (others.length > 0 && moreWrap && moreRoot && toggleBtn) {
      moreWrap.hidden = false;
      others.forEach((p) => moreRoot.appendChild(createProjectNode(p)));
      toggleBtn.addEventListener("click", () => {
        const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
        const next = !expanded;
        toggleBtn.setAttribute("aria-expanded", String(next));
        moreRoot.hidden = !next;
        const labelText = next ? " 收起更多实践记录" : " 展开更多实践记录";
        toggleBtn.lastChild.textContent = labelText;
      });
    }
  }

  // ---------- 5. Render Skills & Certifications ----------
  function renderSkillsAndCerts(skills, certs) {
    const skillRoot = document.getElementById("mount-skills");
    if (skillRoot && Array.isArray(skills)) {
      skills.forEach((s) => {
        if (!s.group || !Array.isArray(s.items) || s.items.length === 0) return;
        const row = el("div", "skill-row");
        row.appendChild(el("div", "skill-group", s.group));
        row.appendChild(el("div", "skill-items", s.items.join(" · ")));
        skillRoot.appendChild(row);
      });
    }

    const certRoot = document.getElementById("mount-certs");
    if (certRoot && Array.isArray(certs)) {
      certs.forEach((c) => {
        const row = el("div", "cert-row");
        const info = el("div", "cert-info");
        info.appendChild(el("span", "cert-name", c.name));
        if (c.issuer) {
          info.appendChild(el("span", "cert-issuer", c.issuer));
        }
        row.appendChild(info);

        const right = el("div", "cert-right");
        if (c.date) {
          right.appendChild(el("span", "item-period", c.date));
        }
        if (c.image && c.image.trim()) {
          const btn = el("button", "btn-cert-view", "查看证书");
          btn.type = "button";
          btn.addEventListener("click", () => openLightbox(c));
          right.appendChild(btn);
        }
        row.appendChild(right);
        certRoot.appendChild(row);
      });
    }
  }

  // ---------- 6. Render Footer ----------
  function renderFooter(meta) {
    const root = document.getElementById("mount-footer");
    if (!root) return;
    const inner = el("div", "footer-inner");
    const updated = meta && meta.updatedAt ? "最后更新：" + meta.updatedAt + " · " : "";
    inner.appendChild(el("span", "tabular-nums", updated + "内容均基于真实项目与证书沉淀"));
    const printLink = el("button", "footer-print-link", "导出 A4 PDF 简历");
    printLink.type = "button";
    printLink.addEventListener("click", triggerPrint);
    inner.appendChild(printLink);
    root.appendChild(inner);
  }

  // ---------- 7. Overlays: Drawer & Lightbox ----------
  const drawer = document.getElementById("project-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerEyebrow = document.getElementById("drawer-eyebrow");
  const drawerBody = document.getElementById("drawer-body");
  const lightbox = document.getElementById("cert-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxFallback = document.getElementById("lightbox-fallback");

  function openDrawer(proj) {
    if (!drawer || !drawerBackdrop || !drawerBody) return;
    drawerEyebrow.textContent = [proj.period, proj.role].filter(Boolean).join(" · ");
    drawerTitle.textContent = proj.name;
    drawerBody.textContent = "";

    if (proj.liveUrl && proj.liveUrl.trim()) {
      drawerBody.appendChild(safeLink(proj.liveUrl.trim(), "访问线上应用 ↗", "drawer-live-btn"));
    }

    if (proj.drawer && Array.isArray(proj.drawer.stack) && proj.drawer.stack.length > 0) {
      const sec = el("div");
      sec.appendChild(el("div", "drawer-sec-title", "技术与工具栈"));
      sec.appendChild(el("p", "drawer-stack-text", proj.drawer.stack.join(" · ")));
      drawerBody.appendChild(sec);
    }

    if (proj.drawer && Array.isArray(proj.drawer.highlights) && proj.drawer.highlights.length > 0) {
      const sec = el("div");
      sec.appendChild(el("div", "drawer-sec-title", "核心实现与实证亮点"));
      const ul = el("ul", "bullet-list");
      proj.drawer.highlights.forEach((h) => ul.appendChild(el("li", "", h)));
      sec.appendChild(ul);
      drawerBody.appendChild(sec);
    }

    if (proj.drawer && Array.isArray(proj.drawer.images) && proj.drawer.images.length > 0) {
      const sec = el("div");
      sec.appendChild(el("div", "drawer-sec-title", "实证截图"));
      const gallery = el("div", "drawer-gallery");
      proj.drawer.images.forEach((src) => {
        if (!src) return;
        const img = document.createElement("img");
        img.src = src;
        img.alt = proj.name + " 实证截图";
        img.loading = "lazy";
        img.addEventListener("error", () => {
          img.remove();
        });
        gallery.appendChild(img);
      });
      if (gallery.childElementCount > 0) {
        sec.appendChild(gallery);
        drawerBody.appendChild(sec);
      }
    }

    drawerBackdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("btn-drawer-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    if (!lightbox || lightbox.hidden) {
      document.body.style.overflow = "";
    }
  }

  function openLightbox(cert) {
    if (!lightbox || !lightboxImg || !lightboxCaption || !lightboxFallback) return;
    lightboxFallback.hidden = true;
    lightboxImg.hidden = false;
    lightboxImg.alt = cert.name;
    lightboxCaption.textContent = [cert.name, cert.issuer, cert.date].filter(Boolean).join(" · ");

    lightboxImg.onerror = () => {
      lightboxImg.hidden = true;
      lightboxFallback.hidden = false;
    };
    lightboxImg.src = cert.image;

    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("btn-lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (!drawer || drawer.hidden) {
      document.body.style.overflow = "";
    }
  }

  function closeAllOverlays() {
    closeDrawer();
    closeLightbox();
  }

  function triggerPrint() {
    closeAllOverlays();
    setTimeout(() => window.print(), 40);
  }

  function initEvents() {
    const topPrint = document.getElementById("btn-print-top");
    if (topPrint) topPrint.addEventListener("click", triggerPrint);

    const drawerClose = document.getElementById("btn-drawer-close");
    if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

    const lightboxClose = document.getElementById("btn-lightbox-close");
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });
  }

  // ---------- 8. Hero Subtle Golden Dust (No Lines, Pauses Offscreen) ----------
  function initHeroDust() {
    const canvas = document.getElementById("hero-dust");
    const hero = document.getElementById("top");
    if (!canvas || !hero) return;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || window.innerWidth <= 639) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const COUNT = 26;
    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = true;
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let currentOffsetX = 0;
    let currentOffsetY = 0;

    const particles = [];

    function resize() {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        const isGold = i % 3 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.8 + Math.random() * 1.1,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -0.06 - Math.random() * 0.12,
          alpha: 0.14 + Math.random() * 0.28,
          depth: 0.4 + Math.random() * 0.8,
          color: isGold ? "212, 176, 122" : "237, 234, 226"
        });
      }
    }

    function draw() {
      if (!isVisible) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      currentOffsetX += (targetOffsetX - currentOffsetX) * 0.05;
      currentOffsetY += (targetOffsetY - currentOffsetY) * 0.05;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -4) p.y = height + 4;
        if (p.x < -4) p.x = width + 4;
        if (p.x > width + 4) p.x = -4;

        const px = p.x + currentOffsetX * p.depth;
        const py = p.y + currentOffsetY * p.depth;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + p.color + "," + p.alpha.toFixed(2) + ")";
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    }

    resize();
    seed();

    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      targetOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
      targetOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth <= 639) {
        isVisible = false;
        ctx.clearRect(0, 0, width, height);
        return;
      }
      resize();
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting && window.innerWidth > 639;
          if (isVisible && !rafId) {
            rafId = requestAnimationFrame(draw);
          }
        },
        { threshold: 0.02 }
      );
      io.observe(hero);
    } else {
      rafId = requestAnimationFrame(draw);
    }
  }

  // ---------- Bootstrap ----------
  renderHero(DATA.profile);
  renderEducation(DATA.education);
  renderExperiences(DATA.experiences);
  renderProjects(DATA.projects);
  renderSkillsAndCerts(DATA.skills, DATA.certifications);
  renderFooter(DATA.meta);
  initEvents();
  initHeroDust();
})();
