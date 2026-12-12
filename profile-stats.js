/* الملف الشخصي: شرح النسبة + كروت الإحصائيات.
   Visual + explanatory layer only: بيضيف قسم جديد فوق صفحة الملف الشخصي،
   ومش بيغيّر ولا بيحذف أي محتوى موجود.
   كل رقم هنا محسوب من بيانات الطالب المحفوظة فعلًا (studentSession.scores). */
(function () {
  'use strict';

  var STYLE_ID = 'pf-stats-style';
  var BOX_ID = 'pfStats';

  var CSS = [
    '#pfStats{display:block;margin-bottom:18px}',
    '#pfStats .pf-head h3{margin:0 0 8px;color:var(--accent-cyan);font-size:1.12rem;font-weight:800;display:flex;align-items:center;gap:10px}',
    '#pfStats .pf-head p{margin:0 0 4px;color:#EAE6DC;font-size:.95rem;line-height:1.95}',
    '#pfStats .pf-hero{display:flex;align-items:center;gap:22px;margin:18px 0 6px;padding:18px;border-radius:var(--radius-lg);background:linear-gradient(145deg,var(--surface-1),rgba(194,163,107,.07));border:1px solid var(--border-glow)}',
    '#pfStats .pf-ring{width:150px;height:150px;flex:0 0 auto;border-radius:50%;position:relative;display:grid;place-items:center;background:conic-gradient(var(--accent-cyan) calc(var(--p,0) * 1%), rgba(242,238,228,.12) 0)}',
    '#pfStats .pf-ring::before{content:"";position:absolute;inset:11px;border-radius:50%;background:var(--surface-1)}',
    '#pfStats .pf-ring-in{position:relative;text-align:center;line-height:1.2}',
    '#pfStats .pf-ring-in strong{display:block;font-size:2.05rem;font-weight:900;color:var(--text-title);letter-spacing:-.5px}',
    '#pfStats .pf-ring-in span{display:block;font-size:.82rem;color:var(--text-sub);margin-top:2px}',
    '#pfStats .pf-hero-text{flex:1 1 auto;min-width:0}',
    '#pfStats .pf-hero-text h4{margin:0 0 8px;color:var(--accent-cyan);font-size:1rem;font-weight:800}',
    '#pfStats .pf-hero-text p{margin:0;color:#EAE6DC;font-size:.93rem;line-height:1.9}',
    '#pfStats .pf-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px;margin:14px 0 6px}',
    '#pfStats .pf-card{background:var(--surface-1);border:1px solid rgba(194,163,107,.16);border-radius:var(--radius-md);padding:14px 15px}',
    '#pfStats .pf-card-k{display:block;font-size:.82rem;color:var(--text-sub);margin-bottom:6px}',
    '#pfStats .pf-card strong{display:block;font-size:1.5rem;font-weight:900;color:var(--accent-cyan);line-height:1.25}',
    '#pfStats .pf-card p{margin:6px 0 0;font-size:.83rem;line-height:1.8;color:#CFC9BD}',
    '#pfStats .pf-subj{margin-top:16px}',
    '#pfStats .pf-subj h4{margin:0 0 10px;color:var(--accent-cyan);font-size:.98rem;font-weight:800}',
    '#pfStats .pf-row{margin-bottom:12px}',
    '#pfStats .pf-row-top{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:6px}',
    '#pfStats .pf-row-name{font-size:.92rem;font-weight:700;color:var(--text-title)}',
    '#pfStats .pf-row-pct{font-size:.95rem;font-weight:900;color:var(--accent-cyan)}',
    '#pfStats .pf-bar{height:9px;border-radius:99px;background:rgba(242,238,228,.10);overflow:hidden}',
    '#pfStats .pf-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--ma-red-deep),var(--accent-cyan))}',
    '#pfStats .pf-row p{margin:6px 0 0;font-size:.82rem;line-height:1.8;color:var(--text-sub)}',
    '#pfStats .pf-note{margin:16px 0 0;padding:12px 14px;border-radius:var(--radius-md);background:rgba(194,163,107,.08);border:1px solid rgba(194,163,107,.28);font-size:.86rem;line-height:1.85;color:#EAE6DC}',
    '#pfStats .pf-empty{padding:14px 16px;border-radius:var(--radius-md);background:var(--surface-1);border:1px dashed rgba(194,163,107,.35);font-size:.9rem;line-height:1.9;color:#EAE6DC}',
    '@media(max-width:560px){',
    '#pfStats .pf-hero{flex-direction:column;align-items:center;text-align:center;gap:14px;padding:16px}',
    '#pfStats .pf-hero-text{text-align:right}',
    '#pfStats .pf-ring{width:132px;height:132px}',
    '#pfStats .pf-ring-in strong{font-size:1.8rem}',
    '#pfStats .pf-cards{grid-template-columns:1fr 1fr}',
    '}',
    '@media(max-width:380px){#pfStats .pf-cards{grid-template-columns:1fr}}'
  ].join('\n');

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function getSession() {
    try {
      if (typeof studentSession !== 'undefined' && studentSession && studentSession.scores) return studentSession;
    } catch (e) { /* لسه ما اتحمّلش */ }
    try {
      var raw = localStorage.getItem('faiz_student_session');
      return raw ? JSON.parse(raw) : null;
    } catch (e2) { return null; }
  }

  function subjectOf(name) {
    var n = String(name || '');
    if (n.indexOf('التاريخ') === 0 || n.indexOf('تاريخ') === 0) return 'التاريخ';
    if (n.indexOf('البرمجة') > -1 || n.indexOf('برمجة') > -1) return 'البرمجة';
    if (n.indexOf('الثقافة المالية') > -1 || n.indexOf('مالية') > -1) return 'الثقافة المالية';
    return 'اختبارات تانية';
  }

  function num(n) { return String(Math.round(n)); }

  function buildStats(scores) {
    var attempts = scores.length;
    var sumScore = 0, sumTotal = 0, best = 0, sumPct = 0;
    var subs = {};
    scores.forEach(function (s) {
      var sc = Number(s.score) || 0;
      var tt = Number(s.total) || 0;
      var pc = (typeof s.percent === 'number') ? s.percent : (tt ? Math.round(sc / tt * 100) : 0);
      sumScore += sc; sumTotal += tt; sumPct += pc;
      if (pc > best) best = pc;
      var k = subjectOf(s.quizName);
      if (!subs[k]) subs[k] = { count: 0, score: 0, total: 0, best: 0 };
      subs[k].count++; subs[k].score += sc; subs[k].total += tt;
      if (pc > subs[k].best) subs[k].best = pc;
    });
    return {
      attempts: attempts,
      sumScore: sumScore,
      sumTotal: sumTotal,
      overall: sumTotal ? Math.round(sumScore / sumTotal * 100) : 0,
      best: best,
      meanPct: attempts ? Math.round(sumPct / attempts) : 0,
      last: scores[attempts - 1] || null,
      subs: subs
    };
  }

  function render() {
    var page = document.getElementById('profilePage');
    if (!page) return;
    injectStyle();

    var sess = getSession();
    var scores = (sess && sess.scores && sess.scores.length) ? sess.scores.slice() : [];

    var box = document.getElementById(BOX_ID);
    if (!box) {
      box = document.createElement('div');
      box.id = BOX_ID;
      box.className = 'glass-card';
      page.insertBefore(box, page.firstChild);
    }

    var head = '<div class="pf-head">' +
      '<h3><i class="fa-solid fa-circle-question"></i> النسبة معناها إيه</h3>' +
      '<p>كل نسبة على المنصة بتطلع من إجاباتك: عدد اللي جاوبته صح ÷ عدد الأسئلة × 100. الكروت والدايرة اللي تحت بتقولك كل رقم بيتحسب إزاي بالظبط.</p>' +
      '</div>';

    if (!scores.length) {
      box.innerHTML = head +
        '<div class="pf-empty"><strong style="color:var(--accent-cyan)">لسه مفيش اختبارات مسجّلة على حسابك.</strong><br>' +
        'أول ما تخلّص أول اختبار، هتلاقي هنا نسبة إجاباتك الصح، ومعاها سطر بيقولك النسبة دي طلعت من إيه.</div>';
      return;
    }

    var st = buildStats(scores);

    var hero = '<div class="pf-hero">' +
      '<div class="pf-ring" style="--p:' + st.overall + '"><div class="pf-ring-in"><strong>' + num(st.overall) + '%</strong><span>إجابات صح</span></div></div>' +
      '<div class="pf-hero-text">' +
      '<h4>نسبة إجاباتك الصح في كل اختباراتك</h4>' +
      '<p>جمعنا كل اللي جاوبته صح (' + num(st.sumScore) + ') وقسمناه على كل الأسئلة اللي اتسألت فيها (' + num(st.sumTotal) + ') وضربنا في 100 = <strong style="color:var(--accent-cyan)">' + num(st.overall) + '%</strong>. هنا الأسئلة هي اللي وزنها واحد: اختبار فيه 20 سؤال بيأثر في الرقم ده أكتر من اختبار فيه 5 أسئلة.</p>' +
      '</div></div>';

    var lastLine = st.last
      ? 'نسبة آخر اختبار عملته' + (st.last.quizName ? ' (<span style="color:var(--text-sub)">' + esc(st.last.quizName) + '</span>)' : '') + '.'
      : 'لسه ما خلصتش اختبار.';

    var cards = '<div class="pf-cards">' +
      card('عدد المحاولات', num(st.attempts), 'كل اختبار تخلّصه بيتسجل محاولة واحدة، حتى لو أعدت نفس الاختبار تاني.') +
      card('أفضل نسبة', num(st.best) + '%', 'أعلى نسبة وصلت لها في اختبار واحد، مش متوسط، عشان كده ممكن تبقى أعلى من الدايرة.') +
      card('آخر نسبة', num(st.last ? (st.last.percent != null ? st.last.percent : 0) : 0) + '%', lastLine + ' بتتحسب: صح ÷ أسئلة الاختبار × 100.') +
      card('متوسط نسبك', num(st.meanPct) + '%', 'جمعنا نسبة كل محاولة وقسمناها على عدد المحاولات، فكل محاولة وزنها واحد مهما كان عدد أسئلتها.') +
      '</div>';

    var order = ['التاريخ', 'البرمجة', 'الثقافة المالية', 'اختبارات تانية'];
    var rows = '';
    order.forEach(function (k) {
      var s = st.subs[k];
      if (!s) return;
      var pct = s.total ? Math.round(s.score / s.total * 100) : 0;
      rows += '<div class="pf-row">' +
        '<div class="pf-row-top"><span class="pf-row-name">' + k + '</span><span class="pf-row-pct">' + num(pct) + '%</span></div>' +
        '<div class="pf-bar"><i style="width:' + pct + '%"></i></div>' +
        '<p>من ' + num(s.count) + (s.count === 1 ? ' محاولة' : ' محاولات') + ': جاوبت صح ' + num(s.score) + ' من ' + num(s.total) + ' سؤال. أعلى نسبة في المادة دي ' + num(s.best) + '%.</p>' +
        '</div>';
    });

    var subj = rows ? ('<div class="pf-subj"><h4>نسبك مقسّمة على المواد</h4>' + rows + '</div>') : '';

    var note = '<p class="pf-note"><i class="fa-solid fa-circle-info" style="color:var(--accent-cyan)"></i> ' +
      'النسبة اللي في جدول النتائج تحت هي نسبة كل اختبار لوحده: صح ÷ إجمالي أسئلة الاختبار × 100. بتظهر بالأخضر لو 50% أو أكتر، وبالأحمر لو أقل من 50%. ' +
      'والدايرة فوق بتجمع كل المحاولات مع بعض، عشان كده ممكن تختلف عن أي سطر في الجدول.</p>';

    box.innerHTML = head + hero + cards + subj + note;
  }

  function card(k, v, line) {
    return '<div class="pf-card"><span class="pf-card-k">' + k + '</span><strong>' + v + '</strong><p>' + line + '</p></div>';
  }

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function boot() {
    render();
    var body = document.getElementById('scoresHistoryBody');
    if (body && window.MutationObserver) {
      var t = null;
      new MutationObserver(function () {
        clearTimeout(t);
        t = setTimeout(render, 80);
      }).observe(body, { childList: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  window.addEventListener('load', function () { setTimeout(render, 300); });
})();
