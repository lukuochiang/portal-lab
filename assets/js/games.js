/* CP LAB / 每日签、配对转盘、对对碰 */
(function (global) {
  'use strict';

  const D = global.CP_DATA;
  const E = global.CP_ENGINE;
  const C = global.CP_COMMON;
  const P = global.CP_POSTER;

  function el(id) { return document.getElementById(id); }
  function esc(value) { return C.esc(value); }
  function node(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function pageURL(file) {
    return global.location.pathname.replace(/[^/]*$/, '') + file;
  }

  /* ---------------- 每日 CP 签 ---------------- */

  const daily = {
    current: null,

    datePlus(date, days) {
      const d = new Date(date + 'T00:00:00');
      d.setDate(d.getDate() + days);
      return E.localDate(d);
    },

    render(dateStr) {
      const r = E.daily(dateStr);
      if (!r) return;
      this.current = r;

      el('daily-date').textContent = r.date;
      el('daily-code').textContent = r.code;
      el('daily-a').textContent = r.a;
      el('daily-b').textContent = r.b;
      el('daily-name').textContent = r.name;
      el('daily-index').textContent = String(r.index);
      el('daily-bar').style.width = r.index + '%';
      el('daily-hint').textContent = r.hint;
      el('daily-yi').textContent = r.yi;
      el('daily-ji').textContent = r.ji;
      el('daily-relation').textContent = r.relation;
      el('daily-setup').textContent = r.setup;
      el('daily-tags').innerHTML = r.tags.map(function (t) {
        return '<span class="tag">' + esc(t) + '</span>';
      }).join('');
      el('daily-input').value = r.date;

      const week = el('daily-week');
      week.innerHTML = '';
      for (let i = 0; i < 7; i += 1) {
        const d = this.datePlus(r.date, i);
        const item = E.daily(d);
        const btn = node('button', 'daily-day' + (d === r.date ? ' is-active' : ''));
        btn.type = 'button';
        btn.setAttribute('data-date', d);
        btn.innerHTML = '<span>' + d.slice(5).replace('-', '/') + '</span><strong>' + esc(item.a) + '×' + esc(item.b) + '</strong>';
        week.appendChild(btn);
      }

      const url = pageURL('result.html') + '?a=' + encodeURIComponent(r.a) + '&b=' + encodeURIComponent(r.b);
      el('daily-open').href = url;
      const text = '【CP LAB 每日签】' + r.date + '\n' + r.a + ' × ' + r.b + ' → ' + r.name + '\n' + r.hint + '\n宜：' + r.yi + ' / 忌：' + r.ji + '\nCP 指数：' + r.index + '%（娱乐化评分）\n' + D.SITE.url + '/daily.html?date=' + r.date;
      el('daily-copy').setAttribute('data-copy-text', text);
      el('daily-share').setAttribute('data-share-text', text);
      el('daily-share').setAttribute('data-share-url', D.SITE.url + '/daily.html?date=' + r.date);

      global.history.replaceState(null, '', pageURL('daily.html') + '?date=' + r.date);
    }
  };

  function initDaily() {
    if (!el('daily-week')) return;
    const params = new URLSearchParams(global.location.search);
    daily.render(params.get('date') || E.localDate());

    el('daily-input').addEventListener('change', function () {
      if (/^\d{4}-\d{2}-\d{2}$/.test(this.value)) daily.render(this.value);
      else C.toast('请输入 YYYY-MM-DD 格式的日期');
    });

    el('daily-week').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-date]');
      if (btn) daily.render(btn.getAttribute('data-date'));
    });

    el('daily-copy').addEventListener('click', function () {
      C.copyText(this.getAttribute('data-copy-text') || '').then(function (ok) {
        C.toast(ok ? '已复制今日 CP 签' : '复制失败，请手动选择文本');
      });
    });

    el('daily-share').addEventListener('click', function () {
      C.share(this.getAttribute('data-share-text') || '', this.getAttribute('data-share-url') || global.location.href);
    });

    el('daily-poster').addEventListener('click', function () {
      P.download(daily.current);
      C.toast('每日签海报已生成');
    });
  }

  /* ---------------- 配对转盘 ---------------- */

  const SPIN_POOL = ['咖啡', '猫', '代码', '纸箱', '太阳', '月亮', '火锅', '键盘', '鼠标', '周一', '周五', '雨伞'];
  const STEP = 360 / SPIN_POOL.length;

  function spinWheel(side) {
    const wheel = document.querySelector('[data-wheel="' + side + '"]');
    const status = document.querySelector('[data-spin-status="' + side + '"]');
    const btn = document.querySelector('[data-spin-btn="' + side + '"]');
    if (!wheel || wheel.dataset.spinning === '1') return;

    const exclude = side === 'b' ? document.querySelector('[data-spin-result="a"]').textContent : '';
    let target = Math.floor(Math.random() * SPIN_POOL.length);
    let guard = 0;
    while (SPIN_POOL[target] === exclude && guard < 20) {
      target = Math.floor(Math.random() * SPIN_POOL.length);
      guard += 1;
    }

    wheel.dataset.spinning = '1';
    btn.disabled = true;
    btn.textContent = '扫描中…';
    status.textContent = '信号扫描中';

    const turns = 5 + Math.floor(Math.random() * 3);
    const finalRotation = turns * 360 - target * STEP;
    wheel.style.transition = 'none';
    wheel.style.transform = 'rotate(0deg)';
    void wheel.offsetWidth;
    wheel.style.transition = '';
    wheel.style.transform = 'rotate(' + finalRotation + 'deg)';

    global.setTimeout(function () {
      const picked = SPIN_POOL[target];
      wheel.dataset.spinning = '0';
      btn.disabled = false;
      btn.textContent = '再转一次';
      status.textContent = picked;
      document.querySelector('[data-spin-result="' + side + '"]').textContent = picked;
      const twist = D.SPIN_TWISTS[Math.floor(Math.random() * D.SPIN_TWISTS.length)];
      document.querySelector('[data-spin-note="' + side + '"]').textContent = twist;
      updateCombine();
    }, 2700);
  }

  function updateCombine() {
    const a = document.querySelector('[data-spin-result="a"]').textContent;
    const b = document.querySelector('[data-spin-result="b"]').textContent;
    const ready = !!a && !!b && a !== '待机' && b !== '待机';
    const btn = document.querySelector('[data-combine]');
    if (btn) {
      btn.disabled = !ready;
      btn.setAttribute('aria-disabled', ready ? 'false' : 'true');
      if (ready) {
        btn.href = E.resultUrl(E.generate(a, b));
        btn.textContent = '合成 CP 报告 ↗';
      }
    }
  }

  function initPlay() {
    if (!document.querySelector('[data-wheel="a"]')) return;
    ['a', 'b'].forEach(function (side) {
      const wheel = document.querySelector('[data-wheel="' + side + '"]');
      wheel.innerHTML = SPIN_POOL.map(function (name, i) {
        return '<span class="wheel-item" style="--angle:' + (i * STEP) + 'deg"><i>' + esc(name.slice(0, 2)) + '</i><b>' + esc(name) + '</b></span>';
      }).join('');
      document.querySelector('[data-spin-btn="' + side + '"]').addEventListener('click', function () { spinWheel(side); });
    });

    document.querySelector('[data-spin-reset]').addEventListener('click', function () {
      ['a', 'b'].forEach(function (side) {
        const wheel = document.querySelector('[data-wheel="' + side + '"]');
        wheel.style.transition = 'none';
        wheel.style.transform = 'rotate(0deg)';
        wheel.dataset.spinning = '0';
        document.querySelector('[data-spin-result="' + side + '"]').textContent = '待机';
        document.querySelector('[data-spin-status="' + side + '"]').textContent = '等待信号';
        document.querySelector('[data-spin-note="' + side + '"]').textContent = '指针已归零。';
        const btn = document.querySelector('[data-spin-btn="' + side + '"]');
        btn.disabled = false;
        btn.textContent = '启动转盘';
      });
      updateCombine();
    });

    const combine = document.querySelector('[data-combine]');
    combine.addEventListener('click', function (e) {
      if (this.getAttribute('aria-disabled') === 'true') {
        e.preventDefault();
        C.toast('请先转动两个转盘');
      }
    });
    updateCombine();
  }

  /* ---------------- CP 对对碰 ---------------- */

  const match = {
    cards: [], flipped: [], matched: 0, moves: 0, seconds: 0,
    timer: null, lock: false, started: false,

    shuffle(arr) {
      const out = arr.slice();
      for (let i = out.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
      }
      return out;
    },

    reset() {
      this.cards = this.shuffle(D.MATCH_PAIRS.reduce(function (acc, pair, pid) {
        acc.push({ pid: pid, name: pair.a, side: 'A' });
        acc.push({ pid: pid, name: pair.b, side: 'B' });
        return acc;
      }, []));
      this.flipped = [];
      this.matched = 0;
      this.moves = 0;
      this.seconds = 0;
      this.lock = false;
      this.started = false;
      global.clearInterval(this.timer);
      this.timer = null;

      el('match-moves').textContent = '00';
      el('match-time').textContent = '00:00';
      el('match-pairs').textContent = '00 / ' + String(D.MATCH_PAIRS.length).padStart(2, '0');
      el('match-win').hidden = true;

      const board = el('match-board');
      board.innerHTML = '';
      this.cards.forEach(function (card, i) {
        const btn = node('button', 'match-card');
        btn.type = 'button';
        btn.setAttribute('data-index', String(i));
        btn.setAttribute('aria-label', '未翻开的卡片');
        btn.innerHTML = '<span class="match-card__back">▣</span><span class="match-card__face"><b>' + esc(card.name) + '</b><small>CP ?</small></span>';
        board.appendChild(btn);
      });
    },

    startTimer() {
      if (this.started) return;
      this.started = true;
      this.timer = global.setInterval(function () {
        match.seconds += 1;
        const m = String(Math.floor(match.seconds / 60)).padStart(2, '0');
        const s = String(match.seconds % 60).padStart(2, '0');
        el('match-time').textContent = m + ':' + s;
      }, 1000);
    },

    choose(index) {
      if (this.lock) return;
      const card = this.cards[index];
      const btn = el('match-board').querySelector('[data-index="' + index + '"]');
      if (!card || !btn || btn.classList.contains('is-flipped')) return;

      this.startTimer();
      btn.classList.add('is-flipped');
      btn.setAttribute('aria-label', card.name);
      this.flipped.push(index);
      if (this.flipped.length < 2) return;

      this.moves += 1;
      el('match-moves').textContent = String(this.moves).padStart(2, '0');
      const [i1, i2] = this.flipped;
      const c1 = this.cards[i1];
      const c2 = this.cards[i2];
      const pair = D.MATCH_PAIRS[c1.pid];
      const label = E.generate(pair.a, pair.b).name;

      if (c1.pid === c2.pid) {
        [i1, i2].forEach(function (i) {
          const node = el('match-board').querySelector('[data-index="' + i + '"]');
          node.classList.add('is-matched');
          node.querySelector('small').textContent = label;
        });
        this.matched += 1;
        this.flipped = [];
        el('match-pairs').textContent = String(this.matched).padStart(2, '0') + ' / ' + String(D.MATCH_PAIRS.length).padStart(2, '0');
        if (this.matched === D.MATCH_PAIRS.length) this.win();
      } else {
        this.lock = true;
        const self = this;
        global.setTimeout(function () {
          [i1, i2].forEach(function (i) {
            const node = el('match-board').querySelector('[data-index="' + i + '"]');
            node.classList.remove('is-flipped');
            node.setAttribute('aria-label', '未翻开的卡片');
          });
          self.flipped = [];
          self.lock = false;
        }, 900);
      }
    },

    win() {
      global.clearInterval(this.timer);
      const optimal = D.MATCH_PAIRS.length;
      const penalty = Math.max(0, this.moves - optimal) * 4 + Math.max(0, this.seconds - 60);
      const score = Math.max(40, Math.min(100, 100 - penalty));
      const label = score >= 90 ? '信号级默契' : score >= 75 ? '稳定同频' : score >= 60 ? '尚可磨合' : '需要重启';
      el('match-win').hidden = false;
      el('match-win-score').textContent = String(score);
      el('match-win-label').textContent = label;
      el('match-win-detail').textContent = '用了 ' + this.moves + ' 次翻牌、' + this.seconds + ' 秒，找齐全部 ' + D.MATCH_PAIRS.length + ' 组 CP。';
      const list = el('match-win-list');
      list.innerHTML = D.MATCH_PAIRS.map(function (p) {
        const r = E.generate(p.a, p.b);
        return '<li><strong>' + esc(r.name) + '</strong><span>' + esc(r.a) + ' × ' + esc(r.b) + '</span></li>';
      }).join('');
      const text = '【CP LAB 对对碰】' + label + ' ' + score + ' 分 / ' + this.moves + ' 次翻牌 / ' + this.seconds + ' 秒。来试试：' + D.SITE.url + '/match.html';
      el('match-copy').setAttribute('data-copy-text', text);
      el('match-share').setAttribute('data-share-text', text);
      el('match-share').setAttribute('data-share-url', D.SITE.url + '/match.html');
      C.toast('全部配对完成！');
    }
  };

  function initMatch() {
    if (!el('match-board')) return;
    match.reset();
    el('match-board').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-index]');
      if (btn) match.choose(Number(btn.getAttribute('data-index')));
    });
    el('match-restart').addEventListener('click', function () { match.reset(); });
    el('match-win-restart').addEventListener('click', function () { match.reset(); });
    el('match-copy').addEventListener('click', function () {
      C.copyText(this.getAttribute('data-copy-text') || '').then(function (ok) {
        C.toast(ok ? '已复制战绩' : '复制失败，请手动选择文本');
      });
    });
    el('match-share').addEventListener('click', function () {
      C.share(this.getAttribute('data-share-text') || '', this.getAttribute('data-share-url') || global.location.href);
    });
  }

  global.CP_GAMES = {
    init: function () {
      const page = document.body.getAttribute('data-page');
      if (page === 'daily') initDaily();
      if (page === 'play') initPlay();
      if (page === 'match') initMatch();
    },
    debug: { daily: daily, match: match }
  };
})(window);
