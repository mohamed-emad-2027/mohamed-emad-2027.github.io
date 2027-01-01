/* NexusLab AI — 2027 Pro UI Studio & Touch Command Hub (v2027405) */
(function initNexus2027GlobalEdition() {
  if (window.__nx27Initialized) return;
  window.__nx27Initialized = true;

  const LS_BANNER_HIDE = "nx27_banner_hidden_v1";
  const LS_VISITED_GUIDES = "nx27_visited_guides_v1";
  const LS_THEME = "nx27_ui_theme_v1";
  const TARGET_2027 = new Date("2027-01-01T00:00:00+02:00").getTime();

  const THEMES = [
    { id: "royal", label: "👑 ملكي 2027" },
    { id: "cyber", label: "⚡ سايبر نيون" },
    { id: "violet", label: "💎 بنفسجي فائق" },
    { id: "crystal", label: "☀️ نهاري كريستال" }
  ];

  const CATALOG = [
    { title: "مكتبة الأدلة والشروحات الكاملة (12 دليلاً)", desc: "فهرس جميع المقالات العربية التعليمية", cat: "الأدلة", href: "guides.html" },
    { title: "عن المنصة وفريق العمل ومعايير الجودة", desc: "رؤية نيكسوس لاب للذكاء الاصطناعي والخصوصية", cat: "عن الموقع", href: "about.html" },
    { title: "ما هي تقنية WebAssembly (Wasm)؟", desc: "تشغيل بايثون وSQLite داخل المتصفح بسرعة وأمان", cat: "دليل", href: "webassembly-guide-ar.html" },
    { title: "كيف تعمل الشبكات العصبية الاصطناعية؟", desc: "العصبون والأوزان ودالة التنشيط والانتشار العكسي", cat: "دليل", href: "neural-networks-explained-ar.html" },
    { title: "دليل SQLite وأوامر SQL في المتصفح", desc: "إنشاء الجداول والاستعلامات والربط JOIN", cat: "دليل", href: "sqlite-browser-guide-ar.html" },
    { title: "الأمان الرقمي وحماية مفاتيح API", desc: "حماية GitHub وCloudflare Workers من تسريب المفاتيح", cat: "دليل", href: "cybersecurity-students-ar.html" },
    { title: "كيف تعمل النماذج اللغوية الكبيرة (LLMs)؟", desc: "Tokens وEmbeddings وآلية الانتباه الذاتي", cat: "دليل", href: "how-llms-work-ar.html" },
    { title: "استخدام الذكاء الاصطناعي في المذاكرة والبحث", desc: "طريقة فاينمان والاسترجاع النشط وتصميم الاختبارات", cat: "دليل", href: "study-skills-ai-ar.html" },
    { title: "خارطة طريق تعلم تطوير الويب", desc: "HTML وCSS وJavaScript والنشر المجاني على GitHub Pages", cat: "دليل", href: "html-css-js-roadmap-ar.html" },
    { title: "مدخل إلى الرؤية الحاسوبية (CNN)", desc: "البكسل والمرشحات وطبقات الالتفاف والتجميع", cat: "دليل", href: "computer-vision-cnn-ar.html" },
    { title: "التطور الهرمي للذكاء الاصطناعي", desc: "الفرق بين AI وML وDL وGenAI", cat: "دليل", href: "ai-guide-ar.html" },
    { title: "استخراج النص من الصور OCR عربي", desc: "تحويل الصور والمستندات إلى نص رقمي", cat: "دليل", href: "ocr-arabic-guide.html" },
    { title: "تشغيل بايثون في المتصفح مجاناً", desc: "Python 3 وNumPy عبر Pyodide WebAssembly", cat: "دليل", href: "python-browser-guide.html" },
    { title: "هندسة الأوامر وكشف الهلوسة", desc: "كتابة Prompts دقيقة والتحقق من المخرجات", cat: "دليل", href: "prompt-engineering-ar.html" },
    { title: "النسخة الإنجليزية العالمية (Pro-2027)", desc: "English Edition — 83+ Free Online AI & STEM Labs", cat: "English", href: "https://mohamed-emad-2027.github.io/pro-2027/" },
    { title: "أطلق الألعاب النارية احتفالاً بـ 2027", desc: "عرض فيزيائي حي بالألوان الذهبية والنيون", cat: "2027", action: "fireworks" },
    { title: "تغيير واجهة الموقع: ملكي 2027", desc: "ألوان ليلية ذهبية وسماوية", cat: "واجهات", action: "theme:royal" },
    { title: "تغيير واجهة الموقع: سايبر نيون", desc: "أخضر ليزر وسماوي على أسود عميق", cat: "واجهات", action: "theme:cyber" },
    { title: "تغيير واجهة الموقع: بنفسجي فائق", desc: "زجاجي بنفسجي ووردي حديث", cat: "واجهات", action: "theme:violet" },
    { title: "تغيير واجهة الموقع: نهاري كريستال", desc: "واجهة مضيئة مريحة للقراءة بالنهار", cat: "واجهات", action: "theme:crystal" },
    { title: "تواصل معنا والرعاية الإعلانية", desc: "الاقتراحات والتعاون والإبلاغ عن أي مشكلة", cat: "دعم", href: "contact.html" },
    { title: "سياسة الخصوصية", desc: "كيف نحمي بياناتك وخصوصية استخدامك", cat: "قانوني", href: "privacy.html" },
    { title: "شروط الاستخدام", desc: "ضوابط استخدام الأدوات والمحتوى التعليمي", cat: "قانوني", href: "terms.html" }
  ];

  // ---- Theme Engine ----
  function getTheme() {
    try { return localStorage.getItem(LS_THEME) || "royal"; } catch (_) { return "royal"; }
  }
  function applyTheme(id) {
    const valid = THEMES.some(t => t.id === id) ? id : "royal";
    document.documentElement.setAttribute("data-nx-theme", valid);
    if (valid === "crystal") {
      document.documentElement.setAttribute("data-theme", "light");
    } else if (document.documentElement.getAttribute("data-theme") === "light" && valid !== "royal") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
    try { localStorage.setItem(LS_THEME, valid); } catch (_) {}
    document.querySelectorAll(".nx27-theme-chip").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.theme === valid);
    });
  }
  window.setNexus2027Theme = applyTheme;
  applyTheme(getTheme());

  function getVisited() {
    try { return JSON.parse(localStorage.getItem(LS_VISITED_GUIDES) || "[]"); } catch (_) { return []; }
  }
  function markVisited(file) {
    if (!file || !file.endsWith(".html")) return;
    const list = new Set(getVisited());
    list.add(file);
    try { localStorage.setItem(LS_VISITED_GUIDES, JSON.stringify([...list])); } catch (_) {}
  }

  const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (CATALOG.some(item => item.href === currentFile && item.cat === "دليل")) {
    markVisited(currentFile);
  }

  // ---- 1) Scroll Progress Bar ----
  const scrollBar = document.createElement("div");
  scrollBar.id = "nx27ScrollBar";
  document.body.appendChild(scrollBar);

  // ---- 2) Real Physics Fireworks Canvas ----
  const fwCanvas = document.createElement("canvas");
  fwCanvas.id = "nx27FireworksCanvas";
  document.body.appendChild(fwCanvas);
  let fwRunning = false;

  function launchFireworks(durationMs) {
    return; /* v426: New Year 2027 fireworks disabled */
    if (fwRunning) return;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const ctx = fwCanvas.getContext("2d");
    if (!ctx) return;

    fwRunning = true;
    fwCanvas.style.display = "block";
    const resize = () => {
      fwCanvas.width = window.innerWidth;
      fwCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["#fbbf24", "#38bdf8", "#a855f7", "#34d399", "#fb7185", "#f8fafc"];
    const particles = [];

    function spawnBurst() {
      const cx = fwCanvas.width * (0.18 + Math.random() * 0.64);
      const cy = fwCanvas.height * (0.14 + Math.random() * 0.42);
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = 42 + Math.floor(Math.random() * 24);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.8 + Math.random() * 5.2;
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.016,
          size: 1.8 + Math.random() * 2.2,
          color
        });
      }
    }

    const stopAt = performance.now() + (durationMs || 4200);
    let lastBurst = 0;
    function tick(now) {
      ctx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
      if (now < stopAt && now - lastBurst > 420) {
        spawnBurst();
        if (Math.random() > 0.45) spawnBurst();
        lastBurst = now;
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.065;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.alpha -= p.decay;
        if (p.alpha <= 0) { particles.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (now < stopAt || particles.length > 0) requestAnimationFrame(tick);
      else {
        fwCanvas.style.display = "none";
        window.removeEventListener("resize", resize);
        fwRunning = false;
      }
    }
    spawnBurst();
    requestAnimationFrame(tick);
  }
  window.launchNexus2027Fireworks = () => launchFireworks(4500);

  // ---- 3) New Year 2027 Banner ----
  function mountBanner() {
    if (localStorage.getItem(LS_BANNER_HIDE) === "1") return;
    const banner = document.createElement("div");
    banner.className = "nx27-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "تحديث السنة الجديدة 2027");
    banner.innerHTML = `
      <div class="nx27-banner-main">
        <span class="nx27-badge">✨ إصدار 2027</span>
        <div>
          <div class="nx27-title" id="nx27BannerTitle">نيكسوس لاب 2027 — الإصدار العالمي المتطور</div>
          <div class="nx27-sub">4 واجهات حية • بحث شامل • 12 دليل عربي • تتبع تقدم التعلم • محرك Gemini المحدّث</div>
        </div>
      </div>
      <div class="nx27-countdown" id="nx27Countdown" aria-label="العد التنازلي لعام 2027">
        <div class="nx27-cd-box"><strong id="nx27D">00</strong><span>يوم</span></div>
        <div class="nx27-cd-box"><strong id="nx27H">00</strong><span>ساعة</span></div>
        <div class="nx27-cd-box"><strong id="nx27M">00</strong><span>دقيقة</span></div>
        <div class="nx27-cd-box"><strong id="nx27S">00</strong><span>ثانية</span></div>
      </div>
      <div class="nx27-actions">
        <button type="button" class="nx27-btn nx27-btn-gold" id="nx27FwBtn">🎆 ألعاب نارية</button>
        <button type="button" class="nx27-btn" id="nx27CmdOpenBtn">🔍 بحث وواجهات</button>
        <a class="nx27-btn" href="guides.html" style="text-decoration:none;">📚 الأدلة (12)</a>
        <button type="button" class="nx27-close" id="nx27BannerClose" title="إخفاء الشريط" aria-label="إخفاء الشريط">✕</button>
      </div>
    `;
    document.body.insertBefore(banner, document.body.firstChild);

    const dEl = banner.querySelector("#nx27D");
    const hEl = banner.querySelector("#nx27H");
    const mEl = banner.querySelector("#nx27M");
    const sEl = banner.querySelector("#nx27S");
    const cdWrap = banner.querySelector("#nx27Countdown");
    const titleEl = banner.querySelector("#nx27BannerTitle");

    function pad(n) { return String(Math.max(0, Math.floor(n))).padStart(2, "0"); }
    function updateCountdown() {
      const diff = TARGET_2027 - Date.now();
      if (diff <= 0) {
        cdWrap.style.display = "none";
        titleEl.textContent = "🎉 سنة 2027 سعيدة — أهلاً بك في الإصدار العالمي الجديد!";
        return false;
      }
      const totalSec = Math.floor(diff / 1000);
      dEl.textContent = pad(totalSec / 86400);
      hEl.textContent = pad((totalSec % 86400) / 3600);
      mEl.textContent = pad((totalSec % 3600) / 60);
      sEl.textContent = pad(totalSec % 60);
      return true;
    }
    if (updateCountdown()) {
      const timer = setInterval(() => { if (!updateCountdown()) clearInterval(timer); }, 1000);
    }

    banner.querySelector("#nx27FwBtn").addEventListener("click", () => launchFireworks(4500));
    banner.querySelector("#nx27CmdOpenBtn").addEventListener("click", () => openCmdPalette());
    banner.querySelector("#nx27BannerClose").addEventListener("click", () => {
      banner.classList.add("nx27-hidden");
      try { localStorage.setItem(LS_BANNER_HIDE, "1"); } catch (_) {}
    });
  }

  // ---- 4) Command Palette (Guaranteed Touch + Click + Backdrop + ESC Close) ----
  const cmdOverlay = document.createElement("div");
  cmdOverlay.id = "nx27CmdOverlay";
  const themeChipsHtml = THEMES.map(
    t => `<button type="button" class="nx27-theme-chip" data-theme="${t.id}">${t.label}</button>`
  ).join("");

  cmdOverlay.innerHTML = `
    <div class="nx27-cmd-dialog" role="dialog" aria-modal="true" aria-label="البحث الشامل والواجهات">
      <div class="nx27-cmd-head">
        <span>🔍</span>
        <input type="text" id="nx27CmdInput" placeholder="ابحث في الأدلة الـ 12 والأدوات والواجهات..." autocomplete="off">
        <button type="button" class="nx27-cmd-close-btn" id="nx27CmdCloseTop" aria-label="إغلاق القائمة">✕ إغلاق</button>
      </div>
      <div class="nx27-theme-row" aria-label="تبديل واجهة الموقع">
        <span style="font-size:.76rem;color:#94a3b8;font-weight:700;">🎨 الواجهة:</span>
        ${themeChipsHtml}
      </div>
      <div class="nx27-cmd-filters" role="tablist" aria-label="تصفية النتائج">
        <button type="button" class="nx27-filter-pill active" data-filter="all">الكل</button>
        <button type="button" class="nx27-filter-pill" data-filter="دليل">الأدلة (12)</button>
        <button type="button" class="nx27-filter-pill" data-filter="أداة">الأدوات</button>
        <button type="button" class="nx27-filter-pill" data-filter="واجهات">الواجهات</button>
        <button type="button" class="nx27-filter-pill" data-filter="2027">2027</button>
      </div>
      <div class="nx27-cmd-progress">
        <span id="nx27ProgLabel">إنجازك في الأدلة: 0 / 12</span>
        <span class="nx27-rank-pill" id="nx27RankPill">🌱 مستكشف جديد</span>
        <div class="nx27-prog-bar"><div class="nx27-prog-fill" id="nx27ProgFill" style="width:0%"></div></div>
      </div>
      <div class="nx27-cmd-list" id="nx27CmdList"></div>
      <div class="nx27-cmd-footer">
        <span style="font-size:.75rem;color:#94a3b8;">اضغط خارج النافذة أو زر الإغلاق للرجوع للموقع</span>
        <button type="button" class="nx27-cmd-close-btn" id="nx27CmdCloseBottom">✕ إغلاق القائمة</button>
      </div>
    </div>
  `;
  document.body.appendChild(cmdOverlay);

  const cmdInput = cmdOverlay.querySelector("#nx27CmdInput");
  const cmdList = cmdOverlay.querySelector("#nx27CmdList");
  const progLabel = cmdOverlay.querySelector("#nx27ProgLabel");
  const rankPill = cmdOverlay.querySelector("#nx27RankPill");
  const progFill = cmdOverlay.querySelector("#nx27ProgFill");
  let activeIdx = 0;
  let currentFilter = "all";
  let currentItems = [];

  function collectLiveTools() {
    const items = [...CATALOG];
    const seen = new Set(items.map(i => i.title));
    document.querySelectorAll("[data-tool], button[onclick*='open'], .tool-card h3, .tool-card strong").forEach(el => {
      const text = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!text || text.length < 3 || text.length > 68 || seen.has(text)) return;
      seen.add(text);
      const clickTarget = el.closest("button, a, [data-tool]") || el;
      items.push({ title: text, desc: "أداة تفاعلية داخل نيكسوس لاب", cat: "أداة", el: clickTarget });
    });
    return items;
  }

  function updateProgressUI() {
    const guideTotal = CATALOG.filter(i => i.cat === "دليل").length;
    const visited = getVisited().filter(fn => CATALOG.some(i => i.href === fn && i.cat === "دليل"));
    const pct = guideTotal ? Math.round((visited.length / guideTotal) * 100) : 0;
    progLabel.textContent = `إنجازك في الأدلة: ${visited.length} / ${guideTotal} (${pct}%)`;
    progFill.style.width = `${pct}%`;
    if (visited.length >= 12) rankPill.textContent = "👑 خبير نيكسوس 2027";
    else if (visited.length >= 8) rankPill.textContent = "🚀 مهندس AI متقدم";
    else if (visited.length >= 4) rankPill.textContent = "⚡ باحث نشط";
    else rankPill.textContent = "🌱 مستكشف جديد";
  }

  function renderCmdList(query) {
    const q = (query || "").trim().toLowerCase();
    let all = collectLiveTools();
    if (currentFilter !== "all") {
      all = all.filter(i => i.cat === currentFilter);
    }
    currentItems = q
      ? all.filter(i => (i.title + " " + (i.desc || "") + " " + (i.cat || "")).toLowerCase().includes(q))
      : all;
    currentItems = currentItems.slice(0, 45);
    activeIdx = 0;
    if (!currentItems.length) {
      cmdList.innerHTML = `<div class="nx27-cmd-empty">لا توجد نتائج مطابقة لـ «${q.replace(/</g, "&lt;")}»</div>`;
      return;
    }
    cmdList.innerHTML = currentItems.map((item, idx) => `
      <button type="button" class="nx27-cmd-item${idx === 0 ? " active" : ""}" data-idx="${idx}">
        <div>
          <strong>${item.title.replace(/</g, "&lt;")}</strong>
          <span>${(item.desc || "").replace(/</g, "&lt;")}</span>
        </div>
        <em class="nx27-cmd-cat" style="font-style:normal;">${item.cat}</em>
      </button>
    `).join("");

    cmdList.querySelectorAll(".nx27-cmd-item").forEach(btn => {
      btn.addEventListener("click", () => executeCmdItem(Number(btn.dataset.idx)));
    });
  }

  function executeCmdItem(idx) {
    const item = currentItems[idx];
    if (!item) return;
    if (item.action && item.action.startsWith("theme:")) {
      applyTheme(item.action.split(":")[1]);
      return;
    }
    closeCmdPalette();
    if (item.action === "fireworks") {
      launchFireworks(4500);
      return;
    }
    if (item.href) {
      if (item.cat === "دليل") markVisited(item.href);
      if (item.href.startsWith("http")) window.open(item.href, "_blank", "noopener");
      else location.href = item.href;
      return;
    }
    if (item.el && typeof item.el.click === "function") {
      item.el.scrollIntoView({ behavior: "smooth", block: "center" });
      item.el.click();
    }
  }

  function openCmdPalette() {
    updateProgressUI();
    applyTheme(getTheme());
    cmdOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
    cmdInput.value = "";
    renderCmdList("");
    setTimeout(() => cmdInput.focus(), 40);
  }
  function closeCmdPalette() {
    cmdOverlay.classList.remove("open");
    document.body.style.overflow = "";
    cmdInput.blur();
  }
  window.openNexus2027Search = openCmdPalette;
  window.closeNexus2027Search = closeCmdPalette;

  // Bind every possible close gesture (top button, bottom button, backdrop tap, ESC)
  cmdOverlay.querySelector("#nx27CmdCloseTop").addEventListener("click", closeCmdPalette);
  cmdOverlay.querySelector("#nx27CmdCloseBottom").addEventListener("click", closeCmdPalette);
  cmdOverlay.addEventListener("click", e => {
    if (e.target === cmdOverlay) closeCmdPalette();
  });

  // Theme chip handlers
  cmdOverlay.querySelectorAll(".nx27-theme-chip").forEach(btn => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.theme));
  });

  // Filter pill handlers
  cmdOverlay.querySelectorAll(".nx27-filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      cmdOverlay.querySelectorAll(".nx27-filter-pill").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderCmdList(cmdInput.value);
    });
  });

  cmdInput.addEventListener("input", () => renderCmdList(cmdInput.value));
  cmdInput.addEventListener("keydown", e => {
    const nodes = cmdList.querySelectorAll(".nx27-cmd-item");
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!nodes.length) return;
      nodes[activeIdx]?.classList.remove("active");
      activeIdx = (activeIdx + 1) % nodes.length;
      nodes[activeIdx]?.classList.add("active");
      nodes[activeIdx]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!nodes.length) return;
      nodes[activeIdx]?.classList.remove("active");
      activeIdx = (activeIdx - 1 + nodes.length) % nodes.length;
      nodes[activeIdx]?.classList.add("active");
      nodes[activeIdx]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      executeCmdItem(activeIdx);
    } else if (e.key === "Escape") {
      closeCmdPalette();
    }
  });

  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdOverlay.classList.contains("open")) closeCmdPalette();
      else openCmdPalette();
    } else if (e.key === "Escape" && cmdOverlay.classList.contains("open")) {
      closeCmdPalette();
    }
  });

  // ---- 5) Floating Command + Quick Theme Cycle + Scroll Ring ----
  const fabCluster = document.createElement("div");
  fabCluster.className = "nx27-fab-cluster";
  fabCluster.innerHTML = `
    <button type="button" class="nx27-dock-label" id="nx27FabSearch" title="بحث شامل (Ctrl+K)" aria-label="بحث شامل">🔍<span class="nx27-txt"> بحث شامل</span></button>
    <button type="button" class="nx27-dock-label" id="nx27FabTheme" title="تغيير واجهة الموقع" aria-label="تغيير واجهة الموقع">🎨<span class="nx27-txt"> الواجهة</span></button>
    <button type="button" class="nx27-fab" id="nx27FabFw" title="أطلق الألعاب النارية 2027" aria-label="ألعاب نارية">🎆</button>
    <button type="button" class="nx27-fab nx27-fab-top" id="nx27FabTop" title="العودة للأعلى" aria-label="العودة للأعلى">
      <svg viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="21" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="3"></circle>
        <circle id="nx27RingCircle" cx="24" cy="24" r="21" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-dasharray="131.95" stroke-dashoffset="131.95"></circle>
      </svg>
      <span>↑</span>
    </button>
  `;
  document.body.appendChild(fabCluster);

  fabCluster.querySelector("#nx27FabTheme").addEventListener("click", () => {
    const cur = getTheme();
    const idx = THEMES.findIndex(t => t.id === cur);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id);
  });
  fabCluster.querySelector("#nx27FabSearch").addEventListener("click", openCmdPalette);
  fabCluster.querySelector("#nx27FabFw").addEventListener("click", () => launchFireworks(4500));

  const fabTop = fabCluster.querySelector("#nx27FabTop");
  const ring = fabCluster.querySelector("#nx27RingCircle");
  const CIRC = 131.95;
  fabTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  function isAnyOverlayOpen() {
    const chatWin = document.getElementById("aiChatWindow");
    if (chatWin && chatWin.classList.contains("open")) return true;
    const cmdOverlay = document.getElementById("nx27CmdOverlay");
    if (cmdOverlay && cmdOverlay.classList.contains("open")) return true;
    if (document.body && document.body.style && document.body.style.overflow === "hidden") return true;
    return false;
  }

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, scrollTop / docHeight));
    const distFromBottom = docHeight - scrollTop;
    scrollBar.style.width = `${(pct * 100).toFixed(1)}%`;
    ring.style.strokeDashoffset = String((CIRC * (1 - pct)).toFixed(2));
    fabTop.classList.toggle("visible", scrollTop > 280);

    const overlayOpen = isAnyOverlayOpen();
    document.documentElement.classList.toggle("nx27-modal-open", overlayOpen);
    const atBottom = !overlayOpen && (docHeight > 120) && (distFromBottom <= 260 || pct >= 0.90);
    fabCluster.classList.toggle("nx27-dock-visible", atBottom);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  const obsTarget = document.getElementById("aiChatWindow");
  if (obsTarget && typeof MutationObserver !== "undefined") {
    new MutationObserver(onScroll).observe(obsTarget, { attributes: true, attributeFilter: ["class"] });
  }
  if (document.body && typeof MutationObserver !== "undefined") {
    new MutationObserver(onScroll).observe(document.body, { attributes: true, attributeFilter: ["style", "class"] });
  }
  document.addEventListener("click", () => setTimeout(onScroll, 30), true);
  onScroll();

  /* v426: New Year 2027 banner disabled by user request */
})();


