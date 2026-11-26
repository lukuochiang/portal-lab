/* CP LAB / 默契测试与人格测试 */
(function (global) {
  'use strict';

  const D = global.CP_DATA;
  const C = global.CP_COMMON;

  function el(id) { return document.getElementById(id); }
  function show(node) { if (node) node.hidden = false; }
  function hide(node) { if (node) node.hidden = true; }

  function answerParam(arr) {
    return arr.map(function (n) { return Number(n) || 0; }).join('');
  }

  function parseAnswers(value, length) {
    if (!value || !/^[0-9]+$/.test(value)) return null;
    const arr = value.split('').map(Number).slice(0, length);
    if (arr.length !== length || arr.some(function (n) { return n > 3; })) return null;
    return arr;
  }

  /* ---------------- 默契测试 ---------------- */

  const tacit = {
    nameA: '', nameB: '', answersA: [], answersB: [], who: 'a', index: 0,
    start: function () {
      this.nameA = (el('tacit-name-a').value || '用户 A').trim().slice(0, 16);
      this.nameB = (el('tacit-name-b').value || '用户 B').trim().slice(0, 16);
      this.answersA = [];
      this.answersB = [];
      this.who = 'a';
      this.index = 0;
      hide(el('tacit-start'));
      hide(el('tacit-report'));
      show(el('tacit-quiz'));
      this.render();
    },
    render: function () {
      const q = D.TACIT_QUESTIONS[this.index];
      const whoLabel = this.who === 'a' ? this.nameA : this.nameB;
      const badge = el('tacit-badge');
      const progress = el('tacit-progress');
      const title = el('tacit-who');
      const question = el('tacit-question');
      const options = el('tacit-options');
      if (badge) badge.textContent = this.who === 'a' ? '通道 01 / 用户 A' : '通道 02 / 用户 B';
      if (progress) progress.textContent = String(this.index + 1).padStart(2, '0') + ' / ' + String(D.TACIT_QUESTIONS.length).padStart(2, '0');
      if (title) title.textContent = whoLabel + '，请回答';
      if (question) question.textContent = q.q;
      if (options) {
        options.innerHTML = '';
        q.options.forEach(function (opt, i) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'option-btn';
          btn.setAttribute('data-option', String(i));
          btn.innerHTML = '<span class="option-key">' + String.fromCharCode(65 + i) + '</span><span>' + C.esc(opt) + '</span>';
          options.appendChild(btn);
        });
      }
    },
    choose: function (index) {
      if (this.who === 'a') this.answersA[this.index] = index;
      else this.answersB[this.index] = index;

      if (this.index + 1 < D.TACIT_QUESTIONS.length) {
        this.index += 1;
        this.render();
      } else if (this.who === 'a') {
        this.who = 'b';
        this.index = 0;
        C.toast('通道 01 已记录，请交给 ' + this.nameB + ' 回答');
        this.render();
      } else {
        this.report();
      }
    },
    score: function (a, b) {
      let total = 0;
      let same = 0;
      const matches = [];
      const diffs = [];
      D.TACIT_QUESTIONS.forEach(function (q, i) {
        if (a[i] === b[i]) {
          total += 10;
          if (q.key) total += 5;
          same += 1;
          matches.push({ q: q.q, answer: q.options[a[i]] });
        } else {
          diffs.push({ q: q.q, a: q.options[a[i]], b: q.options[b[i]] });
        }
      });
      const max = D.TACIT_QUESTIONS.length * 10 + D.TACIT_QUESTIONS.filter(function (q) { return q.key; }).length * 5;
      const ratio = total / max;
      let label = '各自宇宙';
      let note = '答案分布很分散，更适合先聊聊彼此的世界观。';
      if (ratio >= 0.8) { label = '同频怪咖'; note = '你们在关键题上也站在同一侧，这种默契很稀有。'; }
      else if (ratio >= 0.6) { label = '互补拍档'; note = '大方向一致，细节上留有有趣的分歧空间。'; }
      else if (ratio >= 0.4) { label = '需要磨合'; note = '有几道题对上了，剩下的正好是聊天入口。'; }
      return { total: total, max: max, same: same, matches: matches, diffs: diffs, label: label, note: note };
    },
    url: function () {
      return 'tacit.html?a=' + encodeURIComponent(this.nameA) + '&b=' + encodeURIComponent(this.nameB) +
        '&aa=' + answerParam(this.answersA) + '&bb=' + answerParam(this.answersB);
    },
    report: function () {
      const s = this.score(this.answersA, this.answersB);
      hide(el('tacit-start'));
      hide(el('tacit-quiz'));
      show(el('tacit-report'));

      el('tacit-report-label').textContent = s.label;
      el('tacit-report-score').textContent = s.total + ' / ' + s.max;
      el('tacit-report-note').textContent = s.note;
      el('tacit-report-names').textContent = this.nameA + ' × ' + this.nameB;

      const sameBox = el('tacit-same');
      const diffBox = el('tacit-diff');
      sameBox.innerHTML = '';
      diffBox.innerHTML = '';
      if (s.matches.length === 0) sameBox.innerHTML = '<li>暂无完全一致的答案。</li>';
      s.matches.forEach(function (m) {
        const li = document.createElement('li');
        li.innerHTML = '<strong>' + C.esc(m.q) + '</strong><span>共同答案：' + C.esc(m.answer) + '</span>';
        sameBox.appendChild(li);
      });
      if (s.diffs.length === 0) diffBox.innerHTML = '<li>没有分歧，默契高到有点可疑。</li>';
      s.diffs.forEach(function (d) {
        const li = document.createElement('li');
        li.innerHTML = '<strong>' + C.esc(d.q) + '</strong><span>' + C.esc(tacit.nameA) + '：' + C.esc(d.a) + ' ／ ' + C.esc(tacit.nameB) + '：' + C.esc(d.b) + '</span>';
        diffBox.appendChild(li);
      });

      const url = global.location.pathname.replace(/[^/]*$/, '') + this.url();
      const text = '【CP LAB 默契报告】' + this.nameA + ' × ' + this.nameB + '\n' + s.label + ' ' + s.total + '/' + s.max + '\n' + s.note + '\n' + url;
      el('tacit-copy').setAttribute('data-copy-text', text);
      el('tacit-share').setAttribute('data-share-text', text);
      el('tacit-share').setAttribute('data-share-url', url);
    },
    load: function () {
      const params = new URLSearchParams(global.location.search);
      const a = parseAnswers(params.get('aa'), D.TACIT_QUESTIONS.length);
      const b = parseAnswers(params.get('bb'), D.TACIT_QUESTIONS.length);
      if (!a || !b) return false;
      this.nameA = (params.get('a') || '用户 A').slice(0, 16);
      this.nameB = (params.get('b') || '用户 B').slice(0, 16);
      this.answersA = a;
      this.answersB = b;
      this.report();
      return true;
    }
  };

  function initTacit() {
    if (!el('tacit-quiz')) return;
    const startBtn = el('tacit-start-btn');
    if (startBtn) startBtn.addEventListener('click', function () { tacit.start(); });

    el('tacit-options').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-option]');
      if (btn) tacit.choose(Number(btn.getAttribute('data-option')));
    });

    el('tacit-restart').addEventListener('click', function () {
      hide(el('tacit-report'));
      hide(el('tacit-quiz'));
      show(el('tacit-start'));
      global.history.replaceState(null, '', global.location.pathname.replace(/[^/]*$/, '') + 'tacit.html');
    });

    const shareBtn = el('tacit-share');
    if (shareBtn) shareBtn.addEventListener('click', function () {
      C.share(this.getAttribute('data-share-text') || '', this.getAttribute('data-share-url') || global.location.href);
    });

    const copyBtn = el('tacit-copy');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      C.copyText(this.getAttribute('data-copy-text') || '').then(function (ok) {
        C.toast(ok ? '已复制默契报告' : '复制失败，请手动选择文本');
      });
    });

    tacit.load();
  }

  /* ---------------- 人格测试 ---------------- */

  const persona = {
    answers: [],
    start: function () {
      this.answers = [];
      hide(el('persona-start'));
      hide(el('persona-report'));
      show(el('persona-quiz'));
      this.render();
    },
    render: function () {
      const q = D.PERSONA_QUESTIONS[this.answers.length];
      el('persona-progress').textContent = String(this.answers.length + 1).padStart(2, '0') + ' / ' + String(D.PERSONA_QUESTIONS.length).padStart(2, '0');
      el('persona-question').textContent = q.q;
      const box = el('persona-options');
      box.innerHTML = '';
      q.options.forEach(function (opt, i) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn option-btn--wide';
        btn.setAttribute('data-option', String(i));
        btn.innerHTML = '<span class="option-key">' + String.fromCharCode(65 + i) + '</span><span>' + C.esc(opt.label) + '</span>';
        box.appendChild(btn);
      });
    },
    choose: function (index) {
      this.answers.push(index);
      if (this.answers.length < D.PERSONA_QUESTIONS.length) {
        this.render();
      } else {
        this.report();
      }
    },
    evaluate: function (answers) {
      const counts = { A: 0, P: 0, D: 0, T: 0, R: 0, E: 0, C: 0, S: 0 };
      answers.forEach(function (choice, qi) {
        const dims = D.PERSONA_QUESTIONS[qi].options[choice].dims;
        Object.keys(dims).forEach(function (k) { counts[k] += dims[k]; });
      });
      const key = [
        counts.A >= counts.P ? 'A' : 'P',
        counts.D >= counts.T ? 'D' : 'T',
        counts.R >= counts.E ? 'R' : 'E',
        counts.C >= counts.S ? 'C' : 'S'
      ].join('');
      const type = D.PERSONA_TYPES[key] || D.PERSONA_TYPES.ADRC;
      return { key: key, type: type, counts: counts };
    },
    url: function () {
      return 'persona.html?p=' + answerParam(this.answers);
    },
    report: function () {
      const r = this.evaluate(this.answers);
      hide(el('persona-start'));
      hide(el('persona-quiz'));
      show(el('persona-report'));
      el('persona-type').textContent = r.type.name;
      el('persona-code').textContent = 'TYPE / ' + r.key;
      el('persona-desc').textContent = r.type.desc;
      el('persona-best').textContent = r.type.best;

      const traits = el('persona-traits');
      traits.innerHTML = '';
      r.type.traits.forEach(function (t) {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = t;
        traits.appendChild(span);
      });

      const dims = [
        ['主动性', r.counts.A, r.counts.P, '主动 / 被动'],
        ['表达法', r.counts.D, r.counts.T, '直球 / 傲娇'],
        ['决策脑', r.counts.R, r.counts.E, '理性 / 感性'],
        ['相处模', r.counts.C, r.counts.S, '互补 / 同频']
      ];
      const box = el('persona-dims');
      box.innerHTML = '';
      dims.forEach(function (d) {
        const row = document.createElement('div');
        row.className = 'dim-row';
        const left = Math.round(d[1] / Math.max(1, d[1] + d[2]) * 100);
        row.innerHTML = '<span class="dim-name">' + d[0] + '</span><span class="dim-bar"><i style="width:' + left + '%"></i></span><span class="dim-value">' + d[3] + '</span>';
        box.appendChild(row);
      });

      const url = global.location.pathname.replace(/[^/]*$/, '') + this.url();
      const text = '【CP LAB 人格报告】我是「' + r.type.name + '」· ' + r.key + '\n' + r.type.desc + '\n' + r.type.best + '\n' + url;
      el('persona-copy').setAttribute('data-copy-text', text);
      el('persona-share').setAttribute('data-share-text', text);
      el('persona-share').setAttribute('data-share-url', url);
    },
    load: function () {
      const params = new URLSearchParams(global.location.search);
      const answers = parseAnswers(params.get('p'), D.PERSONA_QUESTIONS.length);
      if (!answers) return false;
      this.answers = answers;
      this.report();
      return true;
    }
  };

  function initPersona() {
    if (!el('persona-quiz')) return;
    el('persona-start-btn').addEventListener('click', function () { persona.start(); });
    el('persona-options').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-option]');
      if (btn) persona.choose(Number(btn.getAttribute('data-option')));
    });
    el('persona-restart').addEventListener('click', function () {
      hide(el('persona-report'));
      hide(el('persona-quiz'));
      show(el('persona-start'));
      global.history.replaceState(null, '', global.location.pathname.replace(/[^/]*$/, '') + 'persona.html');
    });
    const shareBtn = el('persona-share');
    if (shareBtn) shareBtn.addEventListener('click', function () {
      C.share(this.getAttribute('data-share-text') || '', this.getAttribute('data-share-url') || global.location.href);
    });
    const copyBtn = el('persona-copy');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      C.copyText(this.getAttribute('data-copy-text') || '').then(function (ok) {
        C.toast(ok ? '已复制人格报告' : '复制失败，请手动选择文本');
      });
    });
    persona.load();
  }

  global.CP_QUIZ = {
    init: function () { initTacit(); initPersona(); }
  };
})(window);
