/* CP LAB / 页面交互 */
(function (global) {
  'use strict';

  const D = global.CP_DATA;
  const E = global.CP_ENGINE;
  const C = global.CP_COMMON;
  const P = global.CP_POSTER;

  function el(id) { return document.getElementById(id); }
  function esc(value) { return C.esc(value); }

  function goResult(a, b) {
    global.location.href = E.resultUrl(E.generate(a, b) || { a: a, b: b });
  }

  function navigate(url) { global.location.href = url; }

  function renderMini(container, result) {
    if (!container || !result) return;
    container.innerHTML =
      '<span class="mini-code">' + esc(result.code) + '</span>' +
      '<strong>' + esc(result.name) + '</strong>' +
      '<span class="mini-pair">' + esc(result.a) + ' × ' + esc(result.b) + '</span>' +
      '<span class="mini-index">' + esc(result.index) + '%</span>' +
      '<div class="mini-tags">' + result.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>';
    container.classList.add('is-ready');
  }

  /* ---------------- 首页 ---------------- */

  function initHome() {
    let current = null;
    let lastKey = '';

    function randomize() {
      let pair = E.randomObjects(2);
      let guard = 0;
      while (E.pairKey(pair[0], pair[1]) === lastKey && guard < 12) {
        pair = E.randomObjects(2);
        guard += 1;
      }
      current = E.generate(pair[0], pair[1]);
      lastKey = current.key;

      el('home-slot-a').textContent = current.a;
      el('home-slot-b').textContent = current.b;
      el('home-result-relation').textContent = current.relation;
      el('home-result-name').textContent = current.name;
      el('home-result-index').textContent = String(current.index);
      el('home-result-setup').textContent = current.setup;
      el('home-result-tags').innerHTML = current.tags.map(function (t) {
        return '<span class="tag">' + esc(t) + '</span>';
      }).join('');

      el('home-result').hidden = false;
      renderMini(el('home-log'), current);

      const url = global.location.pathname.replace(/[^/]*$/, '') + E.resultUrl(current);
      const btnOpen = el('home-open');
      const btnCopy = el('home-copy');
      btnOpen.href = url;
      btnCopy.setAttribute('data-copy-text', E.shareText(current));
    }

    const randomBtn = el('home-random');
    if (randomBtn) randomBtn.addEventListener('click', randomize);

    const againBtn = el('home-again');
    if (againBtn) againBtn.addEventListener('click', randomize);

    const copyBtn = el('home-copy');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      if (!current) { C.toast('请先随机配一次'); return; }
      C.copyText(E.shareText(current)).then(function (ok) {
        C.toast(ok ? '已复制实验结果' : '复制失败，请手动选择文本');
      });
    });

    const posterBtn = el('home-poster');
    if (posterBtn) posterBtn.addEventListener('click', function () {
      if (!current) { C.toast('请先随机配一次'); return; }
      P.download(current);
      C.toast('海报已生成');
    });

    const hot = D.RANKS[0];
    const hotList = el('home-hot-list');
    if (hotList) {
      hotList.innerHTML = hot.items.slice(0, 4).map(function (item, i) {
        const r = E.generate(item.a, item.b);
        return '<a class="hot-row" href="' + esc(E.resultUrl(r)) + '">' +
          '<span class="hot-no">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="hot-pair">' + esc(r.a) + ' × ' + esc(r.b) + '</span>' +
          '<span class="hot-name">' + esc(r.name) + '</span>' +
          '<span class="hot-index">' + esc(r.index) + '%</span>' +
          '</a>';
      }).join('');
    }

    const strip = el('home-lexicon-strip');
    if (strip) {
      strip.innerHTML = D.LEXICON.slice(0, 8).map(function (item) {
        return '<a href="lexicon.html#' + encodeURIComponent(item.term) + '">' + esc(item.term) + '<i>/</i>' + esc(item.en) + '</a>';
      }).join('');
    }

    renderMini(el('home-log'), E.generate('咖啡', '代码'));
    current = E.generate('咖啡', '代码');
    lastKey = current.key;
  }

  /* ---------------- 实验台 ---------------- */

  function initLab() {
    const inputA = el('lab-a');
    const inputB = el('lab-b');
    const errorBox = el('lab-error');
    let activeSlot = 'a';
    let lastCategory = '全部';

    function setSlot(slot) {
      activeSlot = slot;
      const buttons = document.querySelectorAll('[data-slot]');
      for (let i = 0; i < buttons.length; i += 1) {
        buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-slot') === slot ? 'true' : 'false');
      }
      inputA.closest('.slot').classList.toggle('is-active', slot === 'a');
      inputB.closest('.slot').classList.toggle('is-active', slot === 'b');
    }

    function renderChips() {
      const box = el('lab-chips');
      const list = D.OBJECTS.filter(function (obj) {
        return lastCategory === '全部' || obj.cat === lastCategory;
      });
      box.innerHTML = list.map(function (obj) {
        return '<button type="button" class="chip" data-object="' + esc(obj.name) + '">' +
          '<span class="chip-mark">' + esc(obj.name.slice(0, 2)) + '</span>' +
          '<span>' + esc(obj.name) + '</span></button>';
      }).join('');
    }

    function validate() {
      const a = E.norm(inputA.value);
      const b = E.norm(inputB.value);
      if (!a || !b) {
        errorBox.textContent = '对象 A 与对象 B 都不能为空。';
        return null;
      }
      if (a.length > 20 || b.length > 20) {
        errorBox.textContent = '每个对象名称请控制在 20 个字符以内。';
        return null;
      }
      if (a === b) {
        errorBox.textContent = '两个对象相同，实验装置拒绝自我配对。';
        return null;
      }
      errorBox.textContent = '';
      return { a: a, b: b };
    }

    function preview() {
      const values = validate();
      const box = el('lab-preview');
      if (!values) { box.innerHTML = '<span class="preview-idle">等待两个对象进入交换台…</span>'; return; }
      const r = E.generate(values.a, values.b);
      box.innerHTML = '<span class="mini-code">' + esc(r.code) + '</span><strong>' + esc(r.name) + '</strong>' +
        '<span class="mini-pair">' + esc(r.a) + ' × ' + esc(r.b) + '</span><span class="mini-index">' + esc(r.index) + '%</span>';
    }

    renderChips();
    setSlot('a');

    document.addEventListener('click', function (e) {
      const cat = e.target.closest('[data-cat]');
      if (cat) {
        lastCategory = cat.getAttribute('data-cat');
        const buttons = document.querySelectorAll('[data-cat]');
        for (let i = 0; i < buttons.length; i += 1) {
          buttons[i].setAttribute('aria-pressed', buttons[i] === cat ? 'true' : 'false');
        }
        renderChips();
        return;
      }
      const slot = e.target.closest('[data-slot]');
      if (slot) { setSlot(slot.getAttribute('data-slot')); return; }
      const chip = e.target.closest('[data-object]');
      if (chip) {
        const name = chip.getAttribute('data-object');
        if (activeSlot === 'a') inputA.value = name; else inputB.value = name;
        setSlot(activeSlot === 'a' ? 'b' : 'a');
        preview();
      }
    });

    inputA.addEventListener('input', preview);
    inputB.addEventListener('input', preview);

    const swap = el('lab-swap');
    if (swap) swap.addEventListener('click', function () {
      const a = inputA.value;
      inputA.value = inputB.value;
      inputB.value = a;
      preview();
    });

    const randomLab = el('lab-random');
    if (randomLab) randomLab.addEventListener('click', function () {
      const pair = E.randomObjects(2);
      inputA.value = pair[0];
      inputB.value = pair[1];
      preview();
    });

    const generate = el('lab-generate');
    if (generate) generate.addEventListener('click', function () {
      const values = validate();
      if (values) goResult(values.a, values.b);
    });

    preview();
  }

  /* ---------------- 结果页 ---------------- */

  function initResult() {
    const params = new URLSearchParams(global.location.search);
    const a = E.norm(params.get('a'));
    const b = E.norm(params.get('b'));
    const result = E.generate(a, b);

    if (!result) {
      el('result-empty').hidden = false;
      el('result-body').hidden = true;
      return;
    }

    el('result-empty').hidden = true;
    el('result-body').hidden = false;

    const copyBtn = el('result-copy');
    const shareBtn = el('result-share');
    const posterBtn = el('result-poster');
    const variantBtn = el('result-variant-btn');
    const requestedVariant = Math.min(3, Math.max(0, Number(params.get('v')) || 0));
    let variantIndex = requestedVariant;
    let currentResult = requestedVariant ? E.variant(result, requestedVariant) : result;

    function renderCurrent() {
      const r = currentResult;
      el('result-code').textContent = r.code;
      el('result-a').textContent = r.a;
      el('result-b').textContent = r.b;
      el('result-ca').textContent = r.ca;
      el('result-cb').textContent = r.cb;
      el('result-name').textContent = r.name;
      el('result-relation').textContent = r.relation;
      el('result-index').textContent = String(r.index);
      el('result-bar').style.width = r.index + '%';
      el('result-setup').textContent = r.setup;
      el('result-advantage').textContent = r.advantage;
      el('result-conflict').textContent = r.conflict;
      el('result-story').textContent = r.story;
      el('result-note').textContent = r.notice;
      el('result-tags').innerHTML = r.tags.map(function (t) {
        return '<span class="tag">' + esc(t) + '</span>';
      }).join('');
      el('result-variant').textContent = r.variant
        ? '平行宇宙 ' + String(r.variant).padStart(2, '0') + ' / 03'
        : '原始档案 / 01';
      const text = E.shareText(r);
      copyBtn.setAttribute('data-copy-text', text);
      shareBtn.setAttribute('data-share-text', text);
    }

    function applyVariant() {
      variantIndex = (variantIndex + 1) % 4;
      currentResult = variantIndex === 0 ? result : E.variant(result, variantIndex);
      renderCurrent();
      const url = global.location.pathname.replace(/[^/]*$/, '') + E.resultUrl(currentResult);
      global.history.replaceState(null, '', url);
      C.toast(variantIndex === 0 ? '已回到原始档案' : '已切换到平行宇宙 ' + String(variantIndex).padStart(2, '0'));
    }

    renderCurrent();

    copyBtn.addEventListener('click', function () {
      C.copyText(this.getAttribute('data-copy-text') || '').then(function (ok) {
        C.toast(ok ? '已复制完整报告' : '复制失败，请手动选择文本');
      });
    });

    shareBtn.addEventListener('click', function () {
      C.share(this.getAttribute('data-share-text') || '', global.location.href);
    });

    posterBtn.addEventListener('click', function () {
      P.download(currentResult);
      C.toast('海报已生成');
    });

    if (variantBtn) variantBtn.addEventListener('click', applyVariant);

    el('result-again').addEventListener('click', function () {
      const pair = E.randomObjects(2);
      goResult(pair[0], pair[1]);
    });
  }

  /* ---------------- 文化词典 ---------------- */

  function initLexicon() {
    const search = el('lexicon-search');
    const list = el('lexicon-list');
    const count = el('lexicon-count');
    if (!list) return;

    function render(keyword) {
      const q = (keyword || '').trim().toLowerCase();
      const items = D.LEXICON.filter(function (item) {
        if (!q) return true;
        return [item.term, item.en, item.meaning, item.scene, item.example]
          .join(' ').toLowerCase().indexOf(q) !== -1;
      });
      count.textContent = String(items.length).padStart(2, '0') + ' / ' + String(D.LEXICON.length).padStart(2, '0');
      if (items.length === 0) {
        list.innerHTML = '<p class="empty-state">没有找到相关词条。换个词试试，比如「拉郎」。</p>';
        return;
      }
      list.innerHTML = items.map(function (item, i) {
        return '<article class="lex-item" data-term="' + esc(item.term) + '">' +
          '<button type="button" class="lex-head" aria-expanded="false">' +
          '<span class="lex-no">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="lex-term">' + esc(item.term) + '</span>' +
          '<span class="lex-en">' + esc(item.en) + '</span>' +
          '<span class="lex-arrow">↗</span></button>' +
          '<div class="lex-detail" hidden>' +
          '<p><b>含义</b>' + esc(item.meaning) + '</p>' +
          '<p><b>场景</b>' + esc(item.scene) + '</p>' +
          '<p><b>例子</b>' + esc(item.example) + '</p>' +
          '</div></article>';
      }).join('');
    }

    list.addEventListener('click', function (e) {
      const head = e.target.closest('.lex-head');
      if (!head) return;
      const item = head.closest('.lex-item');
      const detail = item.querySelector('.lex-detail');
      const open = detail.hidden;
      detail.hidden = !open;
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
      item.classList.toggle('is-open', open);
    });

    search.addEventListener('input', function () { render(this.value); });
    render('');

    const hash = decodeURIComponent(global.location.hash.slice(1));
    if (hash) {
      const target = list.querySelector('[data-term="' + hash.replace(/"/g, '') + '"]');
      if (target) {
        target.querySelector('.lex-head').click();
        target.scrollIntoView({ block: 'center' });
      }
    }
  }

  /* ---------------- 排行榜 ---------------- */

  function initRank() {
    const box = el('rank-groups');
    if (!box) return;
    box.innerHTML = D.RANKS.map(function (group) {
      const rows = group.items.map(function (item, i) {
        const r = E.generate(item.a, item.b);
        return '<a class="rank-row" href="' + esc(E.resultUrl(r)) + '">' +
          '<span class="rank-no">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="rank-name">' + esc(r.name) + '</span>' +
          '<span class="rank-pair">' + esc(r.a) + ' × ' + esc(r.b) + '</span>' +
          '<span class="rank-note">' + esc(item.note) + '</span>' +
          '<span class="rank-index">' + esc(r.index) + '%</span>' +
          '</a>';
      }).join('');
      return '<section class="rank-group" id="rank-' + esc(group.key) + '">' +
        '<header><h2>' + esc(group.title) + '</h2><span>' + esc(group.caption) + '</span></header>' +
        '<p class="rank-disclaimer">' + esc(group.note) + '</p>' +
        '<div class="rank-rows">' + rows + '</div></section>';
    }).join('');
  }

  function init() {
    const page = document.body.getAttribute('data-page');
    if (page === 'home') initHome();
    if (page === 'lab') initLab();
    if (page === 'result') initResult();
    if (page === 'lexicon') initLexicon();
    if (page === 'rank') initRank();
  }

  global.CP_APP = { init: init };
})(window);