/* ===== v2027409: Pro Engine (Real Telemetry HUD, Spotlight, Reveal, Focus Mode) ===== */
(() => {
  const LS_FOCUS = "nx27_focus_mode_v1";
  const LS_GUIDES = "nx27_read_guides_v1";

  function getReadGuidesCount() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_GUIDES) || "[]");
      return Array.isArray(raw) ? raw.length : 0;
    } catch (_) {
      return 0;
    }
  }

  function getLoadTimeMs() {
    try {
      const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
      if (nav && nav.loadEventEnd > 0) return Math.round(nav.loadEventEnd);
      if (nav && nav.domInteractive > 0) return Math.round(nav.domInteractive);
      return Math.round(performance.now());
    } catch (_) {
      return null;
    }
  }

  function getNetworkLabel() {
    const online = navigator.onLine;
    if (!online) return { text: "غير متصل", ok: false };
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const type = conn && conn.effectiveType ? conn.effectiveType.toUpperCase() : "";
    return { text: type ? `متصل • ${type}` : "متصل", ok: true };
  }

  function mountProHud() {
    if (document.getElementById("nx27HudStrip")) return;
    const main = document.querySelector("main.main-wrapper") || document.querySelector("main");
    if (!main) return;

    const strip = document.createElement("div");
    strip.id = "nx27HudStrip";
    strip.className = "nx27-hud-strip";
    strip.setAttribute("role", "region");
    strip.setAttribute("aria-label", "لوحة الحالة السريعة للمنصة");

    const net = getNetworkLabel();
    const readCount = getReadGuidesCount();
    const loadMs = getLoadTimeMs();

    strip.innerHTML = `
      <div class="nx27-hud-metrics">
        <span class="nx27-hud-chip" id="nx27NetChip">
          <span class="nx27-hud-dot ${net.ok ? "" : "offline"}"></span>
          <span id="nx27NetText">${net.text}</span>
        </span>
        <span class="nx27-hud-chip" id="nx27SpeedChip">⚡ تحميل: ${loadMs !== null ? loadMs + " مللي ثانية" : "سريع"}</span>
        <span class="nx27-hud-chip" id="nx27ProgChip">📚 الأدلة: ${readCount} / 12</span>
      </div>
      <div class="nx27-hud-actions">
        <button type="button" class="nx27-hud-btn" id="nx27HudSearch">🔍 بحث شامل</button>
        <button type="button" class="nx27-hud-btn" id="nx27HudTheme">🎨 تغيير الواجهة</button>
        <button type="button" class="nx27-hud-btn" id="nx27HudFocus">🎯 وضع القراءة</button>
      </div>
    `;

    main.insertBefore(strip, main.firstChild);

    // Floating pill to exit focus mode cleanly
    let focusPill = document.getElementById("nx27FocusPill");
    if (!focusPill) {
      focusPill = document.createElement("button");
      focusPill.type = "button";
      focusPill.id = "nx27FocusPill";
      focusPill.textContent = "✕ إنهاء وضع القراءة المركز";
      document.body.appendChild(focusPill);
    }

    const focusBtn = strip.querySelector("#nx27HudFocus");
    function setFocus(on) {
      document.documentElement.classList.toggle("nx27-focus-mode", on);
      focusBtn.classList.toggle("active", on);
      try { localStorage.setItem(LS_FOCUS, on ? "1" : "0"); } catch (_) {}
    }
    focusBtn.addEventListener("click", () => {
      setFocus(!document.documentElement.classList.contains("nx27-focus-mode"));
    });
    focusPill.addEventListener("click", () => setFocus(false));

    try {
      if (localStorage.getItem(LS_FOCUS) === "1") setFocus(true);
    } catch (_) {}

    strip.querySelector("#nx27HudSearch").addEventListener("click", () => {
      const fabSearch = document.getElementById("nx27FabSearch");
      if (fabSearch) fabSearch.click();
    });
    strip.querySelector("#nx27HudTheme").addEventListener("click", () => {
      const fabTheme = document.getElementById("nx27FabTheme");
      if (fabTheme) fabTheme.click();
    });

    // Update live load timing after window load completes
    window.addEventListener("load", () => {
      setTimeout(() => {
        const ms = getLoadTimeMs();
        const el = document.getElementById("nx27SpeedChip");
        if (el && ms !== null && ms > 0) el.textContent = `⚡ تحميل: ${ms} مللي ثانية`;
      }, 150);
    }, { once: true });

    // Live online/offline sync
    function refreshNet() {
      const info = getNetworkLabel();
      const dot = strip.querySelector(".nx27-hud-dot");
      const txt = document.getElementById("nx27NetText");
      if (dot) dot.classList.toggle("offline", !info.ok);
      if (txt) txt.textContent = info.text;
    }
    window.addEventListener("online", refreshNet);
    window.addEventListener("offline", refreshNet);
  }

  function initSpotlight() {
    const selector = ".research-card, .member-card, .stat-card, .tool-card, .nx27-hud-strip";
    const cards = document.querySelectorAll(selector);
    cards.forEach(card => {
      card.classList.add("nx27-spotlight");
      card.addEventListener("pointermove", e => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--nx-mx", `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty("--nx-my", `${(e.clientY - rect.top).toFixed(1)}px`);
      }, { passive: true });
    });
  }

  function initScrollReveal() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = document.querySelectorAll(".research-card, .member-card, section > .section-header, .nx27-hud-strip");
    if (!targets.length) return;
    if (typeof IntersectionObserver === "undefined") {
      targets.forEach(el => el.classList.add("nx27-in"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("nx27-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

    targets.forEach(el => {
      el.classList.add("nx27-reveal");
      io.observe(el);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      mountProHud();
      initSpotlight();
      initScrollReveal();
    });
  } else {
    mountProHud();
    initSpotlight();
    initScrollReveal();
  }
})();


/* ===== v2027410: Real Internet Speed Test (Cloudflare Edge live measurements) ===== */
(() => {
  const LS_HIST = "nx27_speed_hist_v1";
  const CF_DOWN = "https://speed.cloudflare.com/__down?bytes=5000000";
  const CF_PING = "https://speed.cloudflare.com/__down?bytes=1";
  const CF_UP = "https://speed.cloudflare.com/__up";
  let abortCtrl = null;
  let running = false;

  function loadHistory() {
    try {
      const arr = JSON.parse(localStorage.getItem(LS_HIST) || "[]");
      return Array.isArray(arr) ? arr.slice(0, 5) : [];
    } catch (_) {
      return [];
    }
  }

  function saveHistory(entry) {
    try {
      const arr = [entry, ...loadHistory()].slice(0, 5);
      localStorage.setItem(LS_HIST, JSON.stringify(arr));
      return arr;
    } catch (_) {
      return [entry];
    }
  }

  function setGauge(mbps) {
    const arc = document.getElementById("nx27SpdArc");
    const val = document.getElementById("nx27SpdValue");
    if (!arc || !val) return;
    const maxArc = 282.74;
    const capped = Math.max(0, Math.min(200, mbps));
    const ratio = capped <= 50 ? (capped / 50) * 0.55 : 0.55 + ((capped - 50) / 150) * 0.45;
    arc.style.strokeDashoffset = String((maxArc * (1 - Math.min(1, ratio))).toFixed(2));
    val.textContent = mbps > 0 ? mbps.toFixed(1) : "0.0";
  }

  function drawChart(points, color) {
    const canvas = document.getElementById("nx27SpdChart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width = canvas.clientWidth || 480;
    const h = canvas.height = canvas.clientHeight || 76;
    ctx.clearRect(0, 0, w, h);
    if (!points.length) return;
    const maxVal = Math.max(10, ...points) * 1.15;
    ctx.beginPath();
    points.forEach((p, i) => {
      const x = points.length === 1 ? w / 2 : (i / (points.length - 1)) * (w - 16) + 8;
      const y = h - 8 - (p / maxVal) * (h - 18);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color || "#38bdf8";
    ctx.lineWidth = 2.4;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();

    const lastX = points.length === 1 ? w / 2 : w - 8;
    ctx.lineTo(lastX, h - 6);
    ctx.lineTo(points.length === 1 ? w / 2 : 8, h - 6);
    ctx.closePath();
    ctx.fillStyle = color === "#34d399" ? "rgba(52, 211, 153, 0.16)" : "rgba(56, 189, 248, 0.18)";
    ctx.fill();
  }

  function renderHistory(list) {
    const box = document.getElementById("nx27SpdHistBody");
    if (!box) return;
    if (!list.length) {
      box.innerHTML = `<div style="color:#94a3b8;">لا توجد قياسات محفوظة بعد.</div>`;
      return;
    }
    box.innerHTML = list.map(item => `
      <div class="nx27-spd-hist-row">
        <span>${item.time}</span>
        <span>Ping: ${item.ping} ms</span>
        <span>↓ ${item.down} Mbps</span>
        <span>↑ ${item.up} Mbps</span>
      </div>
    `).join("");
  }

  function buildModal() {
    if (document.getElementById("nx27SpeedOverlay")) return;
    const ov = document.createElement("div");
    ov.id = "nx27SpeedOverlay";
    ov.innerHTML = `
      <div class="nx27-spd-dialog" role="dialog" aria-modal="true" aria-label="قياس سرعة الإنترنت الحقيقية">
        <div class="nx27-spd-head">
          <div>
            <h3 class="nx27-spd-title">⚡ قياس سرعة الإنترنت الحقيقية</h3>
            <p class="nx27-spd-sub">اختبار مباشر من خوادم Cloudflare Edge بدون أي أرقام وهمية</p>
          </div>
          <button type="button" class="nx27-spd-close" id="nx27SpdClose">✕ إغلاق</button>
        </div>

        <div class="nx27-spd-gauge-wrap">
          <svg class="nx27-spd-gauge-svg" viewBox="0 0 220 130">
            <path d="M 20 110 A 90 90 0 0 1 200 110" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="14" stroke-linecap="round"></path>
            <path id="nx27SpdArc" d="M 20 110 A 90 90 0 0 1 200 110" fill="none" stroke="url(#nx27SpdGrad)" stroke-width="14" stroke-linecap="round" stroke-dasharray="282.74" stroke-dashoffset="282.74" style="transition: stroke-dashoffset 0.14s linear;"></path>
            <defs>
              <linearGradient id="nx27SpdGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#38bdf8"></stop>
                <stop offset="55%" stop-color="#22d3ee"></stop>
                <stop offset="100%" stop-color="#34d399"></stop>
              </linearGradient>
            </defs>
          </svg>
          <div class="nx27-spd-center">
            <div class="nx27-spd-value" id="nx27SpdValue">0.0</div>
            <div class="nx27-spd-unit">Mbps</div>
          </div>
        </div>

        <div class="nx27-spd-phase" id="nx27SpdPhase">اضغط «ابدأ القياس» لفحص السرعة الفعلية لاتصالك</div>

        <div class="nx27-spd-grid">
          <div class="nx27-spd-card"><div class="nx27-spd-card-lbl">البينج (Ping)</div><div class="nx27-spd-card-val" id="nx27SpdPing">—</div></div>
          <div class="nx27-spd-card"><div class="nx27-spd-card-lbl">التذبذب (Jitter)</div><div class="nx27-spd-card-val" id="nx27SpdJitter">—</div></div>
          <div class="nx27-spd-card"><div class="nx27-spd-card-lbl">التحميل (↓)</div><div class="nx27-spd-card-val" id="nx27SpdDown">—</div></div>
          <div class="nx27-spd-card"><div class="nx27-spd-card-lbl">الرفع (↑)</div><div class="nx27-spd-card-val" id="nx27SpdUp">—</div></div>
        </div>

        <canvas id="nx27SpdChart"></canvas>

        <div class="nx27-spd-actions">
          <button type="button" class="nx27-spd-start" id="nx27SpdStart">🚀 ابدأ القياس الحقيقي</button>
          <button type="button" class="nx27-spd-cancel" id="nx27SpdCancel">إيقاف</button>
        </div>

        <div class="nx27-spd-meta" id="nx27SpdMeta"></div>

        <div class="nx27-spd-hist">
          <div class="nx27-spd-hist-title">آخر 5 قياسات حقيقية على جهازك:</div>
          <div id="nx27SpdHistBody"></div>
        </div>
      </div>
    `;
    document.body.appendChild(ov);

    ov.addEventListener("click", e => {
      if (e.target === ov) closeSpeedModal();
    });
    ov.querySelector("#nx27SpdClose").addEventListener("click", closeSpeedModal);
    ov.querySelector("#nx27SpdStart").addEventListener("click", runSpeedTest);
    ov.querySelector("#nx27SpdCancel").addEventListener("click", () => {
      if (abortCtrl) abortCtrl.abort();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && ov.classList.contains("open")) closeSpeedModal();
    });

    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const meta = ov.querySelector("#nx27SpdMeta");
    if (conn) {
      const parts = [];
      if (conn.effectiveType) parts.push(`نوع الشبكة: ${conn.effectiveType.toUpperCase()}`);
      if (conn.downlink) parts.push(`تقدير المتصفح: ~${conn.downlink} Mbps`);
      if (conn.rtt) parts.push(`RTT: ${conn.rtt} ms`);
      meta.textContent = parts.join(" • ");
    } else {
      meta.textContent = "بيانات الشبكة التقديرية من المتصفح غير متاحة على هذا المتصفح — القياس يتم مباشرةً.";
    }

    renderHistory(loadHistory());
  }

  function openSpeedModal() {
    buildModal();
    const ov = document.getElementById("nx27SpeedOverlay");
    ov.classList.add("open");
    document.body.style.overflow = "hidden";
    renderHistory(loadHistory());
  }

  function closeSpeedModal() {
    if (abortCtrl) abortCtrl.abort();
    const ov = document.getElementById("nx27SpeedOverlay");
    if (ov) ov.classList.remove("open");
    document.body.style.overflow = "";
  }

  async function measurePing(signal) {
    const times = [];
    for (let i = 0; i < 5; i++) {
      const t0 = performance.now();
      await fetch(`${CF_PING}&t=${Date.now()}_${i}`, { cache: "no-store", signal });
      const dt = performance.now() - t0;
      times.push(dt);
    }
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    let diffSum = 0;
    for (let i = 1; i < times.length; i++) diffSum += Math.abs(times[i] - times[i - 1]);
    const jitter = times.length > 1 ? diffSum / (times.length - 1) : 0;
    return { ping: Math.round(avg), jitter: Math.round(jitter) };
  }

  async function measureDownload(signal, onProgress) {
    const t0 = performance.now();
    const res = await fetch(`${CF_DOWN}&t=${Date.now()}`, { cache: "no-store", signal });
    if (!res.ok) throw new Error("Download HTTP " + res.status);
    let received = 0;
    const pts = [];
    if (res.body && res.body.getReader) {
      const reader = res.body.getReader();
      let lastDraw = t0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        received += value.byteLength;
        const now = performance.now();
        const elapsedSec = Math.max(0.05, (now - t0) / 1000);
        const mbps = (received * 8) / (elapsedSec * 1_000_000);
        if (now - lastDraw >= 90) {
          pts.push(mbps);
          onProgress(mbps, pts);
          lastDraw = now;
        }
      }
    } else {
      const buf = await res.arrayBuffer();
      received = buf.byteLength;
    }
    const totalSec = Math.max(0.05, (performance.now() - t0) / 1000);
    const finalMbps = (received * 8) / (totalSec * 1_000_000);
    pts.push(finalMbps);
    onProgress(finalMbps, pts);
    return finalMbps;
  }

  async function measureUpload(signal, onProgress) {
    const size = 1_000_000;
    const payload = new Uint8Array(size);
    const chunkPts = [];
    const t0 = performance.now();
    const res = await fetch(`${CF_UP}?t=${Date.now()}`, {
      method: "POST",
      body: payload,
      cache: "no-store",
      signal,
      headers: { "Content-Type": "application/octet-stream" }
    });
    if (!res.ok) throw new Error("Upload HTTP " + res.status);
    const elapsedSec = Math.max(0.05, (performance.now() - t0) / 1000);
    const mbps = (size * 8) / (elapsedSec * 1_000_000);
    chunkPts.push(mbps * 0.65, mbps * 0.9, mbps);
    onProgress(mbps, chunkPts);
    return mbps;
  }

  async function runSpeedTest() {
    if (running) return;
    running = true;
    abortCtrl = new AbortController();
    const signal = abortCtrl.signal;

    const startBtn = document.getElementById("nx27SpdStart");
    const cancelBtn = document.getElementById("nx27SpdCancel");
    const phaseEl = document.getElementById("nx27SpdPhase");
    const pingEl = document.getElementById("nx27SpdPing");
    const jitterEl = document.getElementById("nx27SpdJitter");
    const downEl = document.getElementById("nx27SpdDown");
    const upEl = document.getElementById("nx27SpdUp");

    startBtn.disabled = true;
    cancelBtn.style.display = "inline-block";
    pingEl.textContent = "…";
    jitterEl.textContent = "…";
    downEl.textContent = "…";
    upEl.textContent = "…";
    setGauge(0);
    drawChart([], "#38bdf8");

    try {
      phaseEl.textContent = "1/3 جاري قياس الاستجابة (Ping & Jitter)...";
      const { ping, jitter } = await measurePing(signal);
      pingEl.textContent = `${ping} ms`;
      jitterEl.textContent = `${jitter} ms`;

      phaseEl.textContent = "2/3 جاري قياس سرعة التحميل الفعلية (5 MB)...";
      const downMbps = await measureDownload(signal, (mbps, pts) => {
        setGauge(mbps);
        downEl.textContent = `${mbps.toFixed(1)} Mbps`;
        drawChart(pts, "#38bdf8");
      });
      downEl.textContent = `${downMbps.toFixed(1)} Mbps`;

      phaseEl.textContent = "3/3 جاري قياس سرعة الرفع الفعلية (1 MB)...";
      let upMbps = 0;
      try {
        upMbps = await measureUpload(signal, (mbps, pts) => {
          setGauge(mbps);
          upEl.textContent = `${mbps.toFixed(1)} Mbps`;
          drawChart(pts, "#34d399");
        });
        upEl.textContent = `${upMbps.toFixed(1)} Mbps`;
      } catch (upErr) {
        if (upErr.name === "AbortError") throw upErr;
        upEl.textContent = "غير مدعوم";
      }

      setGauge(downMbps);
      phaseEl.textContent = `✅ اكتمل القياس الحقيقي! التحميل ${downMbps.toFixed(1)} Mbps • البينج ${ping} ms`;

      const nowStr = new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
      const updated = saveHistory({
        time: nowStr,
        ping: String(ping),
        down: downMbps.toFixed(1),
        up: upMbps > 0 ? upMbps.toFixed(1) : "—"
      });
      renderHistory(updated);
    } catch (err) {
      if (err && err.name === "AbortError") {
        phaseEl.textContent = "تم إيقاف القياس.";
      } else {
        phaseEl.textContent = "تعذر الاتصال بخادم القياس حالياً. تأكد من الإنترنت وحاول مرة أخرى.";
      }
    } finally {
      running = false;
      abortCtrl = null;
      startBtn.disabled = false;
      cancelBtn.style.display = "none";
    }
  }

  function injectSpeedButtons() {
    // 1. Add button in Pro Engine HUD strip
    const hudActions = document.querySelector("#nx27HudStrip .nx27-hud-actions");
    if (hudActions && !document.getElementById("nx27HudSpeedBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "nx27HudSpeedBtn";
      btn.className = "nx27-hud-btn";
      btn.textContent = "⚡ قياس السرعة";
      btn.addEventListener("click", () => window.openNexusSpeedTest());
      hudActions.insertBefore(btn, hudActions.firstChild);
    }

    // 2. Add button in the organized Tools Hub grid if present
    const toolsGrid = document.querySelector(".tools-grid, .tools-hub-grid, #toolsHub");
    if (toolsGrid && !document.getElementById("nx27ToolsSpeedBtn")) {
      const tbtn = document.createElement("button");
      tbtn.type = "button";
      tbtn.id = "nx27ToolsSpeedBtn";
      tbtn.className = "nx27-hud-btn";
      tbtn.style.margin = "6px";
      tbtn.textContent = "⚡ قياس سرعة الإنترنت الحقيقية";
      tbtn.addEventListener("click", () => window.openNexusSpeedTest());
      toolsGrid.appendChild(tbtn);
    }
  }

  window.openNexusSpeedTest = openSpeedModal;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(injectSpeedButtons, 60));
  } else {
    setTimeout(injectSpeedButtons, 60);
  }
})();


/* ===== v2027411: Real Network/ISP Detector & Official SIM Number USSD Helper ===== */
(() => {
  const CARRIERS = [
    { id: "vodafone", name: "فودافون مصر (Vodafone)", code: "*878#", match: /vodafone/i },
    { id: "we", name: "المصرية للاتصالات (WE)", code: "*688#", match: /telecom egypt|te|we|tedata|link/i },
    { id: "orange", name: "أورانج مصر (Orange)", code: "#119#", match: /orange|mobinil/i },
    { id: "etisalat", name: "إي آند مصر (e& / Etisalat)", code: "*947#", match: /etisalat|e&/i }
  ];

  let cachedNet = null;

  async function fetchRealNetworkInfo() {
    if (cachedNet) return cachedNet;
    try {
      const res = await fetch("https://ipwho.is/", { cache: "no-store" });
      if (!res.ok) throw new Error("ipwho http " + res.status);
      const d = await res.json();
      if (!d || d.success === false) throw new Error("ipwho failed");
      const ispText = (d.connection && (d.connection.isp || d.connection.org)) || "";
      const detected = CARRIERS.find(c => c.match.test(ispText)) || null;
      cachedNet = {
        ip: d.ip || "—",
        isp: ispText || "غير معروف",
        asn: d.connection && d.connection.asn ? `AS${d.connection.asn}` : "—",
        location: [d.city, d.country].filter(Boolean).join(", ") || "—",
        timezone: d.timezone && d.timezone.id ? d.timezone.id : "—",
        carrierId: detected ? detected.id : null,
        carrierName: detected ? detected.name : null
      };
      return cachedNet;
    } catch (_) {
      return null;
    }
  }

  async function injectNetworkBoxIntoSpeedModal() {
    const dialog = document.querySelector("#nx27SpeedOverlay .nx27-spd-dialog");
    if (!dialog || document.getElementById("nx27NetInfoBox")) return;
    const hist = dialog.querySelector(".nx27-spd-hist");
    const box = document.createElement("div");
    box.id = "nx27NetInfoBox";
    box.className = "nx27-net-box";
    box.innerHTML = `<div style="color:#94a3b8;">جاري قراءة بيانات الشبكة ومزوّد الخدمة الفعلية...</div>`;
    if (hist) dialog.insertBefore(box, hist);
    else dialog.appendChild(box);

    const info = await fetchRealNetworkInfo();
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const connType = conn && conn.effectiveType ? conn.effectiveType.toUpperCase() : "غير متاح في هذا المتصفح";

    if (!info) {
      box.innerHTML = `<div style="color:#fca5a5;">تعذّر جلب بيانات الـ IP ومزوّد الخدمة حالياً (تحقق من الاتصال أو مانع الإعلانات).</div>`;
      return;
    }
    box.innerHTML = `
      <div class="nx27-net-row"><span class="nx27-net-k">عنوان IP العام</span><span class="nx27-net-v">${info.ip}</span></div>
      <div class="nx27-net-row"><span class="nx27-net-k">شركة الإنترنت / الشبكة</span><span class="nx27-net-v">${info.isp}</span></div>
      <div class="nx27-net-row"><span class="nx27-net-k">رقم الشبكة (ASN)</span><span class="nx27-net-v">${info.asn}</span></div>
      <div class="nx27-net-row"><span class="nx27-net-k">الموقع التقريبي</span><span class="nx27-net-v">${info.location}</span></div>
      <div class="nx27-net-row"><span class="nx27-net-k">نوع الاتصال (المتصفح)</span><span class="nx27-net-v">${connType}</span></div>
      <div class="nx27-net-note">ملاحظة أمنية: المتصفحات تمنع أي موقع ويب من قراءة موديل الراوتر الداخلي (مثل ZTE/Huawei) لحماية شبكتك؛ لذا نعرض بيانات الشبكة الحقيقية المتاحة فقط.</div>
    `;
  }

  function buildSimModal() {
    if (document.getElementById("nx27SimOverlay")) return;
    const ov = document.createElement("div");
    ov.id = "nx27SimOverlay";
    ov.innerHTML = `
      <div class="nx27-sim-dialog" role="dialog" aria-modal="true" aria-label="معرفة رقم الشريحة الحقيقي">
        <div class="nx27-spd-head">
          <div>
            <h3 class="nx27-spd-title">📱 معرفة رقم شريحتك الحقيقي</h3>
            <p class="nx27-spd-sub">الأكواد الرسمية المجانية لشبكات الاتصالات في مصر</p>
          </div>
          <button type="button" class="nx27-spd-close" id="nx27SimClose">✕ إغلاق</button>
        </div>
        <div class="nx27-sim-detected" id="nx27SimDetected">جاري فحص شركة الشبكة الحالية تلقائياً...</div>
        <div id="nx27SimList"></div>
        <div class="nx27-sim-warn">
          <strong>شفافية تقنية 100%:</strong> متصفحات Android وiPhone (مثل Chrome وSafari) تمنع أي موقع ويب في العالم من قراءة رقم شريحة SIM تلقائياً لحماية خصوصيتك. اضغط على <strong>«اتصال مباشر»</strong> أمام شركتك ليظهر رقمك الحقيقي على شاشة الهاتف فوراً مجاناً.
        </div>
      </div>
    `;
    document.body.appendChild(ov);
    ov.addEventListener("click", e => { if (e.target === ov) closeSimModal(); });
    ov.querySelector("#nx27SimClose").addEventListener("click", closeSimModal);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && ov.classList.contains("open")) closeSimModal();
    });
  }

  async function openSimModal() {
    buildSimModal();
    const ov = document.getElementById("nx27SimOverlay");
    ov.classList.add("open");
    document.body.style.overflow = "hidden";

    const listEl = document.getElementById("nx27SimList");
    const detEl = document.getElementById("nx27SimDetected");

    const info = await fetchRealNetworkInfo();
    const matchedId = info ? info.carrierId : null;
    if (info && info.carrierName) {
      detEl.textContent = `الشبكة المكتشفة من اتصالك الآن: ${info.carrierName} (${info.isp})`;
    } else if (info) {
      detEl.textContent = `مزوّد الإنترنت المكتشف: ${info.isp} — اختر شركة شريحتك من القائمة:`;
    } else {
      detEl.textContent = "اختر شركة شريحتك من القائمة لطلب الكود الرسمي مباشرةً:";
    }

    listEl.innerHTML = CARRIERS.map(c => {
      const telHref = "tel:" + c.code.replace(/#/g, "%23");
      const isMatch = matchedId === c.id;
      return `
        <div class="nx27-sim-item ${isMatch ? "match" : ""}">
          <div>
            <div class="nx27-sim-name">${c.name} ${isMatch ? "✅" : ""}</div>
            <div class="nx27-sim-code">${c.code}</div>
          </div>
          <div class="nx27-sim-btns">
            <a class="nx27-sim-call" href="${telHref}">📞 اتصال مباشر</a>
            <button type="button" class="nx27-sim-copy" data-code="${c.code}">نسخ</button>
          </div>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll(".nx27-sim-copy").forEach(btn => {
      btn.addEventListener("click", async () => {
        const code = btn.getAttribute("data-code");
        try {
          await navigator.clipboard.writeText(code);
          btn.textContent = "تم النسخ ✓";
          setTimeout(() => { btn.textContent = "نسخ"; }, 1400);
        } catch (_) {
          btn.textContent = code;
        }
      });
    });
  }

  function closeSimModal() {
    const ov = document.getElementById("nx27SimOverlay");
    if (ov) ov.classList.remove("open");
    document.body.style.overflow = "";
  }

  // Wrap openNexusSpeedTest to also populate real ISP/network info box
  const prevOpenSpeed = window.openNexusSpeedTest;
  if (typeof prevOpenSpeed === "function") {
    window.openNexusSpeedTest = function () {
      prevOpenSpeed();
      injectNetworkBoxIntoSpeedModal();
    };
  }

  function injectSimButtons() {
    const hudActions = document.querySelector("#nx27HudStrip .nx27-hud-actions");
    if (hudActions && !document.getElementById("nx27HudSimBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "nx27HudSimBtn";
      btn.className = "nx27-hud-btn";
      btn.textContent = "📱 رقم شريحتك";
      btn.addEventListener("click", openSimModal);
      const speedBtn = document.getElementById("nx27HudSpeedBtn");
      if (speedBtn && speedBtn.nextSibling) hudActions.insertBefore(btn, speedBtn.nextSibling);
      else hudActions.appendChild(btn);
    }

    const toolsGrid = document.querySelector(".tools-grid, .tools-hub-grid, #toolsHub");
    if (toolsGrid && !document.getElementById("nx27ToolsSimBtn")) {
      const tbtn = document.createElement("button");
      tbtn.type = "button";
      tbtn.id = "nx27ToolsSimBtn";
      tbtn.className = "nx27-hud-btn";
      tbtn.style.margin = "6px";
      tbtn.textContent = "📱 معرفة رقم الشريحة وكشف الشبكة";
      tbtn.addEventListener("click", openSimModal);
      toolsGrid.appendChild(tbtn);
    }
  }

  window.openNexusSimHelper = openSimModal;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(injectSimButtons, 120));
  } else {
    setTimeout(injectSimButtons, 120);
  }
})();


/* ===== v2027412: Clean Collapsible Side Drawer (Moves all controls out of the hero) ===== */
(() => {
  const LS_FOCUS = "nx27_focus_mode_v1";
  const LS_GUIDES = "nx27_read_guides_v1";

  function getReadGuidesCount() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_GUIDES) || "[]");
      return Array.isArray(raw) ? raw.length : 0;
    } catch (_) {
      return 0;
    }
  }

  function getLoadTimeText() {
    try {
      const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
      const ms = nav && nav.loadEventEnd > 0 ? Math.round(nav.loadEventEnd) : (nav && nav.domInteractive > 0 ? Math.round(nav.domInteractive) : Math.round(performance.now()));
      return ms > 0 ? `${ms} مللي ثانية` : "سريع";
    } catch (_) {
      return "سريع";
    }
  }

  function getNetText() {
    if (!navigator.onLine) return "غير متصل";
    const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return c && c.effectiveType ? `متصل • ${c.effectiveType.toUpperCase()}` : "متصل";
  }

  function mountSideDrawer() {
    if (document.getElementById("nx27DrawerBtn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "nx27DrawerBtn";
    btn.setAttribute("aria-label", "فتح قائمة أدوات نيكسوس لاب");
    btn.innerHTML = `<span>☰</span><span>أدوات</span>`;
    document.body.appendChild(btn);

    const ov = document.createElement("div");
    ov.id = "nx27DrawerOverlay";
    ov.innerHTML = `
      <aside id="nx27DrawerPanel" role="dialog" aria-modal="true" aria-label="قائمة أدوات وخدمات المنصة">
        <div class="nx27-drw-head">
          <h3 class="nx27-drw-title">⚡ قائمة أدوات نيكسوس لاب</h3>
          <button type="button" class="nx27-drw-close" id="nx27DrwClose">✕ إغلاق</button>
        </div>

        <div class="nx27-drw-sec">حالة الاتصال والمنصة (حقيقية)</div>
        <div class="nx27-drw-status">
          <div class="nx27-drw-stat-row"><span>الشبكة</span><strong id="nx27DrwNet">${getNetText()}</strong></div>
          <div class="nx27-drw-stat-row"><span>سرعة التحميل</span><strong id="nx27DrwLoad">${getLoadTimeText()}</strong></div>
          <div class="nx27-drw-stat-row"><span>تقدم الأدلة</span><strong id="nx27DrwProg">${getReadGuidesCount()} / 12</strong></div>
        </div>

        <div class="nx27-drw-sec">الأدوات الذكية</div>
        <div class="nx27-drw-list">
          <button type="button" class="nx27-drw-item" id="nx27DrwSpeed"><span class="nx27-drw-ico">⚡</span><span>قياس سرعة الإنترنت والشبكة</span></button>
          <button type="button" class="nx27-drw-item" id="nx27DrwSim"><span class="nx27-drw-ico">📱</span><span>معرفة رقم شريحتك (أكواد رسمية)</span></button>
          <button type="button" class="nx27-drw-item" id="nx27DrwSearch"><span class="nx27-drw-ico">🔍</span><span>البحث الشامل (Ctrl+K)</span></button>
          <button type="button" class="nx27-drw-item" id="nx27DrwTheme"><span class="nx27-drw-ico">🎨</span><span>تغيير واجهة المنصة (4 ثيمات)</span></button>
          <button type="button" class="nx27-drw-item" id="nx27DrwFocus"><span class="nx27-drw-ico">🎯</span><span>وضع القراءة المركز</span></button>
          <button type="button" class="nx27-drw-item" id="nx27DrwFw"><span class="nx27-drw-ico">🎆</span><span>الألعاب النارية 2027</span></button>
        </div>

        <div class="nx27-drw-sec">صفحات سريعة</div>
        <div class="nx27-drw-list">
          <a class="nx27-drw-item" href="guides.html"><span class="nx27-drw-ico">📚</span><span>مكتبة الأدلة والشروحات (12)</span></a>
          <a class="nx27-drw-item" href="about.html"><span class="nx27-drw-ico">ℹ️</span><span>عن المنصة وفريق العمل</span></a>
          <a class="nx27-drw-item" href="contact.html"><span class="nx27-drw-ico">✉️</span><span>تواصل معنا</span></a>
        </div>
      </aside>
    `;
    document.body.appendChild(ov);

    const focusBtn = ov.querySelector("#nx27DrwFocus");
    function syncStats() {
      const net = document.getElementById("nx27DrwNet");
      const load = document.getElementById("nx27DrwLoad");
      const prog = document.getElementById("nx27DrwProg");
      if (net) net.textContent = getNetText();
      if (load) load.textContent = getLoadTimeText();
      if (prog) prog.textContent = `${getReadGuidesCount()} / 12`;
      if (focusBtn) focusBtn.classList.toggle("active", document.documentElement.classList.contains("nx27-focus-mode"));
    }

    function openDrawer() {
      syncStats();
      ov.classList.add("open");
      document.documentElement.classList.add("nx27-modal-open");
      document.body.style.overflow = "hidden";
    }
    function closeDrawer() {
      ov.classList.remove("open");
      document.body.style.overflow = "";
      document.documentElement.classList.remove("nx27-modal-open");
    }

    btn.addEventListener("click", openDrawer);
    ov.querySelector("#nx27DrwClose").addEventListener("click", closeDrawer);
    ov.addEventListener("click", e => { if (e.target === ov) closeDrawer(); });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && ov.classList.contains("open")) closeDrawer();
    });

    ov.querySelector("#nx27DrwSpeed").addEventListener("click", () => {
      closeDrawer();
      setTimeout(() => { if (typeof window.openNexusSpeedTest === "function") window.openNexusSpeedTest(); }, 60);
    });
    ov.querySelector("#nx27DrwSim").addEventListener("click", () => {
      closeDrawer();
      setTimeout(() => { if (typeof window.openNexusSimHelper === "function") window.openNexusSimHelper(); }, 60);
    });
    ov.querySelector("#nx27DrwSearch").addEventListener("click", () => {
      closeDrawer();
      setTimeout(() => { const el = document.getElementById("nx27FabSearch"); if (el) el.click(); }, 60);
    });
    ov.querySelector("#nx27DrwTheme").addEventListener("click", () => {
      const el = document.getElementById("nx27FabTheme");
      if (el) el.click();
    });
    ov.querySelector("#nx27DrwFw").addEventListener("click", () => {
      closeDrawer();
      const el = document.getElementById("nx27FabFw");
      if (el) el.click();
    });
    focusBtn.addEventListener("click", () => {
      const next = !document.documentElement.classList.contains("nx27-focus-mode");
      document.documentElement.classList.toggle("nx27-focus-mode", next);
      focusBtn.classList.toggle("active", next);
      try { localStorage.setItem(LS_FOCUS, next ? "1" : "0"); } catch (_) {}
      if (next) closeDrawer();
    });

    window.addEventListener("online", syncStats);
    window.addEventListener("offline", syncStats);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(mountSideDrawer, 150));
  } else {
    setTimeout(mountSideDrawer, 150);
  }
})();


/* ===== v2027413: Native Drawer & Tools Hub Integration ===== */
(() => {
  const LS_FOCUS = "nx27_focus_mode_v1";
  const LS_GUIDES = "nx27_read_guides_v1";

  function getReadGuidesCount() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_GUIDES) || "[]");
      return Array.isArray(raw) ? raw.length : 0;
    } catch (_) { return 0; }
  }

  function getLoadText() {
    try {
      const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
      const ms = nav && nav.loadEventEnd > 0 ? Math.round(nav.loadEventEnd) : (nav && nav.domInteractive > 0 ? Math.round(nav.domInteractive) : Math.round(performance.now()));
      return ms > 0 ? `${ms}ms` : "سريع";
    } catch (_) { return "سريع"; }
  }

  function getNetText() {
    if (!navigator.onLine) return "غير متصل";
    const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return c && c.effectiveType ? `متصل • ${c.effectiveType.toUpperCase()}` : "متصل";
  }

  function closeNativeDrawer() {
    const closeBtn = document.getElementById("jOptCloseBtn");
    if (closeBtn) closeBtn.click();
  }

  function injectIntoNativeDrawer() {
    const megaBtn = document.getElementById("jMegaLabBtn");
    if (!megaBtn || document.getElementById("nx27NativeToolsBlock")) return false;
    const parent = megaBtn.parentElement;
    if (!parent) return false;

    const wrap = document.createElement("div");
    wrap.id = "nx27NativeToolsBlock";
    wrap.innerHTML = `
      <button type="button" id="nx27NativeAccToggle" aria-expanded="false" aria-controls="nx27NativeAccBody">
        <span>⚡ الشبكة والسرعة والتحكم (6 أدوات)</span>
        <span id="nx27NativeAccArrow">▼</span>
      </button>
      <div id="nx27NativeAccBody">
        <div id="nx27NativeStatsRow">
          <span id="nx27NsNet">${getNetText()}</span>
          <span id="nx27NsLoad">⚡ ${getLoadText()}</span>
          <span id="nx27NsProg">📚 ${getReadGuidesCount()}/12</span>
        </div>
        <button type="button" class="j-opt-btn" id="nx27NsSpeed">⚡ قياس سرعة الإنترنت والشبكة</button>
        <button type="button" class="j-opt-btn" id="nx27NsSim">📱 معرفة رقم شريحتك (أكواد رسمية)</button>
        <button type="button" class="j-opt-btn" id="nx27NsSearch">🔍 البحث الشامل (Ctrl+K)</button>
        <button type="button" class="j-opt-btn" id="nx27NsTheme">🎨 تغيير واجهة المنصة (4 ثيمات)</button>
        <button type="button" class="j-opt-btn" id="nx27NsFocus">🎯 وضع القراءة المركز</button>
        <button type="button" class="j-opt-btn" id="nx27NsFw">🎆 الألعاب النارية 2027</button>
      </div>
    `;

    parent.insertBefore(wrap, megaBtn);

    const accBtn = wrap.querySelector("#nx27NativeAccToggle");
    accBtn.addEventListener("click", () => {
      const isOpen = wrap.classList.toggle("open");
      accBtn.setAttribute("aria-expanded", String(isOpen));
    });

    wrap.querySelector("#nx27NsSpeed").addEventListener("click", () => {
      closeNativeDrawer();
      setTimeout(() => { if (typeof window.openNexusSpeedTest === "function") window.openNexusSpeedTest(); }, 80);
    });
    wrap.querySelector("#nx27NsSim").addEventListener("click", () => {
      closeNativeDrawer();
      setTimeout(() => { if (typeof window.openNexusSimHelper === "function") window.openNexusSimHelper(); }, 80);
    });
    wrap.querySelector("#nx27NsSearch").addEventListener("click", () => {
      closeNativeDrawer();
      setTimeout(() => { const el = document.getElementById("nx27FabSearch"); if (el) el.click(); }, 80);
    });
    wrap.querySelector("#nx27NsTheme").addEventListener("click", () => {
      const el = document.getElementById("nx27FabTheme");
      if (el) el.click();
    });
    wrap.querySelector("#nx27NsFw").addEventListener("click", () => {
      closeNativeDrawer();
      const el = document.getElementById("nx27FabFw");
      if (el) el.click();
    });
    wrap.querySelector("#nx27NsFocus").addEventListener("click", () => {
      const next = !document.documentElement.classList.contains("nx27-focus-mode");
      document.documentElement.classList.toggle("nx27-focus-mode", next);
      try { localStorage.setItem(LS_FOCUS, next ? "1" : "0"); } catch (_) {}
      closeNativeDrawer();
    });

    const sync = () => {
      const n = document.getElementById("nx27NsNet");
      const l = document.getElementById("nx27NsLoad");
      const p = document.getElementById("nx27NsProg");
      if (n) n.textContent = getNetText();
      if (l) l.textContent = `⚡ ${getLoadText()}`;
      if (p) p.textContent = `📚 ${getReadGuidesCount()}/12`;
    };
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return true;
  }

  function injectIntoHubTools() {
    const hub = document.getElementById("hubPanel_tools");
    if (!hub || document.getElementById("nx27HubSpeedBtn")) return;

    const spd = document.createElement("button");
    spd.type = "button";
    spd.id = "nx27HubSpeedBtn";
    spd.className = "fast-pill";
    spd.textContent = "⚡ قياس سرعة الإنترنت";
    spd.addEventListener("click", () => {
      if (typeof window.openNexusSpeedTest === "function") window.openNexusSpeedTest();
    });

    const sim = document.createElement("button");
    sim.type = "button";
    sim.id = "nx27HubSimBtn";
    sim.className = "fast-pill";
    sim.textContent = "📱 معرفة رقم الشريحة";
    sim.addEventListener("click", () => {
      if (typeof window.openNexusSimHelper === "function") window.openNexusSimHelper();
    });

    hub.insertBefore(sim, hub.firstChild);
    hub.insertBefore(spd, hub.firstChild);
  }

  function runInjection() {
    injectIntoHubTools();
    if (!injectIntoNativeDrawer()) {
      let tries = 0;
      const timer = setInterval(() => {
        tries++;
        if (injectIntoNativeDrawer() || tries >= 25) clearInterval(timer);
      }, 250);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runInjection);
  } else {
    runInjection();
  }
})();


/* ===== v2027414: Enforce Dark Mode as Initial Default (Light Mode only on user choice) ===== */
(() => {
  function syncDefaultDarkTheme() {
    try {
      const saved = localStorage.getItem("bac_theme_2027");
      const mode = (saved === "light" || saved === "dark") ? saved : "dark";
      document.documentElement.setAttribute("data-theme", mode);
      const icon = document.getElementById("themeIcon");
      if (icon) icon.textContent = mode === "dark" ? "☀️" : "🌙";
    } catch (_) {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }
  syncDefaultDarkTheme();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncDefaultDarkTheme);
  }
})();


// ===== v2027419: Zero-Loop Live AR/EN Localization Sync (Fixes MutationObserver freeze) =====
(function initNexusLangSyncV419() {
  const isEn = () =>
    document.documentElement.lang === "en" ||
    document.documentElement.dir === "ltr";

  const enBtnLabels = {
    nx27NsSpeed: "\u26A1 Internet Speed & Network Test",
    nx27NsSim: "\uD83D\uDCF1 SIM Number Codes (Official)",
    nx27NsSearch: "\uD83D\uDD0D Quick Search (Ctrl+K)",
    nx27NsTheme: "\uD83C\uDFA8 Interface Theme (4 Themes)",
    nx27NsFocus: "\uD83C\uDFAF Focus Reading Mode",
    nx27NsFw: "\uD83C\uDF86 2027 Fireworks"
  };

  const arBtnLabels = {
    nx27NsSpeed: "\u26A1 \u0642\u064A\u0627\u0633 \u0633\u0631\u0639\u0629 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0648\u0627\u0644\u0634\u0628\u0643\u0629",
    nx27NsSim: "\uD83D\uDCF1 \u0645\u0639\u0631\u0641\u0629 \u0631\u0642\u0645 \u0634\u0631\u064A\u062D\u062A\u0643 (\u0623\u0643\u0648\u0627\u062F \u0631\u0633\u0645\u064A\u0629)",
    nx27NsSearch: "\uD83D\uDD0D \u0627\u0644\u0628\u062D\u062B \u0627\u0644\u0634\u0627\u0645\u0644 (Ctrl+K)",
    nx27NsTheme: "\uD83C\uDFA8 \u062A\u063A\u064A\u064A\u0631 \u0648\u0627\u062C\u0647\u0629 \u0627\u0644\u0645\u0646\u0635\u0629 (4 \u062B\u064A\u0645\u0627\u062A)",
    nx27NsFocus: "\uD83C\uDFAF \u0648\u0636\u0639 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u0631\u0643\u0632",
    nx27NsFw: "\uD83C\uDF86 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0646\u0627\u0631\u064A\u0629 2027"
  };

  function setTextSafe(el, next) {
    if (el && el.textContent !== next) el.textContent = next;
  }

  function getNetTextLocalized() {
    if (!navigator.onLine) return isEn() ? "Offline" : "\u063A\u064A\u0631 \u0645\u062A\u0635\u0644";
    const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const t = c && c.effectiveType ? c.effectiveType.toUpperCase() : "";
    if (isEn()) return t ? ("Online \u2022 " + t) : "Online";
    return t ? ("\u0645\u062A\u0635\u0644 \u2022 " + t) : "\u0645\u062A\u0635\u0644";
  }

  function syncDrawerLocalization() {
    const en = isEn();
    const wrap = document.getElementById("nx27NativeToolsBlock");
    if (wrap) {
      const targetDir = en ? "ltr" : "rtl";
      if (wrap.dir !== targetDir) wrap.dir = targetDir;
      if (!wrap.classList.contains("notranslate")) wrap.classList.add("notranslate");
      if (wrap.getAttribute("translate") !== "no") wrap.setAttribute("translate", "no");

      const accBtn = document.getElementById("nx27NativeAccToggle");
      if (accBtn) {
        if (accBtn.dir !== targetDir) accBtn.dir = targetDir;
        const span = accBtn.querySelector("span:first-child");
        setTextSafe(
          span,
          en
            ? "\u26A1 Network, Speed & Controls (6 tools)"
            : "\u26A1 \u0627\u0644\u0634\u0628\u0643\u0629 \u0648\u0627\u0644\u0633\u0631\u0639\u0629 \u0648\u0627\u0644\u062A\u062D\u0643\u0645 (6 \u0623\u062F\u0648\u0627\u062A)"
        );
      }

      const statsRow = document.getElementById("nx27NativeStatsRow");
      if (statsRow && statsRow.dir !== targetDir) statsRow.dir = targetDir;

      setTextSafe(document.getElementById("nx27NsNet"), getNetTextLocalized());

      const map = en ? enBtnLabels : arBtnLabels;
      const align = en ? "left" : "right";
      Object.keys(map).forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          setTextSafe(el, map[id]);
          if (el.style.textAlign !== align) el.style.textAlign = align;
          if (el.dir !== targetDir) el.dir = targetDir;
        }
      });
    }

    setTextSafe(
      document.getElementById("nx27HubSpeedBtn"),
      en ? "\u26A1 Speed Test" : "\u26A1 \u0642\u064A\u0627\u0633 \u0627\u0644\u0633\u0631\u0639\u0629"
    );
    setTextSafe(
      document.getElementById("nx27HubSimBtn"),
      en ? "\uD83D\uDCF1 SIM Codes" : "\uD83D\uDCF1 \u0631\u0642\u0645 \u0634\u0631\u064A\u062D\u062A\u0643"
    );
  }

  const enGuidesMap = [
    ["ai-guide-ar.html", "\uD83E\uDDE0 AI Hierarchy Explained", "The difference between AI, ML, DL, and GenAI with practical examples."],
    ["ocr-arabic-guide.html", "\uD83D\uDD0D Image to Text (OCR) Guide", "Extract Arabic and English text from images with high accuracy."],
    ["python-browser-guide.html", "\uD83D\uDC0D Run Python in the Browser", "Execute Python 3 and SQLite locally via WebAssembly for free."],
    ["prompt-engineering-ar.html", "\u2728 Prompt Engineering & Verification", "Write precise prompts and detect AI hallucinations reliably."],
    ["webassembly-guide-ar.html", "\uD83D\uDCD8 WebAssembly in the Browser", "How languages like Python, C++, and SQLite run near native speed in the browser."],
    ["neural-networks-explained-ar.html", "\uD83D\uDCD8 How Neural Networks Work", "From a single neuron, weights, and activations to backpropagation."],
    ["sqlite-browser-guide-ar.html", "\uD83D\uDCD8 SQLite & SQL Commands Guide", "Hands-on guide to creating tables, queries, and relations right in the browser."],
    ["cybersecurity-students-ar.html", "\uD83D\uDCD8 Digital Security & API Keys", "Common beginner mistakes on GitHub and how to protect secret keys safely."],
    ["how-llms-work-ar.html", "\uD83D\uDCD8 How LLMs Work", "The full journey from prompt to answer: Tokens, Embeddings, and Attention."],
    ["study-skills-ai-ar.html", "\uD83D\uDCD8 Using AI for Studying", "Practical ways to turn AI into a personal tutor for real understanding."],
    ["html-css-js-roadmap-ar.html", "\uD83D\uDCD8 Web Development Roadmap", "Step-by-step path to building and publishing your first responsive website."],
    ["computer-vision-cnn-ar.html", "\uD83D\uDCD8 Computer Vision & CNNs", "How convolutional networks turn pixel arrays into edges, shapes, and objects."]
  ];

  const enFaqData = [
    ["Are NexusLab tools free and available without sign-up?", "Yes. All 83+ tools and labs are completely free and run directly in your browser with no account required."],
    ["Does the platform work on phones, tablets, and low-end devices?", "Yes. It is built with responsive design and lightweight web technologies to run smoothly across mobile, tablet, and desktop."],
    ["Does the site support both Arabic and English?", "Yes. The main site defaults to Arabic with an instant EN/AR toggle in the top navigation bar."]
  ];

  function buildGuidesHtmlEn() {
    const cards = enGuidesMap.map(([href, title, desc]) =>
      `<a href="${href}" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.82);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;">` +
      `<strong style="color:#fbbf24;display:block;margin-bottom:4px;">${title}</strong>` +
      `<span style="font-size:.82rem;color:#cbd5e1;">${desc}</span></a>`
    ).join("");

    const faqs = enFaqData.map(([q, a]) =>
      `<details style="background:rgba(30,41,59,0.65);border:1px solid rgba(148,163,184,0.2);border-radius:10px;padding:12px 14px;">` +
      `<summary style="cursor:pointer;font-weight:700;color:#f8fafc;">${q}</summary>` +
      `<p style="margin:8px 0 0;color:#cbd5e1;font-size:.9rem;">${a}</p></details>`
    ).join("");

    return `<h2 style="margin:0 0 8px;color:#38bdf8;font-size:1.35rem;">\uD83D\uDCDA NexusLab Guides &amp; Tutorials (Arabic Edition)</h2>` +
      `<p style="margin:0 0 16px;color:#cbd5e1;font-size:.92rem;">Standalone step-by-step guides explaining key AI and programming concepts (guides open in Arabic):</p>` +
      `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-bottom:24px;">${cards}</div>` +
      `<div style="text-align:center;margin:0 0 22px;">` +
      `<a href="guides.html" style="display:inline-block;padding:10px 20px;border-radius:10px;background:rgba(56,189,248,0.14);border:1px solid rgba(56,189,248,0.45);color:#38bdf8;font-weight:800;text-decoration:none;font-size:.9rem;">\uD83D\uDCDA Browse Full Guide Library (12 Guides) \u2192</a>` +
      `</div>` +
      `<h2 style="margin:0 0 12px;color:#38bdf8;font-size:1.25rem;">\u2753 Frequently Asked Questions</h2>` +
      `<div style="display:grid;gap:10px;">${faqs}</div>`;
  }

  function syncGuidesLocalization() {
    const sec = document.getElementById("nexusGuidesFaqSection");
    if (!sec) return;
    if (!sec.dataset.arHtml) {
      sec.dataset.arHtml = sec.innerHTML;
    }
    const en = isEn();
    const targetMode = en ? "en" : "ar";
    if (sec.dataset.langMode === targetMode) return;
    sec.dataset.langMode = targetMode;

    if (en) {
      sec.style.direction = "ltr";
      sec.style.textAlign = "left";
      sec.innerHTML = buildGuidesHtmlEn();
    } else {
      sec.style.direction = "rtl";
      sec.style.textAlign = "";
      sec.innerHTML = sec.dataset.arHtml;
    }
  }

  function syncAll() {
    try { localStorage.setItem("nx27_lang", isEn() ? "en" : "ar"); } catch (_) {}
    syncDrawerLocalization();
    syncGuidesLocalization();
  }

  // ONLY observe <html> lang & dir — ZERO body MutationObserver loop!
  const mo = new MutationObserver(() => {
    syncAll();
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });

  // Sync cleanly when user clicks drawer button or online/offline changes
  document.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target.closest("#jOptSidebarFab, #nx27NativeAccToggle") : null;
    if (t) setTimeout(syncDrawerLocalization, 60);
  });

  window.addEventListener("online", syncDrawerLocalization);
  window.addEventListener("offline", syncDrawerLocalization);
  document.addEventListener("DOMContentLoaded", syncAll);
  setTimeout(syncAll, 400);
  setTimeout(syncAll, 1500);
})();


