/* CP LAB / 全站共享交互：主题、导航、复制、分享、提示 */
(function (global) {
  'use strict';

  const KEY = 'cp.theme';

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function actualTheme(choice) {
    if (choice === 'light' || choice === 'dark') return choice;
    try {
      return global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function storedChoice() {
    try {
      const v = global.localStorage.getItem(KEY);
      return v === 'light' || v === 'dark' || v === 'system' ? v : 'system';
    } catch (e) {
      return 'system';
    }
  }

  const THEME_LABELS = { system: '跟随系统', light: '日间', dark: '夜间' };
  const THEME_NEXT = { system: 'light', light: 'dark', dark: 'system' };

  function applyTheme(choice) {
    const root = document.documentElement;
    root.dataset.themeChoice = choice;
    root.dataset.theme = actualTheme(choice);
    const btn = document.querySelector('[data-theme-cycle]');
    if (btn) {
      const label = '当前：' + THEME_LABELS[choice] + '，点击切换为' + THEME_LABELS[THEME_NEXT[choice]];
      btn.setAttribute('title', label);
      btn.setAttribute('aria-label', label);
    }
  }

  function initTheme() {
    applyTheme(storedChoice());

    const btn = document.querySelector('[data-theme-cycle]');
    if (btn) {
      btn.addEventListener('click', function () {
        const next = THEME_NEXT[storedChoice()] || 'system';
        try { global.localStorage.setItem(KEY, next); } catch (e) { /* 无痕模式忽略 */ }
        applyTheme(next);
      });
    }

    if (global.matchMedia) {
      const mq = global.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) {
        mq.addEventListener('change', function () {
          if (storedChoice() === 'system') applyTheme('system');
        });
      }
    }
  }

  function initNav() {
    const toggle = document.querySelector('[data-menu-toggle]');
    const nav = document.querySelector('[data-nav]');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function toast(message) {
    let box = document.querySelector('.toast');
    if (!box) {
      box = document.createElement('div');
      box.className = 'toast';
      box.setAttribute('role', 'status');
      document.body.appendChild(box);
    }
    box.textContent = message;
    box.classList.add('is-visible');
    global.clearTimeout(box._timer);
    box._timer = global.setTimeout(function () {
      box.classList.remove('is-visible');
    }, 2400);
  }

  function copyText(text) {
    const value = String(text == null ? '' : text);
    if (global.navigator && navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(value).then(function () {
        return true;
      }).catch(function () {
        return legacyCopy(value);
      });
    }
    return Promise.resolve(legacyCopy(value));
  }

  function legacyCopy(value) {
    try {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function share(text, url) {
    const shareData = {
      title: 'CP LAB / 配对实验报告',
      text: text,
      url: url || global.location.href
    };
    if (global.navigator && navigator.share) {
      return navigator.share(shareData).catch(function () {
        return copyText(text + '\n' + shareData.url).then(function (ok) {
          toast(ok ? '已复制分享文本' : '当前浏览器不支持分享');
        });
      });
    }
    return copyText(text + '\n' + shareData.url).then(function (ok) {
      toast(ok ? '已复制分享文本' : '当前浏览器不支持复制');
    });
  }

  function bindCopyTargets() {
    const nodes = document.querySelectorAll('[data-copy]');
    for (let i = 0; i < nodes.length; i += 1) {
      nodes[i].addEventListener('click', function () {
        let text = this.getAttribute('data-copy-text');
        if (text == null) {
          const selector = this.getAttribute('data-copy-target');
          const target = selector ? document.querySelector(selector) : null;
          text = target ? target.textContent : this.textContent;
        }
        copyText(text).then(function (ok) {
          toast(ok ? '已复制到剪贴板' : '复制失败，请手动选择文本');
        });
      });
    }
  }

  function bindMeta() {
    const host = document.querySelector('[data-hostname]');
    if (host) host.textContent = global.location.hostname || 'localhost';
    const year = document.querySelector('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function init() {
    initTheme();
    initNav();
    bindCopyTargets();
    bindMeta();
  }

  global.CP_COMMON = {
    init: init,
    esc: esc,
    toast: toast,
    copyText: copyText,
    share: share,
    applyTheme: applyTheme
  };
})(window);
