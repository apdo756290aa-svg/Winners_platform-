/* ربط الموقع بلوحة الإدارة
   ------------------------------------------------------------------
   الملف ده بيقرأ المحتوى اللي بيتعدل من لوحة الإدارة (admin.html) وبيطبقه
   على الصفحة. لو النودز فاضية (يعني الأدمن لسه ما عدّلش حاجة) الملف مبيعملش
   أي تغيير خالص، والموقع بيفضل زي ما هو بالحرف.

   اللي بيتم ربطه:
   - /content/history : وحدات ودروس التاريخ (إضافة/تعديل/حذف/إخفاء)
   - /bank            : أسئلة إضافية للبرمجة والمالية (بتتضاف لبنك الأسئلة)
   - /settings/announcement : إعلان أعلى الموقع
*/
(function () {
  'use strict';

  var DB = 'https://apdowebsite-99ed7-default-rtdb.europe-west1.firebasedatabase.app';

  function authReady() {
    return new Promise(function (resolve) {
      try {
        if (typeof firebase === 'undefined' || !firebase.auth) { resolve(null); return; }
        var a = firebase.auth();
        if (a.currentUser) { resolve(a.currentUser); return; }
        var done = false;
        a.onAuthStateChanged(function (u) { if (done) return; done = true; resolve(u || null); });
        setTimeout(function () { if (!done) { done = true; resolve(a.currentUser || null); } }, 6000);
      } catch (e) { resolve(null); }
    });
  }

  function get(user, path) {
    return user.getIdToken().then(function (t) {
      return fetch(DB + path + '.json?auth=' + encodeURIComponent(t), { cache: 'no-store' });
    }).then(function (r) {
      if (!r.ok) return null;
      return r.json();
    }).catch(function () { return null; });
  }

  /* ---------- 1) دروس التاريخ ---------- */
  function applyHistory(user) {
    if (typeof STUDY_DATA === 'undefined' || !STUDY_DATA.chapters) return Promise.resolve();
    return Promise.all([
      get(user, '/content/history/units'),
      get(user, '/content/history/chapters'),
      get(user, '/content/history/deleted'),
      get(user, '/content/history/deletedUnits')
    ]).then(function (res) {
      var unitsO = res[0] || {};
      var chapO = res[1] || {};
      var delC = res[2] || {};
      var delU = res[3] || {};
      if (!Object.keys(unitsO).length && !Object.keys(chapO).length && !Object.keys(delC).length && !Object.keys(delU).length) return;

      var units = (STUDY_DATA.units || []).filter(function (u) { return !delU[String(u.id)]; });
      var knownUnits = {};
      units.forEach(function (u) {
        knownUnits[String(u.id)] = true;
        var o = unitsO[String(u.id)];
        if (o && o.title) u.title = o.title;
        if (o && o.order != null) u.order = o.order;
      });
      Object.keys(unitsO).forEach(function (id) {
        if (knownUnits[id] || delU[id]) return;
        units.push({ id: isNaN(Number(id)) ? id : Number(id), title: unitsO[id].title || ('وحدة ' + id), order: unitsO[id].order });
      });
      units.sort(function (a, b) {
        var ao = (a.order != null ? a.order : a.id), bo = (b.order != null ? b.order : b.id);
        return Number(ao) - Number(bo);
      });
      STUDY_DATA.units = units;

      var chapters = [];
      var byId = {};
      (STUDY_DATA.chapters || []).forEach(function (c) {
        if (delC[c.id]) return;
        var o = chapO[c.id];
        var merged = o ? Object.assign({}, c, o) : c;
        if (merged.hidden) return;
        byId[c.id] = true;
        chapters.push(merged);
      });
      Object.keys(chapO).forEach(function (id) {
        if (byId[id] || delC[id]) return;
        var o = chapO[id] || {};
        if (o.hidden) return;
        if (!o.title || !Array.isArray(o.mcq)) return;
        chapters.push({
          id: id,
          unit: o.unit || 1,
          unitTitle: o.unitTitle || '',
          title: o.title,
          pages: o.pages || '',
          summary: o.summary || [],
          terms: o.terms || [],
          mcq: o.mcq || [],
          short: o.short || []
        });
      });
      STUDY_DATA.chapters = chapters;

      /* إعادة رسم صفحة الدراسة لو هي المفتوحة */
      try {
        var page = document.getElementById('studyHomePage');
        if (page && page.classList.contains('active') && typeof renderStudyHome === 'function') renderStudyHome();
      } catch (e) {}
    }).catch(function () {});
  }

  /* ---------- 2) أسئلة إضافية ---------- */
  function applyBank(user) {
    return get(user, '/bank').then(function (data) {
      if (!data) return;
      var targets = {};
      try { if (typeof fullProgBank !== 'undefined') targets.prog = fullProgBank; } catch (e) {}
      try { if (typeof fullFinanceBank !== 'undefined') targets.fin = fullFinanceBank; } catch (e) {}
      Object.keys(targets).forEach(function (subject) {
        var bank = targets[subject];
        var units = data[subject];
        if (!bank || !units) return;
        Object.keys(units).forEach(function (unit) {
          var items = units[unit];
          if (!items) return;
          var list = bank[unit];
          if (!Array.isArray(list)) { list = []; bank[unit] = list; }
          Object.keys(items).forEach(function (qid) {
            var q = items[qid];
            if (!q || !q.question || !Array.isArray(q.options)) return;
            var dup = list.some(function (x) { return x.question === q.question; });
            if (dup) return;
            list.push({
              question: q.question,
              options: q.options,
              answer: typeof q.answer === 'number' ? q.answer : 0,
              explanation: q.explanation || ''
            });
          });
        });
      });
    }).catch(function () {});
  }

  /* ---------- 2ب) كتالوج المواد (البرمجة/المالية/مواد جديدة) ---------- */
  var LESSON_NODES = {};

  function lessonTarget(L) {
    if (!L || !L.sel) return null;
    var box = null;
    try { box = document.querySelector(L.sel.container); } catch (e) { return null; }
    if (!box) return null;
    if (L.sel.idx == null) return { box: box, node: box };
    var items = box.querySelectorAll('.lesson-item');
    return { box: box, node: items[L.sel.idx] || null };
  }

  function applyCatalog(user) {
    return get(user, '/content/catalog').then(function (cat) {
      if (!cat || !cat.lessons) return;
      var touched = [];
      Object.keys(cat.lessons).forEach(function (sid) {
        var units = cat.lessons[sid] || {};
        Object.keys(units).forEach(function (uid) {
          var ls = units[uid] || {};
          Object.keys(ls).forEach(function (lid) {
            var L = ls[lid];
            if (!L) return;
            try {
              var t = lessonTarget(L);
              if (!t) return;
              if (L.hidden) {
                if (t.node && t.node.style) t.node.style.display = 'none';
                return;
              }
              if (typeof L.html === 'string' && L.html.length) {
                if (t.node === t.box) { t.box.innerHTML = L.html; }
                else { t.node.outerHTML = L.html; }
                touched.push(lid);
                t = lessonTarget(L) || t;
              }
              if (t.node) LESSON_NODES[lid] = t.node;
            } catch (e) {}
          });
        });
      });
      return touched;
    }).catch(function () { return []; });
  }

  /* ---------- 2ج) مواد جديدة (صفحات بتتبني من الكتالوج) ---------- */
  var BUILTIN = { prog: 1, fin: 1, history: 1 };

  function catData(cat) {
    return { subjects: cat.subjects || {}, units: cat.units || {}, lessons: cat.lessons || {} };
  }

  function renderNewSubjects(cat) {
    var d = catData(cat);
    Object.keys(d.subjects).forEach(function (sid) {
      if (BUILTIN[sid]) return;
      if (document.getElementById('catPage-' + sid)) return;
      var name = (d.subjects[sid] || {}).name || sid;
      var list = document.querySelector('.menu-items-list');
      if (list) {
        var btn = document.createElement('button');
        btn.className = 'menu-item-btn';
        btn.setAttribute('onclick', "navigateTo('catPage-" + sid + "')");
        btn.innerHTML = '<span><i class="fa-solid fa-book" style="margin-left: 10px;"></i> ' + name + '</span>' +
          '<i class="fa-solid fa-chevron-left" style="font-size: 0.8rem; color: var(--accent-cyan);"></i>';
        if (list.lastElementChild) list.insertBefore(btn, list.lastElementChild); else list.appendChild(btn);
      }
      var host = document.querySelector('.container');
      if (!host) return;
      var page = document.createElement('div');
      page.className = 'page';
      page.id = 'catPage-' + sid;
      page.innerHTML = '<div class="glass-card"><h2 style="color: var(--accent-cyan); margin-bottom: 12px;">' + name + '</h2>' +
        '<p style="color: var(--text-sub); font-size: 0.9rem; margin-bottom: 16px;">اختار الوحدة اللي عايز تذاكرها.</p>' +
        '<div class="units-grid" id="catCards-' + sid + '"></div></div>' +
        '<div id="catBody-' + sid + '"></div>';
      host.appendChild(page);
      renderSubjectUnits(sid, d);
    });
  }

  function renderSubjectUnits(sid, d) {
    var cards = document.getElementById('catCards-' + sid);
    var body = document.getElementById('catBody-' + sid);
    if (!cards || !body) return;
    var units = (d.units[sid] || {});
    var uids = Object.keys(units).sort(function (a, b) { return Number(units[a].order || 0) - Number(units[b].order || 0); });
    var cardsHtml = '', bodyHtml = '';
    uids.forEach(function (uid, i) {
      var u = units[uid] || {};
      var lessons = ((d.lessons[sid] || {})[uid]) || {};
      var lids = Object.keys(lessons).sort(function (a, b) { return Number(lessons[a].order || 0) - Number(lessons[b].order || 0); });
      cardsHtml += '<div class="unit-card' + (i === 0 ? ' active' : '') + '" id="catCard-' + sid + '-' + uid + '" onclick="showCatUnit(\'' + sid + '\',\'' + uid + '\')">' +
        '<h4>' + (u.title || uid) + '</h4><p style="font-size: 0.8rem; color: var(--text-sub);">' + lids.length + ' درس</p></div>';
      bodyHtml += '<div class="unit-content-section' + (i === 0 ? ' active' : '') + '" id="catUnit-' + sid + '-' + uid + '">' +
        '<h3 style="color: var(--accent-cyan); margin-bottom: 16px;">' + (u.title || uid) + '</h3>';
      lids.forEach(function (lid) {
        var L = lessons[lid] || {};
        if (L.hidden) return;
        bodyHtml += '<div class="lesson-item" id="catLesson-' + sid + '-' + lid + '">' + (L.html || '') + '</div>';
      });
      bodyHtml += '</div>';
    });
    cards.innerHTML = cardsHtml || '<p style="color: var(--text-sub);">مفيش وحدات لسه.</p>';
    body.innerHTML = bodyHtml;
    /* اربط الدروس عشان فيديوهات VIP تتضاف عليها */
    Object.keys((d.lessons[sid] || {})).forEach(function (uid) {
      Object.keys(((d.lessons[sid] || {})[uid]) || {}).forEach(function (lid) {
        var el = document.getElementById('catLesson-' + sid + '-' + lid);
        if (el) LESSON_NODES[lid] = el;
      });
    });
  }

  window.showCatUnit = function (sid, uid) {
    var cards = document.querySelectorAll('#catCards-' + sid + ' .unit-card');
    Array.prototype.forEach.call(cards, function (c) { c.classList.remove('active'); });
    var card = document.getElementById('catCard-' + sid + '-' + uid);
    if (card) card.classList.add('active');
    var bodies = document.querySelectorAll('#catBody-' + sid + ' .unit-content-section');
    Array.prototype.forEach.call(bodies, function (b) { b.classList.remove('active'); });
    var target = document.getElementById('catUnit-' + sid + '-' + uid);
    if (target) target.classList.add('active');
  };

  function videoHtml(v) {
    var url = String(v.url || '').trim();
    if (!url) return '';
    var safe = url.replace(/"/g, '&quot;');
    if (v.type === 'file' || /\.(mp4|webm|ogg)(\?|$)/i.test(url)) {
      return '<video controls playsinline preload="metadata" style="width:100%;border-radius:12px;margin:12px 0;background:#000;" src="' + safe + '"></video>';
    }
    return '<div style="position:relative;padding-top:56.25%;margin:12px 0;border-radius:12px;overflow:hidden;background:#000;">' +
      '<iframe src="' + safe + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture" allowfullscreen ' +
      'style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe></div>';
  }

  function applyVipVideos(user) {
    return get(user, '/vipVideos').then(function (vids) {
      if (!vids) return;
      Object.keys(vids).forEach(function (lid) {
        var v = vids[lid];
        if (!v || !v.url) return;
        var box = LESSON_NODES[lid] || document.querySelector('[data-lesson="' + lid + '"]');
        if (!box) return;
        if (box.querySelector('.lesson-video')) return;
        var wrap = document.createElement('div');
        wrap.className = 'lesson-video';
        wrap.innerHTML = videoHtml(v);
        box.insertBefore(wrap, box.firstChild);
      });
    }).catch(function () {});
  }

  /* ---------- 3) إعلان أعلى الموقع ---------- */
  function applyAnnouncement(user) {
    return get(user, '/settings/announcement').then(function (a) {
      if (!a || !a.active || !a.text) return;
      try {
        if (sessionStorage.getItem('faiz_ann_dismissed') === a.text) return;
      } catch (e) {}
      var bar = document.createElement('div');
      bar.id = 'siteAnnouncement';
      bar.style.cssText = 'position:relative;z-index:60;background:linear-gradient(135deg,#16233a,#243550);color:#F2EEE4;' +
        'border-bottom:1.5px solid #C2A36B;padding:10px 44px 10px 16px;font-size:0.9rem;font-weight:700;text-align:center;' +
        'font-family:Cairo,sans-serif;line-height:1.7;';
      bar.textContent = a.text;
      var x = document.createElement('button');
      x.type = 'button';
      x.setAttribute('aria-label', 'إغلاق الإعلان');
      x.innerHTML = '&times;';
      x.style.cssText = 'position:absolute;left:12px;top:50%;transform:translateY(-50%);background:transparent;border:0;' +
        'color:#C2A36B;font-size:1.35rem;cursor:pointer;line-height:1;padding:4px 8px;';
      x.onclick = function () {
        try { sessionStorage.setItem('faiz_ann_dismissed', a.text); } catch (e) {}
        bar.remove();
      };
      bar.appendChild(x);
      document.body.insertBefore(bar, document.body.firstChild);
    }).catch(function () {});
  }

  function run() {
    authReady().then(function (user) {
      if (!user) return;
      applyHistory(user);
      applyBank(user);
      applyAnnouncement(user);
      get(user, '/content/catalog').then(function (cat) {
        if (cat && cat.subjects) { try { renderNewSubjects(cat); } catch (e) {} }
      }).catch(function () {});
      applyCatalog(user).then(function () { return applyVipVideos(user); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