// ===== v2027424: 100% Zero-Arabic EN Localization (Speed + ISP + SIM + Carrier Names + Cmd) =====
(function initModalI18nV424() {
  const isEn = () =>
    document.documentElement.lang === "en" ||
    document.documentElement.dir === "ltr";

  function setText(el, txt) {
    if (el && el.textContent !== txt) el.textContent = txt;
  }

  function localizeSpeedModal() {
    const ov = document.getElementById("nx27SpeedOverlay");
    if (!ov) return;
    const en = isEn();
    const dlg = ov.querySelector(".nx27-spd-dialog");
    if (dlg) {
      dlg.dir = en ? "ltr" : "rtl";
      dlg.style.textAlign = en ? "left" : "right";
    }
    setText(ov.querySelector(".nx27-spd-title"), en ? "\u26A1 Real Internet Speed Test" : "\u26A1 \u0642\u064A\u0627\u0633 \u0633\u0631\u0639\u0629 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629");
    setText(ov.querySelector(".nx27-spd-sub"), en ? "Live test from Cloudflare Edge servers \u2014 zero mock numbers" : "\u0627\u062E\u062A\u0628\u0627\u0631 \u0645\u0628\u0627\u0634\u0631 \u0645\u0646 \u062E\u0648\u0627\u062F\u0645 Cloudflare Edge \u0628\u062F\u0648\u0646 \u0623\u064A \u0623\u0631\u0642\u0627\u0645 \u0648\u0647\u0645\u064A\u0629");
    setText(ov.querySelector("#nx27SpdClose"), en ? "\u2715 Close" : "\u2715 \u0625\u063A\u0644\u0627\u0642");
    setText(ov.querySelector("#nx27SpdStart"), en ? "\uD83D\uDE80 Start Live Speed Test" : "\uD83D\uDE80 \u0627\u0628\u062F\u0623 \u0627\u0644\u0642\u064A\u0627\u0633 \u0627\u0644\u062D\u0642\u064A\u0642\u064A");
    setText(ov.querySelector("#nx27SpdCancel"), en ? "Stop" : "\u0625\u064A\u0642\u0627\u0641");

    const phase = ov.querySelector("#nx27SpdPhase");
    if (phase && (phase.textContent.includes("\u0627\u0628\u062F\u0623") || phase.textContent.includes("Start"))) {
      setText(
        phase,
        en
          ? 'Press "Start Live Speed Test" to measure your real connection speed'
          : "\u0627\u0636\u063A\u0637 \u00AB\u0627\u0628\u062F\u0623 \u0627\u0644\u0642\u064A\u0627\u0633\u00BB \u0644\u0641\u062D\u0635 \u0627\u0644\u0633\u0631\u0639\u0629 \u0627\u0644\u0641\u0639\u0644\u064A\u0629 \u0644\u0627\u062A\u0635\u0627\u0644\u0643"
      );
    }

    const lbls = ov.querySelectorAll(".nx27-spd-card-lbl");
    const enLbls = ["Ping", "Jitter", "Download (\u2193)", "Upload (\u2191)"];
    const arLbls = ["\u0627\u0644\u0628\u064A\u0646\u062C (Ping)", "\u0627\u0644\u062A\u0630\u0628\u0630\u0628 (Jitter)", "\u0627\u0644\u062A\u062D\u0645\u064A\u0644 (\u2193)", "\u0627\u0644\u0631\u0641\u0639 (\u2191)"];
    const chosen = en ? enLbls : arLbls;
    lbls.forEach((el, i) => { if (chosen[i]) setText(el, chosen[i]); });

    const meta = ov.querySelector("#nx27SpdMeta");
    if (meta) {
      meta.dir = en ? "ltr" : "rtl";
      let t = meta.textContent || "";
      if (en) {
        t = t
          .replace(/\u0646\u0648\u0639 \u0627\u0644\u0634\u0628\u0643\u0629:/g, "Network:")
          .replace(/\u062A\u0642\u062F\u064A\u0631 \u0627\u0644\u0645\u062A\u0635\u0641\u062D:/g, "Browser Est.:")
          .replace(/\u063A\u064A\u0631 \u0645\u062A\u0627\u062D/g, "N/A");
      } else {
        t = t
          .replace(/Network:/g, "\u0646\u0648\u0639 \u0627\u0644\u0634\u0628\u0643\u0629:")
          .replace(/Browser Est\.:/g, "\u062A\u0642\u062F\u064A\u0631 \u0627\u0644\u0645\u062A\u0635\u0641\u062D:");
      }
      setText(meta, t);
    }

    const netMapEn = {
      "\u0639\u0646\u0648\u0627\u0646 IP \u0627\u0644\u0639\u0627\u0645": "Public IP Address",
      "\u0634\u0631\u0643\u0629 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A / \u0627\u0644\u0634\u0628\u0643\u0629": "ISP / Carrier",
      "\u0631\u0642\u0645 \u0627\u0644\u0634\u0628\u0643\u0629 (ASN)": "Network Number (ASN)",
      "\u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062A\u0642\u0631\u064A\u0628\u064A": "Approx. Location",
      "\u0646\u0648\u0639 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 (\u0627\u0644\u0645\u062A\u0635\u0641\u062D)": "Connection Type"
    };
    const netMapAr = {};
    Object.keys(netMapEn).forEach((k) => { netMapAr[netMapEn[k]] = k; });

    ov.querySelectorAll(".nx27-net-row").forEach((row) => {
      row.dir = en ? "ltr" : "rtl";
    });
    ov.querySelectorAll(".nx27-net-k").forEach((kEl) => {
      const cur = (kEl.textContent || "").trim();
      if (en && netMapEn[cur]) setText(kEl, netMapEn[cur]);
      if (!en && netMapAr[cur]) setText(kEl, netMapAr[cur]);
    });

    const netNote = ov.querySelector(".nx27-net-note");
    if (netNote) {
      if (!netNote.dataset.arText) netNote.dataset.arText = netNote.textContent;
      netNote.dir = en ? "ltr" : "rtl";
      netNote.style.textAlign = en ? "left" : "right";
      setText(
        netNote,
        en
          ? "Security Note: Browsers block every website from reading your internal router model (e.g., ZTE/Huawei) to protect your network, so only real browser-accessible network info is shown."
          : netNote.dataset.arText
      );
    }

    const histTitle = ov.querySelector(".nx27-spd-hist-title");
    if (histTitle) {
      histTitle.dir = en ? "ltr" : "rtl";
      histTitle.style.textAlign = en ? "left" : "right";
      setText(
        histTitle,
        en
          ? "Last 5 real speed tests on this device:"
          : "\u0622\u062E\u0631 5 \u0642\u064A\u0627\u0633\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643:"
      );
    }
    const histBody = ov.querySelector("#nx27SpdHistBody");
    if (histBody) {
      histBody.dir = en ? "ltr" : "rtl";
      if (en && histBody.innerHTML.includes("\u0644\u0627 \u062A\u0648\u062C\u062F")) {
        histBody.textContent = "No tests saved yet.";
      }
      if (en) {
        histBody.querySelectorAll("span, div").forEach((el) => {
          if (el.children.length === 0 && (el.textContent.includes("\u0635") || el.textContent.includes("\u0645"))) {
            el.textContent = el.textContent.replace(/\s*\u0635/g, " AM").replace(/\s*\u0645/g, " PM");
          }
        });
      }
    }
  }

  function localizeSimModal() {
    const ov = document.getElementById("nx27SimOverlay");
    if (!ov) return;
    const en = isEn();
    const dlg = ov.querySelector(".nx27-sim-dialog");
    if (dlg) {
      dlg.dir = en ? "ltr" : "rtl";
      dlg.style.textAlign = en ? "left" : "right";
    }
    setText(ov.querySelector(".nx27-spd-title"), en ? "\uD83D\uDCF1 Find Your Real SIM Number" : "\uD83D\uDCF1 \u0645\u0639\u0631\u0641\u0629 \u0631\u0642\u0645 \u0634\u0631\u064A\u062D\u062A\u0643 \u0627\u0644\u062D\u0642\u064A\u0642\u064A");
    setText(ov.querySelector(".nx27-spd-sub"), en ? "Official free USSD codes for telecom networks in Egypt" : "\u0627\u0644\u0623\u0643\u0648\u0627\u062F \u0627\u0644\u0631\u0633\u0645\u064A\u0629 \u0627\u0644\u0645\u062C\u0627\u0646\u064A\u0629 \u0644\u0634\u0628\u0643\u0627\u062A \u0627\u0644\u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0641\u064A \u0645\u0635\u0631");
    setText(ov.querySelector("#nx27SimClose"), en ? "\u2715 Close" : "\u2715 \u0625\u063A\u0644\u0627\u0642");

    const det = ov.querySelector("#nx27SimDetected");
    if (det && en) {
      let dt = det.textContent || "";
      dt = dt
        .replace(/\u062C\u0627\u0631\u064A \u0641\u062D\u0635 \u0634\u0631\u0643\u0629 \u0627\u0644\u0634\u0628\u0643\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B\.\.\./g, "Detecting your current carrier automatically...")
        .replace(/\u0627\u0644\u0634\u0628\u0643\u0629 \u0627\u0644\u0645\u0643\u062A\u0634\u0641\u0629 \u0645\u0646 \u0627\u062A\u0635\u0627\u0644\u0643 \u0627\u0644\u0622\u0646:/g, "Detected network:")
        .replace(/\u0645\u0632\u0648\u0651\u062F \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0627\u0644\u0645\u0643\u062A\u0634\u0641:/g, "Detected ISP:")
        .replace(/\u2014 \u0627\u062E\u062A\u0631 \u0634\u0631\u0643\u0629 \u0634\u0631\u064A\u062D\u062A\u0643 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629:/g, "\u2014 select your SIM carrier below:")
        .replace(/\u0627\u062E\u062A\u0631 \u0634\u0631\u0643\u0629 \u0634\u0631\u064A\u062D\u062A\u0643 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0644\u0637\u0644\u0628 \u0627\u0644\u0643\u0648\u062F \u0627\u0644\u0631\u0633\u0645\u064A \u0645\u0628\u0627\u0634\u0631\u0629\u064B:/g, "Select your SIM carrier below to dial the official code:");
      setText(det, dt);
    }

    // Translate all 4 Egyptian carrier names cleanly in EN mode
    ov.querySelectorAll(".nx27-sim-name").forEach((nEl) => {
      if (!nEl.dataset.arText) nEl.dataset.arText = nEl.textContent;
      if (en) {
        let s = nEl.dataset.arText;
        s = s
          .replace(/\u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0645\u0635\u0631 \(Vodafone\)/g, "Vodafone Egypt")
          .replace(/\u0627\u0644\u0645\u0635\u0631\u064A\u0629 \u0644\u0644\u0627\u062A\u0635\u0627\u0644\u0627\u062A \(WE\)/g, "WE (Telecom Egypt)")
          .replace(/\u0623\u0648\u0631\u0627\u0646\u062C \u0645\u0635\u0631 \(Orange\)/g, "Orange Egypt")
          .replace(/\u0625\u064A \u0622\u0646\u062F \u0645\u0635\u0631 \(e& \/ Etisalat\)/g, "e& Egypt (Etisalat)");
        setText(nEl, s);
      } else {
        setText(nEl, nEl.dataset.arText);
      }
    });

    const warn = ov.querySelector(".nx27-sim-warn");
    if (warn) {
      if (!warn.dataset.arHtml) warn.dataset.arHtml = warn.innerHTML;
      const targetHtml = en
        ? '<strong>100% Technical Transparency:</strong> Mobile browsers (Chrome &amp; Safari) block every website from reading your SIM number automatically for privacy. Tap <strong>"Direct Dial"</strong> next to your carrier to display your real number immediately for free.'
        : warn.dataset.arHtml;
      if (warn.innerHTML !== targetHtml) warn.innerHTML = targetHtml;
    }

    ov.querySelectorAll(".nx27-sim-call").forEach((a) => {
      setText(a, en ? "\uD83D\uDCDE Direct Dial" : "\uD83D\uDCDE \u0627\u062A\u0635\u0627\u0644 \u0645\u0628\u0627\u0634\u0631");
    });
    ov.querySelectorAll(".nx27-sim-copy").forEach((b) => {
      setText(b, en ? "\uD83D\uDCCB Copy" : "\uD83D\uDCCB \u0646\u0633\u062E");
    });
  }

  function syncModals() {
    localizeSpeedModal();
    localizeSimModal();
  }

  document.addEventListener("click", (e) => {
    const t = e.target && e.target.closest
      ? e.target.closest("#nx27NsSpeed, #nx27NsSim, #nx27HubSpeedBtn, #nx27HubSimBtn, #nx27HudSpeedBtn, #nx27HudSimBtn, #nx27ToolsSpeedBtn, #nx27ToolsSimBtn")
      : null;
    if (t) {
      setTimeout(syncModals, 140);
      setTimeout(syncModals, 520);
      setTimeout(syncModals, 1200);
      setTimeout(syncModals, 2200);
    }
  });

  const mo = new MutationObserver(syncModals);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
})();


