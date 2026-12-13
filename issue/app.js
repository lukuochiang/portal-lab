/* ISSUE. — 渲染与交互，零依赖 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var SITE = window.ISSUE_SITE || {};
  var TYPES = window.ISSUE_TYPES || [];
  var STATES = window.ISSUE_STATES || [];
  var PRIOS = window.ISSUE_PRIORITIES || [];
  var DATA = (window.ISSUE_DATA || []).slice();
  var typeMap = {}, stateMap = {}, prioMap = {};
  TYPES.forEach(function (t) { typeMap[t.key] = t; });
  STATES.forEach(function (s) { stateMap[s.key] = s; });
  PRIOS.forEach(function (p) { prioMap[p.key] = p; });

  var state = { search: '', type: 'all', status: 'all', priority: 'all', sort: 'updated' };

  /* ---------- theme ---------- */
  var THEME_KEY = 'issue.theme';
  var LABELS = { system: 'System', light: 'Light', dark: 'Dark' };
  var order = ['system', 'light', 'dark'];
  function stored() { try { return localStorage.getItem(THEME_KEY) || 'system'; } catch (e) { return 'system'; } }
  function apply(choice) {
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var mode = choice === 'system' ? (dark ? 'dark' : 'light') : choice;
    var r = document.documentElement;
    r.setAttribute('data-theme', mode);
    r.setAttribute('data-theme-choice', choice);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#131014' : '#fcf9f9');
    $('themeLabel').textContent = LABELS[choice];
    $('themeToggle').setAttribute('aria-label', 'Theme: ' + LABELS[choice] + '. Click to change.');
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

  /* ---------- chrome ---------- */
  var host = window.location.hostname || 'issue.fs.kg';
  $('footerHost').textContent = host;
  $('panelHost').textContent = host + ' / board';
  var mail = SITE.email || 'lukc@v.cd';
  ['submitBtn', 'footerMail'].forEach(function (id) {
    var a = $(id); if (a) a.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('[Issue] ');
  });
  var aboutMail = document.querySelector('.about-note a');
  if (aboutMail) aboutMail.href = 'mailto:' + mail;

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
  $('typeList').innerHTML = TYPES.map(function (t, i) {
    return '<li><span class="flow-n">0' + (i + 1) + '</span>' +
      '<span class="flow-label">' + esc(t.label) + '</span>' +
      '<span class="flow-note">' + esc(t.note) + '</span>' +
      '<span class="flow-desc">' + esc(t.desc) + '</span></li>';
  }).join('');

  /* ---------- stats + recent ---------- */
  $('statTotal').textContent = DATA.length;
  $('statProgress').textContent = DATA.filter(function (d) { return d.status === 'progress'; }).length;
  $('statOpen').textContent = DATA.filter(function (d) { return d.status === 'open'; }).length;
  $('panelCount').textContent = DATA.length + ' TICKETS';
  $('recentList').innerHTML = DATA.slice().sort(function (a, b) {
    return String(b.updated).localeCompare(String(a.updated));
  }).slice(0, 5).map(function (d) {
    var st = stateMap[d.status] || { label: d.status };
    return '<li><span class="panel-id">' + esc(d.id) + '</span>' +
      '<span class="panel-name"><b>' + esc(d.title) + '</b><small>' + esc(d.target) + ' · ' + esc(d.updated) + '</small></span>' +
      '<span class="panel-stage pill st-' + esc(d.status) + '">' + esc(st.label) + '</span></li>';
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
  function fill(group, box, items, allLabel) {
    box.appendChild(chip('all', allLabel, group, state[group]));
    items.forEach(function (x) { box.appendChild(chip(x.key, x.label, group, state[group])); });
  }
  fill('type', $('typeFilters'), TYPES, '全部类型');
  fill('status', $('stateFilters'), STATES, '全部状态');
  fill('priority', $('priorityFilters'), PRIOS, '全部优先级');

  $('search').addEventListener('input', function (e) { state.search = e.target.value; render(); });
  $('sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  $('reset').addEventListener('click', function () {
    state = { search: '', type: 'all', status: 'all', priority: 'all', sort: 'updated' };
    $('search').value = ''; $('sort').value = 'updated';
    Array.prototype.forEach.call(document.querySelectorAll('.chip'), function (c) { c.classList.toggle('is-active', c.dataset.value === 'all'); });
    render();
  });

  /* ---------- render ---------- */
  function visible() {
    var q = state.search.trim().toLowerCase();
    var list = DATA.filter(function (d) {
      if (state.type !== 'all' && d.type !== state.type) return false;
      if (state.status !== 'all' && d.status !== state.status) return false;
      if (state.priority !== 'all' && d.priority !== state.priority) return false;
      if (!q) return true;
      return [d.id, d.title, d.en, d.summary, d.detail, d.target, (d.tags || []).join(' ')]
        .join(' ').toLowerCase().indexOf(q) >= 0;
    });
    var rank = { p0: 0, p1: 1, p2: 2, p3: 3 };
    if (state.sort === 'priority') list.sort(function (a, b) { return (rank[a.priority] || 9) - (rank[b.priority] || 9); });
    else if (state.sort === 'new') list.sort(function (a, b) { return String(b.opened).localeCompare(String(a.opened)); });
    else if (state.sort === 'title') list.sort(function (a, b) { return String(a.title).localeCompare(String(b.title), 'zh-CN'); });
    else list.sort(function (a, b) { return String(b.updated).localeCompare(String(a.updated)); });
    return list;
  }

  function card(d) {
    var t = typeMap[d.type] || { label: d.type };
    var st = stateMap[d.status] || { label: d.status };
    var pr = prioMap[d.priority] || { label: d.priority };
    var el = document.createElement('article');
    el.className = 'card reveal';
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', '查看问题：' + d.title);
    el.dataset.id = d.id;
    el.innerHTML =
      '<div class="card-top"><span class="card-id">' + esc(d.id) + '</span>' +
      '<span class="card-badges"><span class="pill st-' + esc(d.status) + '">' + esc(st.label) + '</span>' +
      '<span class="pill pri-' + esc(d.priority) + '">' + esc(pr.label) + '</span></span></div>' +
      '<h3>' + esc(d.title) + '</h3>' +
      '<p class="card-en">' + esc(t.label) + ' · ' + esc(d.en || '') + '</p>' +
      '<p class="card-pitch">' + esc(d.summary) + '</p>' +
      '<p class="card-target">站点 <b>' + esc(d.target) + '</b></p>' +
      '<div class="card-tags">' + (d.tags || []).map(function (x) { return '<span class="tag">#' + esc(x) + '</span>'; }).join('') + '</div>' +
      '<div class="card-foot"><span>更新 ' + esc(d.updated) + '</span><span class="card-arrow" aria-hidden="true">↗</span></div>';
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
    $('resultCount').textContent = list.length + (list.length === 1 ? ' TICKET' : ' TICKETS') + ' / ' + DATA.length;
    observe();
  }

  /* ---------- detail ---------- */
  var dialog = $('detail');
  function openDetail(d) {
    var t = typeMap[d.type] || { label: d.type };
    var st = stateMap[d.status] || { label: d.status };
    var pr = prioMap[d.priority] || { label: d.priority };
    $('detailId').textContent = d.id + ' · ' + t.label;
    $('detailTitle').textContent = d.title;
    $('detailEn').textContent = d.en || '';
    $('detailBadges').innerHTML =
      '<span class="pill st-' + esc(d.status) + '">' + esc(st.label) + '</span>' +
      '<span class="pill pri-' + esc(d.priority) + '">' + esc(pr.label) + '</span>';
    $('detailText').textContent = d.detail || d.summary;
    var steps = d.steps || [];
    $('stepsBlock').hidden = steps.length === 0;
    $('detailSteps').innerHTML = steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    $('detailTags').innerHTML = (d.tags || []).map(function (x) { return '<span class="tag">#' + esc(x) + '</span>'; }).join('');
    $('detailMeta').textContent = d.target + ' · 提出 ' + d.opened + ' · 更新 ' + d.updated;
    $('detailMail').href = 'mailto:' + mail + '?subject=' + encodeURIComponent('[Issue] ' + d.id + ' ' + d.title);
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
