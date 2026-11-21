/* N × M — 交互层 */
(function () {
  'use strict';
  var SITE = window.NM_SITE || {};
  var CATS = window.NM_CATEGORIES || [];
  var TYPES = window.NM_TYPES || [];
  var ORIGINS = window.NM_ORIGINS || [];
  var ENTRIES = window.NM_ENTRIES || [];
  var IDEAS = window.NM_IDEAS || [];
  var LAB = window.NM_LAB || [];
  var DAY = window.NM_DAY || [];

  function $(s, ctx) { return (ctx || document).querySelector(s); }
  function $$(s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); }
  function base() { return window.NM_BASE || ''; }
  function url(p) {
    if (!p) return '#';
    if (/^(https?:|mailto:|#|\/|data:)/.test(p)) return p;
    return base() + p;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function catLabel(key) {
    var c = CATS.filter(function (x) { return x.key === key; })[0];
    return c ? c.label : key || '';
  }
  function typeLabel(key) {
    var t = TYPES.filter(function (x) { return x.key === key; })[0];
    return t ? t.label : key || '';
  }
  function badgeClass(type) { return 'badge badge-' + (type || 'common'); }
  function originOf(entry) { return entry.origin || 'common'; }
  function originLabel(key) {
    var o = ORIGINS.filter(function (x) { return x.key === key; })[0];
    return o ? o.label : key || '';
  }
  function originBadgeClass(key) { return 'badge badge-origin badge-origin-' + (key || 'common'); }
  function detailHref(entry) { return url('interpretations/#' + entry.id); }

  /* ---------- 全局注入：品牌、年份、导航高亮 ---------- */
  $$('[data-site-name]').forEach(function (el) { el.textContent = SITE.name || ''; });
  $$('[data-site-tagline]').forEach(function (el) { el.textContent = SITE.tagline || ''; });
  $$('[data-year]').forEach(function (el) { el.textContent = SITE.year || new Date().getFullYear(); });
  $$('[data-submit-url]').forEach(function (el) { el.setAttribute('href', SITE.submitUrl || '#'); });

  (function () {
    function norm(p) {
      p = (p || '').replace(/^\.\.\//, '').replace(/^\.\.\//, '').replace(/^\//, '');
      return p.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
    }
    var path = norm(location.pathname);
    $$('.nav a, .mobile-nav a').forEach(function (a) {
      var href = norm(a.getAttribute('href'));
      if (href === path || (href !== '/' && path.indexOf(href) === 0)) a.classList.add('is-active');
    });
  })();

  /* ---------- 三态主题：跟随系统 / 日间 / 夜间 ---------- */
  (function () {
    var root = document.documentElement;
    function apply(choice) {
      root.setAttribute('data-theme-choice', choice);
      var theme = choice === 'system'
        ? (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : choice;
      if (choice === 'system') {
        root.removeAttribute('data-theme');
      } else {
        root.setAttribute('data-theme', theme);
      }
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme === 'dark' ? '#141414' : '#f7f7f5');
      $$('[data-theme-toggle]').forEach(function (btn) {
        btn.setAttribute('aria-label', '当前：' + choice + '，点击切换');
      });
    }
    var saved = 'system';
    try { saved = localStorage.getItem('nm.theme') || 'system'; } catch (e) {}
    if (['system', 'light', 'dark'].indexOf(saved) < 0) saved = 'system';
    apply(saved);

    $$('[data-theme-toggle]').forEach(function (toggle) {
      toggle.addEventListener('click', function () {
        var order = ['system', 'light', 'dark'];
        var current = root.getAttribute('data-theme-choice') || 'system';
        var next = order[(order.indexOf(current) + 1) % order.length];
        try { localStorage.setItem('nm.theme', next); } catch (e) {}
        apply(next);
      });
    });
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function () {
        if (root.getAttribute('data-theme-choice') === 'system') apply('system');
      };
      mq.addEventListener ? mq.addEventListener('change', onChange) : mq.addListener && mq.addListener(onChange);
    }
  })();

  /* ---------- 移动菜单 ---------- */
  (function () {
    var btn = $('[data-menu-toggle]');
    var nav = $('[data-mobile-nav]');
    if (!btn || !nav) return;
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? '收起菜单' : '展开菜单');
    });
    $$('a', nav).forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  })();

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    var el = $('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 1800);
  }

  /* ---------- 复制工具 ---------- */
  function copyText(text, okMsg) {
    if (!text) return;
    function done() { toast(okMsg || '已复制'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text, done); });
    } else {
      fallback(text, done);
    }
  }
  function fallback(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('复制失败，请手动选择'); }
    document.body.removeChild(ta);
  }

  /* ---------- 词条卡片模板 ---------- */
  function cardHTML(entry, index) {
    var num = index != null ? String(index + 1).padStart(2, '0') : '';
    return '<a class="card reveal" href="' + detailHref(entry) + '">' +
      '<div class="card-top"><div><h3 class="card-name">' + esc(entry.name) + '</h3>' +
      (entry.en ? '<p class="card-en">' + esc(entry.en) + '</p>' : '') + '</div>' +
      '<span class="' + originBadgeClass(originOf(entry)) + '">' + esc(originLabel(originOf(entry))) + '</span></div>' +
      '<p class="card-meaning">' + esc(entry.meaning) + '</p>' +
      '<div class="card-foot"><span class="type-label">' + esc(typeLabel(entry.type)) + '</span>' +
      (entry.tags || []).slice(0, 3).map(function (t) {
        return '<span class="tag">' + esc(t) + '</span>';
      }).join('') + (num ? '<span class="card-index" style="margin-left:auto">' + num + '</span>' : '') + '</div></a>';
  }

  /* ---------- 首页：精选词条 ---------- */
  (function () {
    var box = $('[data-featured]');
    if (!box) return;
    var list = ENTRIES.filter(function (e) { return e.featured; }).slice(0, 6);
    box.innerHTML = list.map(cardHTML).join('');
  })();

  /* ---------- 解读页：搜索 + 筛选 ---------- */
  (function () {
    var grid = $('[data-entry-grid]');
    if (!grid) return;
    var search = $('[data-search]');
    var chipBox = $('[data-filters]');
    var originFilter = $('[data-origin-filter]');
    var countEl = $('[data-result-count]');
    var activeCat = 'all';
    var activeOrigin = 'all';
    var keyword = '';

    if (chipBox) {
      var chips = [{ key: 'all', label: '全部' }].concat(CATS);
      chipBox.innerHTML = chips.map(function (c) {
        return '<button class="chip' + (c.key === 'all' ? ' is-active' : '') + '" type="button" data-cat="' + esc(c.key) + '">' + esc(c.label) + '</button>';
      }).join('');
      $$('.chip', chipBox).forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCat = btn.getAttribute('data-cat');
          $$('.chip', chipBox).forEach(function (b) { b.classList.toggle('is-active', b === btn); });
          render();
        });
      });
    }

    if (originFilter) {
      originFilter.addEventListener('change', function () {
        activeOrigin = originFilter.value;
        render();
      });
    }

    if (search) {
      search.addEventListener('input', function () {
        keyword = search.value.trim().toLowerCase();
        render();
      });
    }

    function match(e) {
      var cats = e.categories || [e.category];
      if (activeCat !== 'all' && cats.indexOf(activeCat) < 0) return false;
      if (activeOrigin !== 'all' && originOf(e) !== activeOrigin) return false;
      if (!keyword) return true;
      var hay = [e.name, e.en, e.meaning, e.fun, catLabel(e.category), typeLabel(e.type), originLabel(originOf(e))]
        .concat(cats.map(catLabel), e.tags || []).join(' ').toLowerCase();
      return hay.indexOf(keyword) > -1;
    }
    function render() {
      var list = ENTRIES.filter(match);
      grid.innerHTML = list.length
        ? list.map(cardHTML).join('')
        : '<div class="empty">没有找到匹配的词条。换个关键词或分类试试。</div>';
      if (countEl) countEl.textContent = list.length + ' 个词条';
      observeReveal(grid);
    }
    render();
  })();

  /* ---------- 随机发现 ---------- */
  (function () {
    var stage = $('[data-random-stage]');
    if (!stage) return;
    var nameEl = $('[data-random-name]', stage);
    var enEl = $('[data-random-en]', stage);
    var meaningEl = $('[data-random-meaning]', stage);
    var catEl = $('[data-random-cat]', stage);
    var typeEl = $('[data-random-type]', stage);
    var linkEl = $('[data-random-link]', stage);
    var copyEl = $('[data-random-copy]', stage);
    var current = null;
    var pool = ENTRIES.slice();

    function pick() {
      var index = Math.floor(Math.random() * pool.length);
      return pool[index];
    }
    function render(entry) {
      current = entry;
      stage.classList.add('is-shuffling');
      setTimeout(function () {
        nameEl.textContent = entry.name;
        enEl.textContent = entry.en || typeLabel(entry.type);
        meaningEl.textContent = entry.meaning;
        catEl.textContent = catLabel(entry.category);
        if (typeEl) {
          typeEl.textContent = typeLabel(entry.type);
          typeEl.className = badgeClass(entry.type);
        }
        linkEl.href = detailHref(entry);
        stage.classList.remove('is-shuffling');
      }, 180);
    }
    function randomize() {
      if (!pool.length) return;
      var next = pick();
      if (current && pool.length > 1) {
        var guard = 0;
        while (next.id === current.id && guard++ < 10) next = pick();
      }
      render(next);
    }

    $('[data-random-btn]') && $('[data-random-btn]').addEventListener('click', randomize);
    copyEl && copyEl.addEventListener('click', function () {
      if (!current) return;
      copyText(current.name + (current.en ? ' (' + current.en + ')' : '') + '：' + current.meaning + '\n' + (SITE.url + '/interpretations/#' + current.id), '已复制词条与链接');
    });
    randomize();
  })();

  /* ---------- 词条详情弹层：hash 驱动，列表页内展开 ---------- */
  (function () {
    var modal = $('[data-entry-modal]');
    if (!modal) return;
    var body = $('[data-modal-body]', modal);
    var currentId = null;

    function findEntry(id) { return ENTRIES.filter(function (e) { return e.id === id; })[0]; }

    function render(entry) {
      var related = ENTRIES.filter(function (e) {
        return e.id !== entry.id && (e.category === entry.category || (e.tags || []).some(function (t) { return (entry.tags || []).indexOf(t) > -1; }));
      }).slice(0, 5);
      var tags = (entry.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('');
      var origin = originOf(entry);
      var originMeta = ORIGINS.filter(function (o) { return o.key === origin; })[0];
      var html =
        '<div class="detail-head"><div>' +
          '<p class="eyebrow">' + esc(catLabel(entry.category)) + ' · N × M Interpretation</p>' +
          '<h2 class="detail-name">' + esc(entry.name) + '</h2>' +
          (entry.en ? '<p class="detail-en en">' + esc(entry.en) + '</p>' : '') +
          '<div class="detail-meta"><span class="' + originBadgeClass(origin) + '">' + esc(originLabel(origin)) + '</span>' +
            '<span class="tag">' + esc(typeLabel(entry.type)) + '</span>' +
            '<span class="tag">' + esc(catLabel(entry.category)) + '</span>' +
            (entry.date ? '<span class="tag">收录于 ' + esc(entry.date) + '</span>' : '') +
          '</div>' +
        '</div></div>' +
        '<div class="detail-body"><div class="detail-modal-grid">' +
          '<div>' +
            (originMeta ? '<div class="origin-note"><span class="' + originBadgeClass(origin) + '">' + esc(originMeta.label) + '</span><span>' + esc(originMeta.desc) + '</span></div>' : '') +
            '<div class="detail-section"><h2>Meaning · 中文解释</h2><p>' + esc(entry.meaning) + '</p></div>' +
            '<div class="detail-section"><h2>Fun Note · 趣味说明</h2><div class="detail-note">' + esc(entry.fun || '') + '</div>' +
              (entry.verified === false ? '<div class="disclaimer">注：本条为创意解释，英文表述并非公认的标准缩写或通用说法。</div>' : '') +
            '</div>' +
            (tags ? '<div class="detail-section"><h2>Tags · 标签</h2><div class="card-foot" style="margin-top:0">' + tags + '</div></div>' : '') +
            '<div class="detail-actions"><button class="btn btn-accent" type="button" data-modal-copy>复制词条</button></div>' +
          '</div>' +
          '<aside class="detail-aside"><h2>Related · 相关词条</h2><div class="related-list">' +
            (related.map(function (e) { return '<a class="related-item" href="#' + esc(e.id) + '"><span>' + esc(e.name) + '</span><span class="text-muted">' + esc(catLabel(e.category)) + ' →</span></a>'; }).join('') || '<p class="text-muted">暂无相关词条。</p>') +
          '</div></aside>' +
        '</div></div>';
      body.innerHTML = html;
      var copyBtn = $('[data-modal-copy]', body);
      copyBtn && copyBtn.addEventListener('click', function () {
        copyText(entry.name + (entry.en ? ' (' + entry.en + ')' : '') + '：' + entry.meaning + '\n' + SITE.url + '/interpretations/#' + entry.id, '已复制词条与链接');
      });
    }

    function open(id, pushHash) {
      var entry = findEntry(id);
      if (!entry) { close(); return; }
      currentId = id;
      render(entry);
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (pushHash && location.hash !== '#' + id) location.hash = id;
    }
    function close() {
      modal.hidden = true;
      currentId = null;
      document.body.style.overflow = '';
    }

    function sync() {
      var id = decodeURIComponent((location.hash || '').replace(/^#/, ''));
      if (id) open(id, false);
      else close();
    }

    $$('[data-modal-close]', modal).forEach(function (el) { el.addEventListener('click', function () {
      if (location.hash) { history.pushState('', document.title, location.pathname + location.search); }
      close();
    }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) {
        if (location.hash) history.pushState('', document.title, location.pathname + location.search);
        close();
      }
    });
    window.addEventListener('hashchange', sync);
    sync();
  })();

  /* ---------- 脑洞组合 / 灵感实验室 ---------- */
  (function () {
    function ideaCard(item, i) {
      return '<article class="card reveal">' +
        '<div class="card-top"><span class="card-index">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="text-muted en" style="font-size:12px">' + esc(item.en) + '</span></div>' +
        '<h3 class="card-name" style="margin-top:20px">' + esc(item.title) + '</h3>' +
        '<p class="card-meaning">' + esc(item.text) + '</p>' +
        '<div class="card-foot">' + (item.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div></article>';
    }
    var ideaBox = $('[data-ideas]');
    if (ideaBox) ideaBox.innerHTML = IDEAS.map(ideaCard).join('');
    var previewBox = $('[data-ideas-preview]');
    if (previewBox) previewBox.innerHTML = IDEAS.slice(0, 2).map(ideaCard).join('');
    var labBox = $('[data-lab]');
    if (labBox) {
      labBox.innerHTML = LAB.map(function (item) {
        return '<article class="lab-item reveal"><div class="lab-formula">' + esc(item.formula) + '</div>' +
          '<h3>' + esc(item.title) + '</h3><p>' + esc(item.text) + '</p></article>';
      }).join('');
    }
  })();

  /* ---------- NM 的一天：时间线 ---------- */
  (function () {
    var box = $('[data-day-timeline]');
    if (!box || !DAY.length) return;
    box.innerHTML = DAY.map(function (item) {
      var entry = ENTRIES.filter(function (e) { return e.name === item.name; })[0];
      var link = entry && entry.id
        ? '<a href="' + url('interpretations/#' + entry.id) + '" class="day-name">' + esc(item.name) + '</a>'
        : '<span class="day-name">' + esc(item.name) + '</span>';
      return '<div class="day-item">' +
        '<span class="day-time day-time-' + esc(item.tone) + '">' + esc(item.time) + '</span>' +
        '<div class="day-content">' + link + '<p>' + esc(item.text) + '</p></div>' +
        '</div>';
    }).join('');
  })();

  /* ---------- 滚动淡入 ---------- */
  function observeReveal(root) {
    var targets = $$('.reveal', root || document).filter(function (el) { return !el.classList.contains('is-visible'); });
    if (!targets.length) return;
    if (!('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      targets.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    if (!window.__nmObserver) {
      window.__nmObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          window.__nmObserver.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: .05 });
    }
    targets.forEach(function (el) { window.__nmObserver.observe(el); });
  }
  observeReveal();

  /* ---------- 解读词条浮动背景 ---------- */
  (function () {
    var layer = $('.interpretation-bg');
    if (!layer || !ENTRIES.length) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var mobile = window.matchMedia && window.matchMedia('(max-width: 720px)').matches;
    var count = mobile ? 7 : 14;
    var pool = ENTRIES.slice();
    var frag = document.createDocumentFragment();

    function rand(min, max) { return min + Math.random() * (max - min); }

    for (var i = 0; i < count; i++) {
      var entry = pool[Math.floor(Math.random() * pool.length)];
      var el = document.createElement('div');
      el.className = 'bg-entry';
      var name = document.createElement('span');
      name.textContent = entry.name;
      el.appendChild(name);
      if (entry.en) {
        var en = document.createElement('span');
        en.className = 'bg-en';
        en.textContent = entry.en;
        el.appendChild(en);
      }
      var size = rand(mobile ? 20 : 26, mobile ? 48 : 74);
      el.style.left = rand(-5, 88) + '%';
      el.style.top = rand(2, 92) + '%';
      el.style.fontSize = size + 'px';
      el.style.setProperty('--peak', rand(.025, .07).toFixed(3));
      el.style.setProperty('--drift', rand(-70, 70).toFixed(0) + 'px');
      el.style.animationName = 'bgFloat';
      el.style.animationDuration = rand(16, 34).toFixed(1) + 's';
      el.style.animationTimingFunction = 'ease-in-out';
      el.style.animationIterationCount = 'infinite';
      el.style.animationDelay = (-rand(0, 30)).toFixed(1) + 's';
      frag.appendChild(el);
    }
    layer.appendChild(frag);

    // 缓慢轮换词条，让背景保持“随机浮现”的变化
    setInterval(function () {
      var nodes = $$('.bg-entry', layer);
      if (!nodes.length) return;
      var node = nodes[Math.floor(Math.random() * nodes.length)];
      var entry = pool[Math.floor(Math.random() * pool.length)];
      var nameEl = node.firstChild;
      if (nameEl) nameEl.textContent = entry.name;
      var enEl = node.querySelector('.bg-en');
      if (entry.en) {
        if (!enEl) {
          enEl = document.createElement('span');
          enEl.className = 'bg-en';
          node.appendChild(enEl);
        }
        enEl.textContent = entry.en;
      } else if (enEl) {
        enEl.remove();
      }
    }, 6000);
  })();
})();
