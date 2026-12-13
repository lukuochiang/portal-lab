/* CP LAB / 确定性配对引擎：同一组合永远得到同一结果 */
(function (global) {
  'use strict';

  const D = global.CP_DATA;

  function norm(value) {
    return String(value == null ? '' : value).trim().replace(/\s+/g, '');
  }

  function pairKey(a, b) {
    const x = norm(a);
    const y = norm(b);
    return x < y ? x + '|' + y : y + '|' + x;
  }

  function hash32(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function pickUnique(arr, seed, count) {
    const out = [];
    const len = arr.length;
    for (let i = 0; i < count && out.length < len; i += 1) {
      let idx = (seed + i * 2654435761) % len;
      let guard = 0;
      while (out.indexOf(arr[idx]) !== -1 && guard < len) {
        idx = (idx + 1) % len;
        guard += 1;
      }
      if (out.indexOf(arr[idx]) === -1) out.push(arr[idx]);
    }
    return out;
  }

  function fill(template, a, b) {
    return String(template)
      .replace(/\{a\}/g, a)
      .replace(/\{b\}/g, b)
      .replace(/\{A\}/g, a)
      .replace(/\{B\}/g, b);
  }

  function categoryOf(name) {
    const n = norm(name);
    if (!n) return '未识别';
    const hints = D.CATEGORY_HINTS;
    const order = ['食物', '人物', '角色', '动物', '物品', '概念'];
    for (let i = 0; i < order.length; i += 1) {
      const cat = order[i];
      const list = hints[cat] || [];
      for (let j = 0; j < list.length; j += 1) {
        if (n.indexOf(list[j]) !== -1) return cat;
      }
    }
    return '概念';
  }

  function generate(rawA, rawB) {
    const a = norm(rawA);
    const b = norm(rawB);
    if (!a || !b) return null;

    const key = pairKey(a, b);
    const seed = hash32(key);
    const featured = D.FEATURED.filter(function (p) {
      return pairKey(p.a, p.b) === key;
    })[0];

    let result;
    if (featured) {
      result = {
        name: featured.name,
        relation: featured.relation,
        tags: featured.tags.slice(),
        index: featured.index,
        setup: featured.setup,
        advantage: featured.advantage,
        conflict: featured.conflict,
        story: featured.story
      };
    } else {
      const sameCategory = categoryOf(a) === categoryOf(b);
      const relation = sameCategory
        ? (seed % 2 === 0 ? '同频型' : '异常稳定型')
        : D.RELATIONS[seed % D.RELATIONS.length];
      result = {
        name: fill(D.NAME_TEMPLATES[seed % D.NAME_TEMPLATES.length], a, b),
        relation: relation,
        tags: pickUnique(D.TAG_POOL, seed >>> 3, 3),
        index: 62 + (seed % 38),
        setup: fill(D.SETUPS[(seed >>> 5) % D.SETUPS.length], a, b),
        advantage: D.ADVANTAGES[(seed >>> 9) % D.ADVANTAGES.length],
        conflict: D.CONFLICTS[(seed >>> 11) % D.CONFLICTS.length],
        story: fill(D.STORIES[(seed >>> 13) % D.STORIES.length], a, b)
      };
    }

    result.a = a;
    result.b = b;
    result.key = key;
    result.seed = seed;
    result.code = 'EXP-' + String(1000 + (seed % 9000));
    result.ca = categoryOf(a);
    result.cb = categoryOf(b);
    result.featured = !!featured;
    result.notice = D.SITE.notice;
    return result;
  }

  function randomObjects(count) {
    const pool = D.OBJECTS.slice();
    const out = [];
    for (let i = 0; i < (count || 2) && pool.length; i += 1) {
      const idx = Math.floor(Math.random() * pool.length);
      out.push(pool.splice(idx, 1)[0].name);
    }
    return out;
  }

  function variant(base, n) {
    if (!base || !n) return base;
    const seed = hash32(base.key + '|V' + n);
    const a = base.a;
    const b = base.b;
    const sameCategory = categoryOf(a) === categoryOf(b);
    const relation = sameCategory
      ? (seed % 2 === 0 ? '同频型' : '异常稳定型')
      : D.RELATIONS[(seed >>> 3) % D.RELATIONS.length];
    return Object.assign({}, base, {
      code: base.code + '-V' + n,
      variant: n,
      featured: false,
      name: fill(D.NAME_TEMPLATES[(seed >>> 1) % D.NAME_TEMPLATES.length], a, b),
      relation: relation,
      tags: pickUnique(D.TAG_POOL, seed >>> 5, 3),
      index: 62 + (seed % 38),
      setup: fill(D.SETUPS[(seed >>> 7) % D.SETUPS.length], a, b),
      advantage: D.ADVANTAGES[(seed >>> 11) % D.ADVANTAGES.length],
      conflict: D.CONFLICTS[(seed >>> 13) % D.CONFLICTS.length],
      story: fill(D.STORIES[(seed >>> 17) % D.STORIES.length], a, b)
    });
  }

  function localDate(date) {
    const d = date || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function daily(dateStr) {
    const date = /^\d{4}-\d{2}-\d{2}$/.test(dateStr || '') ? dateStr : localDate();
    const seed = hash32('DAILY|' + date);
    const pool = D.OBJECTS;
    let i = seed % pool.length;
    let j = (seed >>> 7) % pool.length;
    if (i === j) j = (j + 1) % pool.length;
    const r = generate(pool[i].name, pool[j].name);
    if (!r) return null;
    r.date = date;
    r.code = 'DAILY-' + date.replace(/-/g, '');
    r.hint = D.DAILY_HINTS[(seed >>> 11) % D.DAILY_HINTS.length];
    r.yi = D.DAILY_YI[(seed >>> 15) % D.DAILY_YI.length];
    r.ji = D.DAILY_JI[(seed >>> 19) % D.DAILY_JI.length];
    return r;
  }

  function shareText(result) {
    if (!result) return '';
    return [
      '【CP LAB 配对实验报告】' + result.code,
      result.a + ' × ' + result.b,
      'CP 名称：' + result.name,
      '关系类型：' + result.relation,
      'CP 指数：' + result.index + '%（娱乐化评分）',
      '标签：' + result.tags.join(' / '),
      result.setup,
      result.story,
      '查看完整报告：' + D.SITE.url + '/result.html?a=' + encodeURIComponent(result.a) + '&b=' + encodeURIComponent(result.b)
    ].join('\n');
  }

  function resultUrl(result) {
    let url = 'result.html?a=' + encodeURIComponent(result.a) + '&b=' + encodeURIComponent(result.b);
    if (result && result.variant) url += '&v=' + result.variant;
    return url;
  }

  global.CP_ENGINE = {
    norm: norm,
    pairKey: pairKey,
    hash32: hash32,
    categoryOf: categoryOf,
    generate: generate,
    variant: variant,
    daily: daily,
    localDate: localDate,
    randomObjects: randomObjects,
    shareText: shareText,
    resultUrl: resultUrl
  };
})(window);