/* v425: Mobile-First Header Menu Button, Hero Title NoWrap & Drawer Search Polish */
(function initNx27MobileFirstV425() {
  function isEn() {
    return (document.documentElement.getAttribute("lang") || "").toLowerCase().startsWith("en");
  }

  function applyMobileFirstV425() {
    // 1. Add sleek ☰ Tools button to the single-row mobile navbar
    const navActions = document.querySelector(".nav-actions");
    if (navActions && !document.getElementById("nx27MobileToolsBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "nx27MobileToolsBtn";
      btn.setAttribute("aria-label", isEn() ? "Open tools menu" : "فتح قائمة الأدوات");
      btn.setAttribute("title", isEn() ? "Tools Menu" : "قائمة الأدوات");
      btn.textContent = "☰";
      btn.addEventListener("click", () => {
        const fab = document.getElementById("jOptSidebarFab");
        if (fab) {
          fab.click();
          return;
        }
        const drawerBtn = document.getElementById("nx27DrawerBtn");
        if (drawerBtn) drawerBtn.click();
      });
      navActions.appendChild(btn);
    }

    // 2. Prevent awkward mid-parenthesis break on (AI, ML, DL, GenAI) in Hero Title
    const heroTitle = document.querySelector(".hero-title");
    if (heroTitle && !heroTitle.querySelector(".nx27-nowrap-en")) {
      heroTitle.innerHTML = heroTitle.innerHTML.replace(
        /\(\s*AI,\s*ML,\s*DL,\s*GenAI\s*\)/g,
        '<span class="nx27-nowrap-en">(AI, ML, DL, GenAI)</span>'
      );
    }

    // 3. Short, clean search placeholder inside drawer (never clips mid-word)
    const search = document.getElementById("jDrawerSearch");
    if (search) {
      const want = isEn() ? "🔍 Search 83+ tools..." : "🔍 ابحث في +83 أداة...";
      if (search.placeholder !== want) search.placeholder = want;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyMobileFirstV425);
  } else {
    applyMobileFirstV425();
  }
  setTimeout(applyMobileFirstV425, 350);
  setTimeout(applyMobileFirstV425, 1100);

  // Sync placeholder when user switches language (lightweight attribute observer on <html> only)
  try {
    const langMo = new MutationObserver(() => setTimeout(applyMobileFirstV425, 80));
    langMo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
  } catch (_) {}
})();


/* v430: Lightweight passive GPU-accelerated mobile reading progress bar */
(function initNx27ScrollProgressV430() {
  if (document.getElementById("nx27ScrollProgress")) return;
  const bar = document.createElement("div");
  bar.id = "nx27ScrollProgress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  let ticking = false;
  function updateBar() {
    ticking = false;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateBar);
    }
  }, { passive: true });
  updateBar();
})();
