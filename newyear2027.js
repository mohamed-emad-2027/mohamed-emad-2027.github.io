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

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, scrollTop / docHeight));
    scrollBar.style.width = `${(pct * 100).toFixed(1)}%`;
    ring.style.strokeDashoffset = String((CIRC * (1 - pct)).toFixed(2));
    fabTop.classList.toggle("visible", scrollTop > 280);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  mountBanner();
})();
