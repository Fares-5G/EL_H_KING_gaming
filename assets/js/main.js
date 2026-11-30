(() => {
  "use strict";
  const cfg = window.ELHK_CONFIG || {};
  const videos = Array.isArray(window.ELHK_VIDEOS) ? window.ELHK_VIDEOS : [];
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const root = document.body.dataset.root || "";
  const page = document.body.dataset.page || "home";
  const channel = cfg.channelUrl || "https://www.youtube.com/@ELH-w4x";
  const gameNames = { pubg: "PUBG MOBILE", skull: "SKULL WARS", minecraft: "MINECRAFT", other: "EL H KING" };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const validId = id => /^[a-zA-Z0-9_-]{11}$/.test(String(id || ""));
  const navItems = [["home","الرئيسية","#home"],["videos","الفيديوهات","#videos"],["games","الألعاب","#games"],["about","عن الملك","#about"],["community","تواصل","#community"]];
  const homeHref = anchor => page === "home" ? anchor : root + "index.html" + anchor;
  const header = $("[data-header]");
  if (header) {
    header.innerHTML = '<div class="nav-inner"><a class="brand" href="' + root + 'index.html" aria-label="EL H KING GAMING - الرئيسية"><span class="brand-logo"><img src="' + root + 'assets/img/Logo.jpeg" alt="" width="46" height="46"></span><span class="brand-word">EL H KING<small>GAMING KINGDOM</small></span></a><nav class="main-nav" id="mainNav" aria-label="القائمة الرئيسية">' +
      navItems.map(item => '<a href="' + homeHref(item[2]) + '">' + item[1] + '</a>').join("") +
      '</nav><a class="button button-primary nav-cta" href="' + esc(channel) + '" target="_blank" rel="noopener noreferrer">اشترك في القناة ↗</a><button class="menu-toggle" id="menuToggle" type="button" aria-label="فتح القائمة" aria-expanded="false" aria-controls="mainNav">☰</button></div>';
  }
  const footer = $("[data-footer]");
  if (footer) {
    const socials = Object.entries(cfg.social || {}).filter(([,url]) => /^https:\/\//i.test(url || ""));
    footer.innerHTML = '<div class="container"><div class="footer-inner"><a class="brand" href="' + root + 'index.html"><span class="brand-logo"><img src="' + root + 'assets/img/Logo.jpeg" alt="" width="46" height="46" loading="lazy"></span><span class="brand-word">EL H KING<small>WELCOME TO THE KINGDOM</small></span></a><nav class="footer-links" aria-label="روابط تذييل الصفحة"><a href="' + homeHref("#home") + '">الرئيسية</a><a href="' + homeHref("#videos") + '">الفيديوهات</a><a href="' + homeHref("#games") + '">الألعاب</a><a href="' + homeHref("#about") + '">عن الملك</a><a href="' + homeHref("#community") + '">تواصل</a></nav><div class="footer-social"><a href="' + esc(channel) + '" target="_blank" rel="noopener noreferrer" aria-label="YouTube">YT</a>' + socials.map(([name,url]) => '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(name) + '">' + esc(name.slice(0,2).toUpperCase()) + '</a>').join("") + '</div></div><div class="copyright"><span>© ' + new Date().getFullYear() + ' Hisham Omer — EL H KING GAMING</span><span>أهلا بيك في مملكة الملك</span></div></div>';
  }
  $$("[data-channel-link]").forEach(link => link.href = channel);
  $$("[data-config-text]").forEach(el => { const value = cfg[el.dataset.configText]; if (value) el.textContent = value; });
  const statMap = { subscribers: cfg.stats?.subscribers, videos: cfg.stats?.videos, views: cfg.stats?.views };
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $$("[data-stat]").forEach(el => {
    const value = statMap[el.dataset.stat];
    if (value == null || value === "") { el.textContent = "—"; return; }
    const target = Number(value);
    if (!Number.isFinite(target) || reducedMotion) { el.textContent = Number.isFinite(target) ? target.toLocaleString("en-US") : value; return; }
    const start = performance.now(), duration = 1100;
    const tick = now => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * eased).toLocaleString("en-US");
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  function updateGameCounts() {
    $$("[data-game-count]").forEach(el => {
    const count = videos.filter(video => video.game === el.dataset.gameCount && validId(video.id) && !video.placeholder).length;
      el.textContent = count.toLocaleString("en-US") + " فيديو منشور";
    });
  }
  updateGameCounts();

  const menuButton = $("#menuToggle"), nav = $("#mainNav");
  const closeMenu = () => { nav?.classList.remove("is-open"); menuButton?.setAttribute("aria-expanded","false"); menuButton?.setAttribute("aria-label","فتح القائمة"); };
  menuButton?.addEventListener("click", () => { const open = !nav.classList.contains("is-open"); nav.classList.toggle("is-open",open); menuButton.setAttribute("aria-expanded",String(open)); menuButton.setAttribute("aria-label",open ? "إغلاق القائمة" : "فتح القائمة"); });
  nav?.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  window.addEventListener("resize", () => { if (innerWidth > 768) closeMenu(); });

  let activeFilter = new URLSearchParams(location.search).get("game") || "all";
  let visibleLimit = 6;
  function videoCard(video) {
    const placeholder = video.placeholder || !validId(video.id);
    const thumb = placeholder ? '<div class="video-placeholder"><b>VIDEO SLOT</b><span>أضف معرف الفيديو في data/videos.js</span></div>' : '<img src="https://i.ytimg.com/vi/' + esc(video.id) + '/maxresdefault.jpg" alt="صورة مصغرة: ' + esc(video.title) + '" width="640" height="360" loading="lazy" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + esc(video.id) + '/hqdefault.jpg\'">';
    return '<article class="video-card reveal" data-game="' + esc(video.game || "other") + '">' + (placeholder ? '<div class="video-thumb">' + thumb + '</div>' : '<button class="video-thumb video-trigger" type="button" data-video-id="' + esc(video.id) + '" aria-label="تشغيل ' + esc(video.title) + '">' + thumb + '<span class="video-play">▶</span></button>') + '<div class="video-card-copy"><span class="video-game">' + esc(gameNames[video.game] || gameNames.other) + '</span><h3>' + esc(video.title) + '</h3><p>' + esc(video.description || (placeholder ? "مساحة جاهزة لإضافة فيديو جديد." : "من فيديوهات المملكة.")) + '</p><div class="video-meta"><span>' + esc(video.date || (placeholder ? "بانتظار الإضافة" : "YouTube")) + '</span><span>' + esc(video.duration || "") + '</span></div></div></article>';
  }
  function applyFilters() {
    const grid = $("#videoGrid");
    if (!grid) return;
    const filtered = videos.filter(video => activeFilter === "all" || video.game === activeFilter);
    const visible = filtered.slice(0, visibleLimit);
    grid.innerHTML = visible.length ? visible.map(videoCard).join("") : '<div class="empty-state">لا توجد فيديوهات في هذا التصنيف حالياً.</div>';
    const count = $("#videoResults"); if (count) count.textContent = filtered.length + " عناصر";
    const more = $("#loadMore"); if (more) more.hidden = visible.length >= filtered.length;
    $$(".filter-chip").forEach(button => { const active = button.dataset.filter === activeFilter; button.classList.toggle("is-active",active); button.setAttribute("aria-pressed",String(active)); });
    revealNew();
  }
  document.addEventListener("click", event => {
    const filterButton = event.target.closest("#videoFilters [data-filter]");
    if (filterButton) { activeFilter = filterButton.dataset.filter; visibleLimit = 6; applyFilters(); return; }
    if (event.target.closest("#loadMore")) { visibleLimit += 6; applyFilters(); }
  });
  if ($("#videoGrid")) applyFilters();

  const modal = $("#videoModal"), player = $("#modalPlayer");
  let previousFocus = null;
  function openVideo(id, trigger) {
    if (!validId(id) || !modal || !player) return;
    previousFocus = trigger || document.activeElement;
    player.innerHTML = '<iframe title="فيديو EL H KING GAMING" src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden","false"); document.body.style.overflow = "hidden"; $(".modal-close",modal)?.focus();
  }
  function closeVideo() { if (!modal?.classList.contains("is-open")) return; modal.classList.remove("is-open"); modal.setAttribute("aria-hidden","true"); player?.replaceChildren(); document.body.style.overflow = ""; previousFocus?.focus?.(); }
  document.addEventListener("click", event => { const trigger = event.target.closest(".video-trigger"); if (trigger) openVideo(trigger.dataset.videoId,trigger); if (event.target.closest("[data-modal-close]")) closeVideo(); });
  document.addEventListener("keydown", event => {
    if (!modal?.classList.contains("is-open")) return;
    if (event.key === "Escape") closeVideo();
    if (event.key === "Tab") {
      const focusable = $$('button:not([disabled]), iframe, a[href], [tabindex]:not([tabindex="-1"])', modal);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  $$("[data-game-link]").forEach(link => link.addEventListener("click", event => {
    if (link.href.includes("videos.html")) return;
    event.preventDefault(); location.href = root + "pages/videos.html?game=" + encodeURIComponent(link.dataset.gameLink);
  }));
  const back = $("#backToTop");
  const headerEl = $(".site-header");
  const scrollUpdate = () => { const y = scrollY; headerEl?.classList.toggle("is-compact",y > 45); back?.classList.toggle("is-visible",y > 500); };
  addEventListener("scroll",scrollUpdate,{passive:true}); scrollUpdate();
  back?.addEventListener("click",() => scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}));

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function revealNew() {
    const items = $$(".reveal:not(.is-visible)");
    if (reduced || !("IntersectionObserver" in window)) { items.forEach(item => item.classList.add("is-visible")); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }),{threshold:.12});
    items.forEach(item => observer.observe(item));
  }
  revealNew();
  if (!reduced && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    const glow = $(".cursor-glow");
    if (glow) { glow.style.opacity = "1"; addEventListener("pointermove",event => { glow.style.left = event.clientX + "px"; glow.style.top = event.clientY + "px"; },{passive:true}); }
    $$(".magnetic").forEach(button => { button.addEventListener("pointermove",event => { const rect = button.getBoundingClientRect(); button.style.transform = "translate(" + ((event.clientX-rect.left-rect.width/2)*.08) + "px," + ((event.clientY-rect.top-rect.height/2)*.08) + "px)"; }); button.addEventListener("pointerleave",() => button.style.transform = ""); });
    $$("[data-tilt]").forEach(card => { card.addEventListener("pointermove",event => { const rect = card.getBoundingClientRect(); const x=(event.clientX-rect.left)/rect.width-.5, y=(event.clientY-rect.top)/rect.height-.5; card.style.transform="perspective(900px) rotateY("+(x*3)+"deg) rotateX("+(-y*3)+"deg) translateY(-3px)"; }); card.addEventListener("pointerleave",() => card.style.transform=""); });
  }
  const pageTitle = { videos:"الفيديوهات", games:"الألعاب", about:"عن الملك", contact:"تواصل", gallery:"المعرض" }[page];
  if (page !== "home") {
    const main = $("#main");
    if (main && !main.querySelector(".page-hero")) {
      let bodyContent = "";
      if (page === "videos" || page === "gallery") bodyContent = '<section class="page-content"><div class="video-toolbar"><div class="filter-list" id="videoFilters"><button class="filter-chip is-active" data-filter="all" aria-pressed="true">الكل</button><button class="filter-chip" data-filter="pubg" aria-pressed="false">PUBG</button><button class="filter-chip" data-filter="skull" aria-pressed="false">Skull Wars</button><button class="filter-chip" data-filter="minecraft" aria-pressed="false">Minecraft</button></div><span class="results-count" id="videoResults"></span></div><div class="page-grid" id="videoGrid"></div><div class="center-action"><button class="button button-outline" id="loadMore">عرض المزيد ＋</button></div></section>';
      else if (page === "games") bodyContent = '<section class="page-content"><div class="game-grid"><article class="game-card"><div class="game-art art-pubg"><span class="art-sun"></span><span class="art-word">BATTLE</span></div><div class="game-card-copy"><span class="game-count" data-game-count="pubg">0 فيديو منشور</span><h3>PUBG MOBILE</h3><p>تحديات ورومات ومواجهات.</p><a class="game-link" href="videos.html?game=pubg">شاهد الفيديوهات ↗</a></div></article><article class="game-card"><div class="game-art art-skull"><span class="skull-symbol">✕</span><span class="art-word">SURVIVE</span></div><div class="game-card-copy"><span class="game-count" data-game-count="skull">0 فيديو منشور</span><h3>SKULL WARS</h3><p>منافسات ومواقف غير متوقعة.</p><a class="game-link" href="videos.html?game=skull">شاهد الفيديوهات ↗</a></div></article><article class="game-card"><div class="game-art art-minecraft"><span class="pixel-block block-one"></span><span class="art-word">BUILD</span></div><div class="game-card-copy"><span class="game-count" data-game-count="minecraft">0 فيديو منشور</span><h3>MINECRAFT</h3><p>عوالم وبناء ومغامرات.</p><a class="game-link" href="videos.html?game=minecraft">شاهد الفيديوهات ↗</a></div></article></div></section>';
      else if (page === "about") bodyContent = '<section class="page-content"><div class="about-layout"><div class="about-logo"><img src="../assets/img/Logo.jpeg" alt="شعار EL H KING GAMING" width="300" height="300"></div><div class="about-copy"><h2>هشام عمر <span class="gradient-text">Hisham Omer</span></h2><p>' + esc(cfg.about || "صانع محتوى ألعاب وتحديات ورومات ومغامرات.") + '</p><a class="button button-primary" href="' + esc(channel) + '" target="_blank" rel="noopener noreferrer">اشترك في القناة ↗</a></div></div></section>';
      else bodyContent = '<section class="page-content"><div class="social-panel"><a href="' + esc(channel) + '" target="_blank" rel="noopener noreferrer">YouTube ↗</a>' + Object.entries(cfg.social || {}).filter(([,url]) => /^https:\/\//i.test(url || "")).map(([name,url]) => '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(name) + ' ↗</a>').join("") + '</div></section>';
      main.innerHTML = '<section class="page-hero container"><span class="section-index">EL H KING GAMING / KINGDOM</span><h1>' + pageTitle + ' <span class="gradient-text">المملكة</span></h1><p>أهلا بيك في مملكة الملك هشام عمر. اكتشف المحتوى والألعاب من مكان واحد.</p></section><div class="container">' + bodyContent + '</div>';
      if (page === "videos" || page === "gallery") { const pageGrid = $("#videoGrid"); if (pageGrid) { pageGrid.classList.add("video-grid"); applyFilters(); } }
      updateGameCounts();
      revealNew();
    }
  }
})();