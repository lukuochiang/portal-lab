(function () {
      var host = 'localhost';
      try { host = window.location.hostname || host; } catch (e) {}
      var el = document.getElementById('hostname');
      if (el) el.textContent = host;

      var STORAGE_KEY = 'theme';
      var ORDER = ['system', 'light', 'dark'];
      var LABELS = {
        system: 'Theme: follow system. Switch to light.',
        light: 'Theme: light. Switch to dark.',
        dark: 'Theme: dark. Switch to follow system.'
      };
      var COLORS = { light: '#EAF4FF', dark: '#0B1A2E' };
      var root = document.documentElement;
      var btn = document.getElementById('theme-toggle');
      var meta = document.getElementById('theme-color');
      var media = window.matchMedia('(prefers-color-scheme: dark)');
      function current() { var v = root.getAttribute('data-theme'); return (v === 'light' || v === 'dark') ? v : 'system'; }
      function effective() { return current() === 'system' ? (media.matches ? 'dark' : 'light') : current(); }
      function apply(mode, persist) {
        if (mode === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', mode);
        if (persist) { try { localStorage.setItem(STORAGE_KEY, mode); } catch (e) {} }
        btn.setAttribute('aria-label', LABELS[mode]); btn.setAttribute('title', LABELS[mode]);
        meta.setAttribute('content', COLORS[effective()]);
      }
      btn.addEventListener('click', function () { apply(ORDER[(ORDER.indexOf(current()) + 1) % ORDER.length], true); });
      apply((function () { try { var v = localStorage.getItem(STORAGE_KEY); return (v === 'light' || v === 'dark') ? v : 'system'; } catch (e) { return 'system'; } })(), false);
      btn.hidden = false;

      /* 顶部栏：静止时透明，页面下滑后渐显底色 */
      var topbar = document.querySelector('.topbar');
      var onScroll = function () { topbar.classList.toggle('is-scrolled', window.scrollY > 6); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      /* ===== 可操作的行程规划器（本地持久化） ===== */
      function uid() { return 'i' + Math.random().toString(36).slice(2, 9); }
      const SEED = {
        active: 0,
        days: [
          { name: 'Day 1', items: [
            { id: uid(), time: '09:00', title: '伏见稻荷大社', note: '千本鸟居，建议早到避开人流', tag: '景点' },
            { id: uid(), time: '12:30', title: '京都市内午餐', note: '汤豆腐 / 亲子丼，就近解决', tag: '餐饮' },
            { id: uid(), time: '15:00', title: '清水寺 · 二年坂', note: '傍晚光线最好，适合拍照', tag: '景点' },
            { id: uid(), time: '19:00', title: '先斗町晚餐', note: '鸭川旁的小巷，居酒屋一条街', tag: '餐饮' }
          ] },
          { name: 'Day 2', items: [
            { id: uid(), time: '09:30', title: '岚山竹林', note: '清晨的竹林最安静，顺路看渡月桥', tag: '景点' },
            { id: uid(), time: '12:00', title: '岚山汤豆腐', note: '桂川边的老铺，窗边座位要早到', tag: '餐饮' },
            { id: uid(), time: '14:30', title: '金阁寺', note: '金光倒映在镜湖池，经典机位', tag: '景点' },
            { id: uid(), time: '18:30', title: '锦市场', note: '边逛边吃的小吃街，早点去收摊早', tag: '餐饮' }
          ] },
          { name: 'Day 3', items: [
            { id: uid(), time: '08:30', title: '京都站出发', note: '搭 JR 奈良线去奈良，约 45 分钟', tag: '交通' },
            { id: uid(), time: '10:00', title: '奈良公园', note: '喂小鹿，注意手里的鹿仙贝', tag: '景点' },
            { id: uid(), time: '13:00', title: '东大寺', note: '大佛殿木结构，世界遗产', tag: '景点' },
            { id: uid(), time: '17:00', title: '返回京都', note: '晚上留给自己逛街与打包', tag: '交通' }
          ] }
        ]
      };
      const KEY = 'trip.planner.v3';
      const LKEY = 'trip.library.v4';
      const DKEY = 'trip.dests.v3';
      const GKEY = 'trip.gallery.v4';
      const JKEY = 'trip.journal.v4';
      const TAGS = ['景点', '餐饮', '交通', '住宿', '其他'];
      const DEST_KEYS = ['kyoto', 'iceland', 'chiangmai', 'dali'];
      const PLAN_COLORS = [
        { key: 'blue', label: '海蓝', value: '#2F80ED' },
        { key: 'orange', label: '日出橙', value: '#FF8A4C' },
        { key: 'green', label: '森绿', value: '#16C784' },
        { key: 'purple', label: '暮紫', value: '#9B5DE5' },
        { key: 'pink', label: '樱粉', value: '#F25F8A' },
        { key: 'cyan', label: '湖青', value: '#12B5C9' }
      ];
      const dayTabs = document.getElementById('dayTabs');
      const timeline = document.getElementById('timeline');
      const emptyHint = document.getElementById('emptyHint');
      const statsEl = document.getElementById('trip-stats');
      const toastEl = document.getElementById('toast');
      let library = loadLibrary();
      let state = normalizePlan(currentPlan().data);
      let saved = loadSaved();
      let calYear = Number(state.startDate.slice(0, 4));
      let calMonth = Number(state.startDate.slice(5, 7)) - 1;
      let editingId = null;
      let toastTimer = null;

      function tagClass(tag) {
        if (tag === '交通') return 't-tag t-tag--move';
        if (tag === '住宿') return 't-tag t-tag--stay';
        if (tag === '其他') return 't-tag t-tag--other';
        return 't-tag';
      }
      function toast(msg) {
        if (!toastEl) return;
        toastEl.textContent = msg; toastEl.classList.add('show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
      }
      /* 导入 / 分享数据统一规范化，避免异常结构破坏页面 */
      function normalizePlan(p) {
        if (!p || !Array.isArray(p.days) || !p.days.length) return null;
        const days = p.days.map(function (d, i) {
          const items = (d && Array.isArray(d.items) ? d.items : []).map(function (it) {
            const t = String(it && it.time || '');
            return {
              id: uid(),
              time: /^\d{1,2}:\d{2}$/.test(t) ? t.padStart(5, '0') : '00:00',
              title: String(it && it.title || '未命名').slice(0, 120),
              note: String(it && it.note || '').slice(0, 300),
              tag: TAGS.indexOf(it && it.tag) !== -1 ? it.tag : '其他'
            };
          });
          return { name: String(d && d.name || ('Day ' + (i + 1))).slice(0, 40), items: items };
        });
        let active = Number.isInteger(p.active) ? p.active : 0;
        if (active < 0 || active >= days.length) active = 0;
        return {
          days: days, active: active, autoSort: p.autoSort !== false,
          startDate: normalizeDate(p.startDate) || fmt(new Date()),
          gallery: normalizeGallery(p.gallery || []),
          journal: normalizeJournal(p.journal || [])
        };
      }
      /* URL-safe Base64（不依赖 TextEncoder，本地 file:// 打开同样可用） */
      function toB64(str) {
        const pct = encodeURIComponent(str);
        let bin = '';
        for (let i = 0; i < pct.length; i++) {
          if (pct.charAt(i) === '%') { bin += String.fromCharCode(parseInt(pct.slice(i + 1, i + 3), 16)); i += 2; }
          else bin += pct.charAt(i);
        }
        return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      }
      function fromB64(s) {
        let t = String(s).replace(/-/g, '+').replace(/_/g, '/');
        while (t.length % 4) t += '=';
        const bin = atob(t);
        let pct = '';
        for (let i = 0; i < bin.length; i++) {
          const c = bin.charAt(i); const n = bin.charCodeAt(i);
          pct += (n < 128 && /[A-Za-z0-9\-_.!~*'()]/.test(c)) ? c : '%' + ('0' + n.toString(16).toUpperCase()).slice(-2);
        }
        return decodeURIComponent(pct);
      }
      function buildPayload() {
        return { v: 5, plan: state, plans: library.plans, currentId: library.currentId, saved: saved };
      }
      function applyPayload(obj) {
        const rawPlan = (obj && obj.plan) || {};
        const p = normalizePlan({
          days: rawPlan.days, active: rawPlan.active, autoSort: rawPlan.autoSort, startDate: rawPlan.startDate,
          gallery: rawPlan.gallery || (obj && obj.gallery),
          journal: rawPlan.journal || (obj && obj.journal)
        });
        if (!p) return false;
        const lib = normalizeLib(obj);
        library = lib || { currentId: 'p1', plans: [{ id: 'p1', name: '我的行程', color: 'blue', tag: '', data: p }] };
        if (obj && obj.currentId && library.plans.some(function (x) { return x.id === String(obj.currentId); })) {
          library.currentId = String(obj.currentId);
        }
        currentPlan().data = p;
        state = p;
        if (obj && Array.isArray(obj.saved)) {
          saved = obj.saved.filter(function (k) { return DEST_KEYS.indexOf(k) !== -1; });
        }
        editingId = null; syncCalMonth(); save();
        renderPlans(); renderDays(); renderTimeline(); syncDests(); renderGallery(); renderJournal(); renderCalendar();
        return true;
      }
      function normalizeGallery(a) {
        return a.filter(function (x) { return x && /^data:image\/[a-z+]+;base64,/i.test(String(x.src || '')); }).slice(0, 9).map(function (x) {
          return {
            id: uid(),
            src: String(x.src).slice(0, 300000),
            title: String(x.title || '旅途一瞬').slice(0, 80),
            place: String(x.place || '未标注地点').slice(0, 40),
            date: String(x.date || '').slice(0, 10)
          };
        });
      }
      function normalizeJournal(a) {
        return a.slice(0, 60).map(function (x) {
          return {
            id: uid(),
            date: String(x && x.date || '').slice(0, 10),
            weather: String(x && x.weather || '☀️ 晴').slice(0, 20),
            place: String(x && x.place || '').slice(0, 40),
            text: String(x && x.text || '').slice(0, 2000)
          };
        }).filter(function (x) { return x.text; });
      }
      function loadSaved() {
        try { const r = localStorage.getItem(DKEY); if (r) { const a = JSON.parse(r); if (Array.isArray(a)) return a.filter(function (k) { return DEST_KEYS.indexOf(k) !== -1; }); } } catch (e) {}
        return [];
      }
      function fmt(d) {
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      }
      function normalizeDate(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) ? String(s) : null; }
      function dateAdd(iso, n) {
        const p = String(iso).split('-').map(Number);
        return fmt(new Date(p[0], p[1] - 1, p[2] + n));
      }
      function diffDays(aIso, bIso) {
        const a = String(aIso).split('-').map(Number), b = String(bIso).split('-').map(Number);
        return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
      }
      function planColor(key) {
        return PLAN_COLORS.filter(function (c) { return c.key === key; })[0] || PLAN_COLORS[0];
      }
      function validPlanColor(key) { return planColor(key).key; }
      function emptyPlan() {
        return { days: [{ name: 'Day 1', items: [] }], active: 0, autoSort: true, startDate: fmt(new Date()), gallery: [], journal: [] };
      }
      function normalizeLib(obj) {
        if (!obj || !Array.isArray(obj.plans) || !obj.plans.length) return null;
        const plans = obj.plans.map(function (x, i) {
          return {
            id: String(x && x.id || ('p' + (i + 1))),
            name: String(x && x.name || ('方案 ' + (i + 1))).slice(0, 40),
            color: validPlanColor(x && x.color),
            tag: String(x && x.tag || '').trim().slice(0, 12),
            data: normalizePlan(x && x.data) || emptyPlan()
          };
        });
        let cid = String(obj.currentId || plans[0].id);
        if (!plans.some(function (x) { return x.id === cid; })) cid = plans[0].id;
        return { currentId: cid, plans: plans };
      }
      /* 旧版把相册 / 日记放在全局键，升级后并入当前方案（只迁移一次） */
      function migrateMedia(lib) {
        let g = null, j = null;
        try { g = JSON.parse(localStorage.getItem(GKEY) || '[]'); j = JSON.parse(localStorage.getItem(JKEY) || '[]'); } catch (e) { return lib; }
        const hasG = Array.isArray(g) && g.length, hasJ = Array.isArray(j) && j.length;
        if (!hasG && !hasJ) return lib;
        const any = lib.plans.some(function (p) { return (p.data.gallery && p.data.gallery.length) || (p.data.journal && p.data.journal.length); });
        if (!any) {
          const cur = lib.plans.filter(function (x) { return x.id === lib.currentId; })[0] || lib.plans[0];
          if (hasG) cur.data.gallery = normalizeGallery(g);
          if (hasJ) cur.data.journal = normalizeJournal(j);
        }
        try { localStorage.removeItem(GKEY); localStorage.removeItem(JKEY); } catch (e2) {}
        return lib;
      }
      function loadLibrary() {
        try { const raw = localStorage.getItem(LKEY); if (raw) { const lib = normalizeLib(JSON.parse(raw)); if (lib) return migrateMedia(lib); } } catch (e) {}
        let legacy = null;
        try { const r = localStorage.getItem(KEY); if (r) legacy = normalizePlan(JSON.parse(r)); } catch (e) {}
        const first = legacy || normalizePlan(SEED);
        return migrateMedia({ currentId: 'p1', plans: [
          { id: 'p1', name: legacy ? '我的行程' : '京都 3 天', color: 'blue', tag: '示例', data: first },
          { id: 'p2', name: '空白方案', color: 'orange', tag: '', data: emptyPlan() }
        ] });
      }
      function currentPlan() {
        return library.plans.filter(function (x) { return x.id === library.currentId; })[0] || library.plans[0];
      }
      function save() {
        if (library) {
          const p = currentPlan();
          if (p) p.data = state;
          try { localStorage.setItem(LKEY, JSON.stringify(library)); } catch (e) {}
        }
        try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
        try { localStorage.setItem(DKEY, JSON.stringify(saved)); } catch (e) {}
        /* 任何编辑后清掉分享 hash，防止刷新时被旧快照覆盖 */
        try { if (/^#plan=/.test(location.hash || '')) history.replaceState(null, '', location.pathname + location.search); } catch (e2) {}
      }

      /* ===== 多方案切换 ===== */
      function planSummary(p) {
        const n = p.data.days.length;
        const m = p.data.days.reduce(function (s, x) { return s + x.items.length; }, 0);
        return p.name + '（' + n + ' 天 · ' + m + ' 项）';
      }
      function syncMediaPlanLabel() {
        const n = currentPlan().name;
        ['galleryPlan', 'journalPlan'].forEach(function (id) {
          const el = document.getElementById(id);
          if (el) el.textContent = n;
        });
      }
      /* 封面色注入为 CSS 变量，方案条 / Day / 日历圆点会一起变色 */
      function applyPlanTheme() {
        if (!library) return;
        const p = currentPlan();
        try { document.documentElement.style.setProperty('--plan-color', planColor(p.color).value); } catch (e) {}
        const badge = document.getElementById('planBadge');
        if (badge) { badge.textContent = p.tag || ''; badge.hidden = !p.tag; }
      }
      function renderPlanColors() {
        const box = document.getElementById('planColors');
        if (!box || !library) return;
        box.textContent = '';
        const cur = validPlanColor(currentPlan().color);
        PLAN_COLORS.forEach(function (c) {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'plans__swatch' + (c.key === cur ? ' is-on' : '');
          b.style.setProperty('--swatch', c.value);
          b.title = '封面色：' + c.label;
          b.setAttribute('aria-label', '封面色：' + c.label);
          b.setAttribute('aria-pressed', c.key === cur ? 'true' : 'false');
          b.addEventListener('click', function () { setPlanColor(c.key); });
          box.appendChild(b);
        });
      }
      function setPlanColor(key) {
        if (!library) return;
        currentPlan().color = validPlanColor(key);
        save(); renderPlans(); toast('封面色：' + planColor(currentPlan().color).label);
      }
      function renderPlans() {
        const sel = document.getElementById('planSelect');
        const nameInput = document.getElementById('planNameInput');
        const tagInput = document.getElementById('planTagInput');
        if (!sel || !library) return;
        sel.textContent = '';
        library.plans.forEach(function (p) {
          const o = document.createElement('option');
          o.value = p.id; o.textContent = planSummary(p);
          if (p.id === library.currentId) o.selected = true;
          sel.appendChild(o);
        });
        if (nameInput && document.activeElement !== nameInput) nameInput.value = currentPlan().name;
        if (tagInput && document.activeElement !== tagInput) tagInput.value = currentPlan().tag || '';
        const del = document.getElementById('planDelBtn');
        if (del) del.disabled = library.plans.length <= 1;
        applyPlanTheme(); renderPlanColors(); syncMediaPlanLabel();
      }
      function renderAll() { syncCalMonth(); renderDays(); renderTimeline(); renderGallery(); renderJournal(); renderCalendar(); }
      function switchPlan(id) {
        if (!library || !id || id === library.currentId) return;
        save();
        if (!library.plans.some(function (x) { return x.id === id; })) return;
        library.currentId = id;
        state = normalizePlan(currentPlan().data);
        editingId = null;
        save(); renderAll();
      }
      function addPlan() {
        if (!library) return;
        save();
        const id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
        const used = library.plans.map(function (p) { return p.color; });
        const fresh = PLAN_COLORS.filter(function (c) { return used.indexOf(c.key) === -1; })[0]
          || PLAN_COLORS[library.plans.length % PLAN_COLORS.length];
        library.plans.push({
          id: id, name: '新方案 ' + (library.plans.length + 1),
          color: fresh.key, tag: '', data: emptyPlan()
        });
        library.currentId = id;
        state = normalizePlan(emptyPlan());
        editingId = null;
        save(); renderAll(); toast('已新建方案');
      }
      function deletePlan() {
        if (!library || library.plans.length <= 1) { toast('至少保留一个方案'); return; }
        let i = -1;
        for (let k = 0; k < library.plans.length; k++) if (library.plans[k].id === library.currentId) { i = k; break; }
        if (i < 0) return;
        library.plans.splice(i, 1);
        library.currentId = library.plans[Math.max(0, i - 1)].id;
        state = normalizePlan(currentPlan().data);
        editingId = null;
        save(); renderAll(); toast('已删除方案');
      }
      function renamePlan(name) {
        if (!library) return;
        currentPlan().name = String(name || '').trim().slice(0, 40) || '未命名方案';
        save(); renderPlans();
      }
      document.getElementById('planSelect').addEventListener('change', function (ev) { switchPlan(ev.target.value); });
      document.getElementById('planAddBtn').addEventListener('click', addPlan);
      document.getElementById('planDelBtn').addEventListener('click', deletePlan);
      document.getElementById('planNameInput').addEventListener('change', function (ev) { renamePlan(ev.target.value); toast('方案已重命名'); });
      document.getElementById('planTagInput').addEventListener('change', function (ev) {
        if (!library) return;
        currentPlan().tag = String(ev.target.value || '').trim().slice(0, 12);
        save(); renderPlans(); toast('方案标签已更新');
      });
      function actBtn(label, title, fn, extra) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 't-act' + (extra ? ' ' + extra : '');
        b.textContent = label; b.title = title; b.setAttribute('aria-label', title);
        b.addEventListener('click', fn);
        return b;
      }
      function renderDays() {
        dayTabs.textContent = '';
        state.days.forEach(function (d, i) {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'day' + (i === state.active ? ' active' : '');
          b.setAttribute('role', 'tab');
          b.setAttribute('aria-selected', i === state.active ? 'true' : 'false');
          b.dataset.day = i;
          b.appendChild(document.createTextNode(d.name));
          if (state.days.length > 1) {
            const del = document.createElement('span');
            del.className = 'day__del'; del.textContent = '×'; del.title = '删除这一天';
            del.setAttribute('aria-label', '删除' + d.name);
            del.addEventListener('click', function (ev) { ev.stopPropagation(); removeDay(i); });
            b.appendChild(del);
          }
          b.addEventListener('click', function () { switchDay(i); });
          dayTabs.appendChild(b);
        });
        const add = document.createElement('button');
        add.type = 'button'; add.className = 'day__add'; add.textContent = '＋'; add.title = '添加一天';
        add.setAttribute('aria-label', '添加一天');
        add.addEventListener('click', addDay);
        dayTabs.appendChild(add);
      }
      function switchDay(i) { state.active = i; editingId = null; save(); renderDays(); renderTimeline(); }
      function addDay() {
        state.days.push({ name: 'Day ' + (state.days.length + 1), items: [] });
        state.active = state.days.length - 1; editingId = null; save(); renderDays(); renderTimeline(); renderCalendar();
      }
      function removeDay(i) {
        if (state.days.length <= 1) return;
        state.days.splice(i, 1);
        if (state.active >= state.days.length) state.active = state.days.length - 1;
        editingId = null; save(); renderDays(); renderTimeline(); renderCalendar();
      }
      function renderTimeline() {
        const day = state.days[state.active];
        timeline.textContent = '';
        emptyHint.hidden = day.items.length > 0;
        day.items.forEach(function (it, idx) {
          if (editingId === it.id) { timeline.appendChild(editRow(it)); return; }
          const li = document.createElement('li');
          li.draggable = true;
          const time = document.createElement('span'); time.className = 't-time'; time.textContent = it.time;
          const dot = document.createElement('span'); dot.className = 't-dot';
          const body = document.createElement('div'); body.className = 't-body';
          const title = document.createElement('div'); title.className = 't-title'; title.textContent = it.title;
          const note = document.createElement('div'); note.className = 't-note'; note.textContent = it.note;
          const tag = document.createElement('span'); tag.className = tagClass(it.tag); tag.textContent = it.tag;
          body.appendChild(title); body.appendChild(note); body.appendChild(tag);
          const acts = document.createElement('div'); acts.className = 't-actions';
          acts.appendChild(actBtn('↑', '上移', function () { move(idx, -1); }));
          acts.appendChild(actBtn('↓', '下移', function () { move(idx, 1); }));
          acts.appendChild(actBtn('✎', '编辑', function () { editingId = it.id; renderTimeline(); }));
          acts.appendChild(actBtn('🗑', '删除', function () { day.items.splice(idx, 1); save(); renderTimeline(); }, 't-act--del'));
          li.appendChild(time); li.appendChild(dot); li.appendChild(body); li.appendChild(acts);
          timeline.appendChild(li);
        });
        timeline.classList.remove('is-in'); void timeline.offsetWidth; timeline.classList.add('is-in');
        updateStats(); syncSortBtn(); renderPlans();
        /* 任何行程增删改 / 排序后同步日历格内的摘要与圆点 */
        renderCalendar();
      }
      function move(idx, dir) {
        const arr = state.days[state.active].items; const j = idx + dir;
        if (j < 0 || j >= arr.length) return;
        const t = arr[idx]; arr[idx] = arr[j]; arr[j] = t; save(); renderTimeline();
      }
      function editRow(it) {
        const li = document.createElement('li');
        const form = document.createElement('form'); form.className = 't-edit';
        const time = document.createElement('input'); time.type = 'time'; time.className = 'e-time'; time.value = it.time;
        const title = document.createElement('input'); title.type = 'text'; title.className = 'e-title'; title.value = it.title; title.placeholder = '地点 / 行程';
        const note = document.createElement('input'); note.type = 'text'; note.className = 'e-note'; note.value = it.note; note.placeholder = '备注';
        const tag = document.createElement('select'); tag.className = 'e-tag';
        ['景点', '餐饮', '交通', '住宿', '其他'].forEach(function (t) {
          const o = document.createElement('option'); o.value = t; o.textContent = t; if (t === it.tag) o.selected = true; tag.appendChild(o);
        });
        const ok = document.createElement('button'); ok.type = 'submit'; ok.className = 'e-save'; ok.textContent = '保存';
        const cancel = document.createElement('button'); cancel.type = 'button'; cancel.textContent = '取消';
        form.appendChild(time); form.appendChild(title); form.appendChild(note); form.appendChild(tag); form.appendChild(ok); form.appendChild(cancel);
        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          it.time = time.value || '00:00'; it.title = title.value.trim() || '未命名'; it.note = note.value.trim(); it.tag = tag.value;
          if (state.autoSort !== false) sortItems(state.days[state.active].items);
          editingId = null; save(); renderTimeline();
        });
        cancel.addEventListener('click', function () { editingId = null; renderTimeline(); });
        li.appendChild(form);
        return li;
      }
      function addItem(ev) {
        ev.preventDefault();
        const time = document.getElementById('f-time').value || '09:00';
        const title = document.getElementById('f-title').value.trim();
        if (!title) return;
        const note = document.getElementById('f-note').value.trim();
        const tag = document.getElementById('f-tag').value;
        state.days[state.active].items.push({ id: uid(), time: time, title: title, note: note, tag: tag });
        document.getElementById('f-title').value = ''; document.getElementById('f-note').value = '';
        if (state.autoSort !== false) sortItems(state.days[state.active].items);
        save(); renderTimeline();
      }
      function updateStats() {
        const total = state.days.reduce(function (s, d) { return s + d.items.length; }, 0);
        statsEl.textContent = state.days.length + ' 天 · ' + total + ' 项安排';
      }

      /* ===== 时间排序 ===== */
      function sortItems(items) { items.sort(function (a, b) { return String(a.time).localeCompare(String(b.time)); }); }
      function sortAllDays() { state.days.forEach(function (d) { sortItems(d.items); }); }
      function syncSortBtn() {
        const b = document.getElementById('autoSortBtn');
        if (!b) return;
        const on = state.autoSort !== false;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.textContent = on ? '自动排序：开' : '自动排序：关';
      }
      document.getElementById('sortBtn').addEventListener('click', function () {
        sortAllDays(); save(); renderTimeline(); toast('已按时间排序全部日期');
      });
      document.getElementById('autoSortBtn').addEventListener('click', function () {
        const on = state.autoSort !== false;
        state.autoSort = !on;
        if (state.autoSort) sortAllDays();
        save(); renderTimeline();
        toast(state.autoSort ? '自动排序已开启，新增条目会自动归位' : '自动排序已关闭，可自由拖动');
      });

      /* ===== 拖拽排序 / 跨天移动 ===== */
      let dragIdx = -1;
      function clearDropMarks() {
        timeline.querySelectorAll('.drop-before, .drop-after').forEach(function (el) { el.classList.remove('drop-before', 'drop-after'); });
        dayTabs.querySelectorAll('.drop-target').forEach(function (el) { el.classList.remove('drop-target'); });
      }
      function clearDrag() {
        clearDropMarks();
        timeline.querySelectorAll('.is-dragging').forEach(function (el) { el.classList.remove('is-dragging'); });
      }
      timeline.addEventListener('dragstart', function (ev) {
        const li = ev.target && ev.target.closest ? ev.target.closest('li') : null;
        if (!li || li.querySelector('form')) { ev.preventDefault(); return; }
        dragIdx = Array.prototype.indexOf.call(timeline.children, li);
        li.classList.add('is-dragging');
        if (ev.dataTransfer) {
          ev.dataTransfer.effectAllowed = 'move';
          try { ev.dataTransfer.setData('text/plain', String(dragIdx)); } catch (e) {}
        }
      });
      timeline.addEventListener('dragover', function (ev) {
        if (dragIdx < 0) return;
        ev.preventDefault();
        if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'move';
        clearDropMarks();
        const li = ev.target && ev.target.closest ? ev.target.closest('li') : null;
        if (!li || li === timeline.children[dragIdx]) return;
        const r = li.getBoundingClientRect();
        li.classList.add(ev.clientY > r.top + r.height / 2 ? 'drop-after' : 'drop-before');
      });
      timeline.addEventListener('drop', function (ev) {
        if (dragIdx < 0) return;
        ev.preventDefault();
        if (state.autoSort !== false) { state.autoSort = false; toast('已关闭自动排序，可自由拖动'); }
        const arr = state.days[state.active].items;
        const li = ev.target && ev.target.closest ? ev.target.closest('li') : null;
        const from = dragIdx;
        let insert = arr.length;
        if (li) {
          const target = Array.prototype.indexOf.call(timeline.children, li);
          const r = li.getBoundingClientRect();
          insert = ev.clientY > r.top + r.height / 2 ? target + 1 : target;
        }
        dragIdx = -1; clearDrag();
        if (from < 0 || from >= arr.length) return;
        const moved = arr.splice(from, 1)[0];
        if (insert > from) insert--;
        arr.splice(Math.max(0, Math.min(arr.length, insert)), 0, moved);
        save(); renderTimeline();
      });
      timeline.addEventListener('dragend', function () { dragIdx = -1; clearDrag(); });
      dayTabs.addEventListener('dragover', function (ev) {
        const b = ev.target && ev.target.closest ? ev.target.closest('.day') : null;
        if (dragIdx < 0 || !b || !b.dataset.day) return;
        ev.preventDefault();
        if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'move';
        clearDropMarks(); b.classList.add('drop-target');
      });
      dayTabs.addEventListener('drop', function (ev) {
        const b = ev.target && ev.target.closest ? ev.target.closest('.day') : null;
        if (dragIdx < 0 || !b || !b.dataset.day) return;
        ev.preventDefault();
        if (state.autoSort !== false) { state.autoSort = false; toast('已关闭自动排序，可自由拖动'); }
        const i = Number(b.dataset.day);
        const from = dragIdx;
        dragIdx = -1; clearDrag();
        if (i === state.active || !state.days[i]) return;
        const moved = state.days[state.active].items.splice(from, 1)[0];
        state.days[i].items.push(moved);
        save(); renderTimeline();
      });

      /* ===== 导出 / 导入 / 分享 ===== */
      document.getElementById('exportBtn').addEventListener('click', function () {
        const a = document.createElement('a');
        a.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(buildPayload(), null, 2));
        a.download = 'trip-plan.json';
        document.body.appendChild(a); a.click(); a.remove();
        toast('已导出 trip-plan.json');
      });
      const importFile = document.getElementById('importFile');
      document.getElementById('importBtn').addEventListener('click', function () { importFile.click(); });
      importFile.addEventListener('change', function () {
        const file = importFile.files && importFile.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          try { toast(applyPayload(JSON.parse(String(reader.result))) ? '导入成功' : '导入失败：不是有效的行程文件'); }
          catch (e) { toast('导入失败：JSON 解析错误'); }
        };
        reader.onerror = function () { toast('导入失败：无法读取文件'); };
        reader.readAsText(file);
        importFile.value = '';
      });
      document.getElementById('shareBtn').addEventListener('click', function () {
        const hash = '#plan=' + toB64(JSON.stringify(buildPayload()));
        const url = location.href.split('#')[0] + hash;
        try { history.replaceState(null, '', hash); } catch (e) {}
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(
            function () { toast('分享链接已复制到剪贴板'); },
            function () { toast('已生成分享链接，请复制地址栏'); }
          );
          return;
        }
        try {
          const ta = document.createElement('textarea');
          ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
          toast('分享链接已复制到剪贴板');
        } catch (e2) { toast('已生成分享链接，请复制地址栏'); }
      });

      /* 目的地收藏 */
      function syncDests() {
        DEST_KEYS.forEach(function (k) {
          const card = document.querySelector('.dest--' + k);
          if (!card) return;
          const on = saved.indexOf(k) !== -1;
          card.classList.toggle('saved', on);
          const b = card.querySelector('.dest__save');
          if (b) b.textContent = on ? '已收藏' : '收藏';
        });
      }
      document.querySelectorAll('.dest').forEach(function (card) {
        const b = card.querySelector('.dest__save');
        if (!b) return;
        b.addEventListener('click', function () {
          const k = card.getAttribute('data-dest');
          const i = saved.indexOf(k);
          if (i === -1) saved.push(k); else saved.splice(i, 1);
          save(); syncDests();
        });
      });
      syncDests();

      /* ===== 相册 / 日记（可增删，本地持久化） ===== */
      function renderGallery() {
        const grid = document.getElementById('galleryGrid');
        const empty = document.getElementById('galleryEmpty');
        grid.textContent = '';
        empty.hidden = state.gallery.length > 0;
        const groups = {};
        state.gallery.forEach(function (x) { (groups[x.place] = groups[x.place] || []).push(x); });
        Object.keys(groups).forEach(function (place) {
          const h = document.createElement('div'); h.className = 'gal__group'; h.textContent = '📍 ' + place;
          grid.appendChild(h);
          groups[place].forEach(function (x) {
            const card = document.createElement('div'); card.className = 'gal__item';
            const img = document.createElement('img'); img.src = x.src; img.alt = x.title;
            const del = document.createElement('button');
            del.className = 'gal__del'; del.type = 'button'; del.textContent = '✕'; del.title = '删除照片';
            del.addEventListener('click', function () {
              state.gallery = state.gallery.filter(function (y) { return y.id !== x.id; });
              save(); renderGallery(); renderCalendar(); toast('已删除照片');
            });
            const body = document.createElement('div'); body.className = 'gal__body';
            const t = document.createElement('div'); t.className = 'gal__title'; t.textContent = x.title;
            const m = document.createElement('div'); m.className = 'gal__meta'; m.textContent = x.date || '未标注日期';
            body.appendChild(t); body.appendChild(m);
            card.appendChild(img); card.appendChild(del); card.appendChild(body);
            grid.appendChild(card);
          });
        });
      }
      function renderJournal() {
        const list = document.getElementById('journalList');
        const empty = document.getElementById('journalEmpty');
        list.textContent = '';
        empty.hidden = state.journal.length > 0;
        state.journal.slice().reverse().forEach(function (x) {
          const c = document.createElement('article'); c.className = 'jrn';
          const del = document.createElement('button');
          del.className = 'jrn__del'; del.type = 'button'; del.textContent = '✕'; del.title = '删除日记';
          del.addEventListener('click', function () {
            state.journal = state.journal.filter(function (y) { return y.id !== x.id; });
            save(); renderJournal(); renderCalendar(); toast('已删除日记');
          });
          const meta = document.createElement('div'); meta.className = 'jrn__meta';
          meta.textContent = [x.date || '未标注日期', x.weather, x.place].filter(Boolean).join(' · ');
          const text = document.createElement('div'); text.className = 'jrn__text'; text.textContent = x.text;
          c.appendChild(del); c.appendChild(meta); c.appendChild(text);
          list.appendChild(c);
        });
      }
      document.getElementById('j-date').value = new Date().toISOString().slice(0, 10);
      document.getElementById('galleryForm').addEventListener('submit', function (ev) {
        ev.preventDefault();
        const fileInput = document.getElementById('g-file');
        const file = fileInput.files && fileInput.files[0];
        if (!file) { toast('请先选择一张照片'); return; }
        if (!/^image\//.test(file.type || '')) { toast('请选择图片文件'); return; }
        if (state.gallery.length >= 9) { toast('相册最多 9 张，先删掉一些'); return; }
        if (file.size > 200 * 1024) { toast('图片需小于 200KB'); return; }
        const title = document.getElementById('g-title').value.trim() || '旅途一瞬';
        const place = document.getElementById('g-place').value.trim() || '未标注地点';
        const date = new Date().toISOString().slice(0, 10);
        const reader = new FileReader();
        reader.onload = function () {
          const src = String(reader.result);
          const used = state.gallery.reduce(function (s, x) { return s + x.src.length; }, 0);
          if (used + src.length > 2400000) { toast('本地空间不足，请先删掉一些照片'); return; }
          state.gallery.push({ id: uid(), src: src, title: title, place: place, date: date });
          save(); renderGallery(); renderCalendar();
          document.getElementById('galleryForm').reset();
          toast('已加入相册');
        };
        reader.onerror = function () { toast('读取图片失败'); };
        reader.readAsDataURL(file);
      });
      document.getElementById('journalForm').addEventListener('submit', function (ev) {
        ev.preventDefault();
        const text = document.getElementById('j-text').value.trim();
        if (!text) { toast('写点什么再保存吧'); return; }
        state.journal.push({
          id: uid(),
          date: document.getElementById('j-date').value,
          weather: document.getElementById('j-weather').value,
          place: document.getElementById('j-place').value.trim(),
          text: text
        });
        save(); renderJournal(); renderCalendar();
        document.getElementById('j-place').value = ''; document.getElementById('j-text').value = '';
        toast('已写下日记');
      });
      renderGallery(); renderJournal();

      /* ===== 行程总览日历 ===== */
      function syncCalMonth() {
        const y = Number(state.startDate.slice(0, 4));
        const m = Number(state.startDate.slice(5, 7)) - 1;
        if (Number.isFinite(y) && Number.isFinite(m)) { calYear = y; calMonth = m; }
      }
      /* 日历「＋」：定位到对应 Day，超出已有天数时自动补齐，再聚焦添加表单 */
      function addOnDate(iso) {
        const di = diffDays(state.startDate, iso);
        if (!Number.isFinite(di) || di < 0) { toast('这天早于出发日期，请先调整出发日期'); return; }
        if (di >= 62) { toast('离出发日太远，请先调整出发日期'); return; }
        let added = 0;
        while (state.days.length <= di) {
          state.days.push({ name: 'Day ' + (state.days.length + 1), items: [] });
          added++;
        }
        state.active = di; editingId = null;
        save(); renderDays(); renderTimeline();
        const it = document.getElementById('itinerary');
        if (it && it.scrollIntoView) it.scrollIntoView({ behavior: 'smooth' });
        const title = document.getElementById('f-title');
        if (title && title.focus) {
          try { title.focus({ preventScroll: true }); } catch (e) { title.focus(); }
        }
        toast(added ? '已补到 Day ' + (di + 1) + '，写下行程吧' : '在 Day ' + (di + 1) + ' 添加行程');
      }
      function renderCalendar() {
        const grid = document.getElementById('calGrid');
        if (!grid || !state) return;
        document.getElementById('calMonth').textContent = calYear + ' 年 ' + (calMonth + 1) + ' 月';
        document.getElementById('calStart').value = state.startDate;
        grid.textContent = '';
        ['一', '二', '三', '四', '五', '六', '日'].forEach(function (wd) {
          const e = document.createElement('div'); e.className = 'cal__wd'; e.textContent = wd; grid.appendChild(e);
        });
        const offset = (new Date(calYear, calMonth, 1).getDay() + 6) % 7;
        const total = new Date(calYear, calMonth + 1, 0).getDate();
        const today = fmt(new Date());
        const byDate = {};
        state.days.forEach(function (d, i) { byDate[dateAdd(state.startDate, i)] = i; });
        for (let i = 0; i < 42; i++) {
          const cell = document.createElement('div'); cell.className = 'cal__cell';
          const num = i - offset + 1;
          if (num < 1 || num > total) { cell.classList.add('cal__cell--blank'); grid.appendChild(cell); continue; }
          const iso = fmt(new Date(calYear, calMonth, num));
          const n = document.createElement('div'); n.className = 'cal__num'; n.textContent = num;
          cell.appendChild(n);
          const plus = document.createElement('button');
          plus.type = 'button'; plus.className = 'cal__add'; plus.textContent = '＋';
          plus.title = '为 ' + (calMonth + 1) + ' 月 ' + num + ' 日新增行程';
          plus.setAttribute('aria-label', plus.title);
          plus.addEventListener('click', function (ev) { ev.stopPropagation(); addOnDate(iso); });
          cell.appendChild(plus);
          if (iso === today) cell.classList.add('cal__cell--today');
          const di = Object.prototype.hasOwnProperty.call(byDate, iso) ? byDate[iso] : -1;
          if (di >= 0) {
            cell.classList.add('cal__cell--trip');
            const items = state.days[di].items;
            if (items.length) {
              const box = document.createElement('div'); box.className = 'cal__items';
              items.slice(0, 2).forEach(function (it) {
                const s = document.createElement('div'); s.className = 'cal__item'; s.textContent = it.time + ' ' + it.title; box.appendChild(s);
              });
              if (items.length > 2) { const m = document.createElement('div'); m.className = 'cal__more'; m.textContent = '+' + (items.length - 2) + ' 项'; box.appendChild(m); }
              cell.appendChild(box);
            }
          }
          const jr = state.journal.filter(function (x) { return x.date === iso; }).length;
          const gl = state.gallery.filter(function (x) { return x.date === iso; }).length;
          const marks = document.createElement('div'); marks.className = 'cal__marks';
          const mark = function (cls, title) { const s = document.createElement('span'); s.className = 'dot ' + cls; s.title = title; marks.appendChild(s); };
          if (di >= 0 && state.days[di].items.length) mark('dot--plan', '有行程');
          if (jr) mark('dot--journal', jr + ' 篇日记');
          if (gl) mark('dot--gallery', gl + ' 张照片');
          cell.appendChild(marks);
          if (di >= 0) {
            cell.classList.add('cal__cell--clickable');
            cell.title = '查看 Day ' + (di + 1);
            cell.addEventListener('click', function () {
              switchDay(di);
              const it = document.getElementById('itinerary');
              if (it && it.scrollIntoView) it.scrollIntoView({ behavior: 'smooth' });
            });
          }
          grid.appendChild(cell);
        }
      }
      document.getElementById('calPrev').addEventListener('click', function () {
        const d = new Date(calYear, calMonth - 1, 1); calYear = d.getFullYear(); calMonth = d.getMonth(); renderCalendar();
      });
      document.getElementById('calNext').addEventListener('click', function () {
        const d = new Date(calYear, calMonth + 1, 1); calYear = d.getFullYear(); calMonth = d.getMonth(); renderCalendar();
      });
      document.getElementById('calStart').addEventListener('change', function (ev) {
        const v = normalizeDate(ev.target.value);
        if (!v) { ev.target.value = state.startDate; return; }
        state.startDate = v; syncCalMonth(); save(); renderCalendar();
        toast('出发日期已更新');
      });

      const resetBtn = document.getElementById('resetBtn');
      if (resetBtn) resetBtn.addEventListener('click', function () {
        const media = { gallery: state.gallery, journal: state.journal };
        state = normalizePlan(SEED);
        state.gallery = media.gallery; state.journal = media.journal;
        editingId = null;
        syncCalMonth(); save();
        renderDays(); renderTimeline(); renderGallery(); renderJournal();
        toast('已重置为示例行程');
      });

      document.getElementById('addForm').addEventListener('submit', addItem);

      /* 优先载入分享链接，随后清掉 hash，避免刷新时覆盖之后的编辑 */
      let fromLink = false;
      try {
        const m = /^#plan=(.+)$/.exec(location.hash || '');
        if (m) {
          fromLink = applyPayload(JSON.parse(fromB64(m[1])));
          toast(fromLink ? '已从分享链接载入行程' : '分享链接无效，已使用本地行程');
        }
      } catch (e) { toast('分享链接无效，已使用本地行程'); }
      try { if (/^#plan=/.test(location.hash || '')) history.replaceState(null, '', location.pathname + location.search); } catch (e2) {}
      if (!fromLink) {
        state = normalizePlan(currentPlan().data); syncCalMonth();
        renderPlans(); renderDays(); renderTimeline(); renderGallery(); renderJournal(); renderCalendar();
      }
    })();
