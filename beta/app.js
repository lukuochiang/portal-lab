/* BETA. — 渲染与交互，零依赖 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var SITE = window.BETA_SITE || {};
  var STATUSES = window.BETA_STATUSES || [];
  var DATA = (window.BETA_DATA || []).slice();
  var statusMap = {};
  STATUSES.forEach(function (s) { statusMap[s.key] = s; });

  var state = { search: '', status: 'all', category: 'all', sort: 'new' };

  /* ---------- theme ---------- */
  var THEME_KEY = 'beta.theme';
  var LABELS = { system: '系统', light: '日间', dark: '夜间' };
  var order = ['system', 'light', 'dark'];
  function stored() { try { return localStorage.getItem(THEME_KEY) || 'system'; } catch (e) { return 'system'; } }
  function apply(choice) {
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var mode = choice === 'system' ? (dark ? 'dark' : 'light') : choice;
    var r = document.documentElement;
    r.setAttribute('data-theme', mode);
    r.setAttribute('data-theme-choice', choice);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#0e1218' : '#f7f9fc');
    $('themeLabel').textContent = LABELS[choice];
    $('themeToggle').setAttribute('aria-label', '当前主题：' + LABELS[choice] + '，点击切换');
  }
  apply(stored());
  $('themeToggle').addEventListener('click', function () {
    var next = order[(order.indexOf(stored()) + 1) % order.length];
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    apply(next);
  });
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').addEventListener) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
      if (stored() === 'system') apply('system');
    });
  }

  /* ---------- shared chrome ---------- */
  $('year').textContent = new Date().getFullYear();
  var host = window.location.hostname || 'beta.fs.kg';
  $('footerHost').textContent = host;
  $('panelHost').textContent = host + ' / builds';
  var mail = SITE.email || 'lukc@v.cd';
  ['feedbackBtn', 'footerMail'].forEach(function (id) {
    var a = $(id); if (a) a.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('BETA 反馈');
  });

  var menu = $('menuToggle'), nav = $('nav');
  menu.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '收起菜单' : '展开菜单');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- static sections ---------- */
  $('processList').innerHTML = STATUSES.map(function (s, i) {
    return '<li><span class="flow-n">0' + (i + 1) + '</span>' +
      '<span class="flow-label">' + esc(s.label) + '</span>' +
      '<span class="flow-note">' + esc(s.note) + '</span>' +
      '<span class="flow-desc">' + esc(s.desc) + '</span></li>';
  }).join('');

  /* ---------- stats + build panel ---------- */
  $('statTotal').textContent = DATA.length;
  $('statOpen').textContent = DATA.filter(function (d) { return d.status === 'open'; }).length;
  $('statSoon').textContent = DATA.filter(function (d) { return d.status === 'soon'; }).length;
  $('panelCount').textContent = DATA.length + ' BUILDS';
  $('buildList').innerHTML = DATA.slice().sort(function (a, b) {
    return String(b.since).localeCompare(String(a.since));
  }).slice(0, 5).map(function (d) {
    var st = statusMap[d.status] || { label: d.status };
    return '<li><div class="panel-row"><span class="panel-id">' + esc(d.id) + '</span>' +
      '<span class="panel-name"><b>' + esc(d.name) + '</b><small>' + esc(st.label) + ' · ' + esc(d.since) + '</small></span>' +
      '<span class="panel-ver">' + esc(d.version) + '</span></div>' +
      '<div class="mini-bar" aria-label="完成度 ' + esc(d.progress) + '%"><i style="width:' + Math.max(0, Math.min(100, Number(d.progress) || 0)) + '%"></i></div></li>';
  }).join('');

  /* ---------- filters ---------- */
  function chip(value, text, group, current) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (value === current ? ' is-active' : '');
    b.textContent = text;
    b.dataset.value = value;
    b.addEventListener('click', function () {
      state[group] = value;
      Array.prototype.forEach.call(b.parentNode.querySelectorAll('.chip'), function (c) { c.classList.toggle('is-active', c === b); });
      render();
    });
    return b;
  }
  var statusBox = $('statusFilters'), catBox = $('categoryFilters');
  statusBox.appendChild(chip('all', '全部状态', 'status', state.status));
  STATUSES.forEach(function (s) { statusBox.appendChild(chip(s.key, s.label, 'status', state.status)); });
  var cats = [];
  DATA.forEach(function (d) { if (cats.indexOf(d.category) < 0) cats.push(d.category); });
  catBox.appendChild(chip('all', '全部分类', 'category', state.category));
  cats.forEach(function (c) { catBox.appendChild(chip(c, c, 'category', state.category)); });

  $('search').addEventListener('input', function (e) { state.search = e.target.value; render(); });
  $('sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  $('reset').addEventListener('click', function () {
    state = { search: '', status: 'all', category: 'all', sort: 'new' };
    $('search').value = ''; $('sort').value = 'new';
    Array.prototype.forEach.call(document.querySelectorAll('.chip'), function (c) { c.classList.toggle('is-active', c.dataset.value === 'all'); });
    render();
  });

  /* ---------- render ---------- */
  function visible() {
    var q = state.search.trim().toLowerCase();
    var list = DATA.filter(function (d) {
      if (state.status !== 'all' && d.status !== state.status) return false;
      if (state.category !== 'all' && d.category !== state.category) return false;
      if (!q) return true;
      return [d.id, d.name, d.en, d.version, d.summary, d.detail, d.category, (d.tags || []).join(' ')]
        .join(' ').toLowerCase().indexOf(q) >= 0;
    });
    if (state.sort === 'progress') list.sort(function (a, b) { return (b.progress || 0) - (a.progress || 0); });
    else if (state.sort === 'name') list.sort(function (a, b) { return String(a.name).localeCompare(String(b.name), 'zh-CN'); });
    else list.sort(function (a, b) { return (b.order || 0) - (a.order || 0); });
    return list;
  }

  function card(d) {
    var st = statusMap[d.status] || { label: d.status };
    var el = document.createElement('article');
    el.className = 'card reveal';
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', '查看项目：' + d.name);
    el.dataset.id = d.id;
    el.innerHTML =
      '<div class="card-top"><span class="card-id">' + esc(d.id) + ' · ' + esc(d.version) + '</span>' +
      '<span class="pill pill-' + esc(d.status) + '">' + esc(st.label) + '</span></div>' +
      '<h3>' + esc(d.name) + '</h3>' +
      '<p class="card-en">' + esc(d.en || '') + '</p>' +
      '<p class="card-pitch">' + esc(d.summary) + '</p>' +
      '<div class="card-prog"><div class="progress-head"><span>BUILD ' + esc(d.progress) + '%</span><span>' + esc(d.category) + '</span></div>' +
      '<div class="progress"><i style="width:' + Math.max(0, Math.min(100, Number(d.progress) || 0)) + '%"></i></div></div>' +
      '<div class="card-tags">' + (d.tags || []).map(function (t) { return '<span class="tag">#' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="card-foot"><span>' + esc(d.platforms ? d.platforms.join(' / ') : '') + ' · ' + esc(d.since) + '</span>' +
      '<span class="card-arrow" aria-hidden="true">↗</span></div>';
    el.addEventListener('click', function () { openDetail(d); });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(d); } });
    return el;
  }

  function render() {
    var list = visible();
    var grid = $('grid');
    grid.innerHTML = '';
    list.forEach(function (d) { grid.appendChild(card(d)); });
    $('empty').hidden = list.length > 0;
    $('resultCount').textContent = list.length + (list.length === 1 ? ' PROJECT' : ' PROJECTS') + ' / ' + DATA.length;
    observe();
  }

  /* ---------- detail ---------- */
  var dialog = $('detail');
  function openDetail(d) {
    var st = statusMap[d.status] || { label: d.status };
    $('detailId').textContent = d.id + ' · ' + d.category;
    $('detailTitle').textContent = d.name;
    $('detailVersion').textContent = d.version;
    $('detailStatus').textContent = st.label + ' · 自 ' + d.since;
    $('detailProgressText').textContent = d.progress + '%';
    $('detailProgress').style.width = Math.max(0, Math.min(100, Number(d.progress) || 0)) + '%';
    $('detailText').textContent = d.detail || d.summary;
    $('detailChanges').innerHTML = (d.changelog || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
    $('detailTags').innerHTML = (d.tags || []).map(function (t) { return '<span class="tag">#' + esc(t) + '</span>'; }).join('');
    $('detailMeta').textContent = (d.platforms || []).join(' · ');
    var pv = $('detailPreview');
    if (d.preview) { pv.href = d.preview; pv.hidden = false; } else { pv.hidden = true; }
    $('detailMail').href = 'mailto:' + mail + '?subject=' + encodeURIComponent('BETA 反馈：' + d.name + ' ' + d.version);
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  }
  $('detailClose').addEventListener('click', function () { dialog.close ? dialog.close() : dialog.removeAttribute('open'); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close ? dialog.close() : dialog.removeAttribute('open'); });

  /* ---------- reveal ---------- */
  var io = window.IntersectionObserver ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .08 }) : null;
  function observe() {
    Array.prototype.forEach.call(document.querySelectorAll('.reveal:not(.in)'), function (n) {
      if (io) io.observe(n); else n.classList.add('in');
    });
  }

  render();
})();
