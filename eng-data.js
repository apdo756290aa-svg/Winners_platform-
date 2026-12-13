/* اللغة الإنجليزية — الصف الثاني الثانوي (بكالوريا) — الترم الأول
   المصدر: كتاب العمالقة (سكان، مفيش طبقة نص)، فالمحتوى صفحات الكتاب نفسها كصور.
   كل درس بيوري صفحاته من img/eng/p-XXX.jpg بنفس ترتيب الكتاب. */
(function () {
  'use strict';
  var IMG = 'img/eng/p-';
  var BOOK = {
    front: { title: 'مقدمة الكتاب ودليل الإجابة', pages: [1, 5] },
    units: [
      { n: 1, title: 'Living Well in a Complex World', ar: 'الحياة الكريمة في عالم معقّد', pages: [6, 77], sections: [
        { name: 'A — Social Reflection', ar: 'التأمل الاجتماعي', lessons: [
          { n: 1, title: 'Social Media and Self-Image', ar: 'السوشيال ميديا وصورة الذات', pages: [6, 17] },
          { n: 2, title: 'Exploring Modern Lifestyles', ar: 'أنماط الحياة الحديثة', pages: [18, 30] },
        ] },
        { name: 'B — Shared Responsibility', ar: 'المسؤولية المشتركة', lessons: [
          { n: 3, title: 'Whose Responsibility Is It?', ar: 'مسؤولية مين؟', pages: [31, 40] },
          { n: 4, title: 'Understanding Mental Health', ar: 'فهم الصحة النفسية', pages: [41, 77] },
        ] },
      ] },
      { n: 2, title: 'Leisure Time', ar: 'وقت الفراغ', pages: [78, 143], sections: [
        { name: 'A — Leisure in a Digital World', ar: 'وقت الفراغ في العالم الرقمي', lessons: [
          { n: 1, title: 'Screen Time and Young People', ar: 'الشاشات والشباب', pages: [78, 87] },
          { n: 2, title: 'Creative Arts as Leisure Activities', ar: 'الفنون الإبداعية كأنشطة ترفيهية', pages: [88, 98] },
        ] },
        { name: 'B — Lifelong Activity', ar: 'النشاط مدى الحياة', lessons: [
          { n: 3, title: 'Sport and Physical Activity as Leisure', ar: 'الرياضة والنشاط البدني', pages: [99, 112] },
          { n: 4, title: 'Not Exactly a Relaxing Day', ar: 'يوم مش مريح بالظبط', pages: [113, 143] },
        ] },
      ] },
      { n: 3, title: 'Echoes of the Past', ar: 'أصداء الماضي', pages: [144, 209], sections: [
        { name: 'A — Historical Landscape', ar: 'المشهد التاريخي', lessons: [
          { n: 1, title: 'Sites of Memory', ar: 'مواقع الذاكرة', pages: [144, 153] },
          { n: 2, title: 'The Museum as a Storyteller', ar: 'المتحف كراوي حكايات', pages: [154, 167] },
        ] },
        { name: 'B — Documenting History', ar: 'توثيق التاريخ', lessons: [
          { n: 3, title: 'The Viral Past', ar: 'الماضي المنتشر', pages: [168, 178] },
          { n: 4, title: 'Social Media and Historical Events', ar: 'السوشيال ميديا والأحداث التاريخية', pages: [179, 209] },
        ] },
      ] },
      { n: 4, title: 'The Power of Choice', ar: 'قوة الاختيار', pages: [210, 282], sections: [
        { name: 'A — Food Awareness', ar: 'الوعي الغذائي', lessons: [
          { n: 1, title: 'Food Waste', ar: 'هدر الطعام', pages: [210, 221] },
          { n: 2, title: 'Beyond the Brand', ar: 'ما بعد الماركة', pages: [222, 233] },
        ] },
        { name: 'B — Online Consumption', ar: 'الاستهلاك أونلاين', lessons: [
          { n: 3, title: 'Digital Consumption', ar: 'الاستهلاك الرقمي', pages: [234, 246] },
          { n: 4, title: 'Black Friday and Sales Culture', ar: 'الجمعة البيضاء وثقافة التخفيضات', pages: [247, 282] },
        ] },
      ] },
      { n: 5, title: 'The Greenhouse Effect', ar: 'ظاهرة الاحتباس الحراري', pages: [283, 349], sections: [
        { name: 'A — Climate Change', ar: 'تغيّر المناخ', lessons: [
          { n: 1, title: 'The Climate Crisis', ar: 'أزمة المناخ', pages: [283, 294] },
          { n: 2, title: 'Powering a Sustainable Future', ar: 'طاقة لمستقبل مستدام', pages: [295, 306] },
        ] },
        { name: 'B — Egypt\'s Green Change Makers', ar: 'صنّاع التغيير الأخضر في مصر', lessons: [
          { n: 3, title: 'Greening Projects in Egypt', ar: 'مشروعات التخضير في مصر', pages: [307, 315] },
          { n: 4, title: 'Individual and Collective Actions', ar: 'جهود فردية وجماعية', pages: [316, 349] },
        ] },
      ] },
    ],
    novel: { title: 'The Lost World', ar: 'رواية العالم المفقود', pages: [350, 394] }
  };
  var IMG2 = IMG;
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function pad3(n) { n = String(n); while (n.length < 3) n = '0' + n; return n; }
  /* صفحات الكتاب هتتحط هنا لما تترفع كصور؛ دلوقتي الدرس بيوري بياناته وصفحاته. */
  function imgTag(p) {
    return '';
  }
  function pagesHtml(a, b) {
    return '';
  }
  var DRIVE_ID = '1AjRXTjn0f6qEFM1XekS1IM9NoSCCN-_S';
  var DRIVE_PREVIEW = 'https://drive.google.com/file/d/' + DRIVE_ID + '/preview';
  var DRIVE_VIEW = 'https://drive.google.com/file/d/' + DRIVE_ID + '/view';

  function lessonHtml(l, unitN) {
    var U = (window.ENG_UNITS || {})[unitN] || null;
    var C = (U && U[l.n]) || null;
    var head = '<summary style="cursor:pointer;color:var(--accent-cyan);font-weight:700;line-height:1.7;">الدرس ' + l.n + ': ' + esc(l.ar) +
        ' <span style="color:var(--text-sub);font-weight:400;font-size:0.85rem;">— ' + esc(l.title) + '</span></summary>';
    var drive = '<p style="color:var(--text-sub);font-size:0.85rem;margin:12px 0 8px;line-height:1.8;">الدرس ده من صفحة ' + l.pages[0] + ' إلى ' + l.pages[1] + ' في الكتاب.</p>' +
      '<div class="eng-frame">' +
        '<iframe src="' + DRIVE_PREVIEW + '" title="' + esc(l.ar) + '" loading="lazy" allow="autoplay" style="border:0;"></iframe>' +
      '</div>' +
      '<div style="text-align:center;margin:10px 0 4px;">' +
        '<a href="' + DRIVE_VIEW + '" target="_blank" rel="noopener" style="display:inline-block;background:linear-gradient(135deg,#38bdf8,#0ea5e9);color:#06121f;font-weight:700;padding:10px 18px;border-radius:10px;text-decoration:none;font-size:0.9rem;">افتح الدرس في تاب جديد</a>' +
      '</div>';

    if (!C) {
      return '<details class="eng-lesson" style="margin:12px 0;border:1px solid rgba(255,255,255,0.10);border-radius:12px;padding:10px 12px;background:rgba(255,255,255,0.02);">' +
        head + drive + '</details>';
    }

    var terms = (C.terms || []).map(function (t) {
      return '<li><strong>' + esc(t[0]) + '</strong> — ' + esc(t[1]) + ': <span style="color:#94a3b8;">' + esc(t[2]) + '</span></li>';
    }).join('');
    var details = (C.details || []).map(function (d) {
      return '<div class="topic-box" style="margin-bottom:12px;"><h4>' + esc(d[0]) + '</h4><p style="line-height:1.9;">' + d[1] + '</p></div>';
    }).join('');

    var body = '<div style="background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.3);border-radius:14px;padding:14px 16px;margin:12px 0;">' +
        '<strong style="color:var(--accent-cyan);display:block;margin-bottom:8px;"><i class="fa-solid fa-lightbulb"></i> شرح بسيط</strong>' +
        '<p style="line-height:1.95;color:#cbd5e1;font-size:0.92rem;margin:0;">' + C.simple + '</p></div>' +
      '<div class="topic-box" style="margin-bottom:12px;"><h4><i class="fa-solid fa-bookmark"></i> المصطلحات اللي لازم تعرفها</h4>' +
        '<ul style="line-height:1.95;color:#cbd5e1;font-size:0.88rem;margin:0;padding-right:18px;">' + terms + '</ul></div>' +
      '<details style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:12px 14px;margin-bottom:12px;">' +
        '<summary style="cursor:pointer;color:var(--accent-cyan);font-weight:700;">تفاصيل أكتر (الشرح الموسّع)</summary>' +
        '<div style="margin-top:12px;">' + details + '</div></details>' +
      '<div style="text-align:center;margin:14px 0;">' +
        '<button class="btn-action" onclick="startEngLessonQuiz(' + unitN + ',' + l.n + ')" style="width:auto;padding:10px 18px;">' +
          '<i class="fa-solid fa-pen-to-square"></i> اختبر نفسك على الدرس</button>' +
        '<p style="color:var(--text-sub);font-size:0.82rem;margin-top:8px;">' + ((C.questions || []).length) + ' سؤال على الدرس ده، ودرجتك بتتحفظ في حسابك.</p>' +
      '</div>';

    return '<details class="eng-lesson" open style="margin:12px 0;border:1px solid rgba(255,255,255,0.10);border-radius:12px;padding:10px 12px;background:rgba(255,255,255,0.02);">' +
      head + body +
      '<details style="margin-top:6px;"><summary style="cursor:pointer;color:var(--text-sub);font-size:0.85rem;">صفحات الدرس من الكتاب</summary>' + drive + '</details>' +
      '</details>';
  }
  function flatLessons(u) {
    var out = [];
    u.sections.forEach(function (s) { s.lessons.forEach(function (l) { out.push(l); }); });
    return out;
  }

  function ensureStyle() {
    if (document.getElementById('engStyle')) return;
    var st = document.createElement('style');
    st.id = 'engStyle';
    st.textContent = '#englishPage .glass-card{padding:16px 14px;}' +
      '#englishPage .eng-lesson{width:100%;box-sizing:border-box;}' +
      '#englishPage .eng-frame{position:relative;padding-top:125%;border-radius:10px;overflow:hidden;background:#0b1220;border:1px solid rgba(255,255,255,0.08);}' +
      '#englishPage .eng-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;}' +
      '#englishPage .eng-lesson p,#englishPage .eng-lesson li{text-align:right;}' +
      '#englishPage .eng-lesson summary{text-align:right;}';
    document.head.appendChild(st);
  }

  function render() {
    ensureStyle();
    if (!window.__engLoaded && !window.__engTried) {
      window.__engTried = true;
      var files = ['eng-unit1.js', 'eng-unit2.js', 'eng-unit3.js', 'eng-unit4.js', 'eng-unit5.js', 'eng-quiz.js'];
      var left = files.length;
      files.forEach(function (f) {
        var sc = document.createElement('script');
        sc.src = f;
        sc.onload = sc.onerror = function () { if (--left === 0) { window.__engLoaded = true; render(); } };
        document.head.appendChild(sc);
      });
      return;
    }
    var grid = document.getElementById('engUnitsGrid');
    var body = document.getElementById('engUnitsBody');
    if (!grid || !body) return;

    var cards = '', html = '';

    BOOK.units.forEach(function (u, i) {
      var ls = flatLessons(u);
      cards += '<div class="unit-card' + (i === 0 ? ' active' : '') + '" id="engCard-' + u.n + '" onclick="showEngUnit(' + u.n + ')">' +
        '<h4>الوحدة ' + u.n + ': ' + esc(u.ar) + '</h4>' +
        '<p style="font-size:0.8rem;color:var(--text-sub);">' + ls.length + ' دروس</p></div>';

      html += '<div class="unit-content-section' + (i === 0 ? ' active' : '') + '" id="engUnit-' + u.n + '">' +
        '<h3 style="color:var(--accent-cyan);margin-bottom:6px;line-height:1.6;">الوحدة ' + u.n + ': ' + esc(u.ar) + '</h3>' +
        '<p style="color:var(--text-sub);font-size:0.9rem;margin-bottom:12px;">' + esc(u.title) + ' — صفحات ' + u.pages[0] + ' إلى ' + u.pages[1] + '</p>';
      u.sections.forEach(function (s) {
        html += '<h4 style="color:var(--accent-cyan);margin:14px 0 6px;line-height:1.7;font-size:0.95rem;">' + esc(s.name) +
          ' <span style="color:var(--text-sub);font-weight:400;">(' + esc(s.ar) + ')</span></h4>';
        s.lessons.forEach(function (l) { html += lessonHtml(l, u.n); });
      });
      html += '</div>';
    });

    /* الرواية + مقدمة الكتاب */
    cards += '<div class="unit-card" id="engCard-novel" onclick="showEngUnit(\'novel\')">' +
      '<h4>' + esc(BOOK.novel.ar) + '</h4>' +
      '<p style="font-size:0.8rem;color:var(--text-sub);">' + esc(BOOK.novel.title) + '</p></div>';
    html += '<div class="unit-content-section" id="engUnit-novel">' +
      '<h3 style="color:var(--accent-cyan);margin-bottom:6px;line-height:1.6;">' + esc(BOOK.novel.ar) + ' — ' + esc(BOOK.novel.title) + '</h3>' +
      '<p style="color:var(--text-sub);font-size:0.9rem;margin-bottom:12px;">صفحات ' + BOOK.novel.pages[0] + ' إلى ' + BOOK.novel.pages[1] + '</p>' +
      pagesHtml(BOOK.novel.pages[0], BOOK.novel.pages[1]) + '</div>';

    cards += '<div class="unit-card" id="engCard-front" onclick="showEngUnit(\'front\')">' +
      '<h4>' + esc(BOOK.front.title) + '</h4>' +
      '<p style="font-size:0.8rem;color:var(--text-sub);">صفحات ' + BOOK.front.pages[0] + ' إلى ' + BOOK.front.pages[1] + '</p></div>';
    html += '<div class="unit-content-section" id="engUnit-front">' +
      '<h3 style="color:var(--accent-cyan);margin-bottom:6px;line-height:1.6;">' + esc(BOOK.front.title) + '</h3>' +
      '<p style="color:var(--text-sub);font-size:0.9rem;margin-bottom:12px;">صفحات ' + BOOK.front.pages[0] + ' إلى ' + BOOK.front.pages[1] + '</p>' +
      pagesHtml(BOOK.front.pages[0], BOOK.front.pages[1]) + '</div>';

    grid.innerHTML = cards;
    body.innerHTML = html;
  }

  window.showEngUnit = function (n) {
    var page = document.getElementById('englishPage');
    if (!page) return;
    Array.prototype.forEach.call(page.querySelectorAll('.unit-card'), function (c) { c.classList.remove('active'); });
    Array.prototype.forEach.call(page.querySelectorAll('.unit-content-section'), function (s) { s.classList.remove('active'); });
    var card = document.getElementById('engCard-' + n);
    var box = document.getElementById('engUnit-' + n);
    if (card) card.classList.add('active');
    if (box) box.classList.add('active');
  };

  window.ENG_BOOK = BOOK;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
