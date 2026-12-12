/* 站点交互：主题切换、移动端菜单、文章列表渲染、阅读进度 */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- 主题 ---------- */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "切换到浅色主题" : "切换到深色主题"
      );
    });
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  });

  /* ---------- 顶部栏滚动状态 ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScrollHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScrollHeader();
    window.addEventListener("scroll", onScrollHeader, { passive: true });
  }

  /* ---------- 移动端菜单 ---------- */
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector(".nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 文章列表渲染 ---------- */
  var posts = window.SITE_POSTS || [];

  function fmtDate(iso) {
    var p = iso.split("-");
    return p[0] + "." + p[1] + "." + p[2];
  }

  function cardHTML(post) {
    var tags = (post.tags || [])
      .map(function (t) {
        return '<span class="tag">' + t + "</span>";
      })
      .join("");
    return (
      '<a class="post-card reveal" href="' +
      post.url +
      '">' +
      '<div class="meta"><time datetime="' +
      post.date +
      '">' +
      fmtDate(post.date) +
      '</time><span class="sep"></span><span>' +
      post.read +
      " 分钟</span></div>" +
      "<h3>" +
      post.title +
      "</h3><p>" +
      post.excerpt +
      '</p><div class="tags">' +
      tags +
      "</div></a>"
    );
  }

  function rowHTML(post) {
    return (
      '<a class="post-row" href="' +
      post.url +
      '"><time datetime="' +
      post.date +
      '">' +
      fmtDate(post.date) +
      '</time><span class="title">' +
      post.title +
      '</span><span class="arrow">→</span></a>'
    );
  }

  document.querySelectorAll("[data-post-list]").forEach(function (el) {
    var limit = parseInt(el.getAttribute("data-limit") || "0", 10);
    var sorted = posts.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : -1;
    });
    var list = limit > 0 ? sorted.slice(0, limit) : sorted;
    var layout = el.getAttribute("data-layout") || "grid";
    el.innerHTML = list
      .map(layout === "list" ? rowHTML : cardHTML)
      .join("");
  });

  document.querySelectorAll("[data-post-count]").forEach(function (el) {
    el.textContent = String(posts.length);
  });

  /* ---------- 阅读进度 ---------- */
  var bar = document.querySelector("[data-progress]");
  if (bar) {
    var update = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, pct)) + "%";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  /* ---------- 年份 ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
