/* Book Creator flipbook viewer - generiek, gegenereerd door build_flipbook.py.
   Virtueel pagina-canvas in Book Creator-coordinaten, geschaald met CSS transform.
   Pagina-inhoud wordt lazy geladen (datablokken) en alleen rond de huidige spread opgebouwd. */
(function () {
  "use strict";
  var D = window.BOOK_DATA, W = D.pageWidth, H = D.pageHeight, N = D.pageCount;
  var RADIUS = 6;              // pagina's voor/na de huidige die gerenderd blijven
  var chunks = {}, pending = {}, rendered = {}, pageEls = [], flip = null, scale = 1;
  var bookEl = document.getElementById("book"), frame = document.getElementById("frame");
  var ind = document.getElementById("indicator");

  window.__bcChunk = function (i, pages) { chunks[i] = pages; if (pending[i]) { pending[i].forEach(function (f) { f(); }); delete pending[i]; } };
  function loadChunk(i) {
    return new Promise(function (res, rej) {
      if (chunks[i]) return res();
      if (pending[i]) { pending[i].push(res); return; }
      pending[i] = [res];
      var s = document.createElement("script");
      s.src = "data/pages-" + ("00" + i).slice(-3) + ".js";
      s.onerror = function () { console.error("Kon " + s.src + " niet laden"); rej(); };
      document.head.appendChild(s);
    });
  }
  function pageData(i) { var c = chunks[Math.floor(i / D.chunk)]; return c ? c[i % D.chunk] : null; }

  var PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
  var PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
  var current = null;

  function stopEvents(el) {  // klikken op links/knoppen mag geen pagina omslaan
    ["mousedown", "touchstart", "pointerdown"].forEach(function (ev) {
      el.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true });
    });
  }

  function buildItem(it) {
    var el = document.createElement("div");
    el.className = "it " + it.t;
    var s = el.style;
    s.left = it.x + "px"; s.top = it.y + "px"; s.width = it.w + "px"; s.height = it.h + "px"; s.zIndex = it.z;
    if (it.r) s.transform = "rotate(" + it.r + "deg)";
    if (it.t === "text") {
      // Zoals Book Creator: tekstvak = content-box met 20px binnenmarge rondom (breedte/hoogte = tekstgebied),
      // witruimte behouden (pre-wrap), normaal gewicht, geen ligaturen.
      s.boxSizing = "content-box";
      s.padding = (it.pad != null ? it.pad : 20) + "px";
      s.fontFamily = (D.fonts[it.font] || "serif");
      s.fontSize = it.size + "px";
      if (it.lh) s.lineHeight = it.lh + "px";
      if (it.color) s.color = it.color;
      if (it.align) { s.textAlign = it.align; if (it.align === "justify") s.textAlignLast = "left"; }
      if (it.ls) s.letterSpacing = it.ls + "px";
      if (it.bold) s.fontWeight = "700";
      if (it.italic) s.fontStyle = "italic";
      if (it.shadow) s.textShadow = it.shadow;
      if (it.clip) { s.height = it.clip + "px"; s.overflow = "hidden"; s.paddingBottom = "0"; }  // alleen hele regels tonen
      el.innerHTML = it.html;
      Array.prototype.forEach.call(el.querySelectorAll("a"), stopEvents);
    } else if (it.t === "img") {
      var img = document.createElement("img");
      img.alt = it.alt || ""; img.decoding = "async"; img.draggable = false;
      if (it.crop) {
        var cw = it.w / (it.crop[2] - it.crop[0]), ch = it.h / (it.crop[3] - it.crop[1]);
        img.style.width = cw + "px"; img.style.height = ch + "px";
        img.style.left = (-it.crop[0] * cw) + "px"; img.style.top = (-it.crop[1] * ch) + "px";
      } else { img.style.width = "100%"; img.style.height = "100%"; img.style.left = "0"; img.style.top = "0"; }
      img.src = it.src;
      el.appendChild(img);
    } else if (it.t === "video") {
      var v = document.createElement("video");
      v.controls = true; v.preload = "none"; v.playsInline = true;
      if (it.poster) v.poster = it.poster;
      v.src = it.src; v.style.width = "100%"; v.style.height = "100%"; v.style.background = "#000";
      v.addEventListener("play", function () { if (current && current !== v) current.pause(); current = v; });
      stopEvents(v); el.appendChild(v);
    } else if (it.t === "link") {
      var a = document.createElement("a");
      a.href = it.href; a.target = "_blank"; a.rel = "noopener"; a.className = "lnk"; a.title = it.title || "Openen";
      a.innerHTML = (it.poster ? '<img alt="" src="' + it.poster + '">' : '') + '<span class="lplay">' + PLAY + '</span>' +
        (it.title ? '<span class="lt"></span>' : '');
      if (it.title) a.querySelector(".lt").textContent = it.title;
      stopEvents(a); el.appendChild(a);
    } else if (it.t === "audio") {
      var b = document.createElement("button");
      b.type = "button"; b.title = "Afspelen"; b.innerHTML = PLAY;
      var au = document.createElement("audio"); au.preload = "none";
      it.srcs.forEach(function (x) { var so = document.createElement("source"); so.src = x.src; so.type = x.type; au.appendChild(so); });
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        if (au.paused) { if (current && current !== au) current.pause(); current = au; au.play(); } else au.pause();
      });
      au.addEventListener("play", function () { b.classList.add("playing"); b.innerHTML = PAUSE; b.title = "Pauzeren"; });
      au.addEventListener("pause", function () { b.classList.remove("playing"); b.innerHTML = PLAY; b.title = "Afspelen"; });
      au.addEventListener("ended", function () { au.currentTime = 0; });
      stopEvents(b);
      el.appendChild(b); el.appendChild(au);
    }
    return el;
  }

  function renderPage(i) {
    if (rendered[i]) return;
    var p = pageData(i);
    if (!p) { loadChunk(Math.floor(i / D.chunk)).then(function () { if (shouldRender(i)) renderPage(i); }); return; }
    var c = pageEls[i].firstChild;
    c.innerHTML = "";
    if (p.back) {
      c.innerHTML = '<div class="backcover"><div class="bt"></div><div class="ba"></div><div class="bd"></div></div>';
      c.querySelector(".bt").textContent = D.title; c.querySelector(".ba").textContent = D.author;
      c.querySelector(".bd").textContent = D.description || "";
    } else {
      c.style.background = p.bg || "#fff";
      p.items.forEach(function (it) { c.appendChild(buildItem(it)); });
    }
    rendered[i] = true;
  }
  function unrenderPage(i) {
    if (!rendered[i]) return;
    var c = pageEls[i].firstChild;
    Array.prototype.forEach.call(c.querySelectorAll("audio,video"), function (a) { a.pause(); });
    c.innerHTML = ""; rendered[i] = false;
  }
  function centre() { return flip ? flip.getCurrentPageIndex() : 0; }
  function shouldRender(i) { return Math.abs(i - centre()) <= RADIUS; }
  function refreshWindow() {
    var c = centre();
    for (var i = Math.max(0, c - RADIUS); i <= Math.min(N - 1, c + RADIUS); i++) renderPage(i);
    Object.keys(rendered).forEach(function (k) { k = +k; if (rendered[k] && Math.abs(k - c) > RADIUS + 2) unrenderPage(k); });
  }

  // ---------- maatvoering: boek past altijd in het venster, verhouding blijft exact
  var MINW = 280;
  function fitFrame() {
    var stage = document.getElementById("stage");
    var aw = stage.clientWidth - 24, ah = stage.clientHeight - 16, ratio = W / H;
    var wl = Math.min(aw, ah * 2 * ratio), w;
    if (wl >= MINW * 2) w = wl; else w = Math.min(aw, ah * ratio, MINW * 2 - 1);
    frame.style.width = Math.floor(w) + "px";
  }
  function applyScale() {
    if (!flip) return;
    var r = flip.getBoundsRect(); if (!r || !r.pageWidth) return;
    scale = r.pageWidth / W;
    document.documentElement.style.setProperty("--s", scale);
    pageEls.forEach(function (p) { p.firstChild.style.transform = "scale(" + scale + ")"; });
  }

  function updateUI() {
    if (!flip) return;
    var i = flip.getCurrentPageIndex(), txt;
    var land = flip.getOrientation && flip.getOrientation() === "landscape";
    if (!land || i === 0 || i === N - 1) txt = (i + 1) + " / " + N;
    else { var l = i % 2 === 1 ? i : i - 1; txt = (l + 1) + "\u2013" + Math.min(l + 2, N) + " / " + N; }
    ind.textContent = txt;
    document.getElementById("prev").disabled = i <= 0;
    document.getElementById("next").disabled = i >= N - (land && i > 0 ? 2 : 1);
  }

  function init() {
    for (var i = 0; i < N; i++) {
      var p = document.createElement("div");
      p.className = "page";
      var hard = (i === 0) || (D.hasBack && i === N - 1);
      if (hard) p.setAttribute("data-density", "hard");
      var c = document.createElement("div"); c.className = "canvas";
      c.style.width = W + "px"; c.style.height = H + "px";
      p.appendChild(c); bookEl.appendChild(p); pageEls.push(p);
    }
    fitFrame();
    flip = new St.PageFlip(bookEl, {
      width: W, height: H, size: "stretch", minWidth: MINW, maxWidth: 4000, minHeight: 200, maxHeight: 6000,
      showCover: true, usePortrait: true, autoSize: true, maxShadowOpacity: 0.45, flippingTime: 900,
      mobileScrollSupport: false, drawShadow: true, showPageCorners: true
    });
    flip.loadFromHTML(pageEls);
    flip.on("flip", function () { refreshWindow(); updateUI(); });
    flip.on("changeOrientation", function () { applyScale(); updateUI(); });
    flip.on("changeState", function (e) { if (e.data !== "read") refreshWindow(); });
    applyScale(); refreshWindow(); updateUI();
    document.getElementById("loading").style.display = "none";
  }

  window.addEventListener("resize", function () { fitFrame(); if (flip) { flip.update(); applyScale(); updateUI(); } });
  document.getElementById("prev").addEventListener("click", function () { flip && flip.flipPrev(); });
  document.getElementById("next").addEventListener("click", function () { flip && flip.flipNext(); });
  document.addEventListener("keydown", function (e) {
    if (!flip) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { flip.flipNext(); e.preventDefault(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { flip.flipPrev(); e.preventDefault(); }
    else if (e.key === "Home") { flip.turnToPage(0); refreshWindow(); updateUI(); }
    else if (e.key === "End") { flip.turnToPage(N - 1); refreshWindow(); updateUI(); }
  });
  var fsBtn = document.getElementById("fs");
  var root = document.documentElement;
  if (!(root.requestFullscreen || root.webkitRequestFullscreen)) fsBtn.style.display = "none";
  fsBtn.addEventListener("click", function () {
    var fe = document.fullscreenElement || document.webkitFullscreenElement;
    if (fe) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
  });
  ["fullscreenchange", "webkitfullscreenchange"].forEach(function (ev) {
    document.addEventListener(ev, function () {
      var fe = document.fullscreenElement || document.webkitFullscreenElement;
      fsBtn.textContent = fe ? "Scherm verlaten" : "Volledig scherm";
      setTimeout(function () { fitFrame(); if (flip) { flip.update(); applyScale(); } }, 120);
    });
  });

  if (window.BC_HARNESS) { window.BCF = { buildItem: buildItem, loadChunk: loadChunk, pageData: pageData }; return; }
  // eerste datablok(ken) laden, dan starten
  var need = [0]; if (D.chunks > 1) need.push(1);
  Promise.all(need.map(loadChunk)).then(function () {
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(init); else init();
  });
})();
